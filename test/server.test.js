const test = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { setTimeout: delay } = require('node:timers/promises');
const { io } = require('socket.io-client');
const { createWatchServer } = require('../server');

const VIDEO = 'https://www.youtube.com/watch?v=aqz-KE-bpKQ';
const OTHER_VIDEO = 'https://www.youtube.com/watch?v=ScMzIvxBSi4';

function nextEvent(socket, event, matches = () => true) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      socket.off(event, handler);
      reject(new Error('Timed out waiting for ' + event));
    }, 3000);
    function handler(value) {
      if (!matches(value)) return;
      clearTimeout(timer);
      socket.off(event, handler);
      resolve(value);
    }
    socket.on(event, handler);
  });
}

async function fixture(t, options) {
  const server = createWatchServer(options);
  const clients = [];
  t.after(async () => {
    for (const socket of clients) socket.disconnect();
    await server.close();
  });
  const listening = once(server.http, 'listening');
  server.http.listen(0, '127.0.0.1');
  await listening;
  const url = 'http://127.0.0.1:' + server.http.address().port;
  return {
    server,
    url,
    async connect() {
      const socket = io(url, {
        autoConnect: false, forceNew: true, reconnection: false, transports: ['websocket']
      });
      clients.push(socket);
      socket.states = [];
      socket.on('state', state => socket.states.push(state));
      const connected = nextEvent(socket, 'connect');
      socket.connect();
      await connected;
      return socket;
    },
    async disconnect(socket) {
      const serverSocket = server.io.sockets.sockets.get(socket.id);
      const disconnected = serverSocket ? once(serverSocket, 'disconnect') : Promise.resolve();
      socket.disconnect();
      await disconnected;
    }
  };
}

const command = (socket, event, ...args) => socket.timeout(3000).emitWithAck(event, ...args);

test('health and public Mini App configuration are available over HTTP', async t => {
  const { url } = await fixture(t, { miniAppUrl: 'https://t.me/my_watch_bot/watch' });
  const health = await fetch(url + '/health');
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { ok: true });
  const config = await fetch(url + '/config.js');
  assert.match(config.headers.get('content-type'), /javascript/);
  assert.equal(config.headers.get('cache-control'), 'no-store');
  assert.equal(await config.text(),
    'window.WATCH_TOGETHER_CONFIG = {"miniAppUrl":"https://t.me/my_watch_bot/watch"};\n');
});

test('empty or invalid Mini App addresses produce a safe web-only configuration', async t => {
  for (const miniAppUrl of ['', 'https://example.com/bot/app', 'javascript:alert(1)', 'https://t.me/bot/app?secret=value']) {
    const { url } = await fixture(t, { miniAppUrl });
    const response = await fetch(url + '/config.js');
    assert.equal(await response.text(), 'window.WATCH_TOGETHER_CONFIG = {"miniAppUrl":""};\n');
  }
});

test('two viewers receive selection, play, pause and seeking while paused', async t => {
  const f = await fixture(t);
  const a = await f.connect();
  const b = await f.connect();
  const initial = await command(a, 'join', 'film-night');
  assert.equal(initial.ok, true);
  assert.equal(initial.state.room, 'film-night');
  assert.equal(initial.state.url, '');
  assert.equal(initial.state.time, 0);
  assert.equal(initial.state.playing, false);
  assert.equal(initial.state.revision, 0);
  const twoPeople = nextEvent(a, 'presence', p => p.room === 'film-night' && p.count === 2);
  await command(b, 'join', 'film-night');
  await twoPeople;

  let revision = 0;
  for (const [sender, viewer, playing, time] of [
    [a, b, false, 0], [a, b, true, 8.5], [a, b, false, 12], [b, a, false, 90]
  ]) {
    const expectedRevision = revision + 1;
    const received = nextEvent(viewer, 'state', s => s.revision === expectedRevision);
    const ownConfirmation = nextEvent(sender, 'state', s => s.revision === expectedRevision);
    const response = await command(sender, 'update', { url: VIDEO, playing, time, revision });
    assert.equal(response.ok, true);
    const [remoteState, ownState] = await Promise.all([received, ownConfirmation]);
    assert.deepEqual(remoteState, ownState);
    assert.deepEqual(remoteState, response.state);
    assert.equal(remoteState.url, VIDEO);
    assert.equal(remoteState.playing, playing);
    assert.equal(remoteState.source, sender.id);
    assert.equal(remoteState.revision, expectedRevision);
    assert.ok(Number.isFinite(remoteState.serverTime));
    if (playing) assert.ok(remoteState.time >= time && remoteState.time < time + 1);
    else assert.equal(remoteState.time, time);
    revision = expectedRevision;
  }
});

test('late joining and sync return the current position of a playing video', async t => {
  const f = await fixture(t);
  const a = await f.connect();
  await command(a, 'join', 'late-join');
  const start = await command(a, 'update', { url: VIDEO, playing: true, time: 30, revision: 0 });
  await delay(35);
  const b = await f.connect();
  const joined = await command(b, 'join', 'late-join');
  const expected = start.state.time + (joined.state.serverTime - start.state.serverTime) / 1000;
  assert.equal(joined.state.playing, true);
  assert.equal(joined.state.url, VIDEO);
  assert.equal(joined.state.revision, 1);
  assert.ok(joined.state.time > 30);
  assert.ok(Math.abs(joined.state.time - expected) < 0.001);
  const synced = await command(b, 'sync');
  assert.equal(synced.state.revision, 1);
  assert.ok(synced.state.time >= joined.state.time);
});

test('room changes remove old membership and keep other rooms independent', async t => {
  const f = await fixture(t);
  const a = await f.connect();
  const b = await f.connect();
  const c = await f.connect();
  await command(a, 'join', 'first');
  await command(b, 'join', 'first');
  await command(c, 'join', 'second');
  const oneLeft = nextEvent(a, 'presence', p => p.room === 'first' && p.count === 1);
  const twoJoined = nextEvent(c, 'presence', p => p.room === 'second' && p.count === 2);
  await command(b, 'join', 'second');
  await Promise.all([oneLeft, twoJoined]);

  await command(a, 'update', { url: VIDEO, playing: false, time: 10, revision: 0 });
  const bState = await command(b, 'sync');
  const cState = await command(c, 'sync');
  assert.equal(bState.state.url, '');
  assert.equal(cState.state.url, '');
  assert.equal(b.states.some(state => state.url === VIDEO), false);
  assert.equal(c.states.some(state => state.url === VIDEO), false);

  const secondRoom = nextEvent(c, 'state', s => s.url === OTHER_VIDEO);
  await command(b, 'update', { url: OTHER_VIDEO, playing: false, time: 7, revision: 0 });
  assert.equal((await secondRoom).room, 'second');
  const aState = await command(a, 'sync');
  assert.equal(aState.state.url, VIDEO);
  assert.equal(aState.state.time, 10);
  assert.equal(a.states.some(state => state.url === OTHER_VIDEO), false);
});

test('invalid rooms and payloads cannot alter or broadcast the accepted state', async t => {
  const f = await fixture(t);
  const a = await f.connect();
  const errorEvent = nextEvent(a, 'room-error');
  assert.equal((await command(a, 'update', { url: VIDEO, playing: false, time: 0 })).ok, false);
  assert.equal(typeof (await errorEvent).message, 'string');
  for (const room of ['', '../private', 'x'.repeat(65), 123, { id: 'room' }])
    assert.equal((await command(a, 'join', room)).ok, false);
  await command(a, 'join', 'valid-room');
  await command(a, 'update', { url: VIDEO, playing: false, time: 42 });
  const b = await f.connect();
  await command(b, 'join', 'valid-room');
  const receivedBefore = b.states.length;
  const base = { url: VIDEO, playing: false, time: 42, revision: 1 };
  const invalid = [
    null, [], 'invalid', {},
    { ...base, url: '' }, { ...base, url: 'javascript:alert(1)' },
    { ...base, url: 'data:text/plain,video' }, { ...base, url: 'https://example.com/' + 'a'.repeat(2048) },
    { ...base, playing: 1 }, { ...base, playing: 'false' },
    { ...base, time: -1 }, { ...base, time: Infinity }, { ...base, time: NaN },
    { ...base, time: '42' }, { ...base, time: null },
    { ...base, revision: -1 }, { ...base, revision: 1.5 }, { ...base, revision: '1' }
  ];
  for (const data of invalid) assert.equal((await command(a, 'update', data)).ok, false);
  assert.equal((await command(a, 'join', 'invalid room')).ok, false);
  const after = await command(b, 'sync');
  assert.equal(after.state.url, VIDEO);
  assert.equal(after.state.time, 42);
  assert.equal(after.state.playing, false);
  assert.equal(after.state.revision, 1);
  assert.equal(b.states.length, receivedBefore + 1);
  assert.equal((await command(a, 'sync')).state.room, 'valid-room');
});

test('leaving a room updates presence and prevents further control of that room', async t => {
  const f = await fixture(t);
  const a = await f.connect();
  const b = await f.connect();
  await command(a, 'join', 'leaving');
  await command(b, 'join', 'leaving');
  const onePerson = nextEvent(a, 'presence', p => p.room === 'leaving' && p.count === 1);
  assert.equal((await command(b, 'leave')).ok, true);
  await onePerson;
  assert.equal((await command(b, 'update', { url: VIDEO, playing: false, time: 0 })).ok, false);
  assert.equal((await command(b, 'sync')).ok, false);
  assert.equal((await command(a, 'sync')).state.url, '');
});

test('a stale revision is rejected, repaired for its sender and can be retried', async t => {
  const f = await fixture(t);
  const a = await f.connect();
  const b = await f.connect();
  await command(a, 'join', 'versions');
  await command(b, 'join', 'versions');
  await command(a, 'update', { url: VIDEO, playing: false, time: 10, revision: 0 });
  const repaired = nextEvent(b, 'state', s => s.revision === 1);
  const stale = await command(b, 'update', { url: OTHER_VIDEO, playing: true, time: 0, revision: 0 });
  assert.equal(stale.ok, false);
  assert.equal((await repaired).url, VIDEO);
  assert.equal(stale.state.time, 10);
  assert.equal((await command(a, 'sync')).state.revision, 1);
  assert.equal(a.states.some(state => state.url === OTHER_VIDEO), false);

  const accepted = nextEvent(a, 'state', s => s.revision === 2);
  const retry = await command(b, 'update', { url: OTHER_VIDEO, playing: false, time: 5, revision: 1 });
  assert.equal(retry.ok, true);
  assert.equal((await accepted).url, OTHER_VIDEO);
});

test('disconnect updates presence and reconnect preserves the room before expiry', async t => {
  const f = await fixture(t, { roomTtlMs: 150 });
  const a = await f.connect();
  const b = await f.connect();
  await command(a, 'join', 'refresh');
  await command(b, 'join', 'refresh');
  await command(a, 'update', { url: VIDEO, playing: false, time: 37, revision: 0 });
  const onePerson = nextEvent(a, 'presence', p => p.room === 'refresh' && p.count === 1);
  await f.disconnect(b);
  await onePerson;
  await f.disconnect(a);

  const replacement = await f.connect();
  const joined = await command(replacement, 'join', 'refresh');
  assert.equal(joined.state.url, VIDEO);
  assert.equal(joined.state.time, 37);
  assert.equal(joined.state.revision, 1);
  await delay(180);
  assert.equal((await command(replacement, 'sync')).state.url, VIDEO);
});

test('an expired empty room returns an explicit empty state', async t => {
  const f = await fixture(t, { roomTtlMs: 25 });
  const a = await f.connect();
  await command(a, 'join', 'expired');
  await command(a, 'update', { url: VIDEO, playing: false, time: 37 });
  await f.disconnect(a);
  await delay(60);
  const b = await f.connect();
  const reset = await command(b, 'join', 'expired');
  assert.equal(reset.state.room, 'expired');
  assert.equal(reset.state.url, '');
  assert.equal(reset.state.playing, false);
  assert.equal(reset.state.time, 0);
  assert.equal(reset.state.revision, 0);
  assert.equal(reset.state.source, undefined);
});
