import { Room } from './room.js';
import { photoURL } from '../shared/geo.js'; import { thingURL } from '../shared/price.js';
export { Room };
const ABC = 'BCDFGHJKLMNPRSTVWXZ';
const code = () => [...crypto.getRandomValues(new Uint8Array(4))].map(b => ABC[b % ABC.length]).join('');
const json = (o, status = 200) => Response.json(o, { status, headers: { 'cache-control': 'no-store' } });

// Fotos de lugares y de cosas (Wikimedia Commons, Open Food Facts), servidas desde aquí y guardadas en caché; si fallan, el móvil va directo al original
async function photo(src) {
  if (!src) return new Response('', { status: 404 });
  try { const r = await fetch(src, { headers: { 'user-agent': 'Uvalimpiadas/1.0 (https://github.com/nicolassanjuliangili-sketch/uvalimpiadas)' }, cf: { cacheEverything: true, cacheTtlByStatus: { '200-299': 2592000, '400-599': 0 } } }); if (r.ok) return new Response(r.body, { headers: { 'content-type': r.headers.get('content-type') || 'image/jpeg', 'cache-control': 'public, max-age=2592000, immutable' } }); } catch {}
  return Response.redirect(src, 302);
}
export default {
  async fetch(req, env) {
    const u = new URL(req.url), g = u.pathname.match(/^\/api\/geo\/([a-z0-9]+)\/(1920|3840|0)$/); if (g) return photo(photoURL(g[1], +g[2]));
    const f = u.pathname.match(/^\/api\/foto\/([a-z0-9]+)\/(500|960)$/); if (f) return photo(thingURL(f[1], +f[2]));
    const h = u.pathname.match(/^\/api\/hits\/(?:rooms|r\/([A-Z]{4})\/(?:ws|photo))$/); // Uvahits
    if (h?.[1]) return env.ROOM.get(env.ROOM.idFromName('hits:' + h[1])).fetch(req);
    if (h) {
      if (req.method !== 'POST') return json({ error: 'método' }, 405);
      const token = crypto.randomUUID(); let oidas = []; try { const b = await req.json(); if (Array.isArray(b.oidas)) oidas = b.oidas.slice(-300); } catch {}
      for (let i = 0; i < 6; i++) { const c = code(); if (await env.ROOM.get(env.ROOM.idFromName('hits:' + c)).creaHits(c, token, oidas)) return json({ code: c, token }); }
      return json({ error: 'No se pudo crear la sala' }, 500);
    }
    const m = u.pathname.match(/^\/api\/(?:rooms|r\/([A-Z]{4})\/(ws|photo))$/);
    if (!m) return env.ASSETS.fetch(req);
    if (!m[1]) {
      if (req.method !== 'POST') return json({ error: 'método' }, 405);
      const token = crypto.randomUUID(); let seen = []; try { const b = await req.json(); if (Array.isArray(b.seen)) seen = b.seen.filter(k => typeof k === 'string' && k.length < 20).slice(-640); } catch {}
      for (let i = 0; i < 6; i++) { const c = code(); if (await env.ROOM.get(env.ROOM.idFromName(c)).create(c, token, seen)) return json({ code: c, token }); }
      return json({ error: 'No se pudo crear la sala' }, 500);
    }
    return env.ROOM.get(env.ROOM.idFromName(m[1])).fetch(req);
  },
};
