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

const mapKey = r => r.circuit + (r.mirror ? '-' : '+');
let ready = null;
// Construye el circuito durante la presentación para que la carrera arranque sin tirones
export function preload(race, code, big = false) {
  if (ready && ready.key === mapKey(race)) return; dropReady(); const cv = document.createElement('canvas'); cv.className = 'gl'; cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;visibility:hidden;z-index:-2'; document.body.append(cv);
  try { ready = { key: mapKey(race), cv, w: new World(cv, buildTrack(race.circuit, race.mirror), { code, big, dpr: big ? 1.75 : 2 }) }; } catch (e) { cv.remove(); ready = null; }
}
const quien = L => [...L].sort().join();
export function takeReady(race, code, big) { if (ready?.w.gente && ready.w.gente !== quien(race.ids)) dropReady(); preload(race, code, big); const r = ready; ready = null; return r; }
export function dropReady() { if (ready) { ready.w.dispose(); ready.cv.remove(); ready = null; } }

export class RaceView {
  constructor(root, { race, players, me, now, send, code, onEnd, debug }) {
    Object.assign(this, { race, me, now, send, code, onEnd }); this.P = new Map(players.map(p => [p.id, p]));
    const T = this.T = buildTrack(race.circuit, race.mirror); this.goal = T.L * race.laps; this.ghosts = new Ghosts(); this.traps = new Map(); this.fins = [...(race.order || [])]; this.t = 0; this.acc = 0; this.inc = []; this.ranks = new Map();
    const pre = takeReady(race, code);
    this.root = el(`<div class="race"><canvas class="cf"></canvas>
      <div class="hud"><div class="lap"><b></b><i><u></u></i></div><canvas class="map" width="220" height="220"></canvas></div>
      <div class="warn" hidden>¡Te disparan!</div><div class="toast"></div><div class="big"></div>
      <button class="slot" aria-label="Usar objeto"><span></span><em></em></button>
      <button class="brake" aria-label="Frenar"><svg viewBox="0 0 64 64"><path d="M21 8h22l13 13v22L43 56H21L8 43V21z"/><path class="w" d="M22 32h20"/></svg><svg class="der" viewBox="0 0 64 64"><path d="M14 58Q12 34 30 24M30 60Q28 44 42 36"/><path d="M26 10l24 6-9 23"/></svg><svg class="star" viewBox="0 0 64 64"><path d="M32 5l8 18 19 2-14 13 4 19-17-10-17 10 4-19L5 25l19-2z"/></svg><em></em></button>
      <div class="joy"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="74"/><path d="M80 14l12 15H68zM80 146l12-15H68zM14 80l15-12v24zM146 80l-15-12v24z"/></svg><i></i></div>
      <div class="hint"><p class="a">Objeto</p><p class="b">Freno. Girando, derrapas</p><p class="c">Empuja arriba<br>para correr</p></div>
      <div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><svg viewBox="0 0 80 80"><rect x="26" y="10" width="28" height="60" rx="6"/><path d="M8 30a34 34 0 0 1 14-18M72 50a34 34 0 0 1-14 18"/></svg><b>Gira el móvil</b><span>Se juega en vertical</span></div></div>`);
    root.append(this.root); this.q = s => this.root.querySelector(s); pre.cv.style.cssText = ''; this.root.prepend(pre.cv); this.w = pre.w; this.w.resize();
    if (!this.w.gente) this.w.people(race.ids.map(id => this.P.get(id)).filter(Boolean), me); this.n = this.w.karts.size;
    const slot = Math.max(0, race.ids.indexOf(me)), g = gridSlot(slot); this.k = newKart(g.s, g.d); this.pv = { s: g.s, d: g.d, h: 0, y: 0 }; race.ids.forEach((id, i) => { const q = gridSlot(i); this.ghosts.push({ T: now(), k: [[id, q.s, q.d, 0, 0, 0]] }); });
    this.spect = !race.ids.includes(me); if (this.spect) this.root.classList.add('spect');
    for (const tr of race.traps || []) this.fx({ f: 'trap', ...tr, at: now() });
    if (this.fins.includes(me)) { this.k.fin = true; this.finished = true; }
    if (now() > race.startAt - 400) this.q('.hint').remove(); if (debug) this.debug();
    this.controls(); this.count = 9; this.lapT = race.startAt; this.lap = 0; this.best = 0; this.lastSend = 0;
    this.onR = () => this.w.resize(); addEventListener('resize', this.onR); this.last = performance.now(); this.w.r.setAnimationLoop(() => this.frame());
  }
  debug() { this.dbg = !this.dbg; this.q('.fps').hidden = !this.dbg; }
  // Joystick a la derecha (arriba acelera, a los lados gira, abajo frena y da marcha atrás) y dos botones a la izquierda
  controls() {
    const R = this.root, J = this.q('.joy'), kn = J.querySelector('i'), bk = this.q('.brake'), it = this.q('.slot'), keys = new Set(); this.steer = 0; this.gas = 0; this.brake = false;
    let id = null, cx = 0, cy = 0, base = null, jx = 0, jy = 0; const rad = () => J.clientWidth * .37, turbo = () => { const t = this.now() - this.race.startAt; if (t > -220 && t < 380) this.jump = true; };
    const apply = () => {
      let x = jx, y = jy; if (id == null) { x = (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0); y = (keys.has('u') ? 1 : 0) - (keys.has('d') ? 1 : 0); }
      const m = Math.min(1, Math.hypot(x, y)), a = Math.abs(x), was = this.gas; this.steer = a < .13 ? 0 : Math.sign(x) * Math.pow(Math.min(1, (a - .13) / .85), 1.2);
      this.gas = m < .16 ? 0 : y < -.3 && -y > a * .55 ? Math.max(-1, y * 1.15) : Math.min(1, m * 1.3); if (this.gas > .3 && was <= .3) turbo();
      this.brake = this.bd || keys.has('b'); J.classList.toggle('rev', this.gas < 0); J.classList.toggle('full', a > .86); };
    const move = (X, Y) => { const r = rad(); let dx = X - cx, dy = Y - cy, d = Math.hypot(dx, dy); if (d > r * 1.55) { const k = 1 - r * 1.55 / d; cx += dx * k; cy += dy * k; dx = X - cx; dy = Y - cy; d = r * 1.55; J.style.transform = `translate(${cx - base.x}px,${cy - base.y}px)`; } const q = Math.min(1, d / r) / (d || 1); jx = dx * q; jy = -dy * q; kn.style.transform = `translate(${jx * r}px,${-jy * r}px)`; apply(); };
    const dn = e => {
      if (e.target.closest('.done button,.quit')) return; e.preventDefault();
      if (e.target.closest('.slot')) { it.classList.add('on'); setTimeout(() => it.classList.remove('on'), 130); this.useItem(); return; }
      if (e.target.closest('.brake')) { this.bd = e.pointerId; try { bk.setPointerCapture(e.pointerId); } catch {} bk.classList.add('on'); this.bd = true; this.bid = e.pointerId; apply(); return; }
      const b = R.getBoundingClientRect(); if (id != null || e.clientX < b.left + b.width * .38 || e.clientY < b.top + b.height * .42) return;
      J.style.transform = ''; const j = J.getBoundingClientRect(); base = { x: j.left + j.width / 2, y: j.top + j.height / 2 }; id = e.pointerId; try { R.setPointerCapture(id); } catch {}
      // Dentro del círculo manda su centro; fuera, el joystick viene a donde has puesto el dedo
      if (Math.hypot(e.clientX - base.x, e.clientY - base.y) < j.width * .62) { cx = base.x; cy = base.y; } else { cx = Math.min(b.right - j.width * .4, e.clientX); cy = Math.min(b.bottom - j.width * .4, e.clientY); J.style.transform = `translate(${cx - base.x}px,${cy - base.y}px)`; }
      J.classList.add('on'); move(e.clientX, e.clientY); };
    const mv = e => { if (e.pointerId === id) move(e.clientX, e.clientY); };
    const up = e => { if (e.pointerId === this.bid) { this.bid = null; this.bd = false; bk.classList.remove('on'); apply(); } if (e.pointerId !== id) return; id = null; jx = jy = 0; J.classList.remove('on'); J.style.transform = kn.style.transform = ''; apply(); };
    R.addEventListener('pointerdown', dn); R.addEventListener('pointermove', mv); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) R.addEventListener(n, up);
    const K = { ArrowLeft: 'l', a: 'l', ArrowRight: 'r', d: 'r', ArrowUp: 'u', w: 'u', ArrowDown: 'd', s: 'd', Shift: 'b' }, kd = e => { const v = K[e.key] || K[e.key.toLowerCase()]; if (v) { e.type === 'keydown' ? keys.add(v) : keys.delete(v); apply(); e.preventDefault(); } if (e.key === ' ') { e.preventDefault(); if (e.type === 'keydown' && !e.repeat) this.useItem(); } }, blur = () => { keys.clear(); apply(); };
    addEventListener('keydown', kd); addEventListener('keyup', kd); addEventListener('blur', blur); this.off = () => { removeEventListener('keydown', kd); removeEventListener('keyup', kd); removeEventListener('blur', blur); removeEventListener('resize', this.onR); };
    for (const n of ['touchstart', 'touchmove']) R.addEventListener(n, e => { if (!e.target.closest('.done button,.quit')) e.preventDefault(); }, { passive: false }); R.addEventListener('contextmenu', e => e.preventDefault());
  }
  destroy() { this.dead = true; this.off(); this.w.dispose(); this.root.remove(); }
  toast(h, c = '') { const t = this.q('.toast'), n = el(`<div class="${c}">${h}</div>`); t.prepend(n); while (t.children.length > 1) t.lastChild.remove(); setTimeout(() => n.remove(), 1700); }
  big(h, c = '') { this.q('.big').innerHTML = h ? `<div class="${c}">${h}</div>` : ''; }
  useItem() {
    const k = this.k; if (!k.item || k.fin || k.spin > 0 || this.now() < this.race.startAt) return; const i = k.item; k.item = null; applySelf(k, i); this.send({ t: 'use', i }); this.showItem(); buzz(20);
    sfx({ cava: 'cava', burbuja: 'got', cohete: 'cohete', uva: 'uva', turron: 'trap', confeti: 'confeti', campana: 'campana' }[i]);
  }
  showItem(roll) { const b = this.q('.slot'), i = roll || this.k.item, key = i ? (roll ? 'r:' : '') + i : ''; if (this.si === key) return; this.si = key; b.className = 'slot' + (i ? ' ' + ITEMS[i].kind : '') + (this.k.item ? ' has' : '') + (roll ? ' rolling' : ''); b.firstElementChild.innerHTML = i ? `<i>${itemSVG(i)}</i>` : ''; b.lastElementChild.textContent = this.k.item ? ITEMS[i].verb : ''; }
  name(id) { return esc(this.P.get(id)?.name || '?'); }
  msg(m) { if (m.t === 's') this.snap(m); else if (m.t === 'fx') this.fx(m); }
  snap(m) {
    if (!this.synced && !this.spect && this.now() > this.race.startAt + 1500) { const e = m.k.find(q => q[0] === this.me); if (e && e[1] > this.k.s + 20) { this.k.s = this.pv.s = e[1]; this.k.d = this.pv.d = e[2]; this.k.v = 15; this.lap = Math.max(0, Math.floor(e[1] / this.T.L)); this.lapT = 0; } } this.synced = true;
    this.ghosts.push(m);
  }
  fx(m) {
    const me = this.me, k = this.k, w = this.w;
    if (m.f === 'trap') { this.traps.set(m.id, m); w.trap(m); } else if (m.f === 'trapgone') { this.traps.delete(m.id); w.untrap(m.id); }
    else if (m.f === 'uva') { w.shot(m); if (m.to === me) { this.inc.push(m); sfx('warn'); buzz([60, 60, 60]); } }
    else if (m.f === 'confeti') { const o = w.karts.get(m.by); if (o) w.puff(o.x, o.y + 2, o.z, '#f277a8', 20, 16, 12, 1); if (m.to.includes(me) && !k.fin) { if (k.shield) { k.shield = 0; sfx('block'); } else { this.confetti(); sfx('confeti'); this.toast(`Confeti de ${this.name(m.by)}`); } } }
    else if (m.f === 'campana') { if (m.by !== me) sfx('campana'); if (m.to.includes(me) && !k.fin && !k.rocket) { if (k.shield) { k.shield = 0; sfx('block'); } else { k.slow = 2.2; k.boost = 0; buzz(200); this.toast(`${this.name(m.by)} te ha frenado`, 'bad'); } } }
    else if (m.f === 'hit') { const o = w.karts.get(m.to); if (o) w.puff(o.x, o.y + 1.5, o.z, m.w === 'uva' ? '#c4e05a' : '#a9693d', 16, 10, 9); if (m.by === me && m.to !== me) this.toast(`¡Le has dado a ${this.name(m.to)}!`, 'good'); else if (m.to === me && m.by !== me) this.toast(`${this.name(m.by)} te ha dado`, 'bad'); }
    else if (m.f === 'fin') { if (!this.fins.includes(m.id)) this.fins.push(m.id); if (m.id === me) this.endCard(m.pos, m.ms); }
    else if (m.f === 'closing' && !k.fin && !this.spect) this.closing = m.until;
  }
  // En la fiesta el puesto se descubre al acabar la carrera; en la práctica, al llegar
  endCard(pos, ms) { for (const n of ['.slot', '.brake', '.joy']) this.q(n).hidden = true; const d = this.q('.done'); d.hidden = false; d.innerHTML = this.onEnd ? `<b>${pos}<sup>º</sup></b><p>${fmt(ms)}</p><button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>` : '<b class="mt">¡Meta!</b><p>Mira la tele</p><small>El resultado sale cuando llegue todo el mundo</small>'; if (this.onEnd) d.onclick = e => { const a = e.target.dataset?.a; if (a) this.onEnd(a); }; sfx('fin'); buzz([80, 60, 80, 60, 200]); }
  confetti() { this.cfT = 3.2; this.cf = Array.from({ length: 95 }, () => ({ x: Math.random(), y: Math.random() * -.9, r: Math.random() * 6, v: .32 + Math.random() * .4, s: 20 + Math.random() * 30, c: ['#e4412f', '#f2b632', '#3fa7d6', '#7fc241', '#f277a8', '#fff4dc'][Math.random() * 6 | 0] })); }
  drawCf(dt) { const c = this.q('.cf'); if (!(this.cfT > 0)) { if (c.width > 1) c.width = c.height = 1; return; } this.cfT -= dt; const W = this.root.clientWidth, H = this.root.clientHeight; if (c.width !== W) { c.width = W; c.height = H; } const x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); x.globalAlpha = Math.min(1, this.cfT * 1.4); for (const p of this.cf) { p.y += p.v * dt; p.r += dt * 5; if (p.y > 1.1 && this.cfT > 1) p.y = -.1; const h = Math.abs(Math.cos(p.r * 1.3)) * p.s * .66 + 2, a = Math.cos(p.r), b = Math.sin(p.r); x.setTransform(a, b, -b, a, (p.x + Math.sin(p.r) * .03) * W, p.y * H); x.fillStyle = p.c; x.fillRect(-p.s / 2, -h / 2, p.s, h); } }
  ev = n => {
    const O = this.w.karts.get(this.me), k = this.k; if (O) {
      if (n === 'jump') { sfx('pad'); buzz(20); } else if (n === 'land' || n === 'perfect') { this.w.puff(O.x, O.gy + .3, O.z, '#fff4dc', 16, 11, 4, .5); buzz(35); this.shake = .18; if (n === 'perfect') { sfx('mini'); this.toast('¡Truco! Turbo extra', 'good'); } }
      else if (n === 'trick') { sfx('got'); buzz([20, 30, 20]); this.w.puff(O.x, O.y + 1.5, O.z, '#ffd23f', 16, 10, 8, .6); } else if (n === 'cannon') { sfx('cava'); sfx('cohete'); buzz([60, 40, 200]); this.big('¡Descorche!', 'go sm'); setTimeout(() => this.big(''), 1300); this.shake = .4; this.w.puff(O.x, O.y + 2, O.z, '#fff4dc', 40, 26, 16, 1.1); }
      else if (n === 'fall') { sfx('hurt'); buzz(200); this.w.puff(O.x, O.gy, O.z, this.T.theme === 'harbor' ? '#bff0f0' : '#ffffff', 24, 14, 14, .9); this.toast('¡Al hoyo!', 'bad'); } else if (n === 'smash') this.hurtFx('ok'); else if (n === 'saved') this.hurtFx('shield'); }
    if (['box', 'pad', 'mini', 'wall', 'spark1', 'spark2'].includes(n)) sfx(n); if (n === 'wall') { buzz(40); this.shake = .35; } if (n === 'pad' || n === 'mini' || n === 'spark1' || n === 'spark2') buzz(12); const o = this.w.karts.get(this.me); if (n === 'box' && o) for (const c of ['#ff5a7a', '#ffd23f', '#5ad0ff', '#8fe04a', '#ffffff']) this.w.puff(o.x, o.y + 1.8, o.z, c, 7, 15, 10, .7); };
  frame() {
    if (this.dead) return; const p = performance.now(), raw = (p - this.last) / 1000, dt = Math.min(.1, raw); this.last = p; this.t += dt; const now = this.now(), k = this.k, R = this.race; this.raw = raw;
    const left = Math.ceil((R.startAt - now) / 1000); if (left !== this.count) { if (left <= 3 && left > 0) { this.big(left); sfx('beep'); } if (left <= 0 && this.count > 0) { this.big('¡YA!', 'go'); sfx('go'); this.q('.hint')?.classList.add('bye'); setTimeout(() => { this.big(''); this.q('.hint')?.remove(); }, 800); } this.count = Math.max(0, left); }
    const live = now >= R.startAt;
    if (live && !this.spect) {
      if (this.jump) { this.jump = false; if (now - R.startAt < 900) { boost(k, 1); this.toast('¡Salida turbo!', 'good'); sfx('mini'); } }
      this.acc = Math.min(.12, this.acc + dt); let lead = k.s; for (const g of this.ghosts.m.values()) if (g.s > lead) lead = g.s; const r = this.ranks.get(this.me) || 1;
      while (this.acc >= 1 / 60) { this.acc -= 1 / 60; const v = this.pv; v.s = k.s; v.d = k.d; v.h = k.h; v.y = k.y; stepKart(k, this.steer, 1 / 60, this.T, now, rubber(lead - k.s, r === 1), this.ev, this.gas, this.brake);
        const tr = !k.fin && this.traps.size && touchTrap(k, this.traps, this.me, now, this.T); if (tr) { this.traps.delete(tr.id); this.w.untrap(tr.id); const h = hurt(k); this.send({ t: 'trap', id: tr.id, ok: h === 'ok' }); this.hurtFx(h); } }
      for (let i = this.inc.length - 1; i >= 0; i--) if (now >= this.inc[i].hit) { const m = this.inc.splice(i, 1)[0], h = hurt(k); this.send({ t: 'hit', by: m.by, ok: h === 'ok' }); this.hurtFx(h); }
      if (k.roll) { if (now > k.roll) { k.roll = 0; const n = this.ranks.size; k.item = rollItem(n > 1 ? (r - 1) / (n - 1) : .5); sfx('got'); buzz(25); this.showItem(); } else this.showItem(KEYS[Math.floor(now / 90) % KEYS.length]); }
      const lap = Math.floor(k.s / this.T.L); if (lap > this.lap && !k.fin) { if (this.lapT) { const t = now - this.lapT; if (!this.best || t < this.best) this.best = t; } this.lapT = now; this.lap = lap; if (lap < R.laps) { sfx('lap'); this.toast(lap === R.laps - 1 ? 'Última vuelta' : `Vuelta ${lap + 1}`); } }
      if (!k.fin && k.s >= this.goal) { k.fin = true; k.item = null; this.showItem(); this.finMsg = { t: 'fin', ms: Math.round(now - R.startAt - (k.s - this.goal) / Math.max(5, k.v) * 1000), best: Math.round(this.best), st: k.stats }; this.send(this.finMsg); }
    }
    if (!this.spect && !this.finished && now - this.lastSend > 95) { this.lastSend = now; this.send({ t: 'p', k: [+k.s.toFixed(2), +k.d.toFixed(2), +k.h.toFixed(2), +k.v.toFixed(1), flags(k), Math.round(now), +k.y.toFixed(1)] }); if (live && !k.fin && (this.stT = (this.stT || 0) + 1) % 40 === 0) this.send({ t: 'st', st: k.stats, best: Math.round(this.best) }); }
    this.ghosts.step(dt, now); if (now - (this.rkT || 0) > 110) { this.rkT = now; this.rank(); this.hud(now); }
    this.draw(dt, now, live);
  }
  // El orden solo se usa por dentro: reparte objetos y ayudas, y elige a quién etiquetar
  rank() { const arr = [...this.w.karts.keys()].map(id => [id, id === this.me && !this.spect ? this.k.s : this.ghosts.get(id)?.s || 0]), fi = id => { const i = this.fins.indexOf(id); return i < 0 ? 999 : i; }; arr.sort((a, b) => fi(a[0]) - fi(b[0]) || b[1] - a[1]); this.ranks = new Map(arr.map((a, i) => [a[0], i + 1])); const i = arr.findIndex(a => a[0] === this.me), nx = i > 0 ? arr[i - 1] : null; this.next = nx && nx[1] - this.k.s < 48 ? nx[0] : null; }
  hurtFx(h) { if (h === 'ok') { sfx('hurt'); buzz(180); this.shake = .6; } else if (h === 'shield') { sfx('block'); this.toast('¡El escudo te salva!', 'good'); } }
  hud(now) {
    const k0 = this.k;
    const L = this.race.laps, lt = this.closing ? `Cierra en ${Math.max(0, Math.ceil((this.closing - now) / 1000))}` : `Vuelta ${Math.min(L, Math.max(1, this.lap + 1))} de ${L}`; if (this.lt !== lt) { this.lt = lt; this.q('.lap b').textContent = lt; this.q('.lap').classList.toggle('hot', !!this.closing); }
    const br = !!(k0.air && k0.y > .5 && !k0.trick && !k0.can); if (this.br !== br) { this.br = br; this.q('.brake').classList.toggle('air', br); }
    // En la primera vuelta el botón avisa de que toca derrapar
    if (this.T.agarre) { const dr = !k0.air && !k0.drift && !k0.fin && this.lap < 1 && k0.v > 20 && [12, 18, 24].some(j => Math.abs(this.T.k[Math.floor(k0.s + j + this.T.L) % this.T.L]) > .045); if (this.dA !== dr) { this.dA = dr; this.q('.brake').classList.toggle('dr', dr); } const on = !!k0.drift; if (this.dO !== on) { this.dO = on; this.q('.brake').classList.toggle('lado', on); } } if (!this.spect) drawMap(this.q('.map'), this.T, [[this.me, this.k.s, 0, '#e4412f']], this.me);
    this.q('.lap u').style.transform = `scaleX(${Math.max(0, Math.min(1, this.k.s / this.goal))})`; this.q('.warn').hidden = !this.inc.length; if (this.dbg) this.q('.fps').textContent = `${Math.round(1000 / (this.w.ft || 16))} fps · x${this.w.pr.toFixed(2)} · ${(this.w.cine?.info || this.w.r.info.render).calls} pasos${this.ping ? ' · ' + Math.round(this.ping()) + ' ms' : ''}`;
  }
  draw(dt, now, live) {
    const w = this.w, k = this.k, T = this.T, t = this.t, me = this.me, e = r => 1 - Math.exp(-dt * r), u = live ? Math.min(1, this.acc * 60) : 1, v = this.pv;
    const K = this.K ||= {}; K.s = v.s + (k.s - v.s) * u; K.d = v.d + (k.d - v.d) * u; K.h = v.h + (k.h - v.h) * u; K.y = v.y + (k.y - v.y) * u; K.v = k.v; K.st = k.st; K.fl = flags(k); K.hot = k.drift ? (k.charge > 1.5 ? 2 : k.charge > .6 ? 1 : 0) : 0;
    for (const [id, o] of w.karts) { const own = id === me && !this.spect, st = own ? K : this.ghosts.get(id); if (!st) continue; const df = st.s - K.s; w.setKart(id, st, dt, t, !own && !this.spect && !k.fin && now > this.race.startAt - 1800 && (df < -3.4 || df > 210)); if (o.lab) o.lab.visible = false; }
    if (this.next && live && !k.fin && !this.spect) { const o = w.karts.get(this.next); if (o) { o.ly = 4.8; if (!o.lab) w.label(o); o.lab.visible = !o.hide; o.lab.position.set(o.x, o.y + 4.8, o.z); o.lab.material.opacity = .85; } }
    T.boxes.forEach((b, i) => w.boxVisible(i, !(k.boxT[i] > now))); w.tick(dt, t, now, id => id === me ? K : this.ghosts.get(id));
    const c = this.c ||= { d: k.d, f: 70, h: 0, r: 0 }, fast = k.boost > 0 || k.rocket > 0 || !!k.can, A = this.A ||= {}, B = this.B ||= {}, src = this.spect ? this.ghosts.get(this.spId ||= [...w.karts.keys()][0]) || K : K;
    c.d += (src.d - c.d) * e(11); c.h += ((src.h || 0) + (k.drift || 0) * .1 - c.h) * e(5); c.r += (-(k.st || 0) * .022 - k.drift * .008 - c.r) * e(6); c.y = (c.y || 0) + (Math.max(-2, src.y || 0) - (c.y || 0)) * e(10); c.f += (71 + (fast ? 12 : 0) + Math.min(4, Math.max(0, k.v) * .14) - c.f) * e(fast ? 7 : 3.5); this.shake = Math.max(0, (this.shake || 0) - dt); const sh = this.shake ? Math.sin(t * 90) * this.shake * .5 : 0;
    const pre = Math.min(1, Math.max(0, (this.race.startAt - now - 1700) / 2600)), back = 9.3 + (fast ? 1 : 0), hi = 5.6;
    if (k.fin && !this.spect) { const a = t * .5; at(T, K.s, K.d, A); w.camAt(A.x + Math.cos(a) * 9, A.y + 4.4, A.z + Math.sin(a) * 9, A.x, A.y + .6, A.z, 66); }
    else { at(T, src.s - back, c.d * .96 - c.h * 1.3, A); at(T, src.s + 11, c.d * .84 + c.h * 3.6, B);
      // La cámara va detrás del kart y llega tarde a los giros: primero gira el kart y luego se coloca ella. Nunca se adelanta a la curva ni se inclina
      { const q = at(T, src.s, src.d, this.Q ||= {}), a = Math.atan2(q.tx, q.tz) - (src.h || 0), X0 = q.x, Z0 = q.z; c.a = c.a == null || pre ? a : c.a + Math.atan2(Math.sin(a - c.a), Math.cos(a - c.a)) * e(3.6); const X = Math.sin(c.a), Z = Math.cos(c.a); A.x = X0 - X * back; A.z = Z0 - Z * back; B.x = X0 + X * 11; B.z = Z0 + Z * 11; B.y = q.y + (q.ty || 0) * 11; A.y = q.y - (q.ty || 0) * back; }
      const m = pre * pre * (3 - 2 * pre), h = at(T, src.s + 13, c.d - 4.5, this.H ||= {}), y0 = at(T, src.s, c.d, this.Y ||= {}), L = (a, b) => a + (b - a) * m; w.camAt(L(A.x, h.x) + sh, L(Math.max(A.y, y0.y - .6) + hi + c.y * .92, h.y + 3), L(A.z, h.z), L(B.x, y0.x), L(B.y + 1.1 + c.y * .8, y0.y + 1.3), L(B.z, y0.z), c.f, 0); }
    w.near(src.s); w.streaks(fast && !k.fin, dt); this.drawCf(dt); w.pace(this.raw); w.render();
  }
}

// La presentación rueda en este mismo circuito, ya con la gente puesta. Luego la carrera lo aprovecha tal cual
export class Vitrina {
  constructor(stage, race, players, me, code, big) {
    preload(race, code, big); this.R = ready; if (!ready) return; const { w, cv } = ready, T = this.T = w.T; this.w = w; cv.style.cssText = ''; stage.prepend(cv); w.w = 0; w.resize();
    if (!w.gente) { w.people(players, me); w.gente = quien(players.map(p => p.id)); } const L = [...players].sort((a, b) => (b.id === me) - (a.id === me)); this.n = 1e6; this.t = 0; this.modo = -1; this.id = L[0].id;
    this.bd = new BotDriver({ T, goal: 1e9 }, L.map((p, slot) => ({ id: p.id, slot })), { now: () => this.n, startAt: 0, send() {} }); const s0 = 34; this.bd.b.forEach((b, i) => { b.skill = i ? .8 + i % 5 * .03 : .97; b.k.s = s0 + (i ? (i % 2 ? 1 : -1) * (6 + Math.ceil(i / 2) * 6.5) : 0); b.k.d = i ? [-3.6, 3.6, 0][i % 3] : 0; b.k.v = 20; b.tk = true; });
    if (w.fleet && !w.big) for (const k of w.karts.values()) if (k.lab) k.lab.visible = false; let l = performance.now(); w.r.setAnimationLoop(() => { const p = performance.now(), dt = Math.min(.05, (p - l) / 1000); l = p; this.frame(dt); });
  }
  paso(i) { this.modo = i; this.snap = true; if (i > 0) boost(this.bd.b[0].k, 1.1); }
  frame(dt) {
    const w = this.w, T = this.T, H = this.bd.b[0]; this.t += dt; this.n += dt * 1000; w.resize(); const rk = new Map(this.bd.b.map((b, i) => [b.id, i + 1])); this.bd.step(dt, rk, H.k.s + 20); const k = H.k;
    if (this.modo === 1 && k.v > 14 && !k.air) { H.dr = this.n + 200; if (k.drift && this.t % 2.6 < dt) boost(k, .9); }
    if (this.modo === 2 && (this.sh = (this.sh ?? .5) - dt) < 0) { this.sh = 1.5; const o = this.bd.b.slice(1).filter(b => b.k.s > k.s + 6 && b.k.s < k.s + 70).sort((a, b) => a.k.s - b.k.s)[0]; w.shot({ at: this.n, hit: this.n + 900, s: k.s, d: k.d, to: o?.id }); if (o) setTimeout(() => { if (!this.fuera) hurt(o.k); }, 900); sfx('uva'); }
    for (const b of this.bd.b) { const q = b.k; w.setKart(b.id, { s: q.s, d: q.d, h: q.h, v: q.v, y: q.y, fl: flags(q), st: q.st || 0, hot: q.drift ? 2 : 0 }, dt, this.t, b !== H && !!this.c && Math.hypot(w.karts.get(b.id).x - this.c.p[0], w.karts.get(b.id).z - this.c.p[2]) < 7.5); }
    w.tick(dt, this.t, this.n, id => this.bd.b.find(b => b.id === id)?.k); const A = {}, B = {}; let p, q, f = 60, e = 6; at(T, k.s, k.d, B); const y = B.y + Math.max(0, k.y);
    if (this.modo < 0) { const s = k.s + 26 + this.t * 5; at(T, s - 40, 24 - this.t * 5, A); at(T, s + 6, 0, B); p = [A.x, A.y + 25 - this.t * 4.6, A.z]; q = [B.x, B.y, B.z]; f = 58; e = 9; w.near(s); }
    else if (this.modo === 1) { const sd = Math.sin(this.t * .7) > 0 ? 1 : -1; at(T, k.s + (w.big ? 12.5 : 8.5), k.d * .5 + sd * (w.big ? 6 : 4.4), A); p = [A.x, A.y + (w.big ? 3.2 : 2.5) + k.y * .8, A.z]; q = [B.x, y + (w.big ? -.7 : 1.3), B.z]; f = w.big ? 52 : 66; w.near(k.s); }
    else { at(T, k.s - 10.5, k.d * .75, A); const F = at(T, k.s + 9, k.d * .5, {}); p = [A.x, Math.max(A.y, y - 1) + 5, A.z]; q = [F.x, F.y + 1.1 + k.y * .7, F.z]; f = k.boost > 0 ? 78 : 68; w.near(k.s); }
    const c = this.c ||= { p: [...p], q: [...q], f }, u = this.snap ? 1 : Math.min(1, dt * e); this.snap = false; for (let i = 0; i < 3; i++) { c.p[i] += (p[i] - c.p[i]) * u; c.q[i] += (q[i] - c.q[i]) * Math.min(1, u * 1.6); } c.f += (f - c.f) * Math.min(1, dt * 5); w.camAt(...c.p, ...c.q, c.f); w.light(...c.q); w.streaks(this.modo >= 0 && k.boost > 0, dt);
    for (const o of w.karts.values()) if (o.lab) { const d = Math.hypot(o.x - c.p[0], o.y - c.p[1], o.z - c.p[2]), z = Math.max(.75, Math.min(4, d * c.f / 1050)); o.lab.visible = w.big && d > 8 && d < 90; o.lab.scale.set(5.2 * z, 1.14 * z, 1); }
    w.pace(dt); w.render();
  }
  // Devuelve el circuito, escondido, para que lo coja la carrera
  stop() { this.fuera = true; if (!this.w) return; this.w.r.setAnimationLoop(null); this.w.streaks(false, 1); if (ready === this.R) { this.R.cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;visibility:hidden;z-index:-2'; document.body.append(this.R.cv); } }
}
// Carrera de práctica contra bots, sin servidor
export function practice(root, me, { circuit, laps = 2, n = 7, onExit, mirror = false }) {
  const names = ['Paquita', 'Turbo', 'Curro', 'Lola', 'Chispas', 'Maruja', 'Bigotes', 'Pepa', 'Nuri']; const bots = names.slice(0, n).map((name, i) => ({ id: 'b' + i, name, av: (i * 5 + 3 + (me.av || 0)) % 12, n: i + 1, team: -1, bot: true }));
  const players = [...bots, { ...me, id: 'me', n: 0, team: -1 }], ids = players.map(p => p.id), startAt = Date.now() + 4600, now = () => Date.now(); let view, bd, iv;
  const emit = m => { view.msg(m); bd.fx(m); }, core = new RaceCore({ ids, bots: bots.map(b => b.id), circuit, mirror, laps, startAt, now, emit }); bd = new BotDriver(core, bots.map((b, slot) => ({ id: b.id, slot })), { now, startAt, send: (id, m) => core.handle(id, m) }); bd.b.forEach(b => b.skill -= core.T.agarre ? .1 : .035);
  const stop = () => { clearInterval(iv); view.destroy(); };
  view = new RaceView(root, { race: { circuit, mirror, laps, startAt, ids }, players, me: 'me', now, send: m => core.handle('me', m), onEnd: a => { stop(); if (a === 'again') practice.cur = practice(root, me, { circuit, laps, n, onExit, mirror }); else onExit(); } });
  let last = Date.now(), c = 0; iv = setInterval(() => { const t = Date.now(); let dt = Math.min(.3, (t - last) / 1000); last = t; const o = core.order(), rk = new Map(o.map((e, i) => [e.id, i + 1])); while (dt > 0) { const h = Math.min(dt, 1 / 40); bd.step(h, rk, o[0].s); dt -= h; } bd.pack().forEach(([id, ...m]) => core.pos(id, m)); if (++c % 3 === 0) view.snap(core.snap()); }, 33);
  const x = el('<button class="quit" aria-label="Salir">×</button>'); x.onclick = () => { stop(); onExit(); }; view.root.append(x); view.ping = null; return { stop, view };
}
