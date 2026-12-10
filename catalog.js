(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const PAGE_SIZE = 24;
  let selection = typeof MOVIES === 'undefined' ? [] : MOVIES;
  let movies = selection, query = '', genre = 'Все', availability = 'all', order = 'selection';
  let visibleLimit = PAGE_SIZE, renderedCount = 0, pending = false, warning = '';
  let generation = 0, controller, debounce;
  const scrollOptions = { block: 'center', behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' };

  function hasSource(movie) {
    return typeof movie.link === 'string' && Boolean(movie.link.trim());
  }

  function movieGenres(movie) {
    const values = [...(Array.isArray(movie.genres) ? movie.genres : []), movie.genre || ''];
    return [...new Set(values.flatMap(value => String(value).split(',')).map(value => value.trim()).filter(Boolean))];
  }

  function filmWord(count) {
    if (count % 100 >= 11 && count % 100 <= 14) return 'фильмов';
    if (count % 10 === 1) return 'фильм';
    if (count % 10 >= 2 && count % 10 <= 4) return 'фильма';
    return 'фильмов';
  }

  function askForLink(movie) {
    const context = get('source-context');
    get('link').value = '';
    context.hidden = false;
    context.textContent = movie
      ? `Для «${movie.title}» пока нет источника просмотра. Вставьте ссылку на фильм с Rutube, VK Видео или YouTube — и смотрите его вместе.`
      : 'Нет нужного фильма в каталоге? Вставьте ссылку на него с Rutube, VK Видео или YouTube.';
    get('link').placeholder = 'Ссылка на фильм с Rutube, VK или YouTube';
    get('link').scrollIntoView(scrollOptions);
    get('link').focus({ preventScroll: true });
  }

  function card(movie) {
    const playable = hasSource(movie);
    const item = document.createElement('article');
    item.className = 'movie-card';
    const cover = document.createElement('div');
    cover.className = 'movie-cover';
    if (movie.poster && /^https:\/\/(?:images\.metahub\.space|image\.tmdb\.org)\//.test(movie.poster)) {
      const image = document.createElement('img');
      image.src = movie.poster;
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      image.referrerPolicy = 'no-referrer';
      image.addEventListener('error', () => image.remove(), { once: true });
      cover.append(image);
    }
    const coverTitle = document.createElement('span');
    coverTitle.className = 'poster-fallback';
    coverTitle.textContent = movie.title;
    cover.prepend(coverTitle);
    const status = document.createElement('span');
    status.className = 'movie-availability' + (playable ? ' available' : '');
    status.textContent = playable ? 'Можно смотреть' : 'Нужна ссылка';
    if (playable && movie.sourceLabel) status.title = movie.sourceLabel;
    cover.append(status);

    const title = document.createElement('h3');
    title.textContent = movie.title;
    title.title = movie.title;
    const top = document.createElement('div');
    top.className = 'movie-card-top';
    const category = document.createElement('span');
    const genres = movieGenres(movie);
    category.textContent = genres.slice(0, 2).join(' · ') || 'Фильм';
    category.title = genres.join(', ');
    const year = document.createElement('span');
    year.className = 'movie-year';
    year.textContent = movie.year || '';
    top.append(category, year);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button ' + (playable ? 'primary' : 'secondary');
    button.textContent = playable ? 'Смотреть вместе' : 'Вставить ссылку';
    button.setAttribute('aria-label', `${button.textContent}: ${movie.title}`);
    button.addEventListener('click', () => {
      if (!playable) { askForLink(movie); return; }
      get('source-context').hidden = true;
      get('link').value = movie.link;
      get('screen').scrollIntoView(scrollOptions);
      window.watch(movie.link);
    });
    item.append(cover, title, top, button);
    return item;
  }

  function updateFilterButtons() {
    for (const filter of get('genres').children) filter.setAttribute('aria-pressed', String(filter.textContent === genre));
    get('catalog-all').setAttribute('aria-pressed', String(availability === 'all'));
    get('catalog-playable').setAttribute('aria-pressed', String(availability === 'playable'));
  }

  function buildGenres() {
    const values = [...new Set(selection.flatMap(movieGenres))].sort((a, b) => a.localeCompare(b, 'ru'));
    if (genre !== 'Все' && !values.includes(genre)) genre = 'Все';
    get('genres').replaceChildren(...['Все', ...values].map(value => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'genre';
      button.textContent = value;
      button.addEventListener('click', () => {
        genre = value;
        visibleLimit = PAGE_SIZE;
        updateFilterButtons();
        draw();
      });
      return button;
    }));
    updateFilterButtons();
    get('catalog-total').textContent = `${selection.length} ${filmWord(selection.length)} в подборке`;
  }

  function filteredMovies() {
    const matches = movies.filter(movie =>
      (query || genre === 'Все' || movieGenres(movie).includes(genre)) &&
      (availability === 'all' || hasSource(movie)));
    if (order === 'newest') matches.sort((a, b) => (Number.parseInt(b.year, 10) || 0) - (Number.parseInt(a.year, 10) || 0));
    if (order === 'title') matches.sort((a, b) => a.title.localeCompare(b.title, 'ru', { sensitivity: 'base', numeric: true }));
    return matches;
  }

  function emptyState() {
    const empty = document.createElement('div');
    empty.className = pending ? 'catalog-empty catalog-loading' : 'catalog-empty';
    const explanation = document.createElement('p');
    if (pending) {
      explanation.textContent = query ? `Ищем «${query}»…` : 'Загружаем подборку фильмов…';
    } else if (query.length === 1) {
      explanation.textContent = 'Введите хотя бы два символа названия, чтобы найти фильм.';
    } else if (availability === 'playable') {
      explanation.textContent = query
        ? `По запросу «${query}» пока нет фильмов с готовым источником. Выберите «Все фильмы» или добавьте ссылку.`
        : 'Для выбранных фильтров пока нет готовых источников. Выберите «Все фильмы» или добавьте ссылку.';
    } else {
      explanation.textContent = query
        ? `Фильм «${query}» не найден. Попробуйте другое название или посмотрите его по ссылке.`
        : 'В этой подборке пока нет фильмов выбранного жанра. Попробуйте другой жанр или поиск по названию.';
    }
    empty.append(explanation);
    if (!pending) {
      if (genre !== 'Все' || availability !== 'all') {
        const reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'button secondary';
        reset.textContent = 'Сбросить фильтры';
        reset.addEventListener('click', () => {
          genre = 'Все';
          availability = 'all';
          visibleLimit = PAGE_SIZE;
          updateFilterButtons();
          draw();
        });
        empty.append(reset);
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button secondary';
      button.textContent = 'Вставить ссылку на фильм';
      button.addEventListener('click', () => askForLink(query ? { title: query } : null));
      empty.append(button);
    }
    return empty;
  }

  function draw(append = false) {
    const matches = filteredMovies();
    const visible = matches.slice(0, visibleLimit);
    if (append) get('list').append(...visible.slice(renderedCount).map(card));
    else get('list').replaceChildren(...visible.map(card));
    renderedCount = visible.length;
    if (!visible.length) get('list').replaceChildren(emptyState());
    get('list').setAttribute('aria-busy', String(pending));
    get('catalog-count').textContent = matches.length ? `Показано ${visible.length} из ${matches.length}` : '';
    get('catalog-more').hidden = visible.length >= matches.length;
    const remaining = Math.min(PAGE_SIZE, matches.length - visible.length);
    get('catalog-more').textContent = `Показать ещё ${remaining}`;
    get('catalog-more').setAttribute('aria-label', `Показать ещё ${remaining} ${filmWord(remaining)}`);
    get('catalog-note').textContent = pending
      ? (query ? 'Ищем фильм в большом каталоге…' : 'Выбирайте фильм — обновляем подборку…')
      : warning || (query.length === 1
        ? 'Введите хотя бы два символа названия.'
        : query
          ? `Найдено: ${matches.length}. Для фильмов без источника можно добавить ссылку.`
          : 'С отметкой «Можно смотреть» — источник уже добавлен. Для остальных фильмов понадобится ссылка.');
  }

  function localMatches(value) {
    const normalized = value.toLocaleLowerCase('ru');
    return selection.filter(movie => `${movie.title || ''} ${movie.originalTitle || ''} ${movie.actors || ''}`.toLocaleLowerCase('ru').includes(normalized));
  }

  function prepareSearch() {
    query = get('find').value.trim().slice(0, 120);
    // Search results can omit genres. Keep title search broad and use the
    // genre chips for the complete saved selection, including later pages.
    get('genres').hidden = Boolean(query);
    if (query) genre = 'Все';
    movies = query ? localMatches(query) : selection;
    visibleLimit = PAGE_SIZE;
    pending = query.length !== 1;
    warning = '';
    updateFilterButtons();
    draw();
  }

  async function search() {
    clearTimeout(debounce);
    const token = ++generation;
    controller?.abort();
    controller = new AbortController();
    prepareSearch();
    if (query.length === 1) return;
    const requestedQuery = query;
    try {
      // Fetch the whole selection once. Filters and pagination must not be
      // limited to an API search page or only the cards already on screen.
      const url = requestedQuery ? '/api/catalog?' + new URLSearchParams({ q: requestedQuery }) : '/api/catalog';
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error('catalog');
      const result = await response.json();
      if (token !== generation) return;
      if (!Array.isArray(result.movies)) throw new Error('catalog');
      movies = result.movies;
      if (!requestedQuery) {
        selection = movies;
        buildGenres();
      }
      warning = result.warning || '';
    } catch (error) {
      if (token !== generation || error.name === 'AbortError') return;
      movies = requestedQuery ? localMatches(requestedQuery) : selection;
      warning = 'Большой каталог сейчас недоступен. Сохранённые фильмы и просмотр по ссылке работают.';
    } finally {
      if (token === generation) {
        pending = false;
        draw();
      }
    }
  }

  buildGenres();
  for (const [id, value] of [['catalog-all', 'all'], ['catalog-playable', 'playable']]) {
    get(id).addEventListener('click', () => {
      availability = value;
      visibleLimit = PAGE_SIZE;
      updateFilterButtons();
      draw();
    });
  }
  get('catalog-sort').addEventListener('change', () => {
    order = get('catalog-sort').value;
    visibleLimit = PAGE_SIZE;
    draw();
  });
  get('catalog-more').addEventListener('click', () => {
    visibleLimit += PAGE_SIZE;
    draw(true);
  });
  get('catalog-search').addEventListener('submit', event => { event.preventDefault(); search(); });
  get('find').addEventListener('input', () => {
    clearTimeout(debounce);
    controller?.abort();
    generation += 1;
    prepareSearch();
    debounce = setTimeout(search, 450);
  });
  get('watch-by-link').addEventListener('click', () => askForLink(null));
  search();
})();
