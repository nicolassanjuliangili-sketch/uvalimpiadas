// Caza la falta: siete mensajes con faltas de ortografía. Se dice cuántas hay y se tocan las palabras mal escritas.
// Gana quien cace más; si hay empate, quien haya tardado menos.
import { FRASES } from './frases.js';
import { GeoCore } from './geo.js';

export const LOOK_L = 22e3;
export const SHOW_L = 9500;
const CUPO = [0, 2, 3, 2];
const key = t => { let h = 5381; for (const c of t) h = ((h * 33) ^ c.codePointAt(0)) >>> 0; return 'l' + h.toString(36); };

// Parte el mensaje en trozos: { t: texto, i: número de palabra (si se puede tocar), bien: corrección (si es falta) }
export function trozos(txt) {
  const out = []; let i = 0;
  for (const m of txt.matchAll(/\[([^|\]]+)\|([^\]]+)\]|\{([^}]+)\}|([\p{L}\p{N}]+)|([^\p{L}\p{N}[{]+)/gu)) {
    if (m[5] != null) out.push({ t: m[5] });
    else if (m[1] != null) out.push(m[1] === m[2] ? { t: m[1], i: i++ } : { t: m[1], i: i++, bien: m[2] });
    else out.push({ t: m[3] ?? m[4], i: i++ });
  }
  return out;
}
export const MSG = FRASES.map(([n, icon, who, txt, regla]) => {
  const T = trozos(txt), malas = T.filter(t => t.bien).map(t => t.i);
  return { k: key(who + txt), n, icon, who, T, malas, N: malas.length, W: T.filter(t => t.i != null).length, regla };
});
export const BYL = Object.fromEntries(MSG.map(t => [t.k, t]));

const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Primero lo que nadie ha visto. «used» va de lo más antiguo a lo más reciente
function draw(pool, used) {
  return [1, 2, 3].flatMap(n => {
    const L = mix(pool.filter(t => t.n === n)).sort((a, b) => used.indexOf(a.k) - used.indexOf(b.k)).slice(0, CUPO[n]);
    for (const t of L) { const i = used.indexOf(t.k); if (i >= 0) used.splice(i, 1); used.push(t.k); }
    return mix(L).map(t => t.k);
  });
}
// La práctica del móvil usa siempre los mismos, y la partida de verdad los deja para el final
const cu = {};
export const DEMO_L = MSG.filter(t => (cu[t.n] = (cu[t.n] || 0) + 1) <= CUPO[t.n] + (t.n === 1 ? 1 : 0));
export const pickL = used => draw(MSG, used);
export const pickDemoL = used => draw(DEMO_L, used);
export const startL = seen => { const s = [...new Set(seen || [])].filter(k => BYL[k]); return [...DEMO_L.map(t => t.k).filter(k => !s.includes(k)), ...s]; };

export class LenguaCore extends GeoCore {
  static LOOK = LOOK_L; static SHOW = SHOW_L; static BY = BYL;
  plan() {
    for (const id of this.bots) {
      const e = this.k.get(id); if (!e || e.ok) continue;
      const P = this.P, g = P.malas.filter(() => Math.random() < 1.05 - P.n * 0.16 + (e.skill - 0.5) * 0.6);
      while (g.length < P.N && Math.random() < 0.7) { const i = Math.floor(Math.random() * P.W); if (!g.includes(i)) g.push(i); }
      e.at = this.from + 4500 + Math.random() * 13000; e.pg = [g];
    }
  }
  // Como mucho, tantas palabras como faltas hay: marcarlo todo no sirve
  read(m) { if (!Array.isArray(m.v)) return null; const P = this.P; return [[...new Set(m.v)].filter(i => Number.isInteger(i) && i >= 0 && i < P.W).slice(0, P.N)]; }
  err(g, p) { return g[0].filter(i => p.malas.includes(i)).length; }
  pts(d) { return d || 0; }
  close() { super.close(); for (const e of this.k.values()) if (e.g) e.mal = (e.mal || 0) + e.g[0].length - e.km[this.i]; }
  result() {
    if (this.ph === 'look' && [...this.k.values()].some(e => e.g)) this.close();
    const n = Math.max(1, ...[...this.k.values()].map(e => e.km.length)), P = this.places.slice(0, n).map(k => BYL[k]), all = P.reduce((a, p) => a + p.N, 0), V = e => e.km.filter(d => d != null);
    return {
      rows: this.order().map(e => { const t = this.tot(e); return { id: e.id, ok: V(e).length > 0, n: `${t} de ${all}`, txt: `${t} ${t === 1 ? 'falta cazada' : 'faltas cazadas'} de ${all}`, dl: 'Mensaje a mensaje', dist: e.km.map((d, i) => `${d ?? 0}/${P[i].N}`) }; }),
      last: 'Mejor que mande audios',
      pool: [
        ['Sillón en la Academia', 'Corrigió # mensajes sin dejarse nada', e => e.km.filter((d, i) => d === P[i].N).length, 4],
        ['Ve fantasmas', 'Tachó # palabras que estaban bien', e => e.mal || 0, 3],
        ['Boli rojo', 'Corrigió en # segundos de media', e => (V(e).length === n && n > 1 && this.tot(e) >= all / 2 ? 60 - e.ms.reduce((a, b) => a + b, 0) / n / 1000 : 0), 45, v => Math.round(60 - v)],
        ['Escribe como habla', 'Se le escaparon # faltas', e => all - this.tot(e), Math.ceil(all * 0.55)],
        ['Lo lee tres veces', 'Tardó # segundos de media', e => (V(e).length > 2 ? Math.round(e.ms.reduce((a, b) => a + b, 0) / e.ms.length / 1000) : 0), 15],
      ],
    };
  }
}
