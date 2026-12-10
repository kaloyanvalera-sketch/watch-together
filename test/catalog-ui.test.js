'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const catalog = fs.readFileSync(path.join(__dirname, '..', 'catalog.js'), 'utf8');

function catalogBrowser(localMovies = []) {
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
  for (const id of ['source-context', 'link', 'screen', 'list', 'find', 'catalog-note', 'genres', 'catalog-search', 'watch-by-link', 'catalog-all', 'catalog-playable', 'catalog-sort', 'catalog-more', 'catalog-count', 'catalog-total']) {
    elements.set(id, new Element());
  }
  elements.get('source-context').hidden = true;
  elements.get('catalog-sort').value = 'selection';
  const context = vm.createContext({
    document: { getElementById: id => elements.get(id), createElement: tag => new Element(tag) },
    window: { matchMedia: () => ({ matches: true }), watch: async url => watched.push(url) },
    MOVIES: localMovies, URLSearchParams, AbortController,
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
  function type(query) {
    elements.get('find').value = query;
    elements.get('find').listeners.get('input')();
  }
  function runTimers() {
    const callbacks = [...timers.values()];
    timers.clear();
    callbacks.forEach(callback => callback());
  }
  function sort(value) {
    elements.get('catalog-sort').value = value;
    elements.get('catalog-sort').listeners.get('change')();
  }
  function genre(label) {
    const match = elements.get('genres').children.find(element => element.textContent === label);
    assert.ok(match, `Expected genre button: ${label}`);
    match.click();
  }
  function descendants(element) { return [element, ...element.children.flatMap(descendants)]; }
  function button(label) {
    const match = descendants(elements.get('list')).find(element => element.tagName === 'button' && element.textContent === label);
    assert.ok(match, `Expected catalogue button: ${label}`);
    return match;
  }
  const listText = () => descendants(elements.get('list')).map(element => element.textContent).join(' ');
  const cards = () => elements.get('list').children.filter(element => element.className === 'movie-card');
  const titles = () => cards().map(element => element.children.find(child => child.tagName === 'h3').textContent);
  return { elements, requests, watched, respond, submit, type, runTimers, sort, genre, button, listText, cards, titles, flush };
}

function largeSelection(count = 132) {
  return Array.from({ length: count }, (_, index) => ({
    title: `Фильм ${String(index + 1).padStart(3, '0')}`,
    year: 1900 + index,
    genre: index >= 100 ? 'Драма, Вестерн' : 'Драма, Приключения',
    link: index % 4 === 0 ? `https://rutube.ru/video/${String(index).padStart(32, '0')}/` : ''
  }));
}

test('a large selection appears immediately and every film beyond the first 50 is reachable in pages of 24', async () => {
  const movies = largeSelection();
  const h = catalogBrowser(movies);
  assert.equal(h.cards().length, 24, 'saved films must be visible while the API is still loading');
  assert.equal(h.elements.get('catalog-count').textContent, 'Показано 24 из 132');
  assert.equal(h.elements.get('catalog-total').textContent, '132 фильма в подборке');
  assert.equal(h.requests[0].url, '/api/catalog');
  await h.respond(0, { movies });
  const firstCard = h.cards()[0];
  h.elements.get('catalog-more').click();
  assert.equal(h.cards().length, 48);
  assert.equal(h.cards()[0], firstCard, 'load more should preserve already rendered cards');
  h.elements.get('catalog-more').click();
  assert.equal(h.cards().length, 72);
  assert.equal(h.titles().at(-1), 'Фильм 072');
  h.elements.get('catalog-more').click();
  h.elements.get('catalog-more').click();
  assert.equal(h.elements.get('catalog-more').textContent, 'Показать ещё 12');
  h.elements.get('catalog-more').click();
  assert.equal(h.cards().length, 132);
  assert.equal(h.titles().at(-1), 'Фильм 132');
  assert.equal(new Set(h.titles()).size, 132);
  assert.equal(h.elements.get('catalog-count').textContent, 'Показано 132 из 132');
  assert.equal(h.elements.get('catalog-more').hidden, true);
  assert.equal(h.requests.length, 1, 'pagination should use the whole selection already fetched');
});

test('secondary genres use the complete API selection, including films beyond the first 100', async () => {
  const h = catalogBrowser();
  await h.respond(0, { movies: largeSelection() });
  const labels = h.elements.get('genres').children.map(element => element.textContent);
  assert.deepEqual(labels, ['Все', 'Вестерн', 'Драма', 'Приключения']);
  assert.equal(labels.some(label => label.includes(',')), false);
  h.genre('Вестерн');
  assert.equal(h.cards().length, 24);
  assert.equal(h.titles()[0], 'Фильм 101');
  assert.equal(h.elements.get('catalog-count').textContent, 'Показано 24 из 32');
  h.elements.get('catalog-more').click();
  assert.equal(h.cards().length, 32);
  assert.equal(h.titles().at(-1), 'Фильм 132');
  assert.equal(h.requests.length, 1, 'genre changes must not fetch a truncated server search page');
});

test('pagination resets for genre, playable-only, sorting and a new title search', async () => {
  const movies = largeSelection();
  const h = catalogBrowser(movies);
  await h.respond(0, { movies });
  h.elements.get('catalog-more').click();
  h.genre('Драма');
  assert.equal(h.cards().length, 24);
  h.elements.get('catalog-more').click();
  h.elements.get('catalog-playable').click();
  assert.equal(h.cards().length, 24);
  assert.equal(h.elements.get('catalog-count').textContent, 'Показано 24 из 33');
  assert.doesNotMatch(h.listText(), /Нужна ссылка|Вставить ссылку/);
  h.elements.get('catalog-more').click();
  assert.equal(h.cards().length, 33);
  h.elements.get('catalog-all').click();
  assert.equal(h.cards().length, 24);
  h.elements.get('catalog-more').click();
  h.sort('newest');
  assert.equal(h.cards().length, 24);
  assert.equal(h.titles()[0], 'Фильм 132');
  h.elements.get('catalog-more').click();
  h.submit('Фильм');
  await h.respond(1, { movies });
  assert.equal(h.cards().length, 24);
  assert.equal(h.elements.get('genres').hidden, true);
  assert.equal(h.elements.get('catalog-count').textContent, 'Показано 24 из 132');
  h.submit('');
  await h.respond(2, { movies });
  assert.equal(h.elements.get('genres').hidden, false);
});

test('the default order is curated and can be restored after alphabetical or newest sorting', async () => {
  const movies = [
    { title: 'Яблоко', year: 1999, genre: 'Драма', link: '' },
    { title: 'Бумеранг', year: 2020, genre: 'Драма', link: '' },
    { title: 'Арка', year: 2010, genre: 'Драма', link: '' }
  ];
  const h = catalogBrowser(movies);
  await h.respond(0, { movies });
  assert.deepEqual(h.titles(), ['Яблоко', 'Бумеранг', 'Арка']);
  h.sort('title');
  assert.deepEqual(h.titles(), ['Арка', 'Бумеранг', 'Яблоко']);
  h.sort('newest');
  assert.deepEqual(h.titles(), ['Бумеранг', 'Арка', 'Яблоко']);
  h.sort('selection');
  assert.deepEqual(h.titles(), ['Яблоко', 'Бумеранг', 'Арка']);
});

test('playable-only empty state offers reset and link fallback without treating blank links as playable', async () => {
  const h = catalogBrowser();
  await h.respond(0, { movies: [
    { title: 'Без источника', genre: 'Драма', link: '' },
    { title: 'Пробел вместо ссылки', genre: 'Драма', link: '   ' }
  ] });
  h.elements.get('catalog-playable').click();
  assert.equal(h.cards().length, 0);
  assert.match(h.listText(), /нет готовых источников/);
  assert.equal(h.elements.get('catalog-more').hidden, true);
  h.elements.get('link').value = 'https://youtu.be/dQw4w9WgXcQ';
  h.button('Вставить ссылку на фильм').click();
  assert.equal(h.elements.get('link').value, '');
  assert.equal(h.elements.get('link').focused, true);
  assert.equal(h.watched.length, 0);
  h.button('Сбросить фильтры').click();
  assert.equal(h.cards().length, 2);
  assert.equal(h.elements.get('catalog-all').attributes.get('aria-pressed'), 'true');
});

test('pending searches without local matches never prematurely report a missing film', async () => {
  const h = catalogBrowser(largeSelection());
  h.submit('Новая премьера');
  assert.match(h.listText(), /Ищем «Новая премьера»/);
  assert.doesNotMatch(h.listText(), /не найден|нет фильмов|нет готовых/);
  assert.equal(h.elements.get('list').attributes.get('aria-busy'), 'true');
  h.elements.get('catalog-playable').click();
  assert.doesNotMatch(h.listText(), /не найден|нет фильмов|нет готовых/);
  await h.respond(1, { movies: [{ title: 'Новая премьера', link: '' }] });
  assert.match(h.listText(), /пока нет фильмов с готовым источником/);
  h.elements.get('catalog-all').click();
  assert.deepEqual(h.titles(), ['Новая премьера']);
});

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

test('typing invalidates old results before the debounce expires and a one-letter query stays helpful', async () => {
  const h = catalogBrowser();
  h.submit('Старое название');
  h.type('Новое название');
  assert.equal(h.requests[1].options.signal.aborted, true);
  await h.respond(1, { movies: [{ title: 'Старый результат', link: '' }] });
  assert.doesNotMatch(h.listText(), /Старый результат|не найден/);
  assert.match(h.listText(), /Ищем «Новое название»/);
  h.runTimers();
  await h.respond(2, { movies: [{ title: 'Новый результат', link: '' }] });
  assert.deepEqual(h.titles(), ['Новый результат']);
  h.type('Я');
  h.runTimers();
  assert.equal(h.requests.length, 3, 'one-letter searches should not call the remote API');
  assert.match(h.listText(), /хотя бы два символа/);
  assert.doesNotMatch(h.listText(), /не найден/);
  assert.equal(h.elements.get('list').attributes.get('aria-busy'), 'false');
});

test('an API failure leaves the full saved selection browsable and filterable', async () => {
  const h = catalogBrowser(largeSelection());
  h.requests[0].reject(new Error('offline'));
  await h.flush();
  assert.equal(h.elements.get('catalog-count').textContent, 'Показано 24 из 132');
  assert.match(h.elements.get('catalog-note').textContent, /каталог сейчас недоступен/);
  h.elements.get('catalog-more').click();
  h.elements.get('catalog-more').click();
  assert.equal(h.cards().length, 72);
  h.genre('Вестерн');
  assert.equal(h.titles()[0], 'Фильм 101');
  assert.equal(h.elements.get('catalog-count').textContent, 'Показано 24 из 32');
});
