// Sabelotodo: diez preguntas, dos de cada nivel y de menos a más difícil. Gana quien más acierte; si hay empate, quien acertó más deprisa
import { RAW } from './preguntas.js'; import { GeoCore } from './geo.js';
export const LOOK_T = 20e3, SHOW_T = 8500, NIVEL = ['', 'Fácil', 'Asequible', 'Media', 'Complicada', 'Difícil'];
const key = n => { let h = 5381; for (const c of n) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return 'q' + h.toString(36); };
export const ASK = RAW.map(([n, g, q, a, b, c, d, dato]) => ({ k: key(q), n, g, q, o: [a, b, c, d], dato })), BYT = Object.fromEntries(ASK.map(t => [t.k, t]));
const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// En qué orden salen las cuatro opciones: el mismo en la tele y en todos los móviles. La buena es siempre la 0
export const orden = (k, seed) => { let h = (seed | 0) ^ 0x9e3779b9; for (const c of k) h = Math.imul(h ^ c.charCodeAt(0), 16777619); const a = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { h = Math.imul(h ^ h >>> 15, 0x2c1b3c6d); h ^= h >>> 13; const j = (h >>> 0) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Dos por nivel, primero lo que nadie ha visto y repitiendo tema lo menos posible. «used» va de lo más antiguo a lo más reciente
function draw(pool, used) {
  const tema = {}, out = {};
  for (const n of mix([1, 2, 3, 4, 5])) { out[n] = []; for (let z = 0; z < 2; z++) { const L = mix(pool.filter(t => t.n === n && !out[n].includes(t.k))), nw = L.filter(t => !used.includes(t.k)), t = nw.length ? nw.sort((a, b) => (tema[a.g] || 0) - (tema[b.g] || 0))[0] : L.sort((a, b) => used.indexOf(a.k) - used.indexOf(b.k))[0]; tema[t.g] = (tema[t.g] || 0) + 1; out[n].push(t.k); const i = used.indexOf(t.k); if (i >= 0) used.splice(i, 1); used.push(t.k); } }
  return [1, 2, 3, 4, 5].flatMap(n => out[n]);
}
export const pickT = used => draw(ASK, used);
// La práctica del móvil usa siempre las mismas, y la partida de verdad las deja para el final
const cu = {}; export const DEMO_T = ASK.filter(t => (cu[t.n] = (cu[t.n] || 0) + 1) % 6 === 2);
export const pickDemoT = used => draw(DEMO_T, used);
export const startT = seen => { const s = [...new Set(seen || [])].filter(k => BYT[k]); return [...DEMO_T.map(t => t.k).filter(k => !s.includes(k)), ...s]; };

export class TriviaCore extends GeoCore {
  static LOOK = LOOK_T; static SHOW = SHOW_T; static BY = BYT;
  // Los bots saben más o menos, y fallan más cuanto más difícil es
  plan() { for (const id of this.bots) { const e = this.k.get(id); if (!e || e.ok) continue; e.at = this.from + 2500 + Math.random() * 11000; e.pg = [Math.random() < 1.02 - this.P.n * .15 + (e.skill - .5) * .5 ? 0 : 1 + (Math.random() * 3 | 0)]; } }
  read(m) { return [0, 1, 2, 3].includes(m.v) ? [m.v] : null; }
  err(g) { return g[0] === 0 ? 1 : 0; }
  pts(d) { return d ? 1 : 0; }
  // Tiempo gastado en las que acertó: contestar mal y rápido no da ventaja
  ms(e) { return e.km.reduce((a, d, i) => a + (d ? e.ms[i] : 0), 0); }
  order() { return [...this.k.values()].sort((a, b) => this.tot(b) - this.tot(a) || this.ms(a) - this.ms(b) || b.km.filter(d => d != null).length - a.km.filter(d => d != null).length); }
  snap(all) { const s = super.snap(all); if (s?.g) s.g = s.g.map(([id, v]) => [id, v, Math.round(this.k.get(id).ms[this.i])]); return s; }
  result() {
    if (this.ph === 'look' && [...this.k.values()].some(e => e.g)) this.close();
    const n = Math.max(1, ...[...this.k.values()].map(e => e.km.length)), V = e => e.km.filter(d => d != null), nivel = i => BYT[this.places[i]].n, seg = e => { let m = 0, c = 0; for (const d of e.km) m = Math.max(m, c = d ? c + 1 : 0); return m; };
    return { rows: this.order().map(e => { const t = this.tot(e); return { id: e.id, ok: V(e).length > 0, n: `${t} de ${n}`, txt: `${t} ${t === 1 ? 'acierto' : 'aciertos'} de ${n}`, dl: 'Tus respuestas', dist: e.km.map((d, i) => `${i + 1} ${d == null ? '–' : d ? '✓' : '✗'}`) }; }), last: 'Tiene otras virtudes',
      pool: [['En racha', 'Acertó # seguidas', seg, 4], ['Dedo rápido', 'Acertó en # segundos de media', e => this.tot(e) >= 3 ? 60 - this.ms(e) / this.tot(e) / 1000 : 0, 52, v => Math.max(2, Math.round(60 - v))], ['Con toda la seguridad', 'Falló # en menos de cinco segundos', e => e.km.filter((d, i) => d === 0 && e.ms[i] < 5000).length, 2], ['Solo sabe lo raro', 'Acertó # difíciles y falló alguna fácil', e => e.km.some((d, i) => !d && nivel(i) === 1) ? e.km.filter((d, i) => d && nivel(i) >= 4).length : 0, 2], ['Se lo piensa', 'Tardó # segundos de media', e => V(e).length > 2 ? Math.round(e.ms.reduce((a, b) => a + b, 0) / e.ms.length / 1000) : 0, 12], ['No sabe, no contesta', 'Dejó # sin contestar', e => e.km.filter(d => d == null).length, 2]] };
  }
}
