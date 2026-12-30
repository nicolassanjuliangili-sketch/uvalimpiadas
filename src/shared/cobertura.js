// Parapetos del patio y objetos de los pasillos: posición, giro y caja con la que se choca.
// Lo usan el dibujo, los choques y los bots, así que todo el mundo tiene lo mismo en el mismo sitio.
const P = Math.PI, PISO = 3.4;
// [ancho en x, alto, fondo en z] del modelo sin girar; con giro de 90° se intercambian
export const TAM = {
  bus: [6.5, 2.75, 2.3], neumaticos: [2.1, 1.15, 1.1], sacos: [2.75, 1.12, 0.6], bobina: [0.95, 1.5, 1.4], pales: [0.8, 1.85, 2.8], barrera: [1.56, 1.1, 0.44], cajon: [1.22, 0.46, 0.52],
  bidon: [0.62, 0.93, 0.62], caja: [1.2, 0.62, 1], generador: [0.82, 0.58, 0.56], taquillas: [1.33, 1.88, 0.5], vending: [1.16, 1.85, 0.8], radiador: [0.88, 0.75, 0.22], fuente: [0.5, 1, 0.52], extintor: [0.24, 0.66, 0.24], maceta: [0.5, 1.3, 0.5],
};
// Patio: x a lo largo de Déu i Mata y z hacia el norte en negativo. El autobús, en el centro
const PATIO = [
  ['bus', 18.4, -31.4, P / 2 + 0.0],
  ['sacos', 11.2, -23.6, 0], ['sacos', 25.6, -39.6, P], ['sacos', 9.4, -38.2, P / 2], ['sacos', 27.6, -24.8, -P / 2],
  ['neumaticos', 14.2, -18.6, 0], ['neumaticos', 22.8, -44.6, 0], ['neumaticos', 7.2, -30.4, P / 2], ['neumaticos', 29.8, -32.6, P / 2],
  ['bobina', 23.6, -34.8, 0.0], ['bobina', 13.4, -28.2, P / 2], ['pales', 20.2, -21.6, P / 2], ['pales', 16.4, -41.8, -P / 2],
  ['barrera', 8.2, -17.6, 0], ['barrera', 28.4, -45.4, 0], ['barrera', 29.4, -18.4, P / 2], ['barrera', 7.4, -44.8, P / 2], ['barrera', 30.4, -39.4, 0],
  ['bidon', 24.6, -28.6, 0.4], ['bidon', 25.25, -28.35, 2], ['bidon', 24.9, -27.95, 1.1], ['bidon', 12.1, -35.4, 0], ['bidon', 11.5, -35.1, 2.2], ['bidon', 5.6, -24.6, 1],
  ['cajon', 28.2, -36.2, 0.0], ['cajon', 28.2, -36.2, 0.0, 0.46], ['cajon', 9.2, -27.0, P / 2], ['cajon', 9.2, -27.0, P / 2, 0.46], ['cajon', 20.6, -47.2, 0],
  ['caja', 33.9, -17.2, -P / 2], ['caja', 5.4, -49.6, P / 2], ['generador', 33.9, -46.2, P / 2],
];
const girado = (k, r) => { const [w, h, d] = TAM[k]; return Math.abs(Math.sin(r)) > 0.7 ? [d, h, w] : [w, h, d]; };
const choca = (c, b, m = 0) => c[3] > b[0] - m && c[0] < b[3] + m && c[5] > b[2] - m && c[2] < b[5] + m && c[4] > b[1] + 0.08 && c[1] < b[4];

// Añade las cajas a W.cajas y devuelve los objetos que hay que dibujar
export function cubrir(W) {
  if (W.atrezo) return W.atrezo;
  const O = [], base = W.cajas.slice(), nuevas = [];
  const pon = (k, x, y, z, r, choque = true, m = 0.12) => {
    const [w, h, d] = girado(k, r), b = [x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2];
    if (base.some((c) => choca(c, b, m)) || nuevas.some((c) => choca(c, b, 0))) return false;
    if (choque) nuevas.push([...b, false]);
    O.push({ k, x, y, z, r, b });
    return true;
  };
  for (const [k, x, z, r, y = 0] of PATIO) pon(k, x, y, z, r);
  // Pasillos: se busca pared limpia, sin puertas ni ventanas, y se van colocando cosas pegadas a ella
  const lleno = (x, y, z) => base.some((c) => x > c[0] && x < c[3] && y > c[1] && y < c[4] && z > c[2] && z < c[5]);
  const turno = [['taquillas', 'taquillas'], ['radiador'], ['taquillas'], ['fuente'], ['taquillas', 'taquillas', 'taquillas'], ['maceta'], ['radiador'], ['vending'], ['taquillas', 'taquillas'], ['extintor']];
  let q = 0;
  W.pisos.forEach((p, f) => {
    const Y = f * PISO;
    for (const s of p.salas) {
      if (s.t !== 'paso' || s.fuera || s.esc || Math.min(s.w, s.d) < 2.9 || Math.max(s.w, s.d) < 7) continue;
      const largo = s.d > s.w;
      for (const lado of [-1, 1]) {
        const muro = largo ? (lado > 0 ? s.x1 : s.x) : lado > 0 ? -s.y : -s.y1, a0 = largo ? -s.y1 : s.x, a1 = largo ? -s.y : s.x1,
          // la cara de la pared, tanteando desde dentro
          cara = (t) => { for (const h of [0.35, 1.2, 1.75]) { let e = -1; for (let i = 0; i <= 8; i++) { const m = muro - lado * (0.32 - i * 0.05); if (largo ? lleno(m, Y + h, t) : lleno(t, Y + h, m)) { e = i; break; } } if (e < 1) return null; cara.e = e; if (cara.p !== undefined && h !== 0.35 && Math.abs(cara.p - e) > 1) return null; cara.p = e; } return muro - lado * (0.32 - cara.e * 0.05); };
        let t = a0 + 1.3 + ((q * 7) % 5) * 0.4;
        while (t < a1 - 1.6) {
          const L = turno[q % turno.length], ancho = L.reduce((n, k) => n + TAM[k][0] + 0.02, 0);
          let ok = true, m = null;
          for (let u = -0.35; u <= ancho + 0.35; u += 0.175) { cara.p = undefined; const c = t + u < a1 - 0.3 ? cara(t + u) : null; if (c == null || (m != null && Math.abs(c - m) > 0.07)) { ok = false; break; } m = c; }
          const alto = TAM[L[0]][1] > 0.9;
          if (ok && alto && (W.carteles || []).some((c) => c.f === f && Math.abs((largo ? c.x : c.z) - muro) < 0.5 && Math.abs((largo ? c.z : c.x) - (t + ancho / 2)) < (c.w + ancho) / 2 + 0.05)) ok = false;
          // Nada alto tapando las ventanas que dan a la calle o al patio
          if (ok && TAM[L[0]][1] > 1.05) {
            const u = muro + lado * 0.7, v = t + ancho / 2, [X, Yp] = largo ? [u, -v] : [v, -u], o = p.salas.find((q) => X > q.x && X < q.x1 && Yp > q.y && Yp < q.y1);
            if (!o || o.fuera) ok = false;
          }
          if (!ok) { t += 0.35; continue; }
          let u = t;
          for (const k of L) {
            const [w, , d] = TAM[k], c = u + w / 2, fondo = m - lado * (d / 2 + 0.02), r = largo ? (lado > 0 ? -P / 2 : P / 2) : lado > 0 ? P : 0;
            if (largo) pon(k, fondo, Y, c, r, k !== 'radiador' && k !== 'extintor', -0.04); else pon(k, c, Y, fondo, r, k !== 'radiador' && k !== 'extintor', -0.04);
            u += w + 0.02;
          }
          q++;
          t += ancho + 2.6 + ((q * 5) % 4) * 0.8;
        }
      }
    }
  });
  W.cajas.push(...nuevas);
  return (W.atrezo = O);
}
