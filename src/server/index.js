import { Room } from './room.js';
export { Room };
const ABC = 'BCDFGHJKLMNPRSTVWXZ';
const code = () => [...crypto.getRandomValues(new Uint8Array(4))].map(b => ABC[b % ABC.length]).join('');
const json = (o, status = 200) => Response.json(o, { status, headers: { 'cache-control': 'no-store' } });

export default {
  async fetch(req, env) {
    const u = new URL(req.url), m = u.pathname.match(/^\/api\/(?:rooms|r\/([A-Z]{4})\/(ws|photo))$/);
    if (!m) return env.ASSETS.fetch(req);
    if (!m[1]) {
      if (req.method !== 'POST') return json({ error: 'método' }, 405);
      const token = crypto.randomUUID();
      for (let i = 0; i < 6; i++) { const c = code(); if (await env.ROOM.get(env.ROOM.idFromName(c)).create(c, token)) return json({ code: c, token }); }
      return json({ error: 'No se pudo crear la sala' }, 500);
    }
    return env.ROOM.get(env.ROOM.idFromName(m[1])).fetch(req);
  },
};
