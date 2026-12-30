// Dibujo de parapetos y objetos (src/shared/cobertura.js), con la luz del sitio y su sombra en el suelo
import * as T from 'three';
import { real } from './tropa.js';
const SX = 0.5198 / 0.7397, SZ = -0.4298 / 0.7397; // hacia dónde y cuánto se alarga la sombra por metro de alto
const BRILLA = { vending: 1 }, TONO = { cajon: 2.1, neumaticos: 1.35, bidon: 1.45, taquillas: 1.25 };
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
      const P = [];
      m.scene.traverse((x) => x.isMesh && P.push(x));
      for (const x of P) {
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
    real('obj/dron').then((m) => {
      if (!m) return;
      this.dron = new T.Group();
      m.scene.traverse((x) => { if (x.isMesh) x.material = new T.MeshLambertMaterial({ map: x.material.map, normalMap: x.material.normalMap }); });
      this.dron.add(m.scene);
      this.dron.scale.setScalar(1.3);
      this.g.add(this.dron);
    });
    this.g.add(this.sombras(O.filter((o) => o.y < 0.1 && o.z < -11.4 && o.z > -56 && o.x < 36.6)));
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
    if (this.dron) {
      const t = performance.now() / 1000, d = this.dron;
      d.position.set(18.5 + Math.sin(t * 0.16) * 10.5, 5.6 + Math.sin(t * 0.7) * 0.35, -33 + Math.sin(t * 0.23) * 15);
      d.rotation.set(Math.cos(t * 0.23) * 0.09 + Math.sin(t * 3) * 0.01, Math.atan2(p.x - d.position.x, p.z - d.position.z) + Math.PI, -Math.cos(t * 0.16) * 0.1);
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
