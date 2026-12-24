import { build } from 'esbuild'; import { existsSync } from 'node:fs';
const only = process.argv[2]; const o = { bundle: true, minify: true, format: 'esm', target: ['es2022', 'safari16'], loader: { '.woff2': 'dataurl', '.woff': 'empty' }, outdir: 'public/build', logLevel: 'warning', legalComments: 'none' };
await build({ ...o, entryPoints: ['player', 'host', 'demo'].filter(n => (!only || only === n) && existsSync(`src/client/${n}.js`)).map(n => `src/client/${n}.js`) }); console.log('Listo');
