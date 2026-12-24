export const ITEMS = {
  cava:     { name: 'Descorche', hint: '¡Turbo!' },
  uva:      { name: 'Uva teledirigida', hint: 'Va a por quien tengas delante' },
  turron:   { name: 'Turrón blando', hint: 'Déjalo en la pista' },
  confeti:  { name: 'Confeti', hint: 'Ciega a quien vaya delante' },
  burbuja:  { name: 'Burbuja', hint: 'Te protege de un golpe' },
  campana:  { name: 'Campanada', hint: 'Frena a quien vaya delante' },
  cohete:   { name: 'Cohete', hint: 'Agárrate' },
};
// Cuanto más atrás vas, mejores objetos te tocan (f: 0 = primero, 1 = último)
const W = {
  cava:    f => 2 + 2*f,
  uva:     f => f < 0.02 ? 0 : 2.6,
  turron:  f => 3.2 * (1 - f) + 0.2,
  confeti: f => f < 0.02 ? 0 : 1.6 * (1 - Math.abs(f - 0.5)),
  burbuja: f => 2.4 * (1 - f) + 0.4,
  campana: f => f > 0.6 ? 0.9 : 0,
  cohete:  f => f > 0.7 ? 2.6 * f : 0,
};
export function rollItem(f, rnd = Math.random) {
  const e = Object.entries(W).map(([k, w]) => [k, w(f)]); let r = rnd() * e.reduce((a, x) => a + x[1], 0);
  for (const [k, w] of e) { r -= w; if (r <= 0 && w) return k; } return 'cava';
}
