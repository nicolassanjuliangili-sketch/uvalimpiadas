// Todo lo que debe cumplirse antes de juntar un cambio: npm run comprobar
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';

const FILES = ['host.css', 'host.js', 'host.en.js', 'player.css', 'player.js', 'player.en.js'].map((f) => 'public/build/' + f);
const huella = () => FILES.map((f) => (existsSync(f) ? createHash('sha256').update(readFileSync(f)).digest('hex') : '')).join();
const fin = (m) => {
  console.error('\nFALLA: ' + m);
  process.exit(1);
};

const antes = huella();
const m = spawnSync(process.execPath, ['build.mjs', '--estricto'], { stdio: 'inherit' });
rmSync('public/build/demo.js', { force: true });
rmSync('public/build/demo.css', { force: true });
if (m.status === 2) fin('hay textos sin traducir al inglés: añádelos en src/i18n/en.ui.js');
if (m.status) fin('el juego no se monta');
for (const [a, b] of [['preguntas', 'preguntas.en'], ['prices', 'precios.en']]) if ((await import(`../src/shared/${a}.js`)).RAW.length !== (await import(`../src/i18n/${b}.js`)).default.length) fin(`src/i18n/${b}.js no tiene las mismas líneas que src/shared/${a}.js`);
if (antes !== huella()) fin('public/build no estaba al día. Ya está montado de nuevo: súbelo con el commit y repite');
console.log('bien  public/build está al día');

// Todas las hojas de estilo acaban juntas: dos archivos no pueden usar el mismo nombre para animaciones o variables registradas
const vistos = {};
for (const f of readdirSync('src/client').filter((x) => x.endsWith('.css') && x !== 'demo.css')) {
  const c = readFileSync('src/client/' + f, 'utf8');
  for (const [, k, v] of c.matchAll(/@keyframes ([\w-]+)\s*(\{(?:[^{}]|\{[^{}]*\})*\})/g)) if (((vistos[k] ||= v) !== v)) fin(`dos animaciones distintas se llaman «${k}» (${f})`);
  for (const [, k] of c.matchAll(/@property (--[\w-]+)/g)) if (readdirSync('src/client').some((g) => g !== f && /\.css$/.test(g) && new RegExp(k + '\\s*:').test(readFileSync('src/client/' + g, 'utf8')))) fin(`la variable ${k} de ${f} ya la usa otro archivo`);
}
console.log('bien  los estilos no se pisan entre juegos');

for (const f of ['trivia', 'mates']) if (spawnSync(process.execPath, [`test/${f}.mjs`, '--banco'], { stdio: 'inherit' }).status) fin(`las reglas de test/${f}.mjs`);

const W = spawn('npx', ['wrangler', 'dev', '--port', '8787', '--ip', '127.0.0.1'], { stdio: 'ignore', detached: true });
const cerrar = () => {
  try {
    process.kill(-W.pid);
  } catch {}
};
process.on('exit', cerrar);
let ok = false;
for (let i = 0; i < 60 && !ok; i++) {
  await new Promise((r) => setTimeout(r, 500));
  ok = await fetch('http://127.0.0.1:8787/solo').then((r) => r.ok, () => false);
}
if (!ok) fin('la web no arranca en local');
const t = spawnSync(process.execPath, ['test/paint.mjs', '25'], { stdio: 'inherit', timeout: 120000 });
if (t.status) fin('la guerra de pintura con 20 invitados');
console.log('\nTodo bien');
process.exit(0);
