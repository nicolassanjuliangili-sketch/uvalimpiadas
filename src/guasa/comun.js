// Lo que comparten la tele y el móvil: dibujos, la presentadora y los textos de cada ronda
import { faceURL, colorOf, charSVG, uri, esc } from '../client/art.js';
export { esc };
export const TINTA = ['#1b1512', '#ffffff', '#e4312b', '#ff8a1f', '#ffd21f', '#2fa84f', '#2b6fff', '#8fd3ff', '#8a45d6', '#ff6fae', '#8b5a2b', '#f3c19a'];
export const RISAS = ['😂', '🍅', '💀', '👏', '🔥', '🙈'];
export const ALTO = c => c < 3 ? 640 : 1000;
export const RONDAS = {
  remata: { n: ['¡Remátala!', 'Finish it!'], r: ['Te damos dos frases y tú las rematas. La sala vota la mejor.', 'You get two lines and you finish them. The room votes for the best.'], v: ['Dicen que la primera idea es la buena. Ahora lo comprobamos.', 'They say your first idea is the best one. Let’s find out.'], m: 6 },
  trola: { n: ['Me la trago', 'I’ll swallow that'], r: ['Un dato real con un hueco. Cuela tu mentira y caza la verdad.', 'A true fact with a gap. Sneak in your lie, then spot the truth.'], v: ['Mentir está feo. Aquí da puntos.', 'Lying is wrong. Here it scores points.'], m: 4 },
  pintura: { n: ['Chapa y pintura', 'Paint job'], r: ['Tuneas la cara de alguien con el dedo. Gana la obra más votada.', 'Doodle on someone’s face. The most voted masterpiece wins.'], v: ['No hace falta saber dibujar. De hecho, mejor si no.', 'You don’t need to know how to draw. Honestly, better if you don’t.'], m: 4 },
  monstruo: { n: ['Bicho a trozos', 'Monster in bits'], r: ['Cada cual dibuja un trozo sin ver el resto. Luego le dais vida.', 'Everyone draws one bit without seeing the rest. Then you bring it to life.'], v: ['Ni Frankenstein tuvo tan mala comunicación de equipo.', 'Not even Frankenstein had teamwork this bad.'], m: 5 },
  ultima: { n: ['La última y a casa', 'One for the road'], r: ['La misma frase para todo el mundo. Reparte oro, plata y bronce. Puntos dobles.', 'The same line for everyone. Hand out gold, silver and bronze. Double points.'], v: ['Última ronda. Quien vaya perdiendo, que rece.', 'Last round. If you’re losing, start praying.'], m: 3 },
};
// ---------- Dibujos ----------
export function pinta(c, ts, desde = 0) {
  const x = c.getContext('2d'), k = c.width / 1000; x.lineCap = x.lineJoin = 'round';
  for (const t of (ts || []).slice(desde)) trazo(x, t, k); x.globalCompositeOperation = 'source-over';
}
export function trazo(x, t, k, i = 2) {
  x.globalCompositeOperation = t[0] < 0 ? 'destination-out' : 'source-over'; x.strokeStyle = TINTA[t[0]] || '#000'; x.lineWidth = t[1] * k; x.beginPath(); x.moveTo(t[i] * k, t[i + 1] * k); if (t.length <= i + 2) x.lineTo(t[i] * k + .1, t[i + 1] * k); for (let j = i + 2; j < t.length; j += 2) x.lineTo(t[j] * k, t[j + 1] * k); x.stroke();
}
// El HTML lleva huecos para los dibujos; «cuelga» los rellena después
let pend = []; const hueco = (ts, h, cls) => { pend.push(ts); return `<canvas class="${cls}" data-h="${pend.length - 1}" width="700" height="${h * .7}"></canvas>`; };
export const cuelga = raiz => { raiz.querySelectorAll('canvas[data-h]').forEach(c => { pinta(c, pend[c.dataset.h]); c.removeAttribute('data-h'); }); pend = []; };
export const retrato = (src, ts) => `<div class="obra"><img src="${esc(src)}" alt="">${hueco(ts, 1000, 'capa')}${ts?.length ? '' : '<i class="vacia">…</i>'}</div>`;
export const bicho = b => `<div class="bicho">${b[3]?.length ? hueco(b[3], 1000, 'mas a') : ''}<div class="cuerpo">${[0, 1, 2].map(i => hueco(b[i] || [], 640, 'trozo')).join('')}</div>${b[4]?.length ? hueco(b[4], 1000, 'mas b') : ''}</div>`;
export const grande = (p, code) => p?.ph ? faceURL(p, code) : uri(charSVG(p?.av || 0));
export const cara = (p, code, cls = '') => p ? `<img class="face ${cls}" style="--c:${colorOf({ team: -1, n: p.n })}" src="${faceURL(p, code)}" alt="">` : '';
export const largo = s => s.length > 52 ? 'xl' : s.length > 30 ? 'l' : s.length > 16 ? 'm' : 's';

// ---------- Doña Croqueta ----------
const migas = Array.from({ length: 34 }, (_, i) => { const a = i * 2.4, r = 10 + i * 2.1; return `<circle cx="${(100 + Math.cos(a) * r * .8).toFixed(1)}" cy="${(98 + Math.sin(a) * r * 1.02).toFixed(1)}" r="${2 + i % 3}"/>`; }).join('');
export const croqueta = (cls = '') => `<svg class="croq ${cls}" viewBox="0 0 200 230" aria-hidden="true"><g stroke="#1b1512" stroke-width="7" stroke-linecap="round" fill="none"><path d="M78 178v34h-14M122 178v34h14"/><path class="brazo" d="M36 110C14 112 10 92 18 76"/><path d="M164 112c22 4 24 20 16 34"/></g><g class="cuerpazo"><rect x="32" y="14" width="136" height="172" rx="66" fill="#c9771f"/><rect x="32" y="10" width="136" height="168" rx="66" fill="#e89a35"/><g fill="#b9661a" opacity=".55">${migas}</g><path d="M52 62c4-20 18-32 36-36" stroke="#ffd08a" stroke-width="9" stroke-linecap="round" fill="none"/><g class="ojos"><ellipse cx="76" cy="82" rx="19" ry="22" fill="#fff"/><ellipse cx="124" cy="82" rx="19" ry="22" fill="#fff"/><circle cx="80" cy="85" r="9" fill="#1b1512"/><circle cx="120" cy="85" r="9" fill="#1b1512"/><path d="M52 58l34-3M148 58l-34-3" stroke="#1b1512" stroke-width="7" stroke-linecap="round"/></g><g class="boca"><path d="M66 120q34 14 68 0q-4 42-34 42t-34-42z" fill="#7a1420"/><path d="M70 122q30 11 60 0l-3 11q-27 8-54 0z" fill="#fff"/><path d="M84 153q16-12 32 0q-16 15-32 0z" fill="#ff6f7d"/></g></g></svg>`;
