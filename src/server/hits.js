// Sala de Uvahits (/hits): la tele pone la música y cada móvil coloca la canción en su propia línea del tiempo, todos a la vez
import { LISTA } from '../../public/hits/canciones.js'; import { esTitulo, esArtista } from './acierto.js';
const DAY = 864e5, MAX = 40, OYE = 60000, VISTA = 12000, TRES = 6 /* las estrellas se cuentan por mitades: 6 son 3 */;
const PESO = { en: 0.4, es: 0.34, pl: 0.16, pt: 0.1 };
const baraja = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const azar = (a) => a[Math.random() * a.length | 0];
const cabe = (l, g, y) => (!g || LISTA[l[g - 1]].y <= y) && (g === l.length || y <= LISTA[l[g]].y);
const mete = (l, n) => { let g = l.findIndex((x) => LISTA[x].y > LISTA[n].y); if (g < 0) g = l.length; l.splice(g, 0, n); };

export class Hits {
  constructor(ctx, X) { this.ctx = ctx; this.X = X; this.conecta(); this.arma(); }
  static nueva(code, token, oidas) { return { code, token, fase: 'sala', P: {}, set: { meta: 10, ep: 0 }, oidas: oidas.filter((n) => Number.isInteger(n) && LISTA[n]).slice(-300), ronda: 0 }; }
  salva() { return this.ctx.storage.put('X', this.X); }
  att(w) { try { return w.deserializeAttachment() || {}; } catch { return {}; } }
  conecta(menos) { const on = new Set(this.ctx.getWebSockets().filter((w) => w !== menos && w.readyState === 1).map((w) => this.att(w).id)); for (const p of Object.values(this.X.P)) p.on = on.has(p.id); }
  async fetch(req) {
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('ws', { status: 426 });
    const [a, b] = Object.values(new WebSocketPair()); this.ctx.acceptWebSocket(b);
    b.serializeAttachment(new URL(req.url).searchParams.get('host') === this.X.token ? { host: true } : {}); this.envia(b);
    return new Response(null, { status: 101, webSocket: a });
  }

  // ---------- Lo que ve cada uno ----------
  envia(w) {
    const X = this.X, A = this.att(w), v = X.fase === 'vista', R = { t: 'e', T: Date.now(), code: X.code, fase: X.fase, set: X.set, ronda: X.ronda, fin: X.fin || 0, tot: X.fase === 'oye' ? OYE : VISTA, pausa: !!X.pausa }, L = Object.values(X.P);
    if (A.host) { R.host = true; if (X.n != null) R.n = X.n; R.P = L.map((p) => ({ id: p.id, name: p.name, on: p.on, listo: p.listo, ok: v && p.ok, e: v ? p.e : 0, lleno: X.fase === 'fin' ? p.l.length : undefined })); R.cerca = X.cerca; if (X.fase === 'fin') R.res = X.res; }
    else { const p = X.P[A.id]; R.yo = p ? { name: p.name, l: p.l, f: p.f, g: p.g, fijo: p.fijo, listo: p.listo, ...(v ? { ok: p.ok, e: p.e, extra: p.extra } : {}) } : null; if (v) R.n = X.n; if (X.fase === 'fin') { const i = X.res.findIndex((r) => r.id === A.id); R.puesto = i + 1; R.gana = X.res[0]?.name; } }
    try { w.send(JSON.stringify(R)); } catch {}
  }
  todos() { this.salva(); for (const w of this.ctx.getWebSockets()) this.envia(w); }
  // Solo la tele y quien ha tocado algo: así no se repinta el móvil de los demás
  pocos(ws) { this.salva(); for (const w of this.ctx.getWebSockets()) if (w === ws || this.att(w).host || (ws && this.att(w).id === this.att(ws).id)) this.envia(w); }

  // ---------- Mensajes ----------
  msg(ws, raw) {
    if (typeof raw !== 'string' || raw.length > 2000) return; let m; try { m = JSON.parse(raw); } catch { return; } if (!m || typeof m !== 'object') return;
    const X = this.X, A = this.att(ws);
    if (m.t === 'entra') return this.entra(ws, m);
    if (A.host) return this.manda(m);
    const p = X.P[A.id]; if (!p) return;
    if (m.t === 'sale') { delete X.P[p.id]; ws.serializeAttachment({}); this.mira(); return this.todos(); }
    if (X.fase !== 'oye' || m.r !== X.ronda) return this.envia(ws);
    if (m.t === 'pon' && !p.fijo && Number.isInteger(m.g) && m.g >= 0 && m.g <= p.l.length) { p.g = m.g; if (m.fijo) { p.fijo = true; p.ms = (p.ms || 0) + Date.now() - X.t0; } return this.pocos(ws); }
    if (m.t === 'dice' && p.fijo && !p.listo) { // Lo que va escribiendo también cuenta si se acaba el tiempo
      p.tt = String(m.tt || '').slice(0, 80); p.ta = String(m.ta || '').slice(0, 80); if (!m.fin) return; p.listo = true; if (!this.mira()) this.pocos(ws); }
  }
  entra(ws, m) {
    const X = this.X; let p = typeof m.id === 'string' ? X.P[m.id] : null;
    if (!p || p.token !== m.k) {
      if (m.vuelve) return this.envia(ws);
      if (Object.keys(X.P).length >= MAX) return ws.send(JSON.stringify({ t: 'llena' }));
      const base = String(m.name || '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14) || 'Anónimo'; let name = base, i = 2;
      while (Object.values(X.P).some((q) => q.name.toLowerCase() === name.toLowerCase())) name = base.slice(0, 11) + ' ' + i++;
      p = X.P[crypto.randomUUID().slice(0, 8)] = { token: crypto.randomUUID(), name, l: [], f: 0, g: null }; p.id = Object.keys(X.P).find((k) => X.P[k] === p);
      // Quien llega con la partida empezada sale con las mismas cartas que quien menos tiene
      if (X.fase !== 'sala' && X.fase !== 'fin') { const n = Math.max(1, Math.min(...Object.values(X.P).filter((q) => q !== p).map((q) => q.l.length), 99) % 99); for (let j = 0; j < n; j++) mete(p.l, this.saca(p)); }
    }
    ws.serializeAttachment({ id: p.id }); p.on = true; ws.send(JSON.stringify({ t: 'tu', id: p.id, k: p.token })); this.pocos(ws);
  }
  manda(m) {
    const X = this.X;
    if (m.t === 'set' && ['sala', 'fin'].includes(X.fase)) { if ([5, 7, 10].includes(m.meta)) X.set.meta = m.meta; if ([0, 1, 2].includes(m.ep)) X.set.ep = m.ep; return this.todos(); }
    if (m.t === 'fuera' && X.P[m.id]) { delete X.P[m.id]; for (const w of this.ctx.getWebSockets()) if (this.att(w).id === m.id) { w.serializeAttachment({}); w.send(JSON.stringify({ t: 'echado' })); } this.mira(); return this.todos(); }
    if (m.t === 'empieza' && ['sala', 'fin'].includes(X.fase) && Object.keys(X.P).length) {
      this.conecta(); for (const p of Object.values(X.P)) if (!p.on) delete X.P[p.id];
      if (!Object.keys(X.P).length) return this.todos();
      X.usadas = []; X.anos = []; X.res = null; X.ronda = 0; X.cerca = false; for (const p of Object.values(X.P)) Object.assign(p, { l: [], f: 0, es: 0, ms: 0 }); for (const p of Object.values(X.P)) p.l.push(this.saca(p)); return this.otra();
    }
    if (m.t === 'vuelta' && X.fase !== 'sala') { X.fase = 'sala'; X.n = null; clearTimeout(this.to); for (const p of Object.values(X.P)) Object.assign(p, { l: [], f: 0, g: null }); return this.todos(); }
    if (m.r !== X.ronda) return;
    if (m.t === 'suena' && X.fase === 'carga') { X.fase = 'oye'; X.t0 = Date.now(); X.fin = X.t0 + OYE; this.arma(); return this.todos(); }
    if (m.t === 'salta' && (X.fase === 'carga' || X.fase === 'oye')) return this.otra();
    if (m.t === 'ver' && X.fase === 'oye') return this.ver();
    if (m.t === 'pausa' && X.fase === 'vista') { X.pausa = !X.pausa; if (!X.pausa) X.fin = Date.now() + 4000; this.arma(); return this.todos(); }
    if (m.t === 'sigue' && X.fase === 'vista') return this.sigue();
  }

  // ---------- Canciones ----------
  // Con p: carta suelta para esa persona. Sin p: la que va a sonar, de un año que aún no haya salido y con mezcla de idiomas
  saca(p) {
    const X = this.X, u = new Set(X.usadas), desde = [0, 1980, 2000][X.set.ep], o = new Set(X.oidas); let L = LISTA.filter((c) => c.y >= desde && !u.has(c.n));
    if (L.length < 5) { X.usadas = []; L = LISTA.filter((c) => c.y >= desde); }
    const filtra = (f) => { const q = L.filter(f); if (q.length) L = q; };
    if (p) { const mios = new Set(p.l.map((n) => LISTA[n].y)); filtra((c) => !mios.has(c.y)); filtra((c) => !p.l.length ? c.y > 1974 && c.y < 2018 : true); }
    else { const an = new Set(X.anos); let r = Math.random(), i = 'en'; for (const k in PESO) { if (r < PESO[k]) { i = k; break; } r -= PESO[k]; } filtra((c) => !an.has(c.y)); filtra((c) => c.i === i); filtra((c) => !o.has(c.n)); }
    const años = [...new Set(L.map((c) => c.y))], peso = años.map((y) => y < 1975 ? 0.5 : 1); let r = Math.random() * peso.reduce((a, b) => a + b, 0), y = años[0]; for (let i = 0; i < años.length; i++) { if ((r -= peso[i]) <= 0) { y = años[i]; break; } }
    const c = azar(L.filter((x) => x.y === y)); X.usadas.push(c.n); if (!p) X.anos.push(c.y); return c.n;
  }
  otra() {
    const X = this.X; clearTimeout(this.to); X.ronda++; X.pausa = false; X.fase = 'carga'; X.fin = 0; X.n = this.saca();
    for (const p of Object.values(X.P)) Object.assign(p, { g: null, tt: '', ta: '', fijo: false, listo: false, ok: false, e: 0, extra: null }); this.todos();
  }
  // Si ya han contestado todos los que están conectados, se descubre sin esperar al reloj
  mira() { const X = this.X; if (X.fase !== 'oye') return false; const L = Object.values(X.P).filter((p) => p.on); if (L.length && L.every((p) => p.listo)) { this.ver(); return true; } return false; }
  ver() {
    const X = this.X, c = LISTA[X.n]; X.fase = 'vista'; X.fin = Date.now() + VISTA; X.oidas = [...X.oidas, X.n].slice(-300);
    for (const p of Object.values(X.P)) {
      p.ok = p.g != null && cabe(p.l, p.g, c.y); if (!p.fijo) p.ms = (p.ms || 0) + OYE; if (p.ok) p.l.splice(p.g, 0, X.n);
      p.e = (esTitulo(c, p.tt) ? 1 : 0) + (esArtista(c, p.ta) ? 1 : 0); if (!p.e) p.e = (esTitulo(c, p.ta) ? 1 : 0) + (esArtista(c, p.tt) ? 1 : 0); // Por si los escribe al revés
      p.f += p.e; p.es = (p.es || 0) + p.e; if (p.f >= TRES) { p.f -= TRES; if (p.l.length < X.set.meta) { p.extra = this.saca(p); mete(p.l, p.extra); } }
    }
    const m = Math.max(0, ...Object.values(X.P).map((p) => p.l.length)); X.cerca = m === X.set.meta - 1; this.arma(); this.todos();
  }
  sigue() {
    const X = this.X, L = Object.values(X.P); if (!L.some((p) => p.l.length >= X.set.meta)) return this.otra();
    clearTimeout(this.to); X.fase = 'fin'; X.fin = 0; X.res = L.sort((a, b) => b.l.length - a.l.length || (b.es || 0) - (a.es || 0) || a.ms - b.ms).map((p) => ({ id: p.id, name: p.name, c: p.l.length, es: p.es || 0, l: p.l })); this.todos();
  }
  arma() { clearTimeout(this.to); const X = this.X; if (!X.fin || X.pausa) return; const d = Math.max(0, X.fin - Date.now()); if (X.fase === 'oye') this.to = setTimeout(() => this.ver(), d + 600); if (X.fase === 'vista') this.to = setTimeout(() => this.sigue(), d); }
  adios(ws) { const id = this.att(ws).id; this.conecta(ws); if (id && !this.mira()) this.pocos(null); }
}
