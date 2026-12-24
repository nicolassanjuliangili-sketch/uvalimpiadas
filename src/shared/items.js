// kind: ayuda (verde), ataque (rojo) o trampa (naranja). verb: la palabra que se ve en el móvil.
export const ITEMS = {
  cava:     { verb: 'Turbo',   kind: 'ayuda',  hint: 'Sales disparado' },
  uva:      { verb: 'Disparo', kind: 'ataque', hint: 'Va solo a por quien tengas delante' },
  turron:   { verb: 'Trampa',  kind: 'trampa', hint: 'Deja turrón pegajoso detrás de ti' },
  confeti:  { verb: 'Cegar',   kind: 'ataque', hint: 'Tapa la pantalla a los de delante' },
  burbuja:  { verb: 'Escudo',  kind: 'ayuda',  hint: 'Para el próximo golpe' },
  campana:  { verb: 'Frenar',  kind: 'ataque', hint: 'Los de delante van a paso de caracol' },
  cohete:   { verb: 'Cohete',  kind: 'ayuda',  hint: 'Conduce solo y a toda velocidad' },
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
