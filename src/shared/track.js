// Circuitos: una curva cerrada que se convierte en muestras equidistantes.
// Toda la física vive en coordenadas de pista: s (avance), d (lateral, + derecha), h (ángulo respecto a la pista).
export const ROAD = 8, EDGE = 11.8;

// ft: elementos del circuito, colocados en el punto de la pista más cercano a [x, y, z]
//   gap: rampa a todo lo ancho y hueco que hay que saltar · ramp: rampa lateral para hacer trucos · cannon: vuelo de un punto a otro
//   roll: bola gigante que cruza la pista · pend: bola que cuelga y se balancea · tunnel: arcos de luz
export const CIRCUITS = [
  { id: 'uvas', name: 'Avenida de las Uvas', tag: 'Salto del puente, túnel de luces y uvas gigantes', theme: 'city', len: 880, off: 46,
    pts: [[90,0,-122],[20,0,-128],[-60,0,-122],[-120,0,-94],[-142,0,-40],[-120,2,8],[-70,6,24],[-20,9,16],[30,9,4],[80,6,-4],[126,2,14],[146,0,62],[116,0,108],[58,0,116],[18,0,86],[4,0,40],[-2,0,0],[-6,0,-38],[18,0,-72],[62,0,-74],[108,0,-62],[156,0,-78],[150,0,-122]],
    ft: [{ t: 'gap', at: [3,9,11], len: 17 }, { t: 'tunnel', at: [66,0,-74], len: 62 }, { t: 'roll', at: [-138,0,-62] }, { t: 'roll', at: [138,0,86], ph: 2 }, { t: 'ramp', at: [-66,0,-121], d: 4.6 }, { t: 'ramp', at: [62,0,116], d: -4.6 }] },
  { id: 'turron', name: 'Puerto del Turrón', tag: 'Subida al pico, salto del barranco y bolas de nieve', theme: 'snow', len: 860, off: 40,
    pts: [[-70,0,104],[0,0,110],[76,1,104],[130,4,70],[124,8,24],[84,11,-2],[70,13,-40],[106,15,-74],[94,16,-120],[40,16,-132],[-20,10,-128],[-78,7,-112],[-114,5,-72],[-84,3,-34],[-34,2,-28],[-20,2,10],[-58,1,34],[-108,1,24],[-146,0,54],[-120,0,96]],
    ft: [{ t: 'gap', at: [8,13,-131], len: 18 }, { t: 'roll', at: [-62,2,-30] }, { t: 'roll', at: [-88,1,28], ph: 3 }, { t: 'roll', at: [128,6,46], ph: 1 }, { t: 'ramp', at: [70,1,105], d: 4.6 }, { t: 'ramp', at: [-96,6,-96], d: -4.6 }] },
  { id: 'cava', name: 'Muelle del Cava', tag: 'Vuelo en botella y grúas que se balancean', theme: 'harbor', len: 940, off: 44,
    pts: [[-100,0,90],[-20,0,98],[60,0,92],[126,1,74],[150,3,20],[122,4,-30],[74,4,-46],[42,3,-84],[70,2,-122],[50,2,-150],[0,2,-150],[-60,2,-142],[-112,2,-120],[-138,1,-74],[-104,1,-38],[-56,1,-32],[-42,0,6],[-84,0,30],[-134,0,40],[-142,0,74]],
    ft: [{ t: 'cannon', at: [30,2,-152], to: [-84,2,-134] }, { t: 'pend', at: [144,2,-2] }, { t: 'pend', at: [-80,1,-33], ph: 2 }, { t: 'ramp', at: [58,0,92], d: -4.6 }, { t: 'ramp', at: [66,4,-50], d: 4.6 }] },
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
    if (it > 12 && mx < 1/19) break;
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
  const near = q => { let bi = 0, bd = 1e9; p.forEach((w, i) => { const d = (w[0] - q[0]*M)**2 + (w[2] - q[2])**2 + ((w[1] - q[1])*4)**2; if (d < bd) { bd = d; bi = i; } }); return bi; };
  T.ramps = []; T.gaps = []; T.obst = []; T.tunnel = null; T.cannon = null; const zones = [[n - 26, n + 16]];
  for (const f of c.ft) {
    const s = near(f.at);
    if (f.t === 'gap') { T.gaps.push({ a: s - f.len/2, b: s + f.len/2 }); T.ramps.push({ s: s - f.len/2, d: 0, w: ROAD + 4.6, len: 9, h: 2, big: true }); zones.push([s - 34, s + 46]); }
    else if (f.t === 'ramp') { T.ramps.push({ s, d: f.d*M, w: 2.7, len: 6, h: 1.5 }); zones.push([s - 14, s + 30]); }
    else if (f.t === 'cannon') { let e = near(f.to); if (e < s) e += n; T.cannon = { a: s, b: e, h: 17 }; T.gaps.push({ a: s + 24, b: e - 5 }); zones.push([s - 14, e + 24]); }
    else if (f.t === 'tunnel') { T.tunnel = { a: s - f.len/2, b: s + f.len/2 }; }
    else { T.obst.push({ t: f.t, s, r: f.t === 'roll' ? 2.5 : 2.3, ph: f.ph || 0, id: T.obst.length }); zones.push([s - 9, s + 9]); }
  }
  T.inGap = s => { const u = mod(s, n); return T.gaps.some(g => mod(u - g.a, n) < g.b - g.a); };
  const busy = i => zones.some(([a, b]) => mod(i - a, n) < b - a);
  // Regalos en tramos rectos, turbos a la salida de curvas, lejos de saltos y obstáculos
  const score = i => { let q = busy(i % n) ? 50 : 0; for (let j = -6; j < 14; j++) q += Math.abs(k[(i+j+n)%n]); return q; };
  const best = (a, b) => { let bi = a, bs = 1e9; for (let i = Math.round(a); i < b; i++) { const q = score(i % n); if (q < bs) { bs = q; bi = i; } } return bi % n; };
  T.boxes = [];
  [0.1, 0.32, 0.55, 0.78].forEach(f => { const s = best(n*f, n*(f+0.12)); [-6,-2,2,6].forEach(d => T.boxes.push({ s, d })); });
  T.pads = [[0.03, -4], [0.24, 4.5], [0.46, -4], [0.68, 4], [0.88, 0]].map(([f, d]) => ({ s: best(n*f, n*(f+0.07)), d: d*M }));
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
export const gridSlot = i => ({ s: -5 - Math.floor(i/4)*4.2 - (i%4)*0.7, d: [-5.4,-1.8,1.8,5.4][i%4] });
// Altura del suelo sobre la pista: las rampas son cuñas
export function rampAt(T, s, d) { for (const r of T.ramps) { const u = mod(s - r.s + r.len, T.L); if (u <= r.len && Math.abs(d - r.d) < r.w) return { r, y: r.h * u / r.len }; } return null; }
// Obstáculos: su sitio depende solo del reloj, así todos los móviles ven lo mismo
export function obstAt(o, ms, q = {}) {
  const t = ms / 1000 + o.ph;
  if (o.t === 'roll') { q.d = Math.sin(t * 0.95) * 7.6; q.y = 0; q.a = -q.d / o.r; } else { const a = Math.sin(t * 1.25) * 0.95; q.d = Math.sin(a) * 11; q.y = 11 * (1 - Math.cos(a)) + 0.2; q.a = a; }
  return q;
}
