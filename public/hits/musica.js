// Busca 30 segundos de cada canción en Deezer y, si no está, en iTunes. Son servicios abiertos: sin cuentas ni claves
import { IDS } from './ids.js';
let n = 0;
export function jsonp(url, ms = 8000) {
  return new Promise((ok, mal) => {
    const cb = '__hits' + ++n, s = document.createElement('script');
    const fin = (f, v) => { clearTimeout(t); delete window[cb]; window[cb] = () => {}; s.remove(); f(v); };
    const t = setTimeout(() => fin(mal, new Error('tarda demasiado')), ms);
    window[cb] = (d) => fin(ok, d); s.onerror = () => fin(mal, new Error('sin conexión'));
    s.src = url + (url.includes('?') ? '&' : '?') + 'callback=' + cb; document.head.append(s);
  });
}
const llano = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\$/g, 's').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '');
const raiz = (t) => llano(t.replace(/\(.*?\)/g, '').replace(/,? pt\..*/i, '')) || llano(t);
const MALAS = /karaoke|cover|tribute|made famous|originally|in the style|live|en vivo|en directo|remix|\bmix\b|instrumental|acoustic|sped up|slowed|demo|rehearsal|re-?record|8d|nightcore|lullaby|piano|edit\b.*\d{4}/i;
// Puntúa un resultado: 0 es que no vale
export function nota(c, titulo, artista, album = '') {
  const a = llano(c.a), A = llano(artista), t = raiz(c.t), T = llano(titulo);
  if (!(A.includes(a) || a.includes(A)) || !A) return 0;
  if (!T.includes(t)) return 0;
  const sinMio = titulo.replace(c.t, ''); let p = 10;
  if (MALAS.test(sinMio)) p -= 7; if (/live|karaoke|tribute|en vivo|remix/i.test(album) && !/live/i.test(c.t)) p -= 4;
  if (raiz(titulo) === t) p += 2;
  return Math.max(p, 0);
}
const mejor = (c, l) => l.map((r, i) => ({ r, p: nota(c, r.t, r.a, r.al) - i * .1 })).filter((x) => x.p > 4).sort((x, y) => y.p - x.p)[0]?.r;
const deDeezer = (d) => ({ id: d.id, t: d.title, a: d.artist?.name || '', al: d.album?.title || '', url: d.preview, foto: d.album?.cover_big || d.album?.cover_medium || '' });
export async function buscaDeezer(c) {
  for (const q of [`artist:"${c.a}" track:"${c.t.replace(/"/g, '')}"`, `${c.a} ${c.t}`]) {
    const d = await jsonp('https://api.deezer.com/search?output=jsonp&limit=15&q=' + encodeURIComponent(q));
    const m = mejor(c, (d.data || []).filter((x) => x.preview).map(deDeezer)); if (m) return m;
  }
}
async function buscaItunes(c) {
  const d = await jsonp('https://itunes.apple.com/search?media=music&entity=song&country=ES&limit=15&term=' + encodeURIComponent(c.a + ' ' + c.t));
  return mejor(c, (d.results || []).filter((x) => x.previewUrl).map((x) => ({ t: x.trackName, a: x.artistName, al: x.collectionName || '', url: x.previewUrl, foto: (x.artworkUrl100 || '').replace('100x100', '600x600') })));
}
const porId = async (c) => { const id = IDS[c.k]; if (!id) return; const d = await jsonp('https://api.deezer.com/track/' + id + '?output=jsonp'); return d.preview ? deDeezer(d) : undefined; };
// Los enlaces de Deezer caducan, así que se piden justo antes de sonar
export async function suena(c, sin = []) {
  for (const [n, f] of [['id', porId], ['deezer', buscaDeezer], ['itunes', buscaItunes]]) {
    if (sin.includes(n)) continue;
    try { const r = await f(c); if (r) return { ...r, de: n, ts: Date.now() }; } catch {}
  }
}
