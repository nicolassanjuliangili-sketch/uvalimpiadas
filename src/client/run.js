// ¡Que viene el Tió!: partida del móvil, práctica y retransmisión en la tele
import './run.css'; import * as T from 'three';
import { course, place, segAt, newRunner, step, input, stateOf, LANE, SLED, MAG, faltan, acoso, metros, RunCore, RunBots } from '../shared/run.js';
import { RunWorld, ICONO } from './runworld.js'; import { colorOf, el, esc } from './art.js'; import { sfx, song } from './audio.js';

const buzz = p => { try { navigator.vibrate?.(p); } catch {} }, V = () => new T.Vector3(), cl = (v, a, b) => Math.max(a, Math.min(b, v)), NIEVE = ['#ffffff', '#e6efff', '#cfdcff'], FIESTA = ['#ff4d42', '#ffd04a', '#4fd36b', '#4fb4ff', '#ffffff'], DEST = ['#ffe08a', '#fff6d0', '#ffc23a'];
const OUCH = { tren: 'se ha comido un tren', bajo: 'no ha saltado', alto: 'no ha agachado la cabeza', bloque: 'se ha estampado' };
const hash = id => { let h = 7; for (const c of String(id)) h = h * 31 + c.charCodeAt(0) | 0; return (h >>> 0) % 997 / 997; };
// Los demás, un pelín en el pasado para que se muevan suaves
class Track {
  constructor() { this.m = new Map(); }
  push(k, start) { for (const [id, s, x, y, a, v, t] of k) { let e = this.m.get(id); if (!e) this.m.set(id, e = []); const q = (t - start) / 1000; if (t && (!e.length || q > e.at(-1)[0])) { e.push([q, s, x, y, a, v]); if (e.length > 20) e.shift(); } } }
  at(id, t) { const e = this.m.get(id), h = hash(id); let o; if (!e?.length || t < e[0][0]) o = { s: 0, x: 0, y: 0, st: 5, v: 0 }; else { let i = e.length - 1; if (t >= e[i][0]) { const b = e[i], d = Math.min(.35, t - b[0]); o = { s: b[1] + b[5] * d, x: b[2], y: b[3], st: b[4], v: b[5] }; } else { while (i > 1 && e[i - 1][0] > t) i--; const a = e[i - 1] || e[0], b = e[i], u = cl((t - a[0]) / Math.max(.001, b[0] - a[0]), 0, 1); o = { s: a[1] + (b[1] - a[1]) * u, x: a[2] + (b[2] - a[2]) * u, y: a[3] + (b[3] - a[3]) * u, st: u > .5 ? b[4] : a[4], v: b[5] }; } } const w = cl(1 - o.s / 50, 0, 1); o.s0 = o.s; o.s -= w * (1 + h * 4.5); o.x += (h * 7 % 1 - .5) * (.55 + w * 3.2); o.gr = o.st === 0 || o.st === 2 ? o.y : 0; if (o.st === 7 && t - e.at(-1)[0] > 3.5) o.gone = true; return o; }
}
// Cámara por detrás, alta y algo separada para ver venir los tres carriles
class Cam {
  constructor(C, tv) { this.tv = tv; this.e = V(); this.l = V(); this.x = 0; this.y = 0; }
  go(s, x, y, dt, { back = this.tv ? 9.5 : 8.6, up = this.tv ? 5.2 : 5.3 } = {}) {
    this.x += (x - this.x) * (1 - Math.exp(-dt * 13)); this.y += (y - this.y) * (1 - Math.exp(-dt * 7));
    this.e.set(this.x * .74, up + this.y * .8, back - s); this.l.set(this.x * .62, .9 + this.y * .6, -9 - s); return this;
  }
  cut() {}
}
// Quienes van por el mismo carril se abren un poco para que se vea a todo el mundo (solo dibujo)
const abre = (id, q) => { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return { ...q, x: q.x + (h % 5 - 2) * .27 }; };
const orbit = (c, p, a, r, h, u) => { const e = V().set(p.x + Math.sin(a) * r, h, p.z + Math.cos(a) * r), l = V().set(p.x, 1.25, p.z); return { e: e.lerp(c.e, u), l: l.lerp(c.l, u) }; };
const smooth = u => (u = cl(u, 0, 1), u * u * (3 - 2 * u));

const NADA = new Set(), AYUDA = { iman: ['¡Imán!', 'Atrae todos los cascabeles'], escudo: ['¡Escudo!', 'Aguantas un golpe'], trineo: ['¡Trineo!', 'Vuelas por encima de todo'] };
const ARROW = '<svg viewBox="0 0 60 60"><path d="M30 6l22 24H39v24H21V30H8z"/></svg>';
export class RunView {
  constructor(root, { race, players, me, now, send, code, onEnd, debug }) {
    Object.assign(this, { race, me, now, send, onEnd }); this.P = new Map(players.map(p => [p.id, p])); this.C = course(race.seed); this.k = newRunner(); this.ids = race.ids.filter(id => this.P.has(id)); this.spect = !race.ids.includes(me); this.tr = new Track(); this.acc = 0; this.count = 9; this.last = performance.now(); this.tg = 5; this.hints = {}; this.q0 = [];
    this.root = el(`<div class="race tio"><canvas class="gl"></canvas><div class="speed"></div><div class="flash"></div><div class="top"><b class="m">0 m</b><div class="pie"></div><div class="clk" hidden><i></i><span>¡El Tió te pisa los talones!</span></div></div><div class="cas"><svg viewBox="0 0 40 40"><path d="M20 4c8 0 11 7 11 14 0 6 2 9 5 11H4c3-2 5-5 5-11C9 11 12 4 20 4z"/><circle cx="20" cy="33" r="4.500"/></svg><span><small></small><i><u></u></i></span><em>${ICONO.trineo}</em></div><div class="pw"></div><div class="gran" hidden></div><div class="tip" hidden>${ARROW}<span></span></div><div class="toast"></div><div class="big"></div><div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><b>Gira el móvil</b><span>Se juega en vertical</span></div></div>`);
    root.append(this.root); this.$ = Object.fromEntries(['gl', 'm', 'clk', 'cas', 'pw', 'tip', 'toast', 'big', 'done', 'fps', 'flash', 'speed', 'pie', 'gran'].map(k => [k, this.root.querySelector('.' + k)])); this.bar = this.root.querySelector('.clk i'); this.cu = this.root.querySelector('.cas u'); this.ct = this.root.querySelector('.cas small');
    this.w = new RunWorld(this.$.gl, race.seed, { code }); this.w.crew(this.ids.map(id => this.P.get(id)), { me, names: true }); this.w.build(0); this.w.begin(0); this.w.things(0); this.w.r.compile(this.w.scene, this.w.cam); this.cam = new Cam(this.C); if (debug) this.debug();
    if (this.spect) { this.$.cas.hidden = this.root.querySelector('.top').hidden = true; this.final('Entras en la próxima prueba'); }
    // Un gesto por deslizamiento; sin levantar el dedo se puede encadenar otro
    let o = null; const ui = e => e.target.closest('.done button,.quit'); this.root.addEventListener('pointerdown', e => { if (ui(e)) return; e.preventDefault(); o = { id: e.pointerId, x: e.clientX, y: e.clientY, d: '' }; });
    this.pm = e => { if (!o || e.pointerId !== o.id) return; const x = e.clientX - o.x, y = e.clientY - o.y, L = Math.max(18, Math.min(30, innerWidth * .06)); if (Math.max(Math.abs(x), Math.abs(y)) < L) return; const d = Math.abs(x) > Math.abs(y) ? x < 0 ? 'l' : 'r' : y < 0 ? 'u' : 'd'; o.x = e.clientX; o.y = e.clientY; if (d === o.d && performance.now() - o.t < 170) return; o.d = d; o.t = performance.now(); this.act(d); }; this.pu = e => { if (o?.id === e.pointerId) o = null; }; addEventListener('pointermove', this.pm); addEventListener('pointerup', this.pu); addEventListener('pointercancel', this.pu);
    for (const n of ['touchstart', 'touchmove']) this.root.addEventListener(n, e => { if (!ui(e)) e.preventDefault(); }, { passive: false }); this.root.addEventListener('contextmenu', e => e.preventDefault());
    this.kd = e => { const d = { ArrowLeft: 'l', a: 'l', ArrowRight: 'r', d: 'r', ArrowUp: 'u', w: 'u', ' ': 'u', ArrowDown: 'd', s: 'd' }[e.key]; if (d) { e.preventDefault(); if (!e.repeat) this.act(d); } }; addEventListener('keydown', this.kd); this.w.r.setAnimationLoop(() => this.frame());
  }
  debug() { this.dbg = !this.dbg; this.$.fps.hidden = !this.dbg; }
  destroy() { this.dead = true; for (const [n, f] of [['keydown', this.kd], ['pointermove', this.pm], ['pointerup', this.pu], ['pointercancel', this.pu]]) removeEventListener(n, f); this.w.r.setAnimationLoop(null); this.w.dispose(); this.root.remove(); }
  time() { return (this.now() - this.race.startAt) / 1000; }
  act(d) { const t = this.time(); if (this.spect || this.fin || t < 0) return; this.q0.push(d); if (this.q0.length > 3) this.q0.shift(); }
  toast(h, c = '') { const t = this.$.toast, n = el(`<div class="${c}">${h}</div>`); t.prepend(n); while (t.children.length > 1) t.lastChild.remove(); setTimeout(() => n.remove(), 1500); }
  big(h, c = '') { this.$.big.innerHTML = h ? `<div class="${c}">${h}</div>` : ''; }
  msg(m) { if (m.t !== 's') return; this.tr.push(m.k.filter(k => k[0] !== this.me), this.race.startAt); if (!this.sync && !this.spect) { this.sync = true; const e = m.k.find(k => k[0] === this.me); if (e && this.time() > 1.5 && e[1] > 5 && this.k.s < 5) { this.k.s = e[1]; this.k.v = 12; this.k.inv = 2.5; this.k.cz = acoso(e[1]); if (e[4] === 7) { this.k.out = this.fin = true; this.ts0 = -9; this.final('¡Te ha atrapado el Tió!'); } } } }
  pos(dy = .1) { const p = this.w.k.get(this.me)?.pos || V(); return { x: p.x, y: p.y + dy, z: p.z }; }
  ev = (n, a) => {
    const w = this.w, k = this.k; if (n === 'salto') { sfx('salto'); w.puff(this.pos(), NIEVE, 8, 2.2); } else if (n === 'agacha') sfx('desliza'); else if (n === 'lado') { sfx('lado'); }
    else if (n === 'cae') w.puff(this.pos(), NIEVE, 7, 2.4, { up: 1.4 }); else if (n === 'cascabel') { sfx('cascabel'); const p = place(this.C, a.s, (a.l - 1) * LANE, {}); if (k.mag > 0) w.vuela.push({ x: p.x, y: a.y, z: p.z, t: w.t }); w.puff({ x: p.x, y: a.y, z: p.z }, DEST, 4, 2, { up: 1.5, g: 5, l: .4 }); this.$.cas.classList.remove('up'); void this.$.cas.offsetWidth; this.$.cas.classList.add('up'); }
    else if (n === 'tropiezo') { sfx('tropiezo'); sfx('tio'); buzz(60); w.sh = .55; w.puff(this.pos(.8), NIEVE, 10, 3); this.toast('¡Cuidado, el Tió!', 'bad'); }
    else if (n === 'golpe') { sfx('estampa'); sfx('tio'); buzz([140, 40, 160]); w.sh = 1; w.puff(this.pos(1), [...NIEVE, ...FIESTA], 46, 5.5, { up: 6, l: 1.1, sp: .8 }); this.$.flash.className = 'flash'; void this.$.flash.offsetWidth; this.$.flash.className = 'flash on'; if (!k.out) this.toast('¡Ay!', 'bad'); this.send({ t: 'golpe', k: k.why }); if (k.hit >= 0 && k.why !== 'tren') w.smash.set(k.hit, w.t); }
    else if (n === 'escudo') { sfx('block'); buzz(50); w.puff(this.pos(1), ['#6cc8ff', '#d9f2ff', '#fff'], 34, 5, { up: 4 }); this.toast('¡Te ha salvado el escudo!', 'good'); } else if (n === 'cazado' || n === 'meta') this.cazado(n); else if (n === 'libre') { if (k.s > 420) this.toast('¡Lo has despistado!', 'good'); } else if (n === 'trineo') { sfx('trineo'); buzz([20, 30, 20, 30, 60]); this.ayuda('trineo'); w.puff(this.pos(1), DEST, 40, 5, { up: 5, l: 1 }); }
    else if (n === 'iman') { sfx('regalo'); this.ayuda('iman'); w.puff(this.pos(1), ['#ff5a48', '#fff'], 26, 4, { up: 4 }); } else if (n === 'escudar') { sfx('regalo'); this.ayuda('escudo'); w.puff(this.pos(1), ['#6cc8ff', '#fff'], 26, 4, { up: 4 }); }
  };
  // Cartel grande al coger una ayuda: qué es y qué hace
  ayuda(k) { const [n, d] = AYUDA[k], g = this.$.gran; g.hidden = false; g.innerHTML = `<div class="${k}">${ICONO[k]}<b>${n}</b><span>${d}</span></div>`; clearTimeout(this.gt); this.gt = setTimeout(() => { g.hidden = true; }, 1700); }
  // Fin de la carrera propia: se manda la marca y, en una sala, al poco se sigue a quien va en cabeza
  cazado(n) {
    const k = this.k; if (this.fin) return; this.fin = true; k.st.lim = Math.max(k.st.lim, k.clean); this.send({ t: 'fin', s: Math.round(k.s * 10) / 10, st: k.st }); sfx('tio'); sfx('fin'); buzz([200, 60, 300]); this.big(n === 'meta' ? '¡Has ganado al Tió!' : '¡Atrapado!', 'sm'); this.ts0 = this.time();
    setTimeout(() => { if (!this.dead) { this.big(''); this.final(n === 'meta' ? '¡No hay quien te pille!' : '¡Te ha atrapado el Tió!'); } }, 1500);
  }
  final(t) {
    if (this.done) return; this.done = true; const d = this.$.done, k = this.k.st; this.$.tip.hidden = this.$.cas.hidden = this.$.pw.hidden = this.$.gran.hidden = this.$.clk.hidden = true; d.hidden = false; d.innerHTML = `<small>${esc(t)}</small>${this.spect ? '' : `<b>${metros(this.k.s)}</b><p>${k.cas} cascabeles, ${k.gol ? `${k.gol} ${k.gol === 1 ? 'tortazo' : 'tortazos'}` : 'ni un tortazo'}</p>`}${this.onEnd ? '<button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>' : '<p class="tv">Mira la tele</p>'}`; if (this.onEnd) d.onclick = e => { const a = e.target.dataset?.a; if (a) this.onEnd(a); };
  }
  tip(t) { // Avisos con los primeros obstáculos
    const k = this.k; let a = '', h = ''; if (t > 0 && !this.fin && k.dn <= 0 && k.s < 330 && k.y < .1) { const o = this.C.o.find(o => o.l === k.l && o.s > k.s && o.s < k.s + k.v * .85); if (o && (o.k === 'bajo' || o.k === 'alto') && k.sl <= 0) { a = o.k === 'bajo' ? 'u' : 'd'; h = o.k === 'bajo' ? 'Salta' : 'Agáchate'; } } const s = a + h; if (this.ts === s) return; this.ts = s; const e = this.$.tip; e.hidden = !a; e.className = 'tip ' + a; e.lastChild.textContent = h;
  }
  frame() {
    if (this.dead) return; const p = performance.now(), raw = (p - this.last) / 1000, dt = Math.min(.1, raw); this.last = p; const t = this.time(), k = this.k, w = this.w;
    const left = Math.max(0, Math.ceil(-t)); if (left !== this.count) { if (left <= 3 && left > 0) { this.big(left); sfx('beep'); } if (left <= 0 && this.count > 0 && this.count < 9) { this.big('¡YA!', 'go'); sfx('go'); setTimeout(() => this.big(''), 600); } this.count = left; }
    w.begin(dt); const play = !this.spect && !this.fin && t >= 0;
    if (play) { this.acc = Math.min(.25, this.acc + dt); const hz = 1 / 120; while (this.acc >= hz && !this.fin) { this.acc -= hz; if (this.q0.length && k.dn <= 0) input(k, this.q0.shift(), this.C, this.ev); step(k, hz, t, this.C, this.ev); } if (k.dn > 0) this.q0.length = 0; }
    const now = this.now(); if (play && now - (this.ls || 0) > 95) { this.ls = now; this.send({ t: 'p', k: [+k.s.toFixed(1), +k.x.toFixed(1), +k.y.toFixed(1), stateOf(k), Math.round(k.v), Math.round(now)] }); }
    let S = k.s, X = k.x, Y = k.y; const O = this.ids.filter(id => id !== this.me).map(id => [id, this.tr.at(id, t - .2)]); const V1 = O.filter(o => o[1].st !== 7), see = this.spect || this.fin && !this.onEnd && t - this.ts0 > 5 && V1.length > 0; if (see) { let m = V1.find(o => o[0] === this.sg); if (!m) { m = V1.reduce((a, b) => b[1].s0 > a[1].s0 ? b : a, V1[0] || O[0] || [0, { s0: 0, x: 0, y: 0 }]); this.sg = m[0]; } S = m[1].s0; X = m[1].x; Y = m[1].y; }
    const pie = t < 0 || this.ids.length < 2 ? '' : `${V1.length + (this.spect || this.fin ? 0 : 1)} en pie`; if (this.pt !== pie) { this.pt = pie; this.$.pie.textContent = pie; }
    const g = segAt(this.C, S); w.build(g.i); w.clear = this.fin && !see; w.things(S, see ? NADA : k.got, this.pos(.9)); for (const [id, q] of O) w.runner(id, !q.gone && Math.abs(q.s - S) < 62 && q.s > S - 5.2 ? abre(id, q) : null, dt);
    if (!this.spect) { const st = this.fin ? (k.why === 'meta' ? 6 : 4) : t < 0 ? 5 : stateOf(k); if (this.fin) k.y *= Math.exp(-dt * 8); w.runner(this.me, see ? null : { s: S, x: X, y: Y, st, v: k.v, gr: k.air ? (this.gr || 0) : (this.gr = k.y) }, dt, k.inv > 0 && k.fly <= 0 ? 1 : 0); if (st === 0 && k.v > 6 && Math.random() < dt * 22) w.puff(this.pos(.05), NIEVE, 1, .8, { up: 1.3, l: .45 }); if (st === 3) w.puff(this.pos(.1), DEST, 2, .9, { up: .4, g: 2, l: .8, sp: 1 }); w.aura(this.pos(.95), !see && !this.fin && k.sh, !see && !this.fin ? k.mag : 0, X); }
    // El Tió aparece al salir, al tropezar y al caer
    const wt = t < 0 ? 5.2 : this.fin ? 1.9 : k.dn > 0 ? 3.4 : k.cz > 0 || k.stum > 1.6 ? 4.3 - .4 * Math.sin(w.t * 1.7) : 13; this.tg += (wt - this.tg) * (1 - Math.exp(-dt * (wt < this.tg ? 5 : 1.1))); w.setTio(S - this.tg, t < 0 ? 0 : this.fin ? X * .5 : X * .92, w.t * (t < 0 || this.fin ? 3.4 : 8), !this.spect && !see && this.tg < 8, t < 0 || this.fin ? .66 : .5);
    const c = this.cam.go(S, X, Y, dt); let e = c.e, l = c.l;
    if (t < -.15 && !this.spect) { const o = orbit(c, { x: 0, z: 0 }, Math.PI + Math.sin(t * .5) * .35 + smooth((t + 1.9) / 1.7) * Math.PI, 5.4, 1.9, smooth((t + 1.1) / .95)); e = o.e; l = o.l; } else if (this.fin && !see) { this.ft = Math.min(1, (this.ft || 0) + dt * .8); const q = this.pos(0), o = orbit(c, q, Math.PI * smooth(this.ft) + .35, 6, 2.6, 1 - smooth(this.ft)); e = o.e; l = o.l; l.y -= .9 * smooth(this.ft); }
    w.frame(e, l, dt); w.pace(raw); this.tip(t); this.hud(t, k);
    if (this.dbg) this.$.fps.textContent = `${Math.round(1000 / (w.ft || 16))} fps · x${w.pr.toFixed(2)}${this.ping ? ' · ' + Math.round(this.ping()) + ' ms' : ''}`;
  }
  hud(t, k) {
    const m = metros(k.s); if (this.mt !== m) { this.mt = m; this.$.m.textContent = m; }
    // Barra roja solo mientras el Tió te pisa los talones: si te caes ahora, se acabó
    const z = !this.fin && k.cz > 0 && k.dn <= 0 && k.s > 350; if (this.zt !== z) { this.zt = z; this.$.clk.hidden = !z; } if (z) this.bar.style.transform = `scaleX(${cl(k.cz / acoso(k.s), 0, 1).toFixed(3)})`;
    const u = k.fly > 0 ? k.fly / SLED : cl(k.bar / faltan(k), 0, 1), ct = k.fly > 0 ? '¡Volando!' : `${k.bar} de ${faltan(k)} para el trineo`; if (this.cx !== ct) { this.cx = ct; this.ct.textContent = ct; } this.cu.style.transform = `scaleX(${u})`; this.$.cas.classList.toggle('fly', k.fly > 0); this.$.speed.style.opacity = k.fly > 0 ? .8 : cl((k.v - 24) / 40, 0, .3); const pw = (k.mag > 0 ? `<i class="iman" style="--u:${Math.ceil(k.mag / MAG * 30) / 30}">${ICONO.iman}<span><b>Imán</b>${Math.ceil(k.mag)} s</span></i>` : '') + (k.sh ? `<i class="escudo" style="--u:1">${ICONO.escudo}<span><b>Escudo</b>1 golpe</span></i>` : ''); if (this.pwt !== pw) { this.pwt = pw; this.$.pw.innerHTML = pw; }
  }
}
export function practiceRun(root, me, { n = 6, onExit }) {
  const names = ['Paquita', 'Turbo', 'Curro', 'Lola', 'Chispas', 'Nuri', 'Rayo'], bots = names.slice(0, n).map((name, i) => ({ id: 'b' + i, name, av: (i * 5 + 3 + (me.av || 0)) % 12, n: i + 1, team: -1, bot: true })), players = [...bots, { ...me, id: 'me', n: 0, team: -1 }], ids = players.map(p => p.id), seed = Math.random() * 1e9 | 0, startAt = Date.now() + 4600, now = () => Date.now(); let view;
  const core = new RunCore({ ids, bots: bots.map(b => b.id), seed, startAt, now, emit: m => view.msg(m) }), bd = new RunBots(seed, bots, { now, startAt, send: (id, m) => core.handle(id, m) }), cur = { bots: bd }, stop = cur.stop = () => { clearInterval(iv); song(null); view.destroy(); };
  cur.view = view = new RunView(root, { race: { seed, startAt, ids }, players, me: 'me', now, send: m => core.handle('me', m), onEnd: a => { stop(); onExit(a === 'again'); } }); song('tio'); let last = Date.now(), c = 0; const iv = setInterval(() => { const t = Date.now(); let dt = Math.min(.3, (t - last) / 1000); last = t; while (dt > 0) { const h = Math.min(dt, 1 / 60); bd.step(h); dt -= h; } if (++c % 3 === 0) { bd.pack().forEach(([id, ...m]) => core.pos(id, m)); view.msg(core.snap()); } }, 33);
  const x = el('<button class="quit" aria-label="Salir">×</button>'); x.onclick = () => { stop(); onExit(); }; view.root.append(x); return cur;
}

export class RunTV {
  constructor(r, { P, now, send, code, before }) {
    this.race = r; this.now = now; this.P = P; this.count = 9; this.tr = new Track(); this.ids = r.ids; this.C = course(r.seed); this.root = el('<div id="tv" class="ttv"><canvas class="gl"></canvas><div class="lap"></div><div class="quien"></div><div class="feed"></div><div class="big"></div><canvas class="strip"></canvas></div>'); document.body.insertBefore(this.root, before); this.q = s => this.root.querySelector(s);
    this.w = new RunWorld(this.q('.gl'), r.seed, { code, tv: true }); this.w.crew(r.ids.map(P), { names: true }); this.w.build(0); this.w.begin(0); this.w.things(0); this.w.r.compile(this.w.scene, this.w.cam); this.cam = new Cam(this.C, true); this.got = new Set(); this.nx = 0; this.par = 0;
    const bots = r.ids.filter(id => P(id).bot).map(id => ({ id })); if (bots.length) this.bd = new RunBots(r.seed, bots, { now, startAt: r.startAt, send: (id, m) => send({ t: 'bot', id, m }) }); this.lb = Date.now(); this.iv = setInterval(() => { if (!this.bd) return; const n = Date.now(); let dt = Math.min(1, (n - this.lb) / 1000); this.lb = n; while (dt > 0) { const h = Math.min(dt, 1 / 60); this.bd.step(h); dt -= h; } if (n - (this.bs || 0) > 95) { this.bs = n; const k = this.bd.pack(); if (k.length) send({ t: 'bots', k }); } }, 40);
    this.last = performance.now(); this.w.r.setAnimationLoop(() => { if (!this.dead && !this.pause) this.frame(); });
  }
  destroy() { this.dead = true; clearInterval(this.iv); this.w.r.setAnimationLoop(null); this.w.dispose(); this.root.remove(); }
  time() { return (this.now() - this.race.startAt) / 1000; }
  feed(h) { const f = this.q('.feed'), n = el(`<div>${h}</div>`); f.prepend(n); while (f.children.length > 4) f.lastChild.remove(); setTimeout(() => n.remove(), 3800); }
  big(h, c = '') { this.q('.big').innerHTML = h ? `<div class="${c}">${h}</div>` : ''; }
  msg(m) { if (m.t === 's') this.tr.push(m.k, this.race.startAt); else if (m.t === 'fx' && m.f === 'cazado') { const p = this.P(m.id); this.feed(`El Tió ha atrapado a <b style="color:${colorOf(p)}">${esc(p.name)}</b>, ${metros(m.s)}`); if (m.id === this.foc) { sfx('tio'); this.nx = Math.min(this.nx, this.time() + 2.4); } } else if (m.t === 'fx' && m.f === 'golpe') { const p = this.P(m.id); this.feed(`<b style="color:${colorOf(p)}">${esc(p.name)}</b> ${OUCH[m.k] || OUCH.bajo}`); setTimeout(() => { const k = this.w.k.get(m.id); if (this.dead || !k?.pos || !k.h.visible) return; this.w.puff({ x: k.pos.x, y: k.pos.y + 1, z: k.pos.z }, [...NIEVE, ...FIESTA], 46, 5.5, { up: 6, l: 1.1, sp: .8 }); if (m.id === this.foc) { this.w.sh = .8; sfx('estampa'); } }, 200); } }
  frame() {
    const pn = performance.now(), raw = (pn - this.last) / 1000, dt = Math.min(.1, raw); this.last = pn; const t = this.time(), w = this.w;
    const left = Math.max(0, Math.ceil(-t)); if (left !== this.count) { if (left <= 3 && left > 0) { this.big(left); sfx('beep'); } if (left <= 0 && this.count > 0 && this.count < 9) { this.big('¡YA!', 'go'); sfx('go'); setTimeout(() => this.big(''), 800); } this.count = left; }
    const L = this.ids.map(id => [id, this.tr.at(id, t - .2)]).sort((a, b) => b[1].s0 - a[1].s0); if (!L.length) return; const A = L.filter(o => o[1].st !== 7); if (!this.end && t > 3 && !A.length) { this.end = true; this.big('¡El Tió os tiene a todos!', 'sm'); sfx('campana'); }
    // Se alterna entre quien va en cabeza y los demás, para que salga todo el mundo
    if (t > this.nx && A.length) { this.nx = t + (this.par++ % 2 ? 6 : 7.5); const o = A.filter(([id]) => !this.P(id).bot && id !== this.foc && !(this.vis ||= new Set()).has(id)); if (!o.length) this.vis?.clear(); this.foc = this.par % 2 || !o.length ? A[0][0] : o[Math.random() * o.length | 0][0]; this.vis?.add(this.foc); this.cam.cut(); this.fx = 1; } if (t < 0) this.nx = 7; if (!L.some(([id]) => id === this.foc)) this.foc = L[0][0];
    const F = L.find(([id]) => id === this.foc)[1], S = F.s0, g = segAt(this.C, S); w.begin(dt); w.build(g.i); w.things(S, this.got); let n = 0; for (const [id, q] of L) { const see = !q.gone && q.s > S - (t < 0 ? 9 : 5.2) && q.s < S + 80 && n < 14; if (see) n++; w.runner(id, see ? abre(id, q) : null, dt); const lb = w.k.get(id).lb; if (lb && (q.s0 < 45 || (id !== this.foc && Math.abs(q.s - S) < 1.6))) lb.visible = false; if (id === this.foc && q.st === 0 && Math.random() < dt * 22) { const p = w.k.get(id).pos; if (p) w.puff({ x: p.x, y: p.y + .05, z: p.z }, NIEVE, 1, .8, { up: 1.3, l: .45 }); } }
    const low = L.at(-1)[1].s0, tio = t < 4 ? 7.5 + Math.max(0, t) * 2 : F.st === 7 ? 2.2 : F.st === 4 ? 3.4 : 14; this.tg = this.tg == null ? tio : this.tg + (tio - this.tg) * (1 - Math.exp(-dt * 4)); w.setTio(S - this.tg, t < 0 ? 0 : F.st === 7 ? F.x * .6 : 2, w.t * (t < 0 ? 3.4 : 8), this.tg < 9.5, t < 0 ? 1 : .8); const c = this.cam.go(S, F.x * .7, F.y, dt, { back: 9.5 + 2 * cl(1 - S / 60, 0, 1), up: 5.2 + .6 * cl(1 - S / 60, 0, 1) }); let e = c.e, l = c.l; if (t < -.15) { const o = orbit(c, { x: 0, z: 1.5 }, Math.PI + Math.sin(t * .6) * .5 + smooth((t + 1.9) / 1.7) * Math.PI, 8, 2.8, smooth((t + 1.1) / .95)); e = o.e; l = o.l; } w.frame(e, l, dt); w.pace(raw); void low;
    const n1 = A.length, s = t < 0 ? '' : n1 > 1 ? `Quedan ${n1} en pie` : n1 ? `Solo queda ${this.P(A[0][0]).name}` : 'Contando metros'; if (this.s !== s) { this.s = s; const l = this.q('.lap'); l.textContent = s; l.hidden = !s; l.classList.toggle('hot', n1 < 4 && L.length > 4); } if (t > 75 && !this.fast) { this.fast = true; song('tio', true); } const who = t < 0 ? '' : this.P(this.foc).name; if (this.wh !== who) { this.wh = who; const q = this.q('.quien'); q.hidden = !who; q.innerHTML = who ? `<b style="color:${colorOf(this.P(this.foc))}">${esc(who)}</b>` : ''; } this.strip(L);
  }
  // Tira con las caras: quién va delante y quién se queda atrás, sin números
  strip(L) { const c = this.q('.strip'), d = Math.min(2, devicePixelRatio || 1), W = c.clientWidth * d, H = c.clientHeight * d; if (c.width !== Math.round(W)) { c.width = W; c.height = H; } const x = c.getContext('2d'), hi = L[0][1].s0, lo = L.at(-1)[1].s0, sp = Math.max(90, (hi - lo) * 1.06), a0 = hi - sp; this.a0 = this.a0 == null ? a0 : this.a0 + (a0 - this.a0) * .05; const y = H * .7, a = H * .45, z = W - H * .5; x.clearRect(0, 0, W, H); x.lineCap = 'round'; x.lineWidth = H * .13; x.strokeStyle = 'rgba(38,24,84,.7)'; x.beginPath(); x.moveTo(a, y); x.lineTo(z, y); x.stroke(); for (const [id, q] of [...L].reverse()) { const k = this.w.k.get(id), h = H * .92; if (!k) continue; x.globalAlpha = q.st === 7 ? .3 : q.st === 4 ? .6 : 1; x.drawImage(k.cv, a + (z - a) * cl((q.s0 - this.a0) / (hi - this.a0 || 1), 0, 1) - h * .4, y - h * .66, h * 192 / 236, h); } x.globalAlpha = 1; }
}
// Avance mientras se explican las reglas: un grupo corriendo por el recorrido de verdad
export function runIntro(cv, seed, ps, code) {
  const w = new RunWorld(cv, seed, { code, tv: true, demo: true }), C = course(seed), L = ps.slice(0, 6); w.crew(L); const now = { t: 0 }, bd = new RunBots(seed, L.map(p => ({ id: p.id })), { now: () => now.t * 1000, startAt: 0, send() {}, skill: 1 }); L.forEach((p, i) => { bd.b[i].r.s = 6 - i * 3.4; }); let l = performance.now(), g = new Set(), cam = new Cam(C, true);
  w.r.setAnimationLoop(() => { if (!cv.isConnected) { w.r.setAnimationLoop(null); w.dispose(); return; } const p = performance.now(), dt = Math.min(.05, (p - l) / 1000); l = p; now.t += dt; bd.step(dt / 2); bd.step(dt / 2); const f = bd.b[Math.min(1, bd.b.length - 1)].r; w.begin(dt); w.build(segAt(C, f.s).i); w.things(f.s, g); for (const { id, r } of bd.b) w.runner(id, { s: r.s, x: r.x, y: r.y, st: stateOf(r), v: r.v }, dt); w.setTio(f.s - 14, 0, w.t * 8, true, 1); const c = cam.go(f.s, f.x * .6, f.y, dt); w.frame(c.e, c.l, dt); });
}
