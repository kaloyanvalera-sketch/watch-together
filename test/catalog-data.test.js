'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const movies = require('../movies');
const { createCatalogService } = require('../catalog-service');

test('the shipped home catalogue exposes its whole large selection without a remote request', async () => {
  assert.ok(movies.length >= 300, 'the home page must retain the expanded film library');
  const service = createCatalogService({ localMovies: movies, fetchImpl: async () => {
    throw new Error('Browsing the saved catalogue must not depend on an external API');
  } });
  const result = await service.search();
  assert.equal(result.provider, 'local');
  assert.equal(result.warning, '');
  assert.equal(result.movies.length, movies.length, 'no record may be hidden by a server-side 50-film cap');
  assert.equal(new Set(result.movies.map(movie => movie.id)).size, movies.length);
  assert.ok(result.movies.filter(movie => movie.link).length >= 300, 'retain hundreds of full-film sources, not just metadata cards');
  assert.ok(new Set(result.movies.flatMap(movie => movie.genre.split(',').map(value => value.trim()))).size >= 8);
});

test('saved posters, film identities and playback sources are complete and unambiguous', async () => {
  const identities = new Set(), imdbIds = new Set(), links = new Set();
  const normalized = await createCatalogService({ localMovies: movies }).search();
  const byId = new Map(normalized.movies.map(movie => [movie.id, movie]));
  for (const movie of movies) {
    assert.ok(typeof movie.id === 'string' && movie.id.length > 0);
    assert.ok(!identities.has(movie.id), 'duplicate film: ' + movie.id);
    identities.add(movie.id);
    if (movie.imdbId) {
      assert.match(movie.imdbId, /^tt\d{7,10}$/);
      assert.ok(!imdbIds.has(movie.imdbId), 'duplicate IMDb identity: ' + movie.imdbId);
      imdbIds.add(movie.imdbId);
    }
    assert.ok(movie.title.trim().length > 0);
    assert.ok(Number.isInteger(movie.year) && movie.year >= 1800 && movie.year <= 2200);
    if (movie.poster) {
      const poster = new URL(movie.poster);
      assert.equal(poster.protocol, 'https:');
      assert.ok(['images.metahub.space', 'image.tmdb.org', 'www.mosfilm.ru', 'mosfilm.ru', 'pic.rtbcdn.ru'].includes(poster.hostname));
    }
    assert.equal(byId.get(movie.id)?.poster, movie.poster, 'a shipped poster must survive API normalization');
    if (movie.link) {
      assert.ok(byId.get(movie.id)?.link, 'a shipped source must be supported by the actual player');
      assert.ok(!links.has(movie.link), 'one full-film publication must not represent multiple films');
      links.add(movie.link);
      assert.ok(movie.sourceLabel && movie.sourceLabel.length > 0);
      assert.ok(movie.sourcePage && new URL(movie.sourcePage).protocol === 'https:', 'retain the publisher page used to verify a full film');
      assert.equal(byId.get(movie.id).sources.length, movie.sources.length, 'all saved alternate sources must survive normalization');
      assert.equal(byId.get(movie.id).sources[0].url, byId.get(movie.id).link);
    }
  }
});
