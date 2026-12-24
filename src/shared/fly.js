// Vuelo entre botellas: 3 intentos, un punto por obstáculo y cuenta el mejor.
// Unidades: el alto de la pantalla son 100. y crece hacia abajo. Cada intento empieza en el mismo sitio del mismo recorrido.
export const FLOOR = 91, R = 3.3, G = 262, FLAP = -73, TRIES = 3, LIMIT = 120;
const V0 = 33, VA = 0.6, V1 = 57;
export const speed = t => Math.min(V1, V0 + VA * Math.max(0, t));
export const dist = t => { if (t <= 0) return 0; const c = (V1 - V0) / VA; return t < c ? V0 * t + VA / 2 * t * t : V0 * c + VA / 2 * c * c + V1 * (t - c); };
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const cache = new Map();
export function course(seed) {
  if (cache.has(seed)) return cache.get(seed); const r = rng(seed), g = []; let x = 62, c = 46;
  for (let i = 0; i < 160; i++) {
    const gap = Math.max(19.6, 30.5 - i * 0.45), twin = i > 11 && i % 5 === 2 && !g[i - 1].twin, mv = !twin && i > 6 && r() < Math.min(0.55, 0.2 + i * 0.012) ? { a: 4 + r() * Math.min(6, 2 + i * 0.12), w: 1.6 + r() * 1.1, p: r() * 6 } : null, m = (mv ? mv.a : 0) + 7 + gap / 2, j = twin ? 8 : Math.min(32, 17 + i * 1.2);
    // De una botella a la siguiente siempre hay un cambio de altura que obliga a corregir
    let d = (r() < 0.5 ? -1 : 1) * j * (twin ? r() : 0.35 + r() * 0.65), n = c + d; if (n < m || n > FLOOR - m) n = c - d; n = Math.max(m, Math.min(FLOOR - m, n));
    if (i) x += twin ? 25 : 45 + Math.min(11, i * 0.3); g.push({ i, x, c: n, gap: mv ? gap + 1.5 : gap, mv, twin }); c = n;
  }
  const C = { g }; cache.set(seed, C); if (cache.size > 6) cache.delete(cache.keys().next().value); return C;
}
export const center = (g, t) => g.mv ? g.c + Math.sin(t * g.mv.w + g.mv.p) * g.mv.a : g.c;
export const SHAPE = { NECK: 2.9, BODY: 6.2, NL: 15 };
// a: intento actual (1 a 3) · t: segundos de este intento · g: obstáculos superados
export const newBird = () => ({ a: 1, y: 46, v: 0, t: 0, fly: false, dead: false, g: 0, scores: [], far: 0, st: { flaps: 0 } });
export function stepBird(b, dt, C, ev = () => {}) {
  if (b.dead) { b.v += G * dt; b.y += b.v * dt; return; } if (!b.fly) return;
  b.t += dt; b.v = Math.min(105, b.v + G * dt); b.y += b.v * dt; const X = dist(b.t), { NECK, BODY, NL } = SHAPE;
  if (b.y < R) { b.y = R; b.v = Math.max(0, b.v); }
  while (C.g[b.g].x + NECK < X) { b.g++; ev('gate'); }
  let hit = b.y > FLOOR - R; for (let i = Math.max(0, b.g - 1); i <= b.g + 1; i++) { const g = C.g[i], dx = Math.abs(g.x - X); if (dx > BODY + R) continue; const o = Math.abs(b.y - center(g, b.t)) - g.gap / 2; if (o + R > 0 && dx < NECK + R * 0.72 || o + R > NL && dx < BODY + R * 0.72) hit = true; }
  if (hit) crash(b, ev);
}
export function crash(b, ev = () => {}) { if (b.dead || !b.fly) return; b.dead = true; b.fly = false; b.v = -62; b.scores.push(b.g); b.far = Math.max(b.far, dist(b.t)); ev('crash'); }
export function flap(b, ev = () => {}) { if (b.dead) return; b.fly = true; b.v = FLAP; b.st.flaps++; ev('flap'); }
export function retry(b) { if (b.a >= TRIES) return false; b.a++; b.y = 46; b.v = 0; b.t = 0; b.g = 0; b.dead = false; b.fly = false; return true; }

const num = (v, a, b) => { v = +v; return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : 0; }, max = a => a.length ? Math.max(...a) : 0;
export class FlyCore {
  constructor({ ids, bots = [], seed, startAt, now, emit }) { Object.assign(this, { seed, startAt, now, emit, bots: new Set(bots) }); this.traps = new Map(); this.k = new Map(ids.map(id => [id, { id, y: 46, v: 0, a: 1, t0: 0, t: 0, g: 0, scores: [], far: 0, st: null, end: false, fin: 0 }])); }
  time() { return (this.now() - this.startAt) / 1000; }
  // m = [y, v, intento, inicio del intento en ms desde la salida (0 = esperando), obstáculos, t]
  pos(id, m) { const e = this.k.get(id); if (!e || e.end || !Array.isArray(m)) return; const a = num(m[2], 1, TRIES) | 0; if (a <= e.scores.length) return; e.y = num(m[0], -20, 140); e.v = num(m[1], -200, 200); e.a = a; e.t0 = num(m[3], 0, 2e5) | 0; e.g = num(m[4], 0, 159) | 0; e.t = num(m[5], this.now() - 1000, this.now() + 50); }
  handle(id, m) {
    const e = this.k.get(id); if (!e) return;
    if (m.t === 'p') this.pos(id, m.k);
    else if (m.t === 'crash' && !e.end) { const a = num(m.a, 1, TRIES) | 0; while (e.scores.length < a - 1) e.scores.push(0); if (e.scores.length >= a) return; const g = num(m.g, 0, 159) | 0, d = num(m.d, 0, dist(this.time() + 1)); e.scores.push(d < course(this.seed).g[Math.max(0, g - 1)].x - 2 ? 0 : g); e.far = Math.max(e.far, d); e.st = m.st || null; e.t0 = 0; e.end = a >= TRIES; this.emit({ t: 'fx', f: 'crash', id, a, d: Math.round(d), y: num(m.y, 0, 100), end: e.end }); }
  }
  order() { const b = e => Math.max(max(e.scores), e.end ? 0 : e.g); return [...this.k.values()].sort((x, y) => b(y) - b(x) || y.far - x.far || y.scores.reduce((a, c) => a + c, 0) - x.scores.reduce((a, c) => a + c, 0)); }
  snap() { return { t: 's', T: this.now(), k: [...this.k.values()].map(e => [e.id, +e.y.toFixed(1), Math.round(e.v), e.end ? 0 : e.a, e.t0, e.t]) }; }
  over(now, live) {
    const t = this.time(), hum = this.k.size > this.bots.size, L = [...this.k.values()].filter(e => !e.end && (!hum || !this.bots.has(e.id)) && (this.bots.has(e.id) || live(e.id)));
    if (t > LIMIT + 1.5) return true; if (!L.length) { this.doneAt ||= now + 2600; return now > this.doneAt; } this.doneAt = 0; return false;
  }
  result() {
    const st = (e, k) => +(e.st && e.st[k]) || 0, zero = e => e.scores.filter(s => !s).length;
    return { rows: this.order().map(e => { const b = Math.max(max(e.scores), e.end ? 0 : e.g); return { id: e.id, ok: e.scores.length > 0 || e.g > 0, n: b, txt: `${b} ${b === 1 ? 'obstáculo' : 'obstáculos'}`, tries: e.scores }; }), last: 'Despegó tres veces, que ya es algo',
      pool: [['Colibrí', '# aleteos', e => st(e, 'flaps'), 30], ['De menos a más', 'Mejoró # obstáculos del primer intento al último', e => e.scores.length === TRIES ? e.scores[2] - e.scores[0] : 0, 3], ['Se vino abajo', 'Hizo # menos en el último que en el primero', e => e.scores.length === TRIES ? e.scores[0] - e.scores[2] : 0, 3], ['Cero patatero', 'Despegues sin pasar ni una botella: #', zero, 1], ['Reloj suizo', '# obstáculos sumando los tres intentos', e => e.scores.reduce((a, c) => a + c, 0), 10]] };
  }
}
// Bots con distinta puntería
export class FlyBots {
  constructor(seed, ids, { now, startAt, send }) { this.C = course(seed); this.now = now; this.startAt = startAt; this.send = send; this.b = ids.map(({ id }, i) => ({ id, k: newBird(), t0: 0, wait: 0.2 + Math.random() * 1.2, err: 0, et: 0, cd: 0, skill: (i * 0.618 + Math.random() * 0.35) % 1 })); }
  fx() {}
  step(dt) {
    const t = (this.now() - this.startAt) / 1000; if (t < 0) return;
    for (const b of this.b) {
      const k = b.k; if (k.end) continue; if (t > LIMIT && k.fly) crash(k, () => this.crash(b));
      if (k.dead || !k.fly) { if (k.dead) stepBird(k, dt, this.C); if ((b.wait -= dt) > 0 || t > LIMIT) continue; if (k.dead && !retry(k)) { k.end = true; continue; } flap(k); b.t0 = Math.round(t * 1000); }
      stepBird(k, dt, this.C, e => { if (e === 'crash') this.crash(b); }); if (!k.fly) continue;
      if ((b.et -= dt) < 0) { b.et = 0.35 + Math.random() * 0.6; b.err = (Math.random() - 0.5) * (5.5 + k.g * 0.42) * (2.1 - 1.35 * b.skill); }
      const g = this.C.g[k.g], X = dist(k.t), aim = center(g, k.t + 0.08) + 4.6 + b.err; b.cd -= dt; if (k.y > aim && k.v > -14 && b.cd <= 0 && (g.x - X < 40 || k.y > 52)) { flap(k); b.cd = 0.1; }
    }
  }
  crash(b) { b.wait = 1.5 + Math.random(); this.send(b.id, { t: 'crash', a: b.k.a, g: b.k.scores.at(-1), d: Math.round(dist(b.k.t) * 10) / 10, y: Math.round(b.k.y), st: b.k.st }); }
  pack() { const t = Math.round(this.now()); return this.b.filter(b => !b.k.end && !b.k.dead).map(({ id, k, t0 }) => [id, +k.y.toFixed(1), Math.round(k.v), k.a, k.fly ? Math.max(1, t0) : 0, k.g, t]); }
}
