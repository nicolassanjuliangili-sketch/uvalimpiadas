// Les Corts alrededor del colegio: contornos y alturas reales, foto aérea en el suelo y los tejados, fachadas y arbolado
import * as T from 'three';
import { CALLES } from './calles.js';
import { foto } from './fotos.js';

const SOL = new T.Vector3(-0.5198, 0.7397, 0.4298);
const NIVEL = -0.2;
// Fachadas: metros de ancho y alto que abarca cada foto
const TIPOS = { ladrillo: [14, 12.4], crema: [17, 15.6], illa: [20.5, 20.5], escuela: [15, 8.6] };
const LADO = CALLES.caja[1] - CALLES.caja[0];
const aereo = (x, y) => [(x - CALLES.caja[0]) / LADO, (y - CALLES.caja[2]) / LADO];

const luz = (nx, ny, nz, o = new T.Color()) => {
  const s = Math.max(0, nx * SOL.x + ny * SOL.y + nz * SOL.z), c = 0.5 + 0.5 * ny;
  return o.setRGB(2.5 * s + 0.44 + 0.2 * c, 2.2 * s + 0.52 + 0.26 * c, 1.75 * s + 0.66 + 0.4 * c);
};
class Lote {
  constructor() { this.p = []; this.u = []; this.c = []; this.i = []; }
  cara(P, U, cols) {
    const n = this.p.length / 3;
    P.forEach((q, j) => { this.p.push(...q); this.u.push(...U[j]); this.c.push(cols[j].r, cols[j].g, cols[j].b); });
    this.i.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  malla(m) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(this.u, 2));
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.i);
    const q = new T.Mesh(g, m);
    q.matrixAutoUpdate = false;
    return q;
  }
}
const tipo = (h, P, cx, cy) => {
  if (h > 50) return 'illa';
  if (h === 12) return 'escuela';
  if (cx > 76 && cy > -11 && cy < 16) return 'illa';
  return ['ladrillo', 'crema', 'ladrillo', 'crema', 'crema'][Math.abs(Math.round(cx * 7 + cy * 3)) % 5];
};
function edificios(g) {
  const F = {}, tejado = new Lote(), remate = new Lote(), c = new T.Color();
  for (const [h0, P] of CALLES.edificios) {
    let a = 0;
    P.forEach(([x, y], i) => { const [X, Y] = P[(i + 1) % P.length]; a += x * Y - X * y; });
    const Q = a < 0 ? [...P].reverse() : P, cx = P.reduce((s, p) => s + p[0], 0) / P.length, cy = P.reduce((s, p) => s + p[1], 0) / P.length,
      k = tipo(h0, P, cx, cy), [w, alto] = TIPOS[k], pisos = { ladrillo: 4, crema: 5, illa: 6, escuela: 2 }[k], piso = alto / pisos,
      h = Math.max(2, Math.round(h0 * (h0 > 50 ? 0.86 : 1) / piso)) * piso, L = (F[k] ||= new Lote()), tono = 0.86 + ((Math.abs(cx * 13 + cy * 7) | 0) % 9) * 0.03, des = (Math.abs(cx + cy) | 0) % 4 / 4;
    Q.forEach(([x, y], i) => {
      const [X, Y] = Q[(i + 1) % Q.length], l = Math.hypot(X - x, Y - y);
      if (l < 0.3) return;
      // contorno antihorario visto desde arriba con y hacia el norte: la normal sale a la derecha
      const nx = (Y - y) / l, ny = -(X - x) / l, n = Math.max(1, Math.round(l / w * 2) / 2);
      luz(nx, 0, -ny, c).multiplyScalar(tono);
      const abajo = c.clone().multiplyScalar(0.62), H = NIVEL + h, m = NIVEL + Math.min(h, 11);
      L.cara([[x, NIVEL, -y], [X, NIVEL, -Y], [X, m, -Y], [x, m, -y]], [[des, 0], [des + n, 0], [des + n, (m - NIVEL) / alto], [des, (m - NIVEL) / alto]], [abajo, abajo, c, c].map((q) => q.clone()));
      if (H > m) L.cara([[x, m, -y], [X, m, -Y], [X, H, -Y], [x, H, -y]], [[des, (m - NIVEL) / alto], [des + n, (m - NIVEL) / alto], [des + n, h / alto], [des, h / alto]], [c, c, c, c].map((q) => q.clone()));
      // cornisa y peto
      const e = 0.35, t = c.clone().multiplyScalar(k === 'ladrillo' ? 0.5 : 0.78), ex = nx * e, ez = -ny * e;
      remate.cara([[x + ex, H - 0.3, -y + ez], [X + ex, H - 0.3, -Y + ez], [X + ex, H + 0.9, -Y + ez], [x + ex, H + 0.9, -y + ez]], [[0, 0], [l / 3, 0], [l / 3, 0.4], [0, 0.4]], [t, t, t, t]);
      const s = luz(0, 1, 0).multiplyScalar(0.7);
      remate.cara([[x + ex, H + 0.9, -y + ez], [X + ex, H + 0.9, -Y + ez], [X - ex, H + 0.9, -Y - ez], [x - ex, H + 0.9, -y - ez]], [[0, 0], [l / 3, 0], [l / 3, 0.2], [0, 0.2]], [s, s, s, s]);
    });
    const V = Q.map(([x, y]) => new T.Vector2(x, y)), n = tejado.p.length / 3, s = luz(0, 1, 0).multiplyScalar(0.62);
    for (const v of V) { tejado.p.push(v.x, NIVEL + h, -v.y); tejado.u.push(...aereo(v.x, v.y)); tejado.c.push(s.r, s.g, s.b); }
    for (const t of T.ShapeUtils.triangulateShape(V, [])) tejado.i.push(...t.map((j) => j + n));
    // casetones de ascensor
    if (h > 18 && h < 45) for (let j = 0; j < 2; j++) {
      const X = cx + (j - 0.5) * 13, Y = cy + ((j * 7) % 5) - 2, a = 2.4, b = NIVEL + h, B = b + 2.9;
      for (const [nx, nz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const q = luz(nx, 0, nz).multiplyScalar(0.7), p = [[X + nx * a - nz * a, b, -Y + nz * a + nx * a], [X + nx * a + nz * a, b, -Y + nz * a - nx * a]];
        remate.cara([p[0], p[1], [p[1][0], B, p[1][2]], [p[0][0], B, p[0][2]]], [[0, 0], [1.6, 0], [1.6, 1], [0, 1]], [q, q, q, q]);
      }
    }
  }
  const mat = (map) => new T.MeshBasicMaterial({ map, vertexColors: true });
  for (const k in F) g.add(F[k].malla(mat(foto('fac_' + k))));
  g.add(tejado.malla(new T.MeshBasicMaterial({ map: foto('barrio', { rep: false }), vertexColors: true, side: T.DoubleSide })), remate.malla(new T.MeshBasicMaterial({ map: foto('hormigon_d'), vertexColors: true, side: T.DoubleSide })));
}
// La calle es la foto aérea; de cerca se le suma el grano del asfalto
function suelo(g) {
  const [x0, x1, y0, y1] = CALLES.caja, S = new T.Shape([[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map((p) => new T.Vector2(...p)));
  S.holes.push(new T.Path([[-14.1, 62.9], [-3.2, 62.9], [-3.2, 56], [-0.15, 56], [-0.15, -0.1], [48.15, -0.1], [48.15, 78], [-14.1, 78]].map((p) => new T.Vector2(...p))));
  const geo = new T.ShapeGeometry(S), p = geo.attributes.position, u = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); u.setXY(i, ...aereo(x, y)); p.setXYZ(i, x, NIVEL, -y); }
  const m = new T.MeshBasicMaterial({ map: foto('barrio', { rep: false }), color: new T.Color(1.4, 1.3, 1.16), side: T.DoubleSide });
  m.onBeforeCompile = (s) => {
    s.uniforms.uA = { value: foto('asfalto_d') };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS = position.xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vS; uniform sampler2D uA;')
      .replace('#include <map_fragment>', '#include <map_fragment>\n float g1 = texture2D(uA, vS * .31).g / .34; diffuseColor.rgb *= mix(1., g1, .7);');
  };
  g.add(new T.Mesh(geo, m));
  // más allá de la foto, un llano que se pierde en la calima
  const lejos = new T.Mesh(new T.CircleGeometry(420, 40).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#8d9291' }));
  lejos.position.set(30, NIVEL - 1.9, -10);
  g.add(lejos);
}
// Tres planos cruzados por árbol, con la foto recortada; dos lotes para no ordenar transparencias
function arboles(g) {
  const L = new Lote();
  CALLES.arboles.forEach(([x, y], i) => {
    const r = (n) => (Math.abs(Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1), h = 9 + r(1) * 4.5, w = h * 0.86, a0 = r(2) * 3.1, z = -y;
    for (let j = 0; j < 3; j++) {
      const a = a0 + j * 1.047, dx = Math.cos(a) * w / 2, dz = Math.sin(a) * w / 2, f = j & 1 ? 1 : 0, t = 0.85 + r(3 + j) * 0.35,
        b = new T.Color(0.75 * t, 0.8 * t, 0.8 * t), c = new T.Color(1.75 * t, 1.62 * t, 1.25 * t);
      L.cara([[x - dx, NIVEL - 0.1, z - dz], [x + dx, NIVEL - 0.1, z + dz], [x + dx, NIVEL + h, z + dz], [x - dx, NIVEL + h, z - dz]], [[f, 0], [1 - f, 0], [1 - f, 1], [f, 1]], [b, b, c, c]);
    }
  });
  g.add(L.malla(new T.MeshBasicMaterial({ map: foto('arbol', { rep: false }), vertexColors: true, alphaTest: 0.42, side: T.DoubleSide })));
}
// Horizonte: la silueta de Collserola al norte y el perfil de la ciudad
function lejania(g) {
  const L = new Lote(), n = 72, R = 330;
  for (let i = 0; i < n; i++) {
    const h = (a) => { const N = Math.max(0, -Math.sin(a)); return 12 + N * (44 + 12 * Math.sin(a * 7) + 7 * Math.sin(a * 17 + 1)) + 4 * Math.sin(a * 23) + 3 * Math.sin(a * 51); }, a = (i / n) * 6.2832, b = ((i + 1) / n) * 6.2832,
      c = new T.Color(0.42, 0.55, 0.66), d = new T.Color(0.72, 0.8, 0.86), p = (t, y) => [24 + Math.cos(t) * R, y, -30 + Math.sin(t) * R];
    L.cara([p(a, -3), p(b, -3), p(b, h(b)), p(a, h(a))], [[0, 0], [0, 0], [0, 0], [0, 0]], [d, d, c, c]);
  }
  g.add(L.malla(new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, fog: false })));
}
export function barrio() {
  const g = new T.Group();
  suelo(g); edificios(g); arboles(g); lejania(g);
  return g;
}
