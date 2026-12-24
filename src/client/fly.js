// Vuelo entre botellas: dibujo compartido por el móvil y la tele, y la partida del móvil
import { course, center, dist, speed, newBird, stepBird, flap, GROUND, R, LIVES, SHAPE, FlyCore, FlyBots } from '../shared/fly.js';
import { colorOf, el, esc } from './art.js';
import { drawHead, face, CW, CH } from './fleet.js';
import { sfx } from './audio.js';

const buzz = p => { try { navigator.vibrate?.(p); } catch {} };
const mk = (w, h, f) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); f(c.getContext('2d')); return c; };
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

export class Stage {
  constructor(cv, seed, players, code, { tv = false } = {}) {
    this.cv = cv; this.x = cv.getContext('2d', { alpha: false }); this.C = course(seed); this.tv = tv; this.code = code; this.parts = []; this.t = 0; this.eaten = new Set(); this.buf = new Map(); this.heads = new Map(); this.fw = [];
    for (const p of players) { const c = mk(CW, CH, x => drawHead(x, 0, 0, colorOf(p))); this.heads.set(p.id, { c, p, col: colorOf(p) }); face(p, code).then(i => drawHead(c.getContext('2d'), 0, 0, colorOf(p), i)).catch(() => {}); }
    this.size();
  }
  size() {
    const b = this.cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, this.tv ? 1.5 : 2), w = Math.round((b.width || innerWidth) * d), h = Math.round((b.height || innerHeight) * d); if (w === this.w && h === this.h) return; this.w = this.cv.width = w; this.h = this.cv.height = h; this.k = h / 100; this.W = w / this.k; this.x0 = this.tv ? this.W * .4 : this.W * .29; const k = this.k;
    this.sky = mk(w, h, x => { const g = x.createLinearGradient(0, 0, 0, h * .95); g.addColorStop(0, '#0b1a3a'); g.addColorStop(.55, '#3b3f86'); g.addColorStop(.82, '#c25d72'); g.addColorStop(1, '#ffab6b'); x.fillStyle = g; x.fillRect(0, 0, w, h); const r = rnd(9); for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(255,244,220,${.25 + r() * .7})`; const z = (.12 + r() * .22) * k; x.beginPath(); x.arc(r() * w, r() * h * .55, z, 0, 7); x.fill(); } const mx = w * .8, my = h * .15; x.fillStyle = 'rgba(255,244,220,.12)'; x.beginPath(); x.arc(mx, my, 9 * k, 0, 7); x.fill(); x.fillStyle = '#fff4dc'; x.beginPath(); x.arc(mx, my, 5.6 * k, 0, 7); x.fill(); x.fillStyle = 'rgba(214,196,160,.6)'; for (const [a, b, c] of [[-2, -1, 1.2], [1.6, 1.4, .9], [.6, -2.4, .7]]) { x.beginPath(); x.arc(mx + a * k, my + b * k, c * k, 0, 7); x.fill(); } });
    // Dos hileras de ciudad que se mueven a distinta velocidad
    this.city = [[180, '#5a4a86', '#8d6a9c', 26, 5], [220, '#2a2c58', '#ffd98a', 34, 11]].map(([T, c, win, H, s], n) => ({ T, f: n ? .32 : .14, c: mk(T * k, (H + 6) * k, x => { const r = rnd(s); let X = 0; while (X < T) { const bw = Math.min(T - X, 9 + r() * 11), bh = H * (.45 + r() * .55), y = H + 6 - bh; x.fillStyle = c; x.fillRect(X * k, y * k, bw * k + 1, bh * k); if (r() > .6) x.fillRect((X + bw * .3) * k, (y - 2.4) * k, bw * .3 * k, 3 * k); x.fillStyle = win; for (let a = 1.6; a < bw - 2; a += 2.7) for (let b = 2; b < bh - 4; b += 3.3) if (r() > .52) { x.globalAlpha = n ? .85 : .4; x.fillRect((X + a) * k, (y + b) * k, 1.2 * k, 1.6 * k); } x.globalAlpha = 1; X += bw; } }) }));
    this.gr = { T: 24, c: mk(24 * k, 8 * k, x => { x.fillStyle = '#1d434a'; x.fillRect(0, 0, 24 * k, 8 * k); for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#fff4dc' : '#e4412f'; x.fillRect(i * 6 * k, 0, 6 * k + 1, 1.5 * k); } x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(0, 1.5 * k, 24 * k, .6 * k); const r = rnd(4); for (let i = 0; i < 26; i++) { x.fillStyle = ['#e4412f', '#f2b632', '#3fa7d6', '#7fc241', '#f277a8'][r() * 5 | 0]; x.fillRect(r() * 23 * k, (2.6 + r() * 5) * k, .9 * k, .5 * k); } }) };
    this.bot = [['#1f6b45', '#2f8f5e', '#144a30', '#fff4dc', '#e4412f'], ['#a8324a', '#cf5168', '#74203a', '#ffe6ea', '#7b2436']].map(c => mk(16 * k, 100 * k, x => this.bottle(x, ...c)));
    this.grape = mk(9 * k, 10 * k, x => { x.translate(4.5 * k, 5.6 * k); x.strokeStyle = '#7a4a22'; x.lineWidth = .7 * k; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, -2.6 * k); x.quadraticCurveTo(0, -4.4 * k, 1.4 * k, -5 * k); x.stroke(); x.fillStyle = '#5fae48'; x.beginPath(); x.ellipse(1.9 * k, -3.7 * k, 1.8 * k, .8 * k, -.4, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(0, 0, 3.6 * k, 0, 7); x.fill(); x.fillStyle = '#c4e05a'; x.beginPath(); x.arc(0, 0, 3.1 * k, 0, 7); x.fill(); x.fillStyle = '#f3fbc4'; x.beginPath(); x.ellipse(-1.1 * k, -1.2 * k, 1 * k, .55 * k, -.6, 0, 7); x.fill(); });
  }
  // Botella con el cuello hacia arriba; la boca está en y = 0
  bottle(x, c, hi, lo, lab, band) {
    const k = this.k, m = 8 * k, n = SHAPE.NECK * k, b = SHAPE.BODY * k, L = SHAPE.NL * k; const path = () => { x.beginPath(); x.moveTo(m - n, 0); x.lineTo(m + n, 0); x.lineTo(m + n, L * .62); x.quadraticCurveTo(m + n, L, m + b, L * 1.42); x.lineTo(m + b, 100 * k); x.lineTo(m - b, 100 * k); x.lineTo(m - b, L * 1.42); x.quadraticCurveTo(m - n, L, m - n, L * .62); x.closePath(); };
    path(); x.fillStyle = c; x.fill(); x.save(); path(); x.clip(); x.fillStyle = lo; x.fillRect(m + b * .45, 0, b, 100 * k); x.fillStyle = hi; x.fillRect(m - b * .72, L * 1.3, b * .26, 100 * k); x.fillRect(m - n * .6, 0, n * .4, L * .9);
    x.fillStyle = lab; x.fillRect(0, L * 1.9, 16 * k, 20 * k); x.fillStyle = band; x.fillRect(0, L * 1.9 + 1.2 * k, 16 * k, .9 * k); x.fillRect(0, L * 1.9 + 17.9 * k, 16 * k, .9 * k); x.font = `${3.1 * k}px "Bowlby One", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('CAVA', m, L * 1.9 + 7.4 * k, b * 1.75); x.fillText('2027', m, L * 1.9 + 12.6 * k, b * 1.75);
    x.fillStyle = '#f2c14e'; x.fillRect(0, 0, 16 * k, L * .5); x.fillStyle = '#ffe08a'; x.fillRect(m - n * .6, 0, n * .4, L * .5); x.restore(); x.fillStyle = '#d99a24'; x.beginPath(); x.roundRect(m - n - .5 * k, 0, n * 2 + k, 2.1 * k, .7 * k); x.fill();
  }
  // Guarda el vuelo de cada uno para poder dibujarlo un poco por detrás sin que atraviese botellas
  note(id, t, y, v) { let b = this.buf.get(id); if (!b) this.buf.set(id, b = []); if (b.length && t <= b[b.length - 1][0]) return; b.push([t, y, v]); while (b.length > 40) b.shift(); }
  at(id, t) { const b = this.buf.get(id); if (!b || !b.length) return null; let i = b.length - 1; if (t >= b[i][0]) { const q = b[i], d = Math.min(.35, t - q[0]); return [q[1] + q[2] * d + 107 * d * d, q[2] + 215 * d]; } while (i > 0 && b[i - 1][0] > t) i--; const a = b[Math.max(0, i - 1)], c = b[i], u = c[0] > a[0] ? (t - a[0]) / (c[0] - a[0]) : 0; return [a[1] + (c[1] - a[1]) * u, a[2] + (c[2] - a[2]) * u]; }
  puff(x, y, cs, n = 14, v = 34) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = v * (.3 + Math.random()); this.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 14, l: .5 + Math.random() * .5, r: .5 + Math.random() * .9, c: cs[Math.random() * cs.length | 0] }); } if (this.parts.length > 260) this.parts.splice(0, this.parts.length - 260); }
  begin(t, dt, wind) {
    const x = this.x, k = this.k, X = this.X = dist(t); this.now = t; this.dt = dt; this.wx = (this.wx || 0) + (wind - (this.wx || 0)) * Math.min(1, dt * 5); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.drawImage(this.sky, 0, 0);
    // Fuegos artificiales
    if (Math.random() < dt * .8 && this.fw.length < 3) this.fw.push({ x: Math.random() * this.W, y: 10 + Math.random() * 30, l: 0, c: ['#ffd45e', '#ff6b5e', '#8fe07a', '#7fd0ff', '#ff9ec0'][Math.random() * 5 | 0] }); for (const f of this.fw) { f.l += dt * .8; const r = 11 * (1 - (1 - Math.min(1, f.l)) ** 3), a = Math.max(0, 1 - f.l); x.fillStyle = f.c; x.globalAlpha = a * .8; for (let i = 0; i < 22; i++) { const g = i / 22 * 6.283, q = r * (i % 2 ? 1 : .62); x.beginPath(); x.arc((f.x + Math.cos(g) * q) * k, (f.y + Math.sin(g) * q + f.l * f.l * 5) * k, .38 * k, 0, 7); x.fill(); } } x.globalAlpha = 1; this.fw = this.fw.filter(f => f.l < 1);
    for (const c of this.city) { const o = ((X * c.f) % c.T + c.T) % c.T; for (let a = -o; a < this.W; a += c.T) x.drawImage(c.c, a * k, GROUND * k - c.c.height); }
    const L = X - this.x0; for (const g of this.C.g) { const s = (g.x - L); if (s < -12) continue; if (s > this.W + 12) break; const c = center(g, t), im = this.bot[g.mv ? 1 : 0], w = 16 * k; x.drawImage(im, (s - 8) * k, (c + g.gap / 2) * k); x.save(); x.translate((s - 8) * k, (c - g.gap / 2) * k); x.scale(1, -1); x.drawImage(im, 0, 0); x.restore(); void w; }
    for (const u of this.C.u) { const s = u.x - L; if (s < -8) continue; if (s > this.W + 8) break; if (this.eaten.has(u.i)) continue; x.drawImage(this.grape, (s - 4.5) * k, (u.y - 5.6 + Math.sin(t * 3 + u.i) * .8) * k); }
    const go = ((X) % this.gr.T + this.gr.T) % this.gr.T; for (let a = -go; a < this.W; a += this.gr.T) x.drawImage(this.gr.c, a * k, GROUND * k);
  }
  bird(id, sx, y, v, { a = 1, s = 1, inv = 0, out = 0, name = '' } = {}) {
    const h = this.heads.get(id); if (!h || y > 125) return; const x = this.x, k = this.k, z = k * s; x.save(); x.translate(sx * k, y * k); x.globalAlpha = a * (inv > 0 && Math.sin(this.now * 26) > .1 ? .35 : 1); const rot = out ? this.now * 9 : Math.max(-.42, Math.min(.75, v / 120)); x.rotate(rot); const w = Math.sin(this.now * (v < 0 ? 38 : 13) + (h.f ??= Math.random() * 6)) * (v < 0 ? .95 : .4);
    for (const e of [1, -1]) { x.save(); x.translate(-2.5 * e * .4 - 2.3 * z / k * .2, .6 * z); x.scale(e, 1); x.translate(3.6 * z, 0); x.rotate(-w - .15); x.fillStyle = h.col; x.beginPath(); x.ellipse(2.6 * z, 0, 3.7 * z, 1.75 * z, 0, 0, 7); x.fill(); x.fillStyle = '#fff4dc'; x.beginPath(); x.ellipse(2.4 * z, -.15 * z, 2.9 * z, 1.15 * z, 0, 0, 7); x.fill(); x.restore(); }
    const W = 9.6 * z, H = W * CH / CW; x.drawImage(h.c, -W / 2, -H * .635, W, H); x.restore();
    if (name) { x.globalAlpha = a; x.font = `800 ${2.7 * k}px "Figtree Variable", sans-serif`; x.textAlign = 'center'; x.lineWidth = .7 * k; x.strokeStyle = 'rgba(14,42,34,.85)'; x.lineJoin = 'round'; x.strokeText(name, sx * k, (y + 8.6) * k); x.fillStyle = '#fff4dc'; x.fillText(name, sx * k, (y + 8.6) * k); } x.globalAlpha = 1;
  }
  end() {
    const x = this.x, k = this.k, dt = this.dt; this.parts = this.parts.filter(p => (p.l -= dt) > 0); for (const p of this.parts) { p.vy += 90 * dt; p.x += p.vx * dt; p.y += p.vy * dt; x.globalAlpha = Math.min(1, p.l * 3); x.fillStyle = p.c; x.beginPath(); x.arc(p.x * k, p.y * k, p.r * k, 0, 7); x.fill(); } x.globalAlpha = 1;
    if (Math.abs(this.wx) > .04) { this.ws = (this.ws || 0) + dt; x.strokeStyle = '#fff'; x.lineCap = 'round'; x.lineWidth = .6 * k; x.globalAlpha = Math.min(.75, Math.abs(this.wx)); const n = this.tv ? 34 : 15; for (let i = 0; i < n; i++) { const a = (i * 37.7) % this.W, L = 7 + (i * 13) % 9, y = ((i * 29 + this.ws * 105 * Math.sign(this.wx)) % 100 + 100) % 100; x.beginPath(); x.moveTo(a * k, y * k); x.quadraticCurveTo((a + 1.6) * k, (y + L / 2) * k, a * k, (y + L) * k); x.stroke(); } x.globalAlpha = 1; }
  }
}

export class FlyView {
  constructor(root, { race, players, me, now, send, code, onEnd, debug }) {
    Object.assign(this, { race, me, now, send, onEnd }); this.P = new Map(players.map(p => [p.id, p])); this.C = course(race.seed); this.b = newBird(); this.ids = race.ids.filter(id => this.P.has(id)); this.spect = !race.ids.includes(me); this.gone = new Set(); this.acc = 0; this.count = 9; this.lastSend = 0; this.pend = 0;
    this.root = el(`<div class="race fly"><canvas class="gl"></canvas><div class="fh"><div class="lv"></div><div class="gp"><i></i><b>0</b></div></div><div class="toast"></div><div class="big"></div><div class="hint"><p class="tap">Toca para volar</p></div><div class="blow" hidden><b></b><button><span>¡SOPLA!</span><i></i></button><small>Entre todos los eliminados levantáis viento contra quien sigue volando</small></div><div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><b>Gira el móvil</b><span>Se juega en vertical</span></div></div>`);
    root.append(this.root); this.q = s => this.root.querySelector(s); this.s = new Stage(this.q('.gl'), race.seed, this.ids.map(id => this.P.get(id)), code); if (debug) this.debug(); if (this.spect) this.fallen('Entras en la próxima prueba'); this.lives();
    if (now() > race.startAt) this.q('.hint').remove(); const dn = e => { if (e.target.closest('.done button,.quit')) return; e.preventDefault(); if (e.target.closest('.blow button')) { this.puffs(); return; } this.tap(); }; this.root.addEventListener('pointerdown', dn); for (const n of ['touchstart', 'touchmove']) this.root.addEventListener(n, e => { if (!e.target.closest('.done button,.quit')) e.preventDefault(); }, { passive: false }); this.root.addEventListener('contextmenu', e => e.preventDefault());
    this.kd = e => { if ((e.key === ' ' || e.key === 'ArrowUp') && !e.repeat) { e.preventDefault(); this.b.out || this.spect ? this.puffs() : this.tap(); } }; addEventListener('keydown', this.kd); this.onR = () => this.s.size(); addEventListener('resize', this.onR); this.last = performance.now(); const f = () => { if (this.dead) return; this.raf = requestAnimationFrame(f); this.frame(); }; f();
  }
  debug() { this.dbg = !this.dbg; this.q('.fps').hidden = !this.dbg; }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); removeEventListener('keydown', this.kd); removeEventListener('resize', this.onR); this.root.remove(); }
  tap() { if (this.spect || this.b.out || this.now() < this.race.startAt) return; this.pend++; sfx('flap'); }
  puffs() { if (!this.bl) return; this.send({ t: 'blow' }); buzz(12); sfx('puff'); const b = this.q('.blow button'); b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); }
  toast(h, c = '') { const t = this.q('.toast'), n = el(`<div class="${c}">${h}</div>`); t.prepend(n); while (t.children.length > 1) t.lastChild.remove(); setTimeout(() => n.remove(), 1700); }
  big(h, c = '') { this.q('.big').innerHTML = h ? `<div class="${c}">${h}</div>` : ''; }
  lives() { const l = this.b.out || this.spect ? 0 : this.b.l; this.q('.lv').innerHTML = Array.from({ length: Math.max(LIVES, l) }, (_, i) => `<svg viewBox="0 0 24 24" class="${i < l ? '' : 'no'}"><path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-1.5A5 5 0 0 1 22 8c0 4-3 7-10 13z"/></svg>`).join(''); this.q('.gp b').textContent = this.b.g % 12 + '/12'; }
  fallen(t) { this.bl = true; this.q('.hint')?.remove(); const b = this.q('.blow'); b.hidden = false; b.firstChild.textContent = t; }
  msg(m) {
    if (m.t === 's') { this.w = m.w; for (const [id, y, v, l, g, t] of m.k) { if (l > 0 && id !== this.me && t) this.s.note(id, (t - this.race.startAt) / 1000, y, v); if (l <= 0) this.gone.add(id); if (id === this.me && !this.sync && !this.spect) { this.sync = true; if (l <= 0) { this.b.out = .1; this.b.y = 200; this.fallen('Ya estás fuera'); this.lives(); } else if (this.now() > this.race.startAt + 1500) { this.b.l = l; this.b.g = g; this.b.y = 45; this.b.inv = 3; const X = dist((this.now() - this.race.startAt) / 1000); while (this.C.g[this.b.next].x < X) this.b.next++; this.lives(); } } } }
    else if (m.t === 'fx' && m.f === 'wind') { this.wd = m; this.toast(m.dir < 0 ? '¡Viento hacia arriba!' : '¡Viento hacia abajo!', 'bad'); sfx('wind'); if (!this.b.out) buzz([40, 40, 40]); }
    else if (m.t === 'fx' && m.f === 'out') { const s = this.s.at(m.id, this.tt || 0); this.gone.add(m.id); if (s) this.s.puff(this.s.x0, s[0], [this.s.heads.get(m.id)?.col || '#fff', '#fff4dc']); if (this.onEnd && m.left <= 1) this.finish(); }
  }
  finish() { if (this.fd || !this.onEnd) return; this.fd = true; setTimeout(() => { if (this.dead) return; const t = this.b.out, d = this.q('.done'); this.q('.blow').hidden = true; d.hidden = false; d.innerHTML = `<b class="mt">${t ? t.toFixed(1).replace('.', ',') + ' s' : '¡Ganas!'}</b><p>${this.b.g} ${this.b.g === 1 ? 'uva' : 'uvas'}</p><button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>`; d.onclick = e => { const a = e.target.dataset?.a; if (a) this.onEnd(a); }; }, 900); }
  ev = n => {
    const s = this.s, b = this.b; if (n === 'flap') { s.parts.push({ x: s.x0 - 3, y: b.y + 3, vx: -16, vy: 20, l: .3, r: .9, c: '#fff4dc' }); } else if (n === 'gate') sfx('gate'); else if (n === 'uva') { for (const u of b.got) if (!s.eaten.has(u)) { s.eaten.add(u); s.puff(s.x0, b.y, ['#c4e05a', '#f3fbc4'], 10, 26); } sfx('uvita'); buzz(10); this.lives(); }
    else if (n === 'vida') { sfx('fin'); this.toast('¡12 uvas! Vida extra', 'good'); this.lives(); } else if (n === 'hit') { sfx('wall'); buzz(120); this.shake = .4; s.puff(s.x0, b.y, ['#fff4dc', '#ffd23f', '#e4412f'], 18, 40); this.toast(b.l === 1 ? '¡Última vida!' : `Te quedan ${b.l} vidas`, 'bad'); this.lives(); }
    else if (n === 'out') { sfx('hurt'); buzz([150, 60, 250]); this.shake = .6; s.puff(s.x0, b.y, ['#fff4dc', '#ffd23f', '#e4412f'], 34, 55); this.lives(); this.outMsg = { t: 'out', s: +b.out.toFixed(2), g: b.g, st: b.st }; this.send(this.outMsg); if (this.onEnd) this.finish(); else setTimeout(() => !this.dead && this.fallen('¡Al suelo!'), 1000); }
  };
  frame() {
    const p = performance.now(), dt = Math.min(.1, (p - this.last) / 1000); this.ft = (this.ft || 16) * .95 + (p - this.last) * .05; this.last = p; const now = this.now(), R0 = this.race, t = this.tt = (now - R0.startAt) / 1000, b = this.b, s = this.s;
    const left = Math.ceil(-t); if (left !== this.count) { if (left <= 3 && left > 0) { this.big(left); sfx('beep'); } if (left <= 0 && this.count > 0 && this.count < 9) { this.big('¡YA!', 'go'); sfx('go'); this.q('.hint')?.classList.add('bye'); setTimeout(() => { this.big(''); this.q('.hint')?.remove(); }, 700); } this.count = Math.max(0, left); }
    const w = this.wd && now > this.wd.at && now < this.wd.end ? this.wd.dir : 0; this.py = b.y;
    if (!this.spect) { this.acc = Math.min(.12, this.acc + dt); const H = 1 / 120; while (this.acc >= H) { this.acc -= H; if (this.pend && t > 0) { this.pend = 0; flap(b, this.ev); } stepBird(b, H, t - this.acc, this.C, w, this.ev); }
      if (!b.out && now - this.lastSend > 95) { this.lastSend = now; this.send({ t: 'p', k: [+b.y.toFixed(1), Math.round(b.v), b.l, b.g, Math.round(now)] }); if ((this.n = (this.n || 0) + 1) % 30 === 0) this.send({ t: 'st', st: b.st }); } }
    this.shake = Math.max(0, (this.shake || 0) - dt); s.begin(t, dt, w); if (this.shake) s.x.translate(0, 0);
    let i = 0; for (const id of this.ids) { if (id === this.me || this.gone.has(id)) continue; const dx = (i++ % 6) * -1.5 - 1, d = .2 - dx / speed(t), q = t < 0 ? [44 + Math.sin(t * 4 + i) * 1.6, 0] : s.at(id, t - d); if (q) s.bird(id, s.x0 + dx, q[0], q[1], { a: this.bl ? .9 : .32, s: .92 }); }
    if (!this.spect && b.y < 130) s.bird(this.me, s.x0, b.y, b.v, { s: 1.06, inv: b.inv, out: b.out }); s.end(); this.root.style.setProperty('--sh', this.shake ? Math.sin(p) * this.shake * 14 + 'px' : '0px');
    if (this.bl) this.q('.blow i').style.width = (this.w || 0) + '%'; if (this.dbg) this.q('.fps').textContent = `${Math.round(1000 / this.ft)} fps${this.ping ? ' · ' + Math.round(this.ping()) + ' ms' : ''}`;
  }
}
export function practiceFly(root, me, { n = 5, onExit }) {
  const names = ['Paquita', 'Turbo', 'Curro', 'Lola', 'Chispas', 'Maruja', 'Bigotes'], bots = names.slice(0, n).map((name, i) => ({ id: 'b' + i, name, av: (i * 5 + 3 + (me.av || 0)) % 12, n: i + 1, team: -1, bot: true })), players = [...bots, { ...me, id: 'me', n: 0, team: -1 }], ids = players.map(p => p.id), seed = Math.random() * 1e9 | 0, startAt = Date.now() + 3600, now = () => Date.now(); let view, bd;
  const core = new FlyCore({ ids, bots: bots.map(b => b.id), seed, startAt, now, emit: m => { view.msg(m); bd.fx(m); } }); bd = new FlyBots(seed, bots, { now, startAt, send: (id, m) => core.handle(id, m) }); const cur = {}, stop = cur.stop = () => { clearInterval(iv); view.destroy(); };
  cur.view = view = new FlyView(root, { race: { seed, startAt, ids }, players, me: 'me', now, send: m => core.handle('me', m), onEnd: a => { stop(); onExit(a === 'again'); } }); let last = Date.now(), c = 0; const iv = setInterval(() => { const t = Date.now(); let dt = Math.min(.3, (t - last) / 1000); last = t; while (dt > 0) { const h = Math.min(dt, 1 / 60); bd.step(h); dt -= h; } bd.pack().forEach(([id, ...m]) => core.pos(id, m)); if (++c % 3 === 0) view.msg(core.snap()); }, 33);
  const x = el('<button class="quit" aria-label="Salir">×</button>'); x.onclick = () => { stop(); onExit(); }; view.root.append(x); return cur;
}

// Retransmisión en la tele
export class FlyTV {
  constructor(r, { P, now, send, code, before, song }) {
    this.race = r; this.now = now; this.P = P; this.gone = new Set(); this.count = 9; this.root = el('<div id="tv" class="ftv"><canvas class="gl"></canvas><div class="lap"></div><div class="feed"></div><div class="big"></div><div class="wind"><b>Viento</b><i><u></u></i></div></div>'); document.body.insertBefore(this.root, before); this.q = s => this.root.querySelector(s); this.ids = r.ids; this.s = new Stage(this.q('.gl'), r.seed, r.ids.map(P), code, { tv: true }); this.names = r.ids.length <= 10; this.song = song;
    const bots = r.ids.filter(id => P(id).bot).map(id => ({ id })); if (bots.length) this.bd = new FlyBots(r.seed, bots, { now, startAt: r.startAt, send: (id, m) => send({ t: 'bot', id, m }) }); this.lb = Date.now(); this.iv = setInterval(() => { if (!this.bd) return; const n = Date.now(); let dt = Math.min(1, (n - this.lb) / 1000); this.lb = n; while (dt > 0) { const h = Math.min(dt, 1 / 60); this.bd.step(h); dt -= h; } if (n - (this.bs || 0) > 95) { this.bs = n; send({ t: 'bots', k: this.bd.pack() }); } }, 40);
    this.onR = () => this.s.size(); addEventListener('resize', this.onR); this.last = performance.now(); const f = () => { if (this.dead) return; this.raf = requestAnimationFrame(f); if (!this.pause) this.frame(); }; f();
  }
  destroy() { this.dead = true; clearInterval(this.iv); cancelAnimationFrame(this.raf); removeEventListener('resize', this.onR); this.root.remove(); }
  feed(h) { const f = this.q('.feed'), n = el(`<div>${h}</div>`); f.prepend(n); while (f.children.length > 5) f.lastChild.remove(); setTimeout(() => n.remove(), 5000); }
  big(h, c = '') { this.q('.big').innerHTML = h ? `<div class="${c}">${h}</div>` : ''; }
  msg(m) {
    if (m.t === 's') { this.w = m.w; let up = 0; for (const [id, y, v, l, g, t] of m.k) { if (l > 0) { up++; if (t) this.s.note(id, (t - this.race.startAt) / 1000, y, v); const o = this.lv?.get(id); if (o > l) sfx('wall'); (this.lv ||= new Map()).set(id, l); } else this.gone.add(id); } this.up = up; }
    else if (m.t === 'fx') { this.bd?.fx(m); const nm = id => `<b style="color:${colorOf(this.P(id))}">${esc(this.P(id).name)}</b>`; if (m.f === 'out') { this.fall ||= new Map(); this.fall.set(m.id, 0); this.feed(`${nm(m.id)} se estrella`); sfx('hurt'); if (m.left === 1 && this.ids.length > 1) { const w = this.ids.find(id => id !== m.id && !this.gone.has(id) && !this.fall.has(id)); if (w) setTimeout(() => { this.big(`¡Gana ${esc(this.P(w).name)}!`, 'win'); sfx('fin'); }, 700); } if (m.left === 3) this.song?.('fly', true); } else if (m.f === 'wind') { this.wd = m; sfx('wind'); this.feed(`Los caídos soplan ${m.dir < 0 ? 'hacia arriba' : 'hacia abajo'}`); } }
  }
  frame() {
    const p = performance.now(), dt = Math.min(.1, (p - this.last) / 1000); this.last = p; const now = this.now(), t = (now - this.race.startAt) / 1000, s = this.s, n = this.ids.length;
    const left = Math.ceil(-t); if (left !== this.count) { if (left <= 3 && left > 0) { this.big(left); sfx('beep'); } if (left <= 0 && this.count > 0 && this.count < 9) { this.big('¡YA!', 'go'); sfx('go'); setTimeout(() => this.big(''), 800); } this.count = Math.max(0, left); }
    const w = this.wd && now > this.wd.at && now < this.wd.end ? this.wd.dir : 0; s.begin(t, dt, w); const sp = Math.min(7, 44 / Math.max(1, n));
    this.ids.forEach((id, i) => { const dx = -i * sp + 6, d = .22 + Math.max(0, 6 - dx) / speed(t); const f = this.fall?.get(id), q = t < 0 ? [44 + Math.sin(t * 4 + i * .7) * 2 + (i % 3 - 1) * 7 * Math.min(1, -t), 0] : s.at(id, f != null ? 1e9 : t - d); if (!q) return; if (f != null) { if (f > 1.6) return; if (!f) s.puff(s.x0 + dx, Math.min(90, q[0]), [s.heads.get(id)?.col || '#fff', '#fff4dc', '#ffd23f'], 26, 42); const g = f + dt; this.fall.set(id, g); s.bird(id, s.x0 + dx - g * 26, Math.min(q[0], 88) - 62 * g + 135 * g * g, 60, { out: 1, s: 1.05 }); return; } if (this.gone.has(id)) return; s.bird(id, s.x0 + dx, q[0], q[1], { s: n > 14 ? .95 : 1.12, name: this.names ? this.P(id).name : '' }); }); s.end();
    const u = this.up ?? n, tx = t < 0 ? '' : u > 1 ? `Quedan ${u} en el aire` : ''; if (this.tx !== tx) { this.tx = tx; const l = this.q('.lap'); l.textContent = tx; l.hidden = !tx; } this.q('.wind').hidden = !(this.gone.size && t > 0); this.q('.wind u').style.width = (this.w || 0) + '%';
  }
}
