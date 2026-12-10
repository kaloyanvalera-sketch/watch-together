'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { setTimeout: delay } = require('node:timers/promises');
const { createCatalogService } = require('../catalog-service');

const LOCAL = {
  id: 'ivan', imdbId: 'tt0070233', title: 'Иван Васильевич меняет профессию',
  year: 1973, genre: 'Комедия', actors: 'Юрий Яковлев',
  link: 'https://rutube.ru/video/0123456789abcdef0123456789abcdef/',
  sourceLabel: 'Мосфильм'
};
const META = {
  id: 'tt0816692', name: 'Interstellar', type: 'movie', releaseInfo: '2014',
  genres: ['Adventure', 'Drama', 'Sci-Fi'], cast: ['Matthew McConaughey'],
  poster: 'https://images.metahub.space/poster/small/tt0816692/img'
};
const response = metas => ({ ok: true, json: async () => ({ metas }) });
const deferred = () => {
  let resolve;
  const promise = new Promise(done => { resolve = done; });
  return { promise, resolve };
};

test('empty and short queries stay local; genre and actor search work', async () => {
  let calls = 0;
  const service = createCatalogService({ localMovies: [LOCAL, { title: 'Другой фильм', year: 2001, genre: 'Драма' }],
    fetchImpl: async () => { calls++; return response([]); } });
  const all = await service.search();
  assert.equal(all.movies.length, 2);
  assert.equal(all.movies[1].id, 'local-2');
  assert.equal(all.provider, 'local');
  assert.equal((await service.search({ genre: 'Комедия' })).movies[0].link, LOCAL.link);
  assert.equal((await service.search({ query: 'И' })).movies.length, 2);
  assert.equal(calls, 0);
  assert.equal((await service.search({ query: 'Яковлев' })).movies[0].id, 'ivan');
  assert.equal(calls, 1);
});

test('known source choices are supported, distinct, bounded and do not trust provider labels', async () => {
  const youtube = 'https://www.youtube.com/watch?v=abcdefghijk';
  const service = createCatalogService({ localMovies: [{ ...LOCAL, sources: [
    { url: LOCAL.link, label: 'duplicate' },
    { url: youtube, label: '<b>Другой плеер</b>', provider: 'rutube' },
    { url: 'https://vk.com/video-12_34', label: 'VK' },
    { url: 'https://rutube.ru.evil.example/video/0123456789abcdef0123456789abcdef/' },
    { url: 'https://rutube.ru/channel/123/' },
    { url: 'javascript:alert(1)' }, null
  ] }], fetchImpl: async () => response([]) });
  const film = (await service.search()).movies[0];
  assert.equal(film.link, LOCAL.link);
  assert.deepEqual(film.sources, [
    { url: LOCAL.link, label: LOCAL.sourceLabel, provider: 'rutube' },
    { url: youtube, label: 'Другой плеер', provider: 'youtube' },
    { url: 'https://vkvideo.ru/video-12_34', label: 'VK', provider: 'vk' }
  ]);
  film.sources[0].url = 'https://evil.example/';
  assert.equal((await service.search()).movies[0].sources[0].url, LOCAL.link);
  const fallback = createCatalogService({ localMovies: [{ title: 'Есть вариант', sources: [{ url: youtube }] }] });
  assert.equal((await fallback.search()).movies[0].link, youtube);
});

test('Russian query is encoded as one path value on the fixed metadata origin', async () => {
  let sent;
  const service = createCatalogService({ fetchImpl: async (url, options) => {
    sent = { url, options }; return response([META]);
  } });
  const query = 'Интерстеллар & ночь/день?';
  const found = await service.search({ query: '  ' + query + '  ' });
  assert.equal(sent.url, 'https://v3-cinemeta.strem.io/catalog/movie/top/search=' + encodeURIComponent(query) + '.json');
  assert.equal(sent.options.redirect, 'error');
  assert.ok(sent.options.signal instanceof AbortSignal);
  assert.equal(found.query, query);
  assert.equal(found.provider, 'cinemeta');
  assert.equal(found.warning, '');
  assert.equal(found.movies[0].year, 2014);
});

test('metadata is bounded, normalized and never imports upstream video links', async () => {
  const metas = [
    { ...META, name: '<b>Interstellar</b>\u0000\u202e', link: 'https://evil.example/film', streams: ['secret'], sources: [{ url: LOCAL.link }] },
    { ...META, id: 'tt1000001', poster: 'javascript:alert(1)' },
    { ...META, id: 'tt1000002', poster: 'https://images.metahub.space.evil.example/a' },
    { ...META, id: 'tt1000003', poster: 'https://user:pass@image.tmdb.org/t/p/w500/a.jpg' },
    { ...META, id: 'tt1000004', poster: 'http://image.tmdb.org/t/p/w500/a.jpg' },
    { ...META, id: 'tt1000005', poster: 'https://image.tmdb.org/t/p/w500/a.jpg', name: 'a'.repeat(500), cast: Array(12).fill('z'.repeat(1000)) },
    { ...META, id: 'evil' }, { ...META, name: { injected: true } },
    { ...META, id: 'tt1000006', type: 'series' }, null
  ];
  const service = createCatalogService({ fetchImpl: async () => response(metas) });
  const found = await service.search({ query: 'inter' });
  assert.equal(found.movies.length, 6);
  assert.equal(found.movies[0].title, 'Interstellar');
  assert.equal(found.movies[0].genre, 'Приключения, Драма, Фантастика');
  for (const movie of found.movies) {
    assert.equal(movie.link, '');
    assert.equal(movie.streams, undefined);
    assert.deepEqual(movie.sources, []);
    assert.ok(movie.title.length <= 180);
    assert.ok(movie.actors.length <= 560);
  }
  assert.ok(found.movies.slice(1, 5).every(movie => movie.poster === ''));
  assert.equal(found.movies[5].poster, 'https://image.tmdb.org/t/p/w500/a.jpg');
});

test('Russian genre filtering includes secondary genres and reuses the query cache', async () => {
  let calls = 0;
  const service = createCatalogService({ fetchImpl: async () => { calls++; return response([META]); } });
  assert.equal((await service.search({ query: 'space', genre: 'Фантастика' })).movies.length, 1);
  assert.equal((await service.search({ query: 'space', genre: 'Комедия' })).movies.length, 0);
  assert.equal(calls, 1);
});

test('IMDb matches preserve verified local source even when local title does not match English query', async () => {
  const service = createCatalogService({ localMovies: [LOCAL], fetchImpl: async () => response([
    { ...META, id: LOCAL.imdbId, name: 'Ivan Vasilyevich Changes His Profession', genres: ['Comedy', 'Sci-Fi'] },
    { ...META, id: LOCAL.imdbId, name: 'Duplicate', genres: ['Comedy'] }
  ]) });
  const found = await service.search({ query: 'Ivan Vasilyevich' });
  assert.equal(found.movies.length, 1);
  assert.equal(found.movies[0].id, LOCAL.id);
  assert.equal(found.movies[0].title, LOCAL.title);
  assert.equal(found.movies[0].link, LOCAL.link);
  assert.equal(found.movies[0].sourceLabel, LOCAL.sourceLabel);
  assert.equal((await service.search({ query: 'Ivan Vasilyevich', genre: 'Фантастика' })).movies.length, 1);
});

test('local duplicate IMDb records favor a playable record', async () => {
  const service = createCatalogService({ localMovies: [{ ...LOCAL, id: 'empty', link: '' }, LOCAL], fetchImpl: async () => response([]) });
  const found = await service.search();
  assert.equal(found.movies.length, 1);
  assert.equal(found.movies[0].id, LOCAL.id);
});

test('a successful empty search is not reported as a provider failure', async () => {
  const service = createCatalogService({ fetchImpl: async () => response([]) });
  const found = await service.search({ query: 'неизвестный фильм' });
  assert.deepEqual(found.movies, []);
  assert.equal(found.provider, 'cinemeta');
  assert.equal(found.warning, '');
});

test('HTTP, JSON and payload errors produce a safe warning and preserve local matches', async () => {
  for (const fetchImpl of [
    async () => ({ ok: false, status: 403 }),
    async () => { throw new Error('secret upstream hostname / token'); },
    async () => ({ ok: true, json: async () => ({ wrong: [] }) }),
    async () => ({ ok: true, json: async () => { throw new Error('raw JSON secret'); } }),
    async () => new Response('x'.repeat(512 * 1024 + 1))
  ]) {
    const service = createCatalogService({ localMovies: [LOCAL], fetchImpl });
    const found = await service.search({ query: 'Иван' });
    assert.equal(found.movies[0].link, LOCAL.link);
    assert.equal(found.provider, 'local');
    assert.match(found.warning, /временно недоступен/);
    assert.doesNotMatch(found.warning, /secret|token|hostname|JSON/);
  }
});

test('timeout aborts and returns a fallback even if the mocked fetch ignores its signal', async () => {
  let signal;
  const service = createCatalogService({ timeoutMs: 15, fetchImpl: async (url, options) => {
    signal = options.signal; return new Promise(() => {});
  } });
  // AbortSignal.timeout is unref'ed; this timer models the running HTTP server.
  const [found] = await Promise.all([service.search({ query: 'test' }), delay(35)]);
  assert.equal(signal.aborted, true);
  assert.equal(found.provider, 'local');
  assert.match(found.warning, /временно недоступен/);
});

test('matching concurrent searches coalesce and cached output cannot be mutated by callers', async () => {
  const gate = deferred();
  let calls = 0;
  const service = createCatalogService({ fetchImpl: async () => { calls++; await gate.promise; return response([META]); } });
  const first = service.search({ query: 'Интерстеллар' });
  const second = service.search({ query: 'ИНТЕРСТЕЛЛАР', genre: 'Драма' });
  assert.equal(calls, 1);
  gate.resolve();
  const [a, b] = await Promise.all([first, second]);
  a.movies[0].title = 'mutated';
  assert.equal(b.movies[0].title, META.name);
  assert.equal((await service.search({ query: 'Интерстеллар' })).movies[0].title, META.name);
  assert.equal(calls, 1);
});

test('LRU cache is bounded and entries expire after the configured TTL', async () => {
  let now = 1000;
  const calls = [];
  const service = createCatalogService({ cacheMaxEntries: 2, cacheTtlMs: 100, now: () => now,
    fetchImpl: async url => { calls.push(url); return response([]); } });
  await service.search({ query: 'alpha' });
  await service.search({ query: 'beta' });
  await service.search({ query: 'alpha' });
  await service.search({ query: 'gamma' });
  await service.search({ query: 'alpha' });
  assert.equal(calls.length, 3);
  await service.search({ query: 'beta' });
  assert.equal(calls.length, 4);
  now += 101;
  await service.search({ query: 'beta' });
  assert.equal(calls.length, 5);
});

test('cache capacity cannot exceed 100 even if a larger option is requested', async () => {
  let calls = 0;
  const service = createCatalogService({ cacheMaxEntries: 1000,
    fetchImpl: async () => { calls++; return response([]); } });
  for (let index = 0; index <= 100; index++) await service.search({ query: 'movie-' + index });
  await service.search({ query: 'movie-0' });
  assert.equal(calls, 102);
});

test('different queries cannot create unlimited simultaneous upstream requests', async () => {
  const gate = deferred();
  let calls = 0;
  const service = createCatalogService({ maxConcurrentRequests: 1,
    fetchImpl: async () => { calls++; await gate.promise; return response([]); } });
  const pending = service.search({ query: 'first' });
  const busy = await service.search({ query: 'second' });
  assert.match(busy.warning, /временно недоступен/);
  assert.equal(calls, 1);
  gate.resolve();
  await pending;
  assert.equal((await service.search({ query: 'second' })).warning, '');
  assert.equal(calls, 2);
});

test('upstream search is capped at 50 movies and long queries do not reach the provider', async () => {
  let calls = 0;
  const service = createCatalogService({ fetchImpl: async () => {
    calls++;
    return response(Array.from({ length: 75 }, (_, index) => ({ ...META, id: 'tt' + (1000000 + index) })));
  } });
  assert.equal((await service.search({ query: 'all' })).movies.length, 50);
  const long = await service.search({ query: 'a'.repeat(121) });
  assert.equal(long.provider, 'local');
  assert.equal(long.query.length, 120);
  assert.match(long.warning, /120/);
  assert.equal(calls, 1);
});

test('the whole saved catalogue is available for browsing beyond the old 50-film limit', async () => {
  let calls = 0;
  const saved = Array.from({ length: 160 }, (_, index) => ({
    id: 'saved-' + index, imdbId: 'tt' + (2000000 + index),
    title: 'Фильм ' + index, year: 2000 + index % 20,
    genre: index % 2 ? 'Комедия, Семейный' : 'Драма', link: ''
  }));
  saved[145] = { ...saved[145], link: LOCAL.link, sourceLabel: 'Мосфильм' };
  const service = createCatalogService({ localMovies: saved,
    fetchImpl: async () => { calls++; return response([]); } });
  const all = await service.search();
  assert.equal(all.movies.length, saved.length);
  assert.equal(all.movies[159].title, 'Фильм 159');
  assert.equal(all.movies.find(movie => movie.id === 'saved-145').link, LOCAL.link);
  const family = await service.search({ genre: 'Семейный' });
  assert.equal(family.movies.length, 80);
  assert.equal(family.movies.at(-1).title, 'Фильм 159');
  assert.equal(calls, 0, 'browsing all saved records must work without the external provider');
});

test('search preserves a verified source beyond the first 50 saved films', async () => {
  const saved = Array.from({ length: 75 }, (_, index) => ({
    id: 'saved-' + index, imdbId: 'tt' + (3000000 + index),
    title: 'Запись ' + index, genre: 'Драма', link: ''
  }));
  saved.push(LOCAL);
  const service = createCatalogService({ localMovies: saved, fetchImpl: async () => response([
    { ...META, id: LOCAL.imdbId, name: 'Ivan Vasilyevich Changes His Profession', genres: ['Comedy'] }
  ]) });
  const found = await service.search({ query: 'Ivan Vasilyevich' });
  assert.equal(found.movies.length, 1);
  assert.equal(found.movies[0].title, LOCAL.title);
  assert.equal(found.movies[0].link, LOCAL.link);
});

test('only supported playback URLs become sources; studio records do not require an IMDb match', async () => {
  const records = [
    { id: 'yt', title: 'На YouTube', link: 'https://youtu.be/dQw4w9WgXcQ?t=10' },
    { id: 'vk', title: 'На VK', link: 'https://vk.com/video_ext.php?oid=-123&id=456&js_api=1' },
    { id: 'rt', title: 'На Rutube', link: 'https://rutube.ru/play/embed/0123456789abcdef0123456789abcdef' },
    { id: 'page', title: 'Страница', link: 'https://www.mosfilm.ru/cinema/film/' },
    { id: 'lookalike', title: 'Подмена', link: 'https://rutube.ru.example.com/video/0123456789abcdef0123456789abcdef/' },
    { id: 'credentials', title: 'Пароль в URL', link: 'https://user:pass@youtube.com/watch?v=dQw4w9WgXcQ' },
    { id: 'port', title: 'Другой порт', link: 'https://youtube.com:8443/watch?v=dQw4w9WgXcQ' },
    { id: 'channel', title: 'Канал', link: 'https://www.youtube.com/@studio' }
  ];
  const service = createCatalogService({ localMovies: records, fetchImpl: async () => response([]) });
  const result = await service.search();
  assert.equal(result.movies.length, records.length);
  assert.deepEqual(result.movies.filter(movie => movie.link).map(movie => [movie.id, movie.link]), [
    ['yt', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'],
    ['vk', 'https://vkvideo.ru/video-123_456'],
    ['rt', LOCAL.link]
  ]);
  assert.equal((await service.search({ query: 'На VK' })).movies[0].id, 'vk');
});

test('aliases, punctuation and ё normalize without making an unavailable sequel playable', async () => {
  const service = createCatalogService({ localMovies: [
    { id: 'dune2', imdbId: 'tt15239678', title: 'Дюна: Часть вторая', aliases: ['Дюна 2', 'Dune 2'], link: '' },
    { id: 'elki', title: 'Ёлки — история', link: LOCAL.link },
    { id: 'spider', title: 'Человек-паук', link: '' }
  ], fetchImpl: async () => response([]) });
  const found = await service.search({ query: 'дюна2' });
  assert.equal(found.movies[0].id, 'dune2');
  assert.equal(found.movies[0].link, '');
  assert.equal((await service.search({ query: 'елки история' })).movies[0].id, 'elki');
  assert.equal((await service.search({ query: 'Человек паук' })).movies[0].id, 'spider');
  found.movies[0].aliases.push('несуществующий псевдоним');
  assert.equal((await service.search({ query: 'несуществующий псевдоним' })).movies.length, 0);
});

test('verified studio and Rutube poster hosts are accepted without accepting host lookalikes', async () => {
  const hosts = ['www.mosfilm.ru', 'mosfilm.ru', 'pic.rtbcdn.ru', 'www.mosfilm.ru.evil.example'];
  const service = createCatalogService({ localMovies: hosts.map((host, index) => ({
    id: 'poster-' + index, title: 'Постер ' + index, poster: `https://${host}/poster.jpg`
  })) });
  const result = await service.search();
  assert.ok(result.movies.slice(0, 3).every(movie => movie.poster));
  assert.equal(result.movies[3].poster, '');
});

test('a unique exact title and year suppress duplicate metadata while keeping a no-IMDb source identity', async () => {
  for (const [title, originalTitle, remoteName, query] of [
    ['Ёлки — история', '', 'Елки: история', 'елки'],
    ['Космическая история', 'Space: Story', 'Space Story', 'space']
  ]) {
    const saved = { id: 'studio-film', title, originalTitle, year: 2020, genre: 'Драма', link: LOCAL.link };
    const service = createCatalogService({ localMovies: [saved], fetchImpl: async () => response([
      { ...META, name: remoteName, releaseInfo: '2020' }
    ]) });
    const result = await service.search({ query });
    assert.equal(result.movies.length, 1);
    assert.equal(result.movies[0].id, saved.id);
    assert.equal(result.movies[0].title, saved.title);
    assert.equal(result.movies[0].link, LOCAL.link);
    assert.equal(result.movies[0].imdbId, undefined);
  }
});

test('different years, missing years and ambiguous local identities retain separate metadata discoveries', async () => {
  const saved = { id: 'studio-film', title: 'Одинаковое название', year: 2020, link: LOCAL.link };
  for (const [records, remoteYear] of [
    [[saved], '2021'],
    [[saved], ''],
    [[{ ...saved, year: '' }], '2020'],
    [[saved, { ...saved, id: 'different-studio-film' }], '2020']
  ]) {
    const service = createCatalogService({ localMovies: records, fetchImpl: async () => response([
      { ...META, name: saved.title, releaseInfo: remoteYear }
    ]) });
    const result = await service.search({ query: 'одинаковое' });
    assert.equal(result.movies.length, records.length + 1);
    const remote = result.movies.find(movie => movie.id === META.id);
    assert.ok(remote, 'uncertain identity must remain a separate discovery');
    assert.equal(remote.link, '', 'the studio source must not transfer to a guessed IMDb identity');
  }
});
