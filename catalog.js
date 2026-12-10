(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const localMovies = typeof MOVIES === 'undefined' ? [] : MOVIES;
  let genre = 'Все', generation = 0, controller, debounce;
  const scrollOptions = { block: 'center', behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' };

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
    const item = document.createElement('article');
    item.className = 'movie-card';
    const cover = document.createElement('div');
    cover.className = 'movie-cover';
    if (movie.poster && /^https:\/\/(?:images\.metahub\.space|image\.tmdb\.org)\//.test(movie.poster)) {
      const image = document.createElement('img');
      image.src = movie.poster;
      image.alt = '';
      image.loading = 'lazy';
      image.referrerPolicy = 'no-referrer';
      image.addEventListener('error', () => image.remove(), { once: true });
      cover.append(image);
    }
    const coverTitle = document.createElement('span');
    coverTitle.className = 'poster-fallback';
    coverTitle.textContent = movie.title;
    cover.prepend(coverTitle);
    const status = document.createElement('span');
    status.className = 'movie-availability' + (movie.link ? ' available' : '');
    status.textContent = movie.link ? 'Есть источник' : 'Нужна ссылка';
    cover.append(status);

    const top = document.createElement('div');
    top.className = 'movie-card-top';
    const category = document.createElement('span');
    category.textContent = movie.genre || 'Фильм';
    const year = document.createElement('span');
    year.className = 'movie-year';
    year.textContent = movie.year || '';
    top.append(category, year);
    const title = document.createElement('h3');
    title.textContent = movie.title;
    const description = document.createElement('p');
    description.className = 'movie-cast';
    description.textContent = movie.actors ? 'В ролях: ' + movie.actors : (movie.link ? movie.sourceLabel || 'Источник добавлен' : 'Источник просмотра пока не добавлен');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button ' + (movie.link ? 'primary' : 'secondary');
    button.textContent = movie.link ? 'Смотреть вместе' : 'Вставить ссылку';
    button.addEventListener('click', () => {
      if (!movie.link) { askForLink(movie); return; }
      get('source-context').hidden = true;
      get('link').value = movie.link;
      get('screen').scrollIntoView(scrollOptions);
      window.watch(movie.link);
    });
    item.append(cover, top, title, description, button);
    return item;
  }

  function draw(movies, query) {
    get('list').replaceChildren(...movies.map(card));
    if (movies.length) return;
    const empty = document.createElement('div');
    empty.className = 'catalog-empty';
    const explanation = document.createElement('p');
    explanation.textContent = query
      ? `Фильм «${query}» не найден с выбранным фильтром. Можно изменить запрос или посмотреть его по ссылке.`
      : 'В этой подборке пока нет фильмов выбранного жанра. Попробуйте поиск по названию.';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button secondary';
    button.textContent = 'Вставить ссылку на фильм';
    button.addEventListener('click', () => askForLink(query ? { title: query } : null));
    empty.append(explanation, button);
    get('list').append(empty);
  }

  function localMatches(query) {
    const normalized = query.toLocaleLowerCase('ru');
    return localMovies.filter(movie =>
      (genre === 'Все' || (movie.genre || '').includes(genre)) &&
      (movie.title + ' ' + movie.actors).toLocaleLowerCase('ru').includes(normalized));
  }

  async function search() {
    clearTimeout(debounce);
    const query = get('find').value.trim().slice(0, 120);
    // Search results from Cinemeta may omit genres. Only filter the saved
    // selection, so missing metadata cannot hide a valid title search.
    get('genres').hidden = Boolean(query);
    if (query) {
      genre = 'Все';
      for (const filter of get('genres').children) filter.setAttribute('aria-pressed', String(filter.textContent === genre));
    }
    const token = ++generation;
    controller?.abort();
    controller = new AbortController();
    draw(localMatches(query), query);
    if (query && query.length < 2) {
      get('list').setAttribute('aria-busy', 'false');
      get('catalog-note').textContent = 'Введите хотя бы два символа названия.';
      return;
    }
    get('catalog-note').textContent = query ? 'Ищем фильм в большом каталоге…' : 'Выберите фильм или найдите другой по названию.';
    get('list').setAttribute('aria-busy', 'true');
    try {
      const parameters = new URLSearchParams({ q: query, genre });
      const response = await fetch('/api/catalog?' + parameters.toString(), { signal: controller.signal });
      if (!response.ok) throw new Error('catalog');
      const result = await response.json();
      if (token !== generation) return;
      if (!Array.isArray(result.movies)) throw new Error('catalog');
      draw(result.movies, query);
      get('catalog-note').textContent = result.warning || (query
        ? 'Найдено: ' + result.movies.length + '. Если источника просмотра нет, добавьте ссылку на фильм.'
        : 'Фильмы с добавленным источником можно сразу открыть для всей комнаты. Другие ищите по названию.');
    } catch (error) {
      if (token !== generation || error.name === 'AbortError') return;
      draw(localMatches(query), query);
      get('catalog-note').textContent = 'Большой каталог сейчас недоступен. Сохранённые фильмы и просмотр по ссылке работают.';
    } finally {
      if (token === generation) get('list').setAttribute('aria-busy', 'false');
    }
  }

  for (const value of ['Все', ...new Set(localMovies.map(movie => movie.genre).filter(Boolean))]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'genre';
    button.textContent = value;
    button.setAttribute('aria-pressed', String(value === genre));
    button.addEventListener('click', () => {
      genre = value;
      for (const filter of get('genres').children) filter.setAttribute('aria-pressed', String(filter === button));
      search();
    });
    get('genres').append(button);
  }
  get('catalog-search').addEventListener('submit', event => { event.preventDefault(); search(); });
  get('find').addEventListener('input', () => {
    clearTimeout(debounce);
    controller?.abort();
    generation += 1;
    debounce = setTimeout(search, 450);
  });
  get('watch-by-link').addEventListener('click', () => askForLink(null));
  search();
})();
