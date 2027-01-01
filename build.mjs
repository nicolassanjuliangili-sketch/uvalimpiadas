import { build } from 'esbuild'; import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'; import { traduce } from './src/i18n/traduce.mjs';
// Lista de lo que descarga la guerra de pintura, para poder traerlo por adelantado
const real = readdirSync('public/real', { recursive: true }).map(String).filter((f) => /\.(webp|glb)$/.test(f)).map((f) => f.replaceAll('\\', '/')).sort();
const only = process.argv.slice(2).find(a => a[0] !== '-'); const o = { bundle: true, minify: true, format: 'esm', target: ['es2022', 'safari16'], loader: { '.woff2': 'dataurl', '.woff': 'empty' }, outdir: 'public/build', logLevel: 'warning', legalComments: 'none', define: { __REAL__: JSON.stringify(real), __EN__: 'false' } };
const entradas = ['player', 'host', 'demo'].filter(n => (!only || only === n) && existsSync(`src/client/${n}.js`));
await build({ ...o, entryPoints: entradas.map(n => `src/client/${n}.js`) });
// ¡Vaya guasa! lleva los dos idiomas en el mismo archivo (src/guasa)
if (!only) await build({ ...o, entryPoints: { 'guasa-tele': 'src/guasa/tele.js', 'guasa-movil': 'src/guasa/movil.js' } });
// La versión en inglés es el mismo código con los textos de src/i18n
const D = { ...(await import('./src/i18n/en.sala.js')).default, ...(await import('./src/i18n/en.ui.js')).default }, vistos = new Set(), faltan = new Map();
// Los archivos que montan escenarios no se tocan: ahí las palabras son nombres internos
const DATOS = /shared[\\/](preguntas|prices|photos|geo)\.js$/, MUNDO = /[\\/](plano|cobertura|modelos|luz|mundo|runworld|flyworld|calles|atrezo|objetos|barrio|lisieux|ambiente|activos|escenario)\.js$/, ingles = { name: 'ingles', setup(b) { b.onLoad({ filter: /[\\/]src[\\/](client|shared)[\\/][^\\/]+\.js$/ }, a => { const s = readFileSync(a.path, 'utf8'); if (MUNDO.test(a.path)) return { contents: s, loader: 'js' }; return { contents: traduce(s, D, vistos, (k, html) => { if (!DATOS.test(a.path) && sospechoso(k, html)) faltan.set(k, a.path.split(/[\\/]/).pop()); }), loader: 'js' }; }); } };
// Lo que parece un texto en español y no una clave, un selector o un sombreador
const sospechoso = (k, html) => !k.startsWith('La luz no es de este plano') && k.length < 260 && !/gl_|vec\d|float |uniform|varying|[;=]\s|#include|^[.#][\w-]+|px\b|void |\\n/.test(k) && (html ? /[a-záéíóúñ]{3}/i.test(k) && !/^[a-z]+$/.test(k) : /[áéíóúñ¡¿]/.test(k) || /^[A-ZÁÉÍÓÚ]?[a-záéíóúñ]+( [a-záéíóúñ{}.,:]+)+$/.test(k) && /\b(el|la|los|las|un|una|de|en|y|que|no|te|se|por|con|tu|para|ha|son|al)\b/i.test(k));
const r = await build({ ...o, define: { ...o.define, __EN__: 'true' }, entryPoints: entradas.filter(n => n !== 'demo').map(n => `src/client/${n}.js`), inject: ['src/i18n/ingles.js'], entryNames: '[name].en', plugins: [ingles], write: false });
for (const f of r.outputFiles) if (f.path.endsWith('.js')) writeFileSync(f.path, f.text);
if (faltan.size) { console.log(`\nSin traducir al inglés (${faltan.size}); añádelo en src/i18n/en.ui.js:`); for (const [k, f] of faltan) console.log(`  ${f}: ${k}`); if (process.argv.includes('--estricto')) process.exit(2); }
if (process.argv.includes('--sobra')) console.log('Ya no se usan:', Object.keys(D).filter(k => !vistos.has(k)).join(' | '));
console.log('Listo');
