// ¡Vaya guasa! usa el mismo Durable Object que las olimpiadas: una sala es de un juego o del otro, nunca de los dos
import { Guasa } from '../guasa/nucleo.js';
const DIA = 864e5;

export const conGuasa = Base => class extends Base {
  constructor(ctx, env) { super(ctx, env); this.G = null; ctx.blockConcurrencyWhile(async () => { const S = await ctx.storage.get('guasa'); if (S) this.monta(S); }); }
  monta(S) {
    this.G = new Guasa(S, { cambia: fase => this.cambia(fase), avisa: (q, id) => { if (q === 'fuera') this.fuera(id); } });
    const on = new Set(this.ctx.getWebSockets().map(w => this.att(w).id)); for (const p of this.G.ps) if (!p.bot) { if (p.on && !on.has(p.id)) p.left = Date.now(); p.on = on.has(p.id); } this.reloj();
  }
  async create(code, token, seen) { return this.G ? false : super.create(code, token, seen); }
  async creaGuasa(code, token) { if (this.S || this.G) return false; this.monta(Guasa.nueva(code, token)); await this.ctx.storage.put('guasa', this.G.S); await this.ctx.storage.setAlarm(Date.now() + DIA); return true; }
  async alarm() { clearInterval(this.gv); this.G = null; return super.alarm(); }
  reloj() { const a = this.G?.activo(); if (a && !this.gv) this.gv = setInterval(() => { try { this.G.tick(); } catch (e) { console.error('guasa', e); } }, 400); else if (!a && this.gv) { clearInterval(this.gv); this.gv = null; } }
  manda(ws, m) { try { ws.send(typeof m === 'string' ? m : JSON.stringify(m)); } catch {} }
  ve(ws) { const a = this.att(ws); if (a.host) this.manda(ws, this.G.tele()); else if (a.id && this.G.S.players[a.id]) this.manda(ws, this.G.movil(a.id)); }
  guardaG() { this.ctx.storage.put('guasa', this.G.S).catch(e => console.error('guardar', e)); }
  // Cambio de fase: pantalla nueva para todos. Si no, a la tele solo le llega quién ha terminado
  cambia(fase) {
    this.guardaG(); this.reloj(); const ws = this.ctx.getWebSockets();
    if (fase) return ws.forEach(w => this.ve(w)); const s = JSON.stringify({ t: 'van', key: this.G.S.key, l: this.G.listos() }); ws.forEach(w => this.att(w).host && this.manda(w, s));
  }
  fuera(id) { this.ctx.storage.delete('ph:' + id); for (const w of this.ctx.getWebSockets()) if (this.att(w).id === id) { w.serializeAttachment({}); this.manda(w, { t: 'fuera' }); } }

  async fetch(req) {
    const u = new URL(req.url), g = u.searchParams.get('g') === '1';
    if (!this.G) return g ? new Response('No existe esa sala', { status: 404 }) : super.fetch(req);
    if (u.pathname.endsWith('/photo')) return this.foto(req, u);
    if (!g) return new Response('No existe esa sala', { status: 404 });
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('ws', { status: 426 });
    const [a, b] = Object.values(new WebSocketPair()); this.ctx.acceptWebSocket(b);
    const host = u.searchParams.get('host') === this.G.S.token; b.serializeAttachment(host ? { host: true } : {}); this.manda(b, { t: 'hi', T: Date.now(), host }); if (host) this.ve(b);
    return new Response(null, { status: 101, webSocket: a });
  }
  async foto(req, u) {
    const p = this.G.S.players[u.searchParams.get('id')]; if (!p || p.bot) return new Response('', { status: 404 });
    if (req.method === 'PUT') {
      if (u.searchParams.get('k') !== p.token) return new Response('', { status: 403 });
      const b = new Uint8Array(await req.arrayBuffer()); if (b.length > 120000 || b[0] !== 0xff || b[1] !== 0xd8) return new Response('', { status: 400 });
      await this.ctx.storage.put('ph:' + p.id, b); p.ph = (p.ph || 0) + 1; this.cambia(true); return new Response('ok');
    }
    const b = await this.ctx.storage.get('ph:' + p.id); return b ? new Response(b, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=86400' } }) : new Response('', { status: 404 });
  }
  async webSocketMessage(ws, raw) {
    if (!this.G) return super.webSocketMessage(ws, raw); if (typeof raw !== 'string' || raw.length > 160000) return;
    let m; try { m = JSON.parse(raw); } catch { return; } if (!m || typeof m !== 'object') return;
    const A = this.att(ws), G = this.G, S = G.S;
    if (m.t === 'c') return this.manda(ws, { t: 'c', a: m.a, T: Date.now() });
    if (m.t === 'join') {
      let p = S.players[m.id]; if (!p || p.bot || p.token !== m.k) { if (m.back) return this.manda(ws, { t: 'nope' }); p = G.entra(crypto.randomUUID().replace(/-/g, '').slice(0, 10), crypto.randomUUID(), m); if (!p) return this.manda(ws, { t: 'full' }); }
      p.on = true; ws.serializeAttachment({ id: p.id }); this.manda(ws, { t: 'you', id: p.id, k: p.token }); return this.cambia(true);
    }
    if (m.t === 'cmd') { if (A.host || (A.id && A.id === G.vip() && ['empieza', 'sigue', 'otra'].includes(m.c))) { G.cmd(m); } return; }
    const p = S.players[A.id]; if (!p) return;
    if (m.t === 'look') { G.cara(p, m); if (m.noph) { p.ph = 0; this.ctx.storage.delete('ph:' + p.id); } return this.cambia(true); }
    if (m.t === 'r') { const q = G.responde(p.id, { i: m.i | 0, v: m.v, d: m.d ? 1 : 0, auto: m.auto }); if (!m.d) this.manda(ws, { t: 'r', i: m.i | 0, key: m.key, q: q || 'no' }); return; }
    if (m.t === 'v') { const q = G.vota(p.id, m.v); return this.manda(ws, { t: 'v', q: q || 'no' }); }
    if (m.t === 'e') { const t = Date.now(); if (t - (this.em?.[p.id] || 0) < 140) return; (this.em ||= {})[p.id] = t; const s = JSON.stringify({ t: 'e', e: Math.max(0, Math.min(5, m.e | 0)), id: p.id }); for (const w of this.ctx.getWebSockets()) if (this.att(w).host) this.manda(w, s); }
  }
  gone(ws) {
    if (!this.G) return super.gone(ws); const { id } = this.att(ws), p = this.G.S.players[id]; if (!p) return;
    if (!this.ctx.getWebSockets().some(w => w !== ws && w.readyState === 1 && this.att(w).id === id)) { p.on = false; p.left = Date.now(); this.cambia(true); }
  }
};
