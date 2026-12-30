// Karts de la Avenida de las Uvas: carrocería brillante teñida con el color de cada piloto, ruedas y conductor.
// Se montan sobre los de siempre en cuanto llega el modelo; si no llega, se queda el kart sencillo
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Fleet, Hero, part } from './fleet.js';
import { colorOf } from './art.js';
import { malla } from './activos.js';

const RUEDAS = [[-1.17, 0.43, -1.03, 0.43, 0.46], [1.17, 0.43, -1.03, 0.43, 0.46], [-1.23, 0.52, 1.13, 0.52, 0.6], [1.23, 0.52, 1.13, 0.52, 0.6]];
const v3 = (x, y, z) => new THREE.Vector3(x, y, z), brazo = (a, b, r1, r2 = r1, n = 10) => { const d = v3().subVectors(b, a), g = new THREE.CapsuleGeometry(1, 0.001, n > 8 ? 4 : 2, n); const L = d.length(), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), u = y > 0 ? 1 : 0, r = u ? r2 : r1; p.setXYZ(i, p.getX(i) * r, (y - Math.sign(y) * 0.0005) * r + u * L, p.getZ(i) * r); } g.computeVertexNormals(); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(v3(0, 1, 0), d.normalize())); return g.translate(a.x, a.y, a.z); };

// Rueda con dibujo en el neumático y llanta de cinco radios
export function rueda(r, w, fina = true) {
  const n = fina ? 30 : 12, h = w / 2, P = [[0.6, -h * 0.8], [0.68, -h], [0.88, -h], [0.985, -h * 0.72], [1, -h * 0.25], [1, h * 0.25], [0.985, h * 0.72], [0.88, h], [0.68, h], [0.6, h * 0.8]].map(([a, b]) => new THREE.Vector2(a * r, b));
  const o = [part(new THREE.LatheGeometry(P, n).rotateZ(Math.PI / 2), '#1d1e26'), part(new THREE.CylinderGeometry(r * 0.61, r * 0.61, w * 0.5, n).rotateZ(Math.PI / 2), '#3b3f4d'), part(new THREE.TorusGeometry(r * 0.6, r * 0.055, 5, n).rotateY(Math.PI / 2).translate(h * 0.82, 0, 0), '#ffffff', 1), part(new THREE.TorusGeometry(r * 0.6, r * 0.055, 5, n).rotateY(Math.PI / 2).translate(-h * 0.82, 0, 0), '#ffffff', 1), part(new THREE.CylinderGeometry(r * 0.17, r * 0.2, w * 0.98, 10).rotateZ(Math.PI / 2), '#ffc53a')];
  for (let i = 0; i < 5; i++) o.push(part(new THREE.BoxGeometry(w * 0.8, r * 0.52, r * 0.16).translate(0, r * 0.34, 0).rotateX(i / 5 * 6.2832), '#eef1f6'));
  if (fina) for (let i = 0; i < 18; i++) for (const e of [-1, 1]) o.push(part(new THREE.BoxGeometry(w * 0.3, r * 0.05, r * 0.1).rotateY(e * 0.5).translate(e * w * 0.24, r * 1.005, 0).rotateX((i + (e > 0 ? 0.5 : 0)) / 18 * 6.2832), '#2b2d38'));
  return mergeGeometries(o);
}
// Versión con pocos triángulos para los rivales
const ruedita = (r, w) => mergeGeometries([part(new THREE.CylinderGeometry(r, r, w, 11).rotateZ(Math.PI / 2), '#1d1e26'), part(new THREE.CylinderGeometry(r * 0.6, r * 0.6, w * 1.02, 8).rotateZ(Math.PI / 2), '#e6eaf2'), part(new THREE.CylinderGeometry(r * 0.25, r * 0.25, w * 1.05, 5).rotateZ(Math.PI / 2), '#ffc53a')]);
function piloto(fino) {
  const n = fino ? 16 : 6, o = [], cap = (r, l, x, y, z, c, t = 0, rx = 0) => part(new THREE.CapsuleGeometry(r, l, fino ? 6 : 3, n).rotateX(rx).translate(x, y, z), c, t);
  o.push(part(new THREE.CapsuleGeometry(0.35, 0.36, fino ? 8 : 3, n).scale(1.06, 1, 0.86).rotateX(-0.08).translate(0, 1.18, 0.02), '#ffffff', 1));
  o.push(part(new THREE.CylinderGeometry(0.374, 0.374, 0.11, n, 1, true).scale(1.03, 1, 0.86).rotateX(-0.08).translate(0, 1.13, 0.02), '#fff6e2')); // franja del mono
  o.push(part(new THREE.TorusGeometry(0.23, 0.085, fino ? 8 : 5, n).rotateX(Math.PI / 2).scale(1, 1, 0.9).translate(0, 1.55, 0.02), '#fff6e2'));
  for (const e of [-1, 1]) {
    o.push(part(brazo(v3(e * 0.35, 1.42, 0), v3(e * 0.46, 1.14, -0.26), 0.13, 0.11, n), '#ffffff', 1), part(brazo(v3(e * 0.46, 1.14, -0.26), v3(e * 0.24, 1.29, -0.52), 0.11, 0.095, n), '#ffffff', 1));
    o.push(part(new THREE.SphereGeometry(0.135, n, fino ? 8 : 4).translate(e * 0.22, 1.32, -0.57), '#fffaf0'));
    o.push(part(brazo(v3(e * 0.17, 0.84, -0.02), v3(e * 0.25, 1.0, -0.5), 0.15, 0.125, n), '#27346e'), part(brazo(v3(e * 0.25, 1.0, -0.5), v3(e * 0.22, 0.66, -0.88), 0.12, 0.1, n), '#27346e'), cap(0.11, 0.16, e * 0.22, 0.62, -0.98, '#fffaf0', 0, 1.35));
  }
  return mergeGeometries(o);
}
let G;
const geos = () => (G ||= { conduce: piloto(true), wf: rueda(0.43, 0.46), wr: rueda(0.52, 0.6), lejos: mergeGeometries([piloto(false), ...RUEDAS.map(([x, y, z, r, w]) => ruedita(r, w).translate(x, y, z))]) });
const coloca = (m) => (m.kart ||= m.geo.clone().rotateY(-Math.PI / 2).translate(0, 0.2, -0.28));

const TINTE_V = 'vColor = vec4(1.0);\n#ifdef USE_INSTANCING_COLOR\n vec3 tc = instanceColor.rgb;\n#else\n vec3 tc = uT;\n#endif\n vColor.rgb = color * mix(vec3(1.0), tc, tint);';
// Chapa: el canal rojo del mapa de rugosidad dice qué zonas toman el color del piloto
function chapa(m, c, o = {}, laca = false) {
  const t = { value: c || new THREE.Color('#fff') }, q = new (laca ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({ map: m.map, roughnessMap: m.mr, metalnessMap: m.mr, roughness: 0.8, metalness: 1, ...(laca ? { clearcoat: 1, clearcoatRoughness: 0.06 } : {}), ...o });
  q.onBeforeCompile = (s) => {
    s.uniforms.uT = t;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uT;').replace('#include <color_fragment>', 'float pint=texture2D(roughnessMap,vRoughnessMapUv).r;\n#ifdef USE_COLOR\n vec3 tc=vColor.rgb;\n#else\n vec3 tc=uT;\n#endif\n diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*tc*1.12,pint);').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.22,pint);');
  };
  q.customProgramCacheKey = () => 'chapa' + laca + !!o.transparent;
  return q;
}
function mono(c, o = {}) {
  const t = { value: c || new THREE.Color('#fff') }, q = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, ...o });
  q.onBeforeCompile = (s) => { s.uniforms.uT = t; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float tint;\nuniform vec3 uT;').replace('#include <color_vertex>', TINTE_V); };
  q.customProgramCacheKey = () => 'mono' + !!o.transparent;
  return q;
}
const color = (p) => { const c = new THREE.Color(colorOf(p)), h = {}; c.getHSL(h); return c.setHSL(h.h, Math.min(1, h.s * 1.15), h.l); };

// Sombra de verdad: el propio kart aplastado sobre el asfalto siguiendo al sol. La plantilla evita que se oscurezca dos veces
const SOL = new THREE.Vector3(-112, -176, -74).normalize(), K = new THREE.Matrix4();
const negro = (op) => new THREE.MeshBasicMaterial({ color: '#0b1030', transparent: true, opacity: op, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilZPass: THREE.ReplaceStencilOp });
function aplasta(o, y, M, out) {
  const nx = -o.tx * o.ty, ny = 1, nz = -o.tz * o.ty, L = SOL, d = nx * L.x + ny * L.y + nz * L.z, p = (nx * o.x + ny * (y + 0.09) + nz * o.z) / d;
  K.set(1 - L.x * nx / d, -L.x * ny / d, -L.x * nz / d, L.x * p, -L.y * nx / d, 1 - L.y * ny / d, -L.y * nz / d, L.y * p, -L.z * nx / d, -L.z * ny / d, 1 - L.z * nz / d, L.z * p, 0, 0, 0, 1);
  return out.multiplyMatrices(K, M);
}
// Llamas de los cuatro escapes y burbuja del escudo: se dibujan sumando luz
const reloj = { value: 0 };
const MV = 'mat4 M=modelMatrix;\n#ifdef USE_INSTANCING\n M=modelMatrix*instanceMatrix;\n#endif\n vec4 q=viewMatrix*M*vec4(position,1.); N=normalize((viewMatrix*M*vec4(normal,0.)).xyz); V=-normalize(q.xyz); P=position; gl_Position=projectionMatrix*q;';
let gLlama;
const llama = () => (gLlama ||= mergeGeometries([[0.56, 1.13], [0.56, 0.87], [-0.56, 1.13], [-0.56, 0.87]].flatMap(([x, y]) => [[0.24, 1.9], [0.13, 1.15]].map(([r, l]) => { const g = new THREE.LatheGeometry([[0.55, 0], [1, 0.12], [0.92, 0.35], [0.55, 0.7], [0, 1]].map(([a, b]) => new THREE.Vector2(a * r, b * l)), 14).rotateX(Math.PI / 2); return g.translate(x, y, 1.72); }))));
const fuego = (k) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { t: reloj, k: { value: k } }, vertexShader: `varying vec3 N,V,P; void main(){ ${MV} }`, fragmentShader: `varying vec3 N,V,P; uniform float t,k; void main(){ float v=clamp((P.z-1.72)/1.9,0.,1.), f=pow(abs(dot(N,V)),1.6), n=.72+.28*sin(P.z*9.-t*46.+P.x*20.); vec3 c=mix(vec3(1.4,1.7,2.6),vec3(3.2,1.5,.22),smoothstep(0.,.22,v)); c=mix(c,vec3(2.4,.28,.04),smoothstep(.35,.95,v)); gl_FragColor=vec4(c*f*n*pow(1.-v,.8)*1.25*k,1.); }` });
const burbuja = (k) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { t: reloj, k: { value: k } }, vertexShader: `varying vec3 N,V,P; void main(){ ${MV} }`, fragmentShader: `varying vec3 N,V,P; uniform float t,k; void main(){ float r=clamp(1.-abs(dot(N,V)),0.,1.), b=pow(r,2.6); vec3 h=.5+.5*cos(6.283*(vec3(0.,.33,.67)+r*1.6+t*.18+P.y*.12)); vec3 c=mix(vec3(.45,.85,1.),h,.45)*b*1.15+vec3(.1,.22,.32)*.35; float g=pow(max(0.,dot(N,normalize(vec3(-.45,.7,.55)))),60.)+.5*pow(max(0.,dot(N,normalize(vec3(.55,-.4,.7)))),90.); gl_FragColor=vec4((c+g*2.2)*k,(b*.35+.05)*k); }` });
let gBurbuja;
const esfera = () => (gBurbuja ||= new THREE.SphereGeometry(2.5, 36, 24).translate(0, 1.4, 0));

export class Flota extends Fleet {
  constructor(scene, players, o) {
    super(scene, players, o);
    const see = o.opacity < 1, n = this.n;
    this.fl.geometry = llama(); this.fl.material = fuego(see ? 0.7 : 1); this.bub.geometry = esfera(); this.bub.material = burbuja(see ? 0.6 : 1);
    this.sh.material.opacity = see ? 0.32 : 0.6;
    this.head.material.uniforms.uK = { value: 1.12 };
    Promise.all([malla('kart2'), o.big ? malla('kart') : null]).then(([lo, hi]) => {
      if (!lo || this.fuera) return;
      const m = hi || lo, g = coloca(m), op = see ? { transparent: true, opacity: o.opacity, depthWrite: false } : {}, G = geos();
      const pon = (geo, mat, order, tinta) => { const q = new THREE.InstancedMesh(geo, mat, n); q.instanceMatrix = this.body.instanceMatrix; if (tinta) players.forEach((p, i) => q.setColorAt(i, color(p))); q.frustumCulled = false; q.renderOrder = order; q.receiveShadow = true; scene.add(q); return q; };
      if (see) { const a = new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true }); pon(g, a, 2); pon(G.lejos, a, 2); }
      pon(g, chapa(m, null, op), 3, true); pon(G.lejos, mono(null, op), 3, true);
      this.som = new THREE.InstancedMesh(mergeGeometries([solo(coloca(lo)), solo(G.lejos)]), negro(see ? 0.2 : 0.42), n); this.som.frustumCulled = false; this.som.renderOrder = 1; this.som.instanceMatrix.setUsage(THREE.DynamicDrawUsage); for (let i = 0; i < n; i++) this.som.setMatrixAt(i, CERO); scene.add(this.som);
      this.body.visible = false; if (this.pre) this.pre.visible = false;
    });
  }
  set(id, k, o, t) {
    super.set(id, k, o, t);
    const i = this.i.get(id); if (i == null || !this.som) return;
    if (k.hide || k.hy < -0.2) return this.som.setMatrixAt(i, CERO);
    this.body.getMatrixAt(i, A); this.som.setMatrixAt(i, aplasta(o, k.gy, A, A));
  }
  flush() { super.flush(); reloj.value = (performance.now() / 1000) % 1000; if (this.som) this.som.instanceMatrix.needsUpdate = true; }
}
const A = new THREE.Matrix4(), CERO = new THREE.Matrix4().makeScale(0, 0, 0);
const solo = (g) => { const q = new THREE.BufferGeometry(); q.setAttribute('position', (g.index ? g.toNonIndexed() : g).attributes.position); return q; };

export class Protagonista extends Hero {
  constructor(scene, p, code) {
    super(scene, p, code);
    this.fl.geometry = llama(); this.fl.material = fuego(1); this.bub.geometry = esfera(); this.bub.material = burbuja(1); this.sh.material.opacity = 0.62; this.head.material.color.setScalar(1.12);
    const c = color(p);
    Promise.all([malla('kart'), malla('kart2')]).then(([m, lo]) => {
      if (!m || !lo) return;
      const G = geos(), pint = mono(c), g = coloca(m); this.b.children[0].visible = false;
      const pon = (geo, mat, en = this.b) => { const q = new THREE.Mesh(geo, mat); q.receiveShadow = true; en.add(q); return q; };
      pon(g, chapa(m, c, {}, true)); pon(G.conduce, pint);
      this.w.forEach((w, i) => { const [x, y, z] = RUEDAS[i]; w.s.position.set(x, y, z); w.m.geometry = i < 2 ? G.wf : G.wr; w.m.material = pint; w.m.receiveShadow = true; });
      this.som = new THREE.Mesh(mergeGeometries([solo(coloca(lo)), solo(G.lejos)]), negro(0.42)); this.som.matrixAutoUpdate = false; this.som.frustumCulled = false; this.som.renderOrder = 1; scene.add(this.som);
    });
  }
  set(k, o, dt, v, st) {
    super.set(k, o, dt, v, st); reloj.value = (performance.now() / 1000) % 1000;
    if (!this.som) return;
    this.som.visible = !k.hide && k.hy > -0.2; this.g.updateMatrixWorld(); aplasta(o, k.gy, this.b.matrixWorld, this.som.matrix); this.som.matrixWorldNeedsUpdate = true;
  }
}
