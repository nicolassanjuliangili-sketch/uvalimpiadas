// Carrera completa solo con bots, sin red, para medir tiempos
import { CIRCUITS } from '../src/shared/track.js'; import { RaceCore, BotDriver } from '../src/shared/core.js';
for (const c of CIRCUITS) for (const mirror of [false, true]) {
  let t = 1e6; const ids = [...Array(12)].map((_, i) => 'b' + i), fx = {}; let bd;
  const core = new RaceCore({ ids, bots: ids, circuit: c.id, mirror, laps: 3, startAt: t + 1000, now: () => t, emit: m => { fx[m.f] = (fx[m.f] || 0) + 1; bd.fx(m); } });
  bd = new BotDriver(core, ids.map((id, slot) => ({ id, slot })), { now: () => t, startAt: t + 1000, send: (id, m) => core.handle(id, m) });
  let changes = 0, last = '';
  for (let i = 0; i < 60 * 200 && [...core.k.values()].some(e => !e.fin); i++) { t += 1000 / 60; const o = core.order(); bd.step(1 / 60, new Map(o.map((e, i) => [e.id, i + 1])), o[0].s); bd.pack().forEach(([id, ...m]) => core.pos(id, m)); if (o[0].id !== last) { changes++; last = o[0].id; } }
  const o = core.order(); console.log(c.id, mirror, '1º', (o[0].fin / 1000).toFixed(1), 'últ', (o.at(-1).fin / 1000).toFixed(1), 'líderes', changes, 'muros', bd.b.reduce((a, b) => a + b.k.stats.wall, 0), 'fuera', bd.b.reduce((a, b) => a + b.k.stats.off, 0).toFixed(0), JSON.stringify(fx));
}
