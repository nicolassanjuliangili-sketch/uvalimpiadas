// Caza la falta: partida del móvil, práctica y retransmisión en la tele
import './lengua.css';
import { BYL, DEMO_L, LenguaCore, pickDemoL } from '../shared/lengua.js';
import { colorOf, faceURL, el, esc } from './art.js';
import { sfx } from './audio.js';

const buzz = p => { try { navigator.vibrate?.(p); } catch {} };
const LET = ['cero', 'una', 'dos', 'tres', 'cuatro'];
const hay = n => `Hay ${LET[n]} ${n === 1 ? 'falta' : 'faltas'}`;
const cara = (p, code, extra = '') => `class="face" data-av="${p.av}" style="${extra}--c:${colorOf(p)}" src="${faceURL(p, code)}" alt=""`;
const texto = T => T.map(t => (t.i == null ? esc(t.t) : `<span class="w" data-i="${t.i}">${esc(t.t)}</span>`)).join('');
const chat = t => `<header><i>${t.icon}</i><b>${esc(t.who)}</b></header><div class="bu"><p>${texto(t.T)}</p></div>`;
// Tacha lo que estaba mal y escribe encima la corrección
const corrige = (root, t) => { for (const w of t.T) if (w.bien) { const e = root.querySelector(`.w[data-i="${w.i}"]`); e.classList.add('mal'); e.innerHTML = `<s>${esc(w.t)}</s><ins>${esc(w.bien)}</ins>`; } };

export class LenguaView {
  constructor(root, { race, players, me, now, send, onEnd, code }) {
    Object.assign(this, { race, me, now, send, onEnd });
    this.spect = !race.ids.includes(me); this.i = -1; this.ph = ''; this.count = 9; this.km = []; this.sel = [];
    this.yo = players.find(p => p.id === me); this.code = code;
    this.root = el(`<div class="race caza pre"><div class="gtop"><div class="pips">${race.places.map(() => '<i></i>').join('')}</div><b class="gt" hidden></b></div><p class="cu"></p><section class="chat"></section><p class="lle" hidden></p><button class="btn ok"></button><div class="big"></div><div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><b>Gira el móvil</b><span>Se juega en vertical</span></div></div>`);
    root.append(this.root);
    this.q = s => this.root.querySelector(s);
    this.root.addEventListener('contextmenu', e => e.preventDefault());
    this.q('.chat').addEventListener('click', e => this.toca(e));
    this.q('.ok').onclick = () => this.listo();
    const f = () => { if (this.dead) return; this.raf = requestAnimationFrame(f); this.frame(); };
    f();
  }
  debug() { this.dbg = !this.dbg; this.q('.fps').hidden = !this.dbg; }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); this.root.remove(); }
  get abierto() { return !this.sent && !this.spect && this.ph === 'look' && this.now() >= this.from && this.now() < this.until; }
  // Vale tocar un poco al lado: se elige la palabra más cercana al dedo
  toca(e) {
    if (!this.abierto) return;
    let w = e.target.closest('.w');
    if (!w) { let d = 26; for (const x of this.root.querySelectorAll('.w')) for (const r of x.getClientRects()) { const k = Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom)); if (k < d) { d = k; w = x; } } }
    if (!w) return;
    const i = +w.dataset.i, j = this.sel.indexOf(i);
    if (j >= 0) this.sel.splice(j, 1);
    else if (this.sel.length < this.T.N) this.sel.push(i);
    else { const b = this.q('.cu'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); this.lleno = true; sfx('trap'); return this.label(); }
    this.lleno = false; sfx(j >= 0 ? 'lado' : 'got'); buzz(15); this.manda(false); this.label();
  }
  listo() { if (!this.abierto || !this.sel.length) return; this.sent = true; sfx('mini'); buzz(25); this.manda(true); this.label(); }
  manda(ok) { this.send((this.lastPin = { t: 'pin', i: this.i, v: this.sel, ok })); this.rs = this.now(); }
  label() {
    if (!this.T) return;
    const N = this.T.N, n = this.sel.length, m = this.miss ?? 0, b = this.q('.ok');
    for (const w of this.root.querySelectorAll('.w')) w.classList.toggle('sel', this.sel.includes(+w.dataset.i));
    this.root.classList.toggle('sent', !!this.sent);
    if (this.ph === 'look') this.q('.cu').innerHTML = this.spect ? 'Entras en la próxima prueba' : this.lleno ? `Solo hay ${LET[N]}: quita una para cambiarla` : `<b>${hay(N)}.</b> ${N === 1 ? 'Tócala' : 'Tócalas'}`;
    b.hidden = this.spect || this.ph !== 'look';
    b.disabled = !n || !!this.sent; b.classList.toggle('alt', n < N || !!this.sent);
    b.textContent = this.sent ? (m > 0 ? `Enviado. ${m === 1 ? 'Falta 1 persona' : `Faltan ${m} personas`}` : 'Enviado') : n === N ? '¡Listo!' : n ? `Llevas ${n} de ${N}. No veo más` : `Llevas 0 de ${N}`;
  }
  msg(m) {
    if (m.t !== 's') return;
    this.from = m.from; this.until = m.until; this.miss = this.race.ids.length - m.k.length;
    if (m.i !== this.i) this.next(m.i);
    if (m.ph === 'look' && m.k.includes(this.me)) this.sent = true;
    // Si el envío se perdió por el camino, se repite
    if (m.ph === 'look' && this.sent && this.lastPin?.i === m.i && !m.k.includes(this.me) && this.now() - (this.rs || 0) > 1500) this.manda(true);
    if (m.ph === 'show' && this.ph !== 'show' && m.g) this.reveal(m.g);
    this.label();
  }
  next(i) {
    this.i = i; this.ph = 'look'; this.sent = this.lleno = false; this.sel = [];
    const t = (this.T = BYL[this.race.places[i]]), c = this.q('.chat');
    this.root.classList.remove('show'); this.q('.lle').hidden = true; c.innerHTML = chat(t); c.className = 'chat'; void c.offsetWidth; c.className = 'chat in';
    this.pips();
  }
  pips() { this.root.querySelectorAll('.pips i').forEach((e, j) => { const d = this.km[j]; e.className = j === this.i && this.ph === 'look' ? 'on' : j > this.i || d === undefined ? '' : d === BYL[this.race.places[j]].N ? 'si' : d ? 'mid' : 'was'; }); }
  reveal(g) {
    this.ph = 'show'; const t = this.T, me = g.find(q => q[0] === this.me), n = me ? me[2] : 0;
    if (me) this.sel = me[1]; this.km[this.i] = n; this.root.classList.add('show'); this.pips(); this.label();
    corrige(this.root, t);
    for (const w of this.root.querySelectorAll('.w')) { const i = +w.dataset.i, mal = t.malas.includes(i), yo = this.sel.includes(i); w.classList.toggle('caz', mal && yo); w.classList.toggle('esc', mal && !yo && !this.spect); w.classList.toggle('fan', !mal && yo); }
    this.q('.cu').innerHTML = this.spect ? '<b>Corregido</b>' : `<b class="${n === t.N ? 'top' : ''}">${n === t.N ? `¡Las ${LET[n]}!` : n ? `${n} de ${t.N}` : 'Ni una'}</b>`;
    const tot = this.km.reduce((a, d) => a + (d || 0), 0), all = this.race.places.slice(0, this.i + 1).reduce((a, k) => a + BYL[k].N, 0), r = this.q('.lle');
    // La explicación sale como si se la mandaras tú, con tu cara
    this.q('.bu').insertAdjacentHTML('beforeend', `<div class="re"><p>${esc(t.regla)}</p>${this.yo ? `<img ${cara(this.yo, this.code)}>` : ''}</div>`);
    r.hidden = this.spect; r.textContent = `Llevas ${tot} de ${all}`;
    if (!this.spect) { sfx(n === t.N ? 'fin' : n ? 'got' : 'hurt'); buzz(n === t.N ? [60, 40, 120] : 40); }
  }
  final() {
    const d = this.q('.done'), n = this.km.reduce((a, v) => a + (v || 0), 0), N = this.race.places.reduce((a, k) => a + BYL[k].N, 0), u = n / N;
    d.hidden = false; d.innerHTML = `<small>${u > 0.95 ? 'La Academia te necesita' : u > 0.7 ? 'Muy bien' : u > 0.45 ? 'No está mal' : 'Mejor manda audios'}</small><b>${n} de ${N}</b><p>faltas cazadas</p><button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>`;
    d.onclick = e => { const a = e.target.dataset?.a; if (a) this.onEnd(a); }; sfx('fin');
  }
  frame() {
    const now = this.now(), t = (now - this.race.startAt) / 1000, left = Math.max(0, Math.ceil(-t));
    if (left !== this.count) {
      const b = this.q('.big');
      if (left > 3) { if (!b.firstChild) b.innerHTML = '<div class="sm">Caza la falta</div>'; }
      else if (left > 0) { b.innerHTML = `<div>${left}</div>`; sfx('beep'); }
      else { this.root.classList.remove('pre'); b.innerHTML = ''; if (this.count < 9) sfx('go'); }
      this.count = left;
    }
    const g = this.q('.gt'), s = Math.max(0, Math.ceil((this.until - now) / 1000)), on = this.ph === 'look' && now >= this.from && t >= 0;
    if (g.hidden === on) g.hidden = !on;
    if (on && this.sec !== s) { this.sec = s; g.textContent = s; g.classList.toggle('hot', s <= 5); if (s <= 5 && s > 0 && !this.sent) sfx('beep'); }
    if (this.dbg && this.ping) this.q('.fps').textContent = Math.round(this.ping()) + ' ms';
  }
}

export function practiceLengua(root, me, { onExit }) {
  const bots = ['Paquita', 'Turbo', 'Curro'].map((name, i) => ({ id: 'b' + i, name, av: (i * 5 + 3 + (me.av || 0)) % 12, n: i + 1, team: -1, bot: true }));
  const players = [...bots, { ...me, id: 'me', n: 0, team: -1 }], ids = players.map(p => p.id), places = pickDemoL((practiceLengua.used ||= [])), startAt = Date.now() + 3300, now = () => Date.now(), cur = {};
  const core = new LenguaCore({ ids, bots: bots.map(b => b.id), places, startAt, now, emit() {} });
  let iv, view;
  const stop = (cur.stop = () => { clearInterval(iv); view.destroy(); });
  cur.view = view = new LenguaView(root, { race: { startAt, ids, places }, players, me: 'me', now, send: m => core.handle('me', m), onEnd: a => { stop(); onExit(a === 'again'); } });
  view.msg(core.snap(true));
  iv = setInterval(() => { if (core.over(now(), () => true)) { clearInterval(iv); view.final(); return; } const s = core.snap(); if (s) view.msg(s); }, 100);
  const x = el('<button class="quit" aria-label="Salir">×</button>');
  x.onclick = () => { stop(); onExit(); };
  view.root.append(x); view.core = core;
  return cur;
}

export class LenguaTV {
  constructor(r, { P, now, code, before }) {
    Object.assign(this, { race: r, P, now, code }); this.i = -1; this.ph = ''; this.count = 9;
    this.root = el(`<div id="tv" class="ctv pre"><div class="lap" hidden></div><b class="gt" hidden></b><p class="cu"></p><div class="cuad"><section class="chat"></section><section class="cz"></section><p class="regla"></p></div><div class="wall2${r.ids.length > 14 ? ' many' : ''}">${r.ids.map(id => `<img data-id="${id}" ${cara(P(id), code)}>`).join('')}</div><div class="big"></div>${r.dbl ? '<div class="x2">Puntos dobles</div>' : ''}</div>`);
    document.body.insertBefore(this.root, before);
    this.q = s => this.root.querySelector(s);
    const f = () => { if (this.dead) return; this.raf = requestAnimationFrame(f); if (!this.pause) this.frame(); };
    f();
  }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); this.root.remove(); }
  msg(m) {
    if (m.t !== 's') return;
    this.from = m.from; this.until = m.until;
    if (m.i !== this.i) this.next(m.i);
    if (m.ph === 'look') { const k = new Set(m.k); let nw = false; for (const e of this.root.querySelectorAll('.wall2 img')) { const o = k.has(e.dataset.id); if (o && !e.classList.contains('ok')) nw = true; e.classList.toggle('ok', o); } if (nw) sfx('join'); }
    else if (this.ph !== 'show' && m.g) this.reveal(m.g);
  }
  next(i) {
    const t = (this.T = BYL[this.race.places[i]]), c = this.q('.chat'), l = this.q('.lap');
    this.i = i; this.ph = 'look'; this.root.classList.remove('show'); for (const e of this.root.querySelectorAll('.wall2 img')) e.classList.remove('ok');
    c.innerHTML = chat(t); c.className = 'chat'; void c.offsetWidth; c.className = 'chat in'; this.q('.cz').innerHTML = this.q('.regla').textContent = '';
    this.q('.cu').innerHTML = `<b>${hay(t.N)}</b>`; l.hidden = false; l.textContent = `Mensaje ${i + 1} de ${this.race.places.length}`;
  }
  // Una fila por falta con las caras de quien la ha cazado, y otra con quien ha tachado algo que estaba bien
  reveal(g) {
    this.ph = 'show'; const t = this.T, at = this.i; this.root.classList.add('show'); corrige(this.root, t); sfx('drum');
    const caras = L => `<span style="--m:${Math.min(0.35, 34 / Math.max(1, L.length - 1) - 3.2).toFixed(2)}rem">${L.length ? '' : '<small>Nadie la ha visto</small>'}${L.map((q, j) => `<img ${cara(this.P(q[0]), this.code, `--i:${j};`)}>`).join('')}</span>`;
    const filas = t.T.filter(w => w.bien).map(w => { const L = g.filter(q => q[1].includes(w.i)); return `<div><b>${esc(w.bien)}</b><em>${L.length}</em>${caras(L)}</div>`; });
    const pic = t.T.filter(w => w.i != null && !w.bien).map(w => [w, g.filter(q => q[1].includes(w.i))]).sort((a, b) => b[1].length - a[1].length)[0];
    if (pic?.[1].length) filas.push(`<div class="fan"><b>«${esc(pic[0].t)}» estaba bien</b><em>${pic[1].length}</em>${caras(pic[1])}</div>`);
    this.q('.cu').innerHTML = '<b>¿Quién las ha cazado?</b>'; this.q('.cz').innerHTML = filas.join(''); this.q('.regla').textContent = t.regla;
    setTimeout(() => { if (!this.dead && this.i === at && this.ph === 'show') sfx(g.some(q => q[2] === t.N) ? 'fin' : 'hurt'); }, 1250);
  }
  frame() {
    const now = this.now(), t = (now - this.race.startAt) / 1000, left = Math.max(0, Math.ceil(-t));
    if (left !== this.count) {
      const b = this.q('.big');
      if (left > 3) { if (!b.firstChild) b.innerHTML = '<div class="win">Caza la falta</div>'; }
      else if (left > 0) { b.innerHTML = `<div>${left}</div>`; sfx('beep'); }
      else { this.root.classList.remove('pre'); b.innerHTML = ''; if (this.count < 9) sfx('go'); }
      this.count = left;
    }
    const g = this.q('.gt'), s = Math.max(0, Math.ceil((this.until - now) / 1000)), on = this.ph === 'look' && t >= 0 && now >= this.from;
    if (g.hidden === on) g.hidden = !on;
    if (on && this.sec !== s) { this.sec = s; g.textContent = s; g.classList.toggle('hot', s <= 5); if (s <= 5 && s > 0) sfx('beep'); }
  }
}

// Muestra para la pantalla de reglas, con mensajes de la práctica para no destripar la partida
export function lenguaIntro(box) {
  let i = 0, k = 0;
  const f = () => {
    if (!box.isConnected) return clearInterval(iv);
    const t = DEMO_L[(i * 3) % DEMO_L.length];
    if (!k) box.innerHTML = `<div class="rays"></div><div class="chat in">${chat(t)}</div>`;
    else if (k <= t.N) box.querySelector(`.w[data-i="${t.malas[k - 1]}"]`).classList.add('sel');
    else if (k === t.N + 1) corrige(box, t);
    if (++k > t.N + 3) { k = 0; i++; }
  };
  const iv = setInterval(f, 900); f();
}
