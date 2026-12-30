// Cuentas del resumen de la noche. H: una entrada por prueba, { g: juego, c: circuito, x: puntos dobles, t: hora, r: [[id, puntos, texto, ms, vuelta]], a: [[id, título, motivo]] }
const media = a => a.reduce((x, y) => x + y, 0) / a.length, desv = a => { const m = media(a); return Math.sqrt(media(a.map(v => (v - m) ** 2))); };
export function cuentas({ H, t0, players }) {
  const P = players.filter(p => !p.bot && p.played), por = new Map(P.map(p => [p.id, { p, pts: p.pts, sitios: [], ev: [], j: {}, aw: [], w: 0, pod: 0, gan: 0 }]));
  // Quien llegó tarde empezó con puntos prestados: se reparten en su primera prueba para que la línea salga de donde toca
  const base = new Map(P.map(p => [p.id, p.pts - H.reduce((a, h) => a + (h.r.find(r => r[0] === p.id)?.[1] || 0), 0)])), ac = new Map(P.map(p => [p.id, 0]));
  H.forEach((h, n) => {
    const L = h.r.filter(r => por.has(r[0])), tot = h.r.length;
    L.forEach(r => { const e = por.get(r[0]), pos = h.r.indexOf(r) + 1, q = tot > 1 ? (tot - pos) / (tot - 1) : 1; e.sitios.push({ n, g: h.g, c: h.c, pos, tot, q, txt: r[2], ms: r[3], best: r[4] }); if (pos === 1) e.w++; if (pos <= 3) e.pod++; e.gan += r[1]; const j = e.j[h.g] ||= { q: [], best: null, w: 0 }; j.q.push(q); if (pos === 1) j.w++; if (!j.best || pos < j.best.pos) j.best = e.sitios.at(-1); ac.set(r[0], ac.get(r[0]) + r[1] + (e.sitios.length === 1 ? base.get(r[0]) : 0)); });
    for (const a of h.a) por.get(a[0])?.aw.push({ title: a[1], why: a[2], g: h.g });
    const O = [...por.values()].filter(e => e.sitios.length).sort((a, b) => ac.get(b.p.id) - ac.get(a.p.id)); por.forEach(e => e.ev.push(e.sitios.length ? O.indexOf(e) + 1 : null));
  });
  const orden = [...por.values()].sort((a, b) => b.p.pts - a.p.pts || b.p.wins - a.p.wins); orden.forEach((e, i) => { e.pos = i + 1; if (H.length) e.ev[H.length - 1] = i + 1; });
  // Quién manda en cada juego: el mejor sitio medio, con ventaja para quien lo ha jugado más veces
  const juegos = [...new Set(H.map(h => h.g))].map(g => { const L = orden.filter(e => e.j[g]).map(e => ({ e, v: media(e.j[g].q) + e.j[g].w * .12 + e.j[g].q.length * .02 })).sort((a, b) => b.v - a.v); return L.length ? { g, veces: H.filter(h => h.g === g).length, id: L[0].e.p.id, best: L[0].e.j[g].best, w: L[0].e.j[g].w } : null; }).filter(Boolean);
  for (const e of orden) {
    const G = Object.entries(e.j).map(([g, j]) => ({ g, m: media(j.q), best: j.best })).sort((a, b) => b.m - a.m || a.best.pos - b.best.pos); e.top = G[0]; e.flojo = G.length > 1 ? G.at(-1) : null;
    const cerca = [orden[e.pos - 2], orden[e.pos]].filter(Boolean).sort((a, b) => Math.abs(a.p.pts - e.p.pts) - Math.abs(b.p.pts - e.p.pts))[0]; if (cerca) { let g = 0, t = 0; for (const h of H) { const a = h.r.findIndex(r => r[0] === e.p.id), b = h.r.findIndex(r => r[0] === cerca.p.id); if (a >= 0 && b >= 0) { t++; if (a < b) g++; } } e.rival = { id: cerca.p.id, dif: Math.abs(cerca.p.pts - e.p.pts), delante: cerca.pos < e.pos, g, t }; }
    const v = e.ev.filter(Boolean); e.sube = Math.max(0, ...v.map(x => x - e.pos)); e.desv = e.sitios.length > 2 ? desv(e.sitios.map(s => s.q)) : null;
  }
  // Distinciones de la noche, una por persona
  const no = new Set(), D = [], da = (t, why, val, min) => { const c = orden.filter(e => !no.has(e.p.id)).map(e => [e, val(e)]).filter(x => x[1] != null && x[1] >= min).sort((a, b) => b[1] - a[1])[0]; if (c) { no.add(c[0].p.id); D.push({ id: c[0].p.id, title: t, why: why(c[0], c[1]) }); } };
  if (H.length > 2) da('Remontada de la noche', (e, v) => `Llegó a ir ${v} ${v === 1 ? 'puesto' : 'puestos'} por debajo`, e => e.sube, 2);
  da('Rey de la pista', (e, v) => `Ganó ${v} ${v === 1 ? 'prueba' : 'pruebas'}`, e => e.w, 1);
  da('Vitrina llena', (e, v) => `${v} premios especiales`, e => e.aw.length, 2);
  da('Reloj de cuco', () => 'Siempre queda más o menos igual', e => e.desv == null ? null : 1 - e.desv, .75);
  da('Montaña rusa', () => 'O arriba del todo, o abajo del todo', e => e.desv, .28);
  da('A las puertas', (e, v) => `${v} veces en el podio de una prueba`, e => e.pod, 2);
  const fin = H.at(-1)?.t || 0, jug = orden.length > 1 ? orden.slice(1).map((e, i) => ({ a: orden[i], b: e, d: orden[i].p.pts - e.p.pts })).sort((a, b) => a.d - b.d)[0] : null;
  return { H, orden, juegos, dist: D, n: H.length, gente: orden.length, min: Math.max(1, Math.round((fin - (t0 || H[0]?.t || fin)) / 6e4)), puntos: orden.reduce((a, e) => a + e.gan, 0), premios: H.reduce((a, h) => a + h.a.length, 0), pelos: jug };
}
