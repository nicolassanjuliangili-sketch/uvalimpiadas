// Solo entra en la versión en inglés: cambia preguntas, productos y lugares, sin tocar sus claves
import { ASK } from '../shared/trivia.js'; import { THINGS } from '../shared/price.js'; import { PLACES } from '../shared/geo.js';
import Q from './preguntas.en.js'; import P, { UNIDAD, fuente } from './precios.en.js'; import { PAIS, SITIO } from './lugares.en.js';
ASK.forEach((t, i) => { const [q, a, b, c, d, dato] = Q[i]; Object.assign(t, { q, o: [a, b, c, d], dato }); });
THINGS.forEach((t, i) => Object.assign(t, { n: P[i][0], d: P[i][1], u: UNIDAD[t.u] || t.u, src: fuente(t.src) }));
PLACES.forEach(p => Object.assign(p, { n: SITIO[p.k][0], c: PAIS[p.c], fact: SITIO[p.k][1] }));
