const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
app.get('/', (q, res) => res.sendFile(__dirname + '/index.html'));
for (const f of ['app.js', 'movies.js', 'catalog.js'])
  app.get('/' + f, (q, res) => res.sendFile(__dirname + '/' + f));

const rooms = new Map(); // id -> { url, playing, time, at }
const now = r => r.playing ? r.time + (Date.now() - r.at) / 1000 : r.time;
const snapshot = r => ({ url: r.url, playing: r.playing, time: now(r) });

io.on('connection', socket => {
  let id;
  socket.on('join', room => {
    id = String(room).slice(0, 64);
    socket.join(id);
    if (!rooms.has(id)) rooms.set(id, { url: '', playing: false, time: 0, at: Date.now() });
    socket.emit('state', snapshot(rooms.get(id)));
  });
  socket.on('update', data => {
    const r = rooms.get(id);
    if (!r || !data) return;
    Object.assign(r, {
      url: String(data.url || '').slice(0, 500),
      playing: !!data.playing,
      time: Number(data.time) || 0,
      at: Date.now()
    });
    socket.to(id).emit('state', snapshot(r));
  });
  socket.on('sync', () => {
    const r = rooms.get(id);
    if (r) socket.emit('state', snapshot(r));
  });
});

http.listen(process.env.PORT || 3000);
