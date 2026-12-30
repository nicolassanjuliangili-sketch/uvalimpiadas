// Dibujo de parapetos y objetos (src/shared/cobertura.js), con la luz del sitio y su sombra en el suelo
import * as T from 'three';
import { real } from './tropa.js';
const SX = 0.5198 / 0.7397, SZ = -0.4298 / 0.7397; // hacia dónde y cuánto se alarga la sombra por metro de alto
const P = Math.PI;
const BRILLA = { vending: 1 }, TONO = { cajon: 2.1, neumaticos: 1.35, bidon: 1.45, taquillas: 1.25, inodoro: 1.35, urinario: 1.45, lavabo: 1.35, secador: 1.5 };
export class Atrezo {
  constructor(b, O) {
    this.b = b;
    this.g = new T.Group();
    this.L = [];
    const G = {}, U = new T.Vector3(0, 1, 0), M = new T.Matrix4(), q = new T.Quaternion(), E = new T.Vector3(1, 1, 1);
    for (const o of O) (G[o.k] ||= []).push(o);
    this.p = Promise.all(Object.entries(G).map(async ([k, L]) => {
      const m = await real('obj/' + k);
      if (!m) return;
      m.scene.updateMatrixWorld(true);
      const PZ = [];
      m.scene.traverse((x) => x.isMesh && PZ.push(x));
      for (const x of PZ) {
        const o = x.material, mat = new T.MeshLambertMaterial({ map: o.map, color: o.map ? '#fff' : o.color, normalMap: o.normalMap, alphaTest: o.alphaTest || (o.transparent ? 0.4 : 0), side: o.alphaTest || o.transparent ? T.DoubleSide : T.FrontSide });
        if (BRILLA[k]) { mat.emissive = new T.Color(1, 1, 1); mat.emissiveMap = o.map; mat.emissiveIntensity = 0.35; }
        const im = new T.InstancedMesh(x.geometry, mat, L.length);
        im.frustumCulled = false;
        im.count = 0;
        L.forEach((_, i) => im.setColorAt(i, new T.Color('#fff')));
        this.g.add(im);
        this.L.push({ im, k, base: L.map((o) => ({ o, m: M.compose(new T.Vector3(o.x, o.y, o.z), q.setFromAxisAngle(U, o.r), E).clone().multiply(x.matrixWorld).toArray(), r: Math.hypot(o.b[3] - o.b[0], o.b[4] - o.b[1], o.b[5] - o.b[2]) / 2 })) });
      }
      this.v = -1;
    }));
    for (const o of b.W.objetos) if (o.tipo === 'porteria') this.g.add(this.red(o));
    this.g.add(this.sombras(O.filter((o) => o.y < 0.1 && o.z < -11.4 && o.z > -56 && o.x < 36.6)));
  }
  // Red de portería: cuelga del larguero, baja hacia atrás y se cierra por los lados, con su armazón
  red({ x, y, z, ry }) {
    const A = 1.5, H = 1.98, F = 0.42, B = 0.92, c = document.createElement('canvas'), g = c.getContext('2d'), G = new T.Group(), q = [], u = [];
    c.width = c.height = 128;
    g.strokeStyle = '#fff';
    g.lineWidth = 9;
    g.beginPath();
    for (const k of [0, 64, 128]) { g.moveTo(k, 0); g.lineTo(k, 128); g.moveTo(0, k); g.lineTo(128, k); }
    g.stroke();
    const t = new T.CanvasTexture(c);
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.anisotropy = 8;
    // Cada paño se parte en tiras para que la red cuelgue un poco
    const pano = (a, b, d, e, n, m, comba, lado) => {
      const p = (i, j) => { const U = i / n, V = j / m, v = [0, 1, 2].map((k) => (a[k] * (1 - U) + b[k] * U) * (1 - V) + (e[k] * (1 - U) + d[k] * U) * V), h = Math.sin(U * P) * Math.sin(V * P) * comba.k; return [v[0] + comba.d[0] * h, v[1] + comba.d[1] * h, v[2] + comba.d[2] * h]; }, L = Math.hypot(...a.map((v, k) => b[k] - v)) / 0.24, K = Math.hypot(...a.map((v, k) => e[k] - v)) / 0.24;
      for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) for (const [k, l] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { const v = p(i + k, j + l); q.push(...v); if (lado) u.push(v[2] / 0.24, v[1] / 0.24); else u.push(((i + k) / n) * L, ((j + l) / m) * K); }
    };
    pano([-A, H, 0], [A, H, 0], [A, H, F], [-A, H, F], 6, 2, { k: 0.05, d: [0, -1, 0] });
    pano([-A, H, F], [A, H, F], [A, 0.03, B], [-A, 0.03, B], 8, 6, { k: 0.1, d: [0, -0.3, 1] });
    for (const k of [-A, A]) { pano([k, H, 0], [k, H, F], [k, 0.03, F], [k, 0.03, 0], 1, 4, { k: 0, d: [0, 0, 0] }, true); pano([k, H, F], [k, H - 0.001, F + 0.001], [k, 0.03, B], [k, 0.03, F], 1, 4, { k: 0, d: [0, 0, 0] }, true); }
    const e = new T.BufferGeometry();
    e.setAttribute('position', new T.Float32BufferAttribute(q, 3));
    e.setAttribute('uv', new T.Float32BufferAttribute(u, 2));
    const malla = new T.Mesh(e, new T.MeshBasicMaterial({ map: t, color: '#d9dedb', transparent: true, depthWrite: false, side: T.DoubleSide }));
    malla.renderOrder = 6;
    const hierro = new T.MeshBasicMaterial({ color: '#8d9698' }), tubo = (a, b) => { const va = new T.Vector3(...a), vb = new T.Vector3(...b), m = new T.Mesh(new T.CylinderGeometry(0.018, 0.018, va.distanceTo(vb), 7), hierro); m.position.copy(va).add(vb).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), vb.sub(va).normalize()); G.add(m); };
    for (const k of [-A, A]) { tubo([k, H, 0], [k, H, F]); tubo([k, H, F], [k, 0.02, B]); tubo([k, 0.02, 0], [k, 0.02, B]); }
    tubo([-A, H, F], [A, H, F]);
    tubo([-A, 0.02, B], [A, 0.02, B]);
    G.add(malla);
    G.position.set(x, y, z);
    G.rotation.y = ry;
    return G;
  }
  // Todas las sombras del patio en una sola imagen
  sombras(O) {
    const c = document.createElement('canvas'), k = 28, x0 = 3.2, z0 = -56;
    c.width = 34 * k;
    c.height = 45 * k;
    const g = c.getContext('2d');
    const pinta = (o, s, a, h = o.b[4]) => {
      const [x, , z, X, , Z] = o.b, P = [[x, z], [X, z], [X, Z], [x, Z]].flatMap(([u, v]) => [[u, v], [u + SX * h, v + SZ * h]]);
      // envolvente convexa
      P.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
      const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), H = (L) => { const r = []; for (const p of L) { while (r.length > 1 && cr(r[r.length - 2], r[r.length - 1], p) <= 0) r.pop(); r.push(p); } r.pop(); return r; };
      const E = [...H(P), ...H(P.reverse())];
      g.globalAlpha = a;
      g.lineWidth = s * k;
      g.lineJoin = 'round';
      g.beginPath();
      for (const [u, v] of E) g.lineTo((u - x0) * k, (v - z0) * k);
      g.closePath();
      g.fill();
      if (s) g.stroke();
    };
    g.fillStyle = g.strokeStyle = '#04100c';
    for (const [s, a] of [[0.2, 0.14], [0.1, 0.22], [0, 0.6]]) for (const o of O) pinta(o, s, a);
    for (const [s, a] of [[0.3, 0.14], [0.14, 0.2], [0, 0.55]]) for (const o of O) pinta(o, s, a, 0); // contacto con el suelo
    const t = new T.CanvasTexture(c), m = new T.Mesh(new T.PlaneGeometry(34, 45).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    m.position.set(x0 + 17, 0.02, z0 + 22.5);
    m.renderOrder = 3;
    return m;
  }
  ver(cam, fr, en, v) {
    const p = cam.position;
    if (this.v !== v) {
      this.v = v;
      const c = new T.Color();
      for (const g of this.L) g.c = g.base.map(({ o }) => { en(o.x, o.y + 0.6, o.z, c).multiplyScalar(TONO[o.k] || 1); return [Math.min(2.4, c.r * 1.05 + 0.04), Math.min(2.4, c.g * 1.05 + 0.04), Math.min(2.4, c.b * 1.05 + 0.04)]; });
    }
    const s = (this.e ||= new T.Sphere());
    for (const g of this.L) {
      let n = 0;
      g.base.forEach((b, i) => {
        const o = b.o, d = Math.hypot(o.x - p.x, o.z - p.z), fuera = o.z < -11.4 && o.z > -56 && o.x < 36.5;
        if (d > (fuera ? 90 : 34) || (!fuera && Math.abs(o.y - p.y + 1.5) > 2.4 && d > 6)) return;
        s.center.set(o.x, o.y + 0.8, o.z);
        s.radius = b.r + 0.8;
        if (!fr.intersectsSphere(s)) return;
        g.im.instanceMatrix.array.set(b.m, n * 16);
        g.im.instanceColor.array.set(g.c[i], n * 3);
        n++;
      });
      g.im.count = n;
      g.im.visible = n > 0;
      if (n) g.im.instanceMatrix.needsUpdate = g.im.instanceColor.needsUpdate = true;
    }
  }
}
