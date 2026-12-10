// Впишите имя бота и короткое имя Mini App из BotFather
const APP_LINK = 'https://t.me/bober_films_bot/watch';

const tg = window.Telegram.WebApp;
tg.ready(); tg.expand();
const room = tg.initDataUnsafe.start_param
  || new URLSearchParams(location.search).get('room')
  || Math.random().toString(36).slice(2, 10);
const socket = io();
const $ = id => document.getElementById(id);

let url = '', player = null, target = null, quietUntil = 0;

function parse(link) {
  let m;
  if ((m = link.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/))([\w-]{11})/)))
    return { type: 'yt', id: m[1] };
  if ((m = link.match(/rutube\.ru\/(?:video|play\/embed)\/(\w+)/)))
    return { type: 'rt', id: m[1] };
  if ((m = link.match(/(?:vk\.com|vk\.ru|vkvideo\.ru)\/.*video(-?\d+)_(\d+)/)))
    return { type: 'vk', oid: m[1], id: m[2] };
  return null;
}

// Событие от своего плеера -> всем остальным
function report(playing, time) {
  if (Date.now() < quietUntil) return;
  socket.emit('update', { url, playing, time });
}

function apply(s) {
  if (!player) return;
  quietUntil = Date.now() + 1500; // чтобы не было эха
  if (Math.abs(player.time() - s.time) > 1.5) player.seek(s.time);
  s.playing ? player.play() : player.pause();
}

function ready(p) {
  player = p;
  if (target) apply(target);
}

function frame(src) {
  const f = document.createElement('iframe');
  f.allow = 'autoplay; fullscreen; encrypted-media';
  f.src = src;
  $('screen').replaceChildren(f);
  return f;
}

let rutubeListener;
const makers = {
  yt(v) {
    const el = document.createElement('div');
    $('screen').replaceChildren(el);
    const p = new YT.Player(el, {
      videoId: v.id,
      playerVars: { playsinline: 1 },
      events: {
        onReady: () => ready({
          play: () => p.playVideo(),
          pause: () => p.pauseVideo(),
          seek: t => p.seekTo(t, true),
          time: () => p.getCurrentTime()
        }),
        onStateChange: e => {
          if (e.data === 1 || e.data === 2) report(e.data === 1, p.getCurrentTime());
        }
      }
    });
  },
  rt(v) {
    const f = frame('https://rutube.ru/play/embed/' + v.id);
    let time = 0;
    const send = (type, data = {}) =>
      f.contentWindow.postMessage(JSON.stringify({ type, data }), '*');
    rutubeListener = e => {
      if (e.source !== f.contentWindow) return;
      const m = JSON.parse(e.data);
      if (m.type === 'player:currentTime') time = m.data.time;
      if (m.type === 'player:ready') ready({
        play: () => send('player:play'),
        pause: () => send('player:pause'),
        seek: t => send('player:setCurrentTime', { time: t }),
        time: () => time
      });
      if (m.type === 'player:changeState' && ['playing', 'paused'].includes(m.data.state))
        report(m.data.state === 'playing', time);
    };
    addEventListener('message', rutubeListener);
  },
  vk(v) {
    const f = frame(`https://vk.com/video_ext.php?oid=${v.oid}&id=${v.id}&js_api=1`);
    const p = VK.VideoPlayer(f);
    p.on('inited', () => ready({
      play: () => p.play(),
      pause: () => p.pause(),
      seek: t => p.seek(t),
      time: () => p.getCurrentTime()
    }));
    p.on('started', () => report(true, p.getCurrentTime()));
    p.on('resumed', () => report(true, p.getCurrentTime()));
    p.on('paused', () => report(false, p.getCurrentTime()));
  }
};

function load(link) {
  const v = parse(link);
  if (!v) { $('msg').textContent = 'Не узнаю ссылку. Нужна ссылка на конкретное видео.'; return false; }
  $('msg').textContent = '';
  url = link; player = null;
  removeEventListener('message', rutubeListener);
  quietUntil = Date.now() + 1500;
  makers[v.type](v);
  return true;
}

let ytReady;
const youtube = new Promise(r => ytReady = r);
window.onYouTubeIframeAPIReady = () => ytReady();
const s = document.createElement('script');
s.src = 'https://www.youtube.com/iframe_api';
document.head.append(s);

socket.on('connect', () => socket.emit('join', room));
socket.on('state', async state => {
  target = state;
  if (!state.url) return;
  if (state.url !== url) {
    if (parse(state.url)?.type === 'yt') await youtube;
    load(state.url);
  } else apply(state);
});

$('open').onclick = () => {
  const link = $('link').value.trim();
  target = null;
  if (load(link)) socket.emit('update', { url, playing: false, time: 0 });
};
$('sync').onclick = () => socket.emit('sync');
$('invite').onclick = () => {
  const link = `${APP_LINK}?startapp=${room}`;
  tg.openTelegramLink('https://t.me/share/url?url=' + encodeURIComponent(link));
};
