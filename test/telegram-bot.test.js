const test = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { createServer } = require('node:http');
const express = require('express');
const { installTelegramBot } = require('../telegram-bot');

const TOKEN = '123456:test_token_that_is_not_a_real_bot_credential';
const APP_URL = 'https://watch-together.example/';
const SECRET_HEADER = 'X-Telegram-Bot-Api-Secret-Token';

const telegramResponse = result => ({ ok: true, json: async () => ({ ok: true, result }) });

function mockTelegram({ username = 'bober_films_bot', onCall } = {}) {
  const calls = [];
  return {
    calls,
    async fetchImpl(url, options) {
      const call = {
        method: new URL(url).pathname.split('/').pop(),
        body: JSON.parse(options.body),
        options
      };
      calls.push(call);
      if (onCall) {
        const response = await onCall(call);
        if (response !== undefined) return response;
      }
      return telegramResponse(call.method === 'getMe'
        ? { id: 123456, is_bot: true, username }
        : call.method === 'sendMessage' ? { message_id: 100 } : true);
    },
    sent() { return calls.filter(call => call.method === 'sendMessage'); }
  };
}

function update(id = 1, text = '/start', message = {}) {
  return {
    update_id: id,
    message: {
      message_id: id + 100,
      from: { id: 42, is_bot: false },
      chat: { id: 42, type: 'private' },
      text,
      ...message
    }
  };
}

async function fixture(t, { api = mockTelegram(), configure = true, ...options } = {}) {
  const app = express();
  app.get('/health', (request, response) => response.json({ ok: true }));
  const bot = installTelegramBot(app, { token: TOKEN, appUrl: APP_URL, fetchImpl: api.fetchImpl, ...options });
  const server = createServer(app);
  t.after(() => new Promise(resolve => server.close(resolve)));
  const listening = once(server, 'listening');
  server.listen(0, '127.0.0.1');
  await listening;
  const base = 'http://127.0.0.1:' + server.address().port;
  const configured = configure ? await bot.configure() : undefined;
  const f = {
    api, bot, base, configured,
    get secret() { return api.calls.find(call => call.method === 'setWebhook')?.body.secret_token; },
    async raw(body, secret = f.secret, contentType = 'application/json') {
      const headers = { 'Content-Type': contentType };
      if (secret !== null && secret !== undefined) headers[SECRET_HEADER] = secret;
      const response = await fetch(base + '/telegram/webhook', { method: 'POST', headers, body });
      return { status: response.status, text: await response.text() };
    },
    post(body, secret = f.secret) { return f.raw(JSON.stringify(body), secret); },
    nextRequestBody() {
      return new Promise(resolve => {
        server.once('request', request => request.once('end', () => setImmediate(resolve)));
      });
    }
  };
  return f;
}

test('without a bot token no API request or webhook is installed and the website stays available', async t => {
  const f = await fixture(t, { token: '' });
  assert.equal(f.bot.enabled, false);
  assert.deepEqual(f.configured, { enabled: false, ok: true, status: 'disabled' });
  assert.equal((await f.post(update())).status, 404);
  assert.equal((await fetch(f.base + '/health')).status, 200);
  await f.bot.configure();
  assert.equal(f.api.calls.length, 0);
});

test('configuration checks identity before settings, installs the Mini App menu and a protected webhook', async t => {
  const f = await fixture(t, { configure: false });
  assert.equal(f.bot.enabled, true);
  assert.equal(f.api.calls.length, 0, 'installing the route must not contact Telegram');
  const [first, concurrent] = await Promise.all([f.bot.configure(), f.bot.configure()]);
  assert.deepEqual(first, { enabled: true, ok: true, status: 'configured' });
  assert.deepEqual(concurrent, first);
  assert.deepEqual(f.api.calls.map(call => call.method), [
    'getMe', 'setMyName', 'setMyShortDescription', 'setMyDescription',
    'setMyCommands', 'setChatMenuButton', 'setWebhook'
  ]);
  const bodyFor = method => f.api.calls.find(call => call.method === method).body;
  assert.equal(bodyFor('setMyName').name, 'Бобёр Кино');
  assert.ok(bodyFor('setMyShortDescription').short_description.length <= 120);
  assert.ok(bodyFor('setMyDescription').description.length <= 512);
  assert.match(bodyFor('setMyDescription').description, /Пригласить в комнату/);
  assert.deepEqual(bodyFor('setMyCommands').commands.map(item => item.command), ['start', 'help']);
  assert.deepEqual(bodyFor('setMyCommands').scope, { type: 'all_private_chats' });
  assert.deepEqual(bodyFor('setChatMenuButton'), {
    menu_button: { type: 'web_app', text: 'Кинотеатр', web_app: { url: APP_URL } }
  });
  assert.equal(bodyFor('setWebhook').url, APP_URL + 'telegram/webhook');
  assert.match(f.secret, /^[a-f0-9]{64}$/);
  assert.notEqual(f.secret, TOKEN);
  assert.deepEqual(bodyFor('setWebhook').allowed_updates, ['message']);
  assert.equal(Object.hasOwn(bodyFor('setWebhook'), 'drop_pending_updates'), false);
  assert.equal(f.api.sent().length, 0, 'configuration must never send a greeting on its own');
  for (const { options } of f.api.calls) {
    assert.equal(options.method, 'POST');
    assert.equal(options.redirect, 'error');
    assert.ok(options.signal instanceof AbortSignal);
    assert.equal(options.headers['Content-Type'], 'application/json');
  }
  await f.bot.configure();
  assert.equal(f.api.calls.length, 7, 'successful configuration is idempotent');
});

test('invalid or insecure public URLs fail safely before any API request', async () => {
  for (const appUrl of [undefined, '', 'not a URL', 'http://example.com',
    'https://user:password@example.com', 'https://example.com:3000']) {
    const api = mockTelegram();
    const bot = installTelegramBot(express(), { token: TOKEN, appUrl, fetchImpl: api.fetchImpl });
    assert.deepEqual(await bot.configure(), { enabled: true, ok: false, code: 'INVALID_APP_URL' });
    assert.equal(api.calls.length, 0);
  }
});

test('an unexpected bot is never changed and cannot send a webhook reply', async t => {
  const trusted = await fixture(t);
  const api = mockTelegram({ username: 'some_other_bot' });
  const f = await fixture(t, { api });
  assert.deepEqual(f.configured, { enabled: true, ok: false, code: 'UNEXPECTED_BOT' });
  assert.deepEqual(api.calls.map(call => call.method), ['getMe']);
  assert.equal((await f.post(update(), trusted.secret)).status, 503);
  assert.deepEqual(api.calls.map(call => call.method), ['getMe']);
  assert.equal((await fetch(f.base + '/health')).status, 200);
});

test('missing or malformed bot identity never authorizes mutations', async () => {
  for (const me of [null, {}, { username: 'bober_films_bot' },
    { is_bot: false, username: 'bober_films_bot' }, { is_bot: true, username: 42 }]) {
    const api = mockTelegram({ onCall: () => telegramResponse(me) });
    const bot = installTelegramBot(express(), { token: TOKEN, appUrl: APP_URL, fetchImpl: api.fetchImpl });
    assert.equal((await bot.configure()).code, 'UNEXPECTED_BOT');
    assert.deepEqual(api.calls.map(call => call.method), ['getMe']);
  }
});

test('a webhook waits for configuration and uses the same protected secret across restarts', async t => {
  const first = await fixture(t);
  const restarted = await fixture(t, { configure: false });
  assert.equal((await restarted.post(update(), first.secret)).status, 503);
  assert.equal(restarted.api.calls.length, 0);
  await restarted.bot.configure();
  assert.equal(restarted.secret, first.secret);
  assert.equal((await restarted.post(update(), first.secret)).status, 200);
  assert.equal(restarted.api.sent().length, 1);
});

test('missing and wrong secrets are rejected before parsing private JSON', async t => {
  const f = await fixture(t);
  for (const secret of [null, 'incorrect', '0'.repeat(64), TOKEN]) {
    const response = await f.raw('{private message is not valid JSON', secret);
    assert.equal(response.status, 403);
    assert.equal(response.text, '{"ok":false}');
  }
  assert.equal(f.api.sent().length, 0);
});

test('/start replies in plain Russian with the HTTPS Mini App button and real invite action', async t => {
  const f = await fixture(t);
  for (const [id, command] of [[1, '/start'], [2, '/start@bober_films_bot room_private_value']]) {
    assert.equal((await f.post(update(id, command))).status, 200);
    const body = f.api.sent().at(-1).body;
    assert.equal(body.chat_id, 42);
    assert.match(body.text, /Привет!/);
    assert.match(body.text, /каталоге/);
    assert.match(body.text, /Варианты просмотра/);
    assert.match(body.text, /Пригласить в комнату/);
    assert.doesNotMatch(body.text, /созда[йв].*комнат|room_private_value/i);
    assert.equal(Object.hasOwn(body, 'parse_mode'), false);
    assert.deepEqual(body.reply_markup, {
      inline_keyboard: [[{ text: 'Открыть кинотеатр 🎬', web_app: { url: APP_URL } }]]
    });
  }
});

test('/help gives three steps and unfamiliar text or media gently opens the same Mini App', async t => {
  const f = await fixture(t);
  assert.equal((await f.post(update(1, '/help'))).status, 200);
  const help = f.api.sent()[0].body;
  assert.match(help.text, /1\. Открой кинотеатр/);
  assert.match(help.text, /2\. Выбери фильм/);
  assert.match(help.text, /3\. Нажми «Пригласить в комнату»/);
  for (const [id, text] of [[2, '/unknown'], [3, 'a private message'], [4, undefined]]) {
    const payload = update(id, text);
    if (text === undefined) {
      delete payload.message.text;
      payload.message.sticker = { file_id: 'sample-sticker' };
    }
    assert.equal((await f.post(payload)).status, 200);
    const body = f.api.sent().at(-1).body;
    assert.match(body.text, /Давай заглянем в кинотеатр/);
    assert.doesNotMatch(body.text, /a private message/);
    assert.equal(body.reply_markup.inline_keyboard[0][0].web_app.url, APP_URL);
  }
});

test('only private incoming user messages can cause a reply', async t => {
  const f = await fixture(t);
  const ignored = [
    update(1, '/start', { chat: { id: -10, type: 'group' } }),
    update(2, '/start', { chat: { id: -10, type: 'supergroup' } }),
    update(3, '/start', { chat: { id: -10, type: 'channel' } }),
    update(4, '/start', { from: { id: 12, is_bot: true } }),
    { update_id: 5, edited_message: update().message },
    { update_id: 6, callback_query: { id: 'example' } },
    update(7, '/start', { chat: { id: '42', type: 'private' } }),
    update(8, '/start', { message_id: 0 }),
    { update_id: 9 }
  ];
  for (const payload of ignored) assert.equal((await f.post(payload)).status, 200);
  assert.equal(f.api.sent().length, 0);
});

test('invalid updates, malformed JSON and bodies larger than 64 KB never send or reflect private text', async t => {
  const f = await fixture(t);
  for (const payload of [null, [], {}, { update_id: '1' }, { update_id: -1 }, { update_id: 1.5 }])
    assert.equal((await f.post(payload)).status, 400);
  const malformed = await f.raw('{"private_fragment":');
  assert.equal(malformed.status, 400);
  assert.equal(malformed.text, '{"ok":false}');
  const oversized = await f.post(update(1, 'private_fragment' + 'x'.repeat(70 * 1024)));
  assert.equal(oversized.status, 413);
  assert.equal(oversized.text, '{"ok":false}');
  assert.equal(f.api.sent().length, 0);
});

test('a successful update is acknowledged repeatedly but sends only one reply', async t => {
  const f = await fixture(t);
  for (let count = 0; count < 3; count++) assert.equal((await f.post(update(42))).status, 200);
  assert.equal(f.api.sent().length, 1);
});

test('concurrent duplicate updates share one delivery', async t => {
  let release;
  let started;
  const waiting = new Promise(resolve => { release = resolve; });
  const sending = new Promise(resolve => { started = resolve; });
  const api = mockTelegram({ onCall: async call => {
    if (call.method === 'sendMessage') { started(); await waiting; }
  } });
  const f = await fixture(t, { api });
  const first = f.post(update(10));
  await sending;
  const received = f.nextRequestBody();
  const duplicate = f.post(update(10));
  await received;
  assert.equal(api.sent().length, 1);
  release();
  const results = await Promise.all([first, duplicate]);
  assert.deepEqual(results.map(result => result.status), [200, 200]);
  assert.equal(api.sent().length, 1);
});

test('a failed delivery does not consume the update and the Telegram retry can succeed', async t => {
  let failures = 1;
  const api = mockTelegram({ onCall: call => {
    if (call.method === 'sendMessage' && failures-- > 0)
      throw new Error('Failure contains ' + TOKEN + ' and private incoming text');
  } });
  const f = await fixture(t, { api });
  const failed = await f.post(update(11, 'private incoming text'));
  assert.equal(failed.status, 502);
  assert.equal(failed.text, '{"ok":false}');
  assert.equal((await f.post(update(11))).status, 200);
  assert.equal((await f.post(update(11))).status, 200);
  assert.equal(api.sent().length, 2);
});

test('Telegram API rejection is retryable even when the HTTP transport succeeded', async t => {
  let reject = true;
  const api = mockTelegram({ onCall: call => {
    if (call.method === 'sendMessage' && reject)
      return { ok: true, json: async () => ({ ok: false, error_code: 429, description: TOKEN }) };
  } });
  const f = await fixture(t, { api });
  assert.equal((await f.post(update(12))).status, 502);
  reject = false;
  assert.equal((await f.post(update(12))).status, 200);
  assert.equal(api.sent().length, 2);
});

test('configuration failures are sanitized, leave the site running and permit a later retry', async t => {
  let failing = true;
  const api = mockTelegram({ onCall: call => {
    if (call.method === 'getMe' && failing)
      throw new Error('Fetch failed for https://api.telegram.org/bot' + TOKEN + '/getMe');
  } });
  const f = await fixture(t, { api });
  assert.deepEqual(f.configured, { enabled: true, ok: false, code: 'TELEGRAM_UNAVAILABLE' });
  assert.doesNotMatch(JSON.stringify(f.configured), /test_token/);
  assert.equal((await fetch(f.base + '/health')).status, 200);
  failing = false;
  assert.equal((await f.bot.configure()).ok, true);
  assert.equal((await f.post(update())).status, 200);
  assert.equal(api.calls.filter(call => call.method === 'getMe').length, 2);
});
