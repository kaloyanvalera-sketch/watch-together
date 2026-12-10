const express = require('express');
const { createServer } = require('node:http');
const path = require('node:path');
const { Server } = require('socket.io');
const { createCatalogService } = require('./catalog-service');
const { installTelegramBot } = require('./telegram-bot');
const localMovies = require('./movies');

const ROOM_ID = /^[A-Za-z0-9_-]{1,64}$/;
const DEFAULT_ROOM_TTL = 30 * 60 * 1000;
const DEFAULT_MINI_APP_URL = 'https://t.me/bober_films_bot/watch';

function miniAppUrl(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  return /^https:\/\/t\.me\/[A-Za-z0-9_]+\/[A-Za-z0-9_]+\/?$/.test(trimmed)
    ? trimmed.replace(/\/$/, '')
    : '';
}

function createWatchServer(options = {}) {
  const roomTtlMs = options.roomTtlMs ?? DEFAULT_ROOM_TTL;
  if (!Number.isFinite(roomTtlMs) || roomTtlMs < 0)
    throw new TypeError('roomTtlMs must be a non-negative finite number');

  const app = express();
  const http = createServer(app);
  const io = new Server(http);
  const rooms = new Map();
  const cleanupTimers = new Map();
  const catalog = createCatalogService({ localMovies, fetchImpl: options.catalogFetch || fetch });
  const config = { miniAppUrl: miniAppUrl(options.miniAppUrl ?? process.env.MINI_APP_URL ?? DEFAULT_MINI_APP_URL) };
  const bot = installTelegramBot(app, {
    token: options.botToken ?? (process.env.BOT_TOKEN || process.env['BOT-TOKEN']),
    appUrl: options.botAppUrl ?? (process.env.PUBLIC_APP_URL || process.env.RENDER_EXTERNAL_URL || ''),
    expectedUsername: 'bober_films_bot',
    fetchImpl: options.botFetch || fetch
  });
  let closing = false;
  let closePromise;

  app.get('/', (request, response) => response.sendFile(path.join(__dirname, 'index.html')));
  for (const file of ['app.js', 'movies.js', 'catalog.js', 'styles.css'])
    app.get('/' + file, (request, response) => response.sendFile(path.join(__dirname, file)));

  app.get('/config.js', (request, response) => {
    response.set('Cache-Control', 'no-store').type('application/javascript');
    response.send('window.WATCH_TOGETHER_CONFIG = ' + JSON.stringify(config) + ';\n');
  });
  app.get('/health', (request, response) => response.json({ ok: true }));
  app.get('/api/catalog', async (request, response) => {
    const query = request.query.q ?? '';
    const genre = request.query.genre ?? 'Все';
    if (typeof query !== 'string' || typeof genre !== 'string' || query.length > 120 || genre.length > 40)
      return response.status(400).json({ error: 'Проверьте название фильма и выбранный жанр.' });
    try {
      response.set('Cache-Control', 'no-store').json(await catalog.search({ query, genre }));
    } catch (_) {
      response.status(503).json({ error: 'Каталог временно недоступен. Можно посмотреть фильм по ссылке.' });
    }
  });

  const socketRoom = id => 'watch:' + id;
  const memberCount = id => io.sockets.adapter.rooms.get(socketRoom(id))?.size ?? 0;

  function snapshot(id, room) {
    const serverTime = Date.now();
    return {
      room: id,
      url: room.url,
      playing: room.playing,
      time: room.time + (room.playing ? Math.max(0, serverTime - room.at) / 1000 : 0),
      serverTime,
      revision: room.revision,
      ...(room.source ? { source: room.source } : {})
    };
  }

  function presence(id) {
    io.to(socketRoom(id)).emit('presence', { room: id, count: memberCount(id) });
  }

  function keepRoom(id) {
    clearTimeout(cleanupTimers.get(id));
    cleanupTimers.delete(id);
  }

  function cleanRoomLater(id) {
    if (closing || memberCount(id) !== 0 || !rooms.has(id)) return;
    keepRoom(id);
    const timer = setTimeout(() => {
      cleanupTimers.delete(id);
      if (memberCount(id) === 0) rooms.delete(id);
    }, roomTtlMs);
    timer.unref();
    cleanupTimers.set(id, timer);
  }

  function reject(socket, ack, message, state) {
    socket.emit('room-error', { message });
    if (state) socket.emit('state', state);
    if (typeof ack === 'function') ack({ ok: false, message, ...(state ? { state } : {}) });
  }

  function updateError(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data))
      return 'Не удалось прочитать состояние видео.';
    if (typeof data.url !== 'string' || data.url.length === 0 || data.url.length > 2048)
      return 'Нужна ссылка на видео длиной не более 2048 символов.';
    try {
      const url = new URL(data.url);
      if (url.protocol !== 'http:' && url.protocol !== 'https:')
        return 'Ссылка должна начинаться с http:// или https://.';
    } catch {
      return 'Некорректная ссылка на видео.';
    }
    if (typeof data.playing !== 'boolean') return 'Некорректный статус воспроизведения.';
    if (typeof data.time !== 'number' || !Number.isFinite(data.time) || data.time < 0)
      return 'Позиция видео должна быть конечным неотрицательным числом.';
    if (data.revision !== undefined && (!Number.isSafeInteger(data.revision) || data.revision < 0))
      return 'Некорректная версия состояния комнаты.';
    return '';
  }

  io.on('connection', socket => {
    socket.on('join', (id, ack) => {
      if (typeof id !== 'string' || !ROOM_ID.test(id))
        return reject(socket, ack, 'Некорректный код комнаты.');

      const previous = socket.data.room;
      if (previous && previous !== id) {
        socket.leave(socketRoom(previous));
        presence(previous);
        cleanRoomLater(previous);
      }

      keepRoom(id);
      if (!rooms.has(id))
        rooms.set(id, { url: '', playing: false, time: 0, at: Date.now(), revision: 0 });
      socket.data.room = id;
      socket.join(socketRoom(id));
      const state = snapshot(id, rooms.get(id));
      socket.emit('state', state);
      presence(id);
      if (typeof ack === 'function') ack({ ok: true, state });
    });

    socket.on('update', (data, ack) => {
      const id = socket.data.room;
      const room = rooms.get(id);
      if (!room) return reject(socket, ack, 'Сначала войдите в комнату.');
      const error = updateError(data);
      if (error) return reject(socket, ack, error);
      if (data.revision !== undefined && data.revision !== room.revision)
        return reject(socket, ack, 'Комната уже обновилась. Получено её актуальное состояние.', snapshot(id, room));

      Object.assign(room, {
        url: data.url.trim(),
        playing: data.playing,
        time: data.time,
        at: Date.now(),
        revision: room.revision + 1,
        source: socket.id
      });
      const state = snapshot(id, room);
      io.to(socketRoom(id)).emit('state', state);
      if (typeof ack === 'function') ack({ ok: true, state });
    });

    socket.on('sync', ack => {
      const id = socket.data.room;
      const room = rooms.get(id);
      if (!room) return reject(socket, ack, 'Сначала войдите в комнату.');
      const state = snapshot(id, room);
      socket.emit('state', state);
      if (typeof ack === 'function') ack({ ok: true, state });
    });

    socket.on('leave', ack => {
      const id = socket.data.room;
      if (id) {
        socket.leave(socketRoom(id));
        delete socket.data.room;
        presence(id);
        cleanRoomLater(id);
      }
      if (typeof ack === 'function') ack({ ok: true });
    });

    socket.on('disconnect', () => {
      const id = socket.data.room;
      if (!id) return;
      presence(id);
      cleanRoomLater(id);
    });
  });

  function close() {
    if (closePromise) return closePromise;
    closing = true;
    for (const timer of cleanupTimers.values()) clearTimeout(timer);
    cleanupTimers.clear();
    closePromise = new Promise((resolve, rejectClose) => {
      io.close(error => {
        rooms.clear();
        if (error && error.code !== 'ERR_SERVER_NOT_RUNNING') rejectClose(error);
        else resolve();
      });
    });
    return closePromise;
  }

  return { app, http, io, close, bot };
}

if (require.main === module) {
  const server = createWatchServer();
  const port = process.env.PORT || 3000;
  server.http.listen(port, () => {
    console.log('Смотрим вместе: сервер слушает порт ' + port);
    // Bot configuration is optional and cannot prevent the Mini App from starting.
    server.bot.configure().then(result => {
      if (!result.enabled) console.log('Telegram: BOT_TOKEN не задан, приветствие пока отключено.');
      else if (result.ok) console.log('Telegram: приветствие, меню и webhook настроены для @bober_films_bot.');
      else console.error('Telegram: настройка не завершена (' + result.code + ').');
    }).catch(() => console.error('Telegram: настройка временно недоступна.'));
  });
}

module.exports = { createWatchServer };
