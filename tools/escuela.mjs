// Trae el edificio desde el editor de planos. node tools/escuela.mjs CARPETA (la que contiene mapa/plano.json y juego/mundo.js)
import { readFileSync, writeFileSync } from 'node:fs';
const d = process.argv[2] || '..', r = v => +(+v).toFixed(2), P = JSON.parse(readFileSync(d + '/mapa/plano.json', 'utf8'));
// Solo medidas y nombres: las notas y las fotos se quedan en el editor
const plantas = P.plantas.filter(p => p.salas.length).map(p => ({ salas: p.salas.map(s => ({ n: s.n, x: r(s.x), y: r(s.y), w: r(s.w), d: r(s.d) })), puertas: p.puertas.map(q => ({ x: r(q.x), y: r(q.y), v: q.v ? 1 : 0, w: r(q.w) })) }));
writeFileSync('src/shared/plano.js', '// Generado con tools/escuela.mjs: no editar a mano\nexport const PLANTAS = ' + JSON.stringify(plantas).replaceAll('{"n"', '\n{"n"') + ';\n');
// mundo.js ya tiene cambios propios en este repositorio: solo se vuelve a copiar con «--mundo»
if (process.argv.includes('--mundo')) writeFileSync('src/client/mundo.js', '// Copia de juego/mundo.js hecha con tools/escuela.mjs: no editar a mano\n' + readFileSync(d + '/juego/mundo.js', 'utf8')); console.log('Listo');
