// ¡Que viene el Tió!: carrera de tres carriles, siempre recta y sin tiempo. Cada vez va más deprisa y hay menos hueco; gana quien llegue más lejos antes de que le atrape.
// s: metros recorridos · x: a los lados · y: altura. Velocidad y dificultad dependen solo de s: el mismo sitio es igual de difícil para todo el mundo.
export const LANE = 2.4, TOP = 2.3, RAMP = 5.5, G = 27, JUMP = 9.5, SLIDE = 0.62, SLED = 3.2, SKY = 4.4, END = 9000, DOWN = 1.2, MAG = 8, CAP = 330;
const V0 = 14, VK = 0.6;
// Sin caerse: 26 m/s al minuto, 39 a los dos y 51 a los tres
export const cruise = s => Math.sqrt(V0 * V0 + Math.max(0, s) / 2.4);
// Los saltos y los cambios de carril también se aceleran, para que siempre exista un camino
export const tempo = s => Math.pow(cruise(s) / V0, 0.6);
// Segundos entre un obstáculo y el siguiente: 1,3 al salir, 0,8 al minuto, 0,45 a los dos y 0,33 a los tres
export const hueco = s => 0.3 + Math.exp(-s / 1700);
// Tras una caída, segundos que el Tió te pisa los talones: si vuelves a caer, te atrapa. Al principio perdona. Al final ya no se despega
// Cascabeles para el siguiente trineo: cada vuelo cuesta más que el anterior
export const faltan = r => 40 + 25 * r.st.vue;
export const acoso = s => s < 350 ? 2 : 10 + 60 * cl(s / 3100, 0, 1) ** 2;
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const THEMES = ['pueblo', 'bosque', 'dulces'];
const cache = new Map();
export function course(seed) {
  if (cache.has(seed)) return cache.get(seed);
  const r = rng(seed), segs = [], o = [], b = [], p = [], pick = (...a) => a[r() * a.length | 0], mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Tramos: solo cambian el decorado, la calle no gira nunca
  { let q = 0; const t0 = r() * 3 | 0; while (q < END + 400) { const L = Math.round(150 + r() * 50); segs.push({ i: segs.length, s: q, L, e: q + L, th: THEMES[segs.length ? (t0 + segs.length) % 3 : 0] }); q += L; } }
  let res = { l: -1, a: 0, f: 0 }; // carril por el que viene un tren
  const ob = (k, l, s, len = 0.9, e = {}) => (res.l === l && s < res.f && s + len > res.a) || o.push({ k, l, s, len, v: r() * 8 | 0, ...e }), bell = (s, l, y = 0.9) => b.push({ s, l, y });
  const line = (s0, s1, l, y) => { for (let s = s0; s <= s1; s += 2.4) bell(s, l, typeof y === 'function' ? y(s) : y); };
  let last = '', np = 150, s = 52, safe = 1;
  while (s < END) {
    const v = cruise(s), air = 2 * JUMP / G / tempo(s), hard = Math.min(1, s / 1300), h2 = cl((s - 1100) / 2600, 0, 1), big = v / 18, gap = v * hueco(s), arc = (c, l) => { const w = v * air * 0.43; for (let i = -2; i <= 2; i++) bell(c + i * w / 2, l, 0.9 + 1.5 * (1 - (i / 2.4) ** 2)); };
    const W = [['salto', 3], ['agacha', 2.6], ['mezcla', 4 + 3 * hard + 3 * h2]]; if (s > 130) W.push(['trenes', 3.4]); if (s > 260) W.push(['rampa', 4.4 - 2.4 * h2]); if (s > 380) W.push(['viene', 4]);
    let k = 'salto'; if (s < 60) k = 'mezcla'; else { const q = W.filter(w => w[0] !== last), T = q.reduce((a, w) => a + w[1], 0); let u = r() * T; for (const w of q) if ((u -= w[1]) < 0) { k = w[0]; break; } } last = k; let len = 1; const [A, B, D] = mix([0, 1, 2]);
    if (k === 'salto' || k === 'agacha') { const c = k === 'salto' ? 'bajo' : 'alto', two = r() < h2 * 0.75, one = r() < hard * 0.7; for (let l = 0; l < 3; l++) ob((l === A && one) || (l === D && two) ? 'bloque' : c, l, s); safe = B; if (c === 'bajo') arc(s, B); else line(s - 4, s + 4, B, 0.6); }
    else if (k === 'mezcla') { ob('bloque', A, s); if (r() < 0.45 + hard * 0.5) ob(r() < h2 * 0.6 ? 'bloque' : pick('bloque', 'bajo', 'alto'), B, s); const c = r() < hard * 0.55 + h2 * 0.4 ? pick('bajo', 'alto') : ''; if (c) ob(c, D, s); safe = D; if (c === 'bajo') arc(s, D); else line(s - 6, s + 6, D, c ? 0.6 : 0.9); }
    else if (k === 'trenes') { len = (16 + r() * 16) * big; ob('tren', A, s, len); ob('tren', B, s + r() * 5, len - 5); safe = D; if (r() < 0.35 + hard * 0.4 && len > v * 1.1) { const c = pick('bajo', 'alto'); ob(c, D, s + len * 0.62); line(s + 1, s + len * 0.62 - v * 0.3, D, 0.9); if (c === 'bajo') arc(s + len * 0.62, D); } else line(s + 1, s + len - 2, D, 0.9); }
    else if (k === 'rampa') { const L1 = (19 + r() * 7) * big, hop = v * air * 0.6, L2 = (14 + r() * 6) * big; ob('tren', A, s, L1, { rampa: true }); ob('tren', B, s + 1, L1 - 2); ob(r() < 0.5 ? 'bloque' : 'bajo', D, s + 3); line(s + RAMP + 1, s + L1 - 1, A, TOP + 0.9); safe = A; ob('tren', A, s + L1 + hop, L2); for (let i = 0; i < 4; i++) bell(s + L1 + hop * (i + 0.5) / 4, A, TOP + 2.3); line(s + L1 + hop + 2, s + L1 + hop + L2 - 1, A, TOP + 0.9); len = L1 + hop + L2 + v * 0.35; }
    else { const L = 15; ob('tren', A, s, L, { mv: true }); if (r() < hard) ob('tren', B, s + 2 + r() * 6, L); else ob(pick('bloque', 'bajo'), B, s + 2); safe = D; line(s - 8, s + 10, D, 0.9); len = 12; res = { l: A, a: s, f: s + L + 70 * VK + 4 }; }
    s += len; if (s > np) { p.push({ s: s + gap * 0.5, l: safe, k: p.length % 2 ? 'iman' : 'escudo' }); np = s + 260 + s * 0.12 + r() * 80; } s += gap;
  }
  // Un tren que viene de frente necesita su carril libre por detrás; si no, se queda parado
  for (const q of o) if (q.mv) { const f = q.s + q.len + 70 * VK + 4; if (o.some(w => w !== q && w.l === q.l && w.s < f && w.s + w.len > q.s)) q.mv = false; }
  o.sort((a, c) => a.s - c.s); o.forEach((q, i) => q.i = i); const ps = new Set(p.map(q => q.l + ':' + Math.round(q.s / 3))); const bb = b.filter(q => !ps.has(q.l + ':' + Math.round(q.s / 3)) && !o.some(w => w.l === q.l && w.k === 'bloque' && Math.abs(w.s - q.s) < 1.6) && (q.y < TOP + 0.5 || o.some(w => w.l === q.l && w.k === 'tren' && w.s - 12 < q.s && w.s + w.len > q.s))).sort((a, c) => a.s - c.s); bb.forEach((q, i) => q.i = i); p.forEach((q, i) => q.i = i);
  const C = { seed, segs, o, b: bb, p }; cache.set(seed, C); if (cache.size > 6) cache.delete(cache.keys().next().value); return C;
}
export const segAt = (C, s) => { let i = Math.min(C.segs.length - 1, Math.max(0, s / 150 | 0)); while (i > 0 && C.segs[i].s > s) i--; while (i < C.segs.length - 1 && C.segs[i].e <= s) i++; return C.segs[i]; };
// De recorrido a mundo: siempre recto
export function place(C, s, x, out = {}) { out.x = x; out.z = -s; out.a = 0; return out; }
// Principio de un obstáculo visto por quien está en s: los trenes en marcha se acercan
export const front = (o, s) => o.mv ? o.s + VK * cl(o.s - s, -60, 70) : o.s;
const topAt = (o, s, f) => o.rampa ? cl((s - f) / RAMP, 0, 1) * TOP : TOP;

export const newRunner = () => ({ s: 0, l: 1, pl: 1, x: 0, y: 0, vy: 0, v: 0, air: false, co: 0, ju: 0, sl: 0, sd: false, dn: 0, inv: 0, stum: 0, fly: 0, mag: 0, sh: false, bar: 0, cz: 0, out: false, oi: 0, bi: 0, got: new Set(), hit: -1, clean: 0, st: { cas: 0, sal: 0, des: 0, gol: 0, tro: 0, tec: 0, lim: 0, vue: 0 } });
export const near = x => cl(Math.round(x / LANE) + 1, 0, 2);
export function input(r, a, C, ev = () => {}) {
  if (r.dn > 0 || r.out) return;
  if (a === 'l' || a === 'r') {
    const n = r.l + (a === 'l' ? -1 : 1); if (n < 0 || n > 2) { ev('borde'); return; } r.pl = r.l; r.l = n; ev('lado');
  } else if (a === 'u') { if (r.fly > 0) return; if (!r.air || r.co > 0) jump(r, ev); else r.ju = 0.14; }
  else if (r.fly <= 0) { if (r.air) { r.vy = Math.min(r.vy, -20 * tempo(r.s)); r.sd = true; } else { r.sl = SLIDE / tempo(r.s); r.st.des++; ev('agacha'); } }
}
function jump(r, ev) { r.vy = JUMP * tempo(r.s); r.air = true; r.co = 0; r.ju = 0; r.sl = 0; r.sd = false; r.st.sal++; ev('salto'); }
function crash(r, C, ev, why) {
  if (r.sh) { r.sh = false; r.inv = 1.4; ev('escudo'); return; }
  r.dn = DOWN; r.v = 0; r.vy = 0; r.sl = 0; r.stum = 0; r.st.gol++; r.st.lim = Math.max(r.st.lim, r.clean); r.clean = 0; r.why = why; if (r.cz > 0) { r.out = true; r.dn = 0; ev('golpe'); ev('cazado'); return; } r.cz = acoso(r.s) + DOWN; ev('golpe');
}
const solid = (o, r, f) => { const s = r.s, h = o.k === 'tren' ? topAt(o, s, f) : 0; return s + 0.35 > f && s - 0.25 < f + o.len && (o.k === 'tren' ? r.y < h - 0.55 : o.k === 'bajo' ? r.y < 0.62 : o.k === 'alto' ? r.sl <= 0 && r.y < 2.1 : r.y < 2); };
export function step(r, dt, t, C, ev = () => {}) {
  if (r.out) return; if (r.cz > 0 && (r.cz -= dt) <= 0) { r.cz = 0; ev('libre'); }
  if (r.dn > 0) { r.y = Math.max(0, r.y - 9 * dt); if ((r.dn -= dt) <= 0) { // Arriba otra vez, por el carril más despejado
    r.dn = 0; const L = [1, 0, 2].map(l => { const w = C.o.find(o => o.l === l && (o.k === 'tren' || o.k === 'bloque') && front(o, r.s) + o.len > r.s - 0.3); return [w ? Math.max(0, front(w, r.s) - r.s) : 99, l]; }).sort((a, b) => b[0] - a[0]); r.l = r.pl = L[0][1]; r.x = (r.l - 1) * LANE; r.y = 0; r.air = false; r.v = 9; r.inv = 1.7; ev('arriba'); } return; }
  const K = tempo(r.s), fl = r.fly > 0, tg = cruise(r.s) * (fl ? 1.5 : 1) * (r.stum > 4.3 ? 0.72 : 1), ps = r.s; r.v += cl(tg - r.v, -34 * dt, (fl ? 30 : 7.5 * K * K) * dt); r.s += r.v * dt; r.clean += dt;
  if (r.s >= END) { r.out = true; r.why = 'meta'; ev('meta'); return; }
  const tx = (r.l - 1) * LANE, dx = tx - r.x; r.x += cl(dx, -15.5 * K * dt, 15.5 * K * dt); const ln = near(r.x); r.sl = Math.max(0, r.sl - dt); r.inv = Math.max(0, r.inv - dt); r.stum = Math.max(0, r.stum - dt); r.mag = Math.max(0, r.mag - dt); r.ju = Math.max(0, r.ju - dt); r.co = Math.max(0, r.co - dt);
  while (r.oi < C.o.length && C.o[r.oi].s + 62 < r.s) r.oi++;
  let gr = 0, bad = null, side = false; for (let i = r.oi; i < C.o.length; i++) { const o = C.o[i]; if (o.s > r.s + 3) break; if (o.l !== ln) continue; const f = front(o, r.s); if (o.k === 'tren' && r.s + 0.35 > f && r.s - 0.25 < f + o.len) { const h = topAt(o, r.s, f); if (r.y >= h - 0.55) gr = Math.max(gr, h); } if (solid(o, r, f)) { bad = o; side = ps + 0.35 > front(o, ps) + 0.05; } }
  if (fl) { r.y += (SKY - r.y) * Math.min(1, dt * 6); r.vy = 0; r.air = true; if ((r.fly -= dt) <= 0) { r.fly = 0; r.inv = 1.6; ev('baja'); } }
  else {
    if (bad) { if (r.inv > 0) r.inv = Math.max(r.inv, 0.06); else if (side && r.l !== r.pl && Math.abs(dx) > 0.02) { r.l = r.pl; if (r.stum > 0) { crash(r, C, ev, bad.k); r.hit = bad.i; return; } r.stum = 5; r.st.tro++; r.x = cl(r.x, (r.l - 1) * LANE - LANE * 0.48, (r.l - 1) * LANE + LANE * 0.48); ev('tropiezo'); } else { r.hit = bad.i; crash(r, C, ev, bad.k); return; } }
    if (!r.air) { if (r.y > gr + 0.3) { r.air = true; r.vy = 0; r.co = 0.09; } else r.y = gr; }
    if (r.air) { r.vy -= G * K * K * dt; r.y += r.vy * dt; if (r.y <= gr && r.vy <= 0) { r.y = gr; r.air = false; r.vy = 0; ev('cae'); if (r.sd) { r.sd = false; r.sl = SLIDE / K; r.st.des++; ev('agacha'); } else if (r.ju > 0) jump(r, ev); } }
    if (gr > 1.5 && !r.air) r.st.tec += dt;
  }
  if (Math.abs(dx) < 0.02) r.pl = r.l;
  // Cascabeles y regalos
  while (r.bi < C.b.length && C.b[r.bi].s < r.s - 2) r.bi++;
  const reach = r.mag > 0 ? 11 : 0.75; for (let i = r.bi; i < C.b.length; i++) { const b = C.b[i]; if (b.s > r.s + reach) break; if (r.got.has(i)) continue; if (r.mag > 0 ? b.y < r.y + 3.4 : Math.abs(b.s - r.s) < 0.75 && Math.abs((b.l - 1) * LANE - r.x) < 1.15 && b.y - r.y > -0.7 && b.y - r.y < 2.3) { r.got.add(i); r.st.cas++; if (!fl) r.bar++; ev('cascabel', b); if (r.bar >= faltan(r) && !fl) { r.bar = 0; r.fly = SLED; r.sl = 0; r.stum = 0; r.st.vue++; ev('trineo'); } } }
  for (const q of C.p) { if (q.s > r.s + 1) break; if (q.s < r.s - 1 || r.got.has('p' + q.i)) continue; if (Math.abs((q.l - 1) * LANE - r.x) < 1.2 && r.y < 1.6) { r.got.add('p' + q.i); if (q.k === 'iman') r.mag = MAG; else r.sh = true; ev(q.k === 'iman' ? 'iman' : 'escudar', q); } }
}
export const stateOf = r => r.out ? 7 : r.dn > 0 ? 4 : r.fly > 0 ? 3 : r.sl > 0 ? 2 : r.air ? 1 : 0;

// ---------- Servidor ----------
const num = (v, a, b) => { v = +v; return Number.isFinite(v) ? cl(v, a, b) : 0; };
export const metros = s => Math.floor(s).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' m';
export class RunCore {
  constructor({ ids, bots = [], seed, startAt, now, emit }) { Object.assign(this, { seed, startAt, now, emit, bots: new Set(bots) }); this.traps = new Map(); this.k = new Map(ids.map(id => [id, { id, s: 0, x: 0, y: 0, a: 0, v: 0, t: 0, st: null, fin: 0 }])); }
  time() { return (this.now() - this.startAt) / 1000; }
  // m = [s, x, y, estado, velocidad, t]
  pos(id, m) { const e = this.k.get(id); if (!e || e.fin || !Array.isArray(m)) return; const s = num(m[0], 0, END), t = Math.max(0, this.time()); e.s = Math.max(e.s, Math.min(s, (14 * t + t * t / 9.6) * 1.7 + 25)); e.x = num(m[1], -4, 4); e.y = num(m[2], 0, 9); e.a = num(m[3], 0, 4) | 0; e.v = num(m[4], 0, 75); e.t = num(m[5], this.now() - 1000, this.now() + 50); e.seen = this.now(); }
  handle(id, m) {
    const e = this.k.get(id); if (!e) return; if (m.t === 'p') this.pos(id, m.k);
    else if (m.t === 'golpe') { if (!e.fin && this.now() - (e.lg || 0) > 900) { e.lg = this.now(); this.emit({ t: 'fx', f: 'golpe', id, k: ['tren', 'bajo', 'alto', 'bloque'].includes(m.k) ? m.k : 'bajo' }); } }
    else if (m.t === 'fin' && !e.fin && this.time() > 2) { this.pos(id, [m.s, e.x, 0, 4, 0, this.now()]); e.st = m.st && typeof m.st === 'object' ? m.st : null; e.fin = this.now(); e.a = 7; this.emit({ t: 'fx', f: 'cazado', id, s: Math.floor(e.s) }); }
  }
  order() { return [...this.k.values()].sort((a, b) => b.s - a.s); }
  snap() { return { t: 's', T: this.now(), k: [...this.k.values()].map(e => [e.id, +e.s.toFixed(1), +e.x.toFixed(1), +e.y.toFixed(1), e.a, Math.round(e.v), e.t]) }; }
  // Acaba cuando el Tió ha atrapado a todo el mundo. No se espera a quien se ha ido o tiene el móvil bloqueado
  over(now, live) { const t = this.time(); if (t < 3) return false; if (t > CAP) return true; if ([...this.k.values()].some(e => !e.fin && live(e.id) && now - (e.seen || this.startAt) < 12000)) { this.doneAt = 0; return false; } this.doneAt ||= now + 3500; return now > this.doneAt; }
  result() {
    const st = (e, k) => Math.floor(num(e.st && e.st[k], 0, 9999));
    return { rows: this.order().map(e => ({ id: e.id, ok: e.s > 15, txt: metros(e.s), m: Math.floor(e.s) })), last: 'El Tió ya le llama por su nombre',
      pool: [['Sonajero', '# cascabeles recogidos', e => st(e, 'cas'), 40], ['Buñuelo de viento', 'Se estampó # veces', e => st(e, 'gol'), 3], ['Canguro', '# saltos', e => st(e, 'sal'), 25], ['Friegasuelos', 'Se tiró al suelo # veces', e => st(e, 'des'), 18], ['Intocable', '# segundos seguidos sin caerse', e => st(e, 'lim'), 30], ['Polizón', '# segundos por el techo de los trenes', e => st(e, 'tec'), 6], ['Coscorrones', '# tropiezos de lado', e => st(e, 'tro'), 3], ['Reno titular', '# viajes en trineo', e => st(e, 'vue'), 4]] };
  }
}
// ---------- Rivales de mentira ----------
export function think(b, C, t) {
  const r = b.r; if (r.out || r.dn > 0 || r.fly > 0 || (b.z || 0) > t) return; const v = Math.max(8, r.v), q = 1 / tempo(r.s), go = a => { input(r, a, C); b.z = t + (b.rest || 0); };
  const roof = r.y > 1.7, info = [0, 1, 2].map(l => { let hard = 60, soft = 0, now = false, dn = 60; for (let i = r.oi; i < C.o.length; i++) { const o = C.o[i]; if (o.s > r.s + 62) break; if (o.l !== l) continue; const f = front(o, r.s), f1 = f + o.len; if (f1 < r.s - 0.4) continue; if (o.k === 'tren' && o.rampa && f > r.s) { soft -= 3; continue; } const ok = o.k === 'tren' && roof && f - r.s < v * 0.75 * q; if (!ok && !(roof && o.k !== 'tren')) { dn = Math.min(dn, f - r.s); if (f < r.s + v * 0.24 * q + 0.6) now = true; } if (ok) continue; if (o.k === 'tren' && r.s > f && r.y >= topAt(o, r.s, f) - 0.6) continue; if (o.k === 'tren' || o.k === 'bloque') { hard = Math.min(hard, Math.max(0, f - r.s) / (o.mv ? 1.6 : 1)); break; } soft += 1; } return { hard, soft, now, dn }; });
  const val = l => info[l].hard - info[l].soft * 2.5 - Math.abs(l - r.l) * 4; let best = r.l; for (let l = 0; l < 3; l++) if (val(l) > val(best) + 3) best = l;
  if (best !== r.l && Math.abs(r.x - (r.l - 1) * LANE) < 0.3 && !r.air) { const n = r.l + Math.sign(best - r.l); if (!info[n].now && (n === best || info[n].dn > v * 0.5 * q || val(n) > val(r.l) + 3)) { const k = Math.round(r.s / 12); if (b.lk !== k && b.miss(0.12)) b.lk = k; if (b.lk !== k) { go(n < r.l ? 'l' : 'r'); return; } } }
  if (r.air || r.sl > 0) return; for (let i = r.oi; i < C.o.length; i++) { const o = C.o[i]; if (o.s > r.s + 32) break; if (o.l !== r.l) continue; const f = front(o, r.s), d = f - r.s; if (o.k === 'tren') { if (roof && d <= 0 && d + o.len > 0 && d + o.len < 1.3 && C.o.some(q => q.k === 'tren' && !q.mv && q.l === o.l && q.s > o.s + o.len && q.s - o.s - o.len < v * 0.6 * q)) { go('u'); return; } continue; } if (d < 0 || roof || b.skip === o.i) continue; if (o.k === 'bajo' && d < v * 0.24 * q || o.k === 'alto' && d < v * 0.2 * q) { if (b.miss(0.2)) { b.skip = o.i; continue; } go(o.k === 'bajo' ? 'u' : 'd'); return; } }
}
export class RunBots {
  constructor(seed, ids, { now, startAt, send, skill }) { this.C = course(seed); this.now = now; this.startAt = startAt; this.send = send; this.b = ids.map(({ id }, i) => { const b = { id, r: newRunner(), skill: skill ?? 0.25 + 0.7 * ((i * 0.618 + Math.random() * 0.3) % 1) }; b.r.l = b.r.pl = i % 3; b.r.x = (b.r.l - 1) * LANE; b.miss = k => Math.random() < (1 - b.skill) * k; b.rest = b.skill >= 1 ? 0 : 0.2 + (1 - b.skill) * 0.2; return b; }); }
  step(dt) { const t = (this.now() - this.startAt) / 1000; if (t < 0) return; for (const b of this.b) { if (b.end) continue; if (b.r.out) { b.end = true; b.r.st.lim = Math.max(b.r.st.lim, b.r.clean); this.send(b.id, { t: 'fin', s: b.r.s, st: b.r.st }); continue; } think(b, this.C, t); step(b.r, dt, t, this.C, e => { if (e === 'golpe') this.send(b.id, { t: 'golpe', k: b.r.why }); }); } }
  pack() { const t = Math.round(this.now()); return this.b.filter(b => !b.end).map(({ id, r }) => [id, +r.s.toFixed(1), +r.x.toFixed(1), +r.y.toFixed(1), stateOf(r), Math.round(r.v), t]); }
}
