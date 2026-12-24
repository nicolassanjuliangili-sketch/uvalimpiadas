// Circuitos: una curva cerrada que se convierte en muestras equidistantes.
// Toda la física vive en coordenadas de pista: s (avance), d (lateral, + derecha), h (ángulo respecto a la pista).
export const ROAD = 7, EDGE = 10.6;

export const CIRCUITS = [
  { id: 'uvas', name: 'Avenida de las Uvas', tag: 'De noche, con puente', theme: 'city', len: 720, off: 40,
    pts: [[70,0,-104],[10,0,-106],[-55,0,-96],[-104,0,-58],[-112,0,-14],[-80,1,14],[-38,5,18],[4,9,12],[44,9,-1],[88,5,-4],[122,1,22],[118,0,60],[76,0,80],[34,0,66],[16,0,34],[2,0,0],[-6,0,-28],[18,0,-48],[60,0,-46],[104,0,-48],[122,0,-74],[104,0,-100]] },
  { id: 'turron', name: 'Puerto del Turrón', tag: 'Nieve, subidas y horquillas', theme: 'snow', len: 640, off: 26,
    pts: [[-60,0,80],[0,0,86],[62,1,80],[104,4,52],[92,8,14],[48,10,8],[22,10,-20],[52,8,-48],[96,5,-62],[92,2,-98],[36,0,-104],[-22,0,-92],[-40,1,-52],[-24,3,-12],[-34,4,26],[-72,4,20],[-88,3,-22],[-122,1,-30],[-134,0,14],[-112,0,60]] },
  { id: 'cava', name: 'Muelle del Cava', tag: 'Rápido, al atardecer', theme: 'harbor', len: 670, off: 36,
    pts: [[-90,0,70],[-20,0,78],[50,0,72],[112,2,56],[136,5,10],[116,6,-34],[70,4,-40],[30,1,-20],[-6,0,-28],[-22,0,-62],[4,0,-92],[-40,0,-110],[-94,2,-92],[-112,3,-50],[-84,2,-14],[-96,0,18],[-128,0,44]] },
];

const cr = (a, b, c, d, t) => 0.5 * (2*b + (c-a)*t + (2*a-5*b+4*c-d)*t*t + (3*b-a-3*c+d)*t*t*t);

function resample(p, n) {
  const m = p.length, cum = [0];
  for (let i = 0; i < m; i++) { const a = p[i], b = p[(i+1)%m]; cum.push(cum[i] + Math.hypot(b[0]-a[0], b[2]-a[2])); }
  const L = cum[m], out = []; let j = 0;
  for (let i = 0; i < n; i++) {
    const t = L*i/n; while (cum[j+1] < t) j++;
    const a = p[j], b = p[(j+1)%m], u = (t-cum[j]) / (cum[j+1]-cum[j] || 1);
    out.push([a[0]+(b[0]-a[0])*u, a[1]+(b[1]-a[1])*u, a[2]+(b[2]-a[2])*u]);
  }
  return { out, L };
}
const curv = (p, i, n, ds) => {
  const a = p[(i-1+n)%n], b = p[i], c = p[(i+1)%n];
  const x1 = (b[0]-a[0])/ds, z1 = (b[2]-a[2])/ds, x2 = (c[0]-b[0])/ds, z2 = (c[2]-b[2])/ds;
  return (x1*z2 - z1*x2) / ds; // + = gira a la derecha
};

const cache = new Map();
export function buildTrack(id, mirror = false) {
  const key = id + mirror; if (cache.has(key)) return cache.get(key);
  const c = CIRCUITS.find(x => x.id === id) || CIRCUITS[0];
  let p = []; const src = c.pts, m = src.length;
  for (let i = 0; i < m; i++) for (let k = 0; k < 24; k++) {
    const q = [0,1,2].map(a => cr(src[(i-1+m)%m][a], src[i][a], src[(i+1)%m][a], src[(i+2)%m][a], k/24));
    if (mirror) q[0] = -q[0]; q[1] = Math.max(0, q[1]); p.push(q);
  }
  const n = c.len; let r = resample(p, n), sc = n / r.L;
  p = r.out.map(q => [q[0]*sc, q[1], q[2]*sc]);
  // Suaviza hasta que ninguna curva sea imposible
  for (let it = 0; it < 400; it++) {
    let mx = 0; for (let i = 0; i < n; i++) mx = Math.max(mx, Math.abs(curv(p, i, n, 1)));
    if (it > 12 && mx < 1/17) break;
    p = p.map((q, i) => { const a = p[(i-1+n)%n], b = p[(i+1)%n]; return q.map((v, k) => v*0.4 + (a[k]+b[k])*0.3); });
    if (it % 10 === 9) { r = resample(p, n); sc = n / r.L; p = r.out.map(q => [q[0]*sc, q[1], q[2]*sc]); }
  }
  r = resample(p, n); sc = n / r.L; p = r.out.map(q => [q[0]*sc, q[1] + 0.35, q[2]*sc]);
  p = p.map((_, i) => p[(i + c.off) % n]);
  let k = p.map((_, i) => curv(p, i, n, 1));
  for (let it = 0; it < 6; it++) k = k.map((v, i) => (k[(i-1+n)%n] + 2*v + k[(i+1)%n]) / 4);
  const tan = p.map((_, i) => { const a = p[(i-1+n)%n], b = p[(i+1)%n]; const x = b[0]-a[0], z = b[2]-a[2], l = Math.hypot(x, z); return [x/l, (b[1]-a[1])/l, z/l]; });
  const T = { id: c.id, name: c.name, tag: c.tag, theme: c.theme, mirror, L: n, p, tan, k };
  const M = mirror ? -1 : 1;
  // Regalos en tramos rectos, turbos a la salida de curvas
  const score = i => { let q = 0; for (let j = -6; j < 14; j++) q += Math.abs(k[(i+j+n)%n]); return q; };
  const best = (a, b) => { let bi = a, bs = 1e9; for (let i = Math.round(a); i < b; i++) { const q = score(i % n); if (q < bs) { bs = q; bi = i; } } return bi % n; };
  T.boxes = [];
  [0.13, 0.34, 0.55, 0.77].forEach(f => { const s = best(n*f, n*(f+0.08)); [-5.1,-1.7,1.7,5.1].forEach(d => T.boxes.push({ s, d })); });
  T.pads = [[0.04, -4], [0.27, 4], [0.47, -3.5], [0.69, 3.5], [0.9, 0]].map(([f, d]) => ({ s: best(n*f, n*(f+0.05)), d: d*M }));
  cache.set(key, T); return T;
}

export const mod = (a, n) => ((a % n) + n) % n;
// Posición en el mundo de un punto de pista
export function at(T, s, d, o = {}) {
  const u = mod(s, T.L), i = Math.floor(u), f = u - i, j = (i+1) % T.L, a = T.p[i % T.L], b = T.p[j], ta = T.tan[i % T.L], tb = T.tan[j];
  let tx = ta[0]+(tb[0]-ta[0])*f, tz = ta[2]+(tb[2]-ta[2])*f; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
  o.tx = tx; o.tz = tz; o.ty = ta[1]+(tb[1]-ta[1])*f;
  o.x = a[0]+(b[0]-a[0])*f - tz*d; o.y = a[1]+(b[1]-a[1])*f; o.z = a[2]+(b[2]-a[2])*f + tx*d;
  return o;
}
export const kap = (T, s) => T.k[Math.floor(mod(s, T.L)) % T.L];
export const gridSlot = i => ({ s: -5 - Math.floor(i/4)*4.2 - (i%4)*0.7, d: [-4.8,-1.6,1.6,4.8][i%4] });
