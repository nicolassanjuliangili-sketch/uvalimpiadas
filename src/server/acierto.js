// Uvahits: decide si lo que alguien ha escrito en el móvil vale como título o como artista, aunque tenga faltas
import { LISTA } from '../../public/hits/canciones.js';
const llano = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/\$/g, 's').replace(/['’´`.!?¡¿"“”]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
const ART = /^(the|el|la|los|las) (?=.)/;
const junto = (s) => llano(s).replace(ART, '').replace(/\b(and|y|e|i)\b/g, '').replace(/ /g, '');
function lejos(a, b) { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p[b.length]; }
function igual(x, y, dentro = true, k = 0.24) {
  if (!x || !y) return false; if (x === y) return true; const n = y.length; if (n < 4) return false;
  if (lejos(x, y) <= (n < 6 ? 1 : Math.floor(n * k))) return true;
  return dentro && n >= 6 && x.length < n * 2.5 && x.includes(y); // Ha escrito de más, por ejemplo título y artista juntos
}
// Otras formas de decirlo que también valen
const TIT = {
  'Bizarrap|Quevedo: Bzrp Music Sessions, Vol. 52': ['Quédate', 'Quevedo', 'Bzrp 52', 'Session 52', 'Sesión 52'], 'Bizarrap|Shakira: Bzrp Music Sessions, Vol. 53': ['Shakira', 'Bzrp 53', 'Session 53', 'Sesión 53', 'Pa tipos como tú'],
  'John Denver|Take Me Home, Country Roads': ['Country Roads', 'Take Me Home'], 'ABBA|Gimme! Gimme! Gimme!': ['Gimme Gimme', 'A Man After Midnight'], 'Astrud Gilberto|The Girl from Ipanema': ['Garota de Ipanema', 'La chica de Ipanema'],
  'Las Ketchup|Aserejé': ['The Ketchup Song', 'Ketchup'], 'Irene Cara|Flashdance... What a Feeling': ['What a Feeling', 'Flashdance'], 'Bad Bunny|DtMF': ['Debí tirar más fotos'], 'Kaoma|Lambada': ['Chorando se foi'], 'Fugees|Killing Me Softly With His Song': ['Killing Me Softly'],
  'Vengaboys|We Like to Party!': ['Vengabus', 'Vengaboys are coming'], 'Joaquín Sabina|19 días y 500 noches': ['19 días'], 'Łzy|Agnieszka już dawno': ['Agnieszka', 'Agnieszka już dawno tutaj nie mieszka'], 'Radio Futura|Escuela de calor': ['Arde la calle'], 'Alejandro Sanz|Corazón partío': ['Corazón partido'],
  'Pink Floyd|Another Brick in the Wall, Pt. 2': ['Another Brick in the Wall', 'The Wall'], 'Lou Bega|Mambo No. 5': ['Mambo number five', 'Mambo 5', 'Mambo'], 'Earth, Wind & Fire|September': ['21st of September'], 'ROSÉ|APT.': ['Apateu', 'Apartment'], 'Dr. Dre|Still D.R.E.': ['Still Dre'], 'SNAP!|The Power': ['I Got the Power'],
  'Ivete Sangalo|Sorte grande': ['Poeira'], 'Gusttavo Lima|Balada': ['Balada boa', 'Tche tcherere'], 'O-Zone|Dragostea Din Tei': ['Numa numa', 'Ma ia hii'], 'Raffaella Carrà|Hay que venir al sur': ['Para hacer bien el amor'], 'Edyta Górniak|To nie ja': ['To nie ja byłam Ewą'],
};
const CON = { // También cantan
  'Uptown Funk': ['Bruno Mars'], 'Colgando en tus manos': ['Marta Sánchez'], 'La Tortura': ['Alejandro Sanz'], Chantaje: ['Maluma'], 'Con Altura': ['J Balvin', 'El Guincho'], TQG: ['Shakira'], STAY: ['Justin Bieber'], 'Crazy in Love': ['Jay-Z'], Despacito: ['Daddy Yankee'], 'One Kiss': ['Dua Lipa'], 'Cold Heart (PNAU Remix)': ['Dua Lipa'],
  'Under Pressure': ['David Bowie'], 'Die With A Smile': ['Bruno Mars'], 'APT.': ['Bruno Mars'], 'Danza Kuduro': ['Lucenzo'], 'Échame la culpa': ['Demi Lovato'], Tusa: ['Nicki Minaj'], 'Lo malo': ['Ana Guerra'], Shallow: ['Bradley Cooper'], 'La bicicleta': ['Shakira'], 'Taki Taki': ['Selena Gomez', 'Ozuna', 'Cardi B'], 'Get Lucky': ['Pharrell Williams', 'Pharrell'],
  'The Girl from Ipanema': ['Stan Getz', 'João Gilberto'], 'My Słowianie': ['Cleo'], 'Love the Way You Lie': ['Rihanna'], Umbrella: ['Jay-Z'], "(I've Had) The Time of My Life": ['Jennifer Warnes'], 'Classy 101': ['Young Miko'], 'Ojitos lindos': ['Bomba Estéreo'], 'DÁKITI': ['Jhay Cortez'], Smooth: ['Rob Thomas'], Apologize: ['OneRepublic'], 'Moves Like Jagger': ['Christina Aguilera'],
  'Quevedo: Bzrp Music Sessions, Vol. 52': ['Quevedo'], 'Shakira: Bzrp Music Sessions, Vol. 53': ['Shakira'], 'Empire State of Mind': ['Alicia Keys'], Golden: ['K-pop Demon Hunters', 'Huntrix'], Bailando: ['Gente de Zona', 'Descemer Bueno', 'Alaska'], 'Me colé en una fiesta': ['Ana Torroja'], 'Hips Don\'t Lie': ['Wyclef Jean'], 'What a Wonderful World': ['Armstrong'], 'Mi gente': ['Willy William'],
  'Duele el corazón': ['Wisin'], 'Wake Me Up': ['Aloe Blacc'], 'Somebody That I Used to Know': ['Kimbra'], 'La lista de la compra': ['María Jiménez'], 'A quién le importa': ['Alaska'], 'Ni tú ni nadie': ['Alaska'], 'Thrift Shop': ['Ryan Lewis'], Tamagotchi: ['Taco Hemingway', 'Quebonafide'], 'Początek': ['Dawid Podsiadło', 'Kortez', 'Krzysztof Zalewski'],
};
export function esTitulo(c, x) {
  const g = junto(x); if (!g) return false; const t = c.t.replace(/,? pt\..*$/i, '');
  const V = [t, t.replace(/\(.*?\)/g, ' '), ...[...t.matchAll(/\((.*?)\)/g)].map((m) => m[1]).filter((s) => s.length > 9 && !/remix/i.test(s)), ...(TIT[c.a + '|' + c.t] || [])].map(junto);
  if (V.includes(g)) return true; if (LISTA.some((o) => o.t !== c.t && junto(o.t.replace(/\(.*?\)/g, ' ')) === g)) return false; // Es el título de otra
  if (V.some((v) => igual(g, v))) return true;
  return V.slice(0, 2).some((v) => v.length > 8 && g.length >= v.length * 0.6 && g.length < v.length && lejos(g, v.slice(0, g.length)) <= 1); // Le falta el final
}
export function esArtista(c, x) {
  const g = junto(x); if (!g) return false; const todos = [c.a, ...(CON[c.t] || [])], V = todos.flatMap((a) => [a, ...a.split(/ & | y /)]).map(junto).filter((v) => v.length > 2);
  if (V.some((v) => igual(g, v, true, 0.3))) return true;
  return todos.some((a) => { const T = junto(a).length; return llano(a).split(' ').some((w) => w.length > 4 && w.length >= T * 0.4 && igual(g, w, false)); }); // «Elvis», «Bisbal», «Bowie»
}
