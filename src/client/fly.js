// Vuelo entre botellas: partida del móvil, práctica y retransmisión en la tele
import { course, dist, newBird, stepBird, crash, flap, retry, center, TRIES, LIMIT, FlyCore, FlyBots } from '../shared/fly.js';
import { colorOf, el, esc } from './art.js';
import { FlyWorld } from './flyworld.js';
import { sfx } from './audio.js';

const buzz = p => { try { navigator.vibrate?.(p); } catch {} }, best = a => a.length ? Math.max(...a) : 0, FOAM = ['#ffffff', '#fff4dc', '#ffe9b0'], plural = n => `${n} ${n === 1 ? 'obstáculo' : 'obstáculos'}`;
// Altura de los demás entre paquete y paquete; el avance se calcula con la hora a la que despegaron
class Track {
  constructor() { this.m = new Map(); }
  push(k, start) { for (const [id, y, v, a, t0, t] of k) { let e = this.m.get(id); if (!e) this.m.set(id, e = { b: [], a: 0, t0: 0, dead: 0 }); if (!a) { e.end = true; continue; } if (e.a !== a || (!e.t0 && t0)) { if (e.a !== a) { e.dead = 0; e.b = []; } } e.a = a; if (!e.dead) e.t0 = t0; const q = (t - start) / 1000; if (t && (!e.b.length || q > e.b[e.b.length - 1][0])) { e.b.push([q, y, v]); if (e.b.length > 24) e.b.shift(); } } }
  at(id, t) { const e = this.m.get(id); if (!e) return null; if (e.dead) { const s = t - e.dt; return s > 1.3 ? null : { x: e.dx + s * 9, y: e.dy - 62 * s + 131 * s * s, v: 60, dead: true, a: e.a }; } if (e.end) return null; if (!e.t0) return { x: 0, y: 46, v: 0, idle: true, a: e.a }; const b = e.b; let y = 46, v = 0; if (b.length) { let i = b.length - 1; if (t >= b[i][0]) { const d = Math.min(.3, t - b[i][0]); y = b[i][1] + b[i][2] * d + 131 * d * d; v = b[i][2] + 262 * d; } else { while (i > 0 && b[i - 1][0] > t) i--; const p = b[Math.max(0, i - 1)], n = b[i], u = n[0] > p[0] ? Math.max(0, (t - p[0]) / (n[0] - p[0])) : 0; y = p[1] + (n[1] - p[1]) * u; v = p[2] + (n[2] - p[2]) * u; } } return { x: dist(t - e.t0 / 1000), y: Math.min(y, 90), v, t: t - e.t0 / 1000, a: e.a }; }
  crash(m, t) { const e = this.m.get(m.id); if (!e) return; e.dead = 1; e.dt = t; e.dx = m.d; e.dy = m.y; if (m.end) e.end = true; }
}

export class FlyView {
  constructor(root, { race, players, me, now, send, code, onEnd, debug }) {
    Object.assign(this, { race, me, now, send, onEnd }); this.P = new Map(players.map(p => [p.id, p])); this.C = course(race.seed); this.b = newBird(); this.ids = race.ids.filter(id => this.P.has(id)); this.spect = !race.ids.includes(me); this.tr = new Track(); this.acc = 0; this.count = 9; this.last = performance.now(); this.t0 = 0; this.wait = 0; this.X = 0;
    this.root = el(`<div class="race fly"><canvas class="gl"></canvas><div class="sc" hidden><b>0</b></div><div class="try"></div><div class="tm" hidden></div><div class="toast"></div><div class="big"></div><div class="flash"></div><div class="tap"><b></b><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="12"/><circle cx="30" cy="30" r="24" class="o"/></svg><span>Toca para volar</span></div><div class="card" hidden></div><div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><b>Gira el móvil</b><span>Se juega en vertical</span></div></div>`);
    root.append(this.root); this.q = s => this.root.querySelector(s); this.w = new FlyWorld(this.q('.gl'), race.seed, { code }); for (const id of this.ids) if (id !== me) this.w.add(this.P.get(id), { ghost: true }); if (!this.spect) this.w.add(this.P.get(me)); this.w.r.compile(this.w.scene, this.w.cam);
    if (debug) this.debug(); this.pips(); if (this.spect) { this.q('.tap').hidden = true; this.final('Entras en la próxima prueba'); }
    const dn = e => { if (e.target.closest('.done button,.quit')) return; e.preventDefault(); this.tap(); }; this.root.addEventListener('pointerdown', dn); for (const n of ['touchstart', 'touchmove']) this.root.addEventListener(n, e => { if (!e.target.closest('.done button,.quit')) e.preventDefault(); }, { passive: false }); this.root.addEventListener('contextmenu', e => e.preventDefault());
    this.kd = e => { if ((e.key === ' ' || e.key === 'ArrowUp') && !e.repeat) { e.preventDefault(); this.tap(); } }; addEventListener('keydown', this.kd); this.w.r.setAnimationLoop(() => this.frame());
  }
  debug() { this.dbg = !this.dbg; this.q('.fps').hidden = !this.dbg; }
  destroy() { this.dead = true; removeEventListener('keydown', this.kd); this.w.r.setAnimationLoop(null); this.w.dispose(); this.root.remove(); }
  time() { return (this.now() - this.race.startAt) / 1000; }
  tap() {
    const b = this.b, t = this.time(); if (this.spect || this.fin || t < 0 || t > LIMIT) return;
    if (b.dead) { if (this.wait > 0) return; if (!retry(b)) return; this.X = 0; this.ready(); return; }
    if (!b.fly) { this.t0 = Math.max(1, Math.round(t * 1000)); this.acc = 0; this.q('.tap').hidden = true; this.q('.sc').hidden = false; this.q('.sc b').textContent = '0'; } this.pend = true; sfx('flap');
  }
  ready() { this.q('.card').hidden = true; this.q('.sc').hidden = true; const p = this.q('.tap'); p.hidden = false; p.firstChild.textContent = this.b.a === TRIES ? 'Último intento' : `Intento ${this.b.a}`; this.idle = 0; this.pips(); }
  pips() { const b = this.b; this.q('.try').innerHTML = this.spect ? '' : Array.from({ length: TRIES }, (_, i) => `<i class="${i < b.scores.length ? 'no' : i === b.a - 1 ? 'on' : ''}">${i < b.scores.length ? b.scores[i] : ''}</i>`).join(''); }
  toast(h, c = '') { const t = this.q('.toast'), n = el(`<div class="${c}">${h}</div>`); t.prepend(n); while (t.children.length > 1) t.lastChild.remove(); setTimeout(() => n.remove(), 1700); }
  big(h, c = '') { this.q('.big').innerHTML = h ? `<div class="${c}">${h}</div>` : ''; }
  msg(m) {
    if (m.t === 's') {
      this.tr.push(m.k.filter(k => k[0] !== this.me), this.race.startAt); if (!this.sync && !this.spect) { this.sync = true; const e = m.k.find(k => k[0] === this.me); if (e && this.time() > 1.5 && !this.b.scores.length && (e[3] === 0 || e[3] > 1)) { const n = e[3] === 0 ? TRIES : e[3] - 1; this.b.scores = this.race.mine?.length === n ? [...this.race.mine] : Array(n).fill(0); if (e[3] === 0) { this.b.dead = true; this.b.y = 200; this.final('Ya has hecho tus tres intentos'); } else { this.b.a = e[3]; this.ready(); } } } }
    else if (m.t === 'fx' && m.f === 'crash' && m.id !== this.me) this.tr.crash(m, this.time());
  }
  ev = n => {
    const b = this.b, w = this.w; if (n === 'flap') w.puff(this.X - 2.5, b.y + 4, FOAM, 9, 13, { vy: -34, g: 30, l: .5, z: 1 });
    else if (n === 'gate') { const s = this.q('.sc b'); s.textContent = b.g; s.className = ''; void s.offsetWidth; s.className = 'up'; sfx('gate'); buzz(12); const o = Math.max(0, ...b.scores); if (b.scores.length && b.g === o + 1 && o > 0) { this.toast('¡Tu mejor marca!', 'good'); sfx('uvita'); } w.puff(this.X, b.y - 3, ['#ffd23f', '#fff4dc'], 7, 24, { g: 20 }); }
    else if (n === 'crash') { sfx('hurt'); sfx('cava'); buzz([160, 50, 220]); w.sh = 1; w.hit = { i: this.near(), t: w.t }; w.puff(this.X, b.y, [...FOAM, '#ffd23f', colorOf(this.P.get(this.me))], 46, 58, { l: 1.1 }); const f = this.q('.flash'); f.className = 'flash'; void f.offsetWidth; f.className = 'flash on'; this.wait = .75; this.pips(); this.lastCrash = { t: 'crash', a: b.a, g: b.g, d: Math.round(dist(b.t) * 10) / 10, y: Math.round(b.y), st: b.st }; this.send(this.lastCrash); this.lastG = b.g; if (b.scores.length >= TRIES) setTimeout(() => !this.dead && this.final('¡Tres de tres!'), 900); else setTimeout(() => !this.dead && b.dead && this.card(), 420); }
  };
  near() { let k = this.C.g[Math.max(0, this.b.g - 1)]; const n = this.C.g[this.b.g]; return Math.abs(n.x - this.X) < Math.abs(k.x - this.X) ? n.i : k.i; }
  card() { if (this.time() > LIMIT) return; const b = this.b, c = this.q('.card'), n = this.lastG; this.q('.sc').hidden = true; c.hidden = false; c.innerHTML = `<small>${n === 0 ? 'Ni una' : n < 5 ? 'Se puede mejorar' : n < 12 ? 'Nada mal' : n < 22 ? '¡Qué vuelo!' : '¡Barbaridad!'}</small><b>${n}</b><p>${TRIES - b.scores.length === 1 ? 'Te queda un intento' : `Te quedan ${TRIES - b.scores.length} intentos`}</p><span>Toca para seguir</span>`; }
  final(t) {
    if (this.fin) return; this.fin = true; const b = this.b, d = this.q('.done'); for (const s of ['.card', '.tap', '.sc', '.try', '.tm']) this.q(s).hidden = true; d.hidden = false; const m = best(b.scores);
    d.innerHTML = `<small>${esc(t)}</small>${this.spect ? '' : `<b>${m}</b><p>${m === 1 ? 'obstáculo' : 'obstáculos'} en tu mejor vuelo</p><div class="tr">${b.scores.map(s => `<i class="${s === m ? 'on' : ''}">${s}</i>`).join('')}</div>`}${this.onEnd ? '<button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>' : '<p class="tv">Mira la tele: aún queda gente volando</p>'}`; if (this.onEnd) d.onclick = e => { const a = e.target.dataset?.a; if (a) this.onEnd(a); }; if (!this.spect) sfx('fin');
  }
  frame() {
    if (this.dead) return; const p = performance.now(), raw = (p - this.last) / 1000, dt = Math.min(.1, raw); this.last = p; const t = this.time(), b = this.b, w = this.w;
    const left = Math.max(0, Math.ceil(-t)); if (left !== this.count) { if (left <= 3 && left > 0) { this.big(left); sfx('beep'); } if (left <= 0 && this.count > 0 && this.count < 9) { this.big('¡YA!', 'go'); sfx('go'); setTimeout(() => this.big(''), 600); } this.count = Math.max(0, left); if (left > 0) this.q('.tap b').textContent = 'Tres intentos'; else if (!this.spect && !b.fly && !b.dead) this.ready(); }
    this.wait = Math.max(0, this.wait - raw); if (t > 0 && !b.fly && !b.dead && !this.fin && !this.spect && (this.idle = (this.idle || 0) + dt) > 7) this.tap(); if (b.dead && !this.fin && !this.wait && (this.dw = (this.dw || 0) + dt) > 6) { this.dw = 0; this.tap(); } if (!b.dead) this.dw = 0;
    let hz = 1 / 120; if (b.dead && this.wait > .62) hz = 0; // instante congelado al chocar
    if (hz) { this.acc = Math.min(.12, this.acc + dt); while (this.acc >= hz) { this.acc -= hz; if (this.pend) { this.pend = false; flap(b, this.ev); } stepBird(b, hz, this.C, this.ev); if (b.fly) this.X = dist(b.t); } }
    if (!this.spect && !this.fin && t > LIMIT) { if (b.fly) { crash(b, this.ev); } if (!this.lim) { this.lim = true; setTimeout(() => !this.dead && this.final('¡Tiempo!'), 900); } }
    const now = this.now(); if (!this.spect && !b.dead && !this.fin && t > -1 && now - (this.ls || 0) > 95) { this.ls = now; this.send({ t: 'p', k: [+b.y.toFixed(1), Math.round(b.v), b.a, b.fly ? this.t0 : 0, b.g, Math.round(now)] }); }
    const S = this.fin || this.spect ? this.follow(t, dt) : null; const X = S ? S.x : this.X, cy = S ? 50 - S.y : 50 - (b.dead ? Math.min(70, b.y) : b.y);
    for (const id of this.ids) { if (id === this.me) continue; const q = this.tr.at(id, t - .2); w.bird(id, q ? q.x : 0, q ? q.y : 200, q ? q.v : 0, dt, { idle: q?.idle, dead: q?.dead, show: !!q && Math.abs(q.x - X) < 75 && !(q.idle && !this.fin) }); }
    if (!this.spect) w.bird(this.me, this.X, !b.fly && !b.dead ? 46 + Math.sin(p / 260) * 1.5 : b.y, b.v, dt, { idle: !b.fly && !b.dead, dead: b.dead }); const tt = b.fly || b.dead ? b.t : 0, ft = S?.t ?? tt; w.frame(X, cy, t, dt, S ? this.C.g.findIndex(g => g.x > X) : b.g, () => ft); w.pace(raw);
    const L = LIMIT - t, m = this.q('.tm'); if (L < 30 && t > 0 && !this.fin) { m.hidden = false; const s = Math.max(0, Math.ceil(L)) + ' s'; if (m.textContent !== s) m.textContent = s; } if (this.dbg) this.q('.fps').textContent = `${Math.round(1000 / (w.ft || 16))} fps · x${w.pr.toFixed(2)}${this.ping ? ' · ' + Math.round(this.ping()) + ' ms' : ''}`;
  }
  // Al terminar, el móvil acompaña a quien vaya más lejos
  follow(t, dt) { let m = null; for (const id of this.ids) { if (id === this.me) continue; const q = this.tr.at(id, t - .2); if (q && !q.dead && !q.idle && (!m || q.x > m.x)) m = q; } const c = this.fc ||= { x: this.X, y: 46 }, x = m ? m.x : c.x; c.x += (x - c.x) * (Math.abs(x - c.x) > 160 ? 1 : 1 - Math.exp(-dt * 6)); if (m) c.y += (m.y - c.y) * dt * 5; return { x: c.x, y: c.y, t: m ? m.t : 0 }; }
}
export function practiceFly(root, me, { n = 4, onExit }) {
  const names = ['Paquita', 'Turbo', 'Curro', 'Lola', 'Chispas'], bots = names.slice(0, n).map((name, i) => ({ id: 'b' + i, name, av: (i * 5 + 3 + (me.av || 0)) % 12, n: i + 1, team: -1, bot: true })), players = [...bots, { ...me, id: 'me', n: 0, team: -1 }], ids = players.map(p => p.id), seed = Math.random() * 1e9 | 0, startAt = Date.now() + 3300, now = () => Date.now(); let view;
  const core = new FlyCore({ ids, bots: bots.map(b => b.id), seed, startAt, now, emit: m => view.msg(m) }), bd = new FlyBots(seed, bots, { now, startAt, send: (id, m) => core.handle(id, m) }), cur = {}, stop = cur.stop = () => { clearInterval(iv); view.destroy(); };
  cur.view = view = new FlyView(root, { race: { seed, startAt, ids }, players, me: 'me', now, send: m => core.handle('me', m), onEnd: a => { stop(); onExit(a === 'again'); } }); let last = Date.now(), c = 0; const iv = setInterval(() => { const t = Date.now(); let dt = Math.min(.3, (t - last) / 1000); last = t; while (dt > 0) { const h = Math.min(dt, 1 / 60); bd.step(h); dt -= h; } bd.pack().forEach(([id, ...m]) => core.pos(id, m)); if (++c % 3 === 0) view.msg(core.snap()); }, 33);
  const x = el('<button class="quit" aria-label="Salir">×</button>'); x.onclick = () => { stop(); onExit(); }; view.root.append(x); return cur;
}

export class FlyTV {
  constructor(r, { P, now, send, code, before }) {
    this.race = r; this.now = now; this.P = P; this.count = 9; this.tr = new Track(); this.ids = r.ids; this.C = course(r.seed); this.root = el('<div id="tv" class="ftv"><canvas class="gl"></canvas><div class="lap"></div><div class="feed"></div><div class="big"></div><canvas class="strip"></canvas></div>'); document.body.insertBefore(this.root, before); this.q = s => this.root.querySelector(s);
    this.w = new FlyWorld(this.q('.gl'), r.seed, { code, tv: true }); for (const id of r.ids) { const k = this.w.add(P(id)); if (r.ids.length <= 16) this.w.label(k, P(id).name); } this.w.r.compile(this.w.scene, this.w.cam); this.x = 0; this.y = 46; this.lead = null;
    const bots = r.ids.filter(id => P(id).bot).map(id => ({ id })); if (bots.length) this.bd = new FlyBots(r.seed, bots, { now, startAt: r.startAt, send: (id, m) => send({ t: 'bot', id, m }) }); this.lb = Date.now(); this.iv = setInterval(() => { if (!this.bd) return; const n = Date.now(); let dt = Math.min(1, (n - this.lb) / 1000); this.lb = n; while (dt > 0) { const h = Math.min(dt, 1 / 60); this.bd.step(h); dt -= h; } if (n - (this.bs || 0) > 95) { this.bs = n; send({ t: 'bots', k: this.bd.pack() }); } }, 40);
    this.last = performance.now(); this.w.r.setAnimationLoop(() => { if (!this.dead && !this.pause) this.frame(); });
  }
  destroy() { this.dead = true; clearInterval(this.iv); this.w.r.setAnimationLoop(null); this.w.dispose(); this.root.remove(); }
  feed(h) { const f = this.q('.feed'), n = el(`<div>${h}</div>`); f.prepend(n); while (f.children.length > 4) f.lastChild.remove(); setTimeout(() => n.remove(), 4200); }
  big(h, c = '') { this.q('.big').innerHTML = h ? `<div class="${c}">${h}</div>` : ''; }
  time() { return (this.now() - this.race.startAt) / 1000; }
  msg(m) {
    if (m.t === 's') this.tr.push(m.k, this.race.startAt);
    else if (m.t === 'fx' && m.f === 'crash') { const p = this.P(m.id); this.tr.crash(m, this.time() - .2); this.w.puff(m.d, m.y, [...FOAM, '#ffd23f', colorOf(p)], 40, 52, { l: 1.1 }); if (Math.abs(m.d - this.x) < 110) { sfx('hurt'); this.w.sh = Math.max(this.w.sh, m.id === this.lead ? .85 : .35); const g = this.C.g.find(g => Math.abs(g.x - m.d) < 11); if (g) this.w.hit = { i: g.i, t: this.w.t }; } if (m.end) this.feed(`<b style="color:${colorOf(p)}">${esc(p.name)}</b> agota sus intentos`); }
  }
  frame() {
    const pn = performance.now(), raw = (pn - this.last) / 1000, dt = Math.min(.1, raw); this.last = pn; const t = this.time(), w = this.w, L = []; let up = 0;
    const left = Math.max(0, Math.ceil(-t)); if (left !== this.count) { if (left <= 3 && left > 0) { this.big(left); sfx('beep'); } if (left <= 0 && this.count > 0 && this.count < 9) { this.big('¡YA!', 'go'); sfx('go'); setTimeout(() => this.big(''), 800); } this.count = Math.max(0, left); }
    let wait = 0; for (const id of this.ids) { const q = t < 0 ? { x: 0, y: 46, v: 0, idle: true, a: 1 } : this.tr.at(id, t - .2); if (q && !q.dead) up++; if (q) L.push([id, q]); }
    // La cámara va con quien esté volando más lejos, y al chocar pasa al siguiente
    const fly = L.filter(([, q]) => !q.idle && !q.dead).sort((a, b) => b[1].x - a[1].x); let ld = fly.find(([id]) => id === this.lead); if (!ld || (fly[0] && fly[0][1].x > ld[1].x + 24)) { if (this.hold > 0 && !ld) this.hold -= dt; else { ld = fly[0]; if (ld && this.lead !== ld[0]) this.lead = ld[0]; this.hold = .9; } } const tx = ld ? ld[1].x : fly[0] ? fly[0][1].x : L.length && !L.some(([, q]) => q.dead) ? 0 : this.x; const far = Math.abs(tx - this.x); this.x += ld && far < 6 ? tx - this.x : (tx - this.x) * (1 - Math.exp(-dt * (far > 200 ? 9 : 5))); if (ld) { this.y += (ld[1].y - this.y) * dt * 4; this.ct = ld[1].t; }
    const slot = new Map(); for (const [id, q] of L) { let x = q.x, y = q.y; if (q.idle) { const i = wait++, r = Math.floor(i / 6); x = -12 - (i % 6) * 13 - (r % 2) * 6; y = 46 + ((r + 1) >> 1) * (r % 2 ? -13 : 13) + Math.sin(pn / 300 + i) * 1.6; } slot.set(id, [x, y]); w.bird(id, x, y, q.v, dt, { idle: q.idle, dead: q.dead, show: Math.abs(x - this.x - w.off) < w.W / 2 + 12 }); } for (const id of this.ids) if (!slot.has(id)) w.bird(id, 0, 300, 0, dt);
    w.frame(this.x, 50 - this.y, t, dt, Math.max(0, this.C.g.findIndex(g => g.x > this.x)), () => this.ct || 0); w.pace(raw);
    const rest = LIMIT - t, s = t < 0 ? '' : rest < 20 ? `Quedan ${Math.max(0, Math.ceil(rest))} segundos` : up ? `${up} ${up === 1 ? 'sigue' : 'siguen'} en juego` : ''; if (this.s !== s) { this.s = s; const l = this.q('.lap'); l.textContent = s; l.hidden = !s; l.classList.toggle('hot', rest < 20); } this.strip(L);
  }
  // Tira con las caras: por dónde va cada cual, sin números
  strip(L) { const c = this.q('.strip'), d = Math.min(2, devicePixelRatio || 1), W = c.clientWidth * d, H = c.clientHeight * d; if (c.width !== Math.round(W)) { c.width = W; c.height = H; } const x = c.getContext('2d'), m = Math.max(this.mx || 0, this.C.g[11].x, ...L.map(([, q]) => q.x * 1.08)); this.mx = m; const y = H * .68, a = H * .4, z = W - H * .5; x.clearRect(0, 0, W, H); x.lineCap = 'round'; x.lineWidth = H * .13; x.strokeStyle = 'rgba(14,30,60,.55)'; x.beginPath(); x.moveTo(a, y); x.lineTo(z, y); x.stroke(); x.fillStyle = 'rgba(255,244,220,.75)'; for (const g of this.C.g) { if (g.x > m) break; x.beginPath(); x.arc(a + (z - a) * g.x / m, y, H * .035, 0, 7); x.fill(); } for (const [id, q] of [...L].sort((p, r) => p[1].x - r[1].x)) { if (q.idle) continue; const k = this.w.k.get(id), h = H * .92; if (!k) continue; x.globalAlpha = q.dead ? .5 : 1; x.drawImage(k.cv, a + (z - a) * Math.min(1, q.x / m) - h * .36, y - h * .66, h * 192 / 264, h); } x.globalAlpha = 1; }
}
// Avance de la prueba mientras se explican las reglas
export function flyIntro(cv, seed, ps, code) {
  const w = new FlyWorld(cv, seed, { code, tv: true }), C = course(seed); ps.forEach(p => w.add(p)); let l = performance.now(), T = 0; w.r.setAnimationLoop(() => { if (!cv.isConnected) { w.r.setAnimationLoop(null); w.dispose(); return; } const p = performance.now(), dt = Math.min(.05, (p - l) / 1000); l = p; T += dt; w.off = 0; const X = 40 + T * 26; w.off = 0; ps.forEach((q, i) => { const x = X + 14 - i * 13, g = C.g.find(g => g.x > x) || C.g[0], pg = g.i ? C.g[g.i - 1] : { x: 0, c: 46 }, u = Math.max(0, Math.min(1, (x - pg.x) / (g.x - pg.x))), e = u * u * (3 - 2 * u), f = Math.sin(T * 9 + i * 1.3); w.bird(q.id, x, pg.c + (g.c - pg.c) * e + f * 1.8, f * 26 - 5, dt); }); w.frame(X, 0, T, dt, 4 + T * .7, () => 0); });
}
void center; void plural;
