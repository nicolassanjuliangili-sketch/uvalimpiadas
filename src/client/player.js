import './base.css'; import './race.css'; import './player.css';
import './geo.css'; import { FlyView, practiceFly } from './fly.js'; import { GeoView, practiceGeo, preGeo } from './geo.js'; import './price.css'; import { PriceView, practicePrice, prePrice } from './price.js';
import { Net, store as disk } from './net.js'; import { RaceView, practice, preload, dropReady } from './race.js';
import { CHARS, charSVG, uri, faceURL, colorOf, el, esc, fmt, BUNCH, TEAMS } from './art.js'; import { CIRCUITS } from '../shared/track.js'; import { audioOn, sfx } from './audio.js';

const flags = location.search.slice(1).toUpperCase().split('&').slice(1), test = flags.includes('PRUEBA'), mem = {};
// Los móviles de prueba abiertos en el PC no comparten identidad entre ventanas
const store = test ? { get: k => { try { return JSON.parse(sessionStorage.getItem('uva:' + k)); } catch { return mem[k] ?? null; } }, set: (k, v) => { mem[k] = v; try { v == null ? sessionStorage.removeItem('uva:' + k) : sessionStorage.setItem('uva:' + k, JSON.stringify(v)); } catch {} } } : disk;
// El gesto de volver atrás del borde no debe sacarte de la carrera
try { history.pushState(1, ''); addEventListener('popstate', () => history.pushState(1, '')); } catch {}
const app = document.getElementById('app'); const code = /^\/solo/.test(location.pathname) ? 'SOLO' : (decodeURIComponent(location.search.slice(1)).split('&')[0] || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
// /solo: todos los juegos en un único móvil, sin sala ni tele, contra rivales de mentira
const solo = code === 'SOLO';
const SOLO = [['kart', 'Karts', 'Una carrera de dos vueltas', '🏎️'], ['vuelo', 'Vuelo entre botellas', 'Tres intentos, cuenta el mejor', '🍾'], ['geo', '¿Dónde estamos?', 'Cinco lugares en 360°', '🌍'], ['precio', '¿Cuánto cuesta?', 'Cinco precios', '🏷️']];
let net, S = null, me = null, view = null, prac = null, race = null, screen = '', wl = null, form = { name: store.get('name') || (test ? 'Prueba ' + (1 + Math.random() * 98 | 0) : ''), av: store.get('av') ?? Math.random() * 12 | 0, photo: null }, id = store.get('p:' + code), editing = false;
const mine = () => solo ? { name: form.name || 'Tú', av: form.av, solo: 1, img: form.photo?.url } : S?.players.find(p => p.id === me), pic = p => solo ? p.img || null : p.ph ? faceURL(p, code) : null; const $ = s => app.querySelector(s);
const face = (p, cls = '') => `<img class="face ${cls}" style="--c:${colorOf(p)}" src="${faceURL(p, code)}" alt="" data-av="${p.av}">`;
addEventListener('error', e => { const t = e.target; if (t?.dataset?.av != null && !t.dataset.f) { t.dataset.f = 1; t.src = uri(charSVG(+t.dataset.av)); } }, true);
const awake = async () => { try { if (!wl || wl.released) wl = await navigator.wakeLock?.request('screen'); } catch {} };
document.addEventListener('visibilitychange', () => { if (!document.hidden && me) awake(); }); addEventListener('pointerdown', () => { audioOn(); if (me) awake(); });
document.addEventListener('gesturestart', e => e.preventDefault());
document.fonts?.load('800 20px "Figtree Variable"'); document.fonts?.load('20px "Bowlby One"');

let last = ''; const show = (name, html) => { if (screen !== name || last !== html) { screen = name; last = html; app.className = name; app.innerHTML = html; app.scrollTop = 0; return true; } return false; };
// La foto se queda guardada en este móvil para la próxima sala
const unpack = u => { const b = atob(u.split(',')[1]), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return { blob: new Blob([a], { type: 'image/jpeg' }), url: u }; };
try { const u = store.get('photo'); if (u) form.photo = unpack(u); } catch {}
if (solo) soloMenu(); else if (code.length !== 4) askCode(); else { if (id) net = connect(); else joinForm(); }

function askCode(msg = '') {
  show('code', `<div class="logo">${BUNCH}</div><h1>Uvalimpiadas</h1><p>Escribe el código que sale en la tele.</p><form><input id="code" maxlength="4" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="ABCD" aria-label="Código de la sala"><button class="btn">Entrar</button></form><p class="err">${msg}</p><a class="btn gold tosolo" href="/solo">Jugar solo en este móvil</a>`);
  $('form').onsubmit = e => { e.preventDefault(); const c = $('#code').value.toUpperCase().replace(/[^A-Z]/g, ''); if (c.length === 4) location.search = c; else $('.err').textContent = 'El código tiene 4 letras.'; };
}
function soloMenu() {
  show('solo', `<header><div class="logo">${BUNCH}</div><div><h1>Uvalimpiadas</h1><p>Prueba los juegos tú solo</p></div></header><div class="sg">${SOLO.map(([g, n, d, i]) => `<button data-a="prac" data-g="${g}"><i>${i}</i><span><b>${n}</b><small>${d}</small></span></button>`).join('')}</div><button class="solome" data-a="solome"><img src="${esc(form.photo?.url || uri(charSVG(form.av)))}" alt=""><span>Cambiar mi mote o mi cara</span></button>`);
}
function connect() { return new Net(code, '', onMsg); }

function joinForm(edit = false) {
  editing = edit; screen = ''; const p = edit ? mine() : null; if (p) { form.name = p.name; form.av = p.av; form.photo = p.ph ? 'keep' : null; }
  show('join', `<header><div class="logo">${BUNCH}</div><div><h1>${edit ? 'Cambia tu piloto' : 'Uvalimpiadas'}</h1><p>${edit ? '' : solo ? 'Elige cómo te van a ver' : 'Sala ' + code}</p></div></header>
    <form><label for="name">Tu mote</label><input id="name" maxlength="12" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Hasta 12 letras">
    <div class="who"><button type="button" class="self"><span class="ph"></span><b>Poner mi cara</b></button><p>o elige personaje</p><div class="chars">${CHARS.map((c, i) => `<button type="button" data-i="${i}" aria-label="${c.name}"><img src="${uri(charSVG(i))}" alt=""></button>`).join('')}</div></div>
    <input type="file" id="file" accept="image/*" capture="user" hidden><p class="err"></p><button class="btn go">${edit ? 'Guardar' : '¡A jugar!'}</button></form>`);
  const nm = $('#name'); nm.value = form.name; const paint = () => { app.querySelectorAll('.chars button').forEach((b, i) => b.classList.toggle('on', !form.photo && i === form.av)); const s = $('.self'); s.classList.toggle('on', !!form.photo); const src = form.photo === 'keep' ? faceURL(mine(), code) : form.photo?.url; $('.ph').innerHTML = src ? `<img src="${src}" alt="Tu foto">` : '<svg viewBox="0 0 48 48"><path d="M6 15h9l4-6h10l4 6h9v25H6z"/><circle cx="24" cy="26" r="8"/></svg>'; s.lastChild.textContent = src ? 'Repetir foto' : 'Poner mi cara'; }; paint();
  $('.chars').onclick = e => { const b = e.target.closest('button'); if (b) { form.av = +b.dataset.i; form.photo = null; paint(); } };
  $('.self').onclick = () => $('#file').click(); $('#file').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const r = await crop(f); if (r) { form.photo = r; paint(); } } catch { $('.err').textContent = 'No he podido leer esa foto. Prueba con otra.'; } };
  $('form').onsubmit = e => { e.preventDefault(); form.name = nm.value.trim(); if (!form.name) { $('.err').textContent = 'Falta tu mote.'; nm.focus(); return; } nm.blur(); audioOn(); store.set('name', form.name); store.set('av', form.av); if (form.photo?.url) store.set('photo', form.photo.url); else if (!form.photo) store.set('photo', null); $('.go').disabled = true; if (solo) { screen = ''; return soloMenu(); }
    if (edit) { net.send({ t: 'look', name: form.name, av: form.av, noph: !form.photo }); if (form.photo?.blob) upload(); editing = false; screen = ''; render(); } else { form.sent = true; if (!net) net = connect(); else net.send({ t: 'join', name: form.name, av: form.av }); } };
}
// Encuadre de la cara: arrastra y amplía
function crop(file) { return new Promise((ok, no) => { const u = URL.createObjectURL(file), im = new Image(); im.onerror = no; im.onload = () => {
  const d = el(`<div class="crop"><h2>Encaja tu cara</h2><canvas width="640" height="640"></canvas><input type="range" min="1" max="4" step="0.01" value="1.5" aria-label="Zoom"><div><button class="btn alt" type="button">Cancelar</button><button class="btn" type="button">Usar foto</button></div></div>`); document.body.append(d);
  const c = d.querySelector('canvas'), x = c.getContext('2d'), base = 640 / Math.min(im.width, im.height), z = d.querySelector('input'); let cx = im.width / 2, cy = im.height * .45; const pt = new Map(); let pin = 0;
  const draw = () => { const k = base * z.value, h = 320 / k; cx = Math.max(h, Math.min(im.width - h, cx)); cy = Math.max(h, Math.min(im.height - h, cy)); x.fillStyle = '#17402f'; x.fillRect(0, 0, 640, 640); x.drawImage(im, 320 - cx * k, 320 - cy * k, im.width * k, im.height * k); }; draw(); z.oninput = draw;
  c.onpointerdown = e => { c.setPointerCapture(e.pointerId); pt.set(e.pointerId, [e.clientX, e.clientY]); pin = 0; }; c.onpointerup = c.onpointercancel = e => { pt.delete(e.pointerId); pin = 0; };
  c.onpointermove = e => { const q = pt.get(e.pointerId); if (!q) return; const r = 640 / c.clientWidth / (base * z.value) / pt.size; cx -= (e.clientX - q[0]) * r; cy -= (e.clientY - q[1]) * r; pt.set(e.pointerId, [e.clientX, e.clientY]); if (pt.size === 2) { const [a, b] = [...pt.values()], D = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pin) z.value = z.value * D / pin; pin = D; } draw(); };
  const end = r => { d.remove(); URL.revokeObjectURL(u); ok(r); }; const [no2, yes] = d.querySelectorAll('button'); no2.onclick = () => end(null); yes.onclick = () => { const o = document.createElement('canvas'); o.width = o.height = 256; o.getContext('2d').drawImage(c, 0, 0, 256, 256); end(unpack(o.toDataURL('image/jpeg', .82))); };
}; im.src = u; }); }
function upload(n = 0) { const b = form.photo?.blob; if (!b) return; fetch(`/api/r/${code}/photo?id=${me}&k=${id.k}`, { method: 'PUT', body: b }).then(r => { if (!r.ok) throw 0; form.photo = 'keep'; }).catch(() => { if (n < 3) setTimeout(() => upload(n + 1), 1500); }); }

function onMsg(m) {
  const off = document.getElementById('off');
  if (m.t === 'open') { off.hidden = true; if (id) net.send({ t: 'join', id: id.id, k: id.k, back: true }); else if (form.sent) net.send({ t: 'join', name: form.name, av: form.av }); }
  else if (m.t === 'down') { if (m.n > 1) off.hidden = false; if (m.n === 4 && !S) check(); }
  else if (m.t === 'you') { me = m.id; id = { id: m.id, k: m.k }; store.set('p:' + code, id); awake(); if (form.photo?.blob) upload(); render(); if (view?.finMsg) net.send(view.finMsg); if (view?.lastCrash) net.send(view.lastCrash); }
  else if (m.t === 'nope') { id = null; me = null; store.set('p:' + code, null); joinForm(); }
  else if (m.t === 'full') { alertBox('La sala está llena.'); form.sent = false; const g = $('.go'); if (g) g.disabled = false; }
  else if (m.t === 'kicked') { id = me = null; form.sent = false; store.set('p:' + code, null); endRace(); endPrac(); joinForm(); alertBox('Te han sacado de la sala. Puedes volver a entrar.'); }
  else if (m.t === 'state') { S = m; if (view && S.phase !== 'race') endRace(); if (S.phase === 'intro' && me) setTimeout(() => { if (S.phase !== 'intro') return; if (S.intro.game === 'geo') preGeo(S.intro.places); else if (S.intro.game === 'precio') prePrice(S.intro.places); else if (S.intro.game === 'kart') preload(S.intro, code); }, 60); else if (S.phase !== 'race') dropReady(); if (view && !!S.set.fps !== !!view.dbg) view.debug(); render(); }
  else if (m.t === 'race') { race = m; if (me && !view && !editing) startRace(); }
  else if (view) view.msg(m);
}
async function check() { try { const r = await fetch(`/api/r/${code}/ws`); if (r.status === 404) { net.dead = true; store.set('p:' + code, null); document.getElementById('off').hidden = true; screen = ''; askCode('Esa sala no existe o ha caducado.'); } } catch {} }
const alertBox = t => { const n = el(`<div class="snack">${esc(t)}</div>`); document.body.append(n); setTimeout(() => n.remove(), 3500); };
function endRace() { view?.destroy(); view = null; race = null; screen = ''; } function endPrac() { practice.cur?.stop(); practice.cur = null; prac = false; }
function startRace() { endPrac(); screen = 'race'; app.className = 'racing'; app.innerHTML = ''; const V = { vuelo: FlyView, geo: GeoView, precio: PriceView }[race.game] || RaceView; view = new V(document.body, { race, players: S.players, me, now: () => net.now(), send: m => net.send(m), code, debug: S.set.fps }); view.ping = () => net.rtt; if (view.spect && race.game === 'kart') view.root.append(el('<div class="late">Entras en la próxima prueba</div>')); }

function render() {
  const p = mine(); if (!S || editing) return; if (!p) return; if (p && S.phase === 'race') { if (!view && race) startRace(); if (view) return; }
  if (S.mid) { endPrac(); show('mid', `<div class="logo">${BUNCH}</div><h1>¡A por las uvas!</h1><p>Deja el móvil y mira la tele.</p>`); return; }
  if (S.phase === 'intro') { endPrac(); return intro(p); } if (prac) return;
  const rank = [...S.players].filter(q => !q.bot).sort((a, b) => b.pts - a.pts), pos = rank.findIndex(q => q.id === me) + 1;
  const card = `<div class="me">${face(p)}<div><b>${esc(p.name)}</b>${p.team >= 0 ? `<span class="tm" style="background:${TEAMS[p.team].c}">${TEAMS[p.team].name}</span>` : ''}</div></div>`;
  const PR = '<div class="pr"><p>Practica mientras tanto</p><button class="btn gold" data-a="prac" data-g="kart">Karts</button><button class="btn gold" data-a="prac" data-g="vuelo">Vuelo</button><button class="btn gold" data-a="prac" data-g="geo">Lugares</button><button class="btn gold" data-a="prac" data-g="precio">Precios</button></div>';
  const cap = (c, t) => p.cap ? `<button class="btn cap" data-c="${c}">${t}</button><small>Tienes el mando de la sala</small>` : '';
  if (S.phase === 'lobby') show('wait', `${card}<h1>Ya estás dentro</h1><p>${S.players.filter(q => !q.bot && q.on).length} en la sala. La prueba empieza desde la tele.</p>${PR}<button class="link" data-a="edit">Cambiar mote o cara</button>${cap('race', 'Empezar')}`);
  else if (S.phase === 'results') { const r = S.results.rows.find(q => q.id === me), a = S.results.awards.find(q => q.id === me), hr = S.results.rows.filter(q => !S.players.find(z => z.id === q.id)?.bot).findIndex(q => q.id === me) + 1; show('res', r ? `${card}<div class="num">${hr}<sup>º</sup></div><p>${r.txt ? r.txt + (r.tries?.length ? `<br>Intentos: ${r.tries.join(', ')}` : r.dist ? `<br><small>${r.dl}: ${r.dist.join(', ')}</small>` : '') : (r.ms ? fmt(r.ms) : 'Sin terminar: ' + r.pct + ' %')}</p><div class="gain">+${r.gain} puntos</div>${a ? `<div class="aw"><small>Premio especial</small><b>${esc(a.title)}</b><span>${esc(a.why)}</span></div>` : ''}${cap('next', 'Ver el ranking')}` : `${card}<h1>Entras en la próxima</h1><p>Empiezas con los puntos de quien va último.</p>${cap('next', 'Ver el ranking')}`); }
  else if (S.phase === 'podium') show('res', `${card}<div class="num">${pos}<sup>º</sup></div><h1>${pos === 1 ? '¡Campeonato para ti!' : pos <= 3 ? '¡Al podio!' : 'La próxima es tuya'}</h1><p>${p.pts} puntos</p>`);
  else { const up = rank[pos - 2]; show('res', `${card}<div class="num">${pos}<sup>º</sup></div><h1>${p.pts} puntos</h1><p>${up ? `A ${up.pts - p.pts} de ${esc(up.name)}` : 'Vas en cabeza'}</p>${PR}<button class="link" data-a="edit">Cambiar mote o cara</button>${cap('race', 'Siguiente prueba')}${p.cap ? `<button class="btn cap" data-c="final">Gran final, puntos dobles</button>` : ''}`); }
}
const RULES = { vuelo: [['<svg viewBox="0 0 60 40"><circle cx="30" cy="20" r="8" fill="#fff" stroke="none"/><circle cx="30" cy="20" r="16"/></svg>', '<b>Toca la pantalla</b> para subir. Si no tocas, caes.'], ['<svg viewBox="0 0 60 40"><path d="M24 2v9M36 2v9M24 38v-9M36 38v-9M16 11h28M16 29h28"/></svg>', '<b>Un punto por obstáculo.</b> Si rozas una botella o las nubes, se acaba el vuelo.'], ['<span style="font:400 30px var(--disp);color:var(--uva)">3</span>', '<b>Tres intentos.</b> Solo cuenta el mejor.']],
  geo: [['<svg viewBox="0 0 60 40"><path d="M14 20h32M20 13l-7 7 7 7M40 13l7 7-7 7"/></svg>', '<b>Arrastra la foto</b> para mirar alrededor y busca pistas: carteles, coches, montañas.'], ['<svg viewBox="0 0 60 40"><path d="M30 37C20 25 17 20 17 14a13 13 0 0 1 26 0c0 6-3 11-13 23z"/><circle cx="30" cy="14" r="4"/></svg>', '<b>Toca el mapa</b> donde creas que está. Puedes corregir hasta confirmar.'], ['<span style="font:400 30px var(--disp);color:var(--uva)">5</span>', '<b>Cinco sitios, 45 segundos</b> cada uno. Cuanto más cerca, mejor.']],
  precio: [['<svg viewBox="0 0 60 40"><rect x="13" y="3" width="34" height="34" rx="6"/><path d="M22 13h.1M30 13h.1M38 13h.1M22 22h.1M30 22h.1M38 22h.1M30 30h.1"/></svg>', '<b>Di cuánto cuesta</b> lo que sale en pantalla: un objeto, un piso, una boda…'], ['<svg viewBox="0 0 60 40"><path d="M6 32h48M30 6v26M12 24l7-7 6 5"/><path d="M36 12l6 6M42 12l-6 6"/></svg>', '<b>Acércate sin pasarte.</b> Si te pasas, vale la mitad.'], ['<span style="font:400 30px var(--disp);color:var(--uva)">5</span>', '<b>Cinco precios, 35 segundos</b> cada uno. El último siempre es gordo.']] };
const NAMES = { vuelo: 'Vuelo entre botellas', geo: '¿Dónde estamos?', precio: '¿Cuánto cuesta?' };
function intro(p) {
  const G = RULES[S.intro.game], c = G ? { name: NAMES[S.intro.game] } : CIRCUITS.find(q => q.id === S.intro.circuit), k = S.round + 'i'; if (screen === 'intro' + k) return; if (show('intro' + k, `<p class="rd">${S.dbl ? 'Gran final, puntos dobles' : 'Prueba ' + S.round}</p><h1>${c.name}${S.intro.mirror ? ' al revés' : ''}</h1>
    <ul>${G ? G.map(([i, t]) => `<li><span class="k">${i}</span><span>${t}</span></li>`).join('') : `<li><span class="k"><svg viewBox="0 0 60 40"><circle cx="30" cy="21" r="16"/><circle cx="30" cy="12" r="8" fill="#fff" stroke="none"/></svg></span><span><b>Joystick:</b> arriba corres, a los lados giras y abajo frenas y das marcha atrás.</span></li><li><span class="k"><svg viewBox="0 0 60 40"><path d="M8 34C10 14 26 8 50 8M40 2l12 6-8 10"/></svg></span><span><b>Corriendo y girando, mantén el freno</b> para derrapar. Al soltarlo, miniturbo.</span></li><li><span class="k"><svg viewBox="0 0 60 40"><circle cx="30" cy="11" r="9" fill="currentColor"/><circle cx="30" cy="31" r="6"/></svg></span><span><b>Botones de la izquierda:</b> el de arriba usa el objeto y el de abajo frena.</span></li><li><span class="k go">¡YA!</span><span><b>Empuja justo al salir</b> para la salida turbo. En los saltos, pulsa el freno para hacer un truco.</span></li>`}</ul>${p.cap ? '<button class="btn cap" data-c="skip">Empezar ya</button>' : ''}<p class="tv">Se juega con el móvil en vertical.</p>`)) { app.className = 'intro'; try { navigator.vibrate?.(80); } catch {} sfx('got'); }
}
app.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.c) { net.send({ t: 'cmd', c: b.dataset.c }); b.disabled = true; } else if (b.dataset.a === 'edit') joinForm(true); else if (b.dataset.a === 'solome') joinForm(); else if (b.dataset.a === 'prac') { audioOn(); prac = true; app.innerHTML = ''; screen = ''; last = ''; if (b.dataset.g !== 'kart') { const p = mine(), go = () => { practice.cur = ({ geo: practiceGeo, precio: practicePrice }[b.dataset.g] || practiceFly)(document.body, { name: p.name, av: p.av, photo: pic(p) }, { onExit: again => { if (again && prac) return go(); prac = false; practice.cur = null; screen = ''; solo ? soloMenu() : render(); } }); }; go(); return; } const cs = CIRCUITS[Math.random() * 3 | 0]; const p = mine(); practice.cur = practice(document.body, { name: p.name, av: p.av, photo: pic(p) }, { circuit: cs.id, laps: 2, onExit: () => { prac = false; practice.cur = null; screen = ''; solo ? soloMenu() : render(); } }); } });
window.UVA = { get view() { return view; }, get S() { return S; }, get net() { return net; } };
