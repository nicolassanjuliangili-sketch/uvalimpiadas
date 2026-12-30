// ¿Cuánto cuesta?: cinco precios reales por partida. Gana quien más se acerque, y pasarse vale la mitad
import { RAW } from './prices.js'; import { PHOTOS } from './photos.js'; import { GeoCore, nf } from './geo.js'; import { DEC } from './idioma.js';
export const LOOK_P = 35e3, SHOW_P = 11e3, GROUPS = ['s', 'c', 'h', 'v', 'g'];
const key = n => { let h = 5381; for (const c of n) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
export const THINGS = RAW.map(([n, d, ic, p, g, src, u = '']) => ({ k: key(n), n, d, ic, p, g, src, u, f: PHOTOS[n] })), BYP = Object.fromEntries(THINGS.map(t => [t.k, t]));
export const icons = ic => [...new Intl.Segmenter('es', { granularity: 'grapheme' }).segment(ic)].map(({ segment: s }) => `/p/${[...s].map(c => c.codePointAt(0).toString(16)).filter(x => x !== 'fe0f').join('-')}.webp`);
// La foto original en pequeño (500, móvil) o en grande (960, tele). Las de Open Food Facts, siempre en 400: la grande tarda demasiado
export const thingURL = (k, w) => { const f = BYP[k]?.f; if (!f) return null; const [s, W] = f; if (s.startsWith('off:')) return `https://images.openfoodfacts.org/images/products/${s.slice(4)}.400.jpg`; if (s.startsWith('https:')) return s; const r = 'https://upload.wikimedia.org/wikipedia/commons/'; return W > w ? `${r}thumb/${s}/${w}px-${s.split('/')[2]}` : r + s; };
// 1234.5 → «1234,50»; 435280 → «435.280»
export const eur = v => { const r = Math.round(v * 100) / 100, i = Math.trunc(r), c = Math.round((r - i) * 100); return nf(i) + (c && i < 1e4 ? DEC + String(c).padStart(2, '0') : ''); };
// Desvío como proporción: -0,2 es un 20 % por debajo; 0,5, un 50 % por encima. Hasta un 1 % cuenta como clavado
export const off = (g, p) => g / p - 1, HIT = .0101;
export const scoreP = d => { if (d == null) return 0; if (Math.abs(d) < HIT) return 5000; const s = 5000 * Math.exp(-Math.abs(Math.log(Math.max(1e-4, 1 + d))) * 1.9); return Math.round(d > 0 ? s / 2 : s); };
// Pista: un tramo ancho donde está el precio. Unas veces cae en la parte baja y otras en la alta, para que no lo delate
const PASOS = [0, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4, 5e4, 1e5, 2e5, 5e5, 1e6];
export const pista = t => { let i = PASOS.findIndex(x => x > t.p) - 1; if (i && parseInt(t.k, 36) % 2) i--; return `Entre ${nf(PASOS[i])} € y ${nf(PASOS[i + 2])} €`; };
const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Uno de cada grupo, el más caro al final. «used» va de lo más antiguo a lo más reciente: primero sale lo que nadie ha visto
export function pickP(used) {
  const one = g => { const L = THINGS.filter(t => t.g === g), nw = L.filter(t => !used.includes(t.k)); const k = nw.length ? nw[Math.random() * nw.length | 0].k : used.find(k => BYP[k]?.g === g); const i = used.indexOf(k); if (i >= 0) used.splice(i, 1); used.push(k); return k; };
  return [...mix(['s', 'c', 'h', 'v']), 'g'].map(one);
}
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / .87;

export class PriceCore extends GeoCore {
  static LOOK = LOOK_P; static SHOW = SHOW_P; static BY = BYP;
  dec = 4;
  plan() { for (const id of this.bots) { const e = this.k.get(id); if (!e || e.ok) continue; const v = this.P.p * Math.exp(gauss() * (1.05 - e.skill * .8) - .12); e.at = this.from + 5000 + Math.random() * 18000; e.pg = [v > 1000 ? Math.round(v / 100) * 100 : v > 20 ? Math.max(1, Math.round(v)) : Math.max(.05, Math.round(v * 20) / 20)]; } }
  read(m) { const v = Math.round(+m.v * 100) / 100; return v > 0 && v <= 9999999 ? [v] : null; }
  err(g, p) { return off(g[0], p.p); }
  pts(d) { return scoreP(d); }
  result() {
    if (this.ph === 'look' && [...this.k.values()].some(e => e.g)) this.close();
    const V = e => e.km.filter(d => d != null), n = Math.max(1, ...[...this.k.values()].map(e => e.km.length)), pc = e => Math.round(this.tot(e) / (50 * n)), sm = a => a.reduce((x, y) => x + y, 0);
    return { rows: this.order().map(e => ({ id: e.id, ok: V(e).length > 0, n: `${pc(e)} %`, txt: `${pc(e)} % de ojo`, dl: 'Tu desvío en cada precio', dist: e.km.map(d => d == null ? 'sin decir' : Math.abs(d) < HIT ? 'clavado' : d > 9 ? `× ${nf(d + 1)}` : `${d > 0 ? '+' : '−'}${Math.max(1, Math.round(Math.abs(d) * 100))} %`) })), last: 'Mejor que no haga la compra',
      pool: [['Manos rotas', 'Se pasó de precio en # de los cinco', e => V(e).filter(d => d > HIT).length, 3], ['Rata de campeonato', 'Se quedó corto en # de los cinco', e => V(e).filter(d => d < -HIT).length, 4], ['Ojo de buen cubero', 'Se acercó a menos del 10 % en #', e => V(e).filter(d => Math.abs(d) < .1).length, 1, v => v === 1 ? 'un precio' : `${v} precios`], ['Vive en otro planeta', 'Pagaría # veces lo que cuesta algo', e => Math.round(Math.max(0, ...V(e)) + 1), 4, nf], ['Compra compulsiva', 'Contestó en # segundos de media', e => V(e).length === n && n > 1 ? 60 - sm(e.ms) / n / 1000 : 0, 48, v => Math.round(60 - v)], ['Mirando el tique', 'Se lo pensó # segundos de media', e => V(e).length ? Math.round(sm(e.ms) / e.ms.length / 1000) : 0, 20]] };
  }
}
// La práctica del móvil usa siempre las mismas cosas, y la partida de verdad las deja para el final: así practicar no destripa nada
export const DEMO = THINGS.filter((_, i) => i % 7 === 3).map(t => t.k);
export const pickDemo = used => { const one = g => { const L = DEMO.filter(k => BYP[k].g === g), nw = L.filter(k => !used.includes(k)), k = nw.length ? nw[Math.random() * nw.length | 0] : used.find(k => BYP[k].g === g); const i = used.indexOf(k); if (i >= 0) used.splice(i, 1); used.push(k); return k; }; return [...mix(['s', 'c', 'h', 'v']), 'g'].map(one); };
export const startP = seen => { const s = [...new Set(seen || [])].filter(k => BYP[k]); return [...DEMO.filter(k => !s.includes(k)), ...s]; };
