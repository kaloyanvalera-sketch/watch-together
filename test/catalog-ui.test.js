'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const catalog = fs.readFileSync(path.join(__dirname, '..', 'catalog.js'), 'utf8');

function catalogBrowser() {
  const elements = new Map(), requests = [], watched = [], timers = new Map();
  let nextTimer = 1;
  class Element {
    constructor(tagName = 'div') {
      this.tagName = tagName; this.children = []; this.textContent = ''; this.value = '';
      this.hidden = false; this.listeners = new Map(); this.attributes = new Map();
      this.focused = false; this.scrolls = [];
    }
    append(...children) { this.children.push(...children); }
    prepend(...children) { this.children.unshift(...children); }
    replaceChildren(...children) { this.children = children; }
    addEventListener(name, fn) { this.listeners.set(name, fn); }
    setAttribute(name, value) { this.attributes.set(name, value); }
    focus() { this.focused = true; }
    scrollIntoView(options) { this.scrolls.push(options); }
    remove() { this.removed = true; }
    click() { return this.listeners.get('click')?.(); }
  }
  for (const id of ['source-context', 'link', 'screen', 'list', 'find', 'catalog-note', 'genres', 'catalog-search', 'watch-by-link']) {
    elements.set(id, new Element());
  }
  elements.get('source-context').hidden = true;
  const context = vm.createContext({
    document: { getElementById: id => elements.get(id), createElement: tag => new Element(tag) },
    window: { matchMedia: () => ({ matches: true }), watch: async url => watched.push(url) },
    MOVIES: [], URLSearchParams, AbortController,
    setTimeout: fn => { const id = nextTimer++; timers.set(id, fn); return id; },
    clearTimeout: id => timers.delete(id),
    // Deliberately allow an aborted request to resolve: a late response must
    // still be rejected by the catalogue's generation check.
    fetch: (url, options) => new Promise((resolve, reject) => requests.push({ url, options, resolve, reject }))
  });
  vm.runInContext(catalog, context, { filename: 'catalog.js' });
  async function flush() { for (let i = 0; i < 6; i++) await Promise.resolve(); }
  async function respond(index, body) {
    requests[index].resolve({ ok: true, json: async () => body });
    await flush();
  }
  function submit(query) {
    elements.get('find').value = query;
    elements.get('catalog-search').listeners.get('submit')({ preventDefault() {} });
  }
  function descendants(element) { return [element, ...element.children.flatMap(descendants)]; }
  function button(label) {
    const match = descendants(elements.get('list')).find(element => element.tagName === 'button' && element.textContent === label);
    assert.ok(match, `Expected catalogue button: ${label}`);
    return match;
  }
  const listText = () => descendants(elements.get('list')).map(element => element.textContent).join(' ');
  return { elements, requests, watched, respond, submit, button, listText };
}

test('a film missing from the catalogue offers a link action and focuses its input', async () => {
  const h = catalogBrowser();
  h.submit('Несуществующий фильм');
  await h.respond(1, { movies: [] });
  assert.match(h.listText(), /Несуществующий фильм.*не найден/);
  h.button('Вставить ссылку на фильм').click();
  assert.equal(h.elements.get('link').focused, true);
  assert.equal(h.elements.get('link').scrolls.length, 1);
  assert.equal(h.elements.get('source-context').hidden, false);
  assert.match(h.elements.get('source-context').textContent, /Несуществующий фильм/);
  assert.equal(h.watched.length, 0);
});

test('a found film without a playable source uses the link fallback without calling watch', async () => {
  const h = catalogBrowser();
  await h.respond(0, { movies: [{ title: 'Фильм без источника', year: 2001, genre: 'Драма', link: '' }] });
  h.elements.get('link').value = 'https://youtu.be/dQw4w9WgXcQ';
  h.button('Вставить ссылку').click();
  assert.equal(h.watched.length, 0);
  assert.equal(h.elements.get('link').value, '', 'the previously selected film must not remain in the fallback input');
  assert.equal(h.elements.get('link').focused, true);
  assert.equal(h.elements.get('source-context').hidden, false);
  assert.match(h.elements.get('source-context').textContent, /Фильм без источника/);
});

test('a film with a source starts through the shared watch function exactly once', async () => {
  const h = catalogBrowser();
  const link = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
  await h.respond(0, { movies: [{ title: 'Фильм с источником', genre: 'Комедия', link }] });
  h.button('Смотреть вместе').click();
  assert.deepEqual(h.watched, [link]);
  assert.equal(h.elements.get('link').value, link);
  assert.equal(h.elements.get('source-context').hidden, true);
  assert.equal(h.elements.get('screen').scrolls.length, 1);
});

test('late responses from old searches cannot replace the newest results', async () => {
  const h = catalogBrowser();
  h.submit('Старый запрос');
  h.submit('Новый запрос');
  assert.equal(h.requests[1].options.signal.aborted, true);
  await h.respond(2, { movies: [{ title: 'Новый результат', link: '' }] });
  await h.respond(1, { movies: [{ title: 'Старый результат', link: '' }] });
  await h.respond(0, { movies: [{ title: 'Начальная подборка', link: '' }] });
  assert.match(h.listText(), /Новый результат/);
  assert.doesNotMatch(h.listText(), /Старый результат|Начальная подборка/);
  assert.equal(h.elements.get('list').attributes.get('aria-busy'), 'false');
  assert.match(h.elements.get('catalog-note').textContent, /Найдено: 1/);
});
