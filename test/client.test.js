'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { webcrypto } = require('node:crypto');

const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const YOUTUBE = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
const RUTUBE = 'https://rutube.ru/video/7716bd3e665725c3c008ae7ab4ff02e2/';

// These tests run the actual browser script. Provider mocks implement only their
// documented API, while a controllable clock exercises delayed SDKs and events.
function browser(options = {}) {
  let now = 100000, nextTimer = 1, revision = 0;
  const timers = new Map(), elements = new Map(), events = new Map();
  const scripts = [], sent = [], commands = [], youtubePlayers = [], copied = [], shares = [];
  const location = new URL(options.url || 'https://watch.example/?room=test-room');
  class Element {
    constructor(tag = 'div') {
      this.tagName = tag; this.children = []; this.textContent = ''; this.value = ''; this.disabled = false;
      this.listeners = new Map();
      this.contentWindow = { postMessage: (data, origin) => commands.push({ ...JSON.parse(data), origin }) };
    }
    append(...children) { this.children.push(...children); }
    replaceChildren(...children) { this.children = children; }
    addEventListener(name, fn) { this.listeners.set(name, fn); }
    remove() { this.removed = true; }
  }
  for (const id of ['screen', 'msg', 'link', 'open', 'sync', 'invite', 'copy-invite', 'play', 'pause', 'back10', 'forward10', 'connection', 'room-code', 'participants', 'now-playing']) {
    elements.set(id, new Element());
  }
  const socketEvents = new Map();
  const socket = {
    id: 'my-socket', connected: false,
    on(name, fn) { socketEvents.set(name, fn); return this; },
    emit(name, data, ack) { sent.push({ name, data: data === undefined ? undefined : JSON.parse(JSON.stringify(data)), ack }); },
    connect() { this.connected = true; socketEvents.get('connect')?.(); },
    volatile: { emit(name, data) { if (socket.connected) socket.emit(name, data); } }
  };
  function schedule(fn, delay, interval = false) {
    const id = nextTimer++;
    timers.set(id, { fn, at: now + delay, interval: interval ? delay : 0 });
    return id;
  }
  const document = {
    getElementById: id => elements.get(id) || null,
    createElement: tag => new Element(tag),
    head: { append: script => scripts.push(script) },
    addEventListener() {}, visibilityState: 'visible'
  };
  const window = {
    crypto: webcrypto, location,
    history: { replaceState(_data, _title, url) { location.href = url; } },
    WATCH_TOGETHER_CONFIG: options.config || {},
    addEventListener(name, fn) { if (!events.has(name)) events.set(name, new Set()); events.get(name).add(fn); },
    removeEventListener(name, fn) { events.get(name)?.delete(fn); },
    io: options.noSocket ? undefined : () => socket
  };
  if (options.telegram) window.Telegram = { WebApp: {
    initData: 'authenticated-telegram-data', initDataUnsafe: {}, ready() {}, expand() {},
    openTelegramLink: link => shares.push(link), ...options.telegram
  } };
  class Clock extends Date { static now() { return now; } }
  const context = vm.createContext({ window, document, location, console, URL, URLSearchParams, Uint8Array,
    Date: Clock, navigator: { clipboard: { writeText: async value => copied.push(value) } },
    setTimeout: (fn, delay) => schedule(fn, delay), setInterval: (fn, delay) => schedule(fn, delay, true),
    clearTimeout: id => timers.delete(id), clearInterval: id => timers.delete(id)
  });
  vm.runInContext(app, context, { filename: 'app.js' });
  const room = elements.get('room-code').textContent;
  function state(data = {}) {
    if (data.revision !== undefined) revision = data.revision;
    else revision += 1;
    socketEvents.get('state')?.({ room, url: '', playing: false, time: 0, serverTime: now, revision, ...data });
  }
  if (!options.noSocket) state({ revision: 0 });
  async function flush() { for (let i = 0; i < 5; i++) await Promise.resolve(); }
  async function advance(ms) {
    const end = now + ms;
    while (true) {
      const next = [...timers.entries()].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
      if (!next) break;
      const [id, timer] = next;
      now = timer.at;
      if (timer.interval) timer.at += timer.interval; else timers.delete(id);
      timer.fn();
      await flush();
    }
    now = end;
    await flush();
  }
  function rt(type, data = {}, extra = {}) {
    const iframe = elements.get('screen').children[0];
    const event = { source: iframe?.contentWindow, origin: 'https://rutube.ru', data: JSON.stringify({ type, data }), ...extra };
    for (const fn of events.get('message') || []) fn(event);
  }
  function installYoutube() {
    window.YT = { Player: class {
      constructor(el, opts) { this.opts = opts; this.currentTime = 0; this.calls = []; youtubePlayers.push(this); }
      playVideo() { this.calls.push(['play']); }
      pauseVideo() { this.calls.push(['pause']); }
      seekTo(time) { this.currentTime = time; this.calls.push(['seek', time]); }
      getCurrentTime() { return this.currentTime; }
      destroy() { this.destroyed = true; }
    } };
    window.onYouTubeIframeAPIReady?.();
  }
  return { context, window, location, room, elements, scripts, sent, commands, socket, socketEvents, youtubePlayers,
    copied, shares, state, rt, installYoutube, flush, advance,
    updates: () => sent.filter(e => e.name === 'update').map(e => e.data),
    click: id => elements.get(id).onclick?.(),
    watch: link => context.watch(link)
  };
}

test('ordinary browser creates a persistent crypto room and shares only its safe URL', async () => {
  const h = browser({ url: 'https://watch.example/?tgWebAppData=secret#tgWebAppData=another-secret' });
  assert.match(h.room, /^[a-f0-9]{32}$/);
  assert.equal(h.location.searchParams.get('room'), h.room);
  await h.click('copy-invite');
  assert.equal(h.copied[0], 'https://watch.example/?room=' + h.room);
  const reloaded = browser({ url: h.location.href });
  assert.equal(reloaded.room, h.room);
});

test('Telegram invitation uses the configured bot and opens a share chooser', async () => {
  const h = browser({ telegram: { initDataUnsafe: { start_param: 'couple_room' } }, config: { miniAppUrl: 'https://t.me/my_watch_bot/watch' } });
  await h.click('invite');
  const share = new URL(h.shares[0]);
  assert.equal(share.pathname, '/share/url');
  assert.equal(share.searchParams.get('url'), 'https://t.me/my_watch_bot/watch?startapp=couple_room');
  assert.ok(!h.shares[0].includes('bober_films_bot'));
});

test('URL form works before YouTube SDK is ready and does not construct an undefined player', async () => {
  const h = browser();
  assert.equal(h.scripts.length, 0, 'SDKs are lazy');
  h.elements.get('link').value = YOUTUBE;
  await h.click('open');
  assert.equal(h.updates().length, 1);
  h.state({ ...h.updates()[0], revision: 1, source: h.socket.id });
  assert.equal(h.scripts[0].src, 'https://www.youtube.com/iframe_api');
  assert.equal(h.youtubePlayers.length, 0);
  h.installYoutube(); await h.flush();
  assert.equal(h.youtubePlayers.length, 1);
});

test('an older SDK wait cannot replace a newer video', async () => {
  const h = browser();
  h.state({ url: YOUTUBE, playing: true, time: 30 });
  h.state({ url: RUTUBE, playing: false, time: 5 });
  h.rt('player:ready');
  h.installYoutube(); await h.flush();
  assert.equal(h.youtubePlayers.length, 0);
  assert.match(h.elements.get('screen').children[0].src, /^https:\/\/rutube\.ru\//);
  assert.match(h.elements.get('now-playing').textContent, /Rutube/);
});

test('onReady from a removed player cannot regain control of the current room', async () => {
  const h = browser(); h.installYoutube();
  h.state({ url: YOUTUBE }); await h.flush();
  const old = h.youtubePlayers[0];
  h.state({ url: RUTUBE, time: 20 }); h.rt('player:ready');
  old.opts.events.onReady();
  await h.click('forward10');
  assert.equal(old.calls.length, 0);
  assert.ok(old.destroyed);
  assert.ok(h.commands.some(c => c.type === 'player:setCurrentTime'));
});

test('late ready accounts for loading time and requests a fresh server snapshot', async () => {
  const h = browser();
  h.state({ url: RUTUBE, playing: true, time: 100 });
  await h.advance(10000);
  h.rt('player:ready');
  assert.equal(h.commands.find(c => c.type === 'player:setCurrentTime').data.time, 110);
  assert.ok(h.sent.some(e => e.name === 'sync'));
});

test('real pause 500 ms after synchronization is not swallowed by echo suppression', async () => {
  const h = browser();
  h.state({ url: RUTUBE, playing: true, time: 100 }); h.rt('player:ready');
  h.rt('player:currentTime', { time: 100 }); h.rt('player:changeState', { state: 'playing' });
  await h.advance(500);
  h.rt('player:currentTime', { time: 100.5 }); h.rt('player:changeState', { state: 'paused' });
  assert.equal(h.updates().at(-1).playing, false);
  assert.equal(h.updates().at(-1).time, 100.5);
});

test('seeking while paused synchronizes without requiring a play/pause change', async () => {
  const h = browser();
  h.state({ url: RUTUBE, playing: false, time: 20 }); h.rt('player:ready');
  h.rt('player:currentTime', { time: 20 }); h.rt('player:changeState', { state: 'paused' });
  await h.advance(400);
  assert.equal(h.updates().length, 0, 'programmatic seek must not echo');
  h.rt('player:currentTime', { time: 60 }); await h.advance(400);
  assert.equal(h.updates().at(-1).time, 60);
  assert.equal(h.updates().at(-1).playing, false);
});

test('rapid play then pause waits for acceptance and rebases the final pause', async () => {
  const h = browser();
  h.state({ url: RUTUBE, playing: false, time: 20 }); h.rt('player:ready');
  h.rt('player:currentTime', { time: 20 }); await h.advance(400);
  await h.click('play'); await h.click('pause');
  assert.equal(h.updates().length, 1, 'only one update may be in flight');
  assert.equal(h.updates()[0].playing, true);
  h.state({ ...h.updates()[0], revision: 2, source: h.socket.id });
  assert.equal(h.updates().length, 2);
  assert.equal(h.updates()[1].playing, false);
  assert.equal(h.updates()[1].revision, 2, 'queued intention uses the accepted revision');
  assert.equal(h.commands.at(-1).type, 'player:pause', 'the old play acknowledgement must not undo the local pause');
  h.state({ ...h.updates()[1], revision: 3, source: h.socket.id });
  assert.equal(h.updates().length, 2, 'acknowledgements must not echo');
});

test('a delayed ready-sync snapshot cannot undo play while its update is in flight', async () => {
  const h = browser();
  h.state({ url: RUTUBE, playing: false, time: 0, revision: 1 }); h.rt('player:ready');
  await h.click('play');
  h.rt('player:changeState', { state: 'playing' });
  const commandCount = h.commands.length;
  // The sync was requested by onReady before the local play command.
  h.state({ url: RUTUBE, playing: false, time: 0, revision: 1 });
  assert.equal(h.commands.length, commandCount, 'same-revision snapshots must not roll back an in-flight command');
  h.state({ ...h.updates()[0], revision: 2, source: h.socket.id });
  assert.equal(h.commands.at(-1).type, 'player:play');
  assert.equal(h.updates().length, 1, 'state application must not generate a second user intention');
});

test('two quick skips accumulate before the first seek acknowledgement', async () => {
  const h = browser();
  h.state({ url: RUTUBE, playing: false, time: 20 }); h.rt('player:ready');
  h.rt('player:currentTime', { time: 20 }); await h.advance(400);
  await h.click('forward10'); await h.click('forward10');
  assert.equal(h.updates().length, 1);
  assert.equal(h.updates()[0].time, 30);
  h.state({ ...h.updates()[0], revision: 2, source: h.socket.id });
  assert.equal(h.updates()[1].time, 40);
  assert.equal(h.updates()[1].revision, 2);
});

test('delayed SDK callbacks from rapid play and pause preserve the latest user intention', async () => {
  const h = browser();
  h.state({ url: RUTUBE, playing: false, time: 20 }); h.rt('player:ready');
  h.rt('player:currentTime', { time: 20 }); await h.advance(400);
  await h.click('play'); await h.click('pause');
  // The iframe receives both commands before it delivers either state event.
  h.rt('player:changeState', { state: 'playing' });
  h.rt('player:changeState', { state: 'paused' });
  h.state({ ...h.updates()[0], revision: 2, source: h.socket.id });
  assert.equal(h.updates().length, 2);
  assert.equal(h.updates()[1].playing, false);
});

test('user commands use reliable emits even if volatile delivery is unavailable', async () => {
  const h = browser();
  h.socket.volatile.emit = () => { throw new Error('transport is temporarily not writable'); };
  await h.watch(YOUTUBE);
  assert.equal(h.updates().length, 1);
});

test('periodic snapshots repair accumulated drift and wait for pending user commands', async () => {
  const h = browser();
  h.state({ url: RUTUBE, playing: false, time: 20 }); h.rt('player:ready');
  h.rt('player:currentTime', { time: 20 }); await h.advance(400);
  const before = h.sent.filter(e => e.name === 'sync').length;
  await h.advance(10000);
  assert.ok(h.sent.filter(e => e.name === 'sync').length > before);
  await h.click('play');
  const whilePending = h.sent.filter(e => e.name === 'sync').length;
  await h.advance(10000);
  assert.equal(h.sent.filter(e => e.name === 'sync').length, whilePending);
});

test('Rutube ignores malformed messages, other origins and other windows', () => {
  const h = browser(); h.state({ url: RUTUBE });
  assert.doesNotThrow(() => h.rt('player:ready', {}, { data: '{' }));
  h.rt('player:ready', {}, { origin: 'https://unrelated.example' });
  h.rt('player:ready', {}, { source: {} });
  assert.equal(h.elements.get('play').disabled, true);
  h.rt('player:ready');
  assert.equal(h.elements.get('play').disabled, false);
  assert.ok(h.commands.every(c => c.origin === 'https://rutube.ru'));
  h.rt('player:currentTime', {}, { data: { type: 'player:currentTime', data: { time: Infinity } } });
  h.rt('player:changeState', { state: 'playing' });
  assert.equal(h.updates().at(-1).time, 0);
});

test('SDK network failure and timeout become readable errors, and a retry is possible', async () => {
  const h = browser(); h.state({ url: YOUTUBE });
  h.scripts[0].onerror(); await h.flush();
  assert.match(h.elements.get('msg').textContent, /YouTube.*недоступен/);
  h.state({ url: YOUTUBE });
  assert.equal(h.scripts.length, 2);
  await h.advance(12000);
  assert.match(h.elements.get('msg').textContent, /Не удалось загрузить плеер YouTube/);
  assert.equal(h.elements.get('play').disabled, true);
});

test('VK SDK is lazy and a failed VK load does not disable other providers', async () => {
  const h = browser(); h.state({ url: 'https://vkvideo.ru/video-1_2' });
  assert.equal(h.scripts[0].src, 'https://vk.com/js/api/videoplayer.js');
  h.scripts[0].onerror(); await h.flush();
  assert.match(h.elements.get('msg').textContent, /VK Видео/);
  h.state({ url: RUTUBE }); h.rt('player:ready');
  assert.equal(h.elements.get('play').disabled, false);
});

test('disconnect prevents stale actions from entering Socket.IO buffers', async () => {
  const h = browser(); h.state({ url: RUTUBE }); h.rt('player:ready');
  await h.click('play'); await h.click('pause');
  const oldFlight = h.sent.find(e => e.name === 'update');
  h.socket.connected = false; h.socketEvents.get('disconnect')();
  const count = h.updates().length;
  await h.click('play'); await h.watch(YOUTUBE);
  h.rt('player:changeState', { state: 'playing' });
  assert.equal(h.updates().length, count);
  h.socket.connect();
  assert.equal(h.sent.at(-1).name, 'join');
  assert.equal(h.sent.at(-1).data, h.room);
  h.state({ url: RUTUBE, playing: false, time: 0 });
  oldFlight.ack({ ok: true, state: { ...oldFlight.data, room: h.room, revision: 2, source: h.socket.id } });
  assert.equal(h.updates().length, count, 'a command from the previous connection must not release its queued intention');
});

test('rejected update is reconciled even when authoritative source is this socket', async () => {
  const h = browser(); h.state({ url: RUTUBE, playing: false, time: 20 }); h.rt('player:ready');
  h.rt('player:currentTime', { time: 20 }); await h.advance(400);
  await h.click('forward10');
  h.rt('player:currentTime', { time: 30 });
  h.socketEvents.get('room-error')({ message: 'Состояние уже изменилось.' });
  h.state({ url: RUTUBE, playing: false, time: 20, source: h.socket.id });
  assert.equal(h.commands.filter(c => c.type === 'player:setCurrentTime').at(-1).data.time, 20);
});

test('selecting the same video again resets the sender as well as other viewers', async () => {
  const h = browser(); h.state({ url: RUTUBE, playing: false, time: 20 }); h.rt('player:ready');
  h.rt('player:currentTime', { time: 20 }); await h.advance(400);
  h.state({ url: RUTUBE, playing: false, time: 20, revision: 1 });
  await h.watch(RUTUBE);
  h.state({ ...h.updates().at(-1), revision: 2, source: h.socket.id });
  assert.equal(h.commands.filter(c => c.type === 'player:setCurrentTime').at(-1).data.time, 0);
});

test('empty room state clears the player and invalidates outstanding readiness callbacks', async () => {
  const h = browser(); h.installYoutube(); h.state({ url: YOUTUBE }); await h.flush();
  const old = h.youtubePlayers[0];
  h.state({ url: '', playing: false, time: 0 }); old.opts.events.onReady();
  assert.equal(h.elements.get('play').disabled, true);
  assert.match(h.elements.get('screen').children[0].textContent, /Выбери видео/);
  assert.ok(old.destroyed);
});

test('parser rejects misleading hosts and handles official share and embed URLs', () => {
  const h = browser();
  assert.equal(h.context.parse('https://evil.example/youtube.com/watch?v=dQw4w9WgXcQ'), null);
  assert.equal(h.context.parse('javascript:alert(1)'), null);
  assert.equal(h.context.parse('https://youtu.be/dQw4w9WgXcQ').url, YOUTUBE);
  assert.equal(h.context.parse('https://vk.com/video_ext.php?oid=-1&id=2').url, 'https://vkvideo.ru/video-1_2');
});
