import { LISTA } from './canciones.js'; import { suena } from './musica.js';
const COL = ['#ff8f7d', '#7cc8f5', '#f2c14e', '#d3a4f4', '#7fe0b0', '#ffb15c', '#f59ac5', '#c4e05a'];
const DEC = { 195: '#e9d8b4', 196: '#f4b183', 197: '#f2c14e', 198: '#f59ac5', 199: '#8fd3c8', 200: '#9fc5f8', 201: '#c9b3f5', 202: '#c4e05a' };
const TX = {
  es: { eq: 'Equipo', lema: 'Suena una canción. Colocadla en vuestra línea del tiempo, entre las que ya tenéis. Gana el primer equipo que junta todas las cartas.', quien: '¿Quién juega?', otro: 'Añadir equipo', quita: 'Quitar', meta: 'Cartas para ganar', ep: 'Canciones', ep0: 'Todas', ep1: 'Desde los 80', ep2: 'Desde el 2000', ya: 'Empezar', seguir: 'Seguir la partida a medias', turno: 'Turno de', de: 'de', cartas: 'cartas', fichas: 'Fichas', busca: 'Buscando canción…', dale: 'Dale al disco', oye: '¿De qué año es?', pon: 'Tocad el hueco donde va.', sabe: '¿Sabéis título y artista? Decidlo antes de descubrir y ganáis una ficha.', aqui: 'Aquí', nos: '¡Aquí!', descubre: 'Descubrir', roba: 'Robar la carta', robaq: '¿Quién la quiere robar?', robae: 'Cuesta una ficha. Si este equipo falla y vosotros acertáis, la carta es vuestra.', robat: 'elegid otro hueco', no: 'Cancelar', pasa: 'Otra canción', compra: 'Comprar carta', f1: '1 ficha', f3: '3 fichas', bien: '¡Bien colocada!', mal: 'No va ahí.', robada: 'se lleva la carta', gana1: 'Sabían título y artista: +1 ficha', dada: 'Ficha sumada', sig: 'Siguiente turno', fin: 'Ver quién gana', gano: 'gana', otra: 'Otra partida', deja: 'Terminar partida', segu: '¿Terminar la partida?', sinred: 'No encuentro canciones. Mirad la conexión.', reint: 'Reintentar', pausa: 'Pausar', play: 'Poner la canción', comprada: 'Carta comprada', idioma: 'English' },
  en: { eq: 'Team', lema: 'A song plays. Place it on your timeline, between the ones you already have. First team to collect all the cards wins.', quien: 'Who is playing?', otro: 'Add team', quita: 'Remove', meta: 'Cards to win', ep: 'Songs', ep0: 'All', ep1: 'From the 80s', ep2: 'From 2000', ya: 'Start', seguir: 'Resume unfinished game', turno: 'Turn:', de: 'of', cartas: 'cards', fichas: 'Tokens', busca: 'Finding a song…', dale: 'Tap the record', oye: 'What year is it from?', pon: 'Tap the gap where it goes.', sabe: 'Know the title and artist? Say them before revealing to win a token.', aqui: 'Here', nos: 'Here!', descubre: 'Reveal', roba: 'Steal the card', robaq: 'Who wants to steal it?', robae: 'It costs one token. If this team is wrong and you are right, the card is yours.', robat: 'choose another gap', no: 'Cancel', pasa: 'Another song', compra: 'Buy a card', f1: '1 token', f3: '3 tokens', bien: 'Right place!', mal: 'Not there.', robada: 'takes the card', gana1: 'They knew title and artist: +1 token', dada: 'Token added', sig: 'Next turn', fin: 'See who wins', gano: 'wins', otra: 'Play again', deja: 'End game', segu: 'End the game?', sinred: 'No songs found. Check the connection.', reint: 'Try again', pausa: 'Pause', play: 'Play the song', comprada: 'Card bought', idioma: 'Español' },
};
const lee = (k, d) => { try { return JSON.parse(localStorage.getItem('uva:hits:' + k)) ?? d; } catch { return d; } };
const guarda = (k, v) => { try { localStorage.setItem('uva:hits:' + k, JSON.stringify(v)); } catch {} };
const app = document.getElementById('app'), $ = (s) => app.querySelector(s), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const M = new Map(LISTA.map((c) => [c.k, c])); let len = lee('len', 'es'), t = TX[len];
let cfg = lee('cfg', null) || { eqs: ['', ''], meta: 7, ep: 0 }; let S = null, capa = '', audio = new Audio(), pista = null, pide = 0, falla = false;
audio.preload = 'auto';
const baraja = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cabe = (l, g, y) => (!g || M.get(l[g - 1]).y <= y) && (g === l.length || y <= M.get(l[g]).y);
const mete = (l, k) => { const y = M.get(k).y; let g = l.findIndex((x) => M.get(x).y > y); if (g < 0) g = l.length; l.splice(g, 0, k); return g; };
const salva = () => guarda('partida', S);
// Las que ya han sonado en otras partidas van al fondo del mazo
function mazo(ep) { const oidas = new Set(lee('oidas', [])), l = baraja(LISTA.filter((c) => c.y >= [0, 1980, 2000][ep]).map((c) => c.k)); return [...l.filter((k) => !oidas.has(k)), ...l.filter((k) => oidas.has(k))]; }
const saca = () => { if (!S.mazo.length) { const m = new Set(S.eqs.flatMap((e) => e.l)); S.mazo = mazo(S.ep).filter((k) => !m.has(k) && k !== S.k); } return S.mazo.shift(); };
function empieza() {
  S = { ep: cfg.ep, meta: cfg.meta, i: 0, fase: 'oye', g: null, robo: null, k: null, mazo: mazo(cfg.ep), eqs: cfg.eqs.map((n, i) => ({ n: n.trim() || `${t.eq} ${i + 1}`, c: COL[i], f: 2, l: [] })) };
  for (const e of S.eqs) e.l.push(saca()); turno(0);
}
let prox = null;
const pilla = async (k) => ({ k, r: await suena(M.get(k)) });
async function turno(i) {
  Object.assign(S, { i, fase: 'oye', g: null, robo: null, ficha: false, k: null }); capa = ''; nueva();
}
async function nueva(k) {
  const yo = ++pide; audio.pause(); pista = null; falla = false; S.k = k || null; pinta();
  for (let n = 0; n < 5; n++) {
    const q = S.k || saca(); S.k = q; salva();
    const r = (prox?.k === q && await prox.p) || await pilla(q); if (yo !== pide) return;
    if (r.r && Date.now() - r.r.ts < 6e5) { carga(r.r); break; }
    const r2 = r.r && await pilla(q); if (yo !== pide) return; if (r2?.r) { carga(r2.r); break; }
    S.k = null;
  }
  if (!pista) { falla = true; return pinta(); }
  const o = new Set(lee('oidas', [])); o.add(S.k); guarda('oidas', [...o].slice(-280)); pinta();
  // La siguiente se busca por adelantado para que no haya esperas
  if (!S.mazo.length) S.mazo.push(saca()); const s = S.mazo[0]; prox = { k: s, p: pilla(s) }; salva();
}
function carga(r) { pista = r; audio.src = r.url; audio.load(); if (r.foto) new Image().src = r.foto; }
let repuesto = 0;
audio.onerror = async () => { // Enlace caducado o caído: se pide otra vez y, si no, a otro sitio
  if (!pista || !S?.k) return; const yo = pide, k = S.k, mala = pista.de; pista = null; pinta();
  const r = await suena(M.get(k), repuesto++ % 2 ? ['id', 'deezer'] : [mala]); if (yo !== pide) return;
  if (r) { carga(r); pinta(); } else if (S.fase !== 'vista') { S.fase = 'oye'; S.g = S.robo = null; capa = ''; nueva(); } };
let gira = 0; const anda = () => { const d = $('.disco'); if (!d) return; d.classList.toggle('gira', !audio.paused); d.style.setProperty('--p', audio.duration ? audio.currentTime / audio.duration * 100 : 0); const s = d.querySelector('svg'); if (s) s.innerHTML = audio.paused ? '<path d="M6 3l15 9-15 9z"/>' : '<path d="M5 3h5v18H5zM14 3h5v18h-5z"/>'; d.setAttribute('aria-label', audio.paused ? t.play : t.pausa); };
for (const e of ['play', 'pause', 'ended', 'timeupdate', 'loadedmetadata']) audio.addEventListener(e, anda);
audio.addEventListener('play', () => { if (S) S.oida = S.k; const p = $('.dice'); if (p && S.fase === 'oye' && S.g == null) p.innerHTML = dice(); });
let avisoT; const avisa = (m) => { const a = document.getElementById('aviso'); a.textContent = m; a.hidden = false; clearTimeout(avisoT); avisoT = setTimeout(() => a.hidden = true, 2600); };
let vela; const vigila = async () => { try { vela = await navigator.wakeLock?.request('screen'); } catch {} }; document.addEventListener('visibilitychange', () => { if (!document.hidden && S) vigila(); });
const carta = (k, cl = '') => { const c = M.get(k); return `<div class="carta ${cl}" style="--d:${DEC[c.y / 10 | 0]}"><b>${c.y}</b><span><small>${esc(c.t)}</small>${esc(c.a)}</span></div>`; };
function linea(e) {
  const l = e.l, N = [], abre = S.fase === 'oye' || S.fase === 'puesta', robando = S.robo && S.robo.g == null;
  for (let g = 0; g <= l.length; g++) {
    if (abre) { const mio = S.g === g, rob = S.robo?.g === g, q = rob ? S.eqs[S.robo.i] : e;
      N.push(`<li class="h"><button class="hueco ${mio || rob ? 'yo' : ''}" style="--c:${q.c}" data-g="${g}" ${mio && S.robo || (S.robo && !robando) ? 'disabled' : ''}>${mio || rob ? esc(S.robo ? q.n : t.nos) : t.aqui}</button></li>`); }
    else if (S.fase === 'vista' && !S.ok && S.g === g) N.push(`<li class="c">${carta(S.k, 'mal')}</li>`);
    if (g < l.length) N.push(`<li class="c">${carta(l[g], S.fase === 'vista' && S.ok && l[g] === S.k ? 'nueva' : '')}</li>`);
  }
  return `<ol class="linea ${l.length > 5 ? 'muchas' : ''}">${N.join('')}</ol>`;
}
const dice = () => { const r = S.robo; if (falla) return `<b>${t.sinred}</b><p><button class="btn" data-a="reint">${t.reint}</button></p>`; if (!pista) return `<b>${t.busca}</b>`; if (r && r.g == null) return `<b>${esc(S.eqs[r.i].n)}: ${t.robat}</b>`; if (S.g != null) return `<b>${t.sabe}</b>`; return S.oida === S.k && S.k ? `<b>${t.oye}</b><p>${t.pon}</p>` : `<b>${t.dale}</b><p>${t.pon}</p>`; };
function pinta() {
  document.documentElement.lang = len; const y = scrollY;
  if (!S) return inicio(); if (S.fase === 'fin') return final();
  const e = S.eqs[S.i], c = S.k && M.get(S.k), v = S.fase === 'vista', acaba = v && S.eqs.some((x) => x.l.length >= S.meta);
  app.className = 'tur'; app.style.setProperty('--c', e.c);
  const otros = S.eqs.some((x, i) => i !== S.i && x.f > 0);
  app.innerHTML = `<header class="top"><div><h2>${t.turno} ${esc(e.n)}</h2><p>${e.l.length} ${t.de} ${S.meta} ${t.cartas}</p></div><div class="fic" role="img" aria-label="${t.fichas}: ${e.f}">${[0, 1, 2, 3, 4].map((i) => `<i class="${i < e.f ? 'si' : ''}"></i>`).join('')}</div></header>
<section class="son"><button class="disco" data-a="play" ${pista ? '' : 'disabled'}><span class="v"></span><svg viewBox="0 0 24 24" aria-hidden="true"></svg></button>${v ? `<div class="res">${pista?.foto ? `<img src="${esc(pista.foto)}" alt="">` : ''}<div><h2>${c.y}</h2><p><b>${esc(c.t)}</b>${esc(c.a)}</p></div></div>` : `<div class="dice">${dice()}</div>`}</section>
${v ? `<p class="vere" role="status">${S.ok ? t.bien : t.mal}${S.ladron != null ? ` ${esc(S.eqs[S.ladron].n)} ${t.robada}.` : ''}</p>` : ''}${linea(e)}
<footer class="acc">${v ? `<button class="btn alt" data-a="ficha" ${S.ficha || e.f > 4 ? 'disabled' : ''}>${S.ficha ? t.dada : t.gana1}</button><button class="btn oro" data-a="sig">${acaba ? t.fin : t.sig}</button>`
    : S.g != null ? `${!S.robo && otros && e.l.length ? `<button class="btn alt" data-a="robar">${t.roba}</button>` : S.robo ? `<button class="btn alt" data-a="norobo">${t.no}</button>` : ''}<button class="btn oro" data-a="ver" ${S.robo && S.robo.g == null || !pista ? 'disabled' : ''}>${t.descubre}</button>`
    : `<div class="dos"><button class="btn alt" data-a="pasa" ${e.f < 1 || !pista ? 'disabled' : ''}>${t.pasa}<br>${t.f1}</button><button class="btn alt" data-a="compra" ${e.f < 3 || !pista ? 'disabled' : ''}>${t.compra}<br>${t.f3}</button></div><button class="enl" data-a="deja">${t.deja}</button>`}</footer>${capa}`;
  anda(); scrollTo(0, y);
}
const seg = (k, ops) => `<div class="seg">${ops.map(([v, n]) => `<button data-s="${k}" data-v="${v}" aria-pressed="${cfg[k] === v}">${n}</button>`).join('')}</div>`;
function inicio() {
  app.className = 'ini'; const med = lee('partida', null);
  app.innerHTML = `<div class="cab"><h1>Uvahits</h1><button class="enl" data-a="len">${t.idioma}</button></div><p>${t.lema}</p>
<div class="izq op"><b>${t.quien}</b><div class="eqs">${cfg.eqs.map((n, i) => `<div class="eq" style="--c:${COL[i]}"><i></i><input data-i="${i}" maxlength="18" value="${esc(n)}" placeholder="${t.eq} ${i + 1}" aria-label="${t.eq} ${i + 1}" autocomplete="off">${cfg.eqs.length > 1 ? `<button data-q="${i}" aria-label="${t.quita}">×</button>` : ''}</div>`).join('')}</div>${cfg.eqs.length < 8 ? `<button class="btn alt" data-a="mas">${t.otro}</button>` : ''}</div>
<div class="der op" style="gap:1rem"><div class="op"><b>${t.meta}</b>${seg('meta', [[5, 5], [7, 7], [10, 10]])}</div><div class="op"><b>${t.ep}</b>${seg('ep', [[0, t.ep0], [1, t.ep1], [2, t.ep2]])}</div><button class="btn ya" data-a="ya">${t.ya}</button>${med?.eqs && med.fase !== 'fin' ? `<button class="btn alt" data-a="seguir">${t.seguir}</button>` : ''}</div>`;
}
function final() {
  const o = [...S.eqs].sort((a, b) => b.l.length - a.l.length || b.f - a.f), e = o[0]; app.className = 'fin'; app.style.setProperty('--c', e.c);
  app.innerHTML = `<h1>${esc(e.n)} ${t.gano}</h1><ol class="linea ${e.l.length > 5 ? 'muchas' : ''}">${e.l.map((k) => `<li class="c">${carta(k)}</li>`).join('')}</ol>${o.length > 1 ? `<ul class="pues">${o.map((x) => `<li style="--c:${x.c}"><span>${esc(x.n)}</span><span>${x.l.length} ${t.cartas}</span></li>`).join('')}</ul>` : ''}<button class="btn oro" data-a="otra">${t.otra}</button>`;
}
function descubre() {
  const e = S.eqs[S.i], y = M.get(S.k).y; S.ok = cabe(e.l, S.g, y); S.ladron = null;
  if (S.robo) { const q = S.eqs[S.robo.i]; q.f--; if (!S.ok && cabe(e.l, S.robo.g, y)) { mete(q.l, S.k); S.ladron = S.robo.i; } }
  if (S.ok) e.l.splice(S.g, 0, S.k); S.fase = 'vista'; salva(); pinta(); scrollTo({ top: 0, behavior: 'smooth' });
}
const A = {
  len() { len = len === 'es' ? 'en' : 'es'; t = TX[len]; guarda('len', len); pinta(); },
  mas() { cfg.eqs.push(''); guarda('cfg', cfg); pinta(); app.querySelectorAll('.eq input')[cfg.eqs.length - 1].focus(); },
  ya() { vigila(); empieza(); scrollTo(0, 0); },
  seguir() { S = lee('partida', null); vigila(); if (S.fase === 'vista') { const k = S.k, yo = ++pide; pinta(); pilla(k).then((r) => { if (yo === pide && r.r) { carga(r.r); pinta(); } }); } else { S.fase = 'oye'; S.g = S.robo = null; nueva(S.k); } },
  play() { if (!pista) return; if (audio.paused) { if (audio.ended) audio.currentTime = 0; audio.play().catch(() => {}); } else audio.pause(); },
  reint() { nueva(); },
  pasa() { S.eqs[S.i].f--; nueva(); },
  compra() { const e = S.eqs[S.i]; e.f -= 3; const k = S.mazo.length ? saca() : null; if (k) { S.g = mete(e.l, k); } const c = M.get(k); avisa(`${t.comprada}: ${c.t}, ${c.y}`); S.g = null; salva(); if (e.l.length >= S.meta) { S.fase = 'fin'; audio.pause(); pide++; salva(); } else prox = S.mazo[0] ? { k: S.mazo[0], p: pilla(S.mazo[0]) } : null; pinta(); },
  robar() { capa = `<div class="capa" role="dialog" aria-modal="true"><div><h2>${t.robaq}</h2><p>${t.robae}</p>${S.eqs.map((x, i) => i !== S.i && x.f > 0 ? `<button class="btn eqb" style="--c:${x.c}" data-r="${i}">${esc(x.n)}</button>` : '').join('')}<button class="enl" data-a="cierra">${t.no}</button></div></div>`; pinta(); },
  cierra() { capa = ''; pinta(); }, norobo() { S.robo = null; pinta(); }, ver: descubre,
  ficha() { S.eqs[S.i].f++; S.ficha = true; salva(); pinta(); },
  sig() { if (S.eqs.some((x) => x.l.length >= S.meta)) { S.fase = 'fin'; audio.pause(); pide++; salva(); pinta(); } else turno((S.i + 1) % S.eqs.length); scrollTo(0, 0); },
  deja() { capa = `<div class="capa" role="dialog" aria-modal="true"><div><h2>${t.segu}</h2><button class="btn" data-a="acaba">${t.deja}</button><button class="btn alt" data-a="cierra">${t.no}</button></div></div>`; pinta(); },
  acaba() { capa = ''; S.fase = 'fin'; audio.pause(); pide++; salva(); pinta(); scrollTo(0, 0); },
  otra() { S = null; guarda('partida', null); pinta(); scrollTo(0, 0); },
};
app.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.a) return A[d.a](); if (d.s) { cfg[d.s] = +d.v; guarda('cfg', cfg); return pinta(); } if (d.q) { cfg.eqs.splice(+d.q, 1); guarda('cfg', cfg); return pinta(); }
  if (d.r) { S.robo = { i: +d.r, g: null }; capa = ''; return pinta(); }
  if (d.g) { if (!pista) return; if (S.robo) { if (+d.g !== S.g) S.robo.g = +d.g; } else { S.g = +d.g; S.fase = 'puesta'; } salva(); pinta(); } });
app.addEventListener('input', (ev) => { const i = ev.target.dataset.i; if (i != null) { cfg.eqs[i] = ev.target.value; guarda('cfg', cfg); } });
app.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.dataset.i != null) ev.target.blur(); });
pinta();
