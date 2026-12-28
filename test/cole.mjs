// Sin calculadora y Caza la falta: revisa los bancos y las reglas, y juega las dos por red con 20 invitados (antes: npm run probar). Con --banco, solo lo primero
import { cuentas, MatesCore, TOTAL } from '../src/shared/mates.js'; import { FRASES } from '../src/shared/frases.js';
import { MSG, BYL, DEMO_L, pickL, startL, LenguaCore } from '../src/shared/lengua.js'; import { BYT } from '../src/shared/trivia.js'; import { BYP } from '../src/shared/price.js'; import { BY } from '../src/shared/geo.js'; import { guest } from './swarm.mjs';
const ok = (c, t) => { console.log(c ? 'bien ' : 'FALLA', t); if (!c) process.exitCode = 1; }, sl = ms => new Promise(r => setTimeout(r, ms));
// ---- Mates: las cuentas escritas se recalculan aparte
{
  let n = 0, malas = [], raras = []; const fam = {};
  for (let s = 0; s < 4000; s++) for (const t of cuentas(s * 7919)) {
    n++; fam[t.f] = (fam[t.f] || 0) + 1; if (!Number.isInteger(t.a) || t.a < 1 || t.a > 9999) raras.push(t);
    let x = null; const q = t.q, N = (q.match(/\d+/g) || []).map(Number); let m;
    if (/^[\d ()+−×:]+$/.test(q)) x = eval(q.replace(/−/g, '-').replace(/×/g, '*').replace(/:/g, '/'));
    else if ((m = q.match(/^\? \+ (\d+) = (\d+)/))) x = m[2] - m[1]; else if (/^El doble/.test(q)) x = N[0] * 2; else if (/^La mitad/.test(q)) x = N[0] / 2; else if (/^El \d+ %/.test(q)) x = N[0] * N[1] / 100;
    else if (/^Tres cuartos/.test(q)) x = N[0] * 3 / 4; else if (/^Dos tercios/.test(q)) x = N[0] * 2 / 3; else if (/^Tres quintos/.test(q)) x = N[0] * 3 / 5;
    else if (/, \?$/.test(q)) x = N[1] / N[0] === 2 && N[2] / N[1] === 2 ? N[3] * 2 : N[3] + N[1] - N[0];
    else if (/^Sois .* cena/.test(q)) x = N[1] / N[0]; else if (/^Pagas tú/.test(q)) x = N[0] - N[0] / N[1]; else if (/zapatillas/.test(q)) x = N[0] * (1 - N[1] / 100); else if (/uvas/.test(q)) x = N[0] * N[1]; else if (/las doce/.test(q)) x = 60 - N[1];
    else if (/copa/.test(q)) x = Math.floor(N[1] / N[0]); else if (/nació/.test(q)) x = N[1] - N[0]; else if (/pizza/.test(q)) x = N[0] * N[1] - N[2] * N[3]; else if (/peli/.test(q)) x = N[2] * 60 + N[3] - N[0] * 60 - N[1]; else if (/alquiler/.test(q)) { const k = q.match(/son ([\d.]+) € al mes entre (\d)/); x = k[1].replace('.', '') / k[2]; }
    else if (/km\/h/.test(q)) x = N[0] * N[1] / 60; else if (/suscripción/.test(q)) x = N[0] * 12; else if (/latas/.test(q)) x = N[0] * 2 / 3 * N[1]; else if (/móvil/.test(q)) x = N[0] / N[1];
    if (x == null || Math.abs(x - t.a) > 1e-9) malas.push([t, x]);
  }
  ok(!malas.length, `${n} cuentas recalculadas de ${Object.keys(fam).length} clases` + (malas.length ? ' ' + JSON.stringify(malas.slice(0, 3)) : '')); ok(!raras.length, 'todas dan un entero positivo' + (raras.length ? JSON.stringify(raras.slice(0, 3)) : ''));
  ok(JSON.stringify(cuentas(5)) === JSON.stringify(cuentas(5)) && new Set(cuentas(9).map(t => t.q)).size === TOTAL, 'las mismas para todo el mundo y sin repetir');
  let t = -1000; const T = cuentas(3), c = new MatesCore({ ids: ['a', 'b', 'c'], seed: 3, startAt: 0, now: () => t }); c.handle('a', { t: 'r', a: [T[0].a], m: 0 }); ok(!c.k.get('a').ok, 'no se contesta antes de salir');
  t = 5000; c.handle('a', { t: 'r', a: [T[0].a, T[1].a], m: 0 }); t = 6000; c.handle('b', { t: 'r', a: [T[0].a, 1e9, T[2].a], m: 1 }); c.handle('b', { t: 'r', a: [T[0].a], m: 0 }); c.handle('c', { t: 'r', a: T.map(q => q.a), m: 'x' }); ok(c.k.get('c').ok <= 16, 'nadie contesta más rápido de lo humano'); c.k.delete('c');
  ok(c.order().map(e => e.id).join('') === 'ab' && c.k.get('b').ok === 2 && c.k.get('b').mal === 1, 'a igualdad, gana quien llegó antes'); const s = c.snap(); ok(s.ev.length && !s.g, 'durante la prueba no salen totales');
  const k = new MatesCore({ ids: ['a', 'b'], seed: 3, startAt: 0, now: () => t, keep: JSON.parse(JSON.stringify(c.dump())) }); ok(k.k.get('a').ok === 2 && k.k.get('a').scores.length === 2, 'si se reinicia la sala, se conserva lo contestado');
}
// ---- Lengua
{
  ok(MSG.every(m => m.N >= 1 && m.N <= 3 && m.regla && m.T.map(t => t.t).join('').length < 125 && [1, 2, 3].includes(m.n)) && Object.keys(BYL).length === MSG.length, `${MSG.length} mensajes con ${MSG.reduce((a, m) => a + m.N, 0)} faltas`); ok(!MSG.some(m => BYT[m.k] || BYP[m.k] || BY[m.k]), 'sus claves no chocan con otros juegos'); ok(!FRASES.some(f => /[[\]{}|]/.test(BYL[MSG.find(m => m.who === f[2] && m.regla === f[4]).k].T.map(t => t.t).join(''))), 'sin marcas sueltas');
  const used = startL(), all = []; for (let i = 0; i < 5; i++) { const L = pickL(used); if (L.map(k => BYL[k].n).join('') !== '1122233') ok(0, 'niveles'); all.push(...L); } ok(new Set(all).size === 35 && !all.some(k => DEMO_L.some(d => d.k === k)), 'cinco partidas seguidas sin repetir y sin los de la práctica'); ok(!pickL(startL(all.slice(-7))).some(k => all.slice(-7).includes(k)), 'en otra sala tampoco se repiten enseguida');
  let t = 0; const c = new LenguaCore({ ids: ['a', 'b', 'c'], places: pickL(startL()), startAt: 0, now: () => t, emit() {} }), P = c.P, go = (id, v, o = true) => c.handle(id, { t: 'pin', i: 0, v, ok: o }); t = 3000; go('a', P.malas, false); go('a', P.malas); go('b', Array.from({ length: P.W }, (_, i) => i)); go('c', [-1, 'x', 999]); t = 23000; c.over(t, () => true); ok(c.k.get('a').km[0] === P.N && c.k.get('b').g[0].length === P.N && c.k.get('c').km[0] === 0 && c.order()[0].id === 'a', 'marcarlo todo no sirve y no cuelan datos raros');
}
if (process.argv.includes('--banco')) process.exit();
const B = 'http://localhost:8787', { code, token } = await (await fetch(B + '/api/rooms', { method: 'POST' })).json(); let S, leak = false, mx = 0; const H = new WebSocket(`ws://localhost:8787/api/r/${code}/ws?host=${token}`); H.onmessage = e => { const m = JSON.parse(e.data); if (m.t === 'state') S = m; if (m.t === 's') { mx = Math.max(mx, e.data.length); if (m.ph === 'look' && m.g) leak = true; } }; const cmd = (c, o = {}) => H.send(JSON.stringify({ t: 'cmd', c, ...o })), phase = async (p, s) => { for (let i = 0; i < s * 10; i++) { if (S?.phase === p) return; await sl(100); } throw Error('no llega a ' + p + ', está en ' + S?.phase); };
await sl(500); const G = []; for (let i = 0; i < 20; i++) { G.push(guest(code, i, undefined, { fast: true })); await sl(30); } await sl(1000);
for (const game of ['lengua', 'mates']) {
  mx = 0; cmd('set', { set: { game } }); cmd('race'); await phase('intro', 5); cmd('skip'); await phase('race', 5); const t0 = Date.now(); await sl(16000); G[4].drop(); await sl(2500); G[4].back(); await phase('results', 280); const R = S.results.rows, N = R.map(r => parseInt(r.n));
  console.log(game, Math.round((Date.now() - t0) / 1000), 's, paquete máximo', mx, 'bytes'); ok(!leak, 'nadie ve totales antes de tiempo'); ok(R.length === 20 && R[0].gain === 100 && R[19].gain === 10 && N.every((v, i) => !i || N[i - 1] >= v), 'ordenados: ' + N.join(' ')); const y = R.find(r => r.id === G[4].id.id); ok(parseInt(y.n) > 0, 'quien se cae y vuelve sigue contando: ' + y.txt); console.log(S.results.awards.map(a => a.title + ': ' + a.why).join(' | ')); cmd('next'); await sl(300);
}
process.exit();
