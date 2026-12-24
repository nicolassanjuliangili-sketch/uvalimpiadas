// Vuelo entre botellas. Todos avanzan a la vez: la posición en el mapa solo depende del reloj.
// Unidades: el alto de la pantalla son 100. y crece hacia abajo.
export const GROUND = 93, R = 3.7, G = 215, FLAP = -66, LIVES = 3, GAP0 = 37, STEP = 50;
export const speed = t => 26 + Math.min(24, Math.max(0, t) * 0.27);
export const dist = t => { if (t <= 0) return t * 26; const c = 24 / 0.27; return t < c ? 26 * t + 0.135 * t * t : 26 * c + 0.135 * c * c + 50 * (t - c); };
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const cache = new Map();
export function course(seed) {
  if (cache.has(seed)) return cache.get(seed); const r = rng(seed), g = [], u = []; let x = 84, c = 46;
  for (let i = 0; i < 130; i++) {
    const gap = Math.max(24.5, GAP0 - i * 0.32), lo = 9 + gap / 2, hi = GROUND - 9 - gap / 2, j = Math.min(27, 13 + i * 0.6); let n = c + (r() * 2 - 1) * j; if (n < lo) n = lo + r() * 6; if (n > hi) n = hi - r() * 6;
    const mv = i > 9 && r() < Math.min(0.5, (i - 6) * 0.03) ? { a: 5 + r() * 5, w: 1.3 + r() * 0.8, p: r() * 6 } : null; g.push({ i, x, c: n, gap: mv ? gap + 3 : gap, mv });
    const nx = x + STEP + Math.min(12, i * 0.25); if (i % 2 || r() < 0.35) u.push({ i: u.length, x: (x + nx) / 2, y: Math.max(14, Math.min(GROUND - 12, (c + n) / 2 + (r() - 0.5) * 30)) }); c = n; x = nx;
  }
  const C = { g, u }; cache.set(seed, C); if (cache.size > 6) cache.delete(cache.keys().next().value); return C;
}
export const center = (g, t) => g.mv ? g.c + Math.sin(t * g.mv.w + g.mv.p) * g.mv.a : g.c;
export const newBird = () => ({ y: 44, v: 0, l: LIVES, g: 0, inv: 0, out: 0, got: new Set(), next: 0, st: { flaps: 0, gates: 0, blows: 0 } });
// Botella: cuello estrecho junto al hueco y cuerpo ancho detrás
const NECK = 3, BODY = 6.4, NL = 15;
export const SHAPE = { NECK, BODY, NL };
export function stepBird(b, dt, t, C, wind, ev = () => {}) {
  if (b.out) { b.v += G * dt; b.y += b.v * dt; return; } if (t < 0) { b.y = 44 + Math.sin(t * 4) * 1.6; b.v = 0; return; }
  b.inv = Math.max(0, b.inv - dt); b.v = Math.min(92, b.v + (G + wind * 105) * dt); b.y += b.v * dt; const X = dist(t);
  if (b.y < R) { b.y = R; b.v = Math.max(0, b.v); }
  let hit = false; if (b.y > GROUND - R) { b.y = GROUND - R; b.v = FLAP * 1.05; hit = true; }
  while (b.next < C.g.length && C.g[b.next].x + BODY + R < X) { b.next++; b.st.gates++; ev('gate'); }
  for (let i = b.next; i < Math.min(C.g.length, b.next + 2); i++) { const g = C.g[i], dx = Math.abs(g.x - X); if (dx > BODY + R) continue; const c = center(g, t), over = Math.abs(b.y - c) - g.gap / 2; // cuánto se mete en la botella
    if (over + R > 0 && dx < NECK + R * 0.75 || over + R > NL && dx < BODY + R * 0.75) hit = true; }
  for (const u of C.u) { if (u.x > X + 8) break; if (u.x > X - 8 && !b.got.has(u.i) && Math.hypot(u.x - X, u.y - b.y) < R + 4.2) { b.got.add(u.i); b.g++; ev('uva'); if (b.g % 12 === 0) { b.l++; ev('vida'); } } }
  if (hit && !b.inv) { b.l--; b.inv = 2; if (b.l <= 0) { b.out = t; b.v = -70; ev('out'); } else { b.v = Math.min(b.v, -40); ev('hit'); } }
}
export const flap = (b, ev = () => {}) => { if (b.out) return; b.v = FLAP; b.st.flaps++; ev('flap'); };

const num = (v, a, b) => { v = +v; return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : 0; };
export class FlyCore {
  constructor({ ids, bots = [], seed, startAt, now, emit }) { Object.assign(this, { seed, startAt, now, emit, bots: new Set(bots), blow: 0, blowers: new Set(), windAt: 0 }); this.k = new Map(ids.map(id => [id, { id, y: 44, v: 0, l: LIVES, g: 0, out: 0, t: 0, st: null, blows: 0 }])); this.traps = new Map(); }
  time() { return (this.now() - this.startAt) / 1000; }
  // m = [y, v, vidas, uvas, t]
  pos(id, m) { const e = this.k.get(id); if (!e || e.out || !Array.isArray(m)) return; e.y = num(m[0], -20, 140); e.v = num(m[1], -200, 200); e.l = num(m[2], 1, 9) | 0; e.g = num(m[3], 0, 200) | 0; e.t = num(m[4], this.now() - 1000, this.now() + 50); e.seen = this.now(); }
  handle(id, m) {
    const e = this.k.get(id), now = this.now();
    if (m.t === 'p') this.pos(id, m.k);
    else if (m.t === 'out' && e && !e.out) { e.g = num(m.g, 0, 200) | 0; e.st = m.st || null; this.kill(e, num(m.s, 0.5, this.time() + 0.3)); }
    else if (m.t === 'st' && e) e.st = m.st || null;
    else if (m.t === 'blow' && (!e || e.out) && this.time() > 0) { // los eliminados soplan entre todos
      if (e) e.blows++; this.blowers.add(id); this.blow++; const need = 9 + this.blowers.size * 3; if (this.blow >= need && now > this.windAt + 5200) { this.blow = 0; this.windAt = now; this.emit({ t: 'fx', f: 'wind', dir: Math.random() < 0.5 ? -1 : 1, at: now + 900, end: now + 2500, by: id }); } }
  }
  kill(e, s) { e.out = s; e.l = 0; this.emit({ t: 'fx', f: 'out', id: e.id, left: [...this.k.values()].filter(q => !q.out).length }); }
  order() { return [...this.k.values()].sort((a, b) => (a.out && b.out) ? b.out - a.out || b.g - a.g : a.out ? 1 : b.out ? -1 : b.l - a.l || b.g - a.g); }
  snap() { return { t: 's', T: this.now(), w: Math.round(Math.min(1, this.blow / (9 + Math.max(1, this.blowers.size) * 3)) * 100), k: [...this.k.values()].map(e => [e.id, +e.y.toFixed(1), Math.round(e.v), e.l, e.g, e.t]) }; }
  over(now, live) {
    const t = this.time(); if (t > 6) for (const e of this.k.values()) if (!e.out && now - (e.seen || this.startAt) > 5000) this.kill(e, t);
    const a = [...this.k.values()].filter(e => !e.out), hum = this.k.size > this.bots.size, ha = a.filter(e => !this.bots.has(e.id)).length;
    const end = t > 125 || !a.length || (hum && !ha) || (this.k.size > 1 && a.length === 1); if (end) { this.doneAt ||= now + 2800; return now > this.doneAt; } this.doneAt = 0; return false;
  }
  result() {
    const st = (e, k) => +(e.st && e.st[k]) || 0, s = e => e.out || this.time();
    return { rows: this.order().map(e => ({ id: e.id, ok: s(e) > 2, txt: (e.out ? e.out.toFixed(1).replace('.', ',') + ' s' : 'En el aire') + ` · ${e.g} ${e.g === 1 ? 'uva' : 'uvas'}` })), last: 'Voló poco, pero con estilo',
      pool: [['Comeuvas', '# uvas cazadas al vuelo', e => e.g, 4], ['Colibrí', '# aleteos', e => st(e, 'flaps'), 40], ['Huracán de salón', '# soplidos desde el suelo', e => e.blows, 10], ['Catador de botellas', '# botellas superadas', e => st(e, 'gates'), 12]] };
  }
}
// Bots: vuelan bien, pero cada uno tiene su límite
export class FlyBots {
  constructor(seed, ids, { now, startAt, send }) { this.C = course(seed); this.now = now; this.startAt = startAt; this.send = send; this.wind = null; this.b = ids.map(({ id }, i) => ({ id, k: newBird(), err: 0, et: 0, skill: 0.55 + 0.45 * ((i * 0.618 + Math.random() * 0.3) % 1), cd: 0 })); }
  fx(m) { if (m.f === 'wind') this.wind = m; }
  step(dt) {
    const n = this.now(), t = (n - this.startAt) / 1000, w = this.wind && n > this.wind.at && n < this.wind.end ? this.wind.dir : 0;
    for (const b of this.b) { const k = b.k; if (k.out) continue; stepBird(k, dt, t, this.C, w, e => { if (e === 'out') this.send(b.id, { t: 'out', s: k.out, g: k.g, st: k.st }); }); if (t < 0 || k.out) continue;
      if ((b.et -= dt) < 0) { b.et = 0.5 + Math.random(); b.err = (Math.random() - 0.5) * (6 + t * 0.32) * (1.7 - b.skill); }
      const X = dist(t), g = this.C.g.find(g => g.x + 5 > X), c = g ? center(g, t) : 46, near = g && g.x - X < 34, aim = (near ? c : 46 + (c - 46) * 0.6) + 6.5 + b.err; b.cd -= dt; if (k.y > aim && k.v > -8 && b.cd <= 0) { flap(k); b.cd = 0.13; } }
  }
  pack() { const t = Math.round(this.now()); return this.b.filter(b => !b.k.out).map(({ id, k }) => [id, +k.y.toFixed(1), Math.round(k.v), k.l, k.g, t]); }
}
