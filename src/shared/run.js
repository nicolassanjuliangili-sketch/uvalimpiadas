// ¡Que viene el Tió!: carrera de tres carriles con esquinas. 90 segundos, el mismo recorrido para todos y gana quien llegue más lejos.
// s: metros recorridos · x: a los lados · y: altura. Todo lo que se mueve depende solo de s, así cada móvil simula lo suyo.
export const LIMIT = 90, LANE = 2.4, R = 6, TOP = 2.3, RAMP = 5.5, G = 27, JUMP = 9.5, SLIDE = 0.62, BELLS = 40, SLED = 3.2, SKY = 4.4, END = 3300, DOWN = 1.35;
const V0 = 14, V1 = 24.5, TC = 40, VK = 0.6;
export const cruise = t => V0 + (V1 - V0) * (1 - Math.exp(-Math.max(0, t) / TC));
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const THEMES = ['pueblo', 'bosque', 'dulces'];
const cache = new Map();
export function course(seed) {
  if (cache.has(seed)) return cache.get(seed);
  const r = rng(seed), segs = [], o = [], b = [], p = [], pick = (...a) => a[r() * a.length | 0], mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Tramos rectos: nunca se gira dos veces hacia el mismo lado, así la calle no se cruza consigo misma
  { let s = 0, h = 0, x = 0, z = 0; const t0 = r() * 3 | 0; while (s < END) { const L = Math.round((segs.length ? 118 : 150) + r() * 60), d = h ? -h : r() < 0.5 ? -1 : 1, a = h * Math.PI / 2; segs.push({ i: segs.length, s, L, e: s + L, h, a, x, z, d, th: THEMES[segs.length ? (t0 + segs.length) % 3 : 0] }); x += Math.sin(a) * L; z -= Math.cos(a) * L; s += L; h += d; } }
  const vs = s => { let t = 0, q = 0; while (q < s) { q += cruise(t); t++; } return cruise(t); };
  let res = { l: -1, a: 0, f: 0 }; // carril por el que viene un tren
  const ob = (k, l, s, len = 0.9, e = {}) => (res.l === l && s < res.f && s + len > res.a) || o.push({ k, l, s, len, v: r() * 8 | 0, ...e }), bell = (s, l, y = 0.9) => b.push({ s, l, y });
  const line = (s0, s1, l, y) => { for (let s = s0; s <= s1; s += 2.4) bell(s, l, typeof y === 'function' ? y(s) : y); };
  let last = '', np = 210;
  for (const g of segs) {
    let s = g.s + (g.i ? 21 : 52), n = 0; const end = g.e - 30; let safe = 1;
    while (s < end) {
      const v = vs(s), hard = Math.min(1, s / 1300), gap = v * (1.32 - 0.36 * hard), room = end - s, arc = (c, l) => { const w = v * 0.3; for (let i = -2; i <= 2; i++) bell(c + i * w / 2, l, 0.9 + 1.5 * (1 - (i / 2.4) ** 2)); };
      const W = [['salto', 3], ['agacha', 2.6], ['mezcla', 4 + 3 * hard]]; if (s > 130 && room > 34) W.push(['trenes', 3.4]); if (s > 260 && room > 62) W.push(['rampa', 4.4]); if (s > 380 && room > 72) W.push(['viene', 4]);
      let k = 'salto'; if (s < 60) k = 'mezcla'; else { const q = W.filter(w => w[0] !== last), T = q.reduce((a, w) => a + w[1], 0); let u = r() * T; for (const w of q) if ((u -= w[1]) < 0) { k = w[0]; break; } } last = k; let len = 1; const [A, B, D] = mix([0, 1, 2]);
      if (k === 'salto') { for (let l = 0; l < 3; l++) ob(l === A && r() < hard * 0.7 ? 'bloque' : 'bajo', l, s); safe = B; arc(s, B); }
      else if (k === 'agacha') { for (let l = 0; l < 3; l++) ob(l === A && r() < hard * 0.7 ? 'bloque' : 'alto', l, s); safe = B; line(s - 4, s + 4, B, 0.6); }
      else if (k === 'mezcla') { ob('bloque', A, s); if (r() < 0.45 + hard * 0.5) ob(pick('bloque', 'bajo', 'alto'), B, s); const c = r() < hard * 0.55 ? pick('bajo', 'alto') : ''; if (c) ob(c, D, s); safe = D; if (c === 'bajo') arc(s, D); else line(s - 6, s + 6, D, c ? 0.6 : 0.9); }
      else if (k === 'trenes') { len = Math.min(room - 4, 16 + r() * 16); ob('tren', A, s, len); ob('tren', B, s + r() * 5, len - 5); safe = D; if (r() < 0.35 + hard * 0.4 && len > v * 1.1) { const c = pick('bajo', 'alto'); ob(c, D, s + len * 0.62); line(s + 1, s + len * 0.62 - v * 0.3, D, 0.9); if (c === 'bajo') arc(s + len * 0.62, D); } else line(s + 1, s + len - 2, D, 0.9); }
      else if (k === 'rampa') { const L1 = 19 + r() * 7, hop = v * 0.42, L2 = 14 + r() * 6; ob('tren', A, s, L1, { rampa: true }); ob('tren', B, s + 1, L1 - 2); ob(r() < 0.5 ? 'bloque' : 'bajo', D, s + 3); line(s + RAMP + 1, s + L1 - 1, A, TOP + 0.9); safe = A; len = L1; if (room > L1 + hop + L2 + 6) { ob('tren', A, s + L1 + hop, L2); for (let i = 0; i < 4; i++) bell(s + L1 + hop * (i + 0.5) / 4, A, TOP + 2.3); line(s + L1 + hop + 2, s + L1 + hop + L2 - 1, A, TOP + 0.9); len += hop + L2; } len += v * 0.35; }
      else { const L = 15; ob('tren', A, s, L, { mv: true }); if (r() < hard) ob('tren', B, s + 2 + r() * 6, L); else ob(pick('bloque', 'bajo'), B, s + 2); safe = D; line(s - 8, s + 10, D, 0.9); len = 12; res = { l: A, a: s, f: s + L + 70 * VK + 4 }; }
      s += len; if (s > np && s + gap < end) { p.push({ s: s + gap * 0.5, l: safe, k: p.length % 2 ? 'iman' : 'escudo' }); np = s + 300 + r() * 80; } s += gap; n++;
    }
    // Cascabeles que llevan hasta la curva
    if (g.e - 12 > g.s + 30) line(g.e - 24, g.e - 12, 1, 0.9);
  }
  // Un tren que viene de frente necesita su carril libre por detrás; si no, se queda parado
  for (const q of o) if (q.mv) { const f = q.s + q.len + 70 * VK + 4; if (o.some(w => w !== q && w.l === q.l && w.s < f && w.s + w.len > q.s) || segs.some(g => g.e > q.s && g.e - 5 < f)) q.mv = false; }
  o.sort((a, c) => a.s - c.s); o.forEach((q, i) => q.i = i); const ps = new Set(p.map(q => q.l + ':' + Math.round(q.s / 3))); const bb = b.filter(q => !ps.has(q.l + ':' + Math.round(q.s / 3)) && !o.some(w => w.l === q.l && w.k === 'bloque' && Math.abs(w.s - q.s) < 1.6) && (q.y < TOP + 0.5 || o.some(w => w.l === q.l && w.k === 'tren' && w.s - 12 < q.s && w.s + w.len > q.s))).sort((a, c) => a.s - c.s); bb.forEach((q, i) => q.i = i); p.forEach((q, i) => q.i = i);
  const C = { seed, segs, o, b: bb, p }; cache.set(seed, C); if (cache.size > 6) cache.delete(cache.keys().next().value); return C;
}
export const segAt = (C, s) => { let i = Math.min(C.segs.length - 1, Math.max(0, s / 150 | 0)); while (i > 0 && C.segs[i].s > s) i--; while (i < C.segs.length - 1 && C.segs[i].e <= s) i++; return C.segs[i]; };
// De recorrido a mundo: x, z y rumbo. En las esquinas se sigue un cuarto de círculo; str: se ha pasado de largo
export function place(C, s, x, out = {}, str = 0) {
  let g = segAt(C, s), c = null; if (str) g = C.segs[str - 1]; else if (s > g.e - R && g.i < C.segs.length - 1) c = g; else if (s < g.s + R && g.i) c = C.segs[g.i - 1];
  if (!c) { const d = s - g.s, S = Math.sin(g.a), K = Math.cos(g.a); out.x = g.x + S * d + K * x; out.z = g.z - K * d + S * x; out.a = g.a; return out; }
  const n = C.segs[c.i + 1], u = (s - c.e + R) / (2 * R) * Math.PI / 2, S = Math.sin(c.a), K = Math.cos(c.a), rr = R - x * c.d, cx = n.x - S * R + K * R * c.d, cz = n.z + K * R + S * R * c.d, q = Math.cos(u) * rr, w = Math.sin(u) * rr;
  out.x = cx - K * c.d * q + S * w; out.z = cz - S * c.d * q - K * w; out.a = c.a + c.d * u; return out;
}
// Principio de un obstáculo visto por quien está en s: los trenes en marcha se acercan
export const front = (o, s) => o.mv ? o.s + VK * cl(o.s - s, -60, 70) : o.s;
const topAt = (o, s, f) => o.rampa ? cl((s - f) / RAMP, 0, 1) * TOP : TOP;

export const newRunner = () => ({ s: 0, l: 1, pl: 1, x: 0, y: 0, vy: 0, v: 0, air: false, co: 0, ju: 0, sl: 0, sd: false, dn: 0, inv: 0, stum: 0, fly: 0, mag: 0, sh: false, bar: 0, tq: false, str: 0, oi: 0, bi: 0, got: new Set(), hit: -1, clean: 0, st: { cas: 0, sal: 0, des: 0, gol: 0, tro: 0, tec: 0, lim: 0, vue: 0 } });
export const near = x => cl(Math.round(x / LANE) + 1, 0, 2);
export function input(r, a, C, ev = () => {}) {
  if (r.dn > 0) return; const g = r.str ? C.segs[r.str - 1] : segAt(C, r.s);
  if (a === 'l' || a === 'r') {
    const d = a === 'l' ? -1 : 1; if (g.i < C.segs.length - 1 && !r.tq && d === g.d && g.e - r.s < Math.max(17, r.v * 0.95)) { r.tq = true; if (r.str) { r.str = 0; } ev('giro'); return; }
    const n = r.l + d; if (n < 0 || n > 2) { ev('borde'); return; } r.pl = r.l; r.l = n; ev('lado');
  } else if (a === 'u') { if (r.fly > 0) return; if (!r.air || r.co > 0) jump(r, ev); else r.ju = 0.14; }
  else if (r.fly <= 0) { if (r.air) { r.vy = Math.min(r.vy, -20); r.sd = true; } else { r.sl = SLIDE; r.st.des++; ev('agacha'); } }
}
function jump(r, ev) { r.vy = JUMP; r.air = true; r.co = 0; r.ju = 0; r.sl = 0; r.sd = false; r.st.sal++; ev('salto'); }
function crash(r, C, ev, why) {
  if (r.sh) { r.sh = false; r.inv = 1.4; if (r.str) { r.str = 0; r.tq = true; } ev('escudo'); return; }
  r.dn = DOWN; r.v = 0; r.vy = 0; r.sl = 0; r.stum = 0; r.st.gol++; r.st.lim = Math.max(r.st.lim, r.clean); r.clean = 0; r.why = why; ev('golpe');
}
const solid = (o, r, f) => { const s = r.s, h = o.k === 'tren' ? topAt(o, s, f) : 0; return s + 0.35 > f && s - 0.25 < f + o.len && (o.k === 'tren' ? r.y < h - 0.55 : o.k === 'bajo' ? r.y < 0.62 : o.k === 'alto' ? r.sl <= 0 && r.y < 2.1 : r.y < 2); };
export function step(r, dt, t, C, ev = () => {}) {
  if (r.dn > 0) { r.y = Math.max(0, r.y - 9 * dt); if ((r.dn -= dt) <= 0) { // Arriba otra vez, por el carril más despejado
    r.dn = 0; if (r.str) { r.s = C.segs[r.str - 1].e + R + 0.5; r.str = 0; r.tq = false; } const L = [1, 0, 2].map(l => { const w = C.o.find(o => o.l === l && (o.k === 'tren' || o.k === 'bloque') && front(o, r.s) + o.len > r.s - 0.3); return [w ? Math.max(0, front(w, r.s) - r.s) : 99, l]; }).sort((a, b) => b[0] - a[0]); r.l = r.pl = L[0][1]; r.x = (r.l - 1) * LANE; r.y = 0; r.air = false; r.v = 9; r.inv = 1.7; ev('arriba'); } return; }
  const fl = r.fly > 0, tg = cruise(t) * (fl ? 1.5 : 1) * (r.stum > 4.3 ? 0.72 : 1), ps = r.s; r.v += cl(tg - r.v, -34 * dt, (fl ? 30 : 7.5) * dt); r.s += r.v * dt; r.clean += dt;
  const sg = r.str ? C.segs[r.str - 1] : segAt(C, ps); // Esquinas
  if (sg.i < C.segs.length - 1) { if (!r.str && !r.tq && ps < sg.e - R && r.s >= sg.e - R) { if (fl || r.inv > 0) { r.tq = true; ev('giro'); } else r.str = sg.i + 1; } if (r.str && r.s > sg.e + 2.9) { r.s = sg.e + 2.9; crash(r, C, ev, 'pared'); return; } if (r.tq && r.s > sg.e) r.tq = false; }
  const tx = (r.l - 1) * LANE, dx = tx - r.x; r.x += cl(dx, -15.5 * dt, 15.5 * dt); const ln = near(r.x); r.sl = Math.max(0, r.sl - dt); r.inv = Math.max(0, r.inv - dt); r.stum = Math.max(0, r.stum - dt); r.mag = Math.max(0, r.mag - dt); r.ju = Math.max(0, r.ju - dt); r.co = Math.max(0, r.co - dt);
  while (r.oi < C.o.length && C.o[r.oi].s + 62 < r.s) r.oi++;
  let gr = 0, bad = null, side = false; for (let i = r.oi; i < C.o.length; i++) { const o = C.o[i]; if (o.s > r.s + 3) break; if (o.l !== ln) continue; const f = front(o, r.s); if (o.k === 'tren' && r.s + 0.35 > f && r.s - 0.25 < f + o.len) { const h = topAt(o, r.s, f); if (r.y >= h - 0.55) gr = Math.max(gr, h); } if (solid(o, r, f)) { bad = o; side = ps + 0.35 > front(o, ps) + 0.05; } }
  if (fl) { r.y += (SKY - r.y) * Math.min(1, dt * 6); r.vy = 0; r.air = true; if ((r.fly -= dt) <= 0) { r.fly = 0; r.inv = 1.6; ev('baja'); } }
  else {
    if (bad) { if (r.inv > 0) r.inv = Math.max(r.inv, 0.06); else if (side && r.l !== r.pl && Math.abs(dx) > 0.02) { r.l = r.pl; if (r.stum > 0) { crash(r, C, ev, bad.k); r.hit = bad.i; return; } r.stum = 5; r.st.tro++; r.x = cl(r.x, (r.l - 1) * LANE - LANE * 0.48, (r.l - 1) * LANE + LANE * 0.48); ev('tropiezo'); } else { r.hit = bad.i; crash(r, C, ev, bad.k); return; } }
    if (!r.air) { if (r.y > gr + 0.3) { r.air = true; r.vy = 0; r.co = 0.09; } else r.y = gr; }
    if (r.air) { r.vy -= G * dt; r.y += r.vy * dt; if (r.y <= gr && r.vy <= 0) { r.y = gr; r.air = false; r.vy = 0; ev('cae'); if (r.sd) { r.sd = false; r.sl = SLIDE; r.st.des++; ev('agacha'); } else if (r.ju > 0) jump(r, ev); } }
    if (gr > 1.5 && !r.air) r.st.tec += dt;
  }
  if (Math.abs(dx) < 0.02) r.pl = r.l;
  // Cascabeles y regalos
  while (r.bi < C.b.length && C.b[r.bi].s < r.s - 2) r.bi++;
  const reach = r.mag > 0 ? 11 : 0.75; for (let i = r.bi; i < C.b.length; i++) { const b = C.b[i]; if (b.s > r.s + reach) break; if (r.got.has(i)) continue; if (r.mag > 0 ? b.y < r.y + 3.4 : Math.abs(b.s - r.s) < 0.75 && Math.abs((b.l - 1) * LANE - r.x) < 1.15 && b.y - r.y > -0.7 && b.y - r.y < 2.3) { r.got.add(i); r.st.cas++; if (!fl) r.bar++; ev('cascabel', b); if (r.bar >= BELLS && !fl) { r.bar = 0; r.fly = SLED; r.sl = 0; r.stum = 0; r.st.vue++; ev('trineo'); } } }
  for (const q of C.p) { if (q.s > r.s + 1) break; if (q.s < r.s - 1 || r.got.has('p' + q.i)) continue; if (Math.abs((q.l - 1) * LANE - r.x) < 1.2 && r.y < 1.6) { r.got.add('p' + q.i); if (q.k === 'iman') r.mag = 7; else r.sh = true; ev(q.k === 'iman' ? 'iman' : 'escudar', q); } }
}
export const stateOf = r => r.dn > 0 ? 4 : r.fly > 0 ? 3 : r.sl > 0 ? 2 : r.air ? 1 : 0;

// ---------- Servidor ----------
const num = (v, a, b) => { v = +v; return Number.isFinite(v) ? cl(v, a, b) : 0; };
export const metros = s => Math.floor(s).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' m';
export class RunCore {
  constructor({ ids, bots = [], seed, startAt, now, emit }) { Object.assign(this, { seed, startAt, now, emit, bots: new Set(bots) }); this.traps = new Map(); this.k = new Map(ids.map(id => [id, { id, s: 0, x: 0, y: 0, a: 0, v: 0, t: 0, st: null, fin: 0 }])); }
  time() { return (this.now() - this.startAt) / 1000; }
  // m = [s, x, y, estado, velocidad, t]
  pos(id, m) { const e = this.k.get(id); if (!e || e.fin || !Array.isArray(m)) return; const s = num(m[0], 0, END); e.s = Math.max(e.s, Math.min(s, 38 * Math.max(0, this.time()) + 25)); e.x = num(m[1], -4, 4); e.y = num(m[2], 0, 9); e.a = num(m[3], 0, 4) | 0; e.v = num(m[4], 0, 45); e.t = num(m[5], this.now() - 1000, this.now() + 50); }
  handle(id, m) {
    const e = this.k.get(id); if (!e) return; if (m.t === 'p') this.pos(id, m.k);
    else if (m.t === 'golpe') { if (!e.fin && this.now() - (e.lg || 0) > 900) { e.lg = this.now(); this.emit({ t: 'fx', f: 'golpe', id, k: ['tren', 'bajo', 'alto', 'bloque', 'pared'].includes(m.k) ? m.k : 'bajo' }); } }
    else if (m.t === 'fin' && !e.fin && this.time() > LIMIT - 1) { this.pos(id, [m.s, e.x, 0, 0, 0, this.now()]); e.st = m.st && typeof m.st === 'object' ? m.st : null; e.fin = this.now(); }
  }
  order() { return [...this.k.values()].sort((a, b) => b.s - a.s); }
  snap() { return { t: 's', T: this.now(), k: [...this.k.values()].map(e => [e.id, +e.s.toFixed(1), +e.x.toFixed(1), +e.y.toFixed(1), e.a, Math.round(e.v), e.t]) }; }
  over(now, live) { const t = this.time(); if (t < LIMIT) return false; if (t > LIMIT + 5) return true; if ([...this.k.values()].some(e => !e.fin && live(e.id))) return false; this.doneAt ||= now + 2200; return now > this.doneAt; }
  result() {
    const st = (e, k) => Math.floor(num(e.st && e.st[k], 0, 9999));
    return { rows: this.order().map(e => ({ id: e.id, ok: e.s > 15, txt: metros(e.s), m: Math.floor(e.s) })), last: 'El Tió ya le llama por su nombre',
      pool: [['Sonajero', '# cascabeles recogidos', e => st(e, 'cas'), 40], ['Buñuelo de viento', 'Se estampó # veces', e => st(e, 'gol'), 4], ['Canguro', '# saltos', e => st(e, 'sal'), 25], ['Friegasuelos', 'Se tiró al suelo # veces', e => st(e, 'des'), 18], ['Intocable', '# segundos seguidos sin caerse', e => st(e, 'lim'), 30], ['Polizón', '# segundos por el techo de los trenes', e => st(e, 'tec'), 6], ['Coscorrones', '# tropiezos de lado', e => st(e, 'tro'), 3], ['Reno titular', '# viajes en trineo', e => st(e, 'vue'), 4]] };
  }
}
// ---------- Rivales de mentira ----------
export function think(b, C, t) {
  const r = b.r; if (r.dn > 0 || r.fly > 0) return; const v = Math.max(8, r.v), g = r.str ? C.segs[r.str - 1] : segAt(C, r.s);
  if (!r.tq && g.i < C.segs.length - 1 && g.e - r.s < v * 0.55 && b.lt !== g.i) { if (b.miss(0.25) ) b.lt = g.i; else input(r, g.d < 0 ? 'l' : 'r', C); return; }
  const roof = r.y > 1.7, info = [0, 1, 2].map(l => { let hard = 60, soft = 0, now = false, dn = 60; for (let i = r.oi; i < C.o.length; i++) { const o = C.o[i]; if (o.s > r.s + 62) break; if (o.l !== l) continue; const f = front(o, r.s), f1 = f + o.len; if (f1 < r.s - 0.4) continue; if (o.k === 'tren' && o.rampa && f > r.s) { soft -= 3; continue; } const ok = o.k === 'tren' && roof && f - r.s < v * 0.75; if (!ok && !(roof && o.k !== 'tren')) { dn = Math.min(dn, f - r.s); if (f < r.s + v * 0.24 + 0.6) now = true; } if (ok) continue; if (o.k === 'tren' && r.s > f && r.y >= topAt(o, r.s, f) - 0.6) continue; if (o.k === 'tren' || o.k === 'bloque') { hard = Math.min(hard, Math.max(0, f - r.s) / (o.mv ? 1.6 : 1)); break; } soft += 1; } return { hard, soft, now, dn }; });
  const val = l => info[l].hard - info[l].soft * 2.5 - Math.abs(l - r.l) * 4; let best = r.l; for (let l = 0; l < 3; l++) if (val(l) > val(best) + 3) best = l;
  if (best !== r.l && Math.abs(r.x - (r.l - 1) * LANE) < 0.3 && !r.air) { const n = r.l + Math.sign(best - r.l); if (!info[n].now && (n === best || info[n].dn > v * 0.5 || val(n) > val(r.l) + 3)) { const k = Math.round(r.s / 12); if (b.lk !== k && b.miss(0.12)) b.lk = k; if (b.lk !== k) { input(r, n < r.l ? 'l' : 'r', C); return; } } }
  if (r.air || r.sl > 0) return; for (let i = r.oi; i < C.o.length; i++) { const o = C.o[i]; if (o.s > r.s + 25) break; if (o.l !== r.l) continue; const f = front(o, r.s), d = f - r.s; if (o.k === 'tren') { if (roof && d <= 0 && d + o.len > 0 && d + o.len < 1.3 && C.o.some(q => q.k === 'tren' && !q.mv && q.l === o.l && q.s > o.s + o.len && q.s - o.s - o.len < v * 0.6)) { input(r, 'u', C); return; } continue; } if (d < 0 || roof || b.skip === o.i) continue; if (o.k === 'bajo' && d < v * 0.24 || o.k === 'alto' && d < v * 0.2) { if (b.miss(0.2)) { b.skip = o.i; continue; } input(r, o.k === 'bajo' ? 'u' : 'd', C); return; } }
  void t;
}
export class RunBots {
  constructor(seed, ids, { now, startAt, send, skill }) { this.C = course(seed); this.now = now; this.startAt = startAt; this.send = send; this.b = ids.map(({ id }, i) => { const b = { id, r: newRunner(), skill: skill ?? 0.25 + 0.7 * ((i * 0.618 + Math.random() * 0.3) % 1) }; b.r.l = b.r.pl = i % 3; b.r.x = (b.r.l - 1) * LANE; b.miss = k => Math.random() < (1 - b.skill) * k; return b; }); }
  step(dt) { const t = (this.now() - this.startAt) / 1000; if (t < 0) return; for (const b of this.b) { if (b.end) continue; if (t >= LIMIT) { b.end = true; b.r.st.lim = Math.max(b.r.st.lim, b.r.clean); this.send(b.id, { t: 'fin', s: b.r.s, st: b.r.st }); continue; } think(b, this.C, t); step(b.r, dt, t, this.C, e => { if (e === 'golpe') this.send(b.id, { t: 'golpe', k: b.r.why }); }); } }
  pack() { const t = Math.round(this.now()); return this.b.filter(b => !b.end).map(({ id, r }) => [id, +r.s.toFixed(1), +r.x.toFixed(1), +r.y.toFixed(1), stateOf(r), Math.round(r.v), t]); }
}
