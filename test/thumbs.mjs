// ¿Es conducible? Persona simulada: giro todo o nada, 220-380 ms de reflejos y puntería mala
import { CIRCUITS, buildTrack, mod } from '../src/shared/track.js'; import { newKart, stepKart } from '../src/shared/kart.js';
for (const c of CIRCUITS) for (const [nm, lag, dead] of [['hábil', .15, .8], ['normal', .25, 1.6], ['torpe', .38, 2.6]]) {
  const T = buildTrack(c.id), k = newKart(-5, 1.6); let t = 0, q = [], inp = 0, minis = 0; while (k.s < T.L * 3 && t < 300) { t += 1 / 60; let look = 0; for (let j = 4; j < 14; j += 3) look += T.k[Math.floor(mod(k.s + j, T.L))] / 4; const e = -(k.d + k.h * 9) + look * 55; q.push(e > dead ? 1 : e < -dead ? -1 : 0); if (q.length > lag * 60) inp = q.shift(); stepKart(k, inp, 1 / 60, T, t * 1000, 1, n => n === 'mini' && minis++); }
  console.log(c.id.padEnd(7), nm.padEnd(7), t.toFixed(1) + ' s', 'muros', k.stats.wall, 'fuera', k.stats.off.toFixed(1), 'miniturbos', minis, 'regalos', k.stats.boxes);
}
const T = buildTrack('uvas'), k = newKart(-5, 0); let t = 0; while (k.s < T.L * 3 && t < 400) { t += 1 / 60; stepKart(k, 0, 1 / 60, T, t * 1000); } console.log('sin tocar nada:', t.toFixed(0), 's');
