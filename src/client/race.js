// La carrera en el móvil de cada jugador
import { buildTrack, at, gridSlot } from '../shared/track.js';
import { newKart, stepKart, flags, hurt, boost, rubber } from '../shared/kart.js';
import { ITEMS, rollItem } from '../shared/items.js';
import { applySelf, touchTrap, RaceCore, BotDriver } from '../shared/core.js';
import { World, Ghosts } from './scene.js';
import { itemSVG, colorOf, el, esc, fmt } from './art.js';
import { sfx } from './audio.js';

const KEYS = Object.keys(ITEMS), buzz = p => { try { navigator.vibrate?.(p); } catch {} };
export function drawMap(cv, T, dots, me) {
  const w = cv.width, x = cv.getContext('2d');
  if (cv.T !== T) { cv.T = T; let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const p of T.p) { a = Math.min(a, p[0]); b = Math.max(b, p[0]); c = Math.min(c, p[2]); d = Math.max(d, p[2]); }
    const k = (w - 34) / Math.max(b - a, d - c); cv.f = (X, Z) => [w / 2 + (X - (a + b) / 2) * k, w / 2 + (Z - (c + d) / 2) * k];
    const bg = cv.bg = document.createElement('canvas'); bg.width = bg.height = w; const g = bg.getContext('2d'); g.lineJoin = 'round'; for (const [lw, s] of [[w * .06, 'rgba(10,30,24,.85)'], [w * .034, '#fff4dc']]) { g.lineWidth = lw; g.strokeStyle = s; g.beginPath(); T.p.forEach((p, i) => { const q = cv.f(p[0], p[2]); i ? g.lineTo(...q) : g.moveTo(...q); }); g.closePath(); g.stroke(); }
    const q = cv.f(T.p[0][0], T.p[0][2]); g.fillStyle = '#e4412f'; g.save(); g.translate(...q); g.rotate(Math.atan2(T.tan[0][2], T.tan[0][0])); g.fillRect(-w * .011, -w * .045, w * .022, w * .09); g.restore(); }
  x.clearRect(0, 0, w, w); x.drawImage(cv.bg, 0, 0); const o = {};
  for (const [id, s, d, c] of dots) { at(T, s, d, o); const q = cv.f(o.x, o.z), r = w * (id === me ? .05 : .034); x.beginPath(); x.arc(...q, r + 2, 0, 7); x.fillStyle = id === me ? '#fff' : '#10291f'; x.fill(); x.beginPath(); x.arc(...q, r, 0, 7); x.fillStyle = c; x.fill(); }
}

export class RaceView {
  constructor(root, { race, players, me, now, send, code, onEnd, hud = true }) {
    Object.assign(this, { race, me, now, send, code, onEnd }); this.P = new Map(players.map(p => [p.id, p]));
    const T = this.T = buildTrack(race.circuit, race.mirror); this.goal = T.L * race.laps; this.ghosts = new Ghosts(); this.traps = new Map(); this.fins = [...(race.order || [])]; this.t = 0; this.acc = 0; this.inc = []; this.ranks = new Map();
    this.root = el(`<div class="race"><canvas class="gl"></canvas><canvas class="cf"></canvas>
      <div class="hud"><div class="pos"><b>–</b><sup>º</sup><span></span></div><div class="lap"></div><canvas class="map" width="260" height="260"></canvas></div>
      <div class="warn" hidden>¡Uva a la vista!</div><div class="toast"></div><div class="big"></div>
      <div class="pads"><i class="l"><svg viewBox="0 0 40 40"><path d="M26 6L10 20l16 14"/></svg></i><i class="r"><svg viewBox="0 0 40 40"><path d="M14 6l16 14-16 14"/></svg></i></div>
      <button class="item" aria-label="Usar objeto"><span></span><em></em></button><div class="done" hidden></div></div>`);
    root.append(this.root); this.q = s => this.root.querySelector(s);
    this.w = new World(this.q('.gl'), T, { code, dpr: 2 });
    for (const id of race.ids) if (this.P.has(id)) this.w.addKart(this.P.get(id));
    const slot = Math.max(0, race.ids.indexOf(me)), g = gridSlot(slot); this.k = newKart(g.s, g.d); race.ids.forEach((id, i) => { const q = gridSlot(i); this.ghosts.push({ T: now(), k: [[id, q.s, q.d, 0, 0, 0]] }); });
    this.spect = !race.ids.includes(me); if (this.spect) { this.root.classList.add('spect'); this.w.karts.forEach(k => {}); }
    const mine = this.w.karts.get(me); if (mine) mine.lab.visible = false;
    for (const tr of race.traps || []) this.fx({ f: 'trap', ...tr, at: now() });
    if (this.fins.includes(me)) { this.k.fin = true; this.finished = true; }
    this.controls(); this.count = 9; this.lapT = race.startAt; this.lap = 0; this.best = 0; this.lastSend = 0;
    this.onR = () => this.w.resize(); addEventListener('resize', this.onR); this.last = performance.now(); this.w.r.setAnimationLoop(() => this.frame());
  }
  controls() {
    this.in = new Map(); this.key = 0; const R = this.root, upd = () => { const v = [...this.in.values()]; this.steer = v.length ? v[v.length - 1] : this.key; this.q('.l').classList.toggle('on', this.steer < 0); this.q('.r').classList.toggle('on', this.steer > 0); };
    this.steer = 0; const it = this.q('.item');
    const dn = e => { if (e.target.closest('.item,.done button')) return; e.preventDefault(); const t = this.now() - this.race.startAt; if (t > -220 && t < 380 && !this.jump && !this.in.size) this.jump = true; this.in.set(e.pointerId, e.clientX < innerWidth / 2 ? -1 : 1); upd(); }, mv = e => { if (this.in.has(e.pointerId)) { this.in.set(e.pointerId, e.clientX < innerWidth / 2 ? -1 : 1); upd(); } }, up = e => { this.in.delete(e.pointerId); upd(); };
    R.addEventListener('pointerdown', dn); R.addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); it.addEventListener('pointerdown', e => { e.preventDefault(); this.useItem(); });
    const kd = e => { const v = { ArrowLeft: -1, a: -1, ArrowRight: 1, d: 1 }[e.key]; if (v) { this.key = e.type === 'keydown' ? v : (this.key === v ? 0 : this.key); upd(); e.preventDefault(); } if (e.type === 'keydown' && !e.repeat && (e.key === ' ' || e.key === 'ArrowUp')) { e.preventDefault(); this.useItem(); const t = this.now() - this.race.startAt; if (t > -220 && t < 380) this.jump = true; } };
    addEventListener('keydown', kd); addEventListener('keyup', kd); this.off = () => { removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('keydown', kd); removeEventListener('keyup', kd); removeEventListener('resize', this.onR); };
    for (const n of ['touchstart', 'touchmove']) R.addEventListener(n, e => { if (!e.target.closest('.done button')) e.preventDefault(); }, { passive: false });
  }
  destroy() { this.dead = true; this.off(); this.w.dispose(); this.root.remove(); }
  toast(h, c = '') { const t = this.q('.toast'), n = el(`<div class="${c}">${h}</div>`); t.prepend(n); while (t.children.length > 2) t.lastChild.remove(); setTimeout(() => n.remove(), 1900); }
  big(h, c = '') { const b = this.q('.big'); b.innerHTML = `<div class="${c}">${h}</div>`; }
  useItem() {
    const k = this.k; if (!k.item || k.fin || k.spin > 0 || this.now() < this.race.startAt) return; const i = k.item; k.item = null; applySelf(k, i); this.send({ t: 'use', i }); this.showItem(); buzz(20);
    sfx({ cava: 'cava', burbuja: 'got', cohete: 'cohete', uva: 'uva', turron: 'trap', confeti: 'confeti', campana: 'campana' }[i]);
  }
  showItem(roll) { const b = this.q('.item'), i = roll || this.k.item, k = i ? (roll ? 'r:' : '') + i : ''; if (this.si === k) return; this.si = k; b.classList.toggle('has', !!this.k.item); b.classList.toggle('rolling', !!roll); b.firstChild.innerHTML = i ? itemSVG(i) : ''; b.lastChild.textContent = this.k.item ? ITEMS[i].hint : ''; }
  name(id) { return esc(this.P.get(id)?.name || '?'); }
  msg(m) { if (m.t === 's') this.snap(m); else if (m.t === 'fx') this.fx(m); }
  snap(m) {
    if (!this.synced && !this.spect && this.now() > this.race.startAt + 1500) { const e = m.k.find(q => q[0] === this.me); if (e && e[1] > this.k.s + 20) { this.k.s = e[1]; this.k.d = e[2]; this.k.v = 15; this.lap = Math.max(0, Math.floor(e[1] / this.T.L)); this.lapT = 0; } } this.synced = true;
    this.ghosts.push(m);
  }
  fx(m) {
    const me = this.me, k = this.k, w = this.w;
    if (m.f === 'trap') { this.traps.set(m.id, m); w.trap(m); } else if (m.f === 'trapgone') { this.traps.delete(m.id); w.untrap(m.id); }
    else if (m.f === 'uva') { w.shot(m); if (m.to === me) { this.inc.push(m); sfx('warn'); buzz([60, 60, 60]); } }
    else if (m.f === 'confeti') { const o = w.karts.get(m.by); if (o) w.puff(o.x, o.y + 2, o.z, '#f277a8', 20, 16, 12, 1); if (m.to.includes(me) && !k.fin) { if (k.shield) { k.shield = 0; sfx('block'); } else { this.confetti(); sfx('confeti'); this.toast(`Confeti de ${this.name(m.by)}`); } } }
    else if (m.f === 'campana') { if (m.by !== me) sfx('campana'); if (m.to.includes(me) && !k.fin && !k.rocket) { if (k.shield) { k.shield = 0; sfx('block'); } else { k.slow = 2.2; k.boost = 0; buzz(200); this.toast(`${this.name(m.by)} te da la campanada`, 'bad'); } } }
    else if (m.f === 'hit') { const o = w.karts.get(m.to); if (o) w.puff(o.x, o.y + 1.5, o.z, m.w === 'uva' ? '#c4e05a' : '#a9693d', 16, 10, 9); if (m.by === me && m.to !== me) this.toast(`¡Le has dado a ${this.name(m.to)}!`, 'good'); else if (m.to === me && m.by !== me) this.toast(`${this.name(m.by)} te ha dado`, 'bad'); }
    else if (m.f === 'fin') { if (!this.fins.includes(m.id)) this.fins.push(m.id); if (m.id === me) this.endCard(m.pos, m.ms); }
    else if (m.f === 'closing' && !k.fin && !this.spect) this.closing = m.until;
  }
  endCard(pos, ms) { this.q('.item').hidden = true; const d = this.q('.done'); d.hidden = false; d.innerHTML = `<b>${pos}<sup>º</sup></b><p>${fmt(ms)}</p>${this.onEnd ? '<button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>' : '<small>Mira la tele: aún queda carrera</small>'}`; if (this.onEnd) d.onclick = e => { const a = e.target.dataset?.a; if (a) this.onEnd(a); }; sfx('fin'); buzz([80, 60, 80, 60, 200]); }
  confetti() { this.cfT = 3.2; this.cf = Array.from({ length: 130 }, () => ({ x: Math.random(), y: Math.random() * -.9, r: Math.random() * 6, v: .32 + Math.random() * .4, s: 16 + Math.random() * 26, c: ['#e4412f', '#f2b632', '#3fa7d6', '#7fc241', '#f277a8', '#fff4dc'][Math.random() * 6 | 0] })); }
  drawCf(dt) { const c = this.q('.cf'); if (!(this.cfT > 0)) { if (c.width > 1) c.width = 1; return; } this.cfT -= dt; if (c.width !== innerWidth) { c.width = innerWidth; c.height = innerHeight; } const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); x.globalAlpha = Math.min(1, this.cfT * 1.4); for (const p of this.cf) { p.y += p.v * dt; p.r += dt * 5; if (p.y > 1.1 && this.cfT > 1) p.y = -.1; x.save(); x.translate((p.x + Math.sin(p.r) * .03) * c.width, p.y * c.height); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 3 * Math.abs(Math.cos(p.r * 1.3)), p.s, p.s * .66 * Math.abs(Math.cos(p.r * 1.3)) + 2); x.restore(); } }
  ev = n => { if (['box', 'pad', 'mini', 'wall', 'spark1', 'spark2'].includes(n)) sfx(n); if (n === 'wall') { buzz(40); this.shake = .35; } if (n === 'pad' || n === 'mini') buzz(15); const o = this.w.karts.get(this.me); if (n === 'box' && o) this.w.puff(o.x, o.y + 1.8, o.z, '#ffd45e', 12, 10, 8); };
  frame() {
    if (this.dead) return; const p = performance.now(), dt = Math.min(.1, (p - this.last) / 1000); this.last = p; this.t += dt; const now = this.now(), k = this.k, R = this.race; this.w.resize();
    // Cuenta atrás
    const left = Math.ceil((R.startAt - now) / 1000); if (left !== this.count) { if (left <= 3 && left > 0) { this.big(left); sfx('beep'); } if (left <= 0 && this.count > 0) { this.big('¡YA!', 'go'); sfx('go'); setTimeout(() => this.big(''), 800); } this.count = Math.max(0, left); }
    const live = now >= R.startAt;
    if (live && !this.spect) {
      if (this.jump) { this.jump = null; this.jumped = true; if (now - R.startAt < 900) { boost(k, 1); this.toast('¡Salida turbo!', 'good'); sfx('mini'); } } this.jump = false;
      this.acc = Math.min(.12, this.acc + dt); const lead = Math.max(k.s, ...[...this.ghosts.m.values()].map(g => g.s)), r = this.ranks.get(this.me) || 1;
      while (this.acc >= 1 / 60) { this.acc -= 1 / 60; stepKart(k, this.steer, 1 / 60, this.T, now, rubber(lead - k.s, r === 1), this.ev);
        const tr = !k.fin && touchTrap(k, this.traps, this.me, now, this.T); if (tr) { this.traps.delete(tr.id); this.w.untrap(tr.id); const h = hurt(k); this.send({ t: 'trap', id: tr.id, ok: h === 'ok' }); this.hurtFx(h); } }
      for (let i = this.inc.length - 1; i >= 0; i--) if (now >= this.inc[i].hit) { const m = this.inc.splice(i, 1)[0], h = hurt(k); this.send({ t: 'hit', by: m.by, ok: h === 'ok' }); this.hurtFx(h); }
      if (k.roll) { if (now > k.roll) { k.roll = 0; const n = this.ranks.size; k.item = rollItem(n > 1 ? (r - 1) / (n - 1) : .5); sfx('got'); buzz(25); this.showItem(); } else this.showItem(KEYS[Math.floor(now / 90) % KEYS.length]); }
      const lap = Math.floor(k.s / this.T.L); if (lap > this.lap && !k.fin) { if (this.lapT) { const t = now - this.lapT; if (!this.best || t < this.best) this.best = t; } this.lapT = now; this.lap = lap; if (lap < R.laps) { sfx('lap'); this.toast(lap === R.laps - 1 ? 'Última vuelta' : `Vuelta ${lap + 1}`); } }
      if (!k.fin && k.s >= this.goal) { k.fin = true; k.item = null; this.showItem(); this.finMsg = { t: 'fin', ms: Math.round(now - R.startAt - (k.s - this.goal) / Math.max(5, k.v) * 1000), best: Math.round(this.best), st: k.stats }; this.send(this.finMsg); }
    }
    if (!this.spect && !this.finished && now - this.lastSend > 95) { this.lastSend = now; this.send({ t: 'p', k: [+k.s.toFixed(2), +k.d.toFixed(2), +k.h.toFixed(2), +k.v.toFixed(1), flags(k), Math.round(now)] }); if (live && !k.fin && (this.stT = (this.stT || 0) + 1) % 40 === 0) this.send({ t: 'st', st: k.stats, best: Math.round(this.best) }); }
    // Clasificación
    this.ghosts.step(dt, now); const arr = [...this.w.karts.keys()].map(id => [id, id === this.me && !this.spect ? k.s : this.ghosts.get(id)?.s || 0]); const fi = id => { const i = this.fins.indexOf(id); return i < 0 ? 999 : i; }; arr.sort((a, b) => fi(a[0]) - fi(b[0]) || b[1] - a[1]); this.ranks = new Map(arr.map((a, i) => [a[0], i + 1]));
    this.hud(now, arr.length); this.draw(dt, now, live);
  }
  hurtFx(h) { if (h === 'ok') { sfx('hurt'); buzz(180); this.shake = .6; } else if (h === 'shield') { sfx('block'); this.toast('¡Burbuja al rescate!', 'good'); } }
  hud(now, n) {
    if (now - (this.hudT || 0) < 120) return; this.hudT = now; const r = this.ranks.get(this.me);
    if (!this.spect && !this.k.fin) { const b = this.q('.pos b'); if (b.textContent !== String(r)) { const up = parseInt(b.textContent) > r; b.textContent = r; b.className = up ? 'up' : 'dn'; } this.q('.pos span').textContent = 'de ' + n; this.q('.lap').textContent = this.closing ? `Cierra en ${Math.max(0, Math.ceil((this.closing - now) / 1000))}` : `Vuelta ${Math.min(this.race.laps, Math.max(1, this.lap + 1))} de ${this.race.laps}`; this.q('.lap').classList.toggle('hot', !!this.closing); }
    this.q('.warn').hidden = !this.inc.length; drawMap(this.q('.map'), this.T, [...this.w.karts.values()].filter(k => k.p.id !== this.me).concat(this.w.karts.get(this.me) || []).map(k => [k.p.id, k.s || 0, 0, k.c]), this.me);
  }
  draw(dt, now, live) {
    const w = this.w, k = this.k, T = this.T, t = this.t, me = this.me, port = w.cam.aspect < 1;
    for (const [id, o] of w.karts) { const st = id === me && !this.spect ? { s: k.s, d: k.d, h: k.h, v: k.v, fl: flags(k), hot: k.drift ? (k.charge > 1.7 ? 2 : k.charge > .75 ? 1 : 0) : 0 } : this.ghosts.get(id); if (!st) continue; w.setKart(id, st, dt, t);
      if (id !== me) { const df = st.s - k.s; o.g.visible = this.spect || k.fin || !live || df > -4 ; o.lab.visible = !this.spect && df > 3 && df < 60; } }
    T.boxes.forEach((b, i) => w.boxVisible(i, !(k.boxT[i] > now)));
    w.tick(dt, t, now, id => id === me ? k : this.ghosts.get(id));
    const c = this.c ||= { d: k.d, f: 70, x: 0 }, fast = k.boost > 0 || k.rocket > 0, A = {}, B = {}; const src = this.spect ? this.ghosts.get(this.spId ||= [...w.karts.keys()][0]) || k : k;
    c.d += (src.d - c.d) * Math.min(1, dt * 7); c.f += ((port ? 78 : 60) + (fast ? 11 : 0) - c.f) * Math.min(1, dt * 5); this.shake = Math.max(0, (this.shake || 0) - dt); const sh = this.shake ? Math.sin(t * 90) * this.shake * .6 : 0;
    const pre = Math.min(1, Math.max(0, (this.race.startAt - now - 1700) / 2600)), back = (port ? 9.4 : 8) + (fast ? .7 : 0), hi = port ? 5.2 : 4.1;
    if (k.fin && !this.spect) { const a = t * .5; at(T, k.s, k.d, A); w.camAt(A.x + Math.cos(a) * 10, A.y + 5, A.z + Math.sin(a) * 10, A.x, A.y + 1.6, A.z, port ? 78 : 60); }
    else { at(T, src.s - back, c.d * .9, A); at(T, src.s + 9, c.d * .74, B); const m = pre * pre * (3 - 2 * pre), h = at(T, src.s + 15, c.d - 5, {}), y0 = at(T, src.s, c.d, {}); const L = (a, b) => a + (b - a) * m; w.camAt(L(A.x, h.x) + sh, L(Math.max(A.y, y0.y - .6) + hi, h.y + 3.4), L(A.z, h.z), L(B.x, y0.x), L(B.y + 1.2, y0.y + 1.4), L(B.z, y0.z), c.f); }
    this.drawCf(dt); w.pace(dt); w.render();
  }
}

// Carrera de práctica contra bots, sin servidor
export function practice(root, me, { circuit, laps = 2, n = 7, onExit, mirror = false }) {
  const names = ['Paquita', 'Turbo', 'Curro', 'Lola', 'Chispas', 'Maruja', 'Bigotes', 'Pepa', 'Nuri']; const bots = names.slice(0, n).map((name, i) => ({ id: 'b' + i, name, av: (i * 5 + 3 + (me.av || 0)) % 12, n: i + 1, team: -1, bot: true }));
  const players = [...bots, { ...me, id: 'me', n: 0, team: -1 }], ids = players.map(p => p.id), startAt = Date.now() + 4600, now = () => Date.now(); let view, bd, iv;
  const emit = m => { view.msg(m); bd.fx(m); }, core = new RaceCore({ ids, bots: bots.map(b => b.id), circuit, mirror, laps, startAt, now, emit }); bd = new BotDriver(core, bots.map((b, slot) => ({ id: b.id, slot })), { now, startAt, send: (id, m) => core.handle(id, m) }); bd.b.forEach(b => b.skill -= .035);
  const stop = () => { clearInterval(iv); view.destroy(); };
  view = new RaceView(root, { race: { circuit, mirror, laps, startAt, ids }, players, me: 'me', now, send: m => core.handle('me', m), onEnd: a => { stop(); if (a === 'again') practice.cur = practice(root, me, { circuit, laps, n, onExit, mirror }); else onExit(); } });
  let last = Date.now(), c = 0; iv = setInterval(() => { const t = Date.now(); let dt = Math.min(.3, (t - last) / 1000); last = t; const o = core.order(), rk = new Map(o.map((e, i) => [e.id, i + 1])); while (dt > 0) { const h = Math.min(dt, 1 / 40); bd.step(h, rk, o[0].s); dt -= h; } bd.pack().forEach(([id, ...m]) => core.pos(id, m)); if (++c % 3 === 0) view.snap(core.snap()); }, 33);
  const x = el('<button class="quit" aria-label="Salir">×</button>'); x.onclick = () => { stop(); onExit(); }; view.root.append(x); return { stop, view };
}
