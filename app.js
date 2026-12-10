'use strict';

function $(id) { return document.getElementById(id); }

// Match provider hosts, not a provider name inside an unrelated site's URL.
function parse(value) {
  try {
    const u = new URL(String(value).trim());
    if (!['https:', 'http:'].includes(u.protocol) || u.username || u.password) return null;
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    let id, match;
    if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'youtu.be'].includes(host)) {
      id = host === 'youtu.be' ? u.pathname.slice(1).split('/')[0]
        : u.pathname === '/watch' ? u.searchParams.get('v')
        : u.pathname.match(/^\/(?:shorts|live|embed)\/([\w-]{11})(?:\/|$)/)?.[1];
      if (!/^[\w-]{11}$/.test(id || '')) return null;
      return { type: 'yt', id, url: 'https://www.youtube.com/watch?v=' + id };
    }
    if (host === 'rutube.ru' && (match = u.pathname.match(/^\/(?:video|shorts|play\/embed)\/([a-f\d]{32})(?:\/|$)/i))) {
      return { type: 'rt', id: match[1], url: 'https://rutube.ru/video/' + match[1] + '/' };
    }
    if (['vk.com', 'vk.ru', 'vkvideo.ru', 'm.vk.com', 'm.vk.ru'].includes(host)) {
      match = (u.searchParams.get('z') || u.pathname).match(/(?:^|\/)video(-?\d+)_(\d+)(?:$|[/?_])/);
      const oid = match?.[1] || (u.pathname === '/video_ext.php' && u.searchParams.get('oid'));
      id = match?.[2] || (u.pathname === '/video_ext.php' && u.searchParams.get('id'));
      if (/^-?\d+$/.test(oid || '') && /^\d+$/.test(id || '')) {
        return { type: 'vk', oid, id, url: `https://vkvideo.ru/video${oid}_${id}` };
      }
    }
  } catch (_) { /* Invalid URL is a user input error. */ }
  return null;
}

window.WatchTogether = (() => {
  const tg = window.Telegram?.WebApp;
  const inTelegram = Boolean(tg?.initData);
  const names = { yt: 'YouTube', rt: 'Rutube', vk: 'VK Видео' };
  const roomPattern = /^[A-Za-z0-9_-]{1,64}$/;
  const clock = () => Date.now();
  const text = (id, value) => { if ($(id)) $(id).textContent = value; };
  const message = value => text('msg', value);
  const bind = (id, fn) => { if ($(id)) $(id).onclick = fn; };
  const validTime = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;
  const params = new URLSearchParams(location.search);
  const requestedRoom = tg?.initDataUnsafe?.start_param || params.get('room');
  let room;
  try {
    room = roomPattern.test(requestedRoom || '') ? requestedRoom
      : Array.from(window.crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join('');
    const current = new URL(location.href);
    current.searchParams.set('room', room);
    window.history.replaceState(null, '', current.href);
  } catch (_) {
    message('Не удалось создать комнату. Открой приложение по HTTPS в современном браузере.');
    return { watch: async () => false };
  }
  text('room-code', room);
  text('participants', 'В комнате: —');
  try { tg?.ready(); tg?.expand(); } catch (_) { /* Browser use remains available. */ }

  let socket, joined = false, revision = -1, target = null, currentUrl = '';
  let generation = 0, active = null, pendingLocal = null, queuedIntent = null;
  const sdkPromises = new Map();
  const connected = () => Boolean(socket?.connected && joined);
  function controls() {
    for (const id of ['play', 'pause', 'back10', 'forward10']) {
      if ($(id)) $(id).disabled = !(connected() && active?.ready);
    }
    if ($('open')) $('open').disabled = !connected();
    if ($('sync')) $('sync').disabled = !(connected() && currentUrl);
  }
  function live(a) { return active === a && a.token === generation && !a.failed; }
  function readTime(a = active) {
    try { const t = a?.adapter?.time(); return validTime(t) ? t : a?.sample?.time || 0; }
    catch (_) { return a?.sample?.time || 0; }
  }
  function send(event, data) {
    if (!connected()) return false;
    socket.emit(event, data);
    return true;
  }
  function sync() {
    if (!connected() || pendingLocal || queuedIntent) return;
    send('sync');
  }
  function transmit(intent) {
    if (!connected()) return false;
    const time = intent.time + (intent.playing ? Math.max(0, clock() - intent.recordedAt) / 1000 : 0);
    const data = { url: intent.url, playing: intent.playing, time, revision };
    const flight = { ...data };
    pendingLocal = flight;
    socket.emit('update', data, acknowledgement => {
      // The broadcast normally arrives first. Ignore acknowledgements for an
      // already completed command or for an earlier connection.
      if (!connected() || pendingLocal !== flight) return;
      if (acknowledgement?.ok === true && acknowledgement.state) state(acknowledgement.state);
      else if (acknowledgement?.ok === false) {
        pendingLocal = null; queuedIntent = null;
        message(acknowledgement.message || 'Состояние комнаты изменилось. Восстанавливаем его.');
        if (acknowledgement.state) state(acknowledgement.state);
        else sync();
      }
    });
    return true;
  }
  function publish(playing, time, url = currentUrl) {
    if (!connected() || !url || !validTime(time)) return false;
    const intent = { url, playing: Boolean(playing), time, recordedAt: clock() };
    if (pendingLocal) { queuedIntent = intent; return true; }
    return transmit(intent);
  }
  function destroy() {
    generation += 1;
    if (active) {
      clearTimeout(active.timer);
      try { active.cleanup?.(); active.adapter?.destroy?.(); } catch (_) { /* Already removed. */ }
    }
    active = null;
    controls();
  }
  function clearScreen() {
    const alreadyEmpty = !currentUrl && !active && $('screen')?.children.length;
    destroy();
    currentUrl = '';
    if (!alreadyEmpty) {
      const empty = document.createElement('div');
      empty.className = 'empty-screen';
      empty.textContent = 'Выбери видео или вставь ссылку — оно откроется у всех в комнате.';
      $('screen')?.replaceChildren(empty);
    }
    text('now-playing', 'Видео ещё не выбрано');
    controls();
  }
  function fail(a, detail) {
    if (!live(a)) return;
    a.failed = true;
    a.ready = false;
    clearTimeout(a.timer);
    message(detail);
    text('now-playing', 'Не удалось открыть видео');
    controls();
  }

  function sdk(type) {
    const isReady = () => type === 'yt' ? Boolean(window.YT?.Player) : Boolean(window.VK?.VideoPlayer);
    if (isReady()) return Promise.resolve();
    if (sdkPromises.has(type)) return sdkPromises.get(type);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      let done = false;
      const previous = window.onYouTubeIframeAPIReady;
      let callback;
      const finish = error => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (type === 'yt' && window.onYouTubeIframeAPIReady === callback) window.onYouTubeIframeAPIReady = previous;
        if (error) { script.remove(); reject(error); }
        else resolve();
      };
      const timer = setTimeout(() => finish(new Error(`Не удалось загрузить плеер ${names[type]}. Проверь доступ к сервису и попробуй ещё раз.`)), 12000);
      if (type === 'yt') {
        callback = () => {
          try { if (typeof previous === 'function') previous(); } catch (_) { /* Independent SDK callback. */ }
          if (isReady()) finish();
        };
        window.onYouTubeIframeAPIReady = callback;
      }
      script.async = true;
      script.src = type === 'yt' ? 'https://www.youtube.com/iframe_api' : 'https://vk.com/js/api/videoplayer.js';
      script.onload = () => { if (isReady()) finish(); };
      script.onerror = () => finish(new Error(`Плеер ${names[type]} недоступен. Проверь соединение или выбери другой источник.`));
      document.head.append(script);
    });
    sdkPromises.set(type, promise);
    promise.catch(() => { if (sdkPromises.get(type) === promise) sdkPromises.delete(type); });
    return promise;
  }

  function expectedTime(state) {
    return state.time + (state.playing ? Math.max(0, clock() - state.receivedAt) / 1000 : 0);
  }
  function apply(state) {
    const a = active;
    if (!a?.ready || !live(a) || state.url !== currentUrl) return;
    const time = expectedTime(state), before = readTime(a), at = clock();
    a.expectedEvents = (a.expectedEvents || []).filter(event => event.until >= at);
    if ((a.playing !== state.playing || a.expectedEvents.length)
      && a.expectedEvents.at(-1)?.playing !== state.playing) {
      a.expectedEvents.push({ playing: state.playing, until: at + 4000 });
    }
    a.expectedState = { playing: state.playing, until: at + 4000 };
    a.sample = { time: before, playing: a.playing, at };
    try {
      if (Math.abs(before - time) > (state.playing ? 1.2 : 0.25)) {
        a.pendingSeek = { from: before, time, at, until: at + 5000 };
        a.adapter.seek(time);
      }
      state.playing ? a.adapter.play() : a.adapter.pause();
    } catch (_) { fail(a, 'Плеер не ответил на команду. Открой видео ещё раз.'); }
  }
  function ready(a, adapter) {
    if (!live(a)) { try { adapter.destroy?.(); } catch (_) {} return; }
    a.adapter = adapter;
    a.ready = true;
    clearTimeout(a.timer);
    a.sample = { time: readTime(a), playing: false, at: clock() };
    message('');
    text('now-playing', `${names[a.type]} · видео готово`);
    if (target?.url === currentUrl) apply(target);
    controls();
    sync();
  }
  function playback(a, playing) {
    if (!live(a) || !a.ready) return;
    const changed = a.playing !== playing;
    const time = readTime(a), at = clock();
    const expectedEvents = (a.expectedEvents || []).filter(event => event.until >= at);
    const expectedIndex = expectedEvents.findIndex(event => event.playing === playing);
    a.playing = playing;
    a.sample = { time, playing, at };
    if (expectedIndex >= 0) {
      a.expectedEvents = expectedEvents.slice(expectedIndex + 1);
      if (!a.expectedEvents.length) a.expectedState = null;
    }
    else if (changed) {
      a.expectedState = null; a.expectedEvents = [];
      publish(playing, time);
    }
  }
  function observeTime() {
    const a = active;
    if (!a?.ready || !live(a)) return;
    const time = readTime(a), at = clock(), previous = a.sample;
    const sample = { time, playing: a.playing, at };
    if (a.pendingSeek) {
      const p = a.pendingSeek;
      const elapsed = a.playing ? (at - p.at) / 1000 : 0;
      const atTarget = Math.abs(time - p.time - elapsed) < 1.5 || Math.abs(time - p.time) < 0.4;
      const stillBefore = Math.abs(time - p.from - elapsed) < 1.5 || Math.abs(time - p.from) < 0.4;
      if (atTarget || at >= p.until) { a.pendingSeek = null; a.sample = sample; return; }
      if (stillBefore) { a.sample = sample; return; }
      // An unrelated jump is the viewer seeking, not an echo of our command.
      a.pendingSeek = null;
      a.sample = sample;
      publish(a.playing, time);
      return;
    }
    a.sample = sample;
    if (!previous) return;
    const elapsed = (at - previous.at) / 1000;
    if (elapsed > 2.5) { sync(); return; } // A backgrounded WebView may suspend timers.
    const expected = previous.time + (previous.playing ? elapsed : 0);
    const tolerance = a.playing && previous.playing ? 1.5 : 0.25;
    if (Math.abs(time - expected) > tolerance) publish(a.playing, time);
  }
  function frame(src) {
    const f = document.createElement('iframe');
    f.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
    f.allowFullscreen = true;
    f.title = 'Видеоплеер';
    f.src = src;
    $('screen')?.replaceChildren(f);
    return f;
  }
  const makers = {
    yt(a, video) {
      const el = document.createElement('div');
      $('screen')?.replaceChildren(el);
      const p = new window.YT.Player(el, {
        videoId: video.id,
        playerVars: { playsinline: 1, origin: location.origin },
        events: {
          onReady: () => ready(a, {
            play: () => p.playVideo(), pause: () => p.pauseVideo(),
            seek: t => p.seekTo(t, true), time: () => p.getCurrentTime(),
            destroy: () => p.destroy()
          }),
          onStateChange: e => {
            if ([0, 1, 2].includes(e.data)) playback(a, e.data === 1);
          },
          onAutoplayBlocked: () => {
            if (live(a)) {
              a.expectedState = null; a.expectedEvents = [];
              message('Браузер ждёт твоего нажатия. Нажми «Смотреть», затем «Догнать остальных».');
            }
          },
          onError: e => fail(a, [100, 101, 150].includes(e.data)
            ? 'Это видео недоступно или автор запретил просмотр на других сайтах. Выбери другую ссылку.'
            : 'YouTube не смог воспроизвести видео. Проверь доступ к сервису или выбери другую ссылку.')
        }
      });
      a.cleanup = () => { if (!a.adapter) p.destroy(); };
    },
    rt(a, video) {
      const f = frame('https://rutube.ru/play/embed/' + video.id);
      let time = 0;
      const command = (type, data = {}) => f.contentWindow?.postMessage(JSON.stringify({ type, data }), 'https://rutube.ru');
      const listener = e => {
        if (!live(a) || e.source !== f.contentWindow || e.origin !== 'https://rutube.ru') return;
        let m;
        try { m = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (_) { return; }
        if (!m || typeof m !== 'object' || Array.isArray(m) || typeof m.type !== 'string') return;
        if (m.type === 'player:currentTime' && validTime(m.data?.time)) time = m.data.time;
        if (m.type === 'player:ready' && !a.ready) ready(a, {
          play: () => command('player:play'), pause: () => command('player:pause'),
          seek: t => command('player:setCurrentTime', { time: t }), time: () => time
        });
        if (m.type === 'player:changeState' && ['playing', 'paused', 'stopped'].includes(m.data?.state)) {
          playback(a, m.data.state === 'playing');
        }
        if (m.type === 'player:error') fail(a, 'Rutube не смог открыть это видео. Проверь ссылку или выбери другое.');
      };
      window.addEventListener('message', listener);
      a.cleanup = () => window.removeEventListener('message', listener);
    },
    vk(a, video) {
      const f = frame(`https://vk.com/video_ext.php?oid=${video.oid}&id=${video.id}&js_api=1`);
      const p = window.VK.VideoPlayer(f);
      p.on('inited', () => ready(a, {
        play: () => p.play(), pause: () => p.pause(), seek: t => p.seek(t), time: () => p.getCurrentTime()
      }));
      p.on('started', () => playback(a, true));
      p.on('resumed', () => playback(a, true));
      p.on('paused', () => playback(a, false));
    }
  };
  async function load(url) {
    const video = parse(url);
    if (!video) { clearScreen(); message('Нужна ссылка на конкретное видео YouTube, Rutube или VK Видео.'); return; }
    destroy();
    currentUrl = url;
    const a = { token: generation, type: video.type, ready: false, failed: false, playing: false };
    active = a;
    message(`Загружаем ${names[video.type]}…`);
    text('now-playing', `${names[video.type]} · загрузка`);
    a.timer = setTimeout(() => fail(a, `${names[video.type]} не ответил. Проверь доступ к видео и попробуй открыть его ещё раз.`), 25000);
    controls();
    try {
      if (video.type !== 'rt') await sdk(video.type);
      if (!live(a)) return;
      makers[video.type](a, video);
    } catch (error) { fail(a, error.message || 'Не удалось загрузить плеер. Попробуй другую ссылку.'); }
  }
  function state(s) {
    if (!s || s.room !== room || !Number.isSafeInteger(s.revision) || s.revision < revision
      || typeof s.url !== 'string' || typeof s.playing !== 'boolean' || !validTime(s.time)) return;
    // A snapshot requested before a local command may arrive after that command
    // is already visible. It carries no newer edit and must not undo the command.
    // Rejection handlers clear pendingLocal before applying authoritative state.
    if (pendingLocal && s.revision === pendingLocal.revision) return;
    const accepted = pendingLocal && s.source === socket.id && s.revision === pendingLocal.revision + 1
      && s.url === pendingLocal.url && s.playing === pendingLocal.playing;
    const next = accepted ? queuedIntent : null;
    if (accepted) { pendingLocal = null; queuedIntent = null; }
    joined = true;
    revision = s.revision;
    target = { ...s, receivedAt: clock() };
    text('connection', 'Подключено к комнате');
    // A newer local intention is already visible. Do not briefly replay the
    // previous command while its replacement is travelling to the server.
    if (!next) {
      if (!s.url) { clearScreen(); message(''); }
      else if (s.url !== currentUrl || active?.failed) load(s.url);
      else apply(target);
    }
    controls();
    if (next) transmit(next);
  }
  async function watch(link) {
    const video = parse(link);
    if (!video) { message('Нужна ссылка на конкретное видео YouTube, Rutube или VK Видео.'); return false; }
    if (!connected()) { message('Подожди подключения к комнате и попробуй ещё раз.'); return false; }
    return publish(false, 0, video.url);
  }
  function control(playing, delta = 0) {
    if (!connected() || !active?.ready) { message('Дождись подключения и загрузки видео.'); return; }
    const seek = active.pendingSeek;
    const baseTime = seek ? seek.time + (active.playing ? Math.max(0, clock() - seek.at) / 1000 : 0) : readTime();
    const time = Math.max(0, baseTime + delta);
    const value = typeof playing === 'boolean' ? playing : active.expectedState?.playing ?? active.playing;
    if (publish(value, time)) apply({ url: currentUrl, time, playing: value, receivedAt: clock() });
  }
  function inviteLink() {
    if (inTelegram) {
      try {
        const u = new URL(window.WATCH_TOGETHER_CONFIG?.miniAppUrl || '');
        if (u.protocol === 'https:' && u.hostname === 't.me' && /^\/[A-Za-z0-9_]+\/[A-Za-z0-9_-]+\/?$/.test(u.pathname)) {
          u.search = ''; u.hash = ''; u.searchParams.set('startapp', room);
          return u.href;
        }
      } catch (_) { /* No configured bot: share the working web room. */ }
    }
    const u = new URL(location.href);
    u.search = ''; u.hash = ''; u.searchParams.set('room', room);
    return u.href;
  }
  async function copyInvite() {
    const url = inviteLink();
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard');
      await navigator.clipboard.writeText(url);
      message('Ссылка на комнату скопирована. Отправь её тому, с кем хочешь смотреть.');
    } catch (_) { message('Ссылка на комнату: ' + url); }
  }
  async function invite() {
    const url = inviteLink();
    if (inTelegram && typeof tg.openTelegramLink === 'function') {
      try { tg.openTelegramLink('https://t.me/share/url?url=' + encodeURIComponent(url)); return; }
      catch (_) { /* Fall back to the browser's sharing options. */ }
    }
    if (typeof navigator.share === 'function') {
      try { await navigator.share({ title: 'Смотрим вместе', url }); return; }
      catch (error) { if (error.name === 'AbortError') return; }
    }
    await copyInvite();
  }
  bind('open', () => watch($('link')?.value || ''));
  $('link')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); watch($('link').value); }
  });
  bind('play', () => control(true));
  bind('pause', () => control(false));
  bind('back10', () => control(undefined, -10));
  bind('forward10', () => control(undefined, 10));
  bind('sync', sync);
  bind('invite', invite);
  bind('copy-invite', copyInvite);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sync(); });
  controls();
  if (typeof window.io !== 'function') {
    text('connection', 'Нет связи с сервером');
    message('Сервер комнаты недоступен. Открой приложение по адресу работающего сервера.');
    return { watch, inviteLink };
  }
  socket = window.io({ autoConnect: false });
  socket.on('connect', () => {
    joined = false; revision = -1; pendingLocal = null; queuedIntent = null;
    text('connection', 'Подключаемся к комнате…');
    controls();
    socket.emit('join', room);
  });
  socket.on('disconnect', () => {
    joined = false; pendingLocal = null; queuedIntent = null;
    text('connection', 'Переподключаемся…');
    message('Связь прервалась. После подключения восстановим состояние комнаты.');
    controls();
  });
  socket.on('connect_error', () => {
    joined = false;
    text('connection', 'Сервер недоступен');
    message('Не удалось подключиться к серверу. Проверь соединение; приложение попробует ещё раз.');
    controls();
  });
  socket.on('state', state);
  socket.on('presence', p => {
    if (p?.room === room && Number.isSafeInteger(p.count) && p.count >= 0) text('participants', 'В комнате: ' + p.count);
  });
  socket.on('room-error', error => {
    pendingLocal = null; queuedIntent = null;
    message(typeof error?.message === 'string' ? error.message : 'Не удалось обновить комнату.');
  });
  setInterval(observeTime, 400);
  setInterval(() => { if (connected() && active?.ready && !pendingLocal && !queuedIntent) sync(); }, 10000);
  socket.connect();
  return { watch, inviteLink };
})();

// Used both by the URL form and the catalogue; player loading has a single path.
async function watch(link) { return window.WatchTogether.watch(link); }
