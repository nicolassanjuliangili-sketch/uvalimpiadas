// Física del kart. Igual para jugadores y bots.
import { ROAD, EDGE, kap, mod } from './track.js';
export const VMAX = 27;
export const F = { BOOST: 1, SHIELD: 2, SPIN: 4, DRIFTL: 8, DRIFTR: 16, FIN: 32, OFF: 64, ROCKET: 128, SLOW: 256 };

export const newKart = (s, d) => ({
  s, d, h: 0, v: 0, st: 0, drift: 0, hold: 0, charge: 0, boost: 0, spin: 0, slow: 0, rocket: 0, shield: 0, safe: 0,
  item: null, roll: 0, off: false, boxT: {}, padT: 0, bumpT: 0, fin: false,
  stats: { wall: 0, off: 0, drift: 0, boxes: 0, turbo: 0, hurt: 0 },
});

// ev(nombre) avisa de cosas que suenan o se ven
export function stepKart(k, input, dt, T, now, mult = 1, ev = () => {}, gas = 1, brake = false) {
  for (const t of ['boost', 'spin', 'slow', 'rocket', 'shield', 'safe', 'padT', 'bumpT']) if (k[t] > 0) k[t] = Math.max(0, k[t] - dt);
  const kp = kap(T, k.s), auto = k.rocket > 0 || k.fin;
  if (k.spin > 0) input = 0;
  if (auto) { input = 0; gas = 1; brake = false; }
  if (gas < 0 && k.v > 0.5) brake = true; // hacia atrás: primero frena y luego da marcha atrás
  k.st += (input - k.st) * Math.min(1, dt * 15);

  // Derrape: lleva el giro al tope y aguanta. Mientras dura, el dedo abre o cierra la curva; al soltar, miniturbo.
  const dir = Math.abs(input) > 0.84 && gas > 0 && !brake ? Math.sign(input) : 0;
  if (dir && dir === k.holdDir) k.hold += dt; else { k.hold = 0; k.holdDir = dir; }
  if (!k.drift && k.hold > 0.24 && k.v > 16 && !k.spin && !k.off) { k.drift = dir; k.charge = 0; ev('drift'); }
  if (k.drift) {
    const before = k.charge; k.charge += dt * (0.7 + 0.45 * Math.abs(input)); k.stats.drift += dt;
    if (before < 0.7 && k.charge >= 0.7) ev('spark1');
    if (before < 1.6 && k.charge >= 1.6) ev('spark2');
    if (input * k.drift < 0.16 || k.spin || k.off || brake) {
      if (k.charge > 0.7 && !k.spin && !k.off && !brake) { boost(k, k.charge > 1.6 ? 1.3 : 0.7); ev('mini'); }
      k.drift = 0; k.charge = 0; k.hold = 0;
    }
  }

  // Velocidad
  k.off = Math.abs(k.d) > ROAD + 0.4;
  let top = VMAX * mult;
  if (k.rocket > 0) top *= 1.6; else if (k.boost > 0) top *= 1.36;
  else { if (k.off) top *= 0.62; if (k.drift) top *= 0.985; }
  if (k.slow > 0 && !k.rocket) top *= 0.62;
  if (k.fin) top = VMAX * 0.62;
  const push = k.boost > 0 || k.rocket > 0;
  if (!push && !k.fin) top *= Math.max(0, gas);
  if (k.spin > 0) k.v += (Math.min(3, Math.max(0, k.v)) - k.v) * Math.min(1, dt * 4);
  else if (brake && !k.rocket) { k.boost = 0; k.v = k.v > 0 ? Math.max(0, k.v - 40 * dt) : Math.min(0, k.v + 40 * dt); }
  else if (gas < 0) k.v = Math.max(-9 * Math.min(1, -gas * 1.2), k.v - 15 * dt);
  else if (k.v < 0) k.v = Math.min(0, k.v + (gas > 0 ? 34 : 14) * dt);
  else if (k.v < top) k.v = Math.min(top, k.v + (push ? 46 : 17) * dt);
  else k.v = Math.max(top, k.v - (gas > 0.05 || push ? 20 : 11) * dt);
  if (k.off) k.stats.off += dt;

  // Dirección, con una ayuda suave que sigue parte de la curva
  const ds = k.v * Math.cos(k.h) / Math.max(0.35, 1 - k.d * kp) * dt;
  if (auto) { k.h += (-k.d * 0.05 - k.h) * Math.min(1, dt * 5); }
  else {
    const grip = Math.max(-0.7, Math.min(1, k.v / 12)), roll = Math.min(1, Math.abs(k.v) / 9);
    const turn = k.drift ? k.drift * (0.55 + 1.25 * Math.max(0, Math.min(1, k.st * k.drift))) : k.st * 1.45;
    k.h += turn * grip * dt - kp * ds * 0.5;
    k.h -= k.h * dt * roll * (k.drift ? 0.15 : 2.8 - 2.4 * Math.min(1, Math.abs(input) * 2.5));
  }
  k.h = Math.max(-0.95, Math.min(0.95, k.h));
  k.d += k.v * Math.sin(k.h) * dt;
  if (Math.abs(k.d) > EDGE) {
    const sg = Math.sign(k.d); k.d = sg * EDGE;
    if (k.h * sg > 0) { if (!k.bumpT && k.h * sg > 0.12) { k.v *= 0.72; k.stats.wall++; k.bumpT = 0.6; ev('wall'); } k.h = -sg * 0.1; }
  }
  const s0 = k.s; k.s = Math.max(-32, k.s + ds);
  if (k.fin) return;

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
export const boost = (k, t) => { k.boost = Math.max(k.boost, t); };
export const flags = k => (k.boost > 0 ? F.BOOST : 0) | (k.shield > 0 ? F.SHIELD : 0) | (k.spin > 0 ? F.SPIN : 0) | (k.drift < 0 ? F.DRIFTL : k.drift > 0 ? F.DRIFTR : 0)
  | (k.fin ? F.FIN : 0) | (k.off ? F.OFF : 0) | (k.rocket > 0 ? F.ROCKET : 0) | (k.slow > 0 ? F.SLOW : 0);

// Golpe recibido. Devuelve 'ok' si te da, 'shield' si lo para la burbuja, null si eres inmune.
export function hurt(k) {
  if (k.rocket > 0 || k.safe > 0 || k.fin) return null;
  if (k.shield > 0) { k.shield = 0; k.safe = 0.8; return 'shield'; }
  k.spin = 1.15; k.safe = 2.6; k.boost = 0; k.drift = 0; k.charge = 0; k.stats.hurt++; return 'ok';
}
// Ventaja para quien va detrás, hasta un 9 %
export const rubber = (gapToLeader, isLeader) => isLeader ? 0.985 : 1 + Math.min(0.09, Math.max(0, gapToLeader - 8) / 900);
