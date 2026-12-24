// ¿Es conducible? Persona simulada con el control de un dedo: reflejos lentos, mala puntería y dedo tembloroso
import { CIRCUITS, buildTrack, mod } from '../src/shared/track.js'; import { newKart, stepKart } from '../src/shared/kart.js';
for (const c of CIRCUITS) for (const [nm, lag, noise, gain] of [['hábil', .15, .05, 1], ['normal', .24, .18, 1.3], ['torpe', .34, .35, 1.8]]) {
  const T = buildTrack(c.id), k = newKart(-5, 1.6), n = {}; let t = 0, q = [], inp = 0, w = 0; while (k.s < T.L * 3 && t < 300) { t += 1 / 60; let look = 0; for (let j = 4; j < 14; j += 3) look += T.k[Math.floor(mod(k.s + j, T.L))] / 4; w += (Math.random() - .5) * noise * .9 - w * .04; q.push((-(k.d * .11 + k.h * 1.5) + look * 13) * gain + w); if (q.length > lag * 60) { inp = Math.max(-1, Math.min(1, q.shift())); inp = Math.sign(inp) * Math.pow(Math.max(0, Math.abs(inp) - .05) / .95, 1.2); } stepKart(k, inp, 1 / 60, T, t * 1000, 1, e => n[e] = (n[e] || 0) + 1); }
  console.log(c.id.padEnd(7), nm.padEnd(7), t.toFixed(1) + ' s', 'muros', k.stats.wall, 'fuera', k.stats.off.toFixed(1), 'derrapes', n.drift || 0, 'miniturbos', n.mini || 0, 'regalos', k.stats.boxes);
}
