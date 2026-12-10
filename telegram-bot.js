const express = require('express');
const { createHash, timingSafeEqual } = require('node:crypto');

const WEBHOOK_PATH = '/telegram/webhook';
const API_TIMEOUT_MS = 6000;
const MAX_COMPLETED_UPDATES = 2048;
const MAX_PENDING_UPDATES = 64;

const WELCOME = 'Привет! Это «Бобёр Кино» 🦫🎬\n\n' +
  'Все фильмы ищи прямо в каталоге — просто введи название в поиск.\n\n' +
  'Если у фильма есть плеер, нажми «Смотреть вместе». Если готового плеера нет, открой «Варианты просмотра» — там есть ссылки на поиск фильма на Rutube, VK Видео и YouTube. Свою ссылку на видео тоже можно вставить.\n\n' +
  'Зови близких кнопкой «Пригласить в комнату» и устраивайся поудобнее 🍿\n\n' +
  'Нажми «Открыть кинотеатр 🎬» ниже — всё начинается в мини-приложении!';
const HELP = 'Киновечер за три шага 🎬\n\n' +
  '1. Открой кинотеатр кнопкой ниже.\n' +
  '2. Выбери фильм в каталоге и нажми «Смотреть вместе».\n' +
  '3. Нажми «Пригласить в комнату» и отправь приглашение близким.\n\n' +
  '«Варианты просмотра» покажут другие плееры или поиск фильма на видеосервисах. Свою ссылку тоже можно вставить.\n\nДождись всех — и включай фильм!';
const FALLBACK = 'Давай заглянем в кинотеатр 🦫\n\n' +
  'Выбери фильм в каталоге и нажми «Смотреть вместе». «Варианты просмотра» предложат другие ссылки. ' +
  'Свою ссылку тоже можно вставить.\n\nНажми кнопку ниже. Если нужна подсказка — отправь /help.';

function publicUrls(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    if (url.port && !['443', '80', '88', '8443'].includes(url.port)) return null;
    return { app: url.href, webhook: new URL(WEBHOOK_PATH, url.origin).href };
  } catch {
    return null;
  }
}

function safeApiError(code) {
  const error = new Error('Telegram API request failed.');
  error.code = code;
  return error;
}

/** Installs a dormant webhook; configure() is deliberately separate from app creation. */
function installTelegramBot(app, {
  token,
  appUrl,
  expectedUsername = 'bober_films_bot',
  fetchImpl = globalThis.fetch
} = {}) {
  const botToken = typeof token === 'string' ? token.trim() : '';
  if (!botToken) {
    return { enabled: false, configure: async () => ({ enabled: false, ok: true, status: 'disabled' }) };
  }

  const urls = publicUrls(appUrl);
  const username = typeof expectedUsername === 'string'
    ? expectedUsername.replace(/^@/, '').toLowerCase() : '';
  const secret = createHash('sha256').update('bober-films-webhook-v1\0').update(botToken).digest('hex');
  const secretBytes = Buffer.from(secret);
  const completed = new Set();
  const pending = new Map();
  let ready = false;
  let configuring;

  async function callTelegram(method, body = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), API_TIMEOUT_MS);
    timer.unref();
    try {
      const response = await fetchImpl('https://api.telegram.org/bot' + botToken + '/' + method, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
        redirect: 'error'
      });
      if (!response.ok) throw safeApiError('TELEGRAM_API_ERROR');
      const data = await response.json();
      if (!data || data.ok !== true) throw safeApiError('TELEGRAM_API_ERROR');
      return data.result;
    } catch (error) {
      // Fetch errors can include the URL (and hence the bot token). Never propagate them.
      throw safeApiError(controller.signal.aborted ? 'TELEGRAM_TIMEOUT'
        : error?.code === 'TELEGRAM_API_ERROR' ? 'TELEGRAM_API_ERROR' : 'TELEGRAM_UNAVAILABLE');
    } finally {
      clearTimeout(timer);
    }
  }

  async function applyConfiguration() {
    if (!urls) return { enabled: true, ok: false, code: 'INVALID_APP_URL' };
    if (!/^[a-z0-9_]{5,32}$/.test(username))
      return { enabled: true, ok: false, code: 'INVALID_BOT_USERNAME' };
    try {
      const me = await callTelegram('getMe');
      if (me?.is_bot !== true || typeof me.username !== 'string' || me.username.toLowerCase() !== username)
        return { enabled: true, ok: false, code: 'UNEXPECTED_BOT' };

      await callTelegram('setMyName', { name: 'Бобёр Кино' });
      await callTelegram('setMyShortDescription', {
        short_description: 'Фильмы и уютные вечера вместе. Выбирай кино и приглашай близких в комнату.'
      });
      await callTelegram('setMyDescription', {
        description: 'Добро пожаловать в «Бобёр Кино» 🦫🎬\n\n' +
          'Выбирай фильм в каталоге и нажимай «Смотреть вместе». «Варианты просмотра» предложат другие ссылки. Нажми «Пригласить в комнату», ' +
          'отправь приглашение близким и устройте киновечер вместе.\n\n' +
          'Нажми «Начать», а затем «Открыть кинотеатр 🎬».'
      });
      await callTelegram('setMyCommands', {
        commands: [
          { command: 'start', description: 'Открыть кинотеатр' },
          { command: 'help', description: 'Как посмотреть кино вместе' }
        ],
        scope: { type: 'all_private_chats' }
      });
      await callTelegram('setChatMenuButton', {
        menu_button: { type: 'web_app', text: 'Кинотеатр', web_app: { url: urls.app } }
      });
      await callTelegram('setWebhook', {
        url: urls.webhook,
        secret_token: secret,
        allowed_updates: ['message']
      });
      ready = true;
      return { enabled: true, ok: true, status: 'configured' };
    } catch (error) {
      return { enabled: true, ok: false, code: error.code };
    }
  }

  async function configure() {
    if (ready) return { enabled: true, ok: true, status: 'configured' };
    if (!configuring) configuring = applyConfiguration();
    const current = configuring;
    try {
      return await current;
    } finally {
      if (configuring === current) configuring = undefined;
    }
  }

  function authorize(request, response, next) {
    response.set('Cache-Control', 'no-store');
    const supplied = request.get('X-Telegram-Bot-Api-Secret-Token');
    if (typeof supplied !== 'string' || Buffer.byteLength(supplied) !== secretBytes.length ||
        !timingSafeEqual(Buffer.from(supplied), secretBytes))
      return response.status(403).json({ ok: false });
    // Keep pending Telegram updates retryable until identity and setup have been checked.
    if (!ready) return response.status(503).json({ ok: false });
    next();
  }

  function replyText(message) {
    const command = typeof message.text === 'string' ? message.text.trim().split(/\s+/, 1)[0].toLowerCase() : '';
    if (command === '/start' || command === '/start@' + username) return WELCOME;
    if (command === '/help' || command === '/help@' + username) return HELP;
    return FALLBACK;
  }

  async function handleUpdate(request, response) {
    const update = request.body;
    if (!update || Array.isArray(update) || !Number.isSafeInteger(update.update_id) || update.update_id < 0)
      return response.status(400).json({ ok: false });
    const message = update.message;
    if (!message || message.chat?.type !== 'private' || message.from?.is_bot === true ||
        !Number.isSafeInteger(message.chat.id) || message.chat.id <= 0 ||
        !Number.isSafeInteger(message.message_id) || message.message_id <= 0)
      return response.json({ ok: true });

    if (completed.has(update.update_id)) return response.json({ ok: true });
    let delivery = pending.get(update.update_id);
    if (!delivery) {
      if (pending.size >= MAX_PENDING_UPDATES) return response.status(503).json({ ok: false });
      delivery = callTelegram('sendMessage', {
        chat_id: message.chat.id,
        text: replyText(message),
        reply_markup: {
          inline_keyboard: [[{ text: 'Открыть кинотеатр 🎬', web_app: { url: urls.app } }]]
        }
      }).then(() => {
        // Only successful deliveries are remembered; Telegram can retry temporary failures.
        completed.add(update.update_id);
        if (completed.size > MAX_COMPLETED_UPDATES) completed.delete(completed.values().next().value);
      });
      pending.set(update.update_id, delivery);
    }
    try {
      await delivery;
      return response.json({ ok: true });
    } catch {
      return response.status(502).json({ ok: false });
    } finally {
      if (pending.get(update.update_id) === delivery) pending.delete(update.update_id);
    }
  }

  app.post(WEBHOOK_PATH, authorize, express.json({ limit: '64kb' }), handleUpdate,
    (error, request, response, next) => {
      // Parser errors may contain private message fragments. Keep the response and logs empty of them.
      response.status(error.type === 'entity.too.large' ? 413 : 400).json({ ok: false });
    });

  return { enabled: true, configure };
}

module.exports = { installTelegramBot };
