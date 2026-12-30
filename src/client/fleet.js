// Karts. El tuyo es un modelo detallado; los rivales se pintan todos juntos en unas pocas llamadas a la gráfica.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { F } from '../shared/kart.js';
import { loadImg, faceURL, uri, charSVG, colorOf } from './art.js';

const V = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), S = new THREE.Vector3(1, 1, 1), M = new THREE.Matrix4(), M2 = new THREE.Matrix4(), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
// Pieza con color por vértice; tint 1 = toma el color de cada piloto
export const part = (g, c, tint = 0) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new THREE.Color(c), t = new Float32Array(n).fill(tint); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.setAttribute('tint', new THREE.BufferAttribute(t, 1)); g.deleteAttribute('uv'); return g; };
const rbx = (w, h, d, r, x, y, z, seg = 2) => new RoundedBoxGeometry(w, h, d, seg, r).translate(x, y, z);
const taper = (g, z0, z1, k0, k1, y0 = 1, y1 = 1, base = 0) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = Math.max(0, Math.min(1, (p.getZ(i) - z0) / (z1 - z0))); p.setX(i, p.getX(i) * (k0 + (k1 - k0) * u)); p.setY(i, base + (p.getY(i) - base) * (y0 + (y1 - y0) * u)); } g.computeVertexNormals(); return g; };
const tube = (a, b, r, n = 8) => { const d = new THREE.Vector3().subVectors(b, a), g = new THREE.CylinderGeometry(r, r, d.length(), n); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); };
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const DARK = '#25242d', CHROME = '#d5dbe2', CREAM = '#fff4dc', GOLD = '#ffc93c';

function wheel(r, w, lo) {
  if (lo > 1) return mergeGeometries([part(new THREE.CylinderGeometry(r, r, w, 12).rotateZ(Math.PI / 2), DARK), part(new THREE.CylinderGeometry(r * .55, r * .55, w * 1.03, 8).rotateZ(Math.PI / 2), CHROME)]);
  const h = w / 2, n = lo ? 14 : 26, prof = [[.55, -h], [.86, -h], [.97, -h * .72], [1, -h * .3], [1, h * .3], [.97, h * .72], [.86, h], [.55, h]].map(([a, b]) => new THREE.Vector2(a * r, b));
  const out = [part(new THREE.LatheGeometry(prof, n).rotateZ(Math.PI / 2), DARK), part(new THREE.CylinderGeometry(r * .56, r * .56, w * .82, n).rotateZ(Math.PI / 2), CHROME), part(new THREE.CylinderGeometry(r * .2, r * .2, w * 1.06, 8).rotateZ(Math.PI / 2), GOLD)];
  for (let i = 0; i < 5; i++) out.push(part(new THREE.BoxGeometry(w * .94, r * .5, r * .13).translate(0, r * .32, 0).rotateX(i / 5 * 6.283), '#8d949e'));
  return mergeGeometries(out);
}
const WHEELS = [[-1.03, .43, -1.2, .43, .44], [1.03, .43, -1.2, .43, .44], [-1.12, .54, 1.12, .54, .62], [1.12, .54, 1.12, .54, .62]];
function body(lo) {
  const s = lo ? 1 : 3, P = [], rb = lo > 1 ? (w, h, d, r, x, y, z) => Math.min(w, h, d) < .33 ? new THREE.BoxGeometry(w, h, d).translate(x, y, z) : rbx(w, h, d, r, x, y, z, 1) : rbx;
  P.push(part(rb(1.75, .16, 3.5, .07, 0, .3, 0, s), DARK)); // suelo
  P.push(part(taper(rb(1.28, .5, 1.75, .2, 0, .58, -1.12, s), -2, -.25, .62, 1.05, .62, 1.12, .34), '#fff', 1)); // morro
  P.push(part(taper(rb(.36, .06, 1.7, .03, 0, .86, -1.1, s), -2, -.25, .7, 1.1, 1, 1).rotateX(.115).translate(0, -.075, 0), CREAM)); // franja
  P.push(part(rb(2, .2, .3, .1, 0, .34, -2.02, s), CREAM), part(rb(1.2, .12, .34, .06, 0, .5, -2.02, s), '#fff', 1)); // paragolpes
  for (const x of [-1, 1]) {
    P.push(part(rb(.5, .42, 1.35, .19, x * .86, .5, 0, s), '#fff', 1), part(rb(.1, .1, 1.05, .05, x * 1.1, .58, 0, s), CREAM)); // pontones
    P.push(part(new THREE.CylinderGeometry(.15, .19, .95, lo ? 8 : 14).rotateX(1.25).translate(x * .36, .82, 1.72), CHROME), part(new THREE.CylinderGeometry(.11, .11, .04, 8).rotateX(1.25).translate(x * .36, .975, 2.17), '#3a3036')); // escapes
    P.push(part(new THREE.SphereGeometry(.13, lo ? 6 : 12, lo ? 5 : 8).translate(x * .4, .66, -1.83), GOLD)); // faros
    P.push(part(rb(.09, .55, .3, .04, x * .55, 1.12, 1.55, s), DARK));
    P.push(part(tube(v3(x * .42, 1.36, .32), v3(x * .3, 1.12, -.34), .1, lo ? 6 : 10), '#fff', 1), part(new THREE.SphereGeometry(.15, lo ? 6 : 12, lo ? 5 : 8).translate(x * .27, 1.12, -.38), CREAM)); // brazos y guantes
  }
  P.push(part(rb(1.1, .95, .3, .14, 0, .98, .92, s).rotateX(-.1), DARK), part(rb(.9, .5, .75, .14, 0, .66, 1.38, s), '#4b4a57')); // asiento y motor
  P.push(part(rb(1.95, .1, .48, .05, 0, 1.42, 1.62, s), '#fff', 1), part(rb(.09, .32, .56, .04, -.98, 1.45, 1.62, s), CREAM), part(rb(.09, .32, .56, .04, .98, 1.45, 1.62, s), CREAM)); // alerón
  P.push(part(new THREE.TorusGeometry(.27, .05, lo ? 5 : 8, lo ? 10 : 20).rotateX(-.45).translate(0, 1.08, -.44), DARK)); // volante
  P.push(part(new THREE.CapsuleGeometry(.36, .42, lo ? 4 - lo : 6, lo ? 8 : 16).translate(0, 1.18, .4), '#fff', 1), part(new THREE.CylinderGeometry(.24, .28, .14, 12).translate(0, 1.66, .38), CREAM)); // piloto
  return P;
}
const lod = l => mergeGeometries([...body(l), ...WHEELS.map(([x, y, z, r, w]) => wheel(r, w, l).translate(x, y, z))]);
let G; const geos = () => G ||= { fleet: lod(1), far: lod(2), hero: mergeGeometries(body(false)), wf: wheel(.43, .44), wr: wheel(.54, .62),
  flame: mergeGeometries([-1, 1].flatMap(x => [part(new THREE.ConeGeometry(.24, 1.5, 8).rotateX(Math.PI / 2).translate(x * .36, 1, 2.9), '#ff8a1e'), part(new THREE.ConeGeometry(.13, 1, 8).rotateX(Math.PI / 2).translate(x * .36, 1, 2.68), '#fff2b0')])), bub: new THREE.SphereGeometry(2.5, 20, 14).translate(0, 1.4, 0), sh: new THREE.PlaneGeometry(4.6, 5.8).rotateX(-Math.PI / 2) };

// Pintura brillante de juguete: una esfera de luz ya dibujada, sin coste de iluminación
let matcap; function matcapTex() { if (matcap) return matcap; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); let g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#ffffff'); g.addColorStop(.45, '#d2d2d8'); g.addColorStop(.62, '#8f8c9c'); g.addColorStop(1, '#4e4a60'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); g = x.createRadialGradient(92, 66, 2, 92, 66, 70); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.28, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); g = x.createRadialGradient(128, 128, 96, 128, 128, 128); g.addColorStop(0, 'rgba(255,220,190,0)'); g.addColorStop(1, 'rgba(255,220,190,.5)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); matcap = new THREE.CanvasTexture(c); return matcap; }
export function paintMat(o = {}, tint = null) {
  const m = new THREE.MeshMatcapMaterial({ matcap: matcapTex(), vertexColors: true, ...o });
  m.onBeforeCompile = s => { s.uniforms.uT = { value: tint || new THREE.Color('#fff') };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float tint;\nuniform vec3 uT;').replace('#include <color_vertex>', `vColor = vec4(1.0);\n#ifdef USE_INSTANCING_COLOR\n vec3 tc = instanceColor.rgb;\n#else\n vec3 tc = uT;\n#endif\n vColor.rgb = color * mix(vec3(1.0), tc, tint);`);
    s.fragmentShader = s.fragmentShader.replace('vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;', 'vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb * 1.35 + smoothstep(.9, 1.0, matcapColor.g) * .5;'); };
  m.customProgramCacheKey = () => 'kart' + (o.transparent ? 't' : ''); return m;
}
let shTex; const shadowTex = () => { if (shTex) return shTex; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 14, 64, 64, 62); g.addColorStop(0, 'rgba(0,0,0,.62)'); g.addColorStop(.6, 'rgba(0,0,0,.34)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return shTex = new THREE.CanvasTexture(c); };

// Cara con gorro de fiesta, dibujada en una celda
export const CW = 192, CH = 264;
export function drawHead(x, ox, oy, color, img) {
  x.clearRect(ox, oy, CW, CH); x.save(); x.translate(ox, oy); x.scale(.75, .75);
  x.save(); x.beginPath(); x.arc(128, 224, 118, 0, 7); x.fillStyle = '#fff'; x.fill(); x.beginPath(); x.arc(128, 224, 112, 0, 7); x.fillStyle = color; x.fill(); x.beginPath(); x.arc(128, 224, 101, 0, 7); x.clip(); if (img) x.drawImage(img, 27, 123, 202, 202); { let g = x.createRadialGradient(128, 214, 70, 128, 224, 103); g.addColorStop(0, 'rgba(20,10,40,0)'); g.addColorStop(1, 'rgba(20,10,40,.38)'); x.fillStyle = g; x.fillRect(20, 116, 216, 216); g = x.createLinearGradient(0, 124, 0, 200); g.addColorStop(0, 'rgba(255,255,255,.42)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(128, 156, 74, 34, 0, 0, 7); x.fill(); } x.restore();
  x.save(); x.translate(128, 122); x.rotate(-.12); x.beginPath(); x.moveTo(0, -104); x.lineTo(54, 8); x.quadraticCurveTo(0, 28, -54, 8); x.closePath(); x.fillStyle = color; x.fill(); x.save(); x.clip(); x.strokeStyle = 'rgba(255,244,220,.95)'; x.lineWidth = 13; for (let i = -1; i < 4; i++) { x.beginPath(); x.moveTo(-60, -60 + i * 34); x.lineTo(60, -92 + i * 34); x.stroke(); } { const g = x.createLinearGradient(-54, 0, 54, 0); g.addColorStop(0, 'rgba(20,10,50,.28)'); g.addColorStop(.32, 'rgba(255,255,255,.4)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(20,10,50,.42)'); x.fillStyle = g; x.fillRect(-60, -110, 120, 140); } x.restore(); x.strokeStyle = '#fff'; x.lineWidth = 5; x.lineJoin = 'round'; x.beginPath(); x.moveTo(0, -104); x.lineTo(54, 8); x.quadraticCurveTo(0, 28, -54, 8); x.closePath(); x.stroke(); x.restore();
  x.beginPath(); x.arc(114, 21, 18, 0, 7); x.fillStyle = '#fff4dc'; x.fill(); x.restore();
}
export const face = (p, code) => loadImg(faceURL(p, code)).catch(() => loadImg(uri(charSVG(p.av || 0))));

const HEAD_VS = `attribute vec3 iPos; attribute vec4 iInfo; varying vec2 vUv; uniform vec2 uGrid; uniform float uSize;
void main(){ float c = mod(iInfo.x, uGrid.x), r = floor(iInfo.x / uGrid.x); vUv = vec2((c + uv.x) / uGrid.x, 1.0 - (r + 1.0 - uv.y) / uGrid.y);
 vec4 mv = viewMatrix * vec4(iPos, 1.0); vec2 q = position.xy * vec2(1.85 / iInfo.z, 2.55 * iInfo.z) * uSize * iInfo.w; float s = sin(iInfo.y), k = cos(iInfo.y); mv.xy += vec2(q.x * k - q.y * s, q.x * s + q.y * k); gl_Position = projectionMatrix * mv; }`;
const HEAD_FS = `uniform sampler2D map; uniform float uA, uK; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); if (c.a < .4) discard; gl_FragColor = vec4(c.rgb * uK, uA); #include <colorspace_fragment>
}`.replace('uA); #include', 'uA);\n#include');

export class Fleet {
  constructor(scene, players, { code, big, opacity = 1 }) {
    const n = this.n = Math.max(1, players.length), g = geos(), see = opacity < 1, gk = big ? g.fleet : g.far; this.i = new Map(players.map((p, i) => [p.id, i])); this.m = [];
    const add = (geo, mat, order = 0) => { const m = new THREE.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.renderOrder = order; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); for (let i = 0; i < n; i++) m.setMatrixAt(i, ZERO); scene.add(m); this.m.push(m); return m; };
    this.sh = add(g.sh, new THREE.MeshBasicMaterial({ map: shadowTex(), transparent: true, depthWrite: false, opacity: see ? .5 : 1 }), 1);
    // Semitransparentes: primero la silueta y luego el color, para que no se vean las tripas
    if (see) { this.pre = add(gk, new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true }), 2); }
    this.body = add(gk, paintMat(see ? { transparent: true, opacity, depthWrite: false } : {}), 3); if (this.pre) this.pre.instanceMatrix = this.body.instanceMatrix;
    const k = new THREE.Color(); players.forEach((p, i) => this.body.setColorAt(i, k.set(colorOf(p))));
    this.fl = add(g.flame, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: see, opacity: see ? .7 : 1 }), 4); this.bub = add(g.bub, new THREE.MeshBasicMaterial({ color: '#8fe0ff', transparent: true, opacity: see ? .16 : .3, depthWrite: false }), 6);
    // Caras: un único atlas para todos
    const cols = Math.min(n, 8), rows = Math.ceil(n / cols), c = document.createElement('canvas'); c.width = cols * CW; c.height = rows * CH; const x = c.getContext('2d'), tex = this.tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 2;
    players.forEach((p, i) => { const d = img => { drawHead(x, i % cols * CW, Math.floor(i / cols) * CH, colorOf(p), img); clearTimeout(this.up); this.up = setTimeout(() => { tex.needsUpdate = true; }, 60); }; d(); face(p, code).then(d).catch(() => {}); });
    const q = new THREE.PlaneGeometry(1, 1), hg = new THREE.InstancedBufferGeometry(); hg.index = q.index; hg.setAttribute('position', q.attributes.position); hg.setAttribute('uv', q.attributes.uv); hg.instanceCount = n; this.hp = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage); this.hi = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage); hg.setAttribute('iPos', this.hp); hg.setAttribute('iInfo', this.hi);
    this.head = new THREE.Mesh(hg, new THREE.ShaderMaterial({ vertexShader: HEAD_VS, fragmentShader: HEAD_FS, transparent: see, uniforms: { map: { value: tex }, uGrid: { value: new THREE.Vector2(cols, rows) }, uSize: { value: 1 }, uA: { value: see ? Math.min(1, opacity + .22) : 1 }, uK: { value: 1 } } })); this.head.frustumCulled = false; this.head.renderOrder = 5; scene.add(this.head);
  }
  set(id, k, o, t) { // k: pose calculada, o: posición
    const i = this.i.get(id); if (i == null) return; const hide = k.hide;
    if (hide) { for (const m of this.m) if (m !== this.pre) m.setMatrixAt(i, ZERO); this.hi.setXYZW(i, i, 0, 1, 0); return; }
    M.compose(V.set(o.x, o.y + k.lift, o.z), Q.setFromEuler(E.set(k.pitch, k.ry, k.roll)), S.set(1, 1, 1)); this.body.setMatrixAt(i, M);
    const gs = k.hy < -.2 ? 0 : Math.max(.45, 1 - k.hy * .05); M2.compose(V.set(o.x, k.gy + .12, o.z), Q.setFromEuler(E.set(Math.atan(o.ty), k.ry, 0)), S.set(gs, 1, gs)); S.set(1, 1, 1); this.sh.setMatrixAt(i, M2);
    if (k.hot) this.fl.setMatrixAt(i, M2.copy(M).multiply(new THREE.Matrix4().makeScale(k.rk ? 1.5 : 1, 1, 1 + (k.rk ? .35 : .05) + Math.random() * .16))); else this.fl.setMatrixAt(i, ZERO);
    if (k.sh) this.bub.setMatrixAt(i, M2.makeScale(1, 1, 1).setPosition(o.x, o.y, o.z)); else this.bub.setMatrixAt(i, ZERO);
    this.hp.setXYZ(i, o.x + k.bx * .3, o.y + 2.62 + k.lift, o.z + k.bz * .3); this.hi.setXYZW(i, i, k.hr, k.sq, 1);
  }
  flush() { for (const m of this.m) if (m !== this.pre) m.instanceMatrix.needsUpdate = true; this.hp.needsUpdate = this.hi.needsUpdate = true; }
}

export class Hero {
  constructor(scene, p, code) {
    const g = geos(), c = colorOf(p), mat = paintMat({}, new THREE.Color(c)); this.g = new THREE.Group(); this.b = new THREE.Group(); this.b.rotation.order = 'YXZ'; this.g.add(this.b); this.b.add(new THREE.Mesh(g.hero, mat));
    this.w = WHEELS.map(([x, y, z], i) => { const s = new THREE.Group(), m = new THREE.Mesh(i < 2 ? g.wf : g.wr, mat); s.position.set(x, y, z); s.add(m); this.b.add(s); return { s, m }; });
    this.sh = new THREE.Mesh(g.sh, new THREE.MeshBasicMaterial({ map: shadowTex(), transparent: true, depthWrite: false })); this.sh.rotation.order = 'YXZ'; this.sh.position.y = .11; this.sh.renderOrder = 1; this.g.add(this.sh);
    this.fl = new THREE.Mesh(g.flame, new THREE.MeshBasicMaterial({ vertexColors: true })); this.b.add(this.fl); this.bub = new THREE.Mesh(g.bub, new THREE.MeshBasicMaterial({ color: '#8fe0ff', transparent: true, opacity: .3, depthWrite: false })); this.bub.renderOrder = 6; this.g.add(this.bub);
    const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; const x = cv.getContext('2d'), t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; drawHead(x, 0, 0, c); face(p, code).then(i => { drawHead(x, 0, 0, c, i); t.needsUpdate = true; }).catch(() => {});
    this.head = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, alphaTest: .4 })); this.g.add(this.head); scene.add(this.g); this.spin = 0;
  }
  set(k, o, dt, v, st) {
    this.g.visible = !k.hide; this.g.position.set(o.x, o.y, o.z); this.b.position.y = k.lift; this.b.rotation.set(k.pitch, k.ry, k.roll); this.sh.rotation.set(Math.atan(o.ty), k.ry, 0); this.sh.position.y = .12 - k.hy; this.sh.visible = k.hy > -.2; this.sh.scale.setScalar(Math.max(.45, 1 - k.hy * .05));
    this.spin = (this.spin + v * dt * 1.4) % 6.283; this.w.forEach(({ s, m }, i) => { m.rotation.x = -this.spin; if (i < 2) s.rotation.y = -(st || 0) * .5; });
    this.fl.visible = k.hot; if (k.hot) this.fl.scale.set(k.rk ? 1.5 : 1, 1, 1 + (k.rk ? .35 : .05) + Math.random() * .16);
    this.bub.visible = k.sh; this.head.scale.set(1.6 / k.sq, 2.2 * k.sq, 1); this.head.material.rotation = k.hr; this.head.position.set(k.bx * .3, 2.5 + k.lift, k.bz * .3);
  }
}
// De estado de carrera a pose
export function pose(k, st, o, dt, t) {
  const fl = st.fl | 0, dr = fl & F.DRIFTL ? -1 : fl & F.DRIFTR ? 1 : 0, e = r => 1 - Math.exp(-dt * r);
  k.yaw += ((st.h || 0) + dr * .19 - k.yaw) * e(9); k.rl += ((dr ? -dr * .05 : -(st.st || 0) * .05) - k.rl) * e(9);
  if (fl & F.SPIN) k.spin += dt * 13; else if (k.spin) { k.spin = (k.spin % 6.283) + dt * 13; if (k.spin >= 6.283) k.spin = 0; }
  k.ry = Math.atan2(-o.tx, -o.tz) - k.yaw - k.spin; const y = st.y || 0, vy = dt > 0 ? (y - (k.py ?? y)) / dt : 0; k.py = y; k.tilt = (k.tilt || 0) + (Math.max(-.5, Math.min(.5, vy * .035)) - (k.tilt || 0)) * e(8); if (fl & F.TRICK) k.flip = Math.min(1, (k.flip || 0) + dt * 1.9); else k.flip = 0; k.pitch = Math.atan(o.ty) + k.tilt; k.roll = k.rl + (fl & F.OFF ? Math.sin(t * 38 + k.bob) * .04 : 0); if (k.flip) k.roll += k.flip * 6.283; k.lift = (k.flip ? Math.sin(k.flip * Math.PI) * .9 : 0) + Math.abs(Math.sin(t * 15 + k.bob)) * .035 + (fl & F.SPIN ? Math.abs(Math.sin(k.spin)) * .5 : 0);
  k.sq = 1 + Math.sin(t * 9 + k.bob) * .03; k.hr = -k.yaw * .22 + (fl & F.SPIN ? Math.sin(k.spin * 2) * .5 : 0); k.hot = !!(fl & (F.BOOST | F.ROCKET)); k.rk = !!(fl & F.ROCKET); k.sh = !!(fl & F.SHIELD); k.bx = -o.tx * 1.25; k.bz = -o.tz * 1.25; k.dr = dr; return k;
}
