const box = document.createElement('main');
box.innerHTML = '<input id="find" placeholder="Поиск по фильму или актёру">' +
  '<div id="genres" style="display:flex;gap:8px;overflow-x:auto"></div><div id="list"></div>';
document.body.append(box);

let genre = 'Все';

function draw() {
  const q = $('find').value.toLowerCase();
  const found = MOVIES.filter(m =>
    (genre === 'Все' || m.genre === genre) &&
    (m.title + ' ' + m.actors).toLowerCase().includes(q));
  $('list').replaceChildren(...found.map(card));
  if (!found.length) $('list').textContent = 'Ничего не найдено';
}

function card(m) {
  const d = document.createElement('details');
  d.style.cssText = 'padding:12px;margin-bottom:8px;border-radius:18px;background:#ffffff14';
  const s = document.createElement('summary');
  s.textContent = `${m.title} (${m.year})`;
  const info = document.createElement('p');
  info.textContent = `${m.genre}. В ролях: ${m.actors}`;
  const b = document.createElement('button');
  b.textContent = 'Смотреть вместе';
  b.onclick = () => watch(m.link);
  d.append(s, info, b);
  return d;
}

async function watch(link) {
  scrollTo(0, 0);
  if (!link) { $('msg').textContent = 'Для этого фильма ещё нет ссылки.'; return; }
  if (parse(link)?.type === 'yt') await youtube;
  target = null;
  if (load(link)) socket.emit('update', { url, playing: false, time: 0 });
}

for (const g of ['Все', ...new Set(MOVIES.map(m => m.genre))]) {
  const b = document.createElement('button');
  b.textContent = g;
  b.onclick = () => { genre = g; draw(); };
  $('genres').append(b);
}
$('find').oninput = draw;
draw();
