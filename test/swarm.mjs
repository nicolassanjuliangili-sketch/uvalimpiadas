// Invitados simulados: se conectan por red como si fueran móviles. node test/swarm.mjs CODIGO 12 [url]
import { BotDriver } from '../src/shared/core.js'; import { buildTrack } from '../src/shared/track.js';
const NAMES = ['Laura','Marc','Tía Carmen','Jordi','Núria','Pablo','Aina','El Primo','Sofía','Kike','Marta','Abuela Rosa','Dani','Clara','Iker','Eva','Hugo','Inés','Óscar','Txell','Raúl','Gemma','Leo','Bea'];
export function guest(code, i, base = 'ws://localhost:8787', o = {}) {
  const G = { name: NAMES[i % NAMES.length], off: 0, on: true, race: null, msgs: 0, errs: [] }; let ws, iv, d, S;
  const open = () => { ws = G.ws = new WebSocket(`${base}/api/r/${code}/ws`);
    ws.onopen = () => ws.send(JSON.stringify(G.id ? { t: 'join', ...G.id, back: true } : { t: 'join', name: G.name, av: i % 12 }));
    ws.onmessage = e => { G.msgs++; const m = JSON.parse(e.data); if (m.T) G.off = m.T - Date.now(); if (m.t === 'you') G.id = { id: m.id, k: m.k }; else if (m.t === 'state') { G.S = S = m; if (m.phase !== 'race') { clearInterval(iv); iv = null; d = null; } }
      else if (m.t === 'race' && G.id && m.ids.includes(G.id.id)) go(m); else if (m.t === 's' && d) { d.rk = new Map([...m.k].sort((a, b) => b[1] - a[1]).map((k, j) => [k[0], j + 1])); d.ld = Math.max(...m.k.map(k => k[1])); if (d.sync) { const me = m.k.find(k => k[0] === G.id.id); if (me) d.b[0].k.s = me[1]; d.sync = false; } } else if (m.t === 'fx' && d) d.fx(m); };
    ws.onerror = e => G.errs.push(e.message); };
  const go = r => { const now = () => Date.now() + G.off, T = buildTrack(r.circuit, r.mirror); clearInterval(iv); d = new BotDriver({ T, goal: T.L * r.laps }, [{ id: G.id.id, slot: r.ids.indexOf(G.id.id) }], { now, startAt: r.startAt, send: (_, m) => ws.readyState === 1 && ws.send(JSON.stringify(m)) }); d.b[0].skill = o.skill || .8 + Math.random() * .17; d.rk = new Map(); d.ld = 0; d.sync = now() > r.startAt + 1500; let last = Date.now(), c = 0;
    iv = setInterval(() => { const n = Date.now(); let dt = Math.min(.5, (n - last) / 1000); last = n; while (dt > 0) { const h = Math.min(dt, .02); d.step(h, d.rk, d.ld); dt -= h; } if (++c % 3 === 0 && ws.readyState === 1) { const [, ...k] = d.pack()[0]; k[5] = Math.round(k[5]); ws.send(JSON.stringify({ t: 'p', k })); } }, 33); };
  G.drop = () => { ws.close(); clearInterval(iv); }; G.back = () => open(); G.send = m => ws.send(JSON.stringify(m)); open(); return G;
}
if (process.argv[1].endsWith('swarm.mjs')) { const n = +process.argv[3] || 10; for (let i = 0; i < n; i++) setTimeout(() => guest(process.argv[2], i, process.argv[4]), i * 120); }
