// La tele: pone la música, enseña el QR y descubre el año
import { LISTA } from './canciones.js'; import { suena } from './musica.js'; import qrcode from './qr.js';
import { Red, lee, guarda, esc, ESTRELLA, cara, mueve, clase, despierta, corte } from './comun.js';
const TX = {
  es: { lema: 'Suena una canción. Escribe en el móvil quién canta, cómo se llama y de qué año es. Cuanto antes lo envíes, más puntos.', escanea: 'Escanea y juega', oentra: 'O entra en', sala: 'Sala', nadie: 'Aquí irán apareciendo los jugadores', dentro: 'dentro', meta: 'canciones por partida', ep: 'De qué años', e0: 'De siempre', e1: 'Desde los 80', e2: 'Desde el 2000', art: 'Artista', tit: 'Canción', ano: 'Año', rap: 'Por rapidez, hasta', ya: 'Empezar', fuera: 'Sacar a', abre: 'Abriendo sala…', carga: 'Buscando temazo…', ronda: 'Canción', de: 'de', oye: '¿Quién canta, cómo se llama y de qué año es?', salta: 'Saltar canción', ver: 'Descubrir ya', dobles: 'Puntos dobles', pleno: 'Pleno', nadiep: 'Nadie ha hecho pleno', casi: 'Año exacto', sig: 'Siguiente', tabla: 'Así va la cosa', pausa: 'Parar aquí', gana: 'gana', otra: 'Otra partida', volver: 'Volver a la sala', acaba: 'Terminar partida', sonido: 'Toca para activar el sonido', sinred: 'No encuentro canciones. Mira la conexión del ordenador.', reint: 'Reintentar', corte: 'Sin conexión. Reconectando…', idioma: 'English', segu: '¿Terminar la partida y volver a la sala?', si: 'Sí, terminar', no: 'Seguir jugando' },
  en: { lema: 'A song plays. On your phone, write who sings it, its title and its year. The sooner you send it, the more points.', escanea: 'Scan and play', oentra: 'Or go to', sala: 'Room', nadie: 'Players will show up here', dentro: 'in', meta: 'songs per game', ep: 'From which years', e0: 'All years', e1: 'From the 80s', e2: 'From 2000', art: 'Artist', tit: 'Song', ano: 'Year', rap: 'For speed, up to', ya: 'Start', fuera: 'Remove', abre: 'Opening room…', carga: 'Finding a hit…', ronda: 'Song', de: 'of', oye: 'Who sings it, what is it called and what year is it from?', salta: 'Skip song', ver: 'Reveal now', dobles: 'Double points', pleno: 'Full house', nadiep: 'Nobody got all three', casi: 'Exact year', sig: 'Next', tabla: 'The scores so far', pausa: 'Hold here', gana: 'wins', otra: 'Play again', volver: 'Back to the room', acaba: 'End game', sonido: 'Tap to turn on the sound', sinred: 'No songs found. Check this computer\'s connection.', reint: 'Try again', corte: 'No connection. Reconnecting…', idioma: 'Español', segu: 'End the game and go back to the room?', si: 'Yes, end it', no: 'Keep playing' },
};
const app = document.getElementById('app'); let len = lee('len', 'es'), t = TX[len], E = null, red = null, pista = null, ronda = -1, fallos = 0, sinred = false, mudo = false, seguro = false, prueba = null, pintada = '';
const audio = new Audio(); audio.preload = 'auto'; audio.loop = true;
const MUDO = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
async function abre(otra) {
  const v = !otra && lee('sala'); if (v && Date.now() - v.ts < 6e7) return conecta(v);
  try { const r = await fetch('/api/hits/rooms', { method: 'POST', body: JSON.stringify({ oidas: lee('oidas', []) }) }); const s = { ...await r.json(), ts: Date.now() }; if (!s.code) throw 0; guarda('sala', s); conecta(s, true); } catch { corte(true, t.corte); setTimeout(() => abre(otra), 2500); }
}
function conecta(s, nueva) {
  let vista = nueva; if (red) { red.muerta = true; red.ws?.close(); }
  red = new Red(s.code, '?host=' + s.token, (m) => {
    if (m.t === 'cae') { corte(true, t.corte); if (!vista && m.n > 2) { red.muerta = true; guarda('sala', null); abre(true); } return; }
    if (m.t === 'abierta') return corte(false, '');
    if (m.t !== 'e') return; if (!m.host) { red.muerta = true; guarda('sala', null); return abre(true); }
    vista = true; const antes = E; E = m; if (m.ronda !== ronda || m.fase === 'sala') { seguro = false; }
    if (m.fase === 'carga' && m.ronda !== ronda) pon(m.n, m.ronda); else if (['oye', 'vista', 'tabla'].includes(m.fase) && m.ronda !== ronda) pon(m.n, m.ronda);
    if (m.fase === 'vista' && antes?.fase === 'oye') { const o = lee('oidas', []); o.push(m.n); guarda('oidas', o.slice(-300)); }
    if (m.fase === 'sala' || m.fase === 'fin') { ronda = -1; if (m.fase === 'sala') calla(); }
    pinta();
  });
}
const calla = () => { audio.pause(); pista = null; };
async function pon(n, r, sin = []) {
  ronda = r; calla(); sinred = false; const t0 = Date.now(), x = await suena(LISTA[n], sin); if (r !== ronda) return;
  if (x && E.doble && E.fase === 'carga') { await new Promise((ok) => setTimeout(ok, Math.max(0, 4200 - (Date.now() - t0)))); if (r !== ronda) return; } // Deja ver el cartel de puntos dobles
  if (!x) { if (++fallos > 4) { sinred = true; return pinta(); } return red.manda({ t: 'salta', r }); }
  pista = x; audio.src = x.url; audio.volume = 1; pinta(); // pinta() ya enseña la carátula al descubrir
  try { await audio.play(); mudo = false; fallos = 0; if (r === ronda) red.manda({ t: 'suena', r }); }
  catch (e) { if (r !== ronda) return; if (e.name === 'NotAllowedError') { mudo = true; pinta(); } else if (sin.length < 2) pon(n, r, [...sin, x.de]); else if (++fallos < 5) red.manda({ t: 'salta', r }); else { sinred = true; pinta(); } }
}
const dir = (c) => `${location.origin}/hits/j?${c}`;
function qr(s) { const q = qrcode(0, 'M'); q.addData(s); q.make(); const n = q.getModuleCount(); let d = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`; return `<svg viewBox="-3 -3 ${n + 6} ${n + 6}" shape-rendering="crispEdges" role="img" aria-label="QR"><path d="${d}" fill="#0e2a22"/></svg>`; }
const seg = (k, o) => `<div class="seg">${o.map(([v, n]) => `<button data-s="${k}" data-v="${v}" aria-pressed="${E.set[k] === v}">${n}</button>`).join('')}</div>`;
const V = {
  sala() {
    const L = E.P.filter((p) => p.on); app.className = 'sala';
    return `<div class="qr">${qr(dir(E.code))}<h2>${t.escanea}</h2><p>${t.oentra}<br><b>${esc(location.host)}/hits/j</b><br>${t.sala} <strong>${E.code}</strong></p></div>
<div class="der"><div class="cab"><h1>Uvahits</h1><button class="enl" data-a="len">${t.idioma}</button></div><p class="lema">${t.lema}</p><ul class="vale"><li>${t.art} <b>500</b></li><li>${t.tit} <b>300</b></li><li>${t.ano} <b>200</b></li><li>${t.rap} <b>+50%</b></li></ul>
<div class="gente">${E.P.length ? `<ul class="chapas">${E.P.map((p) => `<li class="${p.on ? 'si' : 'no'}"><button data-f="${p.id}" aria-label="${t.fuera} ${esc(p.name)}">${cara(E.code, p)}${esc(p.name)}</button></li>`).join('')}</ul>` : `<p>${t.nadie}</p>`}</div>
<div class="ops"><p class="cuantas"><b>30</b> ${t.meta}</p><div class="op"><b>${t.ep}</b>${seg('ep', [[0, t.e0], [1, t.e1], [2, t.e2]])}</div></div>
<button class="btn ya" data-a="ya" ${L.length ? '' : 'disabled'}>${t.ya}${L.length ? ` (${L.length} ${t.dentro})` : ''}</button></div>`;
  },
  carga() { app.className = 'juego ' + clase(E.doble); const g = sinred ? `<b>${t.sinred}</b><button class="btn" data-a="reint">${t.reint}</button>` : mudo ? `<button class="btn oro" data-a="sonido">${t.sonido}</button>` : ''; return E.doble && !g ? `<section class="cartel"><h1>${E.doble}</h1><p>${t.dobles}</p></section>` : `${arriba()}<section class="son"><div class="disco"><span class="v"></span></div><div class="dice">${g || `<b>${t.carga}</b>`}</div></section>`; },
  oye() { app.className = 'juego ' + clase(E.doble); return `${arriba()}<section class="son"><div class="disco gira"><span class="v"></span><em id="seg"></em></div><div class="dice">${mudo ? `<button class="btn oro" data-a="sonido">${t.sonido}</button>` : `<b>${t.oye}</b>`}</div></section>
<ul class="chapas">${[...E.P].filter((p) => p.on).sort((a, b) => a.name.localeCompare(b.name)).map((p) => `<li class="${p.listo ? 'si' : ''}">${cara(E.code, p)}${esc(p.name)}</li>`).join('')}</ul><footer class="acc"><button class="btn alt" data-a="salta">${t.salta}</button><button class="btn alt" data-a="ver">${t.ver}</button></footer>`; },
  vista() { app.className = 'juego ' + clase(E.doble); const c = LISTA[E.n], J = E.P.filter((p) => p.d), n = (f) => J.filter(f).length, pl = J.filter((p) => p.d.pleno), dato = (q, v) => `<li><b>${v}</b> ${t.de} ${J.length}<span>${q}</span></li>`;
    return `${arriba()}<section class="res">${pista?.foto ? `<img src="${esc(pista.foto)}" alt="">` : ''}<div><p><b>${esc(c.a)}</b>${esc(c.t)}</p><h2>${c.y}</h2></div></section>
<ul class="datos">${dato(t.art, n((p) => p.d.a))}${dato(t.tit, n((p) => p.d.t))}${dato(t.casi, n((p) => p.d.dijo === c.y))}</ul>
<div class="plenos">${pl.length ? `${ESTRELLA}<p class="vere">${t.pleno}</p><ul class="chapas">${pl.map((p) => `<li class="si">${cara(E.code, p)}${esc(p.name)}</li>`).join('')}</ul>` : `<p class="vere">${t.nadiep}</p>`}</div><footer class="acc"><button class="btn oro" data-a="sigue">${t.sig}</button></footer>`; },
  tabla() { app.className = 'juego'; return `${arriba()}<h1 class="tt">${t.tabla}</h1>${podio()}<footer class="acc">${E.pausa ? '' : `<button class="btn alt" data-a="pausa">${t.pausa}</button>`}<button class="btn oro" data-a="sigue">${t.sig}</button></footer>`; },
  fin() { app.className = 'juego fin'; return `<h1 class="tt">${esc(E.P[0]?.name || '')} ${t.gana}</h1>${podio()}<footer class="acc"><button class="btn alt" data-a="vuelta">${t.volver}</button><button class="btn oro" data-a="ya">${t.otra}</button></footer>`; },
};
const podio = () => { const P = E.P, a = [P[1], P[0], P[2]], r = P.slice(3, 23);
  return `<div class="clasi"><ol class="podio">${a.map((p, i) => p ? `<li class="p${[2, 1, 3][i]}">${cara(E.code, p)}<b>${esc(p.name)}</b><span>${p.pts}</span>${p.d?.s ? `<small>+${p.d.s}</small>` : '<small></small>'}<div>${[2, 1, 3][i]}</div></li>` : '').join('')}</ol>${r.length ? `<ol class="resto ${r.length > 8 ? 'dos' : ''}" style="--f:${Math.ceil(r.length / 2)}">${r.map((p) => `<li><em>${p.pos}</em>${mueve(p.sube)}${cara(E.code, p)}<b>${esc(p.name)}</b><small>${p.d?.s ? '+' + p.d.s : ''}</small><span>${p.pts}</span></li>`).join('')}</ol>` : ''}</div>`; };
const arriba = () => `<header class="top"><p>${t.ronda} ${Math.floor(E.ronda)} ${t.de} ${E.set.n}</p>${E.doble && E.fase !== 'tabla' ? `<strong class="dob">${E.doble} ×2</strong>` : ''}<div class="barra"><i id="barra"></i></div>${seguro ? `<span class="segu">${t.segu} <button class="btn" data-a="vuelta">${t.si}</button> <button class="btn alt" data-a="nosegu">${t.no}</button></span>` : `<button class="enl" data-a="segu">${t.acaba}</button>`}</header>`;
function pinta() { document.documentElement.lang = len; if (!E) { app.className = 'sala'; app.innerHTML = `<p class="lema">${t.abre}</p>`; return; } const h = V[E.fase](); const sin = h.replace(/\be\d+\b/g, ''); if (sin !== prueba) { prueba = sin;
    const ya = E.fase === 'oye' && !seguro && !mudo && pintada === E.ronda + len && app.querySelector('.disco.gira') && app.querySelector('.chapas'); // Mientras suena solo cambia quién ha enviado, sin parar el disco
    if (ya) { const d = document.createElement('div'); d.innerHTML = h; ya.replaceWith(d.querySelector('.chapas')); } else app.innerHTML = h; pintada = E.fase === 'oye' && !seguro && !mudo ? E.ronda + len : ''; } reloj(); }
function reloj() { if (!E) return; const q = Math.max(0, E.fin - red.ahora()), tot = E.tot, b = document.getElementById('barra'), s = document.getElementById('seg'); if (b) b.style.transform = `scaleX(${E.pausa || !E.fin ? 0 : Math.min(1, q / tot)})`; if (s) s.textContent = Math.ceil(q / 1000); }
setInterval(reloj, 200);
const A = {
  len() { len = len === 'es' ? 'en' : 'es'; t = TX[len]; guarda('len', len); pinta(); },
  ya() { despierta(); if (!pista) { audio.src = MUDO; audio.play().catch(() => {}); } fallos = 0; red.manda({ t: 'empieza' }); },
  sonido() { audio.play().then(() => { mudo = false; red.manda({ t: 'suena', r: ronda }); pinta(); }).catch(() => {}); },
  reint() { fallos = 0; pon(E.n, E.ronda); pinta(); }, segu() { seguro = true; pinta(); }, nosegu() { seguro = false; pinta(); },
  vuelta() { red.manda({ t: 'vuelta' }); },
};
for (const k of ['salta', 'ver', 'pausa', 'sigue']) A[k] = () => red.manda({ t: k, r: E.ronda });
app.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset; if (d.a) return A[d.a](); if (d.s) return red.manda({ t: 'set', [d.s]: +d.v }); if (d.f) red.manda({ t: 'fuera', id: d.f }); });
pinta(); abre();
