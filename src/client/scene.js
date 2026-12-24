import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { at, mod, ROAD, EDGE } from '../shared/track.js';
import { F } from '../shared/kart.js';
import { colorOf } from './art.js';
import { Fleet, Hero, pose } from './fleet.js';

const THEMES = {
  city:   { sky: ['#0b1a3a', '#28397a', '#e07a5a'], fog: '#43467a', fogD: [100, 350], ground: '#1d434a', road: '#3a3d52', side: '#24564a', curb: ['#e4412f', '#fff4dc'], wall: '#f2c14e', wall2: '#e4412f', skirt: '#4b4f6b', sun: ['#ffe2b8', 2], amb: ['#a4b4ff', '#4a6a60', 2.1], stars: true },
  snow:   { sky: ['#3f9fd0', '#9fdcf0', '#fff1dc'], fog: '#d9eef2', fogD: [110, 380], ground: '#eef6f7', road: '#7a6a72', side: '#fbf4ea', curb: ['#c8324a', '#ffffff'], wall: '#8a4a24', wall2: '#f1cf94', skirt: '#a9693d', sun: ['#fff6e0', 2.4], amb: ['#d8f2ff', '#e8dccb', 1.8] },
  harbor: { sky: ['#4a2a6e', '#e8596a', '#ffc46b'], fog: '#f08a6a', fogD: [120, 420], ground: '#1f6f86', road: '#5b4a5e', side: '#d9a066', curb: ['#fff4dc', '#1f7f8e'], wall: '#fff4dc', wall2: '#e4412f', skirt: '#7a4a3a', sun: ['#ffd09a', 2.3], amb: ['#ffc0b0', '#4a5a80', 1.7] },
};
const col = c => new THREE.Color(c);
const paint = (g, c) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, a = new Float32Array(n * 3), k = col(c); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g; };
const box = (w, h, d, x, y, z, c, rx = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); g.translate(x, y, z); return paint(g, c); };
const cyl = (r1, r2, h, x, y, z, c, n = 10, rot) => { const g = new THREE.CylinderGeometry(r1, r2, h, n); if (rot) g.rotateZ(Math.PI / 2); g.translate(x, y, z); return paint(g, c); };
const ball = (r, x, y, z, c, n = 1) => { const g = new THREE.IcosahedronGeometry(r, n); g.translate(x, y, z); return paint(g, c); };
// Oscurece la base para dar volumen sin luces
const ground = (g, h, k = .5) => { const p = g.attributes.position, c = g.attributes.color; for (let i = 0; i < p.count; i++) { const u = k + (1 - k) * Math.min(1, Math.max(0, p.getY(i) / h)); c.setXYZ(i, c.getX(i) * u, c.getY(i) * u, c.getZ(i) * u); } return g; };
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };

// Cinta continua entre dos desplazamientos laterales
function ribbon(T, d0, y0, d1, y1, color, mat, uvLen, side = 0) {
  const n = T.L; if (uvLen) uvLen = n / Math.round(n / uvLen); const pos = [], cl = [], uv = [], idx = [], o = {};
  for (let i = 0; i <= n; i++) {
    const s = i % n; at(T, s, 0, o); const v0 = typeof y0 === 'function' ? y0(o.y, s) : o.y + y0, v1 = typeof y1 === 'function' ? y1(o.y, s) : o.y + y1;
    pos.push(o.x - o.tz * d0, v0, o.z + o.tx * d0, o.x - o.tz * d1, v1, o.z + o.tx * d1);
    if (color) { const c = col(color(s)); cl.push(c.r, c.g, c.b, c.r, c.g, c.b); }
    if (side) uv.push(-side * i / uvLen, side < 0 ? 1 : 0, -side * i / uvLen, side < 0 ? 0 : 1); else if (uvLen) uv.push(0, i / uvLen, 1, i / uvLen);
    if (i < n) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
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
    this.T = T; this.code = code; this.big = big; this.karts = new Map(); this.fc = 0; this.th = THEMES[T.theme];
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.maxPR = Math.min(devicePixelRatio || 1, dpr); this.pr = this.maxPR; r.setPixelRatio(this.pr);
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(70, 1, .3, 900); this.tmp = {}; this.v = new THREE.Vector3(); this.look = new THREE.Vector3();
    this.stat = []; this.build(); this.sc(new THREE.Mesh(mergeGeometries(this.stat), this.vc)).receiveShadow = true; this.stat = null; this.parts(); this.resize(); r.compile(this.scene, this.cam);
  }
  resize() { const c = this.r.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight; if (w === this.w && h === this.hh) return; this.w = w; this.hh = h; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  // Pilotos: se añaden aparte para poder cargar el circuito antes de saber quién corre
  people(players, me) {
    const mine = players.find(p => p.id === me); if (mine) this.hero = new Hero(this.scene, mine, this.code);
    this.fleet = new Fleet(this.scene, players.filter(p => p !== mine), { code: this.code, big: this.big, opacity: this.big ? 1 : .38 });
    for (const p of players) { const k = { p, c: colorOf(p), spin: 0, yaw: 0, rl: 0, bob: Math.random() * 9 }; this.karts.set(p.id, k); if (this.big) this.label(k); }
    if (this.big) { this.fleet.body.castShadow = true; this.gm.castShadow = true; this.fleet.sh.material.opacity = .45; }
    this.r.compile(this.scene, this.cam);
  }
  // Rayas de velocidad pegadas a la cámara
  streaks(on, dt) {
    if (!this.sl) { const n = 34, p = new Float32Array(n * 6), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); this.sl = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, fog: false, depthTest: false })); this.sl.frustumCulled = false; this.sl.renderOrder = 9; this.sl.q = Array.from({ length: n }, () => ({ a: Math.random() * 6.28, r: 1.5 + Math.random() * 1.6, z: Math.random() * 14 })); this.cam.add(this.sl); this.scene.add(this.cam); }
    const m = this.sl.material; m.opacity += ((on ? .55 : 0) - m.opacity) * Math.min(1, dt * 8); this.sl.visible = m.opacity > .02; if (!this.sl.visible) return; const p = this.sl.geometry.attributes.position; this.sl.q.forEach((q, i) => { q.z -= dt * 38; if (q.z < 1) { q.z = 14; q.a = Math.random() * 6.28; } const x = Math.cos(q.a) * q.r, y = Math.sin(q.a) * q.r * 1.5; p.setXYZ(i * 2, x, y, -q.z); p.setXYZ(i * 2 + 1, x, y, -q.z - 1.7); }); p.needsUpdate = true;
  }
  // El público solo se dibuja cuando se puede ver
  near(s) { const L = this.T.L, a = mod(s + 110, L / 2); this.cm.visible = a < 175; }
  sc(m) { m.matrixAutoUpdate = false; m.updateMatrix(); this.scene.add(m); return m; }
  // Ajusta la resolución a lo que aguanta cada móvil. Si bajar no ayuda (ahorro de batería a 30 fps), la recupera.
  pace(dt) {
    if (dt > .4) return; this.ft = (this.ft || 16) * .95 + dt * 1000 * .05; if (++this.fc < 70 || this.lock) return; this.fc = 0;
    if (this.try) { if (this.ft > this.try * .9) { this.pr = this.old; this.lock = true; this.r.setPixelRatio(this.pr); } this.try = 0; }
    if (this.ft > 20 && this.pr > 1 && !this.lock) { this.old = this.pr; this.try = this.ft; this.pr = Math.max(1, this.pr * .78); this.r.setPixelRatio(this.pr); }
  }
  build() {
    const T = this.T, th = this.th, sc = this.scene, rnd = rng(77 + T.L);
    sc.fog = new THREE.Fog(th.fog, ...th.fogD);
    const sky = new THREE.SphereGeometry(700, 24, 14), sp = sky.attributes.position, sk = []; const [a, b, c] = th.sky.map(col);
    for (let i = 0; i < sp.count; i++) { const h = sp.getY(i) / 700, k = new THREE.Color(); h > .34 ? k.copy(b).lerp(a, Math.min(1, (h - .34) * 1.8)) : k.copy(c).lerp(b, Math.max(0, (h + .02) / .36)); sk.push(k.r, k.g, k.b); }
    sky.setAttribute('color', new THREE.Float32BufferAttribute(sk, 3)); this.sky = new THREE.Mesh(sky, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); this.sky.renderOrder = -1; sc.add(this.sky);
    if (th.stars) { const p = []; for (let i = 0; i < 420; i++) { const u = rnd() * 6.28, h = .18 + rnd() * .8, q = Math.sqrt(1 - h * h); p.push(Math.cos(u) * q * 640, h * 640, Math.sin(u) * q * 640); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); this.stars = new THREE.Points(g, new THREE.PointsMaterial({ color: '#fff4dc', size: 2.2, sizeAttenuation: false, fog: false })); sc.add(this.stars); }
    sc.add(new THREE.HemisphereLight(...th.amb)); const sun = new THREE.DirectionalLight(...th.sun); sun.position.set(-60, 90, 40); sc.add(sun); this.sun = sun;
    if (this.big) { this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap; sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 10, far: 260 }); sun.shadow.bias = -.0012; sc.add(sun.target); }
    const gm = new THREE.Mesh(new THREE.CircleGeometry(700, 40).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: th.ground })); gm.position.y = T.theme === 'harbor' ? -2.2 : -.05; sc.add(gm); const gy = gm.position.y;
    // Pista
    const vc = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); this.vc = vc;
    const rt = canvasTex(512, 512, (x) => { x.fillStyle = th.road; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { x.fillStyle = `rgba(${rnd() > .5 ? '255,255,255' : '0,0,0'},${rnd() * .075})`; const z = 1 + rnd() * 3; x.fillRect(rnd() * 512, rnd() * 512, z, z); }
      for (const [c, w] of [[150, 44], [362, 44]]) { const g = x.createLinearGradient(c - w, 0, c + w, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,.2)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(c - w, 0, w * 2, 512); }
      x.fillStyle = 'rgba(255,244,220,.92)'; x.beginPath(); x.roundRect(249, 20, 14, 210, 7); x.fill(); x.fillRect(12, 0, 9, 512); x.fillRect(491, 0, 9, 512); });
    rt.wrapT = THREE.RepeatWrapping; rt.anisotropy = 8;
    this.sc(ribbon(T, -ROAD, 0, ROAD, 0, null, new THREE.MeshLambertMaterial({ map: rt, side: THREE.DoubleSide }), 14)).receiveShadow = true;
    const cu = s => th.curb[Math.floor(s / 3) % 2], sd = s => { const k = col(th.side); return k.offsetHSL(0, 0, Math.floor(s / 8) % 2 ? .025 : 0); }, wl = s => Math.floor(s / 6) % 4 ? th.wall : th.wall2, W = EDGE + 1.1;
    // Vallas con carteles
    const bt = canvasTex(1024, 64, x => { const B = [['UVALIMPIADAS', '#e4412f', '#fff4dc'], ['¡FELIZ 2027!', '#fff4dc', '#a92619'], ['12 UVAS, 12 VUELTAS', '#1f6b43', '#d8f07a'], ['CAVA & TURRÓN', '#f2b632', '#4a2408']]; B.forEach(([t, a, b], i) => { x.fillStyle = a; x.fillRect(i * 256, 0, 256, 64); x.fillStyle = b; x.fillRect(i * 256, 0, 256, 5); x.fillRect(i * 256, 59, 256, 5); x.font = '30px "Bowlby One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, i * 256 + 128, 34, 226); }); });
    bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.anisotropy = 8; const bm = new THREE.MeshLambertMaterial({ map: bt, side: THREE.DoubleSide });
    for (const g of [-1, 1]) {
      const R = (d0, y0, d1, y1, c) => this.stat.push((g > 0 ? ribbon(T, d0, y0, d1, y1, c, vc) : ribbon(T, -d1, y1, -d0, y0, c, vc)).geometry.toNonIndexed());
      R(ROAD - .05, .02, ROAD + .3, .14, cu); R(ROAD + .3, .14, ROAD + 1.05, .02, cu); R(ROAD + 1.05, .02, W, .02, sd); if (g < 0) sc.add(ribbon(T, -W, 1.05, -W, -.02, null, bm, 34, -1), ribbon(T, W, -.02, W, 1.05, null, bm, 34, 1)); R(W, 1.05, W + .35, 1.05, () => th.wall2);
      R(W + .35, 1.05, W + .35, y => y > 4 ? y - 1.3 : gy - .5, () => th.skirt);
    }
    this.stat.push(ribbon(T, W + .35, y => y > 4 ? y - 1.3 : gy, -W - .35, y => y > 4 ? y - 1.3 : gy, () => th.skirt, vc).geometry.toNonIndexed());
    const far = (x, z) => { let m = 1e9; for (let i = 0; i < T.L; i += 3) { const q = T.p[i]; m = Math.min(m, (q[0] - x) ** 2 + (q[2] - z) ** 2); } return Math.sqrt(m); };
    // Pilares de los puentes
    const pil = []; for (let i = 0; i < T.L; i += 16) if (T.p[i][1] > 4) for (const g of [-1, 1]) { const o = at(T, i, g * (W - .5)); let ok = true; for (let j = 0; j < T.L; j += 2) if (Math.abs(T.p[j][1] - o.y) > 4 && Math.hypot(T.p[j][0] - o.x, T.p[j][2] - o.z) < W + 2) ok = false; if (ok) pil.push(cyl(.9, 1.2, o.y - gy, o.x, (o.y + gy) / 2 - .6, o.z, th.skirt, 8)); }
    this.stat.push(...pil);
    // Meta
    const flag = canvasTex(256, 64, x => { for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#1b1512' : '#fff4dc'; x.fillRect(i * 16, j * 16, 16, 16); } });
    const orient = (o, s, d, y = 0) => { at(T, s, d, this.tmp); o.position.set(this.tmp.x, this.tmp.y + y, this.tmp.z); o.rotation.y = Math.atan2(-this.tmp.tx, -this.tmp.tz); return o; };
    sc.add(orient(new THREE.Mesh(new THREE.PlaneGeometry(ROAD * 2, 3.4).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: flag })), 0, 0, .05));
    const arch = (s, txt, c1, c2) => {
      const g = new THREE.Group(), W2 = W + .8; g.add(new THREE.Mesh(mergeGeometries([cyl(.55, .7, 11, -W2, 5, 0, c1), cyl(.55, .7, 11, W2, 5, 0, c1), box(W2 * 2 + 2, 3.6, .8, 0, 11.2, 0, c1), ball(1, -W2 - 1, 13.6, 0, c2), ball(1, W2 + 1, 13.6, 0, c2)]), vc));
      const tx = canvasTex(1024, 150, (x) => { x.fillStyle = c1; x.fillRect(0, 0, 1024, 150); x.fillStyle = c2; x.font = '104px "Bowlby One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 512, 82, 980); });
      for (const f of [0, Math.PI]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(W2 * 2, 3.5), new THREE.MeshBasicMaterial({ map: tx, fog: false })); m.position.set(0, 11.2, f ? -.42 : .42); m.rotation.y = f; g.add(m); } sc.add(orient(g, s, 0)); };
    arch(0, 'UVALIMPIADAS', '#e4412f', '#fff4dc'); arch(T.L * .5, '¡FELIZ 2027!', '#0e2a22', '#c4e05a');
    // Guirnaldas de luces
    const lc = ['#ffd45e', '#ff6b5e', '#8fe07a', '#7fd0ff', '#ff9ec0'], bulbs = [];
    for (let s = 30; s < T.L; s += 42) { if (Math.abs(s - T.L / 2) < 14) continue; const L = at(T, s, -W, {}), R = at(T, s, W, {}); let hi = false; for (let j = 0; j < T.L; j += 2) if (T.p[j][1] - L.y > 5 && Math.hypot(T.p[j][0] - (L.x + R.x) / 2, T.p[j][2] - (L.z + R.z) / 2) < 26) hi = true; if (hi) continue;
      for (const q of [L, R]) bulbs.push(cyl(.16, .22, 9.4, q.x, q.y + 4.4, q.z, '#4a3a34', 6)); for (let i = 1; i < 12; i++) { const u = i / 12; bulbs.push(ball(.27, L.x + (R.x - L.x) * u, L.y + 9 - Math.sin(u * Math.PI) * 1.7, L.z + (R.z - L.z) * u, lc[i % 5], 1)); } }
    this.sc(new THREE.Mesh(mergeGeometries(bulbs), new THREE.MeshBasicMaterial({ vertexColors: true }))); this.crowd(rnd, W);
    this.decor(rnd, far, gy);
    if (T.theme === 'snow') this.clouds(rnd, '#ffffff'); if (T.theme === 'harbor') this.clouds(rnd, '#ffb38a');
    // Turbos
    this.padTex = canvasTex(128, 128, x => { x.fillStyle = '#ff5a2c'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#ffe27a'; for (const y of [0, 64]) { x.beginPath(); x.moveTo(8, y + 52); x.lineTo(64, y + 8); x.lineTo(120, y + 52); x.lineTo(120, y + 28 + 24 - 24); x.lineTo(64, y - 16); x.lineTo(8, y + 28); x.fill(); } }); this.padTex.wrapT = THREE.RepeatWrapping; this.padTex.repeat.set(1, 1.5);
    for (const p of T.pads) { const m = orient(new THREE.Mesh(new THREE.PlaneGeometry(4.6, 6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: this.padTex })), p.s, p.d, .08); at(T, p.s, 0, this.tmp); m.rotation.order = 'YXZ'; m.rotation.x = Math.atan(this.tmp.ty); sc.add(m); }
    // Regalos
    // Regalos: caja translúcida con brillo, todos en una sola llamada
    const gg = mergeGeometries([box(1.75, 1.6, 1.75, 0, 0, 0, '#ffffff'), box(1.95, .42, 1.95, 0, .78, 0, '#ffffff'), box(.44, 2.06, 1.99, 0, .02, 0, '#fff4dc'), box(1.99, 2.06, .44, 0, .02, 0, '#fff4dc'), ball(.36, -.34, 1.26, 0, '#ffe08a', 1), ball(.36, .34, 1.26, 0, '#ffe08a', 1)]); this.gm = new THREE.InstancedMesh(gg, vc, T.boxes.length); this.gm.frustumCulled = false; sc.add(this.gm);
    this.gp = T.boxes.map((b, i) => { at(T, b.s, b.d, this.tmp); this.gm.setColorAt(i, col(['#ff4a36', '#ffc22e', '#2fb4ff', '#7ed83a'][i % 4])); return { x: this.tmp.x, y: this.tmp.y + 1.75, z: this.tmp.z, on: 1, z0: 1 }; }); this.go = new THREE.Object3D();
    this.traps = new Map(); this.trapG = mergeGeometries([box(2, .5, 2, 0, .25, 0, '#8a4a24'), box(2.02, .16, 2.02, 0, .56, 0, '#fff0d0'), ball(.24, .5, .62, .3, '#f1cf94', 0), ball(.24, -.4, .62, -.5, '#f1cf94', 0), cyl(1.7, 1.9, .08, 0, .05, 0, '#b0703a', 12)]);
    this.shots = [];
  }
  inst(geo, list, mat = this.vc) { if (!list.length) return; const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(); list.forEach((q, i) => { o.position.set(q.x, q.y || 0, q.z); o.rotation.y = q.r || 0; o.scale.set(q.s || 1, q.h || q.s || 1, q.s || 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (q.c) m.setColorAt(i, col(q.c)); }); m.frustumCulled = false; this.scene.add(m); return m; }
  decor(rnd, far, gy) {
    const T = this.T, near = (n, dmin, dmax, size = 0) => { const o = []; let g = 0; while (o.length < n && g++ < n * 30) { const s = rnd() * T.L, d = (rnd() > .5 ? 1 : -1) * (dmin + rnd() * (dmax - dmin)), q = at(T, s, d, {}); if (far(q.x, q.z) > dmin - 1 && !o.some(w => Math.hypot(w.x - q.x, w.z - q.z) < size)) o.push({ x: q.x, z: q.z, y: gy, r: Math.atan2(-q.tx, -q.tz) }); } return o; };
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
  // Público saltando junto a la meta; el salto lo calcula la gráfica
  crowd(rnd, W) {
    const T = this.T, g = mergeGeometries([(() => { const c = new THREE.CapsuleGeometry(.42, .75, 2, 6); c.translate(0, .8, 0); return paint(c, '#ffffff'); })(), paint(new THREE.SphereGeometry(.36, 7, 5).translate(0, 1.85, 0), '#f0b98c'), (() => { const c = new THREE.ConeGeometry(.24, .6, 7); c.translate(0, 2.42, 0); return paint(c, '#fff4dc'); })()]), L = [];
    for (const [a, b] of [[-46, 44], [T.L / 2 - 20, T.L / 2 + 20]]) for (let s = a; s < b; s += 1.15) for (const e of [-1, 1]) for (let r = 0; r < (this.big ? 3 : 2); r++) { if (rnd() < .18) continue; const o = at(T, s + rnd() * .5, e * (W + 1.4 + r * 1.35), {}); if (o.y > 4) continue; L.push({ x: o.x, y: o.y + .1 + r * .5, z: o.z, r: Math.atan2(o.tx * 0 - o.tz * -e, o.tx * -e), s: .92 + rnd() * .2, c: ['#e4412f', '#f2b632', '#3fa7d6', '#7fc241', '#f277a8', '#8f6be0', '#20b39a'][rnd() * 7 | 0] }); }
    const m = new THREE.MeshLambertMaterial({ vertexColors: true }); this.cu = { value: 0 }; m.onBeforeCompile = q => { q.uniforms.uTime = this.cu; q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.y += abs(sin(uTime * 5.5 + instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3)) * .42;'); };
    this.cm = this.inst(g, L, m);
    const st = []; for (const [a, b] of [[-46, 44], [T.L / 2 - 20, T.L / 2 + 20]]) for (let s = a; s < b; s += 6) for (const e of [-1, 1]) { const o = at(T, s + 3, e * (W + 2.9), {}); if (o.y > 4) continue; const q = box(4.6, 1.1, 6.2, 0, -.55, 0, '#6b4a3a'); q.rotateY(Math.atan2(-o.tx, -o.tz)); q.translate(o.x, o.y, o.z); st.push(q); } if (st.length) this.stat.push(...st);
  }
  clouds(rnd, c) { const g = mergeGeometries([ball(5, 0, 0, 0, c, 2), ball(3.8, 5, -.6, .6, c, 2), ball(3.4, -5, -.8, 0, c, 2), ball(2.8, 8.5, -1.6, 0, c, 1), ball(2.4, -8, -1.6, .4, c, 1)]); const L = []; for (let i = 0; i < 16; i++) { const a = rnd() * 6.28, R = 230 + rnd() * 130; L.push({ x: Math.cos(a) * R, z: Math.sin(a) * R, y: 75 + rnd() * 75, r: -a, s: 2.2 + rnd() * 2.6, h: 1.4 + rnd() * 1.2 }); } this.inst(g, L, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); }
  parts() {
    const N = this.N = this.big ? 900 : 380; this.pp = new Float32Array(N * 3).fill(-999); this.pc = new Float32Array(N * 3); this.pv = Array.from({ length: N }, () => ({ l: 0 })); this.pi = 0;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.pp, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.pc, 3));
    this.pts = new THREE.Points(g, new THREE.PointsMaterial({ size: .5, map: canvasTex(32, 32, x => { x.fillStyle = '#fff'; x.beginPath(); x.arc(16, 16, 15, 0, 7); x.fill(); }), alphaTest: .4, vertexColors: true })); this.pts.frustumCulled = false; this.scene.add(this.pts);
    const h = new THREE.BufferGeometry(); this.fN = this.big ? 700 : 260; this.fp = new Float32Array(this.fN * 3).fill(-999); this.fc2 = new Float32Array(this.fN * 3); this.fv = Array.from({ length: this.fN }, () => ({ l: 0 })); this.fi = 0;
    h.setAttribute('position', new THREE.BufferAttribute(this.fp, 3)); h.setAttribute('color', new THREE.BufferAttribute(this.fc2, 3)); this.fire = new THREE.Points(h, new THREE.PointsMaterial({ size: this.big ? 5 : 4, sizeAttenuation: false, vertexColors: true, transparent: true, fog: false, depthWrite: false, blending: THREE.AdditiveBlending })); this.fire.frustumCulled = false; this.scene.add(this.fire); this.nextFire = 1;
  }
  puff(x, y, z, c, n = 6, v = 4, up = 4, life = .6) { const k = col(c); for (let i = 0; i < n; i++) { const j = this.pi = (this.pi + 1) % this.N, q = this.pv[j]; q.l = q.m = life * (.6 + Math.random() * .7); q.x = (Math.random() - .5) * v; q.y = Math.random() * up; q.z = (Math.random() - .5) * v; this.pp.set([x, y, z], j * 3); this.pc.set([k.r, k.g, k.b], j * 3); } }
  burst(x, y, z) { const k = col(['#ffd45e', '#ff6b5e', '#8fe07a', '#7fd0ff', '#ff9ec0'][Math.random() * 5 | 0]); for (let i = 0; i < (this.big ? 64 : 34); i++) { const j = this.fi = (this.fi + 1) % this.fN, q = this.fv[j], u = Math.random() * 6.28, w = Math.acos(2 * Math.random() - 1), sp = 26 + Math.random() * 8; q.l = q.m = 1.5 + Math.random() * .5; q.x = Math.sin(w) * Math.cos(u) * sp; q.y = Math.cos(w) * sp; q.z = Math.sin(w) * Math.sin(u) * sp; q.c = k; this.fp.set([x, y, z], j * 3); } }

  label(k) { const lab = k.lab = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTexture(k.p.name, k.c), depthTest: !this.big, transparent: true })); lab.scale.set(5.2, 1.14, 1); lab.renderOrder = 8; this.scene.add(lab); return lab; }
  // st: { s, d, h, v, fl, st }
  setKart(id, st, dt, t, hide = false) {
    const k = this.karts.get(id); if (!k) return; const o = at(this.T, st.s, st.d, this.tmp), fl = st.fl | 0; k.x = o.x; k.y = o.y; k.z = o.z; k.s = st.s; k.hide = hide; pose(k, st, o, dt, t); if (fl & F.SLOW) o.x += Math.sin(t * 50) * .08;
    if (this.hero && !this.fleet.i.has(id)) this.hero.set(k, o, dt, st.v || 0, st.st); else this.fleet.set(id, k, o, t); if (k.lab) k.lab.position.set(o.x, o.y + (k.ly || 4.7), o.z); if (hide) return;
    const bx = o.x - o.tx * 1.5, bz = o.z - o.tz * 1.5, dr = k.dr;
    if (dr && Math.random() < dt * 45) for (const e of [-1, 1]) this.puff(bx - o.tz * e * 1.1, o.y + .25, bz + o.tx * e * 1.1, st.hot === 2 ? '#ffd23f' : st.hot ? '#4fd0ff' : '#fff4dc', st.hot ? 2 : 1, 3.4, 3.4, .36);
    if (fl & F.OFF && st.v > 8 && Math.random() < dt * 24) this.puff(bx, o.y + .3, bz, this.th.side, 2, 3, 3.4, .5);
    if (fl & F.ROCKET && Math.random() < dt * 50) this.puff(bx, o.y + .9, bz, '#ff8330', 3, 3, 2, .5);
  }
  trap(m) { if (this.traps.has(m.id)) return; const o = at(this.T, m.s, m.d, this.tmp), g = new THREE.Mesh(this.trapG, this.vc); g.position.set(o.x, o.y + .02, o.z); g.rotation.y = m.id; this.scene.add(g); this.traps.set(m.id, g); }
  untrap(id) { const g = this.traps.get(id); if (g) { this.puff(g.position.x, g.position.y + .5, g.position.z, '#a9693d', 14, 9, 7); this.scene.remove(g); this.traps.delete(id); } }
  // Uva en vuelo: sigue la pista desde quien dispara hasta su objetivo
  shot(m) { World.uv ||= mergeGeometries([ball(.75, 0, 0, 0, '#c4e05a'), ball(.25, .3, .5, .2, '#f3fbc4', 0), cyl(.07, .09, .5, 0, .9, 0, '#7a4a22', 5)]); const g = new THREE.Mesh(World.uv, this.vc); this.scene.add(g); this.shots.push({ ...m, g }); }
  boxVisible(i, v) { this.gp[i].on = v ? 1 : 0; }
  tick(dt, t, now, posOf) {
    this.padTex.offset.y = -t * 1.6; this.gp.forEach((g, i) => { g.z0 += (g.on - g.z0) * Math.min(1, dt * 14); const o = this.go; o.position.set(g.x, g.y + Math.sin(t * 2.4 + i * .8) * .22, g.z); o.rotation.set(.12, t * 1.5 + i, 0); o.scale.setScalar(Math.max(.001, g.z0)); o.updateMatrix(); this.gm.setMatrixAt(i, o.matrix); }); this.gm.instanceMatrix.needsUpdate = true; if (this.cu) this.cu.value = t;
    for (let i = this.shots.length - 1; i >= 0; i--) { const q = this.shots[i], u = (now - q.at) / (q.hit - q.at); if (u >= 1) { this.scene.remove(q.g); this.shots.splice(i, 1); this.puff(q.g.position.x, q.g.position.y, q.g.position.z, '#c4e05a', 14, 9, 8); continue; }
      const tg = q.to && posOf(q.to), e = Math.max(0, u), S = tg ? tg.s : q.s + 60, D = tg ? tg.d : 0, o = at(this.T, q.s + 2 + (S - q.s - 2) * e, q.d + (D - q.d) * e * e, this.tmp); q.g.position.set(o.x, o.y + 1 + Math.abs(Math.sin(t * 9)) * 1.1, o.z); q.g.rotation.x += dt * 12; if (Math.random() < dt * 30) this.puff(o.x, o.y + 1, o.z, '#aacb3e', 1, 1, 1, .4); }
    let any = false; for (let i = 0; i < this.N; i++) { const q = this.pv[i]; if (q.l <= 0) continue; any = true; q.l -= dt; q.y -= 14 * dt; const j = i * 3; if (q.l <= 0) { this.pp[j + 1] = -999; continue; } this.pp[j] += q.x * dt; this.pp[j + 1] += q.y * dt; this.pp[j + 2] += q.z * dt; } if (any || this.anyP) { this.pts.geometry.attributes.position.needsUpdate = true; this.pts.geometry.attributes.color.needsUpdate = true; } this.anyP = any;
    if (this.T.theme !== 'snow') { if ((this.nextFire -= dt) < 0) { this.nextFire = this.party ? .35 : 1 + Math.random() * 1.6; const a = Math.random() * 6.28, R = 230; this.burst(Math.cos(a) * R, 95 + Math.random() * 60, Math.sin(a) * R); }
      for (let i = 0; i < this.fN; i++) { const q = this.fv[i]; if (q.l <= 0) continue; q.l -= dt; const j = i * 3; if (q.l <= 0) { this.fp[j + 1] = -999; continue; } q.y -= 9 * dt; const dr = 1 - dt * .9; q.x *= dr; q.y *= dr; q.z *= dr; this.fp[j] += q.x * dt; this.fp[j + 1] += q.y * dt; this.fp[j + 2] += q.z * dt; const b = Math.min(1, q.l / q.m * 1.5); this.fc2[j] = q.c.r * b; this.fc2[j + 1] = q.c.g * b; this.fc2[j + 2] = q.c.b * b; } this.fire.geometry.attributes.position.needsUpdate = true; this.fire.geometry.attributes.color.needsUpdate = true; }
  }
  camAt(x, y, z, lx, ly, lz, fov, roll = 0) { this.cam.position.set(x, y, z); this.cam.lookAt(lx, ly, lz); if (roll) this.cam.rotateZ(roll); if (fov && Math.abs(fov - this.cam.fov) > .05) { this.cam.fov = fov; this.cam.updateProjectionMatrix(); } }
  light(x, y, z) { this.sun.target.position.set(x, y, z); this.sun.position.set(x - 60, y + 95, z + 40); }
  render() { this.fleet?.flush(); this.sky.position.copy(this.cam.position); this.sky.position.y = 0; if (this.stars) this.stars.position.copy(this.sky.position); this.r.render(this.scene, this.cam); }
  dispose() { this.r.setAnimationLoop(null); this.scene.traverse(o => { if (o.isInstancedMesh) o.dispose(); const m = o.material; if (m) { m.map?.dispose?.(); m.dispose?.(); } }); this.r.dispose(); this.r.forceContextLoss?.(); }
}
// Suaviza a los rivales entre paquete y paquete
export class Ghosts {
  constructor() { this.m = new Map(); }
  push(snap) { for (const [id, s, d, h, v, fl] of snap.k) { let g = this.m.get(id); if (!g) this.m.set(id, g = { s, d, h, v, fl, cs: s, T: 0 }); Object.assign(g, { ts: s, td: d, th: h, tv: v, fl, T: snap.T }); } }
  step(dt, now) { for (const g of this.m.values()) { const lag = Math.min(.45, Math.max(0, (now - g.T) / 1000)), goal = g.ts + g.tv * lag, e = goal - g.s; if (Math.abs(e) > 14) g.s = goal; else g.s += g.tv * dt + e * Math.min(1, dt * 6); g.d += (g.td - g.d) * Math.min(1, dt * 8); g.h += (g.th - g.h) * Math.min(1, dt * 10); g.v = g.tv; } }
  get(id) { return this.m.get(id); }
}
export { mod };
