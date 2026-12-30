import { build } from 'esbuild'; import { existsSync, readdirSync } from 'node:fs';
// Lista de lo que descarga la guerra de pintura, para poder traerlo por adelantado
const real = readdirSync('public/real', { recursive: true }).map(String).filter((f) => /\.(webp|glb)$/.test(f)).map((f) => f.replaceAll('\\', '/')).sort();
const only = process.argv[2]; const o = { bundle: true, minify: true, format: 'esm', target: ['es2022', 'safari16'], loader: { '.woff2': 'dataurl', '.woff': 'empty' }, outdir: 'public/build', logLevel: 'warning', legalComments: 'none', define: { __REAL__: JSON.stringify(real) } };
await build({ ...o, entryPoints: ['player', 'host', 'demo'].filter(n => (!only || only === n) && existsSync(`src/client/${n}.js`)).map(n => `src/client/${n}.js`) }); console.log('Listo');
