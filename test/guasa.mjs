// Partida de ¡Vaya guasa! con invitados simulados por la red: node test/guasa.mjs [cuántos] [dirección]
const N = +process.argv[2] || 16, B = (process.argv[3] || 'http://127.0.0.1:8787').replace(/\/$/, ''), W = B.replace(/^http/, 'ws'), solo = process.argv[4]?.split(',');
const mal = m => { console.error('FALLA: ' + m); process.exit(1); }, dorm = t => new Promise(r => setTimeout(r, t));
const { code, token } = await (await fetch(B + '/api/guasa', { method: 'POST' })).json(); if (!/^[A-Z]{4}$/.test(code)) mal('no se crea la sala');
if ((await fetch(`${B}/api/r/${code}/ws`)).status !== 404) mal('las olimpiadas ven una sala que no es suya');
const abre = (q, f) => new Promise((ok, no) => { const w = new WebSocket(`${W}/api/r/${code}/ws?g=1${q}`); w.onopen = () => ok(w); w.onerror = no; w.onmessage = e => e.data !== 'pong' && f(JSON.parse(e.data), w); });
let S = null, err = 0, fases = {}, kb = 0, votos = 0; const tele = await abre('&host=' + token, m => { if (m.t !== 'guasa') return; if (S?.key !== m.key) { fases[m.phase] = (fases[m.phase] || 0) + 1; if (['intro', 'revela', 'marcador'].includes(m.phase)) setTimeout(() => tele.send('{"t":"cmd","c":"sigue"}'), 150); } S = m; kb = Math.max(kb, JSON.stringify(m).length); });
const dib = () => Array.from({ length: 12 }, (_, i) => [i % 12, 20, ...Array.from({ length: 80 }, () => Math.random() * 1000 | 0)]);
const gente = await Promise.all(Array.from({ length: N }, async (_, n) => { const yo = { key: -1 }; const w = await abre('', (m, w) => {
  if (m.t === 'you') Object.assign(yo, { id: m.id, k: m.k }); if (m.t === 'v' && m.q === 'ok') votos++; if (m.t !== 'guasa') return; if (m.yo !== yo.id) err++; if (m.phase !== 'podio' && m.players.some(p => p.pts != null) && m.phase !== 'marcador') err++; if (m.key === yo.key) return; yo.key = m.key;
  if (m.phase === 'escribe') { if (!m.tareas.length) err++; m.tareas.forEach((t, i) => setTimeout(() => w.send(JSON.stringify({ t: 'r', i, key: m.key, v: t.k === 'dib' ? dib() : `Respuesta ${n}-${i} muy <b>graciosa</b>` })), 100 + Math.random() * 700)); }
  if (m.phase === 'voto' && m.d.puede) { const a = m.d.a.map(o => o.i); setTimeout(() => w.send(JSON.stringify({ t: 'v', v: m.d.tipo === 'ultima' ? a.slice(0, 3) : a[Math.random() * a.length | 0] })), Math.max(0, m.d.voteAt - m.T) + 200 + Math.random() * 500); }
}); w.send(JSON.stringify({ t: 'join', name: 'Invitado' + n, av: n % 12 })); return { w, yo }; }));
await dorm(600); if (S.players.length !== N) mal(`han entrado ${S.players.length} de ${N}`);
if (solo) tele.send(JSON.stringify({ t: 'cmd', c: 'set', set: {}, juegos: solo })); await dorm(200); const t0 = Date.now(); tele.send('{"t":"cmd","c":"empieza"}');
// A mitad se va alguien y vuelve con su misma identidad
setTimeout(async () => { const g = gente[1]; g.w.close(); await dorm(900); const w = await abre('', m => { if (m.t === 'nope') mal('no deja volver'); }); w.send(JSON.stringify({ t: 'join', id: g.yo.id, k: g.yo.k, back: true })); }, 4000);
while (S.phase !== 'podio') { await dorm(300); if (Date.now() - t0 > 12 * 60e3) mal('la partida no termina; se queda en ' + S.phase); }
if (err) mal(err + ' estados incorrectos'); if (S.players.length !== N || !S.players.some(p => p.pts > 0)) mal('puntos'); console.log(`bien  ¡Vaya guasa! con ${N}: ${JSON.stringify(fases)}, ${votos} votos, ${((Date.now() - t0) / 1000) | 0} s, mensaje mayor ${kb / 1000 | 0} KB`); process.exit(0);
