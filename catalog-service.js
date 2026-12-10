'use strict';

// Metadata only: Cinemeta does not supply video links here.
// Official endpoint: https://github.com/Stremio/stremio-official-addons/blob/master/index.json
// Catalog protocol: https://github.com/Stremio/stremio-addon-sdk/blob/master/docs/api/requests/defineCatalogHandler.md
const ORIGIN = 'https://v3-cinemeta.strem.io';
// Limit untrusted upstream search responses, not the packaged browse catalogue.
const MAX_SEARCH_MOVIES = 50;
const MAX_BODY_BYTES = 512 * 1024;
const POSTER_HOSTS = new Set(['images.metahub.space', 'image.tmdb.org']);
const UNAVAILABLE = 'Поиск по большому каталогу временно недоступен. Попробуйте позже или вставьте ссылку на видео для совместного просмотра.';
const GENRES = {
  Action: 'Боевик', Adventure: 'Приключения', Animation: 'Мультфильм',
  Biography: 'Биография', Comedy: 'Комедия', Crime: 'Криминал',
  Documentary: 'Документальный', Drama: 'Драма', Family: 'Семейный',
  Fantasy: 'Фэнтези', History: 'Исторический', Horror: 'Ужасы',
  Music: 'Музыка', Musical: 'Мюзикл', Mystery: 'Детектив',
  Romance: 'Мелодрама', 'Sci-Fi': 'Фантастика', Sport: 'Спорт',
  Thriller: 'Триллер', War: 'Военный', Western: 'Вестерн'
};
const genreNames = new Map(Object.entries(GENRES).flatMap(([en, ru]) =>
  [[en.toLowerCase(), ru], [ru.toLocaleLowerCase('ru'), ru]]));

function text(value, limit = 180) {
  if (typeof value !== 'string') return '';
  return value.slice(0, Math.max(limit * 4, 1024))
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ')
    .replace(/[\u202a-\u202e\u2066-\u2069]/g, '')
    .replace(/[<>]/g, '')
    .replace(/\s+/gu, ' ').trim().slice(0, limit);
}

function imdbId(value) {
  return typeof value === 'string' && /^tt\d{7,10}$/.test(value) ? value : '';
}

function safeUrl(value, poster = false) {
  if (typeof value !== 'string' || value.length > 2048 || /[\u0000-\u0020\u007f]/.test(value)) return '';
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || (url.port && url.port !== '443')) return '';
    if (poster && !POSTER_HOSTS.has(url.hostname)) return '';
    return url.href;
  } catch { return ''; }
}

function year(value) {
  const match = String(typeof value === 'number' || typeof value === 'string' ? value : '').match(/^(\d{4})(?:$|[-–\s])/);
  const result = match ? Number(match[1]) : 0;
  return result >= 1800 && result <= 2200 ? result : '';
}

function genreLabel(value) {
  const label = text(value, 40);
  return genreNames.get(label.toLocaleLowerCase('ru')) || label;
}

function genres(value) {
  const values = Array.isArray(value) ? value.slice(0, 8) : typeof value === 'string' ? value.split(',').slice(0, 8) : [];
  return [...new Set(values.map(genreLabel).filter(Boolean))];
}

function actors(value) {
  return Array.isArray(value)
    ? value.slice(0, 8).map(item => text(item, 70)).filter(Boolean).join(', ').slice(0, 560)
    : text(value, 560);
}

function normalizeLocal(raw, index) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const title = text(raw.title);
  if (!title) return null;
  const id = typeof raw.id === 'number' ? String(raw.id) : text(raw.id, 80);
  const labels = genres(raw.genre);
  const link = safeUrl(typeof raw.link === 'string' ? raw.link.trim() : '');
  return {
    imdbId: imdbId(raw.imdbId) || imdbId(raw.imdb_id) || imdbId(raw.id),
    genres: labels,
    movie: {
      id: id || `local-${index + 1}`, title, originalTitle: text(raw.originalTitle), year: year(raw.year),
      genre: labels.join(', ') || 'Фильм', actors: actors(raw.actors),
      poster: safeUrl(raw.poster, true), link,
      sourceLabel: text(raw.sourceLabel, 80) || (link ? 'Подборка' : '')
    }
  };
}

function normalizeMeta(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) || (raw.type && raw.type !== 'movie')) return null;
  const id = imdbId(raw.imdb_id) || imdbId(raw.id);
  const title = text(raw.name);
  if (!id || !title) return null;
  const labels = genres(raw.genres || raw.genre);
  return {
    imdbId: id, genres: labels,
    movie: {
      id, title, year: year(raw.releaseInfo || raw.year),
      genre: labels.join(', ') || 'Фильм', actors: actors(raw.cast || raw.actors),
      poster: safeUrl(raw.poster, true), link: '', sourceLabel: 'Cinemeta'
    }
  };
}

function boundedOption(value, fallback, maximum) {
  return Number.isInteger(value) && value > 0 ? Math.min(value, maximum) : fallback;
}

async function readJson(response) {
  const declaredBytes = Number(response.headers?.get?.('content-length'));
  if (declaredBytes > MAX_BODY_BYTES) throw new Error('Catalog response too large');
  if (!response.body?.getReader) return response.json();
  const reader = response.body.getReader();
  let length = 0;
  const chunks = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new Error('Catalog response too large');
      }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  return JSON.parse(Buffer.concat(chunks, length).toString('utf8'));
}

/**
 * search({ query = '', genre = 'Все' }) -> { movies, query, provider, warning }
 * Empty/one-character queries search local records only. Long queries are rejected
 * without an upstream call. `year` is a number or ''. External `link` is always ''.
 * Optional clock/limits support deterministic tests; production limits are capped.
 */
function createCatalogService({
  localMovies = [], fetchImpl = globalThis.fetch, now = Date.now,
  cacheTtlMs = 5 * 60 * 1000, cacheMaxEntries = 100,
  timeoutMs = 6000, maxConcurrentRequests = 4
} = {}) {
  const ttl = boundedOption(cacheTtlMs, 300000, 300000);
  const capacity = boundedOption(cacheMaxEntries, 100, 100);
  const timeout = boundedOption(timeoutMs, 6000, 6000);
  const concurrency = boundedOption(maxConcurrentRequests, 4, 8);
  const localByKey = new Map();
  for (const [index, raw] of (Array.isArray(localMovies) ? localMovies : []).entries()) {
    const entry = normalizeLocal(raw, index);
    if (!entry) continue;
    const key = entry.imdbId || entry.movie.id;
    const previous = localByKey.get(key);
    if (!previous || (!previous.movie.link && entry.movie.link)) localByKey.set(key, entry);
  }
  const local = [...localByKey.values()];
  const localByImdb = new Map(local.filter(entry => entry.imdbId).map(entry => [entry.imdbId, entry]));
  const cache = new Map();
  const inFlight = new Map();

  async function fetchSearch(query) {
    const key = query.toLocaleLowerCase('ru');
    const cached = cache.get(key);
    if (cached && cached.expiresAt > now()) {
      cache.delete(key);
      cache.set(key, cached);
      return cached.entries;
    }
    cache.delete(key);
    if (inFlight.has(key)) return inFlight.get(key);
    if (inFlight.size >= concurrency) throw new Error('Catalog is busy');

    const pending = (async () => {
      const signal = AbortSignal.timeout(timeout);
      let abortHandler;
      const aborted = new Promise((resolve, reject) => {
        abortHandler = () => reject(new Error('Catalog timed out'));
        signal.addEventListener('abort', abortHandler, { once: true });
      });
      try {
        const request = (async () => {
          const response = await fetchImpl(`${ORIGIN}/catalog/movie/top/search=${encodeURIComponent(query)}.json`, {
            signal, redirect: 'error', headers: { Accept: 'application/json' }
          });
          if (!response?.ok) throw new Error('Catalog request failed');
          const data = await readJson(response);
          if (!data || !Array.isArray(data.metas)) throw new Error('Invalid catalog response');
          return data.metas.slice(0, MAX_SEARCH_MOVIES).map(normalizeMeta).filter(Boolean);
        })();
        const entries = await Promise.race([request, aborted]);
        cache.set(key, { entries, expiresAt: now() + ttl });
        while (cache.size > capacity) cache.delete(cache.keys().next().value);
        return entries;
      } finally { signal.removeEventListener('abort', abortHandler); }
    })();
    inFlight.set(key, pending);
    try { return await pending; }
    finally { inFlight.delete(key); }
  }

  async function search({ query = '', genre = 'Все' } = {}) {
    const cleanedQuery = text(query, 121);
    const tooLong = cleanedQuery.length > 120 || (typeof query === 'string' && query.length > 1024);
    const normalizedQuery = cleanedQuery.slice(0, 120);
    const searchTerm = normalizedQuery.toLocaleLowerCase('ru');
    const selectedGenre = genreLabel(genre) || 'Все';
    const matchesGenre = entry => selectedGenre.toLocaleLowerCase('ru') === 'все' || entry.genres.includes(selectedGenre);
    const localMatches = local.filter(entry =>
      !searchTerm || `${entry.movie.title} ${entry.movie.originalTitle} ${entry.movie.actors}`.toLocaleLowerCase('ru').includes(searchTerm));
    const result = (entries, provider, warning = '') => ({
      movies: entries.filter(matchesGenre).map(entry => ({ ...entry.movie })),
      query: normalizedQuery, provider, warning
    });
    if (tooLong) return result(localMatches, 'local', 'Для поиска введите от 2 до 120 символов.');
    if (normalizedQuery.length < 2) return result(localMatches, 'local');

    try {
      const remote = await fetchSearch(normalizedQuery);
      const merged = new Map(localMatches.map(entry => [entry.imdbId || entry.movie.id, entry]));
      for (const entry of remote) {
        const preferred = localByImdb.get(entry.imdbId);
        const resolved = preferred ? {
          ...preferred, genres: [...new Set([...preferred.genres, ...entry.genres])]
        } : entry;
        const previous = merged.get(entry.imdbId);
        if (previous) {
          merged.set(entry.imdbId, { ...previous, genres: [...new Set([...previous.genres, ...resolved.genres])] });
        } else merged.set(entry.imdbId, resolved);
      }
      return result([...merged.values()], 'cinemeta');
    } catch { return result(localMatches, 'local', UNAVAILABLE); }
  }

  return { search };
}

module.exports = { createCatalogService };
