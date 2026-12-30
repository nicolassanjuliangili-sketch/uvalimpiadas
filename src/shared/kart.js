// Física del kart. Igual para jugadores y bots.
import { ROAD, EDGE, kap, mod, rampAt, obstAt } from './track.js';
// Ritmo general: 1,2 es un 20 % más rápido. Giro, aceleración y gravedad suben a la vez, así las curvas y los saltos se trazan igual
const Q = 1.2;
export const VMAX = 27 * Q;
export const F = { BOOST: 1, SHIELD: 2, SPIN: 4, DRIFTL: 8, DRIFTR: 16, FIN: 32, OFF: 64, ROCKET: 128, SLOW: 256, TRICK: 512 };
const G = 21 * Q * Q, OB = {};

export const newKart = (s, d) => ({
  s, d, h: 0, v: 0, st: 0, drift: 0, hold: 0, charge: 0, boost: 0, spin: 0, slow: 0, rocket: 0, shield: 0, safe: 0,
  y: 0, vy: 0, air: 0, trick: 0, fall: 0, can: null, lock: false, was: false,
  item: null, roll: 0, off: false, boxT: {}, padT: 0, bumpT: 0, fin: false,
  stats: { wall: 0, off: 0, drift: 0, boxes: 0, turbo: 0, hurt: 0, trick: 0, fall: 0 },
});

// ev(nombre) avisa de cosas que suenan o se ven
export function stepKart(k, input, dt, T, now, mult = 1, ev = () => {}, gas = 1, brake = false) {
  for (const t of ['boost', 'spin', 'slow', 'rocket', 'shield', 'safe', 'padT', 'bumpT']) if (k[t] > 0) k[t] = Math.max(0, k[t] - dt);
  const kp = kap(T, k.s), auto = k.rocket > 0 || k.fin;
  if (k.spin > 0) input = 0;
  if (auto) { input = 0; gas = 1; brake = false; }
  // Caída a un hueco: vuelves al otro lado
  if (k.fall > 0) { k.fall -= dt; k.vy -= G * 1.4 * dt; k.y += k.vy * dt; k.v *= 1 - dt; k.s += k.v * dt; if (k.fall <= 0) { const g = T.gaps.find(g => mod(k.s - g.a + 25, T.L) < g.b - g.a + 50) || { b: k.s }; k.s += mod(g.b + 5 - k.s + T.L / 2, T.L) - T.L / 2; k.d = 0; k.h = 0; k.v = 9; k.y = 4; k.vy = 0; k.air = 0.01; k.fall = 0; k.safe = 2; ev('back'); } return; }
  // Vuelo desde la botella de cava
  const C = T.cannon;
  if (C && !k.can && k.v > 2 && k.y < 3 && mod(k.s - C.a, T.L) < 3) { k.can = { s: k.s, d: k.d, y: k.y }; k.drift = 0; k.spin = 0; ev('cannon'); }
  if (k.can) { const len = C.b - C.a, u = Math.min(1, (k.s - k.can.s) / len), e = r => 1 - Math.exp(-dt * r); k.v += (56 * Q - k.v) * e(3 * Q); k.s += k.v * dt; k.d += (0 - k.d) * e(2.5) + input * dt * 5; k.d = Math.max(-6, Math.min(6, k.d)); k.h += (input * 0.25 - k.h) * e(6); k.y = Math.sin(Math.PI * Math.pow(u, 0.85)) * C.h; k.air = 1; k.was = brake; if (u >= 1) { k.can = null; k.y = 0; k.vy = 0; k.air = 0; boost(k, 1.1); ev('land'); } return; }
  // En el aire, el botón de freno hace un truco que da turbo al caer
  const press = brake && !k.was; k.was = brake;
  if (k.y > 0.5 && k.air && press && !k.trick && !k.spin) { k.trick = 1; k.lock = true; k.stats.trick++; ev('trick'); }
  if (!brake) k.lock = false; if (k.lock || k.air) brake = false;
  if (gas < 0 && k.v > 0.5) brake = true; // hacia atrás: primero frena y luego da marcha atrás
  k.st += (input - k.st) * Math.min(1, dt * 15);

  // Derrape: acelerando y girando, mantén el freno. El joystick abre o cierra la curva; al soltar el freno, miniturbo.
  if (!k.drift && brake && gas > 0 && Math.abs(input) > 0.15 && k.v > 11 && !k.spin && !k.off && !k.air) { k.drift = Math.sign(input); k.charge = 0; ev('drift'); }
  if (k.drift) {
    if (!k.ayuda && k.charge < 0.45 && input * k.drift < -0.35) { k.drift = -k.drift; k.charge = 0; } // recién empezado, aún puedes cambiar de lado
    const before = k.charge; k.charge += dt * (0.7 + 0.45 * Math.abs(input)); k.stats.drift += dt;
    if (before < 0.6 && k.charge >= 0.6) ev('spark1');
    if (before < 1.5 && k.charge >= 1.5) ev('spark2');
    if (!brake || gas <= 0 || k.spin || k.air || k.v < 9) {
      if (k.charge > 0.6 && gas > 0 && !k.spin) { boost(k, k.charge > 1.5 ? 1.35 : 0.75); ev('mini'); }
      k.drift = 0; k.charge = 0; if (gas > 0) k.lock = brake;
    }
    if (gas > 0) brake = false;
  }
  if (brake && gas > 0 && Math.abs(input) > 0.15 && !k.drift) brake = k.v > 13; // girando y acelerando nunca te deja clavado

  // Velocidad
  k.off = !k.air && Math.abs(k.d) > ROAD + 0.4;
  let top = VMAX * mult;
  if (k.rocket > 0) top *= 1.6; else if (k.boost > 0) top *= 1.36;
  else { if (k.off) top *= 0.62; if (k.drift) top *= 0.97; else if (!k.ayuda && !k.air) top *= 1 - (T.agarre ? 0.17 : 0.06) * Math.max(0, Math.abs(k.st) - 0.35) / 0.65; } // girar a tope sin derrapar frena
  if (k.slow > 0 && !k.rocket) top *= 0.62;
  if (k.fin) top = VMAX * 0.62;
  const push = k.boost > 0 || k.rocket > 0;
  if (!push && !k.fin) top *= Math.max(0, gas);
  if (k.spin > 0) k.v += (Math.min(3, Math.max(0, k.v)) - k.v) * Math.min(1, dt * 4);
  else if (brake && !k.rocket) { k.boost = 0; k.v = k.v > 0 ? Math.max(0, k.v - 40 * Q * Q * dt) : Math.min(0, k.v + 40 * Q * Q * dt); }
  else if (gas < 0) k.v = Math.max(-9 * Q * Math.min(1, -gas * 1.2), k.v - 15 * Q * Q * dt);
  else if (k.v < 0) k.v = Math.min(0, k.v + (gas > 0 ? 34 : 14) * Q * Q * dt);
  else if (k.v < top) k.v = Math.min(top, k.v + (push ? 46 : 17) * Q * Q * dt);
  else k.v = Math.max(top, k.v - (k.air ? 1 : gas > 0.05 || push ? 20 : 11) * Q * Q * dt);
  if (k.off) k.stats.off += dt;

  // Dirección. El kart solo gira si giras tú: ni sigue la curva ni se endereza solo. k.ayuda es para los bots, que sí llevan guía
  const ds = k.v * Math.cos(k.h) / Math.max(0.35, 1 - k.d * kp) * dt;
  if (auto) { k.h += (-k.d * 0.05 - k.h) * Math.min(1, dt * 5 * Q); }
  else {
    const grip = Math.max(-0.7, Math.min(1, k.v / 12 / Q)), roll = Math.min(1, Math.abs(k.v) / 9 / Q);
    // En los circuitos con agarre, a fondo no se toma una esquina: hay que derrapar o levantar el pie
    const A = T.agarre, rp = Math.max(0, Math.min(1, (k.v / VMAX - 0.55) / 0.45)), ay = !k.ayuda ? 0 : A ? 0.5 - 0.36 * Math.max(0, Math.min(1, (Math.abs(kp) - 0.02) / 0.025)) : 0.5;
    const cu = Math.max(-1, Math.min(1, k.st * k.drift)), turn = k.drift ? k.drift * (k.ayuda ? (A ? 1.08 + 0.72 * cu : 0.7 + 0.6 * cu) : A ? 1.1 + 0.9 * cu : 0.9 + 0.8 * cu) : k.st * (k.ayuda ? (A ? 1.45 - 0.42 * rp : 1.45) : A ? 1.6 - 0.35 * rp : 1.6);
    k.h += turn * grip * Q * dt * (k.air ? 0.45 : 1) - kp * ds * (1 - ay);
    if (k.ayuda) k.h -= k.h * Q * dt * roll * (k.drift ? 0.15 : 2.8 - 2.4 * Math.min(1, Math.abs(input) * 2.5));
  }
  const tope = k.ayuda || auto ? 0.95 : 1.5; k.h = Math.max(-tope, Math.min(tope, k.h));
  k.d += k.v * Math.sin(k.h) * dt;
  if (Math.abs(k.d) > EDGE) {
    const sg = Math.sign(k.d); k.d = sg * EDGE;
    if (!k.ayuda && !auto && k.h * sg > 0) {
      // Contra la valla: roza, pierde velocidad según lo de frente que vaya y se despega poco a poco, sin girar de golpe
      const fr = Math.sin(k.h * sg); if (!k.bumpT && fr > 0.12) { k.v *= 1 - 0.45 * fr; k.stats.wall++; k.bumpT = 0.6; ev('wall'); }
      k.v *= 1 - Math.min(0.9, fr * 2.2 * dt); k.h -= sg * Math.min(k.h * sg + 0.05, dt * (1.6 + 1.6 * fr));
    } else if (k.h * sg > 0) { if (!k.bumpT && k.h * sg > 0.12) { k.v *= 0.72; k.stats.wall++; k.bumpT = 0.6; ev('wall'); } k.h = -sg * 0.1; }
  }
  const s0 = k.s; k.s = Math.max(-32, k.s + ds);

  // Rampas, saltos y huecos
  const rp = rampAt(T, k.s, k.d);
  if (k.air) {
    k.vy -= G * dt; k.y += k.vy * dt;
    const fl = rp ? rp.y : 0; if (k.y <= fl && k.vy < 0) { if (!rp && T.inGap(k.s)) { drop(k, ev); return; } k.y = fl; k.vy = 0; k.air = 0; if (k.trick) { boost(k, 1); k.trick = 0; ev('perfect'); } else ev('land'); }
  } else if (rp) { k.y = rp.y; k.on = rp.r; }
  else if (k.on) { // sale por el borde de la rampa
    const r = k.on; k.on = null; if (ds > 0 && k.v > (r.big ? 7 : 9) && k.y > r.h * 0.45) { k.air = 1; k.vy = r.big ? 9.6 * Q : 3.4 * Q + k.v * 0.17; if (r.big) k.v = Math.max(k.v, 25 * Q); k.drift = 0; k.charge = 0; ev('jump'); } else { k.air = 1; k.vy = 0; } }
  else if (T.inGap(k.s)) { drop(k, ev); return; }
  // Obstáculos en movimiento
  for (const o of T.obst) { const g = mod(k.s - o.s + 6, T.L) - 6; if (Math.abs(g) < o.r + 1.1) { obstAt(o, now, OB); if (Math.abs(k.d - OB.d) < o.r + 0.7 && k.y < OB.y + o.r * 2 && OB.y < k.y + 2) { const h = hurt(k); if (h) ev(h === 'ok' ? 'smash' : 'saved'); } } }
  if (k.fin || k.y > 1.6) return;

  // Flechas de turbo y regalos
  const hits = (os, len) => { const r = mod(os - s0 + len, T.L); return r < ds + 2 * len; };
  if (!k.padT) for (const p of T.pads) if (Math.abs(k.d - p.d) < 2.7 && hits(p.s, 1.8)) { boost(k, 0.95); k.padT = 1; k.stats.turbo++; ev('pad'); break; }
  T.boxes.forEach((b, i) => {
    if (Math.abs(k.d - b.d) < 1.75 && hits(b.s, 1.3) && !(k.boxT[i] > now)) {
      k.boxT[i] = now + 3500; k.stats.boxes++; ev('box');
      if (!k.item && !k.roll) k.roll = now + 1100;
    }
  });
}
function drop(k, ev) { k.fall = 1.25; k.vy = Math.min(0, k.vy); k.air = 1; k.drift = 0; k.boost = 0; k.rocket = 0; k.trick = 0; k.stats.fall++; ev('fall'); }
export const boost = (k, t) => { k.boost = Math.max(k.boost, t); };
export const flags = k => (k.boost > 0 ? F.BOOST : 0) | (k.shield > 0 ? F.SHIELD : 0) | (k.spin > 0 ? F.SPIN : 0) | (k.drift < 0 ? F.DRIFTL : k.drift > 0 ? F.DRIFTR : 0)
  | (k.fin ? F.FIN : 0) | (k.off ? F.OFF : 0) | (k.rocket > 0 ? F.ROCKET : 0) | (k.slow > 0 ? F.SLOW : 0) | (k.trick ? F.TRICK : 0);

// Golpe recibido. Devuelve 'ok' si te da, 'shield' si lo para la burbuja, null si eres inmune.
export function hurt(k) {
  if (k.rocket > 0 || k.safe > 0 || k.fin || k.can || k.fall > 0) return null;
  if (k.shield > 0) { k.shield = 0; k.safe = 0.8; return 'shield'; }
  k.spin = 1.15; k.safe = 2.6; k.boost = 0; k.drift = 0; k.charge = 0; k.stats.hurt++; return 'ok';
}
// Ventaja para quien va detrás, hasta un 9 %
export const rubber = (gapToLeader, isLeader) => isLeader ? 0.985 : 1 + Math.min(0.09, Math.max(0, gapToLeader - 8) / 900);
