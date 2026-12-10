(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const PAGE_SIZE = 24;
  const POSTER_HOSTS = new Set(['images.metahub.space', 'image.tmdb.org', 'www.mosfilm.ru', 'mosfilm.ru', 'pic.rtbcdn.ru']);
  let selection = typeof MOVIES === 'undefined' ? [] : MOVIES;
  let movies = selection, query = '', genre = 'Все', availability = 'playable', order = 'selection';
  let visibleLimit = PAGE_SIZE, renderedCount = 0, pending = false, warning = '';
  let generation = 0, controller, debounce;
  let optionsMovie = null, optionsOpener = null;
  const scrollOptions = { block: 'center', behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' };

  function safeUrl(value, poster = false) {
    if (typeof value !== 'string' || value.length > 2048 || /[\u0000-\u0020\u007f]/.test(value)) return '';
    try {
      const url = new URL(value);
      if (url.protocol !== 'https:' || url.username || url.password || (url.port && url.port !== '443')) return '';
      if (poster && !POSTER_HOSTS.has(url.hostname)) return '';
      return url.href;
    } catch { return ''; }
  }

  // Keep the offline catalogue fallback on the same supported URL formats as
  // the server and app.js; a source-looking URL must not create a play button.
  function playbackUrl(value) {
    const safe = safeUrl(typeof value === 'string' ? value.trim() : '');
    if (!safe) return '';
    const url = new URL(safe);
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    let id, match;
    if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'youtu.be'].includes(host)) {
      id = host === 'youtu.be' ? url.pathname.slice(1).split('/')[0]
        : url.pathname === '/watch' ? url.searchParams.get('v')
        : url.pathname.match(/^\/(?:shorts|live|embed)\/([\w-]{11})(?:\/|$)/)?.[1];
      return /^[\w-]{11}$/.test(id || '') ? 'https://www.youtube.com/watch?v=' + id : '';
    }
    if (host === 'rutube.ru' && (match = url.pathname.match(/^\/(?:video|shorts|play\/embed)\/([a-f\d]{32})(?:\/|$)/i))) {
      return 'https://rutube.ru/video/' + match[1] + '/';
    }
    if (['vk.com', 'vk.ru', 'vkvideo.ru', 'm.vk.com', 'm.vk.ru'].includes(host)) {
      match = (url.searchParams.get('z') || url.pathname).match(/(?:^|\/)video(-?\d+)_(\d+)(?:$|[/?_])/);
      const owner = match?.[1] || (url.pathname === '/video_ext.php' && url.searchParams.get('oid'));
      id = match?.[2] || (url.pathname === '/video_ext.php' && url.searchParams.get('id'));
      if (/^-?\d+$/.test(owner || '') && /^\d+$/.test(id || '')) return `https://vkvideo.ru/video${owner}_${id}`;
    }
    return '';
  }

  function sourceProvider(url) {
    const host = new URL(url).hostname;
    return host === 'rutube.ru' ? 'Rutube' : host === 'vkvideo.ru' ? 'VK Видео' : 'YouTube';
  }

  function sourceChoices(movie) {
    const choices = new Map();
    const candidates = [{ url: movie.link, label: movie.sourceLabel },
      ...(Array.isArray(movie.sources) ? movie.sources.slice(0, 12) : [])];
    for (const candidate of candidates) {
      if (!candidate || typeof candidate !== 'object') continue;
      const url = playbackUrl(candidate.url);
      if (!url || choices.has(url)) continue;
      const provider = sourceProvider(url);
      const label = typeof candidate.label === 'string'
        ? candidate.label.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 100)
        : '';
      choices.set(url, { url, label: label || provider, provider });
      if (choices.size === 8) break;
    }
    return [...choices.values()];
  }

  function hasSource(movie) {
    return sourceChoices(movie).length > 0;
  }

  function searchKey(value) {
    return String(value || '').normalize('NFKC').toLocaleLowerCase('ru').replace(/ё/g, 'е')
      .replace(/([\p{L}])(\d)/gu, '$1 $2').replace(/(\d)([\p{L}])/gu, '$1 $2')
      .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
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
      ? `Своя ссылка для «${movie.title}»: добавьте видео с Rutube, VK Видео или YouTube для совместного просмотра.`
      : 'Добавьте свою ссылку на видео с Rutube, VK Видео или YouTube для совместного просмотра.';
    get('link').placeholder = 'Ссылка на фильм с Rutube, VK или YouTube';
    get('link').scrollIntoView(scrollOptions);
    get('link').focus({ preventScroll: true });
  }

  function externalLink(label, url, className = 'button secondary') {
    const link = document.createElement('a');
    link.textContent = label;
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = className;
    return link;
  }

  function platformSearches(movie) {
    const text = [movie.title, /^\d{4}$/.test(String(movie.year || '')) ? movie.year : ''].filter(Boolean).join(' ').trim();
    const encoded = encodeURIComponent(text);
    const links = document.createElement('div');
    links.className = 'source-search-links';
    links.setAttribute('aria-label', `Поиск фильма: ${text}`);
    links.append(
      externalLink('Поиск на Rutube', 'https://rutube.ru/search/?query=' + encoded),
      externalLink('Поиск на VK Видео', 'https://vkvideo.ru/?q=' + encoded),
      externalLink('Поиск на YouTube', 'https://www.youtube.com/results?search_query=' + encoded)
    );
    return links;
  }

  function startSource(url) {
    const link = playbackUrl(url);
    if (!link) return;
    get('viewing-options').hidden = true;
    get('source-context').hidden = true;
    get('link').value = link;
    get('screen').scrollIntoView(scrollOptions);
    window.watch(link);
  }

  function closeOptions() {
    get('viewing-options').hidden = true;
    optionsOpener?.focus({ preventScroll: true });
  }

  function showOptions(movie, opener) {
    optionsMovie = movie;
    optionsOpener = opener || null;
    const choices = sourceChoices(movie);
    const heading = get('viewing-options-title');
    heading.textContent = `Варианты просмотра: ${movie.title}${movie.year ? ` (${movie.year})` : ''}`;
    const body = get('viewing-options-body');
    const introduction = document.createElement('p');
    introduction.className = 'hint';
    introduction.textContent = choices.length
      ? 'Выберите источник — откроем плеер в этой комнате. Если площадка не открывается, попробуйте другой вариант.'
      : 'Готового источника для этого фильма пока нет. Откройте поиск по названию и году на подходящей площадке.';
    body.replaceChildren(introduction);
    if (choices.length) {
      const list = document.createElement('div');
      list.className = 'source-choices';
      for (const source of choices) {
        const row = document.createElement('div');
        row.className = 'source-choice';
        const label = document.createElement('span');
        label.className = 'source-choice-label';
        label.textContent = source.label;
        const actions = document.createElement('div');
        actions.className = 'source-choice-actions';
        const watch = document.createElement('button');
        watch.type = 'button';
        watch.className = 'button primary';
        watch.textContent = 'Смотреть вместе';
        watch.setAttribute('aria-label', `Смотреть вместе: ${source.label}`);
        watch.addEventListener('click', () => startSource(source.url));
        actions.append(watch, externalLink(`Открыть на ${source.provider}`, source.url, 'text-button'));
        row.append(label, actions);
        list.append(row);
      }
      body.append(list);
    }
    const searchNote = document.createElement('p');
    searchNote.className = 'hint source-search-note';
    searchNote.textContent = 'Ссылки ниже открывают страницы поиска. Наличие полного фильма зависит от площадки; внешний просмотр не синхронизируется с комнатой.';
    body.append(searchNote, platformSearches(movie));
    get('viewing-options').hidden = false;
    get('viewing-options').scrollIntoView(scrollOptions);
    heading.focus({ preventScroll: true });
  }

  function card(movie) {
    const sources = sourceChoices(movie);
    const link = playbackUrl(movie.link) || sources[0]?.url || '';
    const playable = Boolean(link);
    const item = document.createElement('article');
    item.className = 'movie-card';
    const cover = document.createElement('div');
    cover.className = 'movie-cover';
    const poster = safeUrl(movie.poster, true);
    if (poster) {
      const image = document.createElement('img');
      image.src = poster;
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
    status.textContent = playable ? 'Можно смотреть' : 'Варианты просмотра';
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
    button.textContent = playable ? 'Смотреть вместе' : 'Варианты просмотра';
    button.setAttribute('aria-label', `${button.textContent}: ${movie.title}`);
    button.addEventListener('click', () => {
      if (!playable) { showOptions(movie, button); return; }
      startSource(link);
    });
    item.append(cover, title, top, button);
    if (playable) {
      const alternatives = document.createElement('button');
      alternatives.type = 'button';
      alternatives.className = 'text-button movie-options';
      alternatives.textContent = 'Варианты просмотра';
      alternatives.setAttribute('aria-label', `Варианты просмотра: ${movie.title}`);
      alternatives.addEventListener('click', () => showOptions(movie, alternatives));
      item.append(alternatives);
    }
    return item;
  }

  function updateFilterButtons() {
    for (const filter of get('genres').children) filter.setAttribute('aria-pressed', String(filter.textContent === genre));
    get('catalog-all').setAttribute('aria-pressed', String(availability === 'all'));
    get('catalog-playable').setAttribute('aria-pressed', String(availability === 'playable'));
  }

  function buildGenres() {
    const browseable = availability === 'playable' ? selection.filter(hasSource) : selection;
    const values = [...new Set(browseable.flatMap(movieGenres))].sort((a, b) => a.localeCompare(b, 'ru'));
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
    const playableCount = selection.filter(hasSource).length;
    get('catalog-total').textContent = `${playableCount} ${filmWord(playableCount)} для просмотра · ${selection.length} всего в каталоге`;
  }

  function filteredMovies() {
    const matches = movies.filter(movie =>
      (query || genre === 'Все' || movieGenres(movie).includes(genre)) &&
      (availability === 'all' || hasSource(movie)));
    if (order === 'newest') matches.sort((a, b) => (Number.parseInt(b.year, 10) || 0) - (Number.parseInt(a.year, 10) || 0));
    if (order === 'title') matches.sort((a, b) => a.title.localeCompare(b.title, 'ru', { sensitivity: 'base', numeric: true }));
    if (order === 'selection') matches.sort((a, b) => Number(hasSource(b)) - Number(hasSource(a)));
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
    } else if (query && movies.length === 0) {
      explanation.textContent = `Фильм «${query}» не найден в нашей подборке. Ниже — поиск на видеоплощадках.`;
    } else if (availability === 'playable') {
      explanation.textContent = query
        ? `По запросу «${query}» пока нет фильмов с готовым источником. Можно посмотреть варианты и поиск на видеоплощадках.`
        : 'Для выбранных фильтров пока нет готовых источников. Выберите «Все фильмы» или другой жанр.';
    } else {
      explanation.textContent = query
        ? `Фильм «${query}» не найден в нашей подборке. Ниже — поиск на видеоплощадках.`
        : 'В этой подборке пока нет фильмов выбранного жанра. Попробуйте другой жанр или поиск по названию.';
    }
    empty.append(explanation);
    if (!pending) {
      if (query.length >= 2) {
        for (const movie of movies.slice(0, 3)) {
          const options = document.createElement('button');
          options.type = 'button';
          options.className = 'button secondary';
          options.textContent = `Варианты просмотра: ${movie.title}${movie.year ? ` (${movie.year})` : ''}`;
          options.addEventListener('click', () => showOptions(movie, options));
          empty.append(options);
        }
        const searchNote = document.createElement('p');
        searchNote.className = 'hint';
        searchNote.textContent = 'Это ссылки на поиск по площадкам. Наличие полного фильма не проверено.';
        empty.append(searchNote, platformSearches(movies.length === 1 ? movies[0] : { title: query }));
      }
      if (genre !== 'Все' || availability !== 'all') {
        const reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'button secondary';
        reset.textContent = 'Сбросить фильтры';
        reset.addEventListener('click', () => {
          genre = 'Все';
          availability = 'all';
          visibleLimit = PAGE_SIZE;
          buildGenres();
          draw();
        });
        empty.append(reset);
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'text-button';
      button.textContent = 'У меня есть своя ссылка';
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
    get('watch-by-link').textContent = query.length >= 2 ? 'Варианты просмотра' : 'Найти фильм';
    get('catalog-note').textContent = pending
      ? (query ? 'Ищем фильм в большом каталоге…' : 'Выбирайте фильм — обновляем подборку…')
      : warning || (query.length === 1
        ? 'Введите хотя бы два символа названия.'
        : query
          ? `Найдено: ${movies.length}. Можно смотреть: ${movies.filter(hasSource).length}. ${availability === 'playable' && movies.some(movie => !hasSource(movie)) ? 'Другие найденные названия — в разделе «Все фильмы».' : 'Кнопка «Варианты просмотра» покажет источники и ссылки на поиск.'}`
          : availability === 'playable'
            ? 'Выберите фильм и нажмите «Смотреть вместе» — ссылка уже добавлена.'
            : 'С отметкой «Можно смотреть» фильм запускается в комнате. Для остальных откройте «Варианты просмотра».');
  }

  function localMatches(value) {
    const normalized = searchKey(value);
    return selection.filter(movie => searchKey([movie.title, movie.originalTitle,
      ...(Array.isArray(movie.aliases) ? movie.aliases : []), movie.actors].join(' ')).includes(normalized));
  }

  function prepareSearch() {
    get('viewing-options').hidden = true;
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
      buildGenres();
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
  get('watch-by-link').addEventListener('click', () => {
    if (query.length >= 2) { showOptions(movies.length === 1 ? movies[0] : { title: query }, get('watch-by-link')); return; }
    get('find').scrollIntoView(scrollOptions);
    get('find').focus({ preventScroll: true });
  });
  get('viewing-options-close').addEventListener('click', closeOptions);
  get('viewing-options-paste').addEventListener('click', () => askForLink(optionsMovie));
  get('viewing-options').addEventListener('keydown', event => { if (event.key === 'Escape') closeOptions(); });
  search();
})();
