// Avenida de las Uvas: ciudad de juguete a pleno sol. Decorado, bloques sorpresa y sombras calculadas una sola vez
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { at, mod, EDGE } from '../shared/track.js';
import { malla, mapa } from './activos.js';
import { SOL, agua, copa, matHojas, matMatas, mata, tintado, lacado } from './ciudad.js';

const col = (c) => new THREE.Color(c), W = EDGE + 1.1;
const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
// Pinta una pieza con un degradado de abajo arriba y más luz en las caras que miran al cielo
export const tono = (g, a, b = a, luz = 0.16) => {
  g = g.index ? g.toNonIndexed() : g; g.computeBoundingBox(); if (!g.attributes.normal) g.computeVertexNormals();
  const p = g.attributes.position, n = g.attributes.normal, y0 = g.boundingBox.min.y, h = g.boundingBox.max.y - y0 || 1, A = col(a), B = col(b), k = new THREE.Color(), o = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { k.copy(A).lerp(B, (p.getY(i) - y0) / h).multiplyScalar(1 + luz * n.getY(i)); k.toArray(o, i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(o, 3)); g.deleteAttribute('uv'); return g;
};
const caja = (w, h, d, x, y, z, a, b) => tono(new THREE.BoxGeometry(w, h, d).translate(x, y, z), a, b),
  bola = (r, x, y, z, a, b, n = 2, s = [1, 1, 1]) => tono(new THREE.SphereGeometry(r, Math.round(8 + n * 5), Math.round(5 + n * 4)).scale(...s).translate(x, y, z), a, b, 0.1),
  tubo = (r1, r2, h, x, y, z, a, b, n = 14) => tono(new THREE.CylinderGeometry(r1, r2, h, n).translate(x, y, z), a, b),
  giro = (P, a, b, n = 22) => tono(new THREE.LatheGeometry(P.map((p) => new THREE.Vector2(...p)), n), a, b, 0.1);

// Tramo de cinta entre dos puntos de la pista
function tira(T, a, b, d0, y0, d1, y1, paso, vuelta) {
  const v = [], u = [], o = {}, n = Math.max(1, Math.round((b - a) / 1.5));
  for (let i = 0; i <= n; i++) { const s = a + (b - a) * i / n; at(T, s, 0, o); v.push([o.x - o.tz * d0, o.y + y0, o.z + o.tx * d0], [o.x - o.tz * d1, o.y + y1, o.z + o.tx * d1]); const q = (s - a) / paso * (vuelta ? -1 : 1); u.push([q, 0], [q, 1]); }
  const P = [], U = []; for (let i = 0; i < n; i++) for (const k of [0, 2, 1, 1, 2, 3]) { P.push(...v[i * 2 + k]); U.push(...u[i * 2 + k]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); return g;
}

export const TEMA = { sky: ['#1f7fe0', '#6ec3ff', '#e9f8ff'], fog: '#bfe4f7', fogD: [240, 1500], ground: '#6fc64c', road: '#6b7080', side: '#86d456', curb: ['#f0372b', '#ffffff'], wall: '#ffffff', wall2: '#ffcf33', skirt: '#e8c691', sun: ['#fff0d2', 3.4], amb: ['#cfe4ff', '#d9cfa8', 1.75] };
// El río pasa por debajo del salto
const RIO = { x: 11, z: 46, a: 71, b: 9.5 };
export const enRio = (T) => { const X = RIO.x * (T.mirror ? -1 : 1); return (x, z, m = 0) => Math.abs(x - X) < RIO.a + m && Math.abs(z - RIO.z) < RIO.b + m; };

export function decorado(w, rnd, far, gy) {
  const T = w.T, sc = w.scene, M = T.mirror ? -1 : 1, vc = lacado({ roughness: 0.35 }), pon = (g, m = vc, s = true) => { const q = new THREE.Mesh(g, m); q.castShadow = s; q.receiveShadow = true; q.matrixAutoUpdate = false; q.updateMatrix(); sc.add(q); return q; };
  const inst = (g, L, m = vc, s = true) => { const q = w.inst(g, L, m); if (q) { q.castShadow = s; q.receiveShadow = true; } return q; };
  const libre = (x, z, a, b, m = 16.2) => { for (const i of [0, -1, 1]) for (const j of [0, -1, 1]) if (far(x + i * a, z + j * b) < m) return false; return true; };
  const rio = enRio(T), hacia = (x, z) => { let m = 1e9, q; for (let i = 0; i < T.L; i += 3) { const p = T.p[i], d = (p[0] - x) ** 2 + (p[2] - z) ** 2; if (d < m) { m = d; q = p; } } return Math.atan2(q[0] - x, q[2] - z); };
  const orilla = (e) => Array.from({ length: 96 }, (_, i) => { const t = i / 96 * 6.2832, k = 1 + 0.05 * Math.sin(t * 5) + 0.04 * Math.sin(t * 9 + 1), c = Math.cos(t), q = Math.sin(t); return [RIO.x * M + Math.sign(c) * Math.pow(Math.abs(c), 0.45) * (RIO.a + e) * k, RIO.z + Math.sign(q) * Math.pow(Math.abs(q), 0.7) * (RIO.b + e) * k]; });
  const forma = (e, y, a) => tono(new THREE.ShapeGeometry(new THREE.Shape(orilla(e).map(([x, z]) => new THREE.Vector2(x, -z)))).rotateX(-Math.PI / 2).translate(0, y, 0), a, a, 0);
  pon(mergeGeometries([forma(3.4, gy + 0.03, '#d9bd7c'), forma(2.7, gy + 0.05, '#f6e2ad')]), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), false);
  { const q = agua(w, orilla(0)); q.position.y = gy + 0.09; sc.add(q); }
  // Piedras redondeadas en la orilla
  inst(mergeGeometries([bola(1, 0, 0.35, 0, '#9a9488', '#d8d2c4', 0, [1.2, 0.8, 1]), bola(0.6, 1.2, 0.2, 0.3, '#8f897d', '#cfc8ba', 0, [1.1, 0.8, 1])]), orilla(1.6).filter(([x, z], i) => i % 3 !== 1 && far(x, z) > W + 1.5).map(([x, z]) => ({ x, z, y: gy, r: rnd() * 6, s: 0.6 + rnd() * 0.9 })));

  // Ciudad: primero la torre del reloj, después las casas grandes y al final las tiendas pequeñas en los huecos
  const C = [], cand = [], tintes = ['#ffd06a', '#ff9f86', '#9fd8ff', '#ffb3cf', '#cdeb8c', '#fff1cf', '#cfc4ff', '#ffffff', '#ffc08a', '#a8ecd6'], choca = (x, z, a, b, m) => C.some((q) => Math.abs(q.x - x) < (q.a + a) / 2 + m && Math.abs(q.z - z) < (q.b + b) / 2 + m);
  for (let x = -205; x <= 285; x += 3) for (let z = -205; z <= 190; z += 3) { const f = far(x * M, z); if (f > 21 && f < 95) cand.push([x * M, z, f + rnd() * 5]); }
  cand.sort((a, b) => a[2] - b[2]);
  { const o = at(T, 74, 0, {}); let m = 1e9, k; for (const [x, z] of cand) { if (rio(x, z, 14) || !libre(x, z, 8.5, 8.5)) continue; const d = Math.hypot(x - o.x, z - o.z); if (d < m) { m = d; k = [x, z]; } } if (k) { C.push({ x: k[0], z: k[1], a: 16, b: 16, torre: true }); w.torre = k; } }
  const A = [], B = [], parq = [];
  for (const [x, z, f] of cand) {
    if (A.length + parq.length > 104) break; const s = 1 + Math.floor(rnd() * 3) * 0.09, a = 12.7 * s; if (rio(x, z, 11) || choca(x, z, a, a, 1.2) || !libre(x, z, a / 2 + 0.4, a / 2 + 0.4)) continue;
    if (rnd() < 0.13) { C.push({ x, z, a, b: a, parque: true }); parq.push({ x, z, a }); continue; }
    C.push({ x, z, a, b: a }); A.push({ x, z, y: gy + 0.12, s, h: s * (0.86 + rnd() * 0.3 + (f > 45 ? 0.22 : 0)), r: Math.round((hacia(x, z) + Math.PI / 4) / (Math.PI / 2)) * Math.PI / 2, c: tintes[Math.floor(rnd() * tintes.length)] });
  }
  for (const [x, z] of cand) { if (B.length > 86) break; const s = 1.05 + rnd() * 0.16, a = 7.4 * s; if (rio(x, z, 8) || choca(x, z, a, a, 0.5) || !libre(x, z, a / 2, a / 2, 15.8)) continue; C.push({ x, z, a, b: a }); B.push({ x, z, y: gy + 0.12, s, h: s * (0.92 + rnd() * 0.2), r: Math.round(hacia(x, z) / (Math.PI / 2)) * Math.PI / 2, c: tintes[Math.floor(rnd() * tintes.length)] }); }
  const suelos = [...A.map((q) => ({ ...q, s: q.s * 14.6, h: 1, y: gy, c: null })), ...B.map((q) => ({ ...q, s: q.s * 8.6, h: 1, y: gy, c: null })), { x: w.torre[0], z: w.torre[1], y: gy, s: 19, h: 1 }];
  { const g = new THREE.BoxGeometry(1, 0.26, 1), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 7, u.getY(i) * 7); const m = inst(g, suelos, w.mAcera, false); m.receiveShadow = true; }
  Promise.all(['casaA', 'casaB', 'torre'].map(malla)).then(([a, b, t]) => {
    if (w.muerto) return; if (a) inst(a.geo, A, tintado(a, { w })); if (b) inst(b.geo, B, tintado(b, { w }));
    if (t) { const m = new THREE.Mesh(t.geo, new THREE.MeshStandardMaterial({ map: t.map, normalMap: t.nor, roughness: 0.7 })); m.position.set(w.torre[0], gy + 0.1, w.torre[1]); m.rotation.y = Math.round(hacia(...w.torre) / (Math.PI / 2)) * Math.PI / 2; m.castShadow = m.receiveShadow = true; sc.add(m); }
    w.r.shadowMap.needsUpdate = true;
  });

  // Las sombras de las copas necesitan la forma de las hojas
  mapa('hojas', { rep: false, aniso: 4 }).llega?.then(() => { if (!w.muerto) w.r.shadowMap.needsUpdate = true; });
  // Vegetación
  const hojas = matHojas(w), mm = matMatas(w), tronco = new THREE.MeshLambertMaterial({ vertexColors: true });
  const tr = (() => { const c = new THREE.CatmullRomCurve3([[0, -0.2, 0], [0.12, 1.3, 0.05], [-0.05, 2.6, 0], [0.1, 4, 0.1]].map((p) => new THREE.Vector3(...p))), g = new THREE.TubeGeometry(c, 4, 0.34, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 1 + 0.7 * Math.max(0, 1 - y / 0.9); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } return mergeGeometries([tono(g, '#7a4c2c', '#a8744a'), bola(1.5, 0, 4.6, 0, '#1f5e2a', '#2f7d38', 0, [1.15, 1, 1.15])]); })();
  const arbol = copa([[0, 5.2, 0, 2.1], [1.5, 4.4, 0.6, 1.45], [-1.45, 4.5, -0.5, 1.5], [0.1, 4.2, -1.5, 1.3], [-0.2, 4.3, 1.5, 1.3], [0.2, 6.7, 0.1, 1.35]], 13, 1.35, rnd), seto = copa([[0, 0.75, 0, 1], [0.95, 0.6, 0.15, 0.8], [-0.9, 0.55, 0, 0.8]], 11, 1.3, rnd);
  const racimo = (() => { const g = [tubo(2.6, 3, 1.2, 0, 0.6, 0, '#e8d6b0', '#fff6de', 24), tubo(0.3, 0.42, 2.6, 0, 12.6, 0, '#7a4a22', '#9a6230', 9), bola(1, 1.6, 12.6, 0, '#3c9a3a', '#7ed04a', 1, [1.9, 0.35, 1.2]), bola(0.9, -1.3, 12.9, 0.5, '#3c9a3a', '#7ed04a', 1, [1.6, 0.3, 1.1])]; for (const [n, y] of [[5, 10.4], [7, 8.4], [6, 6.5], [4, 4.8], [1, 3.1]]) for (let i = 0; i < n; i++) { const a = i / n * 6.283 + y, r = n > 1 ? 0.55 + n * 0.3 : 0; g.push(bola(1.5, Math.cos(a) * r, y, Math.sin(a) * r, '#86b81c', '#cdf04e', w.big ? 1 : 0.4)); } return mergeGeometries(g); })();
  const Ar = [], Se = [], Ra = [], Ma = [[], [], [], []], fuera = (x, z, m) => far(x, z) > m && !rio(x, z, 5) && !C.some((q) => !q.parque && Math.abs(q.x - x) < q.a / 2 + 1.4 && Math.abs(q.z - z) < q.b / 2 + 1.4);
  for (const q of parq) { if (Ra.length < 6) Ra.push({ x: q.x, y: gy, z: q.z, s: 0.85 + rnd() * 0.2 }); else Ar.push({ x: q.x, y: gy, z: q.z, s: 1.5, r: rnd() * 6 }); for (let i = 0; i < 4; i++) Ar.push({ x: q.x + (i % 2 ? 1 : -1) * q.a * 0.4, y: gy, z: q.z + (i > 1 ? 1 : -1) * q.a * 0.4, s: 0.8 + rnd() * 0.3, r: rnd() * 6 }); for (let i = 0; i < 9; i++) Se.push({ x: q.x + Math.cos(i * 0.7) * 4.2, y: gy, z: q.z + Math.sin(i * 0.7) * 4.2, s: 0.7 + rnd() * 0.25, r: rnd() * 6 }); }
  // Alcorques en la acera, uno cada nueve metros, y setos con flores entre medias
  const alc = [];
  for (let s = 4; s < T.L; s += 9) for (const e of [-1, 1]) { const o = at(T, s + (e > 0 ? 4 : 0), e * (W + 3.1), {}); if (o.y > 1.4 || far(o.x, o.z) < W + 2.6 || rio(o.x, o.z, 4) || Math.abs(mod(s + 60, T.L) - 60) < 52 || Math.abs(s - w.ms) < 26 || C.some((q) => !q.parque && Math.abs(q.x - o.x) < q.a / 2 + 0.7 && Math.abs(q.z - o.z) < q.b / 2 + 0.7)) continue; const L = Math.round(s / 9) % 3 ? Ar : Se; L.push({ x: o.x, y: gy + 0.15, z: o.z, s: (L === Se ? 1.1 : 0.82) + rnd() * 0.24, r: rnd() * 6 }); alc.push({ x: o.x, y: gy + 0.1, z: o.z, r: Math.atan2(o.tx, o.tz) }); }
  for (let i = 0; i < 500 && Ar.length < (w.big ? 260 : 190); i++) { const x = (-235 + rnd() * 510) * M, z = -220 + rnd() * 440; if (fuera(x, z, 21)) Ar.push({ x, y: gy, z, s: 0.95 + rnd() * 0.75, r: rnd() * 6 }); }
  inst(tr, Ar, tronco); inst(arbol, Ar, hojas); inst(seto, Se, hojas); inst(racimo, Ra, lacado({ roughness: 0.16 }));
  inst(mergeGeometries([caja(2, 0.24, 0.24, 0, 0, 0.9, '#c9562f', '#e8743f'), caja(2, 0.24, 0.24, 0, 0, -0.9, '#c9562f', '#e8743f'), caja(0.24, 0.24, 1.6, 0.9, 0, 0, '#c9562f', '#e8743f'), caja(0.24, 0.24, 1.6, -0.9, 0, 0, '#c9562f', '#e8743f'), caja(1.6, 0.16, 1.6, 0, 0, 0, '#5a3a22', '#6b4a2c')]), alc);
  // Hierba y flores: pegadas a la valla por dentro, y repartidas por el césped
  for (let s = 0; s < T.L; s += w.big ? 0.95 : 1.5) for (const e of [-1, 1]) { if (T.inGap(s) || T.inGap(mod(s + 2, T.L)) || T.inGap(mod(s - 2, T.L))) continue; const o = at(T, s + rnd(), e * (W - 0.35 - Math.pow(rnd(), 2) * 1.5), {}), f = Math.floor(s / 26) % 4; Ma[rnd() < 0.42 ? (f || 1) : 0].push({ x: o.x, y: o.y, z: o.z, s: 0.55 + rnd() * 0.42, r: rnd() * 6 }); }
  for (let i = 0; i < (w.big ? 5000 : 2600); i++) { const s = rnd() * T.L, o = at(T, s, (rnd() > 0.5 ? 1 : -1) * (W + 5.4 + rnd() * 26), {}); if (fuera(o.x, o.z, W + 5.2)) Ma[rnd() < 0.3 ? 1 + Math.floor((o.x + 300) / 17 + o.z / 23) % 3 & 3 : 0].push({ x: o.x, y: gy, z: o.z, s: 0.8 + rnd() * 0.7, r: rnd() * 6 }); }
  w.matas = Ma.map((L, i) => inst(mata(i), L, mm, false)).filter(Boolean);
  // Farolas de forja
  const Fa = []; for (let s = 12; s < T.L; s += 36) for (const e of [-1, 1]) { const o = at(T, s + (e > 0 ? 18 : 0), e * (W + 1.25), {}); if (o.y > 1.4 || far(o.x, o.z) < W + 1 || rio(o.x, o.z, 2) || Math.abs(mod(s + 60, T.L) - 60) < 56 || Math.abs(s - w.ms) < 30) continue; Fa.push({ x: o.x, y: gy + 0.1, z: o.z, r: Math.atan2(o.tz * e, -o.tx * e) }); }
  inst(mergeGeometries([giro([[0, 0], [0.42, 0], [0.42, 0.25], [0.24, 0.5], [0.26, 1.1], [0.12, 1.4], [0.1, 5.6], [0.18, 5.75], [0.09, 5.9], [0.07, 6.6], [0, 6.75]], '#1d3f52', '#2c6078', 12), ...[-1, 1].flatMap((e) => [tono(new THREE.TorusGeometry(0.55, 0.055, 5, 12, Math.PI).rotateX(Math.PI).translate(e * 0.62, 5.95, 0), '#24506a', '#2c6078'), giro([[0, 0.62], [0.12, 0.58], [0.34, 0.3], [0.36, 0.22]], '#24506a', '#3a7a96', 10).translate(e * 1.17, 6.32, 0)])]), Fa, lacado({ roughness: 0.35, metalness: 0.3 }));
  inst(mergeGeometries([-1, 1].map((e) => new THREE.SphereGeometry(0.31, 12, 9).translate(e * 1.17, 6.36, 0))), Fa, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.5, 1.05) }), false);

  // Paneles de flechas en el exterior de cada curva cerrada
  const fl = lienzo(512, 256, (x) => { const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#2b72f5'); g.addColorStop(1, '#123f9e'); x.fillStyle = g; x.fillRect(0, 0, 512, 256); x.fillStyle = '#ffffff'; x.fillRect(0, 0, 512, 15); x.fillRect(0, 241, 512, 15); for (const [o, c1] of [[7, 'rgba(0,10,60,.45)'], [0, '#ffd52e']]) { x.fillStyle = c1; for (const c of [40, 296]) { x.beginPath(); x.moveTo(c + o, 42 + o); x.lineTo(c + 68 + o, 42 + o); x.lineTo(c + 164 + o, 128 + o); x.lineTo(c + 68 + o, 214 + o); x.lineTo(c + o, 214 + o); x.lineTo(c + 96 + o, 128 + o); x.fill(); } } }); fl.wrapS = THREE.RepeatWrapping; w.flechas = fl; const pf = [], pl = [];
  for (let i = 0; i < T.L; i++) { if (Math.abs(T.k[i]) < 0.036 || Math.abs(T.k[(i - 1 + T.L) % T.L]) >= 0.036) continue; let j = i; while (Math.abs(T.k[mod(j, T.L)]) >= 0.036 && j < i + 120) j++; const e = -Math.sign(T.k[i + 1]); pf.push(tira(T, i - 1, j + 5, e * (W + 0.18), 1.35, e * (W + 0.5), 3.9, 5, false)); for (const [y, r] of [[1.35, 0.13], [3.9, 0.13]]) { const P = []; for (let q = i - 1; q <= j + 5; q += 1.5) { const o = at(T, q, e * (W + (y > 2 ? 0.5 : 0.18)), {}); P.push(new THREE.Vector3(o.x, o.y + y, o.z)); } pl.push(tono(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), P.length * 2, r, 7), '#ffffff', '#ffffff')); } }
  if (pf.length) { pon(mergeGeometries(pf), new THREE.MeshStandardMaterial({ map: fl, side: THREE.DoubleSide, roughness: 0.35, emissive: '#ffffff', emissiveMap: fl, emissiveIntensity: 0.3 })); pon(mergeGeometries(pl)); }
  // Botella de cava descorchada en el centro de la horquilla
  { const x = -104.5 * M, z = 26, g = [giro([[0, 0], [2.9, 0], [3, 0.6], [3, 8.5], [2.92, 9.4], [2.6, 10.6], [1.8, 12.2], [1.3, 13.2], [1.05, 14.4], [1, 17.4]], '#0b4a2a', '#1f8f4e', 40), giro([[1.03, 14.6], [1.2, 14.8], [1.22, 17.3], [1.45, 17.6], [1.4, 18.2], [1.1, 18.3]], '#e8a81c', '#ffdc5e', 32), tono(new THREE.CylinderGeometry(3.04, 3.04, 4, 40, 1, true).translate(0, 5, 0), '#fff4dc', '#ffffff'), tono(new THREE.CylinderGeometry(3.07, 3.07, 0.6, 40, 1, true).translate(0, 6.4, 0), '#f0372b'), tono(new THREE.CylinderGeometry(3.07, 3.07, 0.6, 40, 1, true).translate(0, 3.6, 0), '#f0372b'), tubo(3.7, 4, 1, 0, 0.4, 0, '#e8c691', '#fff0d0', 32)]; for (let i = 0; i < 9; i++) g.push(bola(0.9 + rnd() * 0.6, Math.cos(i * 2.4) * 1.2, 18.6 + rnd() * 1.6, Math.sin(i * 2.4) * 1.2, '#fff3cf', '#ffffff', 1)); pon(mergeGeometries(g.map((q) => q.translate(x, gy, z))), lacado({ roughness: 0.1 })); w.espuma = [x, gy + 20, z]; }
  // Racimo gigante en la segunda horquilla
  pon(racimo.clone().scale(1.15, 1.15, 1.15).translate(159.5 * M, gy, 24), lacado({ roughness: 0.14 }));
  // Globos aerostáticos
  const globo = (a, b) => { const g = new THREE.SphereGeometry(6, 48, 30), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), t = Math.atan2(p.getZ(i), p.getX(i)); let k = 1 + 0.022 * Math.abs(Math.cos(t * 6)) * Math.sqrt(Math.max(0, 1 - (y / 6) ** 2)); if (y < 0) { k *= 1 - 0.09 * -y; p.setY(i, y * 1.25); } p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals(); const q = g.toNonIndexed(), P = q.attributes.position, c = [], A1 = col(a), B1 = col(b); for (let i = 0; i < P.count; i += 3) { const t = Math.atan2(P.getZ(i) + P.getZ(i + 1) + P.getZ(i + 2), P.getX(i) + P.getX(i + 1) + P.getX(i + 2)), y = (P.getY(i) + P.getY(i + 1) + P.getY(i + 2)) / 3, k = Math.abs(y - 0.6) < 0.9 ? B1 : Math.floor((t + 3.1416) / 6.2832 * 12) % 2 ? A1 : B1; for (let j = 0; j < 3; j++) c.push(k.r, k.g, k.b); } q.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); q.deleteAttribute('uv'); return mergeGeometries([q, caja(2, 1.5, 2, 0, -11, 0, '#9a6230', '#c98a4a'), caja(2.2, 0.25, 2.2, 0, -10.2, 0, '#5a3a22'), ...[-0.9, 0.9].flatMap((x) => [-0.9, 0.9].map((z) => caja(0.08, 3.6, 0.08, x, -8.8, z, '#5a3a22')))]); };
  w.globos = [['#ff4a36', '#ffffff'], ['#ffcf33', '#ff7a2f'], ['#37b6ff', '#ffffff'], ['#8fe04a', '#2f9e58'], ['#ff6fb0', '#ffe27a'], ['#9a70f0', '#ffffff']].map(([a, b], i) => { const m = new THREE.Mesh(globo(a, b), lacado({ roughness: 0.4 })), t = i / 6 * 6.283 + 0.5, r = 120 + (i % 2) * 60; m.position.set((20 + Math.cos(t) * r) * M, 46 + (i * 5) % 17, Math.sin(t) * r); m.userData.y = m.position.y; m.scale.setScalar(1.6); sc.add(m); return m; });
}

// Bloques sorpresa: cubo de cristal que cambia de color, con marco blanco y un signo que se ve por todas las caras
export function bloques(w, n) {
  const t = lienzo(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.strokeStyle = '#fff'; x.lineWidth = 20; x.beginPath(); x.roundRect(10, 10, 236, 236, 44); x.stroke(); x.font = '900 190px "Figtree Variable", system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 26; x.lineJoin = 'round'; x.strokeStyle = 'rgba(0,0,0,.55)'; x.strokeText('?', 128, 138); x.fillStyle = '#fff'; x.fillText('?', 128, 138); });
  const g = new THREE.BoxGeometry(2.15, 2.15, 2.15, 4, 4, 4), p = g.attributes.position, v = new THREE.Vector3(), q = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); q.copy(v).clampScalar(-0.78, 0.78); v.sub(q); if (v.lengthSq() > 1e-6) v.setLength(0.295); v.add(q); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals();
  w.reloj = { value: 0 };
  const m = new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: { t: w.reloj, d: { value: t } },
    vertexShader: 'varying vec2 u; varying vec3 N, V, P; varying float f; void main(){ u=uv; vec4 q=instanceMatrix*vec4(position,1.); f=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17; N=normalize(mat3(modelViewMatrix)*mat3(instanceMatrix)*normal); vec4 e=modelViewMatrix*q; V=-normalize(e.xyz); P=position; gl_Position=projectionMatrix*e; }',
    fragmentShader: `uniform float t; uniform sampler2D d; varying vec2 u; varying vec3 N, V, P; varying float f;
      vec3 hue(float h){ return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.); }
      void main(){ vec3 n=gl_FrontFacing?N:-N; float r=clamp(1.-abs(dot(n,V)),0.,1.); vec3 c=mix(vec3(1.),hue(fract(t*.16+f+P.y*.13+P.x*.07)),.78); vec4 s=texture2D(d,u);
        float br=pow(max(0.,dot(reflect(-V,n),normalize(vec3(-.35,.8,.45)))),26.); vec3 o=c*(.8+1.1*r*r)+br*2.4; float a=.42+.42*r; if(!gl_FrontFacing){ o*=.7; a=.34; s.a*=.35; } o=mix(o,s.rgb*(gl_FrontFacing?1.35:1.),s.a); a=mix(a,1.,s.a); gl_FragColor=vec4(o,clamp(a+br,0.,1.)); }` });
  const k = new THREE.InstancedMesh(g, m, n); k.renderOrder = 4; return k;
}
// Las sombras de lo que no se mueve se calculan una vez y se quedan
export function sombras(w) {
  const r = w.r, s = w.sun, k = w.big ? 4096 : navigator.deviceMemory <= 4 ? 2048 : 3072; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = true; s.castShadow = true; const cx = 48 * (w.T.mirror ? -1 : 1); s.position.set(cx + 112, 176, 56); s.target.position.set(cx, 0, -18); w.scene.add(s.target); s.target.updateMatrixWorld(); s.shadow.mapSize.set(k, k); Object.assign(s.shadow.camera, { left: -200, right: 200, top: 160, bottom: -160, near: 20, far: 420 }); s.shadow.bias = -0.0009; s.shadow.normalBias = 0.35; s.shadow.radius = 2.2;
}
