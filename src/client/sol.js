// Avenida de las Uvas: ciudad de juguete a pleno sol. Decorado, bloques sorpresa y sombras calculadas una sola vez
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { at, mod, EDGE } from '../shared/track.js';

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

export const TEMA = { sky: ['#1f7fe0', '#6ec3ff', '#e9f8ff'], fog: '#cdeaff', fogD: [190, 620], ground: '#6fc64c', road: '#6b7080', side: '#86d456', curb: ['#f0372b', '#ffffff'], wall: '#ffffff', wall2: '#ffcf33', skirt: '#e8c691', sun: ['#fff3d6', 3.1], amb: ['#cfeaff', '#a6cf7a', 2.0] };

export const cesped = () => { const t = lienzo(512, 512, (x) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#74cd4f' : '#66bf45'; x.fillRect(i * 128, j * 128, 128, 128); } for (let i = 0; i < 2600; i++) { x.strokeStyle = Math.random() > 0.5 ? 'rgba(190,240,120,.28)' : 'rgba(30,110,40,.18)'; x.lineWidth = 2; const a = Math.random() * 512, b = Math.random() * 512; x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.random() * 4 - 2, b - 5 - Math.random() * 6); x.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(58, 58); return t; };
// Asfalto claro con parches, juntas y líneas limpias
export const calzada = () => { const t = lienzo(1024, 1024, (x) => { x.fillStyle = '#747a8b'; x.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${Math.random() > 0.5 ? '255,255,255' : '20,24,50'},${Math.random() * 0.09})`; const z = 1 + Math.random() * 4; x.fillRect(Math.random() * 1024, Math.random() * 1024, z, z); }
  for (const [c, w] of [[290, 95], [734, 95]]) { const g = x.createLinearGradient(c - w, 0, c + w, 0); g.addColorStop(0, 'rgba(30,32,60,0)'); g.addColorStop(0.5, 'rgba(30,32,60,.2)'); g.addColorStop(1, 'rgba(30,32,60,0)'); x.fillStyle = g; x.fillRect(c - w, 0, w * 2, 1024); }
  x.fillStyle = '#ffffff'; x.fillRect(22, 0, 24, 1024); x.fillRect(978, 0, 24, 1024); x.fillStyle = '#ffd84a'; for (const y of [60, 572]) { x.beginPath(); x.roundRect(497, y, 30, 300, 12); x.fill(); } }); t.wrapT = THREE.RepeatWrapping; return t; };

// Cuatro fachadas del Eixample en una imagen; el color de cada casa lo ponen los vértices
const fachadas = () => lienzo(2048, 1024, (x) => {
  for (let v = 0; v < 4; v++) {
    const X = v * 512; x.fillStyle = '#fffdf6'; x.fillRect(X, 0, 512, 1024);
    x.fillStyle = 'rgba(120,80,60,.10)'; for (let j = 0; j < 7; j++) x.fillRect(X, 868 - j * 146, 512, 7);
    if (v === 1) { x.fillStyle = 'rgba(160,90,60,.13)'; for (let j = 0; j < 44; j++) for (let i = 0; i < 9; i++) x.fillRect(X + i * 60 + (j % 2) * 30 + 2, j * 20 + 2, 54, 15); }
    for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) {
      const cx = X + 64 + i * 128, y = 868 - f * 146, w = 58, h = 96, b = y - 14; x.fillStyle = 'rgba(110,60,50,.22)'; x.fillRect(cx - w / 2 - 8, b - h - 10, w + 22, h + 16);
      x.fillStyle = '#ffffff'; if (v === 2) { x.beginPath(); x.roundRect(cx - w / 2 - 9, b - h - 10, w + 18, h + 12, [36, 36, 0, 0]); x.fill(); } else x.fillRect(cx - w / 2 - 9, b - h - 10, w + 18, h + 12);
      const g = x.createLinearGradient(0, b - h, 0, b); g.addColorStop(0, '#5fb2e6'); g.addColorStop(0.55, '#b9e6ff'); g.addColorStop(1, '#4b8fc4'); x.fillStyle = g; if (v === 2) { x.beginPath(); x.roundRect(cx - w / 2, b - h, w, h, [28, 28, 0, 0]); x.fill(); } else x.fillRect(cx - w / 2, b - h, w, h);
      x.fillStyle = '#ffffff'; x.fillRect(cx - 3, b - h, 6, h); x.fillRect(cx - w / 2, b - h * 0.62, w, 5);
      if (v !== 2) { x.fillStyle = v === 0 ? '#2f9a6a' : v === 1 ? '#b5563a' : '#3f7fd0'; for (const e of [-1, 1]) { x.fillRect(cx + e * (w / 2 + 14) - 13, b - h, 26, h); x.fillStyle = 'rgba(0,0,0,.14)'; for (let q = 0; q < 8; q++) x.fillRect(cx + e * (w / 2 + 14) - 10, b - h + 7 + q * 12, 20, 4); x.fillStyle = v === 0 ? '#2f9a6a' : v === 1 ? '#b5563a' : '#3f7fd0'; } }
      if ((f + i + v) % 2 === 0 || v === 2) { x.fillStyle = '#3d4257'; x.fillRect(cx - 52, b - 32, 104, 5); x.fillRect(cx - 52, b + 2, 104, 9); for (let q = 0; q < 12; q++) x.fillRect(cx - 51 + q * 9.1, b - 30, 3, 34); if ((f * 3 + i + v) % 4 === 0) for (let q = 0; q < 7; q++) { x.fillStyle = ['#ff4f6d', '#ffcf33', '#ff8ad0'][q % 3]; x.beginPath(); x.arc(cx - 42 + q * 14, b - 34 - (q % 2) * 5, 8, 0, 7); x.fill(); } }
    }
    // Planta baja: escaparate y toldo
    x.fillStyle = '#6b4a3f'; x.fillRect(X, 882, 512, 142); for (let i = 0; i < 2; i++) { const a = X + 16 + i * 250; const g = x.createLinearGradient(0, 910, 0, 1024); g.addColorStop(0, '#ffe9a8'); g.addColorStop(1, '#ffb75a'); x.fillStyle = g; x.fillRect(a, 916, 230, 108); x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.moveTo(a + 30, 1024); x.lineTo(a + 90, 916); x.lineTo(a + 125, 916); x.lineTo(a + 65, 1024); x.fill(); x.fillStyle = '#4a2f2a'; x.fillRect(a + 112, 916, 8, 108);
      const c = [['#ff4a36', '#ffffff'], ['#22a06b', '#ffffff'], ['#2f7fe0', '#ffffff'], ['#ffb400', '#ffffff']][(v + i) % 4]; for (let q = 0; q < 10; q++) { x.fillStyle = c[q % 2]; x.beginPath(); x.roundRect(a - 8 + q * 24.6, 884, 25, 46, [0, 0, 12, 12]); x.fill(); } }
  }
});
// Manzana con las cuatro esquinas cortadas
function manzana(w, d, h, v) {
  const c = 3.4, a = w / 2, b = d / 2, P = [[-a + c, -b], [a - c, -b], [a, -b + c], [a, b - c], [a - c, b], [-a + c, b], [-a, b - c], [-a, -b + c]], q = [], u = [];
  for (let i = 0; i < 8; i++) { const p = P[i], r = P[(i + 1) % 8], L = Math.hypot(r[0] - p[0], r[1] - p[1]), n = Math.max(1, Math.round(L / 3.2)) / 4, k = (v + i) % 4, U0 = k / 4 + 0.001, U1 = U0 + Math.min(1, n) / 4 - 0.002, V = Math.min(1, h / 24); const A = [p[0], 0, p[1]], B = [r[0], 0, r[1]], C = [r[0], h, r[1]], D = [p[0], h, p[1]]; q.push(...A, ...C, ...B, ...A, ...D, ...C); u.push(U0, 0, U1, V, U1, 0, U0, 0, U0, V, U1, V); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return { g, P };
}
const losa = (P, y, h, e, a, b) => { const s = new THREE.Shape(P.map(([x, z]) => { const l = Math.hypot(x, z), k = (l + e) / l; return new THREE.Vector2(x * k, -z * k); })); return tono(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, y, 0), a, b); };
const pinta = (g, c) => { const n = g.attributes.position.count, o = new Float32Array(n * 3), k = col(c), p = g.attributes.position; let m = 0; for (let i = 0; i < n; i++) m = Math.max(m, p.getY(i)); for (let i = 0; i < n; i++) { const s = 0.95 + 0.3 * p.getY(i) / m; o.set([k.r * s, k.g * s, k.b * s], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(o, 3)); return g; };

export function decorado(w, rnd, far, gy) {
  const T = w.T, sc = w.scene, M = T.mirror ? -1 : 1, vc = new THREE.MeshLambertMaterial({ vertexColors: true }), pon = (g, m = vc, s = true) => { const q = new THREE.Mesh(g, m); q.castShadow = s; q.receiveShadow = true; q.matrixAutoUpdate = false; q.updateMatrix(); sc.add(q); return q; };
  const inst = (g, L, m = vc) => { const q = w.inst(g, L, m); if (q) { q.castShadow = true; q.receiveShadow = true; } return q; };
  const libre = (x, z, a, b, m = 15.6) => { for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) if (far(x + i * a, z + j * b) < m) return false; return true; };
  // Río bajo el salto, con orilla de arena
  const R = { x: 11 * M, z: 46, a: 71, b: 9.5 }, enRio = (x, z, m = 0) => Math.abs(x - R.x) < R.a + m && Math.abs(z - R.z) < R.b + m;
  const forma = (e) => { const s = new THREE.Shape(), a = R.a + e, b = R.b + e; s.absellipse(0, 0, a, b, 0, 6.2832); const p = []; for (let i = 0; i < 72; i++) { const t = i / 72 * 6.2832, k = 1 + 0.05 * Math.sin(t * 5) + 0.04 * Math.sin(t * 9 + 1), c = Math.cos(t), q = Math.sin(t); p.push(new THREE.Vector2(Math.sign(c) * Math.pow(Math.abs(c), 0.45) * a * k, Math.sign(q) * Math.pow(Math.abs(q), 0.7) * b * k)); } return new THREE.ShapeGeometry(new THREE.Shape(p)).rotateX(-Math.PI / 2).translate(R.x, 0, R.z); };
  pon(tono(forma(2.6).translate(0, 0.02, 0), '#f6dfa6', '#f6dfa6', 0), vc, false);
  w.water = lienzo(256, 256, (x) => { x.fillStyle = '#2fb4ee'; x.fillRect(0, 0, 256, 256); x.lineCap = 'round'; for (let i = 0; i < 40; i++) { const a = rnd() * 256, b = rnd() * 256, l = 14 + rnd() * 34; x.strokeStyle = `rgba(${rnd() > 0.35 ? '255,255,255' : '10,110,190'},${0.25 + rnd() * 0.4})`; x.lineWidth = 3 + rnd() * 3; for (const q of [-256, 0, 256]) { x.beginPath(); x.moveTo(a + q, b); x.quadraticCurveTo(a + q + l / 2, b - 8, a + q + l, b); x.stroke(); } } }); w.water.wrapS = w.water.wrapT = THREE.RepeatWrapping; w.water.repeat.set(0.07, 0.07);
  pon(forma(0).translate(0, 0.06, 0), new THREE.MeshLambertMaterial({ map: w.water, emissive: '#1a78b0', emissiveIntensity: 0.35 }), false);
  // Manzanas de casas alineadas con las calles
  const C = [], tintes = ['#ffd76a', '#ff9f7e', '#8fd4ff', '#ffaccb', '#cdf07e', '#fff0c8', '#c5bcff', '#ffffff'], muros = [], tejado = [], losas = [], cand = [];
  for (let x = -205; x <= 285; x += 4) for (let z = -205; z <= 190; z += 4) cand.push([x * M, z, far(x * M, z) + rnd() * 6]);
  cand.sort((a, b) => a[2] - b[2]);
  for (const [x, z] of cand) {
    if (C.length > 78) break; const a = 14 + Math.floor(rnd() * 3) * 3.2, b = 14 + Math.floor(rnd() * 3) * 3.2; if (enRio(x, z, 15) || !libre(x, z, a / 2 + 1, b / 2 + 1) || C.some((q) => Math.abs(q.x - x) < (q.a + a) / 2 + 3 && Math.abs(q.z - z) < (q.b + b) / 2 + 3)) continue;
    if (rnd() < 0.2) { C.push({ x, z, a, b, parque: true }); continue; } C.push({ x, z, a, b });
    const h = 9 + Math.floor(rnd() * 4) * 3.42 + (far(x, z) > 40 ? 5 : 0), t = tintes[Math.floor(rnd() * tintes.length)], { g, P } = manzana(a, b, h, Math.floor(rnd() * 4)), al = (q) => q.translate(x, gy, z);
    muros.push(al(pinta(g, t))); losas.push(al(losa(P, 0, 0.28, 2.1, '#efe0c4', '#fff3dc'))); tejado.push(al(losa(P, h, 0.9, 0.7, '#fff6e6', '#ffffff')), al(losa(P, h + 0.9, 0.3, -0.8, '#d9774a', '#e88a58')));
    if (rnd() < 0.6) tejado.push(al(caja(3.4, 2.4, 3.4, (rnd() - 0.5) * 5, h + 2.4, (rnd() - 0.5) * 5, '#fff0da', '#ffffff'))); if (rnd() < 0.45) for (let i = 0; i < 3; i++) tejado.push(al(giro([[0.5, 0], [0.42, 1.6], [0.75, 2], [0.8, 2.7], [0, 3.6]], '#ffffff', ['#ff6a4a', '#35c2a0', '#ffcf33'][i], 9).translate(-4 + i * 1.8, h + 1.2, 3)));
  }
  // Casitas para que no queden huecos junto a la pista
  let nc = 0; for (const [x, z] of cand) { if (nc > 58) break; const a = 9.6, b = 9.6; if (enRio(x, z, 11) || !libre(x, z, a / 2 + 0.6, b / 2 + 0.6, 15) || far(x, z) > 46 || C.some((q) => Math.abs(q.x - x) < (q.a + a) / 2 + 2 && Math.abs(q.z - z) < (q.b + b) / 2 + 2)) continue; C.push({ x, z, a, b }); nc++; const h = 5.6 + Math.floor(rnd() * 2) * 3.42, { g } = manzana(a, b, h, Math.floor(rnd() * 4)), al = (q) => q.translate(x, gy, z), t = ['#e2623f', '#d94f5c', '#3f8fd8', '#2fa37a'][Math.floor(rnd() * 4)]; muros.push(al(pinta(g, tintes[Math.floor(rnd() * tintes.length)]))); const te = new THREE.ConeGeometry(a * 0.78, 4.2, 4).rotateY(Math.PI / 4).translate(0, h + 2, 0); tejado.push(al(tono(te, t, t, 0.4)), al(caja(1.1, 2.6, 1.1, 2, h + 2.6, 1.2, '#fff0da', '#ffffff'))); }
  const fm = new THREE.MeshLambertMaterial({ map: fachadas(), vertexColors: true }); if (muros.length) { pon(mergeGeometries(muros), fm); pon(mergeGeometries([...tejado, ...losas])); }
  // Parques: árbol grande, setos y un racimo de uvas en su pedestal
  const racimo = (() => { const g = [tubo(2.6, 3, 1.2, 0, 0.6, 0, '#e8d6b0', '#fff6de', 18), tubo(0.3, 0.42, 2.6, 0, 12.6, 0, '#7a4a22', '#9a6230', 7), bola(1, 1.6, 12.6, 0, '#3c9a3a', '#7ed04a', 1, [1.9, 0.35, 1.2])]; for (const [n, y] of [[5, 10.4], [7, 8.4], [6, 6.5], [4, 4.8], [1, 3.1]]) for (let i = 0; i < n; i++) { const a = i / n * 6.283 + y, r = n > 1 ? 0.55 + n * 0.3 : 0; g.push(bola(1.5, Math.cos(a) * r, y, Math.sin(a) * r, '#7fae1f', '#d8f06a', 0.5)); } return mergeGeometries(g); })();
  const copa = mergeGeometries([tubo(0.34, 0.5, 3, 0, 1.5, 0, '#8a5a34', '#a87242', 8), bola(2.2, 0, 4.3, 0, '#2f9444', '#7fdc52', 0.3), bola(1.6, 1.4, 3.9, 0.5, '#2f9444', '#74d24c', 0.3), bola(1.5, -1.2, 4, -0.7, '#2f9444', '#74d24c', 0.3), bola(1.3, 0.2, 5.9, 0.2, '#4db548', '#a5ec66', 0.3)]), seto = mergeGeometries([bola(1.2, 0, 0.7, 0, '#2c8a3c', '#74d24c', 0.3), bola(0.95, 1.2, 0.55, 0.2, '#2c8a3c', '#74d24c', 0.3), bola(0.9, -1.1, 0.5, 0, '#2c8a3c', '#74d24c', 0.3), ...[0, 1, 2, 3, 4].map((i) => bola(0.16, Math.cos(i * 1.3) * 1.1, 1.2 + (i % 2) * 0.35, Math.sin(i * 1.3) * 0.7, ['#ff4f6d', '#ffcf33', '#ffffff'][i % 3], '#ffffff', 0))]);
  const Ar = [], Se = [], Ra = [];
  for (const q of C) if (q.parque) { if (Ra.length < 7) Ra.push({ x: q.x, y: gy, z: q.z, s: 0.95 + rnd() * 0.25 }); for (let i = 0; i < 5; i++) Ar.push({ x: q.x + (rnd() - 0.5) * q.a, y: gy, z: q.z + (rnd() - 0.5) * q.b, s: 0.9 + rnd() * 0.5, r: rnd() * 6 }); }
  // Alcorques en la acera, uno cada nueve metros, y setos con flores entre medias
  for (let s = 4; s < T.L; s += 9) for (const e of [-1, 1]) { const o = at(T, s + (e > 0 ? 4 : 0), e * (W + 3.1), {}); if (o.y > 1.4 || w.hard(Math.round(s)) || far(o.x, o.z) < W + 2.4 || enRio(o.x, o.z, 4) || Math.abs(mod(s + 60, T.L) - 60) < 52 || Math.abs(s - w.ms) < 26 || C.some((q) => !q.parque && Math.abs(q.x - o.x) < q.a / 2 + 1 && Math.abs(q.z - o.z) < q.b / 2 + 1)) continue; (Math.round(s / 9) % 3 ? Ar : Se).push({ x: o.x, y: gy, z: o.z, s: 0.85 + rnd() * 0.3, r: rnd() * 6 }); }
  for (let i = 0; i < 240 && Ar.length < 170; i++) { const x = (-230 + rnd() * 500) * M, z = -215 + rnd() * 430; if (far(x, z) > 19 && !enRio(x, z, 5) && !C.some((q) => Math.abs(q.x - x) < q.a / 2 + 2.5 && Math.abs(q.z - z) < q.b / 2 + 2.5)) Ar.push({ x, y: gy, z, s: 1 + rnd() * 0.9, r: rnd() * 6 }); }
  inst(copa, Ar); inst(seto, Se); inst(racimo, Ra);
  // Paneles de flechas en el exterior de cada curva cerrada
  const fl = lienzo(256, 128, (x) => { const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#1d5fe0'); g.addColorStop(1, '#123f9e'); x.fillStyle = g; x.fillRect(0, 0, 256, 128); x.fillStyle = '#ffffff'; x.fillRect(0, 0, 256, 7); x.fillRect(0, 121, 256, 7); x.fillStyle = '#ffd52e'; for (const c of [20, 148]) { x.beginPath(); x.moveTo(c, 20); x.lineTo(c + 34, 20); x.lineTo(c + 82, 64); x.lineTo(c + 34, 108); x.lineTo(c, 108); x.lineTo(c + 48, 64); x.fill(); } }); fl.wrapS = THREE.RepeatWrapping; w.flechas = fl; const pf = [];
  for (let i = 0; i < T.L; i++) { if (Math.abs(T.k[i]) < 0.036 || Math.abs(T.k[(i - 1 + T.L) % T.L]) >= 0.036) continue; let j = i; while (Math.abs(T.k[mod(j, T.L)]) >= 0.036 && j < i + 120) j++; const e = -Math.sign(T.k[i + 1]); pf.push(tira(T, i - 1, j + 5, e * (W + 0.18), 1.02, e * (W + 0.5), 3.5, 5, false)); }
  if (pf.length) pon(mergeGeometries(pf), new THREE.MeshLambertMaterial({ map: fl, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: fl, emissiveIntensity: 0.28 }));
  // Botella de cava descorchada en el centro de la horquilla
  { const x = -104.5 * M, z = 26, g = [giro([[0, 0], [2.9, 0], [3, 0.6], [3, 8.5], [2.6, 10.6], [1.3, 13.2], [1, 14.4], [1, 17.4]], '#0f5a34', '#2fae62'), giro([[1.03, 14.6], [1.2, 14.8], [1.22, 17.3], [1.45, 17.6], [1.4, 18.2], [1.1, 18.3]], '#e8a81c', '#ffdc5e'), tono(new THREE.CylinderGeometry(3.04, 3.04, 4, 26, 1, true).translate(0, 5, 0), '#fff4dc', '#ffffff'), tono(new THREE.CylinderGeometry(3.07, 3.07, 0.6, 26, 1, true).translate(0, 6.4, 0), '#f0372b'), tono(new THREE.CylinderGeometry(3.07, 3.07, 0.6, 26, 1, true).translate(0, 3.6, 0), '#f0372b'), tubo(3.7, 4, 1, 0, 0.4, 0, '#e8c691', '#fff0d0', 22)]; for (let i = 0; i < 9; i++) g.push(bola(0.9 + rnd() * 0.6, Math.cos(i * 2.4) * 1.2, 18.6 + rnd() * 1.6, Math.sin(i * 2.4) * 1.2, '#fff3cf', '#ffffff', 1)); pon(mergeGeometries(g.map((q) => q.translate(x, gy, z)))); w.espuma = [x, gy + 20, z]; }
  // Nubes de algodón con la panza azulada
  const nube = mergeGeometries([[0, 0, 5, 0], [5.4, -0.6, 4, 0.6], [-5.4, -0.9, 3.7, 0], [9.4, -1.8, 2.8, 0], [-9, -1.8, 2.6, 0.4], [2.4, 2.4, 3.6, -0.5]].map(([a, b, c, d]) => bola(c, a, b, d, '#b9dcf7', '#ffffff', 2)));
  w.inst(nube, Array.from({ length: 20 }, (_, i) => { const a = i / 20 * 6.283 + rnd() * 0.25, r = 270 + rnd() * 120, s = 2.4 + rnd() * 3; return { x: Math.cos(a) * r, z: Math.sin(a) * r, y: 95 + rnd() * 110, r: -a, s, h: s * 0.75 }; }), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
  // Racimo gigante en la segunda horquilla
  pon(racimo.clone().scale(1.15, 1.15, 1.15).translate(159.5 * M, gy, 24));
  // Colinas a rayas y globos aerostáticos
  const colina = (() => { const g = new THREE.SphereGeometry(1, 30, 14, 0, 6.2832, 0, 1.5708).toNonIndexed(), p = g.attributes.position, c = []; for (let i = 0; i < p.count; i += 3) { const y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, k = col(Math.floor(y * 7) % 2 ? '#7ed957' : '#62c348'); for (let j = 0; j < 3; j++) c.push(k.r, k.g, k.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g; })();
  w.inst(colina, Array.from({ length: 26 }, (_, i) => { const a = i / 26 * 6.283 + rnd() * 0.2, r = 365 + rnd() * 70, s = 46 + rnd() * 46; return { x: 48 * M + Math.cos(a) * r, z: Math.sin(a) * r - 15, y: -4, s, h: 40 + rnd() * 60 }; }), vc);
  const globo = (a, b) => { const g = new THREE.SphereGeometry(6, 24, 18), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < 0) { const k = 1 - 0.09 * -y; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); p.setY(i, y * 1.25); } } g.computeVertexNormals(); const q = g.toNonIndexed(), P = q.attributes.position, c = [], A = col(a), B = col(b); for (let i = 0; i < P.count; i += 3) { const t = Math.atan2(P.getZ(i) + P.getZ(i + 1) + P.getZ(i + 2), P.getX(i) + P.getX(i + 1) + P.getX(i + 2)), k = Math.floor((t + 3.1416) / 6.2832 * 12) % 2 ? A : B; for (let j = 0; j < 3; j++) c.push(k.r, k.g, k.b); } q.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); q.deleteAttribute('uv'); return mergeGeometries([q, caja(2, 1.5, 2, 0, -11, 0, '#9a6230', '#c98a4a'), ...[-0.9, 0.9].flatMap((x) => [-0.9, 0.9].map((z) => caja(0.08, 3.6, 0.08, x, -8.8, z, '#5a3a22')))]); };
  w.globos = [['#ff4a36', '#ffffff'], ['#ffcf33', '#ff7a2f'], ['#37b6ff', '#ffffff'], ['#8fe04a', '#2f9e58'], ['#ff6fb0', '#ffe27a']].map(([a, b], i) => { const m = new THREE.Mesh(globo(a, b), new THREE.MeshLambertMaterial({ vertexColors: true, emissive: '#404040', fog: false })), t = i / 5 * 6.283 + 0.5, r = 150 + (i % 2) * 40; m.position.set((20 + Math.cos(t) * r) * M, 52 + i * 7, Math.sin(t) * r); m.userData.y = m.position.y; m.scale.setScalar(1.7); sc.add(m); return m; });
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
      void main(){ vec3 n=gl_FrontFacing?N:-N; float r=1.-abs(dot(n,V)); vec3 c=mix(vec3(1.),hue(fract(t*.16+f+P.y*.13+P.x*.07)),.78); vec4 s=texture2D(d,u);
        float br=pow(max(0.,dot(reflect(-V,n),normalize(vec3(-.35,.8,.45)))),26.); vec3 o=c*(.72+.5*r)+br*1.2; float a=.42+.42*r; if(!gl_FrontFacing){ o*=.7; a=.34; s.a*=.35; } o=mix(o,s.rgb*(gl_FrontFacing?1.35:1.),s.a); a=mix(a,1.,s.a); gl_FragColor=vec4(o,clamp(a+br,0.,1.)); }` });
  const k = new THREE.InstancedMesh(g, m, n); k.renderOrder = 4; return k;
}
// Las sombras de lo que no se mueve se calculan una vez y se quedan
export function sombras(w) {
  const r = w.r, s = w.sun, k = w.big ? 4096 : 2048; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = true; s.castShadow = true; const cx = 48 * (w.T.mirror ? -1 : 1); s.position.set(cx - 110, 190, 62); s.target.position.set(cx, 0, -18); w.scene.add(s.target); s.target.updateMatrixWorld(); s.shadow.mapSize.set(k, k); Object.assign(s.shadow.camera, { left: -200, right: 200, top: 160, bottom: -160, near: 20, far: 420 }); s.shadow.bias = -0.0009; s.shadow.normalBias = 0.35; s.shadow.radius = 2.2;
}
