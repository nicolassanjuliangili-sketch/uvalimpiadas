// Árbitro de una carrera: posiciones, objetos, llegada. Lo usan el servidor y el modo práctica.
import { at, buildTrack, gridSlot, mod, obstAt } from './track.js';
import { F, newKart, stepKart, flags, hurt, boost, rubber } from './kart.js';
import { rollItem } from './items.js';

const num = (v, a, b) => { v = +v; return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : 0; };
export class RaceCore {
  constructor({ ids, bots = [], circuit, mirror, laps, startAt, now, emit }) {
    Object.assign(this, { circuit, mirror, laps, startAt, now, emit });
    this.T = buildTrack(circuit, mirror); this.goal = this.T.L * laps;
    this.k = new Map(); this.traps = new Map(); this.nextId = 1; this.firstFin = 0; this.bots = new Set(bots);
    ids.forEach((id, i) => { const g = gridSlot(i); this.k.set(id, { id, s: g.s, d: g.d, h: 0, v: 0, y: 0, fl: 0, t: 0, fin: 0, best: 0, st: null, hits: 0, slot: i, gone: false }); });
  }
  order() {
    return [...this.k.values()].sort((a, b) => (a.fin && b.fin) ? a.fin - b.fin : a.fin ? -1 : b.fin ? 1 : b.s - a.s);
  }
  // m = [s, d, h, v, flags, t, altura]
  pos(id, m) {
    const e = this.k.get(id); if (!e || !Array.isArray(m)) return;
    e.s = num(m[0], -200, this.goal + 5000); e.d = num(m[1], -12, 12); e.h = num(m[2], -2, 2); e.v = num(m[3], -20, 75); e.fl = num(m[4], 0, 1023) | 0;
    e.t = num(m[5], this.now() - 1000, this.now() + 50); e.y = num(m[6], -60, 60);
  }
  handle(id, m) {
    const e = this.k.get(id); if (!e) return;
    const now = this.now();
    if (m.t === 'p') this.pos(id, m.k);
    else if (m.t === 'use') this.use(e, String(m.i));
    else if (m.t === 'trap') { const tr = this.traps.get(m.id); if (tr) { this.traps.delete(m.id); this.emit({ t: 'fx', f: 'trapgone', id: m.id, to: id }); if (m.ok) this.credit(tr.by, id, 'turron'); } }
    else if (m.t === 'hit') { if (m.ok) this.credit(m.by, id, 'uva'); else this.emit({ t: 'fx', f: 'block', to: id }); }
    else if (m.t === 'fin' && !e.fin) {
      e.fin = Math.max(20000, num(m.ms, 1, now - this.startAt + 300)); e.best = num(m.best, 0, 9e5); e.st = m.st || null; e.fl |= F.FIN;
      this.firstFin ||= now; this.emit({ t: 'fx', f: 'fin', id, pos: this.order().indexOf(e) + 1, ms: e.fin });
    } else if (m.t === 'st') { e.st = m.st || null; e.best = num(m.best, 0, 9e5); }
  }
  credit(by, to, w) { const b = this.k.get(by); if (b && by !== to) b.hits++; this.emit({ t: 'fx', f: 'hit', by, to, w }); }
  use(e, i) {
    const now = this.now(); if (now < this.startAt || e.fin || now - (e.lastUse || 0) < 500) return; e.lastUse = now;
    const ord = this.order(), my = ord.indexOf(e), ahead = ord.slice(0, my).filter(o => !o.fin);
    if (i === 'uva') {
      const tg = ahead[ahead.length - 1]; const gap = tg ? tg.s - e.s : 60;
      this.emit({ t: 'fx', f: 'uva', by: e.id, to: tg ? tg.id : null, s: e.s, d: e.d, at: now, hit: now + Math.min(4200, 650 + gap * 16) });
    } else if (i === 'turron') {
      const id = this.nextId++, tr = { id, by: e.id, s: e.s - 3.2, d: e.d }; if (this.T.inGap(tr.s) || this.T.inGap(tr.s - 2)) return; this.traps.set(id, tr);
      if (this.traps.size > 40) { const k = this.traps.keys().next().value; this.traps.delete(k); this.emit({ t: 'fx', f: 'trapgone', id: k }); }
      this.emit({ t: 'fx', f: 'trap', ...tr, at: now });
    } else if (i === 'confeti' || i === 'campana') this.emit({ t: 'fx', f: i, by: e.id, to: ahead.map(o => o.id) });
    else if (i === 'cava' || i === 'burbuja' || i === 'cohete') this.emit({ t: 'fx', f: i, by: e.id });
  }
  // ¿Se ha acabado? live(id): sigue conectado
  over(now, live) {
    if (now - this.startAt > 240000) return true;
    const L = [...this.k.values()].filter(e => !e.fin), hum = this.k.size > this.bots.size, left = hum ? L.filter(e => !this.bots.has(e.id) && live(e.id)).length : L.length;
    if (!left) { this.doneAt ||= now + 3500; if (now > this.doneAt) return true; } else this.doneAt = 0;
    if (this.firstFin && !this.told) { this.told = true; this.emit({ t: 'fx', f: 'closing', until: this.firstFin + 40000 }); }
    return !!this.firstFin && now - this.firstFin > 40000;
  }
  result() {
    const st = (e, k) => +(e.st && e.st[k]) || 0;
    return { rows: this.order().map(e => ({ id: e.id, ok: !!e.fin || e.s > this.T.L * 0.25, ms: e.fin || 0, best: e.best || 0, pct: Math.min(100, Math.max(0, Math.round(e.s / this.goal * 100))) })), last: 'Alguien tenía que cerrar la pista',
      pool: [['Imán de desgracias', '# golpes recibidos', e => st(e, 'hurt'), 2], ['Mala uva', 'Ha tumbado a # rivales', e => e.hits, 2], ['Campo a través', '# segundos fuera de la pista', e => Math.round(st(e, 'off')), 4], ['Quien aparca de oído', '# choques contra el muro', e => st(e, 'wall'), 3], ['Derrape con arte', '# segundos de lado', e => Math.round(st(e, 'drift')), 8], ['Rey Mago honorario', '# regalos abiertos', e => st(e, 'boxes'), 7], ['Circo del Sol', '# trucos en el aire', e => st(e, 'trick'), 2], ['Buceo libre', '# caídas al hoyo', e => st(e, 'fall'), 2]] };
  }
  snap() {
    const T = this.now(), k = [];
    for (const e of this.k.values()) { const lag = e.t ? Math.min(400, Math.max(0, T - e.t)) / 1000 : 0; k.push([e.id, +(e.s + e.v * lag).toFixed(2), +e.d.toFixed(2), +e.h.toFixed(2), +e.v.toFixed(1), e.fl, ...(e.y ? [+e.y.toFixed(1)] : [])]); }
    return { t: 's', T, k };
  }
}

// Conduce los bots; corre en la tele (o en el móvil, en modo práctica)
export class BotDriver {
  constructor(core, ids, { now, startAt, send }) {
    this.T = core.T; this.goal = core.goal; this.now = now; this.startAt = startAt; this.send = send;
    this.b = ids.map(({ id, slot }, i) => { const g = gridSlot(slot), skill = 0.86 + 0.115 * ((i * 0.618) % 1);
      return { id, k: Object.assign(newKart(g.s, g.d), { ayuda: true }), skill, line: (Math.random() - 0.5) * 7, lineT: 0, useAt: 0, best: 0, lapAt: startAt, lap: 0, traps: new Map() }; });
  }
  fx(m) {
    for (const b of this.b) {
      if (m.f === 'trap') b.traps.set(m.id, m); else if (m.f === 'trapgone') b.traps.delete(m.id);
      else if (m.f === 'uva' && m.to === b.id) b.inc = { by: m.by, at: m.hit };
      else if (m.f === 'campana' && m.to.includes(b.id) && !b.k.rocket) { if (b.k.shield) b.k.shield = 0; else b.k.slow = 2.2; }
      else if (m.f === 'confeti' && m.to.includes(b.id)) b.blind = this.now() + 2500;
    }
  }
  step(dt, ranks, leadS) {
    const now = this.now(); if (now < this.startAt) return; const T = this.T;
    for (const b of this.b) {
      const k = b.k;
      if ((b.lineT -= dt) < 0) { b.lineT = 1.5 + Math.random() * 2.5; b.line = (Math.random() - 0.5) * 9;
        const nx = T.boxes.filter(o => { const g = mod(o.s - k.s, T.L); return g > 5 && g < 70; }); if (nx.length && !k.item) b.line = nx[Math.random() * nx.length | 0].d; }
      let look = 0; for (let j = 4; j < 16; j += 4) look += T.k[Math.floor(mod(k.s + j, T.L))] / 3;
      let aim = b.line + look * 45; aim = Math.max(-5.6, Math.min(5.6, aim));
      for (const t of b.traps.values()) { const g = mod(t.s - k.s, T.L); if (g < 18 && Math.abs(t.d - k.d) < 2.2 && b.skill > 0.9) aim = t.d > 0 ? t.d - 4.5 : t.d + 4.5; }
      for (const o of T.obst) { const g = mod(o.s - k.s, T.L); if (g > 1 && g < 34) { const od = obstAt(o, now + g / Math.max(9, k.v) * 1000).d; if (Math.abs(od - k.d) < 4.6 && b.skill > 0.88) aim = od > 0 ? od - 6 : od + 6; } }
      const want = Math.max(-0.5, Math.min(0.5, (aim - k.d) * 0.13));
      let inp = (want - k.h) * 3.2 + look * 9; if (b.blind > now) inp += Math.sin(now / 160) * 0.7;
      const r = ranks.get(b.id) || 1, n = ranks.size || 1;
      if (k.v > 18 && !k.air && Math.abs(look) > 0.024 && Math.abs(inp) > 0.3 && b.skill > 0.9 && !k.off) b.dr = Math.max(b.dr || 0, now + 260);
      const tr0 = k.air && k.y > 1.2 && !k.trick && (b.tk ??= Math.random() < 0.6); if (!k.air) b.tk = undefined;
      stepKart(k, Math.max(-1, Math.min(1, inp)), dt, T, now, b.skill * rubber(leadS - k.s, r === 1), undefined, 1, k.air ? !!tr0 : b.dr > now && (k.drift !== 0 || Math.abs(inp) > 0.25));
      if (k.roll && now > k.roll) { k.roll = 0; k.item = rollItem(n > 1 ? (r - 1) / (n - 1) : 0); b.useAt = now + 900 + Math.random() * 3500; }
      if (k.item && now > b.useAt && !k.fin) { applySelf(k, k.item); this.send(b.id, { t: 'use', i: k.item }); k.item = null; }
      if (b.inc && now >= b.inc.at) { const h = hurt(k); this.send(b.id, { t: 'hit', by: b.inc.by, ok: h === 'ok' }); b.inc = null; }
      const tr = touchTrap(k, b.traps, b.id, now, T); if (tr) { b.traps.delete(tr.id); this.send(b.id, { t: 'trap', id: tr.id, ok: hurt(k) === 'ok' }); }
      const lap = Math.floor(k.s / T.L); if (lap > b.lap) { const t = now - b.lapAt; if (!b.best || t < b.best) b.best = t; b.lapAt = now; b.lap = lap; }
      if (!k.fin && k.s >= this.goal) { k.fin = true; this.send(b.id, { t: 'fin', ms: now - this.startAt, best: b.best, st: k.stats }); }
    }
  }
  pack() { const t = this.now(); return this.b.map(({ id, k }) => [id, +k.s.toFixed(2), +k.d.toFixed(2), +k.h.toFixed(2), +k.v.toFixed(1), flags(k), t, +k.y.toFixed(1)]); }
}
export function applySelf(k, i) {
  if (i === 'cava') { boost(k, 1.5); k.stats.turbo++; } else if (i === 'burbuja') k.shield = 9; else if (i === 'cohete') { k.rocket = 3.2; k.spin = 0; k.slow = 0; }
}
export function touchTrap(k, traps, me, now, T) {
  if (k.y > 0.9 || k.fall > 0) return null;
  for (const t of traps.values()) { if (t.by === me && now - t.at < 1800) continue; const g = mod(k.s - t.s + 1.5, T.L); if (g < 3 && Math.abs(k.d - t.d) < 1.7) return t; }
  return null;
}
export { at };
