'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { once } = require('node:events');
const { webcrypto } = require('node:crypto');
const { setTimeout: delay } = require('node:timers/promises');
const { io } = require('socket.io-client');
const { createWatchServer } = require('../server');

const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const VIDEO = 'https://www.youtube.com/watch?v=aqz-KE-bpKQ';

async function until(condition, message, diagnostic) {
  const deadline = Date.now() + 3000;
  while (Date.now() < deadline) {
    if (condition()) return;
    await delay(5);
  }
  assert.fail(message + (diagnostic ? ': ' + JSON.stringify(diagnostic()) : ''));
}

// Only DOM and the remote provider are replaced. Each copy of app.js talks to
// the real server through its own real Socket.IO connection and acknowledgments.
function viewer(url, options = {}) {
  const location = new URL(url + '/?room=integration-room');
  const elements = new Map(), timeouts = new Set(), intervals = new Set(), players = [];
  class Element {
    constructor() { this.children = []; this.textContent = ''; this.disabled = false; this.value = ''; }
    replaceChildren(...children) { this.children = children; }
    addEventListener() {}
    remove() {}
  }
  for (const id of ['screen', 'msg', 'link', 'open', 'sync', 'invite', 'copy-invite', 'play', 'pause',
    'back10', 'forward10', 'connection', 'room-code', 'participants', 'now-playing']) elements.set(id, new Element());

  class Player {
    constructor(element, playerOptions) {
      this.options = playerOptions; this.position = 0; this.playing = false; this.at = Date.now();
      players.push(this);
      queueMicrotask(() => {
        if (this.destroyed) return;
        playerOptions.events.onReady();
        options.afterReady?.();
      });
    }
    getCurrentTime() { return this.position + (this.playing ? (Date.now() - this.at) / 1000 : 0); }
    seekTo(position) { this.position = position; this.at = Date.now(); }
    setPlaying(playing) {
      const changed = this.playing !== playing;
      this.position = this.getCurrentTime(); this.at = Date.now(); this.playing = playing;
      if (changed) queueMicrotask(() => {
        if (!this.destroyed) this.options.events.onStateChange({ data: playing ? 1 : 2 });
      });
    }
    playVideo() { this.setPlaying(true); }
    pauseVideo() { this.setPlaying(false); }
    destroy() { this.destroyed = true; }
  }

  const socket = io(url, { autoConnect: false, forceNew: true, reconnection: false, transports: ['websocket'] });
  const states = [], errors = [];
  socket.on('state', state => states.push(state));
  socket.on('room-error', error => errors.push(error));
  const document = {
    getElementById: id => elements.get(id) || null,
    createElement: () => new Element(),
    head: { append() { throw new Error('The integration test must not load a remote SDK'); } },
    addEventListener() {}, visibilityState: 'visible'
  };
  const window = {
    crypto: webcrypto, location, YT: { Player }, io: () => socket,
    WATCH_TOGETHER_CONFIG: { miniAppUrl: '' },
    history: { replaceState(_state, _title, href) { location.href = href; } },
    addEventListener() {}, removeEventListener() {}
  };
  const context = vm.createContext({ window, document, location, console, URL, URLSearchParams, Uint8Array,
    Date, navigator: {},
    setTimeout(fn, ms) {
      const timer = setTimeout(() => { timeouts.delete(timer); fn(); }, ms);
      timeouts.add(timer); return timer;
    },
    clearTimeout(timer) { clearTimeout(timer); timeouts.delete(timer); },
    setInterval(fn, ms) { const timer = setInterval(fn, ms); intervals.add(timer); return timer; },
    clearInterval(timer) { clearInterval(timer); intervals.delete(timer); }
  });
  vm.runInContext(source, context, { filename: 'app.js' });
  return {
    socket, states, errors, elements,
    get player() { return players.at(-1); },
    click: id => elements.get(id).onclick(),
    watch: link => context.watch(link),
    close() {
      for (const timer of timeouts) clearTimeout(timer);
      for (const timer of intervals) clearInterval(timer);
      socket.disconnect();
    }
  };
}

test('real clients and server agree on playback, paused seeking and a late viewer', { timeout: 10000 }, async t => {
  const server = createWatchServer();
  const viewers = [], updates = [];
  server.io.on('connection', socket => {
    socket.on('update', (data, ack) => updates.push({ socket: socket.id, data, hasAck: typeof ack === 'function' }));
  });
  t.after(async () => {
    for (const tab of viewers) tab.close();
    await server.close();
  });
  const listening = once(server.http, 'listening');
  server.http.listen(0, '127.0.0.1');
  await listening;
  const base = 'http://127.0.0.1:' + server.http.address().port;
  // Click as soon as the player is ready, while its initial sync reply is still
  // in flight. A same-revision snapshot must not undo this newer local action.
  const a = viewer(base, { afterReady: () => a.click('play') }), b = viewer(base);
  viewers.push(a, b);
  await until(() => [a, b].every(tab => tab.elements.get('participants').textContent === 'В комнате: 2'), 'Both app instances must join the same room');

  assert.equal(await a.watch(VIDEO), true);
  await until(() => [a, b].every(tab => tab.player && !tab.elements.get('play').disabled), 'Selection must create a ready player in both app instances');
  assert.ok([a, b].every(tab => tab.states.at(-1).url === VIDEO));

  await until(() => a.player.playing && b.player.playing && b.states.at(-1).playing, 'Play must reach both players',
    () => ({ a: { playing: a.player.playing, states: a.states.slice(-5) }, b: { playing: b.player.playing, states: b.states.slice(-5) }, updates }));
  await delay(35);
  b.click('pause');
  await until(() => !a.player.playing && !b.player.playing && a.states.at(-1).playing === false, 'The second viewer must be able to pause both players');
  assert.ok(Math.abs(a.player.getCurrentTime() - b.player.getCurrentTime()) < 0.25);

  // A paused seek in the embedded player emits no play/pause event. The actual
  // client's observation timer must notice it and send it through the server.
  a.player.seekTo(75);
  await until(() => Math.abs(b.player.getCurrentTime() - 75) < 0.05 && b.states.at(-1).time === 75, 'A paused player seek must reach the other viewer');
  assert.equal(b.player.playing, false);

  a.click('play');
  await until(() => a.player.playing && b.player.playing, 'Playback must resume at the shared position');
  const c = viewer(base);
  viewers.push(c);
  await until(() => c.player?.playing && !c.elements.get('play').disabled
    && a.elements.get('participants').textContent === 'В комнате: 3', 'A late viewer must join the running video');
  assert.equal(c.states.at(-1).url, VIDEO);
  assert.ok(c.states.at(-1).time >= 75);
  assert.ok(Math.abs(a.player.getCurrentTime() - c.player.getCurrentTime()) < 0.25);

  const acceptedCommands = updates.length;
  await delay(450);
  assert.equal(updates.length, acceptedCommands, 'Applying authoritative state must not echo new playback commands');
  assert.deepEqual(viewers.flatMap(tab => tab.errors), []);
  assert.deepEqual(updates.map(update => update.data.revision), [0, 1, 2, 3, 4]);
  assert.ok(updates.every(update => update.hasAck), 'The browser client must use the real acknowledgment callback');
});
