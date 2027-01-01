import { DurableObject } from 'cloudflare:workers';
import { RaceCore } from '../shared/core.js';
import { FlyCore } from '../shared/fly.js'; import { RunCore } from '../shared/run.js'; import { PaintCore } from '../shared/paint.js';
import { GeoCore, pick, fresh } from '../shared/geo.js'; import { PriceCore, pickP, startP } from '../shared/price.js'; import { TriviaCore, pickT, startT } from '../shared/trivia.js';
import { MatesCore } from '../shared/mates.js';
import { Hits } from './hits.js';
import { CIRCUITS } from '../shared/track.js'; import { DURA } from '../shared/tiempos.js';

const DAY = 864e5, MAX = 40, INTRO = DURA, COUNT = 5500, GAMES = ['kart', 'vuelo', 'geo', 'precio', 'tio', 'trivia', 'mates'], LAST = 'pintura';
const id8 = () => crypto.randomUUID().replace(/-/g, '').slice(0, 10);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const BOTS = ['Rodolfo', 'Paquita', 'Turbo', 'Maruja', 'Chispas', 'Curro', 'Lola', 'Bigotes', 'Nuri', 'Tomate', 'Pepa', 'Rayo'];

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.S = null; this.core = null; this.hits = null; // hits: sala del juego de canciones, va aparte
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
    ctx.blockConcurrencyWhile(async () => {
      const X = await ctx.storage.get('X'); if (X) { this.hits = new Hits(ctx, X); return; }
      this.S = await ctx.storage.get('S') || null; if (this.S) this.S.set.game ||= 'azar';
      if (this.S) { this.syncConn(); this.arm(); if (this.S.phase === 'race') this.resume(); }
    });
  }
  async creaHits(code, token, oidas) { if (this.S || this.hits) return false; this.hits = new Hits(this.ctx, Hits.nueva(code, token, oidas)); await this.hits.salva(); await this.ctx.storage.setAlarm(Date.now() + DAY); return true; }
  async create(code, token, seen) {
    if (this.S) return false;
    this.S = { code, token, phase: 'lobby', round: 0, players: {}, set: { teams: 0, bots: 0, laps: 3, circuit: 'azar', game: 'azar' }, bag: [], joinN: 0, mid: false, places: fresh(seen), used: startP(seen), tq: startT(seen) };
    await this.save(); await this.ctx.storage.setAlarm(Date.now() + DAY); return true;
  }
  async alarm() { for (const w of this.ctx.getWebSockets()) w.close(4004, 'Sala caducada'); clearInterval(this.iv); clearTimeout(this.hits?.to); this.hits = null; this.S = null; this.core = null; await this.ctx.storage.deleteAll(); }
  save() { return this.ctx.storage.put('S', this.S); }
  att(ws) { try { return ws.deserializeAttachment() || {}; } catch { return {}; } }
  syncConn() { const on = new Set(this.ctx.getWebSockets().map(w => this.att(w).id)); for (const p of Object.values(this.S.players)) p.on = p.bot || on.has(p.id); }

  // ---------- Conexión ----------
  async fetch(req) {
    if (this.hits) return this.hits.fetch(req);
    const u = new URL(req.url);
    if (!this.S) return new Response('No existe esa sala', { status: 404 });
    if (u.pathname.endsWith('/photo')) return this.photo(req, u);
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('ws', { status: 426 });
    const [a, b] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(b);
    if (u.searchParams.get('host') === this.S.token) b.serializeAttachment({ host: true });
    else b.serializeAttachment({});
    b.send(JSON.stringify({ t: 'hi', T: Date.now(), host: !!this.att(b).host }));
    b.send(JSON.stringify(this.pub())); this.sendRace(b); if (this.S.phase === 'podium') this.historia().then(h => b.send(h)).catch(() => {});
    return new Response(null, { status: 101, webSocket: a });
  }
  async photo(req, u) {
    const p = this.S.players[u.searchParams.get('id')]; if (!p) return new Response('', { status: 404 });
    if (req.method === 'PUT') {
      if (u.searchParams.get('k') !== p.token) return new Response('', { status: 403 });
      const b = new Uint8Array(await req.arrayBuffer());
      if (b.length > 90000 || b[0] !== 0xff || b[1] !== 0xd8) return new Response('', { status: 400 });
      await this.ctx.storage.put('ph:' + p.id, b); p.ph = (p.ph || 0) + 1; this.push(); return new Response('ok');
    }
    const b = await this.ctx.storage.get('ph:' + p.id);
    return b ? new Response(b, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=86400' } }) : new Response('', { status: 404 });
  }
  pub() {
    const s = this.S, now = Date.now();
    return { t: 'state', T: now, code: s.code, phase: s.phase, round: s.round, set: s.set, mid: s.mid, intro: s.intro || null, results: s.results || null, dbl: !!s.dbl, listo: !!s.listo,
      host: this.ctx.getWebSockets().some(w => this.att(w).host),
      players: Object.values(s.players).map(({ token, ...p }) => p) };
  }
  sendRace(ws) {
    if (!this.core || this.S.phase !== 'race') return;
    ws.send(JSON.stringify({ t: 'race', mine: this.core.k.get(this.att(ws).id)?.scores, ...this.S.race, keep: undefined, T: Date.now(), traps: [...this.core.traps.values()], order: this.core.order().filter(e => e.fin).map(e => e.id) })); ws.send(JSON.stringify(this.core.snap(true)));
  }
  all(m) { const s = JSON.stringify(m); for (const w of this.ctx.getWebSockets()) { try { w.send(s); } catch {} } }
  push() { this.save(); this.all(this.pub()); }

  async webSocketMessage(ws, raw) {
    if (this.hits) return this.hits.msg(ws, raw);
    if (typeof raw !== 'string' || raw.length > 4000 || !this.S) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== 'object') return;
    const A = this.att(ws);
    if (m.t === 'c') return ws.send(JSON.stringify({ t: 'c', a: m.a, T: Date.now() }));
    if (m.t === 'join') return this.join(ws, m);
    if (A.host && m.t === 'bots' && this.core) { for (const [id, ...k] of m.k || []) if (this.core.bots.has(id)) this.core.pos(id, k); return; }
    if (A.host && m.t === 'bot' && this.core) { if (this.core.bots.has(m.id)) this.core.handle(m.id, m.m || {}); return; }
    const p = this.S.players[A.id];
    if (m.t === 'cmd' && (A.host || (p && p.cap && ['next', 'race', 'final', 'skip', 'podium'].includes(m.c)))) return this.cmd(m);
    if (!p) return;
    if (m.t === 'look') { this.look(p, m); return this.push(); }
    if (m.t === 'leave') { this.kick(p.id); return; }
    if (this.core && this.S.phase === 'race') this.core.handle(p.id, m);
  }
  webSocketClose(ws) { this.gone(ws); } webSocketError(ws) { this.gone(ws); }
  gone(ws) {
    if (this.hits) return this.hits.adios(ws);
    if (!this.S) return; const { id, host } = this.att(ws);
    const others = this.ctx.getWebSockets().filter(w => w !== ws && w.readyState === 1);
    const p = this.S.players[id]; if (p && !others.some(w => this.att(w).id === id)) { p.on = false; p.left = Date.now(); this.push(); } else if (host) this.push();
  }
  look(p, m) {
    if (m.name != null) {
      const base = String(m.name).replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 12) || 'Anónimo'; let n = base, i = 2;
      while (Object.values(this.S.players).some(q => q !== p && q.name.toLowerCase() === n.toLowerCase())) n = base.slice(0, 10) + ' ' + i++;
      p.name = n;
    }
    if (m.av != null) p.av = Math.max(0, Math.min(11, m.av | 0));
    if (m.noph) { p.ph = 0; this.ctx.storage.delete('ph:' + p.id); }
  }
  join(ws, m) {
    const S = this.S; let p = S.players[m.id];
    if (!p || p.token !== m.k) {
      if (m.back) return ws.send(JSON.stringify({ t: 'nope' }));
      if (Object.keys(S.players).length >= MAX) return ws.send(JSON.stringify({ t: 'full' }));
      // Quien llega tarde empieza con los puntos de quien va último
      const act = this.humans().filter(q => q.played); const pts = act.length ? Math.min(...act.map(q => q.pts)) : 0;
      p = { id: id8(), token: crypto.randomUUID(), n: S.joinN++, name: '', av: 0, ph: 0, team: -1, pts, last: 0, played: 0, wins: 0, cap: false };
      S.players[p.id] = p; this.look(p, m); this.teams();
    }
    p.on = true; ws.serializeAttachment({ id: p.id });
    ws.send(JSON.stringify({ t: 'you', id: p.id, k: p.token })); this.push(); this.sendRace(ws);
  }
  kick(id) { delete this.S.players[id]; this.ctx.storage.delete('ph:' + id); if (this.core) this.core.k.delete(id); for (const w of this.ctx.getWebSockets()) if (this.att(w).id === id) { w.serializeAttachment({}); w.send(JSON.stringify({ t: 'kicked' })); } this.push(); }

  // ---------- Sala ----------
  humans() { return Object.values(this.S.players).filter(p => !p.bot); }
  teams(reshuffle) {
    const n = this.S.set.teams, ps = Object.values(this.S.players);
    if (!n) { ps.forEach(p => p.team = -1); return; }
    if (reshuffle) ps.forEach(p => p.team = -1);
    for (const p of shuffle(ps.filter(p => p.team < 0 || p.team >= n))) { const c = Array(n).fill(0); ps.forEach(q => { if (q.team >= 0 && q.team < n) c[q.team]++; }); p.team = c.indexOf(Math.min(...c)); }
  }
  bots(n) {
    const S = this.S; for (const p of Object.values(S.players)) if (p.bot) delete S.players[p.id];
    BOTS.slice(0, n).forEach((name, i) => { const id = 'bot' + i; S.players[id] = { id, n: S.joinN + i, name, av: (i * 5 + 3) % 12, ph: 0, team: -1, pts: 0, last: 0, played: 0, wins: 0, bot: true, on: true }; });
    this.teams();
  }
  cmd(m) {
    const S = this.S;
    switch (m.c) {
      case 'set': {
        const s = m.set || {};
        if ([0, 2, 3, 4].includes(s.teams)) { S.set.teams = s.teams; this.teams(true); }
        if (s.bots >= 0 && s.bots <= 12 && S.phase !== 'race') { S.set.bots = s.bots | 0; this.bots(S.set.bots); }
        if (s.game === 'azar' || GAMES.includes(s.game) || s.game === LAST) S.set.game = s.game;
        if (typeof s.fps === 'boolean') S.set.fps = s.fps;
        if ([1, 2, 3, 4, 5].includes(s.laps)) S.set.laps = s.laps;
        if (s.circuit === 'azar' || CIRCUITS.some(c => c.id === s.circuit)) S.set.circuit = s.circuit;
        break;
      }
      case 'mix': this.teams(true); break;
      case 'cap': { const p = S.players[m.id]; if (p && !p.bot) p.cap = !p.cap; break; }
      case 'kick': if (S.players[m.id]) this.kick(m.id); return;
      case 'mid': S.mid = !!m.on; if (S.mid && S.phase === 'race') return this.finish(); if (S.mid && S.phase === 'intro') { clearTimeout(this.to); S.phase = S.round > 1 ? 'ranking' : 'lobby'; S.round--; } break;
      case 'race': case 'final': if (S.phase !== 'race' && S.phase !== 'intro') this.intro(m.c === 'final'); return;
      case 'skip': if (S.phase === 'intro') this.start(); return;
      case 'next': if (S.phase === 'results') S.phase = 'ranking'; else if (S.phase === 'podium') S.phase = 'ranking'; break;
      // Fin de la noche: la tele cuenta el resumen y avisa («listo») para que cada móvil enseñe el suyo
      case 'podium': if (S.phase === 'race' || S.phase === 'intro' || !S.round) return; S.phase = 'podium'; S.listo = false; this.push(); this.historia().then(h => { for (const w of this.ctx.getWebSockets()) try { w.send(h); } catch {} }); return;
      case 'listo': if (S.phase !== 'podium' || S.listo) return; S.listo = true; break;
      case 'stop': if (S.phase === 'race') { this.finish(); return; } S.phase = S.round ? 'ranking' : 'lobby'; clearTimeout(this.to); break;
      case 'lobby': if (S.phase !== 'race') S.phase = 'lobby'; break;
      case 'reset': if (S.phase === 'race') return; S.round = 0; S.hn = 0; S.t0 = 0; this.ctx.storage.list({ prefix: 'h:' }).then(L => L.size && this.ctx.storage.delete([...L.keys()])); S.results = null; S.dbl = false; S.phase = 'lobby'; Object.values(S.players).forEach(p => { p.pts = 0; p.last = 0; p.played = 0; p.wins = 0; }); break;
      default: return;
    }
    this.push();
  }

  // Lo que ha pasado en cada prueba, para el resumen del final. Cada una va en su propia casilla
  async historia() { const L = await this.ctx.storage.list({ prefix: 'h:' }); return JSON.stringify({ t: 'resumen', t0: this.S.t0 || 0, H: [...L.values()] }); }

  // ---------- Carrera ----------
  intro(dbl) {
    const S = this.S; if (!Object.values(S.players).some(p => p.on)) return;
    // Al alternar, nunca sale dos veces seguidas el mismo juego, y la guerra de pintura se guarda para la gran final
    const game = S.set.game !== 'azar' ? S.set.game : dbl ? LAST : (S.gbag = S.gbag?.length ? S.gbag : shuffle([...GAMES]).sort(a => a === S.lastG ? 1 : -1)).shift(); S.lastG = game;
    if (!S.bag.length) S.bag = shuffle(CIRCUITS.flatMap(c => [{ id: c.id, m: false }, { id: c.id, m: true }])).sort((a, b) => a.m - b.m);
    let c = {}; if (game !== 'kart') {} else if (S.set.circuit === 'azar') { let i = S.bag.findIndex(x => x.id !== S.lastC); c = S.bag.splice(Math.max(0, i), 1)[0]; } else c = { id: S.set.circuit, m: Math.random() < 0.35 };
    if (c.id) S.lastC = c.id; S.dbl = dbl; S.t0 ||= Date.now(); S.round++; S.phase = 'intro'; S.intro = { game, seed: Math.random() * 1e9 | 0, circuit: c.id, mirror: c.m, until: Date.now() + INTRO, laps: S.set.laps, places: game === 'geo' ? pick(S.places ||= []) : game === 'precio' ? pickP(S.used ||= startP()) : game === 'trivia' ? pickT(S.tq ||= startT()) : undefined };
    this.ctx.storage.setAlarm(Date.now() + DAY); this.push(); this.arm();
  }
  arm() { clearTimeout(this.to); if (this.S.phase === 'intro') this.to = setTimeout(() => this.start(), Math.max(0, this.S.intro.until - Date.now())); }
  start() {
    const S = this.S; if (S.phase !== 'intro') return; clearTimeout(this.to);
    // Parrilla: primero quien menos puntos lleva
    const ids = shuffle(Object.values(S.players).filter(p => p.on)).sort((a, b) => (a.bot && !b.bot ? -1 : b.bot && !a.bot ? 1 : 0) || a.pts - b.pts).map(p => p.id);
    if (!ids.length) { S.phase = 'lobby'; this.push(); return; }
    S.race = { game: S.intro.game, seed: S.intro.seed, circuit: S.intro.circuit, mirror: S.intro.mirror, laps: S.intro.laps, places: S.intro.places, startAt: Date.now() + COUNT, ids, dbl: S.dbl };
    S.phase = 'race'; this.mk(); this.push(); for (const w of this.ctx.getWebSockets()) this.sendRace(w);
  }
  mk() {
    const S = this.S, r = S.race;
    const o = { ids: r.ids, bots: r.ids.filter(i => S.players[i]?.bot), seed: r.seed, circuit: r.circuit, mirror: r.mirror, laps: r.laps, startAt: r.startAt, now: () => Date.now(), emit: m => this.all(m), places: r.places, team: id => S.players[id]?.team ?? -1, keep: r.keep, save: () => { r.keep = this.core.dump(); this.save(); } }; this.core = new ({ vuelo: FlyCore, geo: GeoCore, precio: PriceCore, pintura: PaintCore, tio: RunCore, trivia: TriviaCore, mates: MatesCore }[r.game] || RaceCore)(o);
    clearInterval(this.iv); this.iv = setInterval(() => this.tick(), 100);
  }
  resume() { this.mk(); this.grace = Date.now() + 6000; }
  tick() {
    if (!this.core) return clearInterval(this.iv);
    const sn = this.core.snap(); if (sn) this.all(sn); const now = Date.now(), C = this.core;
    if (now < (this.grace || 0)) return;
    if (C.over(now, id => { const p = this.S.players[id]; return p && (p.on || now - (p.left || 0) < 15000); })) this.finish();
  }
  finish() {
    clearInterval(this.iv); const C = this.core, S = this.S; this.core = null; if (!C) return;
    const res = C.result(), all = res.rows.filter(r => S.players[r.id]), hum = all.filter(r => !C.bots.has(r.id)), N = hum.length, mul = S.dbl ? 2 : 1, ent = id => C.k.get(id);
    const rows = all.map((r, i) => {
      const p = S.players[r.id], hr = hum.indexOf(r); let gain = 0;
      if (hr >= 0 && r.ok) { gain = mul * Math.round(N < 2 ? 100 : 100 - 90 * hr / (N - 1)); p.pts += gain; p.played++; if (!hr) p.wins++; }
      p.last = gain; const { ok, ...o } = r; return { ...o, pos: i + 1, gain };
    });
    // Premios absurdos, uno por persona
    const aw = [], used = new Set();
    for (const [title, why, val, min, fm = v => v] of shuffle(res.pool)) { const c = hum.filter(r => !used.has(r.id)).map(r => [r.id, val(ent(r.id))]).filter(x => x[1] >= min).sort((a, b) => b[1] - a[1])[0]; if (c && aw.length < 4) { used.add(c[0]); aw.push({ id: c[0], title, why: why.replace('#', fm(c[1])) }); } }
    const lastE = hum.at(-1); if (N > 2 && lastE && !used.has(lastE.id) && aw.length < 4) aw.push({ id: lastE.id, title: 'Farolillo rojo', why: res.last });
    const fast = hum.filter(r => r.best > 5000).sort((a, b) => a.best - b.best)[0];
    S.results = { round: S.round, game: S.race.game, circuit: C.circuit, dbl: !!S.dbl, rows, awards: aw, fast: fast ? { id: fast.id, ms: fast.best } : null };
    if (hum.some(r => r.ok)) { S.hn = (S.hn || 0) + 1; const R = new Set(hum.filter(r => r.ok).map(r => r.id)); this.ctx.storage.put('h:' + String(S.hn).padStart(3, '0'), { g: S.race.game, c: C.circuit, x: S.dbl ? 1 : 0, t: Date.now(), r: rows.filter(r => R.has(r.id)).map(r => [r.id, r.gain, r.txt || '', r.ms || 0, r.best || 0]), a: aw.map(a => [a.id, a.title, a.why]) }); }
    S.phase = 'results'; S.race = null; this.push();
  }
}
