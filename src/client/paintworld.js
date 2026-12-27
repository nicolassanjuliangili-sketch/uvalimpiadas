// Dibujo de la guerra de pintura: edificio, personajes, bolas y manchas
import * as T from 'three'; import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { construir, PISO } from './mundo.js'; import { PLANTAS } from '../shared/plano.js'; import { Phys, NORM } from './paintphys.js'; import { colorOf, faceURL, loadImg } from './art.js'; import { EYE } from '../shared/paint.js';
export { PISO };
let B = null; // el edificio se monta una vez y sirve para todas las partidas
export const building = () => B ||= (() => { const W = construir(PLANTAS); return { W, ph: new Phys(W) }; })();
export const roomName = s => !s ? '' : s.n.replace(/ con fotos nuevas/i, ' grande').replace(/ -? ?exteriores| \+ salida 1/i, '').replace(' / profes', '');
export const FLOORS = ['1ª planta', '2ª planta (ESO)', '3ª planta (Bach.)'];
const paint = (g, c) => { const k = new T.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new T.BufferAttribute(a, 3)); return g; };
const bx = (w, h, d, x, y, z, c, ry = 0) => paint(new T.BoxGeometry(w, h, d).rotateY(ry).translate(x, y, z), c);
const gun = (c, x, y, z) => [bx(.07, .1, .42, x, y, z, '#3a4046'), bx(.05, .14, .07, x, y - .1, z + .12, '#3a4046'), bx(.1, .12, .14, x, y + .11, z + .04, c), bx(.045, .045, .16, x, y + .01, z - .28, '#e9e9e6')];
const LEG = mergeGeometries([bx(.18, .8, .2, 0, -.4, 0, '#2b3440')]), UP = new T.Vector3(0, 0, 1);

export class PaintWorld {
  constructor(cv, { code, tv } = {}) {
    this.code = code; this.b = building(); this.ph = this.b.ph; const r = this.r = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); this.max = Math.min(devicePixelRatio || 1, tv ? 1.5 : 2); this.pr = this.max; r.setPixelRatio(this.pr); this.fc = 0; this.cv = cv;
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = true;
    const S = this.scene = new T.Scene(); S.background = new T.Color('#9cc3dd'); S.fog = new T.Fog('#b9d2df', 70, 190); S.add(this.b.W.raiz, new T.HemisphereLight(0xffffff, 0xd9d6d0, 2.2));
    const sun = new T.DirectionalLight(0xfff0d6, 2); sun.position.set(-22, 62, -12); sun.target.position.set(20, 0, -38); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, near: 1, far: 160 }); sun.shadow.bias = -.0008; sun.shadow.normalBias = .06; S.add(sun, sun.target); this.sun = sun;
    this.cam = new T.PerspectiveCamera(75, 1, .05, 220); this.cam.rotation.order = 'YXZ'; S.add(this.cam); this.k = new Map(); this.mat = new T.MeshLambertMaterial({ vertexColors: true });
    const im = (g, n, o = {}) => { const m = new T.InstancedMesh(g, new T.MeshBasicMaterial(o), n); m.frustumCulled = false; const z = new T.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < n; i++) { m.setMatrixAt(i, z); m.setColorAt(i, new T.Color('#fff')); } S.add(m); return m; };
    this.spl = im(new T.CircleGeometry(.13, 9), 520, { polygonOffset: true, polygonOffsetFactor: -3 }); this.si = 0; this.balls = im(new T.SphereGeometry(.055, 7, 5), 70); this.bl = Array(70).fill(null); this.bi = 0; this.M = new T.Matrix4(); this.C = new T.Color(); this.dots = im(new T.SphereGeometry(.05, 5, 4), 120); this.dl = Array(120).fill(null); this.di = 0;
    this.size();
  }
  size() { const w = this.cv.clientWidth || innerWidth, h = this.cv.clientHeight || innerHeight; if (w === this.w && h === this.h) return; this.w = w; this.h = h; this.r.setSize(w, h, false); const a = this.cam.aspect = w / h; this.cam.fov = a < 1 ? Math.min(92, 2 * Math.atan(Math.tan(.5) / a) * 57.3) : 66; this.cam.updateProjectionMatrix(); }
  pace(dt) { if (dt > .4) return; this.ft = (this.ft || 16) * .95 + dt * 50; if (++this.fc < 70 || this.lock) return; this.fc = 0; if (this.try) { if (this.ft > this.try * .9) { this.pr = this.old; this.lock = true; this.r.setPixelRatio(this.pr); } this.try = 0; } if (this.ft > 20 && this.pr > 1 && !this.lock) { this.old = this.pr; this.try = this.ft; this.pr = Math.max(1, this.pr * .78); this.r.setPixelRatio(this.pr); } }
  weapon(c) { const g = mergeGeometries(gun(c, 0, 0, 0)); this.gun = new T.Mesh(g, this.mat); this.gun.scale.setScalar(.6); this.cam.add(this.gun); }
  person(p) {
    const c = colorOf(p), g = new T.Group(), body = new T.Group(), top = new T.Mesh(mergeGeometries([bx(.5, .62, .27, 0, 1.11, 0, c), bx(.12, .12, .42, .29, 1.25, -.18, c), bx(.12, .12, .42, -.22, 1.25, -.2, c, -.5), bx(.16, .1, .16, 0, 1.45, 0, '#e0b08c'), ...gun(c, .15, 1.3, -.5)]), this.mat), L = [-.11, .11].map(x => { const m = new T.Mesh(LEG, this.mat); m.position.set(x, .8, 0); body.add(m); return m; }); body.add(top); g.add(body);
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'), t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; const draw = i => { x.clearRect(0, 0, 256, 256); x.fillStyle = c; x.beginPath(); x.arc(128, 160, 88, 0, 7); x.fill(); if (i) { x.save(); x.beginPath(); x.arc(128, 160, 78, 0, 7); x.clip(); x.drawImage(i, 50, 82, 156, 156); x.restore(); } x.font = '800 40px "Figtree Variable",system-ui'; x.textAlign = 'center'; x.lineWidth = 9; x.lineJoin = 'round'; x.strokeStyle = '#0e2a22'; x.strokeText(p.name, 128, 50, 250); x.fillStyle = '#fff'; x.fillText(p.name, 128, 50, 250); t.needsUpdate = true; }; draw(); loadImg(faceURL(p, this.code)).then(draw).catch(() => {});
    const h = new T.Sprite(new T.SpriteMaterial({ map: t, alphaTest: .4 })); h.scale.set(.78, .78, 1); h.position.y = 1.81; g.add(h); this.scene.add(g); const k = { g, body, L, h, c, id: p.id, ph: 0, x: 0, y: -50, z: 0, a: 0, fall: 0, on: false }; g.visible = false; this.k.set(p.id, k); return k;
  }
  // q = {x,y,z,a,v,safe} ya interpolado, o null si no hay noticias
  move(id, q, dt) {
    const k = this.k.get(id); if (!k) return; if (!q) { k.g.visible = false; k.on = false; return; } const v = Math.hypot(q.x - k.x, q.z - k.z) / Math.max(dt, .001); k.x = q.x; k.y = q.y; k.z = q.z; k.a = q.a; k.g.position.set(q.x, q.y, q.z); k.body.rotation.y = q.a; k.on = q.v > 0; k.safe = q.safe;
    if (v < 14) k.ph += v * dt * 2.6; const s = Math.sin(k.ph) * Math.min(.7, v < 14 ? v * .16 : 0); k.L[0].rotation.x = s; k.L[1].rotation.x = -s; k.fall = q.v ? 0 : Math.min(1, k.fall + dt * 4); k.g.rotation.x = 0; k.body.rotation.x = -1.5 * k.fall; k.h.position.y = 1.81 - 1.4 * k.fall; k.gone = q.v ? 0 : (k.gone || 0) + dt; k.g.visible = !k.hide && k.gone < 1.6 && (!q.safe || (performance.now() / 110 | 0) % 2 === 0);
  }
  ball(o, f, n, c) { const l = Math.hypot(f[0] - o[0], f[1] - o[1], f[2] - o[2]); this.bl[this.bi] = { o, f, n, c, t: 0, T: Math.max(.03, l / 75) }; this.balls.setColorAt(this.bi, this.C.set(c)); this.balls.instanceColor.needsUpdate = true; this.bi = (this.bi + 1) % 70; }
  splat(f, n, c) { if (!n) return this.burst(f, c, 7); const N = new T.Vector3(...NORM[n]), q = new T.Quaternion().setFromUnitVectors(UP, N); for (let i = 0; i < 4; i++) { const k = i ? .35 + Math.random() * .4 : 1.15, r = i ? .13 + Math.random() * .16 : 0, a = Math.random() * 6.3, P = new T.Vector3(Math.cos(a) * r, Math.sin(a) * r, .012 + i * .001).applyQuaternion(q); P.x += f[0]; P.y += f[1]; P.z += f[2]; this.spl.setMatrixAt(this.si, this.M.compose(P, q, new T.Vector3(k, k, k))); this.spl.setColorAt(this.si, this.C.set(c)); this.si = (this.si + 1) % 520; } this.spl.instanceMatrix.needsUpdate = true; this.spl.instanceColor.needsUpdate = true; }
  burst(f, c, n) { for (let i = 0; i < n; i++) { this.dl[this.di] = { p: [...f], v: [(Math.random() - .5) * 4, Math.random() * 3.4, (Math.random() - .5) * 4], t: 0 }; this.dots.setColorAt(this.di, this.C.set(c)); this.di = (this.di + 1) % 120; } this.dots.instanceColor.needsUpdate = true; }
  muzzle() { const p = this.cam.aspect < 1 ? .085 : .2, v = new T.Vector3(p, p < .1 ? -.14 : -.17, -.6); this.cam.updateMatrixWorld(); v.applyMatrix4(this.cam.matrixWorld); return [v.x, v.y, v.z]; }
  render(dt) {
    let z = false; for (let i = 0; i < 70; i++) { const b = this.bl[i]; if (!b) continue; z = true; b.t += dt; const u = Math.min(1, b.t / b.T); if (u === 1) { this.bl[i] = null; this.M.makeScale(0, 0, 0); this.splat(b.f, b.n, b.c); } else this.M.makeTranslation(...b.o.map((v, j) => v + (b.f[j] - v) * u)); this.balls.setMatrixAt(i, this.M); } if (z) this.balls.instanceMatrix.needsUpdate = true;
    z = false; for (let i = 0; i < 120; i++) { const d = this.dl[i]; if (!d) continue; z = true; d.t += dt; if (d.t > .7) { this.dl[i] = null; this.M.makeScale(0, 0, 0); } else { d.v[1] -= 10 * dt; for (let j = 0; j < 3; j++) d.p[j] += d.v[j] * dt; const s = 1.3 - d.t; this.M.makeScale(s, s, s).setPosition(...d.p); } this.dots.setMatrixAt(i, this.M); } if (z) this.dots.instanceMatrix.needsUpdate = true;
    this.size(); this.r.render(this.scene, this.cam);
  }
  dispose() { this.scene.remove(this.b.W.raiz); this.scene.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.geometry && o.geometry !== LEG) o.geometry.dispose(); const m = o.material; if (m) { m.map?.dispose?.(); m.dispose?.(); } }); this.sun.shadow.map?.dispose(); this.r.dispose(); this.r.forceContextLoss?.(); }
}
// Posiciones de los demás, un poco por detrás para que el movimiento sea continuo
export class Trail {
  constructor() { this.m = new Map(); }
  push(k) { for (const [id, x, y, z, a, b, t, v, p, safe] of k) { let e = this.m.get(id); if (!e) this.m.set(id, e = { b: [] }); if (e.v === 0 && v) e.b = []; e.v = v; e.p = p; e.safe = safe; const l = e.b[e.b.length - 1]; if (l && t <= l[0]) continue; if (l && Math.hypot(l[1] - x, l[2] - y, l[3] - z) > 7) e.b = []; e.b.push([t, x, y, z, a, b]); if (e.b.length > 12) e.b.shift(); } }
  at(id, t) { const e = this.m.get(id), b = e?.b; if (!b?.length) return null; let i = b.length - 1; while (i > 0 && b[i - 1][0] > t) i--; const n = b[i], p = b[Math.max(0, i - 1)], u = n[0] > p[0] ? Math.max(0, Math.min(1, (t - p[0]) / (n[0] - p[0]))) : 1, L = j => p[j] + (n[j] - p[j]) * u; return { x: L(1), y: L(2), z: L(3), a: p[4] + Math.atan2(Math.sin(n[4] - p[4]), Math.cos(n[4] - p[4])) * u, b: L(5), v: e.v, p: e.p, safe: e.safe }; }
}
void EYE;
