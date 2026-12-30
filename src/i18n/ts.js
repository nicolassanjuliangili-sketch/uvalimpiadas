// Traduce lo que llega de la sala ya escrito en español. En la versión en español no hace nada
import { EN } from '../shared/idioma.js'; import SALA from './en.sala.js';
const V = { 'obstáculo': 'obstacle', 'obstáculos': 'obstacles', acierto: 'right', aciertos: 'right', 'cuenta bien': 'sum right', 'cuentas bien': 'sums right', mancha: 'splat', manchas: 'splats' };
let R; const mk = () => Object.entries(SALA).filter(([k]) => /#|\{\}/.test(k)).map(([k, v]) => [RegExp('^' + k.split(/#|\{\}/).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+?)') + '$'), v, k.replace(/[#{}]/g, '').length]).sort((a, b) => b[2] - a[2]);
const num = s => s.replace(/\d[\d.,]*/g, n => n.replace(/[.,]/g, c => c === '.' ? ',' : '.'));
export const ts = s => { if (!EN || typeof s !== 'string') return s; if (SALA[s]) return SALA[s]; R ||= mk(); for (const [re, v] of R) { const m = s.match(re); if (m) { let i = 1; return num(v.replace(/#|\{\}/g, () => { const x = m[i++]; return SALA[x] || V[x] || (x.includes(' ') ? ts(x) : x); })); } } const m = s.match(/^(\S+) (.+)$/); return num(m && V[m[2]] ? `${m[1]} ${V[m[2]]}` : s); };
