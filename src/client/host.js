import './base.css'; import './host.css'; import './geo.css'; import './price.css';
import qrcode from 'qrcode-generator';
import { Net, store } from './net.js'; import { drawMap, preload, takeReady, dropReady } from './race.js'; import { Ghosts } from './scene.js'; import { FlyTV, flyIntro } from './fly.js'; import { GeoTV, geoIntro, preGeo } from './geo.js'; import { PriceTV, priceIntro, prePrice } from './price.js'; import { PaintTV, paintIntro } from './paint.js'; import { RunTV, runIntro } from './run.js'; import { TriviaTV, triviaIntro } from './trivia.js'; import { MatesTV, matesIntro } from './mates.js'; import { LenguaTV, lenguaIntro } from './lengua.js';
import { CIRCUITS, buildTrack, at, mod, EDGE } from '../shared/track.js'; import { BotDriver, RaceCore } from '../shared/core.js'; import { ITEMS } from '../shared/items.js';
import { BUNCH, TEAMS, charSVG, uri, faceURL, colorOf, itemSVG, el, esc, fmt } from './art.js'; import { audioOn, sfx, song, setMute, isMuted } from './audio.js';

if (matchMedia('(pointer:coarse)').matches && Math.min(innerWidth, innerHeight) < 600 && !location.hash) location.replace('/j');
const $ = s => document.querySelector(s), app = $('#app'); let net, S = null, room = store.get('room'), race = null, tv = null, screen = '', known = new Set(), midT = null;
addEventListener('error', e => { const t = e.target; if (t?.dataset?.av != null && !t.dataset.f) { t.dataset.f = 1; t.src = uri(charSVG(+t.dataset.av)); } }, true);
document.fonts?.load('800 20px "Figtree Variable"'); document.fonts?.load('20px "Bowlby One"');
const P = id => S.players.find(p => p.id === id) || { id, name: '—', n: 0, av: 0, team: -1 };
const face = (p, st = '') => `<img class="face" style="--c:${colorOf(p)};${st}" src="${faceURL(p, S.code)}" alt="" data-av="${p.av}">`;
const cmd = (c, o = {}) => net?.send({ t: 'cmd', c, ...o });

const SONGS = { vuelo: 'fly', geo: 'geo', precio: 'price', pintura: 'paint', tio: 'tio', trivia: 'trivia', mates: 'mates', lengua: 'lengua' };

// ---------- Portada ----------
function cover(msg = '') {
  screen = 'cover'; app.className = 'cover'; app.innerHTML = `<div class="logo">${BUNCH}</div><h1>Uvalimpiadas</h1><p>Los juegos olímpicos de tu Nochevieja</p><div class="row"><button class="btn" data-x="new">Abrir una sala</button>${room ? `<button class="btn alt" data-x="back">Seguir en la sala ${room.code}</button>` : ''}</div><p class="err">${msg}</p>`;
}
app.addEventListener('click', async e => { const b = e.target.closest('[data-x]'); if (!b) return; audioOn(); if (b.dataset.x === 'new') { b.disabled = true; try { const r = await fetch('/api/rooms', { method: 'POST', body: JSON.stringify({ seen: store.get('vistos') || [] }) }); if (!r.ok) throw 0; room = await r.json(); store.set('room', room); enter(); } catch { cover('No se ha podido abrir la sala. Comprueba la conexión y vuelve a probar.'); } } else if (b.dataset.x === 'back') { try { const r = await fetch(`/api/r/${room.code}/ws`); if (r.status === 404) { store.set('room', null); room = null; return cover('Esa sala ha caducado. Abre una nueva.'); } } catch {} enter(); } });
function enter() { net = new Net(room.code, '?host=' + room.token, onMsg); try { document.documentElement.requestFullscreen?.().catch(() => {}); } catch {} navigator.wakeLock?.request('screen').catch(() => {}); document.addEventListener('visibilitychange', () => { if (!document.hidden) navigator.wakeLock?.request('screen').catch(() => {}); }); $('#bar').hidden = false; }

function onMsg(m) {
  if (m.t === 'open') $('#off').hidden = true; else if (m.t === 'down') { if (m.n > 1) $('#off').hidden = false; }
  else if (m.t === 'state') { const first = !S; S = m; const ids = new Set(m.players.map(p => p.id)); if (!first) for (const p of m.players) if (!known.has(p.id) && !p.bot) sfx('join'); known = ids; if (tv && S.phase !== 'race') { tv.destroy(); tv = null; race = null; } if (S.phase !== 'intro' && S.phase !== 'race') dropReady(); render(); }
  else if (m.t === 'race') { race = m; if (m.places) { const v = (store.get('vistos') || []).filter(k => !m.places.includes(k)); store.set('vistos', [...v, ...m.places].slice(-440)); } if (tv) { tv.destroy(); tv = null; } const V = { vuelo: FlyTV, geo: GeoTV, precio: PriceTV, pintura: PaintTV, tio: RunTV, trivia: TriviaTV, mates: MatesTV, lengua: LenguaTV }[race.game]; tv = V ? new V(race, { P, now: () => net.now(), send: m => net.send(m), code: S.code, before: $('#bar') }) : new TV(race); if (V) song(SONGS[race.game]); screen = 'race'; }
  else if (m.t === 'kicked' || m.t === 'nope') {} else if (tv) tv.msg(m);
}

// ---------- Pantallas ----------
function render() {
  bar(); document.body.classList.toggle('uvas', S.mid); if (S.mid) { midnight(); return; } if (midT) { cancelAnimationFrame(midT); midT = null; screen = ''; }
  const f = { lobby, intro, results, ranking, podium }[S.phase]; if (S.phase === 'race') { app.className = 'race'; app.innerHTML = ''; song(SONGS[S.intro?.game] || 'race'); return; }
  app.classList.remove('race'); song('lobby'); f?.();
}
function set(name, html) { const isNew = screen !== name; if (isNew || set.h !== html) { screen = name; set.h = html; app.className = name + (isNew ? ' in' : ''); app.innerHTML = html; } return isNew; }
const link = () => `${location.origin}/j?${S.code}`;
function qrSVG(t) { const q = qrcode(0, 'M'); q.addData(t); q.make(); const n = q.getModuleCount(); let d = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`; return `<svg viewBox="-3 -3 ${n + 6} ${n + 6}" shape-rendering="crispEdges"><path d="${d}" fill="#0e2a22"/></svg>`; }
function lobby() {
  const ps = S.players.filter(p => !p.bot), n = ps.length, bots = S.set.bots, sz = n <= 6 ? 8.6 : n <= 12 ? 6.8 : n <= 15 ? 5.4 : n <= 20 ? 4.6 : 4;
  const tn = S.set.teams, mx = tn ? Math.ceil(n / tn) : 0, tz = tn === 2 ? (mx <= 9 ? 5 : 3.6) : tn === 3 ? (mx <= 6 ? 4.4 : 2.7) : mx <= 6 ? 3.1 : 2.4;
  const wall = S.set.teams ? `<div class="tw" style="--n:${S.set.teams}">${TEAMS.slice(0, S.set.teams).map((t, i) => `<div style="--t:${t.c}"><h3>${t.name}</h3><div class="wall" style="--z:${tz}rem">${ps.filter(p => p.team === i).map(who).join('')}</div></div>`).join('')}</div>` : `<div class="wall" style="--z:${sz}rem">${ps.map(who).join('')}</div>`;
  if (screen !== 'lobby') { set('lobby', `<section class="qr">${qrSVG(link())}<h2>Escanea y juega</h2><p>${esc(location.host)}/j<br>Código <b>${S.code}</b></p></section><section class="who"><header><div class="logo">${BUNCH}</div><div><h1>Uvalimpiadas</h1><p class="cnt"></p></div></header><div class="ws"></div></section>`); }
  $('.cnt').textContent = n ? `${n} ${n === 1 ? 'piloto' : 'pilotos'} en la parrilla${bots ? ` y ${bots} bots` : ''}` : bots ? `${bots} bots esperando rival` : 'Coge el móvil, ponte un mote y a jugar'; 
  const ws = $('.ws'); const old = new Set([...ws.querySelectorAll('[data-p]')].map(e => e.dataset.p)); ws.innerHTML = n ? wall : `<div class="wall void" style="--z:8.6rem">${'<i></i>'.repeat(6)}</div>`; ws.querySelectorAll('[data-p]').forEach(e => { if (!old.has(e.dataset.p)) e.classList.add('new'); });
}
const who = p => `<button class="p${p.on ? '' : ' off'}" data-p="${p.id}" title="Opciones de ${esc(p.name)}">${face(p)}<b>${esc(p.name)}</b>${p.cap ? '<em>Mando</em>' : ''}</button>`;
const FLY = [['Toca para subir', 'Si no tocas, caes'], ['Un punto por obstáculo', 'Rozar una botella acaba el vuelo'], ['Tres intentos', 'Solo cuenta el mejor'], ['Dos minutos', 'Quien no apure, se queda sin tiempo']];
function introFly() {
  const I = S.intro; if (set('intro', `<div class="mapw fv"><canvas></canvas></div><div><p class="rd">${S.dbl ? 'Gran final: puntos dobles' : 'Prueba ' + S.round}</p><h1>Vuelo entre botellas</h1><p class="tg">Gana quien llegue más lejos.</p><div class="its two">${FLY.map(([a, b]) => `<div><span><b>${a}</b>${b}</span></div>`).join('')}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)) { sfx('campana'); flyIntro($('.fv canvas'), I.seed, S.players.filter(p => p.on).slice(0, 5), S.code); }
  tick(I);
}
const GEO = [['Mira alrededor', 'Arrastra la foto en 360° y busca pistas'], ['Toca el mapa', 'Pon tu chincheta y confirma'], ['Cinco sitios', '45 segundos cada uno, o menos si contestáis todos'], ['Cuanto más cerca, mejor', 'Al acabar cada sitio se ve quién se ha acercado']];
function introGeo() {
  const I = S.intro; if (set('intro', `<div class="mapw fv"><canvas></canvas></div><div><p class="rd">${S.dbl ? 'Gran final: puntos dobles' : 'Prueba ' + S.round}</p><h1>¿Dónde estamos?</h1><p class="tg">Cinco fotos de sitios reales y un mapa.</p><div class="its two">${GEO.map(([a, b]) => `<div><span><b>${a}</b>${b}</span></div>`).join('')}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)) { sfx('campana'); geoIntro($('.fv canvas'), S.players.filter(p => p.on), S.code); preGeo(I.places); }
  tick(I);
}
const PRICE = [['Di un precio', 'Un objeto, un piso, una boda, un empaste…'], ['Acércate sin pasarte', 'Si te pasas, vale la mitad'], ['Cinco precios', '35 segundos cada uno, y el último siempre es gordo'], ['Precios de verdad', 'De tiendas y estudios reales, con su fuente']];
function introPrice() {
  const I = S.intro; if (set('intro', `<div class="mapw pv"></div><div><p class="rd">${S.dbl ? 'Gran final: puntos dobles' : 'Prueba ' + S.round}</p><h1>¿Cuánto cuesta?</h1><p class="tg">Gana quien tenga mejor ojo para los precios.</p><div class="its two">${PRICE.map(([a, b]) => `<div><span><b>${a}</b>${b}</span></div>`).join('')}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)) { sfx('campana'); priceIntro($('.pv')); prePrice(I.places, 960); }
  tick(I);
}
const TRIVIA = [['Toca la respuesta', 'La pregunta sale en la tele y en el móvil'], ['Un toque y queda dicho', 'No se puede cambiar, y nadie ve lo que has dicho'], ['Diez preguntas', 'De cultura general, con 20 segundos para cada una'], ['Gana quien más acierte', 'Si hay empate, quien haya acertado más deprisa']];
function introTrivia() {
  const I = S.intro; if (set('intro', `<div class="mapw pv"></div><div><p class="rd">${S.dbl ? 'Gran final: puntos dobles' : 'Prueba ' + S.round}</p><h1>Sabelotodo</h1><p class="tg">Diez preguntas para ver quién aprovechó la carrera.</p><div class="its two">${TRIVIA.map(([a, b]) => `<div><span><b>${a}</b>${b}</span></div>`).join('')}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)) { sfx('campana'); triviaIntro($('.pv')); }
  tick(I);
}
const MATES = [['Escribe el resultado', 'Al rellenar las casillas se corrige solo'], ['90 segundos', 'Cada cual a su ritmo, con las mismas cuentas en el mismo orden'], ['¿Te atascas?', 'Pulsa «Paso» y sale otra. Si fallas, puedes volver a probar'], ['Gana quien más acierte', 'Si hay empate, quien haya llegado antes']];
const LENGUA = [['Toca las palabras mal escritas', 'El mensaje sale en la tele y en el móvil'], ['Te decimos cuántas hay', 'Los signos y las mayúsculas están siempre bien'], ['Siete mensajes', 'Con 22 segundos para cada uno'], ['Gana quien más faltas cace', 'Si hay empate, quien haya tardado menos']];
function introCole(name, tag, L, demo) {
  const I = S.intro; if (set('intro', `<div class="mapw pv"></div><div><p class="rd">${S.dbl ? 'Gran final: puntos dobles' : 'Prueba ' + S.round}</p><h1>${name}</h1><p class="tg">${tag}</p><div class="its two">${L.map(([a, b]) => `<div><span><b>${a}</b>${b}</span></div>`).join('')}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)) { sfx('campana'); demo($('.pv')); }
  tick(I);
}
const RUN = [['Desliza el dedo', 'A los lados cambias de carril, arriba saltas y abajo te agachas'], ['Cada vez más deprisa', 'No hay tiempo límite: gana quien llegue más lejos'], ['Un choque y fuera', 'No hay segundas oportunidades: si te estampas, el Tió te atrapa'], ['Ayudas y trineo', 'El imán atrae los cascabeles. Con 40, vuelas en trineo por encima de todo']];
function introRun() {
  const I = S.intro; if (set('intro', `<div class="mapw fv"><canvas></canvas></div><div><p class="rd">${S.dbl ? 'Gran final: puntos dobles' : 'Prueba ' + S.round}</p><h1>¡Que viene el Tió!</h1><p class="tg">Le habéis dado demasiados palos y ahora corre él.</p><div class="its two">${RUN.map(([a, b]) => `<div><span><b>${a}</b>${b}</span></div>`).join('')}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)) { sfx('campana'); runIntro($('.fv canvas'), I.seed, S.players.filter(p => p.on), S.code); }
  tick(I);
}
const PAINT = [['Muévete y apunta', 'Joystick izquierdo para andar y derecho para mirar'], ['Dispara solo', 'En cuanto apuntas a alguien o muy cerca'], ['Cuatro bolas y a la ducha', 'En la cabeza cuentan doble. Vuelves a los 3 segundos'], ['Tres minutos', 'Gana quien manche a más gente']];
function introPaint() {
  const I = S.intro; if (set('intro', `<div class="mapw fv"><canvas></canvas></div><div><p class="rd">${S.dbl ? 'Gran final: puntos dobles' : 'Prueba ' + S.round}</p><h1>Guerra de pintura</h1><p class="tg">Tres plantas, un patio y nadie vigilando el pasillo.</p><div class="its two">${PAINT.map(([a, b]) => `<div><span><b>${a}</b>${b}</span></div>`).join('')}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)) { sfx('campana'); paintIntro($('.fv canvas'), S.players.filter(p => p.on), S.code); }
  tick(I);
}
const tick = I => { clearInterval(intro.t); const u = () => { const b = $('.cd b'); if (!b || S.phase !== 'intro') return clearInterval(intro.t); b.textContent = Math.max(0, Math.ceil((I.until - net.now()) / 1000)); }; intro.t = setInterval(u, 200); u(); };
function intro() {
  if (S.intro.game === 'vuelo') return introFly(); if (S.intro.game === 'geo') return introGeo(); if (S.intro.game === 'precio') return introPrice(); if (S.intro.game === 'pintura') return introPaint(); if (S.intro.game === 'tio') return introRun(); if (S.intro.game === 'trivia') return introTrivia(); if (S.intro.game === 'mates') return introCole('Sin calculadora', 'Noventa segundos de cuentas. Los dedos valen.', MATES, matesIntro); if (S.intro.game === 'lengua') return introCole('Caza la falta', 'Saca el boli rojo: este grupo escribe fatal.', LENGUA, lenguaIntro);
  const I = S.intro, c = CIRCUITS.find(q => q.id === I.circuit); if (set('intro', `<div class="mapw"><canvas width="900" height="900"></canvas></div><div><p class="rd">${S.dbl ? 'Gran final: puntos dobles' : 'Prueba ' + S.round}</p><h1>${c.name}${I.mirror ? ' al revés' : ''}</h1><p class="tg">${c.tag}. ${I.laps} ${I.laps === 1 ? 'vuelta' : 'vueltas'}.</p><div class="its">${Object.entries(ITEMS).map(([k, v]) => `<div><i class="${v.kind}">${itemSVG(k)}</i><span><b>${v.verb}</b>${v.hint}</span></div>`).join('')}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)) { drawMap($('.mapw canvas'), buildTrack(I.circuit, I.mirror), []); sfx('campana'); setTimeout(() => { if (S.phase === 'intro') preload(I, S.code, true); }, 700); }
  tick(I);
}
function results() {
  const R = S.results, c = CIRCUITS.find(q => q.id === R.circuit), where = c ? 'en ' + c.name.replace(/^(Avenida|Puerto|Muelle)/, m => ({ Avenida: 'la Avenida', Puerto: 'el Puerto', Muelle: 'el Muelle' }[m])) : R.game === 'pintura' || ['tio', 'trivia', 'mates', 'lengua'].includes(R.game) ? `con ${R.rows[0]?.txt || ''}` : R.game === 'geo' || R.game === 'precio' ? `con un ${R.rows[0]?.txt || ''}` : `el vuelo con ${R.rows[0]?.txt || ''}`, two = R.rows.length > 10;
  if (set('results', `<section><h1>${esc(P(R.rows[0]?.id).name)} gana ${where}</h1><ol class="${two ? 'two' : ''}" style="--r:${two ? Math.ceil(R.rows.length / 2) : R.rows.length};--rh:${Math.min(3.7, 27 / (two ? Math.ceil(R.rows.length / 2) : R.rows.length) - .5).toFixed(2)}rem">${R.rows.map((r, i) => { const p = P(r.id); return `<li style="--i:${i}"><span class="n">${r.pos}</span>${face(p)}<b>${esc(p.name)}</b><span class="t">${r.n ?? r.txt ?? (r.ms ? fmt(r.ms) : r.pct + ' %')}</span><span class="g">${p.bot ? 'bot' : '+' + r.gain}</span></li>`; }).join('')}</ol></section><aside><h2>Premios especiales</h2>${R.fast ? `<div class="aw" style="--i:0">${face(P(R.fast.id))}<div><b>Vuelta rápida</b><span>${esc(P(R.fast.id).name)}, ${fmt(R.fast.ms)}</span></div></div>` : ''}${R.awards.map((a, i) => `<div class="aw" style="--i:${i + 1}">${face(P(a.id))}<div><b>${esc(a.title)}</b><span>${esc(P(a.id).name)}. ${esc(a.why)}</span></div></div>`).join('')}${!R.fast && !R.awards.length ? '<p>Hoy nadie ha hecho méritos.</p>' : ''}</aside>`)) sfx('fin');
}
const table = () => S.players.filter(p => !p.bot).sort((a, b) => b.pts - a.pts || b.wins - a.wins);
const teamPts = () => S.set.teams ? TEAMS.slice(0, S.set.teams).map((t, i) => { const m = S.players.filter(p => !p.bot && p.team === i && p.played); return { ...t, i, pts: m.length ? Math.round(m.reduce((a, p) => a + p.pts, 0) / m.length) : 0 }; }).sort((a, b) => b.pts - a.pts) : [];
function ranking() {
  const L = table(), top = Math.max(1, L[0]?.pts || 1), rows = L.length > 11 ? Math.ceil(L.length / 2) : L.length, prev = [...L].sort((a, b) => (b.pts - b.last) - (a.pts - a.last)), T = teamPts();
  const isNew = set('ranking', `<header><h1>Clasificación general</h1><p>${S.round} ${S.round === 1 ? 'prueba disputada' : 'pruebas disputadas'}</p></header>${T.length ? `<div class="teams">${T.map(t => `<div style="--t:${t.c}"><b>${t.name}</b><span>${t.pts}</span></div>`).join('')}<p>Media de puntos por equipo</p></div>` : ''}<ol class="${rows < L.length ? 'two' : ''}" style="--r:${rows};--rh:${Math.min(4, (T.length ? 24 : 29) / Math.max(1, rows) - .5).toFixed(2)}rem">${L.map((p, i) => `<li data-id="${p.id}"><span class="n">${i + 1}</span>${face(p)}<div class="bar"><b>${esc(p.name)}</b><i style="width:${Math.max(3, p.pts / top * 100)}%;--c:${colorOf(p)}"></i></div><span class="pt">${p.pts}</span></li>`).join('')}</ol>${L.length ? '' : '<p class="none">Aún no hay puntos: falta la primera prueba.</p>'}`);
  if (isNew && L.some(p => p.last)) { // de la clasificación anterior a la nueva
    const li = Object.fromEntries([...app.querySelectorAll('li')].map(e => [e.dataset.id, e])), box = L.map(p => li[p.id].getBoundingClientRect()); prev.forEach((p, i) => { const j = L.indexOf(p), e = li[p.id], a = box[i], b = box[j]; e.querySelector('.pt').textContent = p.pts - p.last; e.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: `translate(${a.left - b.left}px,${a.top - b.top}px)`, offset: .45 }, { transform: 'none' }], { duration: 2200, easing: 'cubic-bezier(.3,0,.2,1)' }); });
    const t0 = performance.now(), s = () => { const u = Math.min(1, Math.max(0, (performance.now() - t0 - 250) / 900)); if (screen !== 'ranking') return; L.forEach(p => { const q = app.querySelector(`li[data-id="${p.id}"] .pt`); if (q) q.textContent = Math.round(p.pts - p.last * (1 - u)); }); if (u < 1) requestAnimationFrame(s); }; s();
  }
}
function podium() {
  const L = table().slice(0, 3), T = teamPts(); if (!set('podium', `<h1>${L[0] ? 'Y el oro olímpico es para…' : 'Sin medallas todavía'}</h1><div class="pod">${[1, 0, 2].map(i => L[i] ? `<div class="s${i}">${face(L[i])}<b>${esc(L[i].name)}</b><div><span>${i + 1}</span><small>${L[i].pts} puntos</small></div></div>` : '<div></div>').join('')}</div>${T.length ? `<p class="tm" style="--t:${T[0].c}">Equipo campeón: <b>${T[0].name}</b></p>` : ''}<canvas class="conf"></canvas>`)) return;
  sfx('drum'); setTimeout(() => { if (screen !== 'podium' || !L[0]) return; $('.podium h1').textContent = `¡${L[0].name}!`; sfx('fin'); confetti($('.conf')); }, 3300);
}
function confetti(c) { if (!c) return; const r = c.getBoundingClientRect(); c.width = r.width; c.height = r.height; const x = c.getContext('2d'), A = Array.from({ length: 260 }, () => ({ x: Math.random() * c.width, y: -Math.random() * c.height, v: 120 + Math.random() * 220, r: Math.random() * 6, s: 8 + Math.random() * 14, c: ['#e4412f', '#f2b632', '#3fa7d6', '#c4e05a', '#f277a8', '#fff4dc'][Math.random() * 6 | 0] })); let l = performance.now(); const f = t => { if (!c.isConnected) return; const d = Math.min(.05, (t - l) / 1000); l = t; x.clearRect(0, 0, c.width, c.height); for (const p of A) { p.y += p.v * d; p.r += d * 4; if (p.y > c.height + 20) p.y = -20; x.save(); x.translate(p.x + Math.sin(p.r) * 14, p.y); x.rotate(p.r); x.fillStyle = p.c; const h = Math.abs(Math.cos(p.r * 1.4)); x.fillRect(-p.s / 2, -p.s * h / 2, p.s, p.s * h + 1); x.restore(); } requestAnimationFrame(f); }; requestAnimationFrame(f); }
// Campanadas: cuenta hasta el año nuevo y luego las 12 uvas
function midnight() {
  song(null); if (screen !== 'mid') { set('mid', `<div class="logo">${BUNCH}</div><div><h1></h1><p></p></div>`); if (tv) tv.pause = true; }
  cancelAnimationFrame(midT); const n = new Date(), Y = n.getMonth() === 0 && n.getDate() === 1 ? n.getFullYear() : n.getFullYear() + 1, T0 = +new Date(Y, 0, 1); let lg = -2, cf = false;
  const f = () => { if (screen !== 'mid') return; const d = T0 - Date.now(), h = $('.mid h1'), p = $('.mid p'); let a, b;
    if (d > 0) { const s = Math.ceil(d / 1000), D = Math.floor(s / 86400), H = Math.floor(s % 86400 / 3600), M = Math.floor(s % 3600 / 60), z = v => String(v).padStart(2, '0'); a = D ? `${D} ${D === 1 ? 'día' : 'días'}` : s > 60 ? `${H ? H + ':' : ''}${z(M)}:${z(s % 60)}` : String(s); b = D ? `y ${z(H)}:${z(M)}:${z(s % 60)} para ${Y}` : s > 60 ? `para ${Y}` : 'Doce uvas a mano'; }
    else { const g = Math.floor(-d / 3000); if (g < 12) { a = String(g + 1); b = 'campanadas'; if (g !== lg && g >= 0) { lg = g; sfx('campana'); document.querySelectorAll('.mid .g').forEach((e, i) => e.classList.toggle('eat', 11 - i < g + 1)); } } else { a = `¡Feliz ${Y}!`; b = 'La primera prueba del año os espera'; if (!cf) { cf = true; sfx('fin'); const c = el('<canvas class="conf"></canvas>'); app.append(c); confetti(c); } } }
    if (h.textContent !== a) h.textContent = a; if (p.textContent !== b) p.textContent = b; midT = requestAnimationFrame(f); }; f();
}

// ---------- Mandos ----------
const sel = (k, l, o) => `<label>${l}<select data-s="${k}">${o.map(([v, t]) => `<option value="${v}"${String(S.set[k]) === String(v) ? ' selected' : ''}>${t}</option>`).join('')}</select></label>`;
function bar() {
  const ph = S.phase, any = S.players.some(p => p.on), main = { lobby: ['race', S.round ? 'Siguiente prueba' : 'Empezar'], intro: ['skip', 'Salir ya'], results: ['next', 'Ver clasificación'], ranking: ['race', 'Siguiente prueba'], podium: ['reset', 'Nuevas olimpiadas'], race: ['stop', 'Terminar prueba'] }[ph];
  const h = `<button class="btn main" data-c="${main[0]}"${ph === 'lobby' && !any ? ' disabled' : ''}>${main[1]}</button>${ph === 'ranking' ? '<button class="btn gold" data-c="final">Gran final x2</button><button class="btn alt" data-c="podium">Podio</button>' : ''}${ph === 'ranking' || ph === 'podium' ? '<button class="btn alt" data-c="lobby">Sala y QR</button>' : ''}${ph === 'lobby' && S.round ? '<button class="btn alt" data-c="stop">Clasificación</button>' : ''}
    ${ph === 'lobby' || ph === 'ranking' ? sel('game', 'Juego', [['azar', 'Alternar'], ['kart', 'Karts'], ['vuelo', 'Vuelo'], ['tio', '¡Que viene el Tió!'], ['geo', '¿Dónde estamos?'], ['precio', '¿Cuánto cuesta?'], ['trivia', 'Sabelotodo'], ['mates', 'Sin calculadora'], ['lengua', 'Caza la falta'], ['pintura', 'Guerra de pintura']]) + (ph === 'lobby' ? sel('teams', 'Equipos', [[0, 'No'], [2, '2'], [3, '3'], [4, '4']]) : '') + (ph === 'lobby' && S.set.teams ? '<button class="btn alt" data-c="mix">Mezclar</button>' : '') + '<button class="btn alt" data-u="test">Ajustes y pruebas</button>' : ''}
    <span class="sp"></span><button class="btn alt" data-u="mid">${S.mid ? 'Volver al juego' : 'Campanadas'}</button><button class="btn alt" data-u="mute">${isMuted() ? 'Sin sonido' : 'Sonido'}</button><button class="btn alt" data-u="full">Ampliar</button>`;
  const b = $('#bar'); if (b.h !== h) { b.h = h; b.innerHTML = h; } b.classList.toggle('ghost', ph === 'race' || ph === 'intro' || S.mid);
}
$('#bar').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; audioOn(); b.blur(); if (b.dataset.c) { if (b.dataset.c === 'reset' && !confirmBtn(b, '¿Borrar puntos?')) return; if (b.dataset.c === 'stop' && S.phase === 'race' && !confirmBtn(b, '¿Seguro?')) return; cmd(b.dataset.c); } else { if (b.dataset.u === 'mid' && S.phase === 'race' && !S.mid && !confirmBtn(b, '¿Cortar prueba?')) return; util(b.dataset.u); } });
function confirmBtn(b, t) { if (b.dataset.ok) return true; const o = b.textContent; b.dataset.ok = 1; b.textContent = t; setTimeout(() => { delete b.dataset.ok; b.textContent = o; }, 2500); return false; }
$('#bar').addEventListener('change', e => { const s = e.target, v = s.value; cmd('set', { set: { [s.dataset.s]: isNaN(v) ? v : +v } }); s.blur(); });
function util(u) { if (u === 'test') tests(); else if (u === 'mid') cmd('mid', { on: !S.mid }); else if (u === 'mute') { setMute(!isMuted()); bar(); } else if (u === 'full') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(); }
addEventListener('keydown', e => { if (!S || e.repeat || e.metaKey || e.ctrlKey || e.target.tagName === 'SELECT') return; audioOn(); if (e.key === ' ' || e.key === 'Enter') { if (e.target.closest?.('#menu')) return; e.preventDefault(); if (S.mid) return; const c = { lobby: 'race', intro: 'skip', results: 'next', ranking: 'race' }[S.phase]; if (c) cmd(c); } else if (e.key === 'm') util('mute'); else if (e.key === 'f') util('full'); else if (e.key === 'c' && S.phase !== 'race') util('mid'); });
// Herramientas para probar sin invitados
function tests() {
  $('#menu')?.remove(); const m = el(`<div id="menu" class="tests"><b>Karts</b>${sel('laps', 'Vueltas', [1, 2, 3, 4, 5].map(v => [v, v])) + sel('circuit', 'Circuito', [['azar', 'Sorpresa'], ...CIRCUITS.map(c => [c.id, c.name])])}<b>Todos los juegos</b>${sel('bots', 'Bots', [0, 2, 4, 6, 7, 8, 10, 12].map(v => [v, v || 'Ninguno']))}<b>Pruebas</b><button class="btn" data-k="phone">Abrir un móvil en este PC</button><button class="btn alt" data-k="quick">Prueba rápida con 7 bots</button><button class="btn alt" data-k="fps">${S.set.fps ? 'Ocultar' : 'Mostrar'} fluidez en los móviles</button><button class="btn alt" data-k="clean">Volver a la normalidad</button><p>El móvil de prueba se maneja con el ratón, o con las flechas, espacio para el objeto y Mayús para frenar.</p></div>`); document.body.append(m); const r = $('[data-u=test]').getBoundingClientRect(); m.style.left = Math.min(innerWidth - m.offsetWidth - 12, r.left - m.offsetWidth / 2) + 'px'; m.style.top = r.top - m.offsetHeight - 14 + 'px';
  m.onchange = e => { const s = e.target, v = s.value; cmd('set', { set: { [s.dataset.s]: isNaN(v) ? v : +v } }); };
  m.onclick = e => { const k = e.target.dataset.k; if (!k) return; if (k === 'phone') window.open(link() + '&prueba', 'uva' + Date.now(), 'popup,width=412,height=860'); else if (k === 'fps') cmd('set', { set: { fps: !S.set.fps } }); else if (k === 'clean') cmd('set', { set: { fps: false, bots: 0, laps: 3 } }); else { cmd('set', { set: { bots: 7, laps: 1 } }); setTimeout(() => cmd('race'), 150); } m.remove(); };
}
addEventListener('pointerdown', e => { if (!e.target.closest('#menu,[data-u=test],[data-p]')) $('#menu')?.remove(); });
let idle; addEventListener('pointermove', () => { document.body.classList.add('awake'); clearTimeout(idle); idle = setTimeout(() => document.body.classList.remove('awake'), 2600); });
app.addEventListener('click', e => { const b = e.target.closest('[data-p]'); $('#menu')?.remove(); if (!b) return; const p = P(b.dataset.p), r = b.getBoundingClientRect(), m = el(`<div id="menu"><b>${esc(p.name)}</b><button class="btn alt" data-m="cap">${p.cap ? 'Quitar el mando' : 'Dar el mando'}</button><button class="btn" data-m="kick">Sacar de la sala</button></div>`); document.body.append(m); m.style.left = Math.min(innerWidth - m.offsetWidth - 12, Math.max(12, r.left + r.width / 2 - m.offsetWidth / 2)) + 'px'; m.style.top = Math.min(innerHeight - m.offsetHeight - 12, r.top + r.height * .55) + 'px'; m.onclick = ev => { const a = ev.target.dataset.m; if (a) { cmd(a, { id: p.id }); m.remove(); } }; });

// ---------- Retransmisión de la carrera ----------
class TV {
  constructor(r) {
    this.race = r; const T = this.T = buildTrack(r.circuit, r.mirror); this.goal = T.L * r.laps; this.t = 0; this.fins = [...(r.order || [])]; this.times = new Map(); this.g = new Ghosts(); this.traps = new Map();
    this.root = el(`<div id="tv"><div class="lap"></div><canvas class="map" width="420" height="420"></canvas><div class="feed"></div><div class="big"></div><div class="cam"></div>${r.dbl ? '<div class="x2">Puntos dobles</div>' : ''}</div>`); document.body.insertBefore(this.root, $('#bar')); this.q = s => this.root.querySelector(s);
    const pre = takeReady(r, S.code, true); pre.cv.style.cssText = ''; this.root.prepend(pre.cv); this.w = pre.w; this.w.resize(); const pl = r.ids.map(P); this.w.people(pl, null);
    r.ids.forEach((id, i) => { const k = [id, -5 - Math.floor(i / 4) * 4.2 - (i % 4) * .7, [-5.4, -1.8, 1.8, 5.4][i % 4], 0, 0, 0]; this.g.push({ T: net.now(), k: [k] }); });
    for (const tr of r.traps || []) this.w.trap(tr);
    const bots = r.ids.map((id, slot) => ({ id, slot })).filter(b => P(b.id).bot); if (bots.length) this.bd = new BotDriver({ T, goal: this.goal }, bots, { now: () => net.now(), startAt: r.startAt, send: (id, m) => net.send({ t: 'bot', id, m }) });
    this.shot = { k: 'pre', until: 0 }; this.jumps = T.gaps.map(g => { const c = T.cannon && g.a > T.cannon.a && g.a < T.cannon.b; return { a: g.a - (c ? 46 : 30), m: (g.a + g.b) / 2, b: g.b, c }; }); this.count = 9; this.last = performance.now(); this.onR = () => this.w.resize(); addEventListener('resize', this.onR); this.w.r.setAnimationLoop(() => this.frame());
    // Los bots siguen corriendo aunque la pestaña quede tapada
    this.lb = Date.now(); this.iv = setInterval(() => this.bots(), 50);
  }
  destroy() { clearInterval(this.iv); removeEventListener('resize', this.onR); this.dead = true; this.w.dispose(); this.root.remove(); }
  bots() { if (!this.bd) return; const n = Date.now(); let dt = Math.min(1, (n - this.lb) / 1000); this.lb = n; const o = this.order(), rk = new Map(o.map((e, i) => [e[0], i + 1])), ld = Math.max(...o.map(e => e[1])); while (dt > 0) { const h = Math.min(dt, 1 / 40); this.bd.step(h, rk, ld); dt -= h; } if (n - (this.bs || 0) > 95) { this.bs = n; net.send({ t: 'bots', k: this.bd.pack() }); } }
  order() { const fi = id => { const i = this.fins.indexOf(id); return i < 0 ? 999 : i; }; return [...this.w.karts.keys()].map(id => [id, this.g.get(id)?.s || 0]).sort((a, b) => fi(a[0]) - fi(b[0]) || b[1] - a[1]); }
  msg(m) { if (m.t === 's') this.g.push(m); else if (m.t === 'fx') { this.bd?.fx(m); this.fx(m); } }
  fx(m) {
    const w = this.w, nm = id => `<b style="color:${colorOf(P(id))}">${esc(P(id).name)}</b>`, k = w.karts.get(m.by);
    if (m.f === 'trap') w.trap(m); else if (m.f === 'trapgone') w.untrap(m.id);
    else if (m.f === 'uva') { w.shot(m); sfx('uva'); if (m.to) this.cut(m.to, 'front', 3.4, m.hit - net.now() + 1300); }
    else if (m.f === 'hit') { const o = w.karts.get(m.to); if (o) w.puff(o.x, o.y + 1.5, o.z, m.w === 'uva' ? '#c4e05a' : '#a9693d', 26, 12, 11, .9); sfx('hurt'); if (m.by !== m.to) this.feed(`${nm(m.by)} ${itemSVG(m.w)} ${nm(m.to)}`); else this.feed(`${nm(m.to)} pisa su propio turrón`); }
    else if (m.f === 'block') sfx('block'); else if (m.f === 'cava' || m.f === 'cohete') sfx(m.f === 'cohete' ? 'cohete' : 'cava');
    else if (m.f === 'confeti' || m.f === 'campana') { sfx(m.f); if (k) w.puff(k.x, k.y + 3, k.z, '#f2b632', 40, 20, 16, 1.2); this.feed(`${nm(m.by)} ${itemSVG(m.f)} ${m.to.length > 1 ? `a ${m.to.length} rivales` : m.to[0] ? nm(m.to[0]) : ''}`); }
    else if (m.f === 'fin') { if (!this.fins.includes(m.id)) this.fins.push(m.id); this.times.set(m.id, m.ms); if (m.pos === 1) { sfx('fin'); this.big(`¡Gana ${esc(P(m.id).name)}!`, 'win'); setTimeout(() => this.big(''), 3200); w.party = true; this.cut(m.id, 'front', 9, 4500, true); } this.feed(`${nm(m.id)} cruza la meta`); }
    else if (m.f === 'closing') this.closing = m.until;
  }
  feed(h) { const f = this.q('.feed'), n = el(`<div>${h}</div>`); f.prepend(n); while (f.children.length > 4) f.lastChild.remove(); setTimeout(() => n.remove(), 5000); }
  big(h, c = '') { this.q('.big').innerHTML = `<div class="${c}">${h}</div>`; }
  cut(id, k, min, ms, force) { if (!force && (this.t - (this.cutT || 0) < 2.6 || Math.random() < .35)) return; this.cutT = this.t; this.shot = { id, k, side: Math.random() > .5 ? 1 : -1, until: this.t + Math.max(min || 3, (ms || 4000) / 1000) }; this.snap = true; }
  direct(o) {
    // Si alguien llega a un salto, cámara lateral fija
    if (this.shot.k !== 'jump' && this.t - (this.jt || -9) > 11) for (const j of this.jumps) { const e = o.find(([id, s]) => !this.fins.includes(id) && mod(s - j.a, this.T.L) < 9); if (e) { this.jt = this.cutT = this.t; this.shot = { id: e[0], k: 'jump', side: Math.random() > .5 ? 1 : -1, s: j.m, c: j.c, until: this.t + (j.c ? 4.2 : 3) }; this.snap = true; return; } }
    if (this.t < this.shot.until && (this.shot.k !== 'side' || Math.abs(this.g.get(this.shot.id)?.s - this.shot.s) < 48)) return; let run = o.filter(e => !this.fins.includes(e[0])); if (!run.length) run = o;
    // Busca la pelea más apretada, con preferencia por la cabeza
    let b = run[0], bs = -1; run.slice(0, 8).forEach((e, i) => { const nx = run[i + 1], gap = nx ? e[1] - nx[1] : 60; const s = (nx ? 22 / (4 + gap) : .5) + (i === 0 ? 1.6 : 1 / (i + 1)) + Math.random() * 1.5; if (s > bs) { bs = s; b = e; } });
    const ks = ['chase', 'front', 'heli', 'side', 'chase', 'front']; let k; do k = ks[Math.random() * ks.length | 0]; while (k === this.shot.k); this.cutT = this.t; this.shot = { id: b[0], k, side: Math.random() > .5 ? 1 : -1, s: b[1] + 34, until: this.t + 5 + Math.random() * 2.5 }; this.snap = true;
  }
  frame() {
    if (this.dead || S.mid) return; const p = performance.now(), dt = Math.min(.1, (p - this.last) / 1000); this.last = p; this.t += dt; const now = net.now(), R = this.race, w = this.w, T = this.T, t = this.t; w.resize(); this.g.step(dt, now);
    const left = Math.ceil((R.startAt - now) / 1000); if (left !== this.count) { if (left <= 3 && left > 0) { this.big(left); sfx('beep'); } if (left <= 0 && this.count > 0 && this.count < 9) { this.big('¡YA!', 'go'); sfx('go'); setTimeout(() => this.big(''), 900); } this.count = Math.max(0, left); }
    const o = this.order(); for (const [id] of w.karts) { const st = this.g.get(id); if (st) w.setKart(id, { ...st, hot: 1 }, dt, t, w.karts.get(id).near); } w.tick(dt, t, now, id => this.g.get(id)); this.board(o, now);
    // Cámaras
    const A = {}, B = {}; let pos, look, fov = 52, ease = 5;
    if (now < R.startAt + 900) { const u = Math.max(0, 1 - (R.startAt - now) / 5500), n = R.ids.length, tail = 8 + Math.ceil(n / 4) * 4.2; if (u < .55) { const v = u / .55; at(T, 17 - v * 6, 7 - v * 13, A); at(T, -6 - v * tail * .4, 0, B); pos = [A.x, A.y + 2.4 + v * 2, A.z]; look = [B.x, B.y + 1.6, B.z]; if (this.pk !== 1) { this.pk = 1; this.snap = true; } } else { at(T, -tail - 7, 0, A); at(T, 14, 0, B); pos = [A.x, A.y + 6.5, A.z]; look = [B.x, B.y + 1, B.z]; if (this.pk !== 2) { this.pk = 2; this.snap = true; } } }
    else {
      this.direct(o); const s = this.shot, g = this.g.get(s.id) || this.g.get(o[0][0]); at(T, g.s, g.d, B); B.y += g.y || 0; look = [B.x, B.y + 1.7, B.z];
      if (s.k === 'jump') { at(T, s.s, s.side * (s.c ? 46 : 27), A); pos = [A.x, A.y + (s.c ? 13 : 5.5), A.z]; fov = s.c ? 50 : 46; ease = 9; if (!s.c) { const F2 = at(T, s.s, 0, {}); look = [F2.x + (B.x - F2.x) * .45, F2.y + 2.4, F2.z + (B.z - F2.z) * .45]; } } else if (s.k === 'chase') { at(T, g.s - 12, g.d * .7, A); const F2 = at(T, g.s + 7, g.d * .6, {}); pos = [A.x, Math.max(A.y, B.y - 1) + 5.4, A.z]; look = [F2.x, F2.y + 1.2 + (g.y || 0) * .8, F2.z]; ease = 7; } else if (s.k === 'front') { at(T, g.s + 11.5, g.d * .5 + s.side * 4.2, A); pos = [A.x, A.y + 3.1 + (g.y || 0) * .8, A.z]; const F2 = at(T, g.s - 5, g.d * .7, {}); look = [(B.x + F2.x) / 2, B.y + 1.8, (B.z + F2.z) / 2]; ease = 8; }
      else if (s.k === 'heli') { at(T, g.s - 16, s.side * 17, A); pos = [A.x, A.y + 27, A.z]; const F2 = at(T, g.s + 4, 0, {}); look = [F2.x, F2.y, F2.z]; fov = 46; ease = 3; } else { at(T, s.s, s.side * (EDGE + .6), A); pos = [A.x, A.y + 3.4, A.z]; fov = Math.max(26, 58 - Math.hypot(A.x - B.x, A.z - B.z) * .7); ease = 12; }
    }
    const c = this.c ||= { p: [...pos], l: [...look], f: fov }; const e = this.snap ? 1 : Math.min(1, dt * ease); this.snap = false; for (let i = 0; i < 3; i++) { c.p[i] += (pos[i] - c.p[i]) * e; c.l[i] += (look[i] - c.l[i]) * Math.min(1, e * 1.5); } c.f += (fov - c.f) * Math.min(1, e); const f2 = c.f; w.camAt(...c.p, ...c.l, f2); w.light(...c.l); 
    const foc = now > R.startAt + 900 ? this.shot.id : null; for (const [id, k] of w.karts) { const d = Math.hypot(k.x - c.p[0], k.y - c.p[1], k.z - c.p[2]), z = Math.max(.75, Math.min(5, d * f2 / 1050)) * (id === foc ? 1.2 : 1); k.lab.scale.set(5.2 * z, 1.14 * z, 1); k.ly = 4.25 + z * .75; k.lab.position.y = k.y + k.ly; k.lab.material.opacity = d > 60 && id !== foc ? 0 : 1; k.near = d < 7 && id !== foc; k.lab.visible = !k.near; }
    w.pace(dt); w.render();
  }
  board(o, now) {
    if (now - (this.bt || 0) < 160) return; this.bt = now; const lead = o[0]?.[1] || 0; 
    const L = Math.min(this.race.laps, Math.max(1, Math.floor(lead / this.T.L) + 1)); this.q('.lap').textContent = this.closing ? `La meta cierra en ${Math.max(0, Math.ceil((this.closing - now) / 1000))}` : L === this.race.laps ? 'Última vuelta' : `Vuelta ${L} de ${this.race.laps}`; this.q('.lap').classList.toggle('hot', !!this.closing || L === this.race.laps); if (L === this.race.laps) song('race', true);
    drawMap(this.q('.map'), this.T, [...o].reverse().map(([id, s]) => [id, s, 0, colorOf(P(id))]), o[0]?.[0]); const f = this.g.get(this.shot.id); this.q('.cam').innerHTML = f && now > this.race.startAt + 900 && this.camId !== this.shot.id ? (this.camId = this.shot.id, `${face(P(this.shot.id))}<b>${esc(P(this.shot.id).name)}</b>`) : this.q('.cam').innerHTML;
  }
}

// Burbujas de cava de fondo
(() => { const c = $('.bub'), x = c.getContext('2d'); let B = [], l = 0; const rs = () => { c.width = innerWidth / 2; c.height = innerHeight / 2; B = Array.from({ length: 70 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: 1.5 + Math.random() ** 3 * 15, p: Math.random() * 6 })); }; rs(); addEventListener('resize', rs);
  const f = t => { requestAnimationFrame(f); if (tv || t - l < 32) return; const d = Math.min(.06, (t - l) / 1000); l = t; x.clearRect(0, 0, c.width, c.height); for (const b of B) { b.y -= (9 + b.r * 2.4) * d; if (b.y < -20) { b.y = c.height + 20; b.x = Math.random() * c.width; } const X = b.x + Math.sin(t / 900 + b.p) * 5; x.beginPath(); x.arc(X, b.y, b.r, 0, 7); x.fillStyle = 'rgba(196,224,90,.09)'; x.fill(); x.beginPath(); x.arc(X - b.r * .35, b.y - b.r * .35, b.r * .2, 0, 7); x.fillStyle = 'rgba(255,244,220,.28)'; x.fill(); } }; requestAnimationFrame(f); })();
cover(); window.UVA = { get tv() { return tv; }, get S() { return S; }, get net() { return net; }, cmd }; void RaceCore; void mod;
