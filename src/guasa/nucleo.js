// Reglas de ¡Vaya guasa!: rondas, votos y puntos. No sabe nada de la red: se prueba sola con test/guasa.mjs
import { REMATA, ULTIMA, TROLA, PINTURA, PARTES, BICHO, COMODIN } from './contenido.js';

export const JUEGOS = ['remata', 'trola', 'pintura', 'monstruo', 'ultima'];
export const MAX = 24, MIN = 3, LARGO = 70;
const GRACIA = 1600; // margen para que llegue lo que el móvil manda al agotarse el tiempo
const baraja = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const toca = a => a[Math.random() * a.length | 0];
const limpio = (s, n = LARGO) => String(s ?? '').replace(/[\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
export const igual = s => limpio(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^(el|la|los|las|un|una|unos|unas|the|a|an) /, '').replace(/[^a-z0-9ñ]/g, '');
// Un dibujo son trazos [color, grosor, x, y, x, y…] en una hoja de mil de ancho
export function trazos(v) {
  if (!Array.isArray(v)) return []; const out = []; let n = 0;
  for (const s of v.slice(0, 600)) { if (!Array.isArray(s) || s.length < 4) continue; const t = s.slice(0, 2400).map(x => Number.isFinite(+x) ? Math.round(+x) : 0); t[0] = Math.max(-1, Math.min(11, t[0])); t[1] = Math.max(2, Math.min(160, t[1])); for (let i = 2; i < t.length; i++) t[i] = Math.max(-200, Math.min(1200, t[i])); if (t.length % 2) t.pop(); if ((n += t.length) > 14000) break; out.push(t); }
  return out;
}
// Motes que suman puntos por 1,5, a petición de Nico. Van cifrados porque el repositorio es público y no lleva nombres de invitados
const huella = t => { let x = 2166136261; for (const c of igual(t)) x = Math.imul(x ^ c.charCodeAt(0), 16777619) >>> 0; return x; }, EXTRA = new Set([3326894966, 473018810]);
const garabato = (w = 1000, h = 1000) => { const o = []; for (let i = 0; i < 5; i++) { const s = [toca([0, 2, 3, 5, 6, 7, 8]), toca([14, 34, 70])], cx = w * (.25 + Math.random() * .5), cy = h * (.25 + Math.random() * .5), r = 60 + Math.random() * 190, k = 1 + (Math.random() * 3 | 0); for (let a = 0; a <= 24; a++) s.push(Math.round(cx + Math.cos(a / 24 * 6.3) * r), Math.round(cy + Math.sin(a / 24 * 6.3 * k) * r * .6)); o.push(s); } return o; };

export class Guasa {
  constructor(S, { now = () => Date.now(), cambia = () => {}, avisa = () => {} } = {}) { Object.assign(this, { S, now, cambia, avisa }); }
  static nueva(code, token) { return { guasa: 1, code, token, phase: 'sala', n: 0, key: 0, players: {}, set: { juegos: [...JUEGOS], bots: 0, voz: true }, usado: {}, est: {}, frases: [], ri: 0, lista: [], until: 0, pausa: 0 }; }

  // ---------- Gente ----------
  get ps() { return Object.values(this.S.players); }
  vivo(p) { return p.bot || p.on || this.now() - (p.left || 0) < 12000; }
  vivos() { return this.ps.filter(p => this.vivo(p)).map(p => p.id); }
  vip() { return this.ps.filter(p => !p.bot && p.on).sort((a, b) => a.n - b.n)[0]?.id || null; }
  mote(p, name) { const base = limpio(String(name).replace(/[<>]/g, ''), 12) || 'Anónimo'; let n = base, i = 2; while (this.ps.some(q => q !== p && q.name.toLowerCase() === n.toLowerCase())) n = base.slice(0, 10) + ' ' + i++; p.name = n; }
  entra(id, token, m) {
    if (this.ps.length >= MAX) return null;
    const p = this.S.players[id] = { id, token, n: this.S.n++, name: '', av: 0, ph: 0, on: true, pts: 0 };
    // Quien llega a mitad empieza con los puntos de quien va último
    if (this.S.phase !== 'sala') { const o = this.ps.filter(q => q !== p).map(q => q.pts); p.pts = o.length ? Math.min(...o) : 0; }
    this.cara(p, m); return p;
  }
  cara(p, m) { if (m.name != null) this.mote(p, m.name); if (m.av != null) p.av = Math.max(0, Math.min(11, m.av | 0)); }
  saca(id) { delete this.S.players[id]; }
  bots(n) { for (const p of this.ps) if (p.bot) this.saca(p.id); this.S.set.bots = n; ['Rodolfo', 'Paquita', 'Maruja', 'Curro', 'Chispas', 'Bigotes', 'Nuri', 'Pepa', 'Turbo', 'Tomate', 'Lola', 'Rayo'].slice(0, n).forEach((name, i) => { const id = 'bot' + i; this.S.players[id] = { id, n: this.S.n + i, name, av: (i * 5 + 3) % 12, ph: 0, on: true, bot: true, pts: 0 }; }); }
  est(id, k, v = 1) { const e = this.S.est[id] ||= {}; e[k] = (e[k] || 0) + v; }
  suma(id, n) { const p = this.S.players[id]; if (p && n) { if (EXTRA.has(huella(p.name))) n = Math.round(n * 1.5); p.pts += n; const R = this.S.R; R.gan[id] = (R.gan[id] || 0) + n; } }

  // Saca textos sin repetir hasta gastar la lista
  saco(k, lista, n) { const u = this.S.usado[k] ||= []; const r = []; while (r.length < n) { let libre = lista.map((_, i) => i).filter(i => !u.includes(i)); if (!libre.length) { u.length = 0; libre = lista.map((_, i) => i).filter(i => !r.includes(i)); if (!libre.length) libre = [0]; } const i = toca(libre); u.push(i); r.push(i); } return r; }
  con(t, id) { const n = this.S.players[id]?.name || '???'; return t.map(s => s.replaceAll('{A}', n)); }

  // ---------- Mando ----------
  cmd(m) {
    const S = this.S;
    switch (m.c) {
      case 'set': if (S.phase !== 'sala') return; if (Array.isArray(m.juegos)) { const j = JUEGOS.filter(g => m.juegos.includes(g)); if (j.length) S.set.juegos = j; } if (m.bots >= 0 && m.bots <= 12) this.bots(m.bots | 0); break;
      case 'echa': this.saca(m.id); this.avisa('fuera', m.id); break;
      case 'empieza': if (S.phase !== 'sala' || this.vivos().length < MIN) return; this.cero(); S.lista = [...S.set.juegos]; S.ri = -1; return this.ronda();
      case 'sigue': if (S.pausa) this.pausa(); if (['sala', 'podio'].includes(S.phase)) return; return this.avanza();
      case 'pausa': if (['sala', 'podio'].includes(S.phase)) return; this.pausa(); break;
      case 'otra': if (S.phase !== 'podio') return; this.cero(); S.lista = [...S.set.juegos]; S.ri = -1; return this.ronda();
      case 'sala': this.cero(); S.phase = 'sala'; S.R = null; S.pausa = 0; S.key++; break;
      default: return;
    }
    this.cambia(true);
  }
  cero() { this.S.est = {}; this.S.frases = []; this.ps.forEach(p => p.pts = 0); }
  pausa() { const S = this.S; if (!S.pausa) { S.pausa = this.now(); return; } const d = this.now() - S.pausa; S.pausa = 0; S.until += d; S.desde += d; const D = S.R?.d; if (D) { D.rev = D.rev?.map(t => t + d); D.voteAt += d; } }
  fase(f, ms) { const S = this.S; S.phase = f; S.desde = this.now(); S.until = S.desde + ms; S.key++; this.cambia(true); }

  ronda() {
    const S = this.S; S.ri++; if (S.ri >= S.lista.length) return this.podio();
    const g = S.lista[S.ri]; S.R = { g, paso: 0, gan: {}, antes: Object.fromEntries(this.ps.map(p => [p.id, p.pts])), x: g === 'ultima' ? 2 : 1, di: -1, duelos: [] };
    this.fase('intro', 13000);
  }
  avanza() {
    const S = this.S; if (this.vivos().length < 2) return this.podio();
    switch (S.phase) {
      case 'intro': return this.escribe();
      case 'escribe': return this.cierra();
      case 'voto': return this.revela();
      case 'revela': return this.sigue();
      case 'marcador': return this.ronda();
    }
  }

  // ---------- Escribir y dibujar ----------
  escribe() {
    const S = this.S, R = S.R, js = baraja(this.vivos()), N = js.length, T = R.tareas = {}; R.resp = {}; js.forEach(i => { T[i] = []; R.resp[i] = []; }); let ms = 60000;
    if (R.g === 'remata') {
      const k = N <= 8 ? 2 : N <= 12 ? 3 : 4, D = Math.ceil(2 * N / k), q = this.saco('remata', REMATA, D); R.duelos = q.map(() => ({ tipo: 'txt', q: [] }));
      // Dos frases por persona, nunca la misma dos veces y con los grupos igualados
      for (let v = 0; v < 2; v++) for (const id of js) { const d = R.duelos.map((x, i) => i).filter(i => !R.duelos[i].q.includes(id)).sort((a, b) => R.duelos[a].q.length - R.duelos[b].q.length || Math.random() - .5)[0]; R.duelos[d].q.push(id); T[id].push({ k: 'txt', d }); }
      R.duelos.forEach((d, i) => { const otros = js.filter(x => !d.q.includes(x)); d.p = this.con(REMATA[q[i]], toca(otros.length ? otros : js)); }); for (const id of js) T[id].forEach(t => t.p = R.duelos[t.d].p); ms = 95000;
    } else if (R.g === 'trola') {
      const f = TROLA[this.saco('trola', TROLA, 1)[0]]; R.hecho = { p: [f[0], f[3]], v: f[1], ve: f[4], m: f[2] }; for (const id of js) T[id].push({ k: 'txt', p: R.hecho.p, trola: 1 }); ms = 55000;
    } else if (R.g === 'pintura') {
      const M = Math.max(1, Math.round(N / 3.5)), q = this.saco('pintura', PINTURA, M), pos = [...js].sort((a, b) => !!S.players[b].ph - !!S.players[a].ph); R.duelos = q.map(() => ({ tipo: 'foto', q: [] }));
      js.forEach((id, i) => { R.duelos[i % M].q.push(id); T[id].push({ k: 'dib', d: i % M }); });
      R.duelos.forEach((d, i) => { let j = pos.findIndex(x => !d.q.includes(x)); if (j < 0) j = 0; d.modelo = pos.splice(j, 1)[0] || toca(js); d.p = this.con(PINTURA[q[i]], d.modelo); }); for (const id of js) for (const t of T[id]) { t.p = R.duelos[t.d].p; t.modelo = R.duelos[t.d].modelo; } ms = 95000;
    } else if (R.g === 'monstruo' && !R.paso) {
      const M = Math.max(1, Math.floor(N / 3)); R.bichos = Array.from({ length: M }, () => ({ partes: [null, null, null, null, null], de: [] }));
      js.forEach((id, i) => { const b = i < M * 3 ? i % M : (i - M * 3) % M, c = i < M * 3 ? Math.floor(i / M) : 3 + Math.floor((i - M * 3) / M); T[id].push({ k: 'dib', b, c, p: [`Dibuja ${PARTES[c][0]} de un monstruo`, `Draw ${PARTES[c][1]} of a monster`] }); R.bichos[b].de.push(id); }); ms = 80000;
    } else if (R.g === 'monstruo') {
      const M = R.bichos.length, q = this.saco('bicho', BICHO, M); R.duelos = R.bichos.map((b, i) => ({ tipo: 'bicho', b: i, q: [], p: BICHO[q[i]] }));
      for (const id of js) { const d = R.duelos.map((_, i) => i).sort((a, b) => R.duelos[a].q.length + (R.bichos[a].de.includes(id) ? .5 : 0) - R.duelos[b].q.length - (R.bichos[b].de.includes(id) ? .5 : 0) || Math.random() - .5)[0]; R.duelos[d].q.push(id); T[id].push({ k: 'txt', d, b: d, p: R.duelos[d].p }); } ms = 55000;
    } else { R.p = ULTIMA[this.saco('ultima', ULTIMA, 1)[0]]; for (const id of js) T[id].push({ k: 'txt', p: R.p }); ms = 55000; }
    this.fase('escribe', ms);
  }
  // Llega algo del móvil. d: borrador que se guarda por si se acaba el tiempo
  responde(id, m) {
    const S = this.S, R = S.R, t = S.phase === 'escribe' && R.tareas[id]?.[m.i]; if (!t) return; const r = R.resp[id], ya = r[m.i]; if (ya && !ya.b) return;
    if (t.k === 'dib') r[m.i] = { v: trazos(m.v), b: m.d };
    else if (m.auto) r[m.i] = { ...this.auto(), b: 0 };
    else { const v = limpio(m.v); if (!v && !m.d) return; if (t.trola && !m.d && (igual(v) === igual(R.hecho.v) || igual(v) === igual(R.hecho.ve))) return 'verdad'; r[m.i] = { v, b: m.d }; }
    if (m.d) return; this.cambia(false); if (this.listos().length >= this.faltan().length) this.acorta(); return 'ok';
  }
  auto() { const R = this.S.R; if (R.g === 'trola') return { v: toca(R.hecho.m), auto: 1 }; return { v: toca(COMODIN)[0], auto: 1 }; }
  faltan() { const T = this.S.R?.tareas || {}; return Object.keys(T).filter(i => T[i].length && this.S.players[i] && this.vivo(this.S.players[i])); }
  listos() { const S = this.S, R = S.R; if (S.phase === 'escribe') return Object.keys(R.tareas).filter(i => S.players[i] && R.tareas[i].every((_, j) => R.resp[i][j] && !R.resp[i][j].b)); if (S.phase === 'voto') return Object.keys(R.d.votos); return []; }
  acorta() { const t = this.now() + 900; if (this.S.until > t) { this.S.until = t; } }
  cierra() {
    const S = this.S, R = S.R, de = (id, i) => { const r = R.resp[id]?.[i], t = R.tareas[id][i]; if (t.k === 'dib') return { v: r?.v || [], auto: r?.v?.length ? 0 : 1 }; if (!r?.v) { this.est(id, 'auto'); return this.auto(); } if (r.auto) this.est(id, 'auto'); return { v: r.v, auto: r.auto || 0 }; };
    if (R.g === 'monstruo' && !R.paso) { for (const id in R.tareas) R.tareas[id].forEach((t, i) => { R.bichos[t.b].partes[t.c] = de(id, i).v; }); R.paso = 1; return this.escribe(); }
    if (R.g === 'trola') {
      const ops = [{ v: R.hecho.v, verdad: 1, by: [] }], ids = Object.keys(R.tareas);
      for (const id of ids) { let { v, auto } = de(id, 0); if (igual(v) === igual(R.hecho.v)) { v = R.hecho.m[0]; auto = 1; } const o = ops.find(o => igual(o.v) === igual(v)); if (o) o.by.push(id); else ops.push({ v, by: [id], auto }); }
      for (const v of R.hecho.m) if (ops.length < 4 && !ops.some(o => igual(o.v) === igual(v))) ops.push({ v, by: [], auto: 1 });
      // Todas con la misma pinta: una mayúscula o un punto final delataría la verdad
      for (const o of ops) { o.v = o.v.replace(/[.\s]+$/, '') || o.v; o.v = o.v[0].toUpperCase() + o.v.slice(1); }
      const a = baraja(ops), vd = a.findIndex(o => o.verdad), veces = a.map(() => 0), sub = {};
      // Con mucha gente, cada móvil enseña la verdad y seis trolas, repartidas para que todas salgan parecido
      for (const id of baraja(this.vivos())) { const s = a.map((_, i) => i).filter(i => i !== vd && !a[i].by.includes(id)).sort((x, y) => veces[x] - veces[y] || Math.random() - .5).slice(0, 6); s.forEach(i => veces[i]++); sub[id] = baraja([...s, vd]); }
      R.d = { tipo: 'trola', p: R.hecho.p, a, sub, votos: {} }; return this.abre(25000);
    }
    if (R.g === 'ultima') { R.d = { tipo: 'ultima', p: R.p, a: baraja(Object.keys(R.tareas)).map(id => ({ ...de(id, 0), by: [id] })), votos: {} }; return this.abre(40000); }
    for (const d of R.duelos) d.a = baraja(d.q).map(id => { const i = R.tareas[id].findIndex(t => t.d === R.duelos.indexOf(d)); return { ...de(id, i), by: [id] }; });
    R.duelos = R.duelos.filter(d => d.a.length > 1); this.duelo();
  }

  // ---------- Votar ----------
  duelo() {
    const R = this.S.R; R.di++;
    if (R.di < R.duelos.length) { R.d = { ...R.duelos[R.di], votos: {} }; return this.abre(11000 + R.d.a.length * 2000); }
    if (R.g === 'monstruo' && R.bichos.length > 1 && R.di === R.duelos.length) { R.d = { tipo: 'adopta', p: ['¿A cuál adoptas?', 'Which one would you adopt?'], a: R.bichos.map((b, i) => ({ b: i, by: b.de })), votos: {} }; return this.abre(17000); }
    this.marcador();
  }
  // Las respuestas van saliendo una a una, al ritmo al que se leen en voz alta
  abre(ms) {
    const D = this.S.R.d, t0 = this.now(), txt = D.a[0].v && typeof D.a[0].v === 'string'; let t = t0 + (D.tipo === 'adopta' ? 1500 : D.tipo === 'trola' ? 2500 : 2200 + D.p[0].length * 62); D.rev = D.a.map(o => { const r = t; t += D.tipo === 'trola' ? 500 : txt ? 1300 + o.v.length * 62 : D.tipo === 'adopta' ? 900 : 2200; return r; }); D.voteAt = t; this.fase('voto', t - t0 + ms);
  }
  // Opciones que puede votar cada cual: todo menos lo suyo
  ops(id) { const D = this.S.R.d; if (D.tipo === 'trola') return D.sub[id] || D.a.map((_, i) => i).filter(i => !D.a[i].by.includes(id)).slice(0, 9); const o = D.a.map((_, i) => i); return D.tipo === 'adopta' ? o : o.filter(i => !D.a[i].by.includes(id)); }
  puede(id) { const n = this.ops(id).length; return n > 1 || (n === 1 && this.S.R.d.a.length < 2); }
  vota(id, v) {
    const S = this.S, D = S.R?.d; if (S.phase !== 'voto' || !S.players[id] || D.votos[id] != null || !this.puede(id) || this.now() < D.voteAt - 400) return; const ok = this.ops(id);
    if (D.tipo === 'ultima') { if (!Array.isArray(v)) return; const u = [...new Set(v.map(Number))].filter(i => ok.includes(i)).slice(0, 3); if (!u.length) return; D.votos[id] = u; } else { v = +v; if (!ok.includes(v)) return; D.votos[id] = v; }
    this.cambia(false); if (this.vivos().filter(i => this.puede(i)).every(i => D.votos[i] != null)) this.acorta(); return 'ok';
  }
  revela() {
    const S = this.S, R = S.R, D = R.d, V = Object.entries(D.votos); let ms = 7000; D.a.forEach(o => { o.vo = []; o.pts = 0; });
    if (D.tipo === 'trola') {
      for (const [id, i] of V) { const o = D.a[i]; o.vo.push(id); if (o.verdad) { this.suma(id, 400); this.est(id, 'verdad'); } else { this.est(id, 'picado'); for (const b of o.by) { this.suma(b, o.auto ? 100 : 200); this.est(b, 'engano'); } } }
      D.a.forEach(o => o.pts = o.verdad ? 400 : o.vo.length * (o.auto ? 100 : 200));
      D.orden = D.a.map((_, i) => i).filter(i => !D.a[i].verdad && D.a[i].vo.length).sort((a, b) => D.a[a].vo.length - D.a[b].vo.length).slice(-6); D.orden.push(D.a.findIndex(o => o.verdad)); ms = 2500 + D.orden.length * 3800 + 3500;
    } else if (D.tipo === 'ultima') {
      for (const [id, l] of V) l.forEach((i, k) => { D.a[i].vo.push(id); D.a[i].med = (D.a[i].med || 0) + 3 - k; });
      for (const o of D.a) { o.pts = Math.round((o.med || 0) * 150 * (o.auto ? .5 : 1)); o.by.forEach(b => { this.suma(b, o.pts); this.est(b, 'votos', o.vo.length); }); this.guarda(D, o, o.vo.length / Math.max(1, V.length)); } ms = 17000;
    } else {
      for (const [id, i] of V) D.a[i].vo.push(id); const n = V.length, base = (D.tipo === 'txt' ? 1000 : D.tipo === 'adopta' ? 600 : 1500) * R.x;
      for (const o of D.a) { const f = n ? o.vo.length / n : 0; o.pleno = D.tipo !== 'adopta' && n >= 3 && f === 1; o.pts = Math.round((base * f + (o.pleno ? 300 : 0)) * (o.auto ? .5 : 1) / 10) * 10; o.by.forEach(b => { this.suma(b, o.pts); this.est(b, D.tipo === 'foto' || D.tipo === 'adopta' ? 'arte' : 'votos', o.vo.length); if (o.pleno) this.est(b, 'pleno'); }); if (typeof o.v === 'string') this.guarda(D, o, f); }
      ms = 6500 + D.a.length * 900;
    }
    this.fase('revela', ms);
  }
  guarda(D, o, f) { if (o.auto || !o.vo.length) return; const F = this.S.frases; F.push({ p: D.p, v: o.v, by: o.by[0], n: o.vo.length, f: f + o.vo.length / 40 }); F.sort((a, b) => b.f - a.f); F.length = Math.min(F.length, 5); }
  sigue() { const R = this.S.R; if (R.g === 'trola') { if (++R.paso < 3) return this.escribe(); return this.marcador(); } if (R.g === 'ultima') return this.marcador(); this.duelo(); }
  marcador() { this.S.R.d = null; if (this.S.ri >= this.S.lista.length - 1) return this.podio(); this.fase('marcador', 9000 + Math.min(16, this.ps.length) * 200); }
  podio() {
    const S = this.S, pr = [], us = new Set(), top = (k, min, t, w) => { const c = Object.entries(S.est).filter(([i, e]) => S.players[i] && !us.has(i) && (e[k] || 0) >= min).sort((a, b) => b[1][k] - a[1][k])[0]; if (c) { us.add(c[0]); pr.push({ id: c[0], t, w: w.map(s => s.replace('#', c[1][k])) }); } };
    top('engano', 2, ['Trola de oro', 'Golden fibber'], ['Ha colado # mentiras', 'Fooled people # times']);
    top('picado', 2, ['Alma cándida', 'Sweet summer child'], ['Ha picado # veces', 'Fell for it # times']);
    top('arte', 2, ['Manos de artista', 'Artist’s hands'], ['# votos con sus dibujos', '# votes for their drawings']);
    top('pleno', 1, ['La sala a sus pies', 'The room at their feet'], ['Plenos conseguidos: #', 'Clean sweeps: #']);
    top('verdad', 2, ['Detector de bulos', 'Lie detector'], ['Ha cazado # verdades', 'Spotted # truths']);
    top('auto', 2, ['Mente en blanco', 'Blank mind'], ['# respuestas de emergencia', '# emergency answers']);
    S.premios = pr; S.R = null; S.pausa = 0; S.phase = 'podio'; S.desde = this.now(); S.until = 0; S.key++; this.cambia(true);
  }

  // ---------- Reloj ----------
  activo() { return !this.S.pausa && !['sala', 'podio'].includes(this.S.phase); }
  tick() {
    if (!this.activo()) return; const S = this.S, t = this.now();
    for (const p of this.ps) if (p.bot) this.juega(p.id, t);
    // También si quien faltaba se ha ido
    const l = S.phase === 'escribe' ? this.faltan() : S.phase === 'voto' ? this.vivos().filter(i => this.puede(i)) : null; if (l && t > (S.R.d?.voteAt || 0)) { const h = new Set(this.listos()); if (l.every(i => h.has(i))) this.acorta(); }
    if (t >= S.until + (S.phase === 'escribe' ? GRACIA : S.phase === 'voto' ? 600 : 0)) this.avanza();
  }
  juega(id, t) {
    const S = this.S, R = S.R;
    if (S.phase === 'escribe' && t - S.desde > 3500 && Math.random() < .12) { const T = R.tareas[id] || [], i = T.findIndex((_, j) => !R.resp[id][j]); if (i >= 0) { if (T[i].k === 'dib') this.responde(id, { i, v: garabato(1000, T[i].c < 3 ? 640 : 1000) }); else { R.resp[id][i] = { v: R.g === 'trola' ? toca(R.hecho.m) : toca(COMODIN)[0], b: 0, auto: 1 }; this.cambia(false); if (this.listos().length >= this.faltan().length) this.acorta(); } } }
    else if (S.phase === 'voto' && t > R.d.voteAt + 1200 && Math.random() < .2 && R.d.votos[id] == null && this.puede(id)) { const o = baraja(this.ops(id)); this.vota(id, R.d.tipo === 'ultima' ? o.slice(0, 3) : o[0]); }
  }

  // ---------- Lo que ve cada pantalla ----------
  comun() {
    const S = this.S, fin = ['marcador', 'podio'].includes(S.phase), R = S.R;
    return { t: 'guasa', T: this.now(), code: S.code, key: S.key, phase: S.phase, desde: S.desde, until: S.until, pausa: S.pausa, ri: S.ri, nr: S.lista.length, lista: S.lista, g: R?.g || null, paso: R?.paso, x: R?.x, vip: this.vip(), set: S.set,
      players: this.ps.map(p => ({ id: p.id, n: p.n, name: p.name, av: p.av, ph: p.ph, on: p.on, bot: p.bot, pts: fin ? p.pts : undefined, gan: fin ? R?.gan[p.id] || 0 : undefined })) };
  }
  bicho(b) { return this.S.R.bichos[b]; }
  tele() {
    const S = this.S, R = S.R, o = { ...this.comun(), listos: this.listos(), faltan: S.phase === 'escribe' ? this.faltan() : S.phase === 'voto' ? this.vivos().filter(i => this.puede(i)) : [] };
    if (S.phase === 'escribe') { if (R.g === 'trola') o.p = R.hecho.p; if (R.g === 'ultima') o.p = R.p; }
    if (S.phase === 'voto' || S.phase === 'revela') { const D = R.d, rev = S.phase === 'revela'; o.d = { tipo: D.tipo, p: D.p, modelo: D.modelo, rev: D.rev, voteAt: D.voteAt, orden: rev ? D.orden : undefined, n: R.di + 1, de: R.duelos.length + (R.g === 'monstruo' && R.bichos.length > 1 ? 1 : 0), bicho: D.b != null ? this.bicho(D.b).partes : undefined, a: D.a.map(a => ({ v: a.v, bicho: a.b != null ? this.bicho(a.b).partes : undefined, ...(rev ? { by: a.by, vo: a.vo, pts: a.pts, pleno: a.pleno, auto: a.auto, verdad: a.verdad, med: a.med } : {}) })) }; }
    if (S.phase === 'podio') { o.premios = S.premios; o.frases = S.frases.filter(f => S.players[f.by]).slice(0, 3); }
    return o;
  }
  movil(id) {
    const S = this.S, R = S.R, o = { ...this.comun(), yo: id };
    if (S.phase === 'escribe') { o.tareas = (R.tareas[id] || []).map(t => ({ k: t.k, p: t.p, modelo: t.modelo, c: t.c, trola: t.trola, bicho: t.b != null && t.k === 'txt' ? this.bicho(t.b).partes : undefined })); o.hechas = (R.resp[id] || []).map(r => r && !r.b ? 1 : 0); }
    if (S.phase === 'voto') { const D = R.d, ok = this.ops(id); o.d = { tipo: D.tipo, p: D.p, modelo: D.modelo, voteAt: D.voteAt, puede: this.puede(id), ya: D.votos[id] != null, mio: D.a.some(a => a.by.includes(id)), bicho: D.b != null ? this.bicho(D.b).partes : undefined, a: this.puede(id) ? ok.map(i => ({ i, v: D.a[i].v, bicho: D.a[i].b != null ? this.bicho(D.a[i].b).partes : undefined })) : [] }; }
    if (S.phase === 'revela') { const D = R.d, mio = D.a.filter(a => a.by.includes(id)); let g = mio.reduce((s, a) => s + a.pts, 0); const v = D.votos[id], acierto = D.tipo === 'trola' && v != null && D.a[v].verdad; if (acierto) g += 400; o.res = { tipo: D.tipo, gan: g, mio: mio.length > 0, pleno: mio.some(a => a.pleno), votos: mio.reduce((s, a) => s + a.vo.length, 0), acierto, pico: D.tipo === 'trola' && v != null && !acierto ? D.a[v].by : null, largo: D.tipo === 'trola' ? 2500 + (D.orden.length - 1) * 3800 : 2200 }; }
    return o;
  }
}
