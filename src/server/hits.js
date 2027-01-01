// Sala de Uvahits (/hits): la tele pone la música y cada móvil escribe artista, canción y año, todos a la vez
import { LISTA } from '../../public/hits/canciones.js'; import { esTitulo, esArtista } from './acierto.js';
const MAX = 40, OYE = 45000, VISTA = 7000, TABLA = 8000, CUANTAS = 30;
// Puntos: lo que más vale es el artista, luego la canción y luego el año. El año se paga menos si es casi. Enviar pronto suma hasta la mitad más
const ART = 500, TIT = 300, ANO = [200, 120, 80, 40, 40, 40], PRISA = 0.5;
const DOBLES = ['XQueipo Round', 'Mompart Way']; // Cada cinco canciones, una; se van turnando
// De cada partida, el 85 % en inglés (juega gente inglesa), el 10 % en español y el 5 % en polaco. De las medias canciones decide el azar
const reparto = (n) => { const es = Math.round(n * 0.1), pl = Math.floor(n * 0.05 + Math.random()); return baraja([...Array(n)].map((_, i) => i < es ? 'es' : i < es + pl ? 'pl' : 'en')); };
const baraja = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const azar = (a) => a[Math.random() * a.length | 0];
const ano = (x) => { const n = parseInt(String(x).replace(/\D/g, ''), 10); return Number.isNaN(n) ? 0 : n < 100 ? n + (n > 40 ? 1900 : 2000) : n; };

export class Hits {
  constructor(ctx, X) { this.ctx = ctx; this.X = X; this.conecta(); this.arma(); }
  static nueva(code, token, oidas) { return { code, token, fase: 'sala', P: {}, set: { n: CUANTAS, ep: 0 }, oidas: oidas.filter((n) => Number.isInteger(n) && LISTA[n]).slice(-300), ronda: 0 }; }
  salva() { return this.ctx.storage.put('X', this.X); }
  att(w) { try { return w.deserializeAttachment() || {}; } catch { return {}; } }
  conecta(menos) { const on = new Set(this.ctx.getWebSockets().filter((w) => w !== menos && w.readyState === 1).map((w) => this.att(w).id)); for (const p of Object.values(this.X.P)) p.on = on.has(p.id); }
  async fetch(req) {
    const u = new URL(req.url); if (u.pathname.endsWith('/photo')) return this.foto(req, u);
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('ws', { status: 426 });
    const [a, b] = Object.values(new WebSocketPair()); this.ctx.acceptWebSocket(b);
    b.serializeAttachment(u.searchParams.get('host') === this.X.token ? { host: true } : {}); this.envia(b);
    return new Response(null, { status: 101, webSocket: a });
  }

  // La foto de cada uno se guarda en la sala y se borra con ella, al cabo de un día
  async foto(req, u) {
    const p = this.X.P[u.searchParams.get('id')]; if (!p) return new Response('', { status: 404 });
    if (req.method === 'PUT') {
      if (u.searchParams.get('k') !== p.token) return new Response('', { status: 403 });
      const b = new Uint8Array(await req.arrayBuffer()); if (b.length > 90000 || b[0] !== 0xff || b[1] !== 0xd8) return new Response('', { status: 400 });
      await this.ctx.storage.put('ph:' + p.id, b); p.ph = (p.ph || 0) + 1; this.todos(); return new Response('ok');
    }
    const b = await this.ctx.storage.get('ph:' + p.id);
    return b ? new Response(b, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=86400' } }) : new Response('', { status: 404 });
  }

  // ---------- Lo que ve cada uno ----------
  orden() { return Object.values(this.X.P).sort((a, b) => b.pts - a.pts || (b.plenos || 0) - (a.plenos || 0) || (a.ms || 0) - (b.ms || 0)); }
  envia(w) {
    const X = this.X, A = this.att(w), visto = ['vista', 'tabla', 'fin'].includes(X.fase), O = this.orden(), tot = { oye: OYE, vista: VISTA, tabla: TABLA }[X.fase];
    const R = { t: 'e', T: Date.now(), code: X.code, fase: X.fase, set: X.set, ronda: X.ronda, doble: X.doble || '', fin: X.fin || 0, tot, pausa: !!X.pausa };
    if (A.host) { R.host = true; if (X.n != null) R.n = X.n; R.P = O.map((p, i) => ({ id: p.id, name: p.name, ph: p.ph || 0, on: p.on, listo: p.listo, pts: p.pts, pos: i + 1, ...(visto ? { d: p.d, sube: p.antes ? p.antes - i - 1 : 0 } : {}) })); }
    else {
      const p = X.P[A.id], i = O.indexOf(p); R.yo = p ? { id: p.id, name: p.name, ph: p.ph || 0, pts: p.pts, listo: p.listo, ...(visto ? { d: p.d, pos: i + 1, sube: p.antes ? p.antes - i - 1 : 0 } : {}) } : null;
      if (visto) { R.n = X.n; R.hay = O.length; R.podio = O.slice(0, 3).map((q) => ({ id: q.id, name: q.name, ph: q.ph || 0, pts: q.pts })); if (i > 0) R.delante = [O[i - 1].name, O[i - 1].pts - p.pts]; }
    }
    try { w.send(JSON.stringify(R)); } catch {}
  }
  todos() { this.salva(); for (const w of this.ctx.getWebSockets()) this.envia(w); }
  // Solo la tele y quien ha tocado algo
  pocos(ws) { this.salva(); for (const w of this.ctx.getWebSockets()) if (w === ws || this.att(w).host || (ws && this.att(w).id === this.att(ws).id)) this.envia(w); }

  // ---------- Mensajes ----------
  msg(ws, raw) {
    if (typeof raw !== 'string' || raw.length > 2000) return; let m; try { m = JSON.parse(raw); } catch { return; } if (!m || typeof m !== 'object') return;
    const X = this.X, A = this.att(ws);
    if (m.t === 'entra') return this.entra(ws, m);
    if (A.host) return this.manda(m);
    const p = X.P[A.id]; if (!p) return;
    if (X.fase !== 'oye' || m.r !== X.ronda) return this.envia(ws);
    if (m.t === 'dice' && !p.listo) { // Lo que va escribiendo también cuenta si se acaba el tiempo, sin puntos por rapidez
      p.ta = String(m.ta || '').slice(0, 80); p.tt = String(m.tt || '').slice(0, 80); p.ty = String(m.ty || '').slice(0, 8); if (!m.fin) return; p.listo = true; p.tarda = Date.now() - X.t0; if (!this.mira()) this.pocos(ws); }
  }
  entra(ws, m) {
    const X = this.X; let p = typeof m.id === 'string' ? X.P[m.id] : null;
    if (!p || p.token !== m.k) {
      if (m.vuelve) return this.envia(ws);
      if (Object.keys(X.P).length >= MAX) return ws.send(JSON.stringify({ t: 'llena' }));
      const base = String(m.name || '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14) || 'Anónimo'; let name = base, i = 2;
      while (Object.values(X.P).some((q) => q.name.toLowerCase() === name.toLowerCase())) name = base.slice(0, 11) + ' ' + i++;
      const id = crypto.randomUUID().slice(0, 8); p = X.P[id] = { id, token: crypto.randomUUID(), name, pts: 0 };
    }
    ws.serializeAttachment({ id: p.id }); p.on = true; ws.send(JSON.stringify({ t: 'tu', id: p.id, k: p.token })); this.pocos(ws);
  }
  manda(m) {
    const X = this.X, quieta = X.fase === 'sala' || X.fase === 'fin';
    if (m.t === 'set' && quieta) { if ([0, 1, 2].includes(m.ep)) X.set.ep = m.ep; return this.todos(); }
    if (m.t === 'fuera' && X.P[m.id]) { delete X.P[m.id]; this.ctx.storage.delete('ph:' + m.id); for (const w of this.ctx.getWebSockets()) if (this.att(w).id === m.id) { w.serializeAttachment({}); w.send(JSON.stringify({ t: 'echado' })); } if (!this.mira()) this.todos(); return; }
    if (m.t === 'empieza' && quieta) {
      this.conecta(); for (const p of Object.values(X.P)) if (!p.on) delete X.P[p.id];
      if (!Object.keys(X.P).length) return this.todos();
      X.anos = []; X.idiomas = reparto(X.set.n); X.ronda = 0; for (const p of Object.values(X.P)) Object.assign(p, { pts: 0, plenos: 0, ms: 0, antes: 0 }); return this.otra();
    }
    if (m.t === 'vuelta' && X.fase !== 'sala') { X.fase = 'sala'; X.n = null; X.fin = 0; X.doble = ''; clearTimeout(this.to); for (const p of Object.values(X.P)) Object.assign(p, { pts: 0, d: null, listo: false }); return this.todos(); }
    if (m.r !== X.ronda) return;
    if (m.t === 'suena' && X.fase === 'carga') { X.fase = 'oye'; X.t0 = Date.now(); X.fin = X.t0 + OYE; this.arma(); return this.todos(); }
    if (m.t === 'salta' && (X.fase === 'carga' || X.fase === 'oye')) { X.ronda--; return this.otra(); }
    if (m.t === 'ver' && X.fase === 'oye') return this.ver();
    if (m.t === 'pausa' && X.fase === 'tabla') { X.pausa = !X.pausa; if (!X.pausa) X.fin = Date.now() + 3000; this.arma(); return this.todos(); }
    if (m.t === 'sigue' && (X.fase === 'vista' || X.fase === 'tabla')) return this.sigue();
  }

  // ---------- Canciones ----------
  // La que va a sonar: de un año que no haya salido en la partida, en el idioma que toca y sin repetir las de otras partidas
  saca() {
    const X = this.X, desde = [0, 1980, 2000][X.set.ep], o = new Set(X.oidas), an = new Set(X.anos); let L = LISTA.filter((c) => c.y >= desde);
    const filtra = (f) => { const q = L.filter(f); if (q.length) L = q; };
    const i = X.idiomas?.[Math.floor(X.ronda) - 1] || 'en'; let r;
    filtra((c) => c.i === i); filtra((c) => !an.has(c.y)); filtra((c) => !o.has(c.n)); filtra((c) => c.n !== X.n);
    const años = [...new Set(L.map((c) => c.y))], peso = años.map((y) => y < 1975 ? 0.5 : 1); r = Math.random() * peso.reduce((a, b) => a + b, 0); let y = años[0]; for (let j = 0; j < años.length; j++) { if ((r -= peso[j]) <= 0) { y = años[j]; break; } }
    const c = azar(L.filter((x) => x.y === y)); X.anos.push(c.y); return c.n;
  }
  // salto distingue cada canción aunque la anterior se haya saltado y la ronda sea la misma
  otra() {
    const X = this.X; clearTimeout(this.to); X.ronda = Math.floor(X.ronda) + 1 + (X.saltos = ((X.saltos || 0) + 1) % 900) / 1000; const r = Math.floor(X.ronda);
    X.doble = r % 5 ? '' : DOBLES[(r / 5 - 1) % 2]; X.pausa = false; X.fase = 'carga'; X.fin = 0; X.n = this.saca();
    for (const p of Object.values(X.P)) Object.assign(p, { ta: '', tt: '', ty: '', tarda: null, listo: false, d: null }); this.todos();
  }
  // Si ya han contestado todos los que están conectados, se descubre sin esperar al reloj
  mira() { const X = this.X; if (X.fase !== 'oye') return false; const L = Object.values(X.P).filter((p) => p.on); if (L.length && L.every((p) => p.listo)) { this.ver(); return true; } return false; }
  ver() {
    const X = this.X, c = LISTA[X.n], x = X.doble ? 2 : 1, r1 = Math.floor(X.ronda) === 1; this.orden().forEach((p, i) => { p.antes = r1 ? 0 : i + 1; }); X.oidas = [...X.oidas, X.n].slice(-300);
    for (const p of Object.values(X.P)) {
      let a = esArtista(c, p.ta), t = esTitulo(c, p.tt); if (!a && !t) { a = esArtista(c, p.tt); t = esTitulo(c, p.ta); } // Por si los escribe al revés
      const y = ano(p.ty), dif = Math.abs(y - c.y), d = { a: a ? ART : 0, t: t ? TIT : 0, y: y ? ANO[dif] || 0 : 0, dijo: y, x }; const b = d.a + d.t + d.y;
      d.r = p.listo ? Math.round(b * PRISA * Math.max(0, 1 - p.tarda / OYE) / 10) * 10 : 0; d.s = (b + d.r) * x; d.pleno = a && t && !dif; p.d = d; p.pts += d.s; if (d.pleno) p.plenos = (p.plenos || 0) + 1; p.ms = (p.ms || 0) + (p.listo ? p.tarda : OYE);
    }
    X.fase = 'vista'; X.fin = Date.now() + VISTA; this.arma(); this.todos();
  }
  sigue() {
    const X = this.X; if (X.fase === 'tabla') return this.otra();
    clearTimeout(this.to); X.pausa = false; if (Math.floor(X.ronda) >= X.set.n) { X.fase = 'fin'; X.fin = 0; } else { X.fase = 'tabla'; X.fin = Date.now() + TABLA; this.arma(); } this.todos();
  }
  arma() { clearTimeout(this.to); const X = this.X; if (!X.fin || X.pausa) return; const d = Math.max(0, X.fin - Date.now()); if (X.fase === 'oye') this.to = setTimeout(() => this.ver(), d + 600); if (X.fase === 'vista' || X.fase === 'tabla') this.to = setTimeout(() => this.sigue(), d); }
  adios(ws) { const id = this.att(ws).id; this.conecta(ws); if (id && !this.mira()) this.pocos(null); }
}
