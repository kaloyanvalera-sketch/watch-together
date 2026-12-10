'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const movies = require('../movies');
const { createCatalogService } = require('../catalog-service');

test('the shipped home catalogue exposes its whole large selection without a remote request', async () => {
  assert.ok(movies.length >= 100, 'the home page must have a large browseable selection');
  const service = createCatalogService({ localMovies: movies, fetchImpl: async () => {
    throw new Error('Browsing the saved catalogue must not depend on an external API');
  } });
  const result = await service.search();
  assert.equal(result.provider, 'local');
  assert.equal(result.warning, '');
  assert.equal(result.movies.length, movies.length, 'no record may be hidden by a server-side 50-film cap');
  assert.equal(new Set(result.movies.map(movie => movie.id)).size, movies.length);
  assert.ok(result.movies.filter(movie => movie.link).length >= 30, 'retain the verified full-film selection');
  assert.ok(new Set(result.movies.flatMap(movie => movie.genre.split(',').map(value => value.trim()))).size >= 8);
});

test('saved posters, film identities and playback sources are complete and unambiguous', () => {
  const identities = new Set(), links = new Set();
  for (const movie of movies) {
    assert.match(movie.imdbId, /^tt\d{7,10}$/);
    assert.ok(!identities.has(movie.imdbId), 'duplicate film: ' + movie.imdbId);
    identities.add(movie.imdbId);
    assert.ok(movie.title.trim().length > 0);
    assert.ok(Number.isInteger(movie.year) && movie.year >= 1800 && movie.year <= 2200);
    const poster = new URL(movie.poster);
    assert.equal(poster.protocol, 'https:');
    assert.ok(['images.metahub.space', 'image.tmdb.org'].includes(poster.hostname));
    if (movie.link) {
      assert.match(movie.link, /^https:\/\/rutube\.ru\/video\/[a-f0-9]{32}\/$/);
      assert.ok(!links.has(movie.link), 'one full-film publication must not represent multiple films');
      links.add(movie.link);
      assert.match(movie.sourceLabel, /Мосфильм/);
    }
  }
});
