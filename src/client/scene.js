import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { at, mod, ROAD, EDGE, obstAt } from '../shared/track.js';
import { F } from '../shared/kart.js';
import { colorOf } from './art.js';
import { Fleet, Hero, pose } from './fleet.js';
import { TEMA, enRio, decorado, bloques, sombras } from './sol.js';
import { Cine } from './cine.js';
import { boveda, hierba, asfalto, bordes, lacado, publico, arco, Particulas } from './ciudad.js';
import { Flota, Protagonista } from './coches.js';

const THEMES = {
  sol: TEMA,
  city:   { sky: ['#0b1a3a', '#28397a', '#e07a5a'], fog: '#43467a', fogD: [100, 350], ground: '#1d434a', road: '#3a3d52', side: '#24564a', curb: ['#e4412f', '#fff4dc'], wall: '#f2c14e', wall2: '#e4412f', skirt: '#4b4f6b', sun: ['#ffe2b8', 2], amb: ['#a4b4ff', '#4a6a60', 2.1], stars: true },
  snow:   { sky: ['#3f9fd0', '#9fdcf0', '#fff1dc'], fog: '#d9eef2', fogD: [110, 380], ground: '#eef6f7', road: '#7a6a72', side: '#fbf4ea', curb: ['#c8324a', '#ffffff'], wall: '#8a4a24', wall2: '#f1cf94', skirt: '#a9693d', sun: ['#fff6e0', 2.4], amb: ['#d8f2ff', '#e8dccb', 1.8] },
  harbor: { sky: ['#4a2a6e', '#e8596a', '#ffc46b'], fog: '#f08a6a', fogD: [120, 420], ground: '#1f6f86', road: '#5b4a5e', side: '#d9a066', curb: ['#fff4dc', '#1f7f8e'], wall: '#fff4dc', wall2: '#e4412f', skirt: '#7a4a3a', sun: ['#ffd09a', 2.3], amb: ['#ffc0b0', '#4a5a80', 1.7] },
};
const col = c => new THREE.Color(c);
export const paint = (g, c) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, a = new Float32Array(n * 3), k = col(c); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g; };
export const box = (w, h, d, x, y, z, c, rx = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); g.translate(x, y, z); return paint(g, c); };
export const cyl = (r1, r2, h, x, y, z, c, n = 10, rot) => { const g = new THREE.CylinderGeometry(r1, r2, h, n); if (rot) g.rotateZ(Math.PI / 2); g.translate(x, y, z); return paint(g, c); };
export const ball = (r, x, y, z, c, n = 1) => { const g = new THREE.IcosahedronGeometry(r, n); g.translate(x, y, z); return paint(g, c); };
// Oscurece la base para dar volumen sin luces
const ground = (g, h, k = .5) => { const p = g.attributes.position, c = g.attributes.color; for (let i = 0; i < p.count; i++) { const u = k + (1 - k) * Math.min(1, Math.max(0, p.getY(i) / h)); c.setXYZ(i, c.getX(i) * u, c.getY(i) * u, c.getZ(i) * u); } return g; };
export const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };

// Cinta continua entre dos desplazamientos laterales
function ribbon(T, d0, y0, d1, y1, color, mat, uvLen, side = 0) {
  const n = T.L; if (uvLen) uvLen = n / Math.round(n / uvLen); const pos = [], cl = [], uv = [], idx = [], o = {};
  for (let i = 0; i <= n; i++) {
    const s = i % n; at(T, s, 0, o); const v0 = typeof y0 === 'function' ? y0(o.y, s) : o.y + y0, v1 = typeof y1 === 'function' ? y1(o.y, s) : o.y + y1;
    pos.push(o.x - o.tz * d0, v0, o.z + o.tx * d0, o.x - o.tz * d1, v1, o.z + o.tx * d1);
    if (color) { const c = col(color(s)); cl.push(c.r, c.g, c.b, c.r, c.g, c.b); }
    if (side) uv.push(-side * i / uvLen, side < 0 ? 1 : 0, -side * i / uvLen, side < 0 ? 0 : 1); else if (uvLen) uv.push(0, i / uvLen, 1, i / uvLen);
    if (i < n && !T.inGap(i) && !T.inGap(i + 1)) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  if (color) g.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); if (uvLen) g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; return m;
}

function labelTexture(name, color) {
  return canvasTex(512, 112, (x) => { x.font = '800 60px "Figtree Variable", sans-serif'; const w = Math.min(490, x.measureText(name).width + 56); x.fillStyle = 'rgba(14,42,34,.9)'; x.beginPath(); x.roundRect(256 - w / 2, 12, w, 86, 43); x.fill(); x.fillStyle = color; x.beginPath(); x.arc(256 - w / 2 + 28, 55, 10, 0, 7); x.fill(); x.fillStyle = '#fff4dc'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(name, 266, 58, w - 50); });
}

export class World {
  constructor(canvas, T, { code = '', big = false, dpr = 2 } = {}) {
    this.T = T; this.code = code; this.big = big; this.karts = new Map(); this.fc = 0; this.th = THEMES[T.theme]; this.sol = T.theme === 'sol';
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: !this.sol, powerPreference: 'high-performance' });
    this.maxPR = Math.min(devicePixelRatio || 1, dpr); this.pr = this.maxPR; r.setPixelRatio(this.pr);
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(70, 1, .3, 900); this.tmp = {}; this.v = new THREE.Vector3(); this.look = new THREE.Vector3(); if (this.sol) { this.cine = new Cine(r, big, true); this.viento = { value: 0 }; }
    this.stat = []; this.build(); this.sc(new THREE.Mesh(mergeGeometries(this.stat), this.vc)).receiveShadow = true; this.stat = null; if (this.sol) sombras(this); this.parts(); this.resize(); this.calienta();
  }
  resize() { const c = this.r.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight; if (w === this.w && h === this.hh) return; this.w = w; this.hh = h; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  // Pilotos: se añaden aparte para poder cargar el circuito antes de saber quién corre
  people(players, me) {
    const mine = players.find(p => p.id === me); if (mine) this.hero = new (this.sol ? Protagonista : Hero)(this.scene, mine, this.code);
    this.fleet = new (this.sol ? Flota : Fleet)(this.scene, players.filter(p => p !== mine), { code: this.code, big: this.big, opacity: this.big ? 1 : .38 });
    for (const p of players) { const k = { p, c: colorOf(p), spin: 0, yaw: 0, rl: 0, bob: Math.random() * 9 }; this.karts.set(p.id, k); if (this.big) this.label(k); }
    if (this.big && !this.sol) { this.fleet.body.castShadow = true; this.gm.castShadow = true; this.fleet.sh.material.opacity = .45; }
    this.calienta();
  }
  // Deja listos los programas de la gráfica antes de salir
  calienta() { if (this.sol) this.render(); else this.r.compile(this.scene, this.cam); }
  // Rayas de velocidad pegadas a la cámara
  streaks(on, dt) {
    this.turbo = on;
    if (!this.sl) { const n = 34, p = new Float32Array(n * 6), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); this.sl = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, fog: false, depthTest: false })); this.sl.frustumCulled = false; this.sl.renderOrder = 9; this.sl.q = Array.from({ length: n }, () => ({ a: Math.random() * 6.28, r: 1.5 + Math.random() * 1.6, z: Math.random() * 14 })); this.cam.add(this.sl); this.scene.add(this.cam); }
    const m = this.sl.material; m.opacity += ((on ? .55 : 0) - m.opacity) * Math.min(1, dt * 8); this.sl.visible = m.opacity > .02; if (!this.sl.visible) return; const p = this.sl.geometry.attributes.position; this.sl.q.forEach((q, i) => { q.z -= dt * 38; if (q.z < 1) { q.z = 14; q.a = Math.random() * 6.28; } const x = Math.cos(q.a) * q.r, y = Math.sin(q.a) * q.r * 1.5; p.setXYZ(i * 2, x, y, -q.z); p.setXYZ(i * 2 + 1, x, y, -q.z - 1.7); }); p.needsUpdate = true;
  }
  // El público solo se dibuja cuando se puede ver
  near(s) { const L = this.T.L; this.cm.visible = mod(s + 110, L) < 175 || mod(s - this.ms + 110, L) < 150; }
  sc(m) { m.matrixAutoUpdate = false; m.updateMatrix(); this.scene.add(m); return m; }
  // Ajusta la resolución a lo que aguanta cada móvil. Si bajar no ayuda (ahorro de batería a 30 fps), la recupera.
  pace(dt) {
    if (dt > .4) return; this.ft = (this.ft || 16) * .95 + dt * 1000 * .05; if (++this.fc < 70 || this.lock) return; this.fc = 0;
    if (this.try) { if (this.ft > this.try * .9) { this.pr = this.old; this.lock = true; this.r.setPixelRatio(this.pr); } this.try = 0; }
    if (this.ft > 20 && this.pr > 1 && !this.lock) { this.old = this.pr; this.try = this.ft; this.pr = Math.max(1, this.pr * .78); this.r.setPixelRatio(this.pr); }
    // Si con menos resolución aún va justo: primero fuera el suavizado de bordes y luego la hierba suelta
    else if (this.cine && this.ft > 21 && !this.lock) { if (!this.cine.poco) this.cine.ligero(); else this.matas?.forEach((m) => (m.visible = false)); }
  }
  build() {
    const T = this.T, th = this.th, sc = this.scene, rnd = rng(77 + T.L);
    sc.fog = new THREE.Fog(th.fog, ...th.fogD);
    if (this.sol) { this.sky = boveda(this); sc.add(this.sky); } else {
    const sky = new THREE.SphereGeometry(700, 24, 14), sp = sky.attributes.position, sk = []; const [a, b, c] = th.sky.map(col);
    for (let i = 0; i < sp.count; i++) { const h = sp.getY(i) / 700, k = new THREE.Color(); h > .34 ? k.copy(b).lerp(a, Math.min(1, (h - .34) * 1.8)) : k.copy(c).lerp(b, Math.max(0, (h + .02) / .36)); sk.push(k.r, k.g, k.b); }
    sky.setAttribute('color', new THREE.Float32BufferAttribute(sk, 3)); this.sky = new THREE.Mesh(sky, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); this.sky.renderOrder = -1; sc.add(this.sky); }
    if (th.stars) { const p = []; for (let i = 0; i < 420; i++) { const u = rnd() * 6.28, h = .18 + rnd() * .8, q = Math.sqrt(1 - h * h); p.push(Math.cos(u) * q * 640, h * 640, Math.sin(u) * q * 640); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); this.stars = new THREE.Points(g, new THREE.PointsMaterial({ color: '#fff4dc', size: 2.2, sizeAttenuation: false, fog: false })); sc.add(this.stars); }
    sc.add(new THREE.HemisphereLight(...th.amb)); const sun = new THREE.DirectionalLight(...th.sun); sun.position.set(-60, 90, 40); sc.add(sun); this.sun = sun;
    if (this.big && !this.sol) { this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap; sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 10, far: 260 }); sun.shadow.bias = -.0012; sc.add(sun.target); }
    const gm = new THREE.Mesh(new THREE.CircleGeometry(700, 40).rotateX(-Math.PI / 2), this.sol ? hierba() : new THREE.MeshLambertMaterial({ map: this.floor(rnd) })); gm.receiveShadow = this.sol; gm.position.y = T.theme === 'harbor' ? -2.2 : -.05; sc.add(gm); const gy = gm.position.y;
    // Pista
    const vc = this.sol ? lacado() : new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); this.vc = vc;
    const rt = this.sol ? null : canvasTex(512, 512, (x) => { x.fillStyle = th.road; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { x.fillStyle = `rgba(${rnd() > .5 ? '255,255,255' : '0,0,0'},${rnd() * .075})`; const z = 1 + rnd() * 3; x.fillRect(rnd() * 512, rnd() * 512, z, z); }
      for (const [c, w] of [[150, 44], [362, 44]]) { const g = x.createLinearGradient(c - w, 0, c + w, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,.2)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(c - w, 0, w * 2, 512); }
      x.fillStyle = 'rgba(255,244,220,.92)'; x.beginPath(); x.roundRect(249, 20, 14, 210, 7); x.fill(); x.fillRect(12, 0, 9, 512); x.fillRect(491, 0, 9, 512); });
    if (rt) { rt.wrapT = THREE.RepeatWrapping; rt.anisotropy = 8; }
    this.sc(ribbon(T, -ROAD, 0, ROAD, 0, null, this.sol ? asfalto() : new THREE.MeshLambertMaterial({ map: rt, side: THREE.DoubleSide }), 14)).receiveShadow = true;
    const cu = s => th.curb[Math.floor(s / 3) % 2], sd = s => { const k = col(th.side); return k.offsetHSL(0, 0, Math.floor(s / 8) % 2 ? .025 : 0); }, wl = s => Math.floor(s / 6) % 4 ? th.wall : th.wall2, W = EDGE + 1.1;
    // Vallas con carteles
    const bt = canvasTex(1024, 64, x => { const B = [['UVALIMPIADAS', '#e4412f', '#fff4dc'], ['¡FELIZ 2027!', '#fff4dc', '#a92619'], ['12 UVAS, 12 VUELTAS', '#1f6b43', '#d8f07a'], ['CAVA & TURRÓN', '#f2b632', '#4a2408']]; B.forEach(([t, a, b], i) => { x.fillStyle = a; x.fillRect(i * 256, 0, 256, 64); x.fillStyle = b; x.fillRect(i * 256, 0, 256, 5); x.fillRect(i * 256, 59, 256, 5); x.font = '30px "Bowlby One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, i * 256 + 128, 34, 226); }); });
    bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.anisotropy = 8; const bm = new THREE.MeshLambertMaterial({ map: bt, side: THREE.DoubleSide });
    for (const g of this.sol ? [] : [-1, 1]) {
      const R = (d0, y0, d1, y1, c) => this.stat.push((g > 0 ? ribbon(T, d0, y0, d1, y1, c, vc) : ribbon(T, -d1, y1, -d0, y0, c, vc)).geometry.toNonIndexed());
      R(ROAD - .05, .02, ROAD + .3, .14, cu); R(ROAD + .3, .14, ROAD + 1.05, .02, cu); R(ROAD + 1.05, .02, W, .02, sd); if (g < 0) sc.add(ribbon(T, -W, 1.05, -W, -.02, null, bm, 34, -1), ribbon(T, W, -.02, W, 1.05, null, bm, 34, 1)); R(W, 1.05, W + .35, 1.05, () => th.wall2);
      R(W + .35, 1.05, W + .35, y => y > 4 ? y - 1.3 : gy - .5, () => th.skirt);
    }
    this.stat.push(ribbon(T, W + .35, y => y > 4 ? y - 1.3 : gy, -W - .35, y => y > 4 ? y - 1.3 : gy, () => th.skirt, vc).geometry.toNonIndexed());
    const far = (x, z) => { let m = 1e9; for (let i = 0; i < T.L; i += 3) { const q = T.p[i]; m = Math.min(m, (q[0] - x) ** 2 + (q[2] - z) ** 2); } return Math.sqrt(m); };
    if (this.sol) bordes(this, gy, far, enRio(T));
    // Pilares de los puentes
    const pil = []; for (let i = 0; i < T.L; i += 16) if (T.p[i][1] > 4 && !T.inGap(i)) for (const g of [-1, 1]) { const o = at(T, i, g * (W - .5)); let ok = true; for (let j = 0; j < T.L; j += 2) if (Math.abs(T.p[j][1] - o.y) > 4 && Math.hypot(T.p[j][0] - o.x, T.p[j][2] - o.z) < W + 2) ok = false; if (ok) pil.push(cyl(.9, 1.2, o.y - gy, o.x, (o.y + gy) / 2 - .6, o.z, th.skirt, 8)); }
    this.stat.push(...pil);
    // Meta
    const flag = canvasTex(256, 64, x => { for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#1b1512' : '#fff4dc'; x.fillRect(i * 16, j * 16, 16, 16); } });
    const orient = (o, s, d, y = 0) => { at(T, s, d, this.tmp); o.position.set(this.tmp.x, this.tmp.y + y, this.tmp.z); o.rotation.y = Math.atan2(-this.tmp.tx, -this.tmp.tz); return o; };
    sc.add(orient(new THREE.Mesh(new THREE.PlaneGeometry(ROAD * 2, 3.4).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: flag })), 0, 0, .05));
    const arch = (s, txt, c1, c2) => {
      if (this.sol) return arco(this, orient, s, txt, c1, c2);
      const g = new THREE.Group(), W2 = W + .8; g.add(new THREE.Mesh(mergeGeometries([cyl(.55, .7, 11, -W2, 5, 0, c1), cyl(.55, .7, 11, W2, 5, 0, c1), box(W2 * 2 + 2, 3.6, .8, 0, 11.2, 0, c1), ball(1, -W2 - 1, 13.6, 0, c2), ball(1, W2 + 1, 13.6, 0, c2)]), vc));
      const tx = canvasTex(1024, 150, (x) => { x.fillStyle = c1; x.fillRect(0, 0, 1024, 150); x.fillStyle = c2; x.font = '104px "Bowlby One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 512, 82, 980); });
      for (const f of [0, Math.PI]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(W2 * 2, 3.5), new THREE.MeshBasicMaterial({ map: tx, fog: false })); m.position.set(0, 11.2, f ? -.42 : .42); m.rotation.y = f; g.add(m); } sc.add(orient(g, s, 0)); };
    arch(0, 'UVALIMPIADAS', this.sol ? '#f0332a' : '#e4412f', this.sol ? '#ffffff' : '#fff4dc'); let ms = T.L * .5 | 0; const hard = i => (this.sol && Math.abs(T.k[mod(Math.round(i), T.L)]) > .008) || T.inGap(i) || T.ramps.some(r => mod(i - r.s + 18, T.L) < 60) || T.obst.some(o => mod(i - o.s + 16, T.L) < 32) || (T.tunnel && mod(i - T.tunnel.a + 8, T.L) < T.tunnel.b - T.tunnel.a + 16) || (T.cannon && mod(i - T.cannon.a + 24, T.L) < T.cannon.b - T.cannon.a + 48); while (hard(ms)) ms++; this.ms = ms; this.hard = hard;
    arch(ms, '¡FELIZ 2027!', this.sol ? '#ffc21f' : '#0e2a22', this.sol ? '#ffffff' : '#c4e05a');
    // Guirnaldas de luces
    const lc = ['#ffd45e', '#ff6b5e', '#8fe07a', '#7fd0ff', '#ff9ec0'], bulbs = [];
    for (let s = 30; s < T.L; s += 42) { if (Math.abs(s - ms) < 14 || hard(s)) continue; const L = at(T, s, -W, {}), R = at(T, s, W, {}); let hi = false; for (let j = 0; j < T.L; j += 2) if (T.p[j][1] - L.y > 5 && Math.hypot(T.p[j][0] - (L.x + R.x) / 2, T.p[j][2] - (L.z + R.z) / 2) < 26) hi = true; if (hi) continue;
      for (const q of [L, R]) bulbs.push(cyl(.16, .22, 9.4, q.x, q.y + 4.4, q.z, '#4a3a34', 6)); for (let i = 1; i < 12; i++) { const u = i / 12; bulbs.push(ball(.27, L.x + (R.x - L.x) * u, L.y + 9 - Math.sin(u * Math.PI) * 1.7, L.z + (R.z - L.z) * u, lc[i % 5], this.sol ? 2 : 1)); } }
    this.sc(new THREE.Mesh(mergeGeometries(bulbs), new THREE.MeshBasicMaterial({ vertexColors: true, color: this.sol ? new THREE.Color(1.8, 1.8, 1.8) : '#ffffff' }))); this.sol ? publico(this, rnd) : this.crowd(rnd, W); this.features(W, gy, orient, rnd);
    this.decor(rnd, far, gy);
    if (T.theme === 'snow') this.clouds(rnd, '#ffffff'); if (T.theme === 'harbor') this.clouds(rnd, '#ffb38a');
    // Turbos
    this.padTex = canvasTex(128, 128, x => { x.fillStyle = '#ff5a2c'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#ffe27a'; for (const y of [0, 64]) { x.beginPath(); x.moveTo(8, y + 52); x.lineTo(64, y + 8); x.lineTo(120, y + 52); x.lineTo(120, y + 28 + 24 - 24); x.lineTo(64, y - 16); x.lineTo(8, y + 28); x.fill(); } }); this.padTex.wrapT = THREE.RepeatWrapping; this.padTex.repeat.set(1, 1.5);
    for (const p of T.pads) { const m = orient(new THREE.Mesh(new THREE.PlaneGeometry(4.6, 6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: this.padTex, color: this.sol ? new THREE.Color(1.5, 1.5, 1.5) : '#ffffff' })), p.s, p.d, .08); at(T, p.s, 0, this.tmp); m.rotation.order = 'YXZ'; m.rotation.x = Math.atan(this.tmp.ty); sc.add(m); }
    // Regalos
    // Regalos: caja translúcida con brillo, todos en una sola llamada
    const gg = mergeGeometries([box(1.75, 1.6, 1.75, 0, 0, 0, '#ffffff'), box(1.95, .42, 1.95, 0, .78, 0, '#ffffff'), box(.44, 2.06, 1.99, 0, .02, 0, '#fff4dc'), box(1.99, 2.06, .44, 0, .02, 0, '#fff4dc'), ball(.36, -.34, 1.26, 0, '#ffe08a', 1), ball(.36, .34, 1.26, 0, '#ffe08a', 1)]); this.gm = this.sol ? bloques(this, T.boxes.length) : new THREE.InstancedMesh(gg, vc, T.boxes.length); this.gm.frustumCulled = false; sc.add(this.gm);
    this.gp = T.boxes.map((b, i) => { at(T, b.s, b.d, this.tmp); this.gm.setColorAt(i, col(['#ff4a36', '#ffc22e', '#2fb4ff', '#7ed83a'][i % 4])); return { x: this.tmp.x, y: this.tmp.y + 1.75, z: this.tmp.z, on: 1, z0: 1 }; }); this.go = new THREE.Object3D();
    this.traps = new Map(); this.trapG = mergeGeometries([box(2, .5, 2, 0, .25, 0, '#8a4a24'), box(2.02, .16, 2.02, 0, .56, 0, '#fff0d0'), ball(.24, .5, .62, .3, '#f1cf94', 0), ball(.24, -.4, .62, -.5, '#f1cf94', 0), cyl(1.7, 1.9, .08, 0, .05, 0, '#b0703a', 12)]);
    this.shots = [];
  }
  inst(geo, list, mat = this.vc) { if (!list.length) return; const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(); list.forEach((q, i) => { o.position.set(q.x, q.y || 0, q.z); o.rotation.y = q.r || 0; o.scale.set(q.s || 1, q.h || q.s || 1, q.s || 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (q.c) m.setColorAt(i, col(q.c)); }); m.frustumCulled = false; this.scene.add(m); return m; }
  decor(rnd, far, gy) {
    // Deja despejados los saltos para que la cámara de la tele los vea enteros
    const Z = this.T.gaps.map(g => { const m = at(this.T, (g.a + g.b) / 2, 0, {}), c = this.T.cannon && g.a > this.T.cannon.a; return { m, l: (g.b - g.a) / 2 + (c ? 34 : 38), w: c ? 52 : 33 }; }), clear = q => !Z.some(({ m, l, w }) => { const x = q.x - m.x, z = q.z - m.z; return Math.abs(x * m.tx + z * m.tz) < l && Math.abs(-x * m.tz + z * m.tx) < w; });
    const T = this.T, near = (n, dmin, dmax, size = 0) => { const o = []; let g = 0; while (o.length < n && g++ < n * 30) { const s = rnd() * T.L, d = (rnd() > .5 ? 1 : -1) * (dmin + rnd() * (dmax - dmin)), q = at(T, s, d, {}); if (clear(q) && far(q.x, q.z) > dmin - 1 && !o.some(w => Math.hypot(w.x - q.x, w.z - q.z) < size)) o.push({ x: q.x, z: q.z, y: gy, r: Math.atan2(-q.tx, -q.tz) }); } return o; };
    if (this.sol) return decorado(this, rnd, far, gy);
    if (T.theme === 'city') {
      const win = canvasTex(128, 256, (x) => { x.fillStyle = '#fff'; x.fillRect(0, 0, 128, 256); for (let i = 0; i < 6; i++) for (let j = 0; j < 12; j++) { x.fillStyle = rnd() > .45 ? '#ffe09a' : '#2c3158'; x.fillRect(8 + i * 20, 8 + j * 21, 12, 13); } });
     
      const b = near(74, 25, 80, 13).map(q => ({ ...q, s: 9 + rnd() * 4, h: 14 + rnd() * 34, c: ['#7a5a8c', '#a8576a', '#4c6a94', '#c08a5a', '#5a8a86'][rnd() * 5 | 0] })); b.forEach(q => q.y = q.h / 2 - 1);
      const bg = new THREE.BoxGeometry(1, 1, 1), bc = []; for (let i = 0; i < 24; i++) { const u = bg.attributes.position.getY(i) < 0 ? .42 : 1.1; bc.push(u * .95, u * .92, u); } bg.setAttribute('color', new THREE.Float32BufferAttribute(bc, 3)); this.inst(bg, b, new THREE.MeshLambertMaterial({ map: win, vertexColors: true, emissive: '#6a5648', emissiveMap: win }));
      this.inst(mergeGeometries([box(1.12, .02, 1.12, 0, .505, 0, '#fff4dc'), box(.5, .06, .4, .1, .53, .1, '#e4412f')]), b);
      this.inst(mergeGeometries([cyl(.3, .4, 2.4, 0, 1.2, 0, '#6b4530', 6), ball(2, 0, 3.8, 0, '#2f7a4a'), ball(1.4, .9, 5, .3, '#3f9a55')]), near(46, 15, 23, 6).map(q => ({ ...q, s: .9 + rnd() * .5 })));
      const u = [cyl(.35, .5, 3, 0, 13.6, 0, '#7a4a22', 6)], rows = [[4, 11], [6, 9], [5, 6.6], [3, 4.4], [1, 2.4]]; for (const [n, y] of rows) for (let i = 0; i < n; i++) { const a = i / n * 6.28 + y, r = n > 1 ? .5 + n * .33 : 0; u.push(ball(1.55, Math.cos(a) * r, y, Math.sin(a) * r, i % 2 ? '#c4e05a' : '#aacb3e')); }
      this.inst(mergeGeometries(u), near(9, 17, 24, 30).map(q => ({ ...q, s: 1 + rnd() * .5 })));
    } else if (T.theme === 'snow') {
      const pine = mergeGeometries([cyl(.35, .45, 1.6, 0, .8, 0, '#6b4530', 6), cyl(0, 2.3, 3, 0, 2.8, 0, '#2d7d6b', 8), cyl(0, 1.8, 2.6, 0, 4.4, 0, '#36927c', 8), cyl(0, 1.2, 2.2, 0, 5.9, 0, '#fff', 8)]);
      this.inst(pine, near(150, 15, 80, 5).map(q => ({ ...q, s: .9 + rnd() * 1.1 })));
      const slab = [box(9, 3, 6, 0, 1.5, 0, '#a9693d'), box(9.1, .7, 6.1, 0, 3.2, 0, '#fff6e2')]; for (let i = 0; i < 16; i++) { const g = ball(.5, (rnd() - .5) * 8, .5 + rnd() * 2, (rnd() > .5 ? 1 : -1) * 3, '#f4d9a4', 0); slab.push(g); }
      this.inst(mergeGeometries(slab), near(16, 22, 50, 16).map(q => ({ ...q, r: rnd() * 6, s: 1 + rnd() * .9 })));
      const cane = []; for (let i = 0; i < 14; i++) { const a = i > 8 ? (i - 8) / 5 * Math.PI : 0; cane.push(ball(.62, i > 8 ? 1.5 - Math.cos(a) * 1.5 : 0, i > 8 ? 7.4 + Math.sin(a) * 1.5 : .4 + i * .82, 0, i % 2 ? '#e4412f' : '#fff')); }
      this.inst(mergeGeometries(cane), near(22, 14.5, 17, 16));
      const hills = []; for (let i = 0; i < 22; i++) { const a = i / 22 * 6.28 + rnd() * .2, R = 250 + rnd() * 80; hills.push({ x: Math.cos(a) * R, z: Math.sin(a) * R, y: 0, s: 60 + rnd() * 50, h: 50 + rnd() * 70, r: rnd() * 6 }); }
      this.inst(mergeGeometries([cyl(0, 1, 1, 0, .5, 0, '#a9d3df', 6), cyl(0, .42, .42, 0, .8, 0, '#fff', 6)]), hills);
    } else {
      const palm = [cyl(.25, .42, 7, 0, 3.5, 0, '#8a5a3a', 6)]; for (let i = 0; i < 7; i++) { const g = new THREE.ConeGeometry(.7, 4.6, 4); g.scale(1, 1, .25); g.rotateX(Math.PI / 2 + .5); g.translate(0, 6.6, 1.9); g.rotateY(i / 7 * 6.28); palm.push(paint(g, i % 2 ? '#2f8a5a' : '#3fa76a')); }
      const isl = near(56, 15, 22, 7).map(q => ({ ...q, s: .9 + rnd() * .5 })); this.inst(mergeGeometries(palm), isl); this.inst(cyl(3.2, 4, 2, 0, .4, 0, '#e3b475', 10), isl.map(q => ({ ...q, s: 1 })));
      const bot = mergeGeometries([cyl(2.4, 2.4, 9, 0, 4.5, 0, '#1f5a3c', 14), cyl(1, 2.4, 3.4, 0, 10.7, 0, '#1f5a3c', 14), cyl(.95, 1, 4.4, 0, 14.6, 0, '#1f5a3c', 12), cyl(1.1, 1.05, 2.8, 0, 16, 0, '#f2c14e', 12), cyl(2.46, 2.46, 4, 0, 5, 0, '#fff4dc', 14), cyl(2.5, 2.5, .5, 0, 6.4, 0, '#e4412f', 14)]);
      this.inst(bot, near(16, 19, 34, 18).map(q => ({ ...q, s: 1 + rnd() * .7 })));
      const cont = mergeGeometries([box(5, 5, 12, 0, 2.5, 0, '#ffffff'), box(5.1, .3, 12.1, 0, 5, 0, '#dddddd')]); this.inst(cont, near(40, 24, 52, 13).flatMap(q => { const n = 1 + rnd() * 3 | 0; return [...Array(n)].map((_, i) => ({ ...q, y: gy + i * 5.2, c: ['#e4412f', '#1f7f8e', '#f2b632', '#5b3a8c', '#e8e0cc'][rnd() * 5 | 0] })); }));
      const boat = mergeGeometries([box(4, 1.6, 11, 0, .6, 0, '#fff4dc'), box(4.1, .5, 11.1, 0, 1.3, 0, '#e4412f'), box(2.6, 2, 3, 0, 2.4, 1.5, '#fff'), cyl(.12, .16, 11, 0, 7, -1, '#6b4530', 6), (() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 12, -1, 0, 3, -1, 0, 3, 5], 3)); g.computeVertexNormals(); return paint(g, '#f2c14e'); })()]);
      this.boats = this.inst(boat, near(22, 55, 130, 24).map(q => ({ ...q, s: 1 + rnd(), r: rnd() * 6 })));
      const sun = new THREE.Mesh(new THREE.CircleGeometry(62, 40), new THREE.MeshBasicMaterial({ color: '#fff0b0', fog: false })); sun.position.set(-420, 70, -460); sun.lookAt(0, 20, 0); this.scene.add(sun);
    }
  }
  // Suelo: adoquín, nieve con huellas o agua que se mueve
  floor(rnd) {
    const k = this.T.theme, t = canvasTex(256, 256, x => { x.fillStyle = this.th.ground; x.fillRect(0, 0, 256, 256);
      if (k === 'harbor') { x.lineCap = 'round'; for (let i = 0; i < 46; i++) { const a = rnd() * 256, b = rnd() * 256, w = 12 + rnd() * 34; x.strokeStyle = `rgba(${rnd() > .45 ? '190,240,240' : '8,60,80'},${.12 + rnd() * .22})`; x.lineWidth = 2 + rnd() * 3; for (const [ox, oy] of [[0, 0], [256, 0], [-256, 0]]) { x.beginPath(); x.moveTo(a + ox, b + oy); x.quadraticCurveTo(a + ox + w / 2, b + oy - 7, a + ox + w, b + oy); x.stroke(); } } }
      else if (k === 'snow') for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(150,190,215,${rnd() * .16})`; x.beginPath(); x.ellipse(rnd() * 256, rnd() * 256, 8 + rnd() * 26, 5 + rnd() * 12, rnd(), 0, 7); x.fill(); }
      else { x.strokeStyle = 'rgba(255,255,255,.07)'; x.lineWidth = 3; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = `rgba(${rnd() > .5 ? '255,255,255' : '0,0,0'},${rnd() * .07})`; x.fillRect(i * 32, j * 32, 32, 32); x.strokeRect(i * 32, j * 32, 32, 32); } } });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(70, 70); t.anisotropy = 4; if (k === 'harbor') this.water = t; return t;
  }
  // Rampas, huecos, botella-cañón, obstáculos, túnel y señales de curva
  features(W, gy, orient, rnd) {
    const T = this.T, sc = this.scene, tmp = {}, stripes = canvasTex(256, 128, x => { x.fillStyle = '#1b1512'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#ffc22e'; for (let i = -1; i < 5; i++) { x.beginPath(); x.moveTo(i * 64, 128); x.lineTo(i * 64 + 64, 0); x.lineTo(i * 64 + 96, 0); x.lineTo(i * 64 + 32, 128); x.fill(); } }), arrows = canvasTex(256, 256, x => { x.fillStyle = '#e4412f'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#fff4dc'; for (const y of [18, 100, 182]) { x.beginPath(); x.moveTo(30, y + 56); x.lineTo(128, y); x.lineTo(226, y + 56); x.lineTo(226, y + 26 + 56 - 26); x.lineTo(226, y + 56); x.lineTo(196, y + 64); x.lineTo(128, y + 28); x.lineTo(60, y + 64); x.fill(); } });
    const wedge = (r, tex) => { const n = r.big ? 9 : 6, w = r.big ? W - .2 : r.w, v = [], u = [], P = (s, d, y) => { at(T, s, d, tmp); return [tmp.x, tmp.y + y, tmp.z]; }; const quad = (a, b, c, d, t) => { v.push(...a, ...b, ...c, ...b, ...d, ...c); u.push(...(t || [0, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1])); };
      for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, sa = r.s - r.len * (1 - a), sb = r.s - r.len * (1 - b), l = r.d - w, q = r.d + w, k = r.big ? 3 : 1; quad(P(sa, l, r.h * a + .06), P(sa, q, r.h * a + .06), P(sb, l, r.h * b + .06), P(sb, q, r.h * b + .06), [0, a, k, a, 0, b, k, a, k, b, 0, b]); for (const e of [l, q]) quad(P(sa, e, 0), P(sb, e, 0), P(sa, e, r.h * a + .06), P(sb, e, r.h * b + .06), Array(12).fill(.02)); }
      quad(P(r.s, r.d - w, -.1), P(r.s, r.d + w, -.1), P(r.s, r.d - w, r.h + .06), P(r.s, r.d + w, r.h + .06), Array(12).fill(.02));
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); tex.wrapS = THREE.RepeatWrapping; const m = this.sc(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: .35 }))); m.receiveShadow = true; };
    for (const r of T.ramps) wedge(r, arrows);
    // Bordes de los huecos
    for (const g of T.gaps) for (const [s, e] of [[Math.floor(g.a), -1], [Math.ceil(g.b) + 1, 1]]) { at(T, s, 0, tmp); const h = tmp.y > 4 ? 1.7 : tmp.y - gy + .4, m = new THREE.Mesh(new THREE.PlaneGeometry(W * 2 + .7, h), new THREE.MeshLambertMaterial({ map: stripes.clone(), side: THREE.DoubleSide, emissive: '#7a5a10', emissiveIntensity: .5 })); m.material.map.wrapS = THREE.RepeatWrapping; m.material.map.repeat.set(7, 1); orient(m, s, 0, -h / 2 + .03); sc.add(m); void e; }
    // Botella gigante que te dispara al otro lado
    if (T.cannon) {
      const g = new THREE.Group(), gl = new THREE.MeshLambertMaterial({ color: '#2c8a55', transparent: true, opacity: .5, side: THREE.DoubleSide, depthWrite: false }), so = o => new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, ...o }), tubeZ = (a, b, l, z, m) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(a, b, l, 28, 1, true).rotateX(-Math.PI / 2), m); q.position.z = z; g.add(q); return q; };
      tubeZ(W, W, 15, -6, gl); tubeZ(6.2, W, 8, -17.5, gl); tubeZ(5.6, 6.2, 7, -25, so({ color: '#f2c14e' })); tubeZ(6.6, 6.6, 1.6, -28.6, so({ color: '#d99a24' })); tubeZ(W + .15, W + .15, 1, 1.5, so({ color: '#f2c14e' }));
      const lb = canvasTex(1024, 256, x => { x.fillStyle = '#fff4dc'; x.fillRect(0, 0, 1024, 256); x.fillStyle = '#a92619'; x.fillRect(0, 14, 1024, 12); x.fillRect(0, 230, 1024, 12); x.font = '120px "Bowlby One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (const c of [256, 768]) x.fillText('¡DESCORCHE!', c, 134, 480); }); const L = new THREE.Mesh(new THREE.CylinderGeometry(W + .12, W + .12, 6.4, 40, 1, true).rotateY(Math.PI / 2).rotateZ(Math.PI / 2).rotateY(Math.PI / 2), so({ map: lb })); L.position.z = -6; g.add(L);
      orient(g, T.cannon.a + 2, 0, 1.6); g.rotateX(.13); sc.add(g); this.bottle = g;
    }
    // Obstáculos
    this.ob = T.obst.map(o => { const g = new THREE.Group(); let b; if (o.t === 'roll') { if (T.theme === 'snow') b = mergeGeometries([ball(o.r, 0, 0, 0, '#ffffff', 2), ...[...Array(12)].map(() => { const v = new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).setLength(o.r * .93); return ball(.55, v.x, v.y, v.z, '#c9e3ef', 0); })]); else { b = mergeGeometries([ball(o.r, 0, 0, 0, '#b9d940', 3), ball(o.r * .32, -.9, 1.6, .9, '#ecf7b0', 1), cyl(.24, .36, 1.8, 0, o.r + .6, 0, '#7a4a22', 7), (() => { const l = new THREE.IcosahedronGeometry(1, 1); l.scale(1.5, .22, .7); l.rotateZ(.35); l.translate(1.4, o.r + .75, 0); return paint(l, '#5fae48'); })(), ...[-1, 1].flatMap(e => [ball(.55, e * .85, .35, o.r * .86, '#ffffff', 1), ball(.27, e * .85, .3, o.r * 1.06, '#1b1512', 1)])]); } }
      else b = mergeGeometries([ball(o.r, 0, 0, 0, '#e4412f', 3), (() => { const q = new THREE.TorusGeometry(o.r + .02, .24, 6, 30).rotateX(Math.PI / 2); return paint(q, '#f2c14e'); })(), cyl(.5, .6, .8, 0, o.r + .2, 0, '#f2c14e', 10)]);
      const m = new THREE.Mesh(b, this.vc); m.castShadow = this.big; g.add(m); let rope = null;
      if (o.t === 'pend') { rope = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, 10, 6).translate(0, 5, 0), new THREE.MeshBasicMaterial({ color: '#3a2a24' })); g.add(rope); const fr = new THREE.Mesh(mergeGeometries([cyl(.6, .8, 15.5, -W - 1.2, 7, 0, '#e08a1e', 8), cyl(.6, .8, 15.5, W + 1.2, 7, 0, '#e08a1e', 8), box(W * 2 + 5, 1.5, 1.5, 0, 14.6, 0, '#f2a93a'), box(3, 1.2, 2.2, 0, 13.6, 0, '#4a3a34')]), this.vc); orient(fr, o.s, 0); sc.add(fr); }
      const sh = new THREE.Mesh(new THREE.CircleGeometry(o.r, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .34, depthWrite: false })); g.add(sh); sc.add(g); at(T, o.s, 0, tmp); return { o, g, m, sh, rope, ry: Math.atan2(-tmp.tx, -tmp.tz) }; });
    // Túnel de luces
    if (T.tunnel) { this.rings = []; const cs = ['#ff5a7a', '#ffc22e', '#5ad0ff', '#8fe04a']; for (let i = 0, s = T.tunnel.a; s < T.tunnel.b; s += 4.6, i++) { const m = new THREE.Mesh(World.ring ||= new THREE.TorusGeometry(W + .6, .34, 6, 26, Math.PI), new THREE.MeshBasicMaterial({ color: cs[i % 4], fog: false })); orient(m, s, 0, .2); m.scale.y = .8; sc.add(m); this.rings.push({ m, i, c: new THREE.Color(cs[i % 4]) }); } }
    // Flechas en el exterior de las curvas cerradas
    const sign = canvasTex(256, 128, x => { x.fillStyle = '#e4412f'; x.fillRect(0, 0, 256, 128); x.strokeStyle = '#fff4dc'; x.lineWidth = 26; x.lineJoin = 'miter'; for (const c of [40, 120, 200]) { x.beginPath(); x.moveTo(c - 16, 14); x.lineTo(c + 26, 64); x.lineTo(c - 16, 114); x.stroke(); } }), L = [], R = [];
    for (let i = 0; i < T.L && !this.sol; i += 6) { const k = T.k[i]; if (Math.abs(k) < .026 || T.inGap(i) || this.hard(i)) continue; const o = at(T, i, -Math.sign(k) * (W + .9), {}); (k > 0 ? R : L).push({ x: o.x, y: o.y + 2.3, z: o.z, r: Math.atan2(-o.tx, -o.tz) + Math.sign(k) * .35 }); }
    const sg = f => { const g = new THREE.PlaneGeometry(4.4, 2.1); if (f) { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, 1 - u.getX(i)); } return g; }, sm = new THREE.MeshBasicMaterial({ map: sign, side: THREE.DoubleSide }); if (!this.sol) { this.inst(sg(false), R, sm); this.inst(sg(true), L, sm); }
  }
  // Mueve lo que se mueve; el reloj es el del servidor
  animate(t, now) {
    if (this.water) this.water.offset.set(t * .012, Math.sin(t * .4) * .02); if (this.viento) this.viento.value = t;
    if (this.reloj) this.reloj.value = t;
    if (this.globos) this.globos.forEach((g, i) => { g.position.y = g.userData.y + Math.sin(t * .5 + i * 2) * 2.2; g.rotation.y = t * .08 + i; });
    if (this.espuma && Math.random() < .3) this.puff(...this.espuma, '#ffffff', 2, 7, 11, 1.5);
    for (const q of this.ob) { const p = obstAt(q.o, now, this.oq ||= {}), o = at(this.T, q.o.s, p.d, this.tmp); q.g.position.set(o.x, o.y + p.y + q.o.r, o.z); q.sh.position.y = -p.y - q.o.r + .12; q.m.rotation.set(0, q.ry, 0); if (q.rope) { const g = q.rope; g.position.y = q.o.r * .9; g.rotation.order = 'YXZ'; g.rotation.set(0, q.ry, p.a); q.m.rotation.order = 'YXZ'; q.m.rotation.z = p.a; } else if (this.T.theme === 'snow') { q.m.rotation.order = 'YXZ'; q.m.rotation.z = p.a; } else { q.m.position.y = Math.abs(Math.sin(t * 4)) * .3; q.m.rotation.set(0, q.ry, Math.sin(t * 4) * .16); } }
    if (this.rings) for (const r of this.rings) { const u = .35 + .9 * Math.pow(Math.max(0, Math.sin(t * 5 - r.i * .55)), 2); r.m.material.color.copy(r.c).multiplyScalar(u); }
  }
  // Público saltando junto a la meta; el salto lo calcula la gráfica
  crowd(rnd, W) {
    const T = this.T, g = mergeGeometries([(() => { const c = new THREE.CapsuleGeometry(.42, .75, 2, 6); c.translate(0, .8, 0); return paint(c, '#ffffff'); })(), paint(new THREE.SphereGeometry(.36, 7, 5).translate(0, 1.85, 0), '#f0b98c'), (() => { const c = new THREE.ConeGeometry(.24, .6, 7); c.translate(0, 2.42, 0); return paint(c, '#fff4dc'); })()]), L = [];
    for (const [a, b] of [[-46, 44], [this.ms - 20, this.ms + 20]]) for (let s = a; s < b; s += 1.15) for (const e of [-1, 1]) for (let r = 0; r < (this.big ? 3 : 2); r++) { if (rnd() < .18) continue; const o = at(T, s + rnd() * .5, e * (W + 1.4 + r * 1.35), {}); if (o.y > 4 || T.inGap(s)) continue; L.push({ x: o.x, y: o.y + .1 + r * .5, z: o.z, r: Math.atan2(o.tx * 0 - o.tz * -e, o.tx * -e), s: .92 + rnd() * .2, c: ['#e4412f', '#f2b632', '#3fa7d6', '#7fc241', '#f277a8', '#8f6be0', '#20b39a'][rnd() * 7 | 0] }); }
    const m = new THREE.MeshLambertMaterial({ vertexColors: true }); this.cu = { value: 0 }; m.onBeforeCompile = q => { q.uniforms.uTime = this.cu; q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.y += abs(sin(uTime * 5.5 + instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3)) * .42;'); };
    this.cm = this.inst(g, L, m);
    const st = []; for (const [a, b] of [[-46, 44], [this.ms - 20, this.ms + 20]]) for (let s = a; s < b; s += 6) for (const e of [-1, 1]) { const o = at(T, s + 3, e * (W + 2.9), {}); if (o.y > 4 || T.inGap(s + 3)) continue; const q = box(4.6, 1.1, 6.2, 0, -.55, 0, '#6b4a3a'); q.rotateY(Math.atan2(-o.tx, -o.tz)); q.translate(o.x, o.y, o.z); st.push(q); } if (st.length) this.stat.push(...st);
  }
  clouds(rnd, c) { const g = mergeGeometries([ball(5, 0, 0, 0, c, 2), ball(3.8, 5, -.6, .6, c, 2), ball(3.4, -5, -.8, 0, c, 2), ball(2.8, 8.5, -1.6, 0, c, 1), ball(2.4, -8, -1.6, .4, c, 1)]); const L = []; for (let i = 0; i < 16; i++) { const a = rnd() * 6.28, R = 230 + rnd() * 130; L.push({ x: Math.cos(a) * R, z: Math.sin(a) * R, y: 75 + rnd() * 75, r: -a, s: 2.2 + rnd() * 2.6, h: 1.4 + rnd() * 1.2 }); } this.inst(g, L, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); }
  parts() {
    if (this.sol) { this.pol = new Particulas(this.scene, this.big ? 900 : 420); return; }
    const N = this.N = this.big ? 900 : 380; this.pp = new Float32Array(N * 3).fill(-999); this.pc = new Float32Array(N * 3); this.pv = Array.from({ length: N }, () => ({ l: 0 })); this.pi = 0;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.pp, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.pc, 3));
    this.pts = new THREE.Points(g, new THREE.PointsMaterial({ size: .5, map: canvasTex(32, 32, x => { x.fillStyle = '#fff'; x.beginPath(); x.arc(16, 16, 15, 0, 7); x.fill(); }), alphaTest: .4, vertexColors: true })); this.pts.frustumCulled = false; this.scene.add(this.pts);
    const h = new THREE.BufferGeometry(); this.fN = this.big ? 700 : 260; this.fp = new Float32Array(this.fN * 3).fill(-999); this.fc2 = new Float32Array(this.fN * 3); this.fv = Array.from({ length: this.fN }, () => ({ l: 0 })); this.fi = 0;
    h.setAttribute('position', new THREE.BufferAttribute(this.fp, 3)); h.setAttribute('color', new THREE.BufferAttribute(this.fc2, 3)); this.fire = new THREE.Points(h, new THREE.PointsMaterial({ size: this.big ? 5 : 4, sizeAttenuation: false, vertexColors: true, transparent: true, fog: false, depthWrite: false, blending: THREE.AdditiveBlending })); this.fire.frustumCulled = false; this.scene.add(this.fire); this.nextFire = 1;
  }
  puff(x, y, z, c, n = 6, v = 4, up = 4, life = .6, tipo, tam) { if (this.pol) { const h = c === '#ffffff' || c === '#fff4dc'; return this.pol.echa(x, y, z, c, n, v, up, life, tipo ?? (h ? 0 : 2), tam ?? (h ? 1.5 : .5)); } const k = col(c); for (let i = 0; i < n; i++) { const j = this.pi = (this.pi + 1) % this.N, q = this.pv[j]; q.l = q.m = life * (.6 + Math.random() * .7); q.x = (Math.random() - .5) * v; q.y = Math.random() * up; q.z = (Math.random() - .5) * v; this.pp.set([x, y, z], j * 3); this.pc.set([k.r, k.g, k.b], j * 3); } }
  burst(x, y, z) { const k = col(['#ffd45e', '#ff6b5e', '#8fe07a', '#7fd0ff', '#ff9ec0'][Math.random() * 5 | 0]); for (let i = 0; i < (this.big ? 64 : 34); i++) { const j = this.fi = (this.fi + 1) % this.fN, q = this.fv[j], u = Math.random() * 6.28, w = Math.acos(2 * Math.random() - 1), sp = 26 + Math.random() * 8; q.l = q.m = 1.5 + Math.random() * .5; q.x = Math.sin(w) * Math.cos(u) * sp; q.y = Math.cos(w) * sp; q.z = Math.sin(w) * Math.sin(u) * sp; q.c = k; this.fp.set([x, y, z], j * 3); } }

  label(k) { const lab = k.lab = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTexture(k.p.name, k.c), depthTest: !this.big, transparent: true })); lab.scale.set(5.2, 1.14, 1); lab.renderOrder = 8; this.scene.add(lab); return lab; }
  // st: { s, d, h, v, fl, st }
  setKart(id, st, dt, t, hide = false) {
    const k = this.karts.get(id); if (!k) return; const o = at(this.T, st.s, st.d, this.tmp), fl = st.fl | 0; const yy = st.y || 0; k.gy = o.y; k.hy = yy; o.y += yy; k.x = o.x; k.y = o.y; k.z = o.z; k.s = st.s; k.hide = hide; pose(k, st, o, dt, t); if (fl & F.SLOW) o.x += Math.sin(t * 50) * .08;
    if (this.hero && !this.fleet.i.has(id)) this.hero.set(k, o, dt, st.v || 0, st.st); else this.fleet.set(id, k, o, t); if (k.lab) k.lab.position.set(o.x, o.y + (k.ly || 4.7), o.z); if (hide) return;
    if (yy > .3 || yy < 0) return; const bx = o.x - o.tx * 1.5, bz = o.z - o.tz * 1.5, dr = k.dr;
    if (dr && Math.random() < dt * 45) for (const e of [-1, 1]) this.puff(bx - o.tz * e * 1.2, o.y + .25, bz + o.tx * e * 1.1, st.hot === 2 ? (Math.random() < .5 ? '#ff7a1a' : '#ffe14a') : st.hot ? (Math.random() < .5 ? '#2f9bff' : '#a8ecff') : '#fff4dc', st.hot ? 3 : 1, st.hot ? 9 : 3.4, st.hot ? 5.5 : 3.4, st.hot ? .26 : .36, st.hot ? 1 : 0, st.hot ? .85 : 1.1);
    if (fl & F.OFF && st.v > 8 && Math.random() < dt * 24) this.puff(bx, o.y + .3, bz, this.th.side, 2, 3, 3.4, .5, 2, .3);
    if (fl & F.ROCKET && Math.random() < dt * 50) this.puff(bx, o.y + .9, bz, '#ff8330', 3, 3, 2, .5, 1, 1.4);
  }
  trap(m) { if (this.traps.has(m.id)) return; const o = at(this.T, m.s, m.d, this.tmp), g = new THREE.Mesh(this.trapG, this.vc); g.position.set(o.x, o.y + .02, o.z); g.rotation.y = m.id; this.scene.add(g); this.traps.set(m.id, g); }
  untrap(id) { const g = this.traps.get(id); if (g) { this.puff(g.position.x, g.position.y + .5, g.position.z, '#a9693d', 14, 9, 7); this.scene.remove(g); this.traps.delete(id); } }
  // Uva en vuelo: sigue la pista desde quien dispara hasta su objetivo
  shot(m) { World.uv ||= mergeGeometries([ball(.75, 0, 0, 0, '#c4e05a'), ball(.25, .3, .5, .2, '#f3fbc4', 0), cyl(.07, .09, .5, 0, .9, 0, '#7a4a22', 5)]); const g = new THREE.Mesh(World.uv, this.vc); this.scene.add(g); this.shots.push({ ...m, g }); }
  boxVisible(i, v) { this.gp[i].on = v ? 1 : 0; }
  tick(dt, t, now, posOf) {
    this.padTex.offset.y = -t * 1.6; this.gp.forEach((g, i) => { g.z0 += (g.on - g.z0) * Math.min(1, dt * 14); const o = this.go; o.position.set(g.x, g.y + Math.sin(t * 2.4 + i * .8) * .22, g.z); o.rotation.set(.12, t * 1.5 + i, 0); o.scale.setScalar(Math.max(.001, g.z0)); o.updateMatrix(); this.gm.setMatrixAt(i, o.matrix); }); this.gm.instanceMatrix.needsUpdate = true; if (this.cu) this.cu.value = t; this.animate(t, now);
    for (let i = this.shots.length - 1; i >= 0; i--) { const q = this.shots[i], u = (now - q.at) / (q.hit - q.at); if (u >= 1) { this.scene.remove(q.g); this.shots.splice(i, 1); this.puff(q.g.position.x, q.g.position.y, q.g.position.z, '#c4e05a', 14, 9, 8); continue; }
      const tg = q.to && posOf(q.to), e = Math.max(0, u), S = tg ? tg.s : q.s + 60, D = tg ? tg.d : 0, o = at(this.T, q.s + 2 + (S - q.s - 2) * e, q.d + (D - q.d) * e * e, this.tmp); q.g.position.set(o.x, o.y + 1 + Math.abs(Math.sin(t * 9)) * 1.1, o.z); q.g.rotation.x += dt * 12; if (Math.random() < dt * 30) this.puff(o.x, o.y + 1, o.z, '#aacb3e', 1, 1, 1, .4); }
    if (this.pol) return this.pol.paso(dt);
    let any = false; for (let i = 0; i < this.N; i++) { const q = this.pv[i]; if (q.l <= 0) continue; any = true; q.l -= dt; q.y -= 14 * dt; const j = i * 3; if (q.l <= 0) { this.pp[j + 1] = -999; continue; } this.pp[j] += q.x * dt; this.pp[j + 1] += q.y * dt; this.pp[j + 2] += q.z * dt; } if (any || this.anyP) { this.pts.geometry.attributes.position.needsUpdate = true; this.pts.geometry.attributes.color.needsUpdate = true; } this.anyP = any;
    if (this.T.theme !== 'snow' && !this.sol) { if ((this.nextFire -= dt) < 0) { this.nextFire = this.party ? .35 : 1 + Math.random() * 1.6; const a = Math.random() * 6.28, R = 230; this.burst(Math.cos(a) * R, 95 + Math.random() * 60, Math.sin(a) * R); }
      for (let i = 0; i < this.fN; i++) { const q = this.fv[i]; if (q.l <= 0) continue; q.l -= dt; const j = i * 3; if (q.l <= 0) { this.fp[j + 1] = -999; continue; } q.y -= 9 * dt; const dr = 1 - dt * .9; q.x *= dr; q.y *= dr; q.z *= dr; this.fp[j] += q.x * dt; this.fp[j + 1] += q.y * dt; this.fp[j + 2] += q.z * dt; const b = Math.min(1, q.l / q.m * 1.5); this.fc2[j] = q.c.r * b; this.fc2[j + 1] = q.c.g * b; this.fc2[j + 2] = q.c.b * b; } this.fire.geometry.attributes.position.needsUpdate = true; this.fire.geometry.attributes.color.needsUpdate = true; }
  }
  camAt(x, y, z, lx, ly, lz, fov, roll = 0) { this.cam.position.set(x, y, z); this.cam.lookAt(lx, ly, lz); if (roll) this.cam.rotateZ(roll); if (fov && Math.abs(fov - this.cam.fov) > .05) { this.cam.fov = fov; this.cam.updateProjectionMatrix(); } }
  light(x, y, z) { if (this.sol) return; this.sun.target.position.set(x, y, z); this.sun.position.set(x - 60, y + 95, z + 40); }
  render() { this.fleet?.flush(); this.sky.position.copy(this.cam.position); this.sky.position.y = 0; if (this.stars) this.stars.position.copy(this.sky.position);
    if (this.cine) { const n = performance.now(), dt = Math.min(.1, (n - (this.tr || n)) / 1000); this.tr = n; const u = this.cine.fin.uniforms.vel; u.value += ((this.turbo ? 1 : 0) - u.value) * Math.min(1, dt * 6); if (this.pol) this.pol.alto.value = this.r.domElement.height; this.cine.render(this.scene, this.cam, .86, dt); } else this.r.render(this.scene, this.cam); }
  dispose() { this.muerto = true; this.cine?.dispose(); this.env?.dispose(); this.r.setAnimationLoop(null); this.scene.traverse(o => { if (o.isInstancedMesh) o.dispose(); const m = o.material; if (m) { m.map?.dispose?.(); m.dispose?.(); } }); this.r.dispose(); this.r.forceContextLoss?.(); }
}
// Suaviza a los rivales entre paquete y paquete
export class Ghosts {
  constructor() { this.m = new Map(); }
  push(snap) { for (const [id, s, d, h, v, fl, y = 0] of snap.k) { let g = this.m.get(id); if (!g) this.m.set(id, g = { s, d, h, v, y, fl, cs: s, T: 0 }); Object.assign(g, { ts: s, td: d, th: h, tv: v, ty: y, fl, T: snap.T }); } }
  step(dt, now) { for (const g of this.m.values()) { const lag = Math.min(.45, Math.max(0, (now - g.T) / 1000)), goal = g.ts + g.tv * lag, e = goal - g.s; if (Math.abs(e) > 14) g.s = goal; else g.s += g.tv * dt + e * Math.min(1, dt * 6); g.d += (g.td - g.d) * Math.min(1, dt * 8); g.h += (g.th - g.h) * Math.min(1, dt * 10); g.v = g.tv; g.y += ((g.ty || 0) - g.y) * Math.min(1, dt * 11); if (!g.ty && Math.abs(g.y) < .05) g.y = 0; } }
  get(id) { return this.m.get(id); }
}
export { mod };
