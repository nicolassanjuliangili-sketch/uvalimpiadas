// ¿Dónde estamos?: partida del móvil, práctica y retransmisión en la tele
import { BY, N, GeoCore, pick, score, dtxt, nf } from '../shared/geo.js';
import { Pano, photo, forget } from './pano.js'; import { GeoMap, world } from './geomap.js';
import { colorOf, faceURL, loadImg, charSVG, uri, el, esc } from './art.js'; import { sfx } from './audio.js'; import { store } from './net.js';

const buzz = p => { try { navigator.vibrate?.(p); } catch {} }, yaw = (s, i) => (s % 628) / 100 + i * 2.1;
const mark = (p, code, o) => { const m = { c: colorOf(p), u: 0, ...o }; loadImg(faceURL(p, code)).catch(() => loadImg(uri(charSVG(p.av || 0)))).then(im => { m.im = im; if (m.map) m.map.dirty = true; }, () => {}); return m; };
export const preGeo = places => { world().catch(() => {}); photo(places[0], 1920).catch(() => {}); };
const cred = p => `Foto: ${esc(p.by)}, ${p.lic}, Wikimedia Commons`;

export class GeoView {
  constructor(root, { race, players, me, now, send, code, onEnd }) {
    Object.assign(this, { race, me, now, send, code, onEnd }); this.P = new Map(players.map(p => [p.id, p])); this.spect = !race.ids.includes(me); this.i = -1; this.ph = ''; this.count = 9; this.last = performance.now(); this.km = [];
    this.root = el(`<div class="race geo"><canvas class="pan"></canvas><div class="gtop"><div class="pips">${race.places.map(() => '<i></i>').join('')}</div><b class="gt" hidden></b></div><div class="ghint">Arrastra para mirar alrededor</div><div class="gload" hidden>Cargando la foto…</div>
      <section class="gmap"><canvas></canvas><button class="ex" aria-label="Ampliar o reducir el mapa"><svg viewBox="0 0 40 40"><path d="M23 7h10v10M33 7 22 18M17 33H7V23M7 33l11-11"/></svg></button><div class="zm"><button aria-label="Acercar">+</button><button aria-label="Alejar">−</button></div></section><button class="btn gok" disabled></button><section class="rev" hidden></section><div class="big"></div><div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><b>Gira el móvil</b><span>Se juega en vertical</span></div></div>`);
    root.append(this.root); this.q = s => this.root.querySelector(s); this.pano = new Pano(this.q('.pan'), { spin: .06, onLook: () => { this.q('.ghint').classList.add('bye'); this.open(false); } }); this.map = new GeoMap(this.q('.gmap canvas'), { pick: (la, lo) => this.put(la, lo) });
    for (const n of ['touchstart', 'touchmove']) this.root.addEventListener(n, e => { if (!e.target.closest('button')) e.preventDefault(); }, { passive: false }); this.root.addEventListener('contextmenu', e => e.preventDefault()); this.q('.ex').onclick = () => this.open(); const [a, b] = this.root.querySelectorAll('.zm button'); a.onclick = () => this.map.step(2.4); b.onclick = () => this.map.step(1 / 2.4); this.q('.gok').onclick = () => this.ok();
    preGeo(race.places); this.root.classList.add('pre'); this.label(); const f = () => { if (this.dead) return; this.raf = requestAnimationFrame(f); this.frame(); }; f();
  }
  debug() { this.dbg = !this.dbg; this.q('.fps').hidden = !this.dbg; }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); this.pano.dispose(); this.root.remove(); forget(); }
  open(v = !this.wide) { if (this.ph === 'show' || this.wide === v) return; this.wide = v; this.root.classList.toggle('wide', v); }
  put(la, lo) { if (this.ph !== 'look' || this.sent || this.spect || this.now() < this.from) return; const p = this.P.get(this.me); if (!this.pin) { this.pin = mark(p, this.code, { r: 20, map: this.map }); this.map.marks = [this.pin]; } Object.assign(this.pin, { la, lo, u: 0 }); this.map.dirty = true; sfx('join'); buzz(10); this.send({ t: 'pin', i: this.i, la, lo }); this.label(); }
  ok() { if (!this.pin || this.sent || this.ph !== 'look') return; this.sent = true; this.send(this.lastPin = { t: 'pin', i: this.i, la: this.pin.la, lo: this.pin.lo, ok: true }); sfx('got'); buzz(25); this.open(false); this.label(); }
  label() { const b = this.q('.gok'), m = this.miss ?? this.race.ids.length; b.disabled = !this.pin || this.sent; b.classList.toggle('sent', !!this.sent); b.textContent = this.spect ? 'Entras en la próxima prueba' : this.sent ? (m > 0 ? `Marcado. Faltan ${m}` : 'Marcado') : this.pin ? 'Estoy aquí' : 'Toca el mapa para marcar'; }
  msg(m) {
    if (m.t !== 's') return; this.from = m.from; this.until = m.until; this.miss = this.race.ids.length - m.k.length;
    if (m.i !== this.i || (m.ph === 'look' && this.ph === 'show')) this.next(m.i); if (m.ph === 'look' && m.k.includes(this.me) && !this.sent) { this.sent = true; } if (m.ph === 'look' && this.sent && this.lastPin?.i === m.i && !m.k.includes(this.me) && this.now() - (this.rs || 0) > 1500) { this.rs = this.now(); this.send(this.lastPin); }
    this.label(); if (m.ph === 'show' && this.ph !== 'show' && m.g) this.reveal(m.g);
  }
  next(i) {
    this.i = i; this.ph = 'look'; this.pin = null; this.sent = false; this.open(false); this.root.classList.remove('show'); this.q('.rev').hidden = true; this.map.marks = []; this.map.target = null; this.map.pick = (a, b) => this.put(a, b); this.map.home(); const L = this.race.places; forget(L.slice(i, i + 2)); this.pano.fov = 74; this.pano.spin = .06; this.pano.show(L[i], yaw(this.race.seed, i)); this.pre = L[i + 1]; this.root.querySelectorAll('.pips i').forEach((e, j) => { e.className = j < i ? 'was' : j === i ? 'on' : ''; }); this.root.classList.toggle('one', i > 0);
  }
  reveal(g) {
    this.ph = 'show'; this.wide = false; this.root.classList.remove('wide'); this.root.classList.add('show'); const p = BY[this.race.places[this.i]], me = g.find(q => q[0] === this.me), d = me?.[3], M = this.map; this.km[this.i] = d ?? null; M.pick = () => {}; M.marks = g.filter(q => q[0] !== this.me).map(([id, la, lo]) => ({ la, lo, c: colorOf(this.P.get(id) || { n: 0, team: -1 }), u: 1, dot: 1, noline: 1 })); if (me) M.marks.push(this.pin && Math.abs(this.pin.la - me[1]) < .01 ? this.pin : (this.pin = mark(this.P.get(this.me), this.code, { la: me[1], lo: me[2], r: 20, map: M }))); M.target = { la: p.la, lo: p.lo, u: 0, w: .9 };
    const best = [...g].sort((a, b) => a[3] - b[3])[0], win = best?.[0] === this.me && g.length > 1; const r = this.q('.rev'); r.hidden = false; r.innerHTML = `<b class="${d != null && d < 150 ? 'top' : ''}">${this.spect ? esc(p.c) : d == null ? 'Sin marcar' : d < 1 ? '¡Clavado!' : `A ${dtxt(d).slice(2)}`}</b>${win ? '<em>Nadie se ha acercado más</em>' : ''}<h2>${esc(p.n)}</h2><p>${esc(p.c)}. ${esc(p.fact)}</p><small>${cred(p)}</small>`;
    setTimeout(() => { if (this.dead || this.ph !== 'show') return; const h = r.offsetHeight; M.fit([[p.la, p.lo], ...(me ? [[me[1], me[2]]] : [])], [90, 50, h + 40, 50], 5200, 1.2); }, 60); setTimeout(() => { if (this.dead) return; sfx(d == null ? 'trap' : d < 150 ? 'fin' : d < 1500 ? 'box' : 'got'); buzz(d != null && d < 150 ? [60, 40, 60, 40, 140] : 40); }, 950);
  }
  final() { const d = this.q('.done'), s = this.km.reduce((a, k) => a + score(k), 0); d.hidden = false; this.fin = true; d.innerHTML = `<small>Tu puntería</small><b>${Math.round(s / 50 / N)} %</b><div class="tr">${this.km.map(k => `<i class="${k != null && k < 150 ? 'on' : ''}">${k == null ? '—' : nf(k)}</i>`).join('')}</div><p>km de error en cada sitio</p><button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>`; d.onclick = e => { const a = e.target.dataset?.a; if (a) this.onEnd(a); }; sfx('fin'); }
  frame() {
    const n = performance.now(), raw = (n - this.last) / 1000, dt = Math.min(.1, raw); this.last = n; const now = this.now(), t = (now - this.race.startAt) / 1000, left = Math.max(0, Math.ceil(-t));
    if (left !== this.count) { const b = this.q('.big'); if (left > 3) { if (!b.firstChild) b.innerHTML = '<div class="sm">Mira y adivina</div>'; } else if (left > 0) { b.innerHTML = `<div>${left}</div>`; sfx('beep'); } else { this.root.classList.remove('pre'); b.innerHTML = ''; if (this.count < 9) sfx('go'); } this.count = left; }
    this.pano.frame(dt); this.map.frame(dt); const g = this.q('.gt'), s = Math.max(0, Math.ceil((this.until - now) / 1000)), on = this.ph === 'look' && now >= this.from && t >= 0; if (g.hidden === on) g.hidden = !on; if (on && this.sec !== s) { this.sec = s; g.textContent = s; g.classList.toggle('hot', s <= 10); if (s <= 5 && s > 0 && !this.sent) sfx('beep'); if (s === 10 && !this.pin) this.toast(); }
    const ld = on && !this.pano.ready; if (this.q('.gload').hidden === ld) this.q('.gload').hidden = !ld; if (this.pre && this.pano.ready && now > this.from + 5000) { const k = this.pre; this.pre = null; photo(k, 1920).then(() => photo(k, 3840)).catch(() => {}); }
    if (this.dbg) { this.ft = (this.ft || 16) * .95 + raw * 50; this.q('.fps').textContent = `${Math.round(1000 / this.ft)} fps${this.ping ? ' · ' + Math.round(this.ping()) + ' ms' : ''}`; }
  }
  toast() { const h = this.q('.ghint'); h.textContent = 'Quedan 10 segundos: marca algo'; h.classList.remove('bye'); setTimeout(() => h.classList.add('bye'), 3500); }
}
export function practiceGeo(root, me, { onExit }) {
  const bots = ['Paquita', 'Turbo', 'Curro'].map((name, i) => ({ id: 'b' + i, name, av: (i * 5 + 3 + (me.av || 0)) % 12, n: i + 1, team: -1, bot: true })), players = [...bots, { ...me, id: 'me', n: 0, team: -1 }], ids = players.map(p => p.id), bag = store.get('pg') || [], places = pick(bag), startAt = Date.now() + 3300, now = () => Date.now(); let view; store.set('pg', bag);
  const core = new GeoCore({ ids, bots: bots.map(b => b.id), places, startAt, now, emit() {} }), cur = {}, stop = cur.stop = () => { clearInterval(iv); view.destroy(); };
  cur.view = view = new GeoView(root, { race: { seed: Math.random() * 1e9 | 0, startAt, ids, places }, players, me: 'me', now, send: m => core.handle('me', m), onEnd: a => { stop(); onExit(a === 'again'); } }); view.msg(core.snap(true)); const iv = setInterval(() => { if (core.over(now(), () => true)) { clearInterval(iv); view.final(); return; } const s = core.snap(); if (s) view.msg(s); }, 100);
  const x = el('<button class="quit" aria-label="Salir">×</button>'); x.onclick = () => { stop(); onExit(); }; view.root.append(x); view.core = core; return cur;
}

export class GeoTV {
  constructor(r, { P, now, code, before }) {
    Object.assign(this, { race: r, P, now, code }); this.i = -1; this.ph = ''; this.count = 9;
    this.root = el(`<div id="tv" class="gtv pre"><canvas class="pan"></canvas><div class="tm"><canvas></canvas></div><div class="lap" hidden></div><b class="gt" hidden></b><div class="gload" hidden>Cargando la foto…</div><div class="wall2">${r.ids.map(id => `<img data-id="${id}" data-av="${P(id).av}" class="face" style="--c:${colorOf(P(id))}" src="${faceURL(P(id), code)}" alt="">`).join('')}</div><section class="info" hidden></section><div class="big"></div>${r.dbl ? '<div class="x2">Puntos dobles</div>' : ''}</div>`); document.body.insertBefore(this.root, before); this.q = s => this.root.querySelector(s);
    this.pano = new Pano(this.q('.pan'), { fov: 68, spin: .1, touch: false }); this.map = new GeoMap(this.q('.tm canvas'), { big: Math.max(1, innerHeight / 640), small: .64 }); preGeo(r.places); this.last = performance.now(); const f = () => { if (this.dead) return; this.raf = requestAnimationFrame(f); if (!this.pause) this.frame(); }; f();
  }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); this.pano.dispose(); this.root.remove(); forget(); }
  msg(m) {
    if (m.t !== 's') return; this.from = m.from; this.until = m.until; if (m.i !== this.i || (m.ph === 'look' && this.ph === 'show')) this.next(m.i);
    if (m.ph === 'look') { const k = new Set(m.k); let nw = false; for (const e of this.root.querySelectorAll('.wall2 img')) { const o = k.has(e.dataset.id); if (o && !e.classList.contains('ok')) nw = true; e.classList.toggle('ok', o); } if (nw) sfx('join'); } else if (this.ph !== 'show' && m.g) this.reveal(m.g);
  }
  next(i) { const L = this.race.places, k = L[i], p = BY[k]; this.i = i; this.ph = 'look'; this.root.classList.remove('show'); this.q('.info').hidden = true; this.map.marks = []; this.map.target = null; for (const e of this.root.querySelectorAll('.wall2 img')) e.classList.remove('ok'); forget(L.slice(i, i + 2)); this.pano.show(k, yaw(this.race.seed, i), p.w > 4200 && p.w <= Math.min(8704, this.pano.max || 0)); this.pre = L[i + 1]; const l = this.q('.lap'); l.hidden = false; l.textContent = `Sitio ${i + 1} de ${L.length}`; }
  reveal(g) {
    this.ph = 'show'; const p = BY[this.race.places[this.i]], M = this.map, S = [...g].sort((a, b) => a[3] - b[3]), few = g.length <= 14; this.root.classList.add('show'); M.refit = null; M.an = null; M.home(); M.marks = S.map(([id, la, lo], j) => mark(this.P(id), this.code, { la, lo, r: g.length > 18 ? 17 : 21, w: .7 + j * Math.min(.12, 1.6 / S.length), map: M, name: few || j < 3 ? this.P(id).name : '' })).reverse(); M.target = { la: p.la, lo: p.lo, u: 0, w: 2.6 };
    const b = S[0], I = this.q('.info'); I.hidden = false; I.innerHTML = `<h2>${esc(p.n)}</h2><h3>${esc(p.c)}</h3><p>${esc(p.fact)}</p>${b ? `<div class="near"><img class="face" data-av="${this.P(b[0]).av}" style="--c:${colorOf(this.P(b[0]))}" src="${faceURL(this.P(b[0]), this.code)}" alt=""><span>Quien más se acerca<b>${esc(this.P(b[0]).name)}</b>${dtxt(b[3])}</span></div>` : '<p><b>Nadie ha marcado nada.</b></p>'}<small>${cred(p)}</small>`;
    const all = [[p.la, p.lo], ...S.map(q => [q[1], q[2]])], pad = () => { const h = innerHeight, w = innerWidth; return [h * .15, w * .06, h * .12, w * .34]; }, at = this.i; setTimeout(() => { if (!this.dead && this.i === at) M.fit(all, pad(), 4200, 1.3); }, 350); setTimeout(() => sfx('drum'), 900); setTimeout(() => { if (!this.dead) sfx('fin'); }, 2700);
    // Después, de cerca: el sitio y quienes más se han acercado
    const cl = S.filter((q, j) => j < 6 && q[3] < Math.max(400, b[3] * 3)).map(q => [q[1], q[2]]); if (S.length > 1 && cl.length && S.at(-1)[3] > 1200) setTimeout(() => { if (!this.dead && this.i === at && this.ph === 'show') M.fit([[p.la, p.lo], ...cl], pad(), 9000, 1.6); }, 6000);
  }
  frame() {
    const n = performance.now(), dt = Math.min(.1, (n - this.last) / 1000); this.last = n; const now = this.now(), t = (now - this.race.startAt) / 1000, left = Math.max(0, Math.ceil(-t));
    if (left !== this.count) { const b = this.q('.big'); if (left > 3) { if (!b.firstChild) b.innerHTML = '<div class="win">¿Dónde estamos?</div>'; } else if (left > 0) { b.innerHTML = `<div>${left}</div>`; sfx('beep'); } else { this.root.classList.remove('pre'); b.innerHTML = ''; if (this.count < 9) sfx('go'); } this.count = left; }
    if (this.ph === 'look') { this.pano.pitch = Math.sin(n / 9000) * .1; this.pano.frame(dt); } if (this.ph === 'show') this.map.frame(dt); const g = this.q('.gt'), s = Math.max(0, Math.ceil((this.until - now) / 1000)), on = this.ph === 'look' && t >= 0 && now >= this.from; if (g.hidden === on) g.hidden = !on; if (on && this.sec !== s) { this.sec = s; g.textContent = s; g.classList.toggle('hot', s <= 10); if (s <= 10 && s > 0) sfx('beep'); }
    const ld = on && !this.pano.ready; if (this.q('.gload').hidden === ld) this.q('.gload').hidden = !ld; if (this.pre && this.pano.ready && now > this.from + 4000) { const k = this.pre; this.pre = null; photo(k, 1920).then(() => photo(k, 3840)).catch(() => {}); }
  }
}
// Mapamundi con las caras de la sala mientras se explican las reglas
export function geoIntro(cv, ps, code) {
  const M = new GeoMap(cv, { big: Math.max(1, innerHeight / 700) }), S = [[40.4, -3.7], [-13.2, -72.5], [35.7, 139.7], [40.7, -74], [-34, 18.4], [64.1, -21.9], [55.7, 37.6], [-33.9, 151.2], [19.4, -99.1], [27.2, 78]]; let l = performance.now(), T = 0; world().then(() => { M.marks = ps.slice(0, 10).map((p, i) => mark(p, code, { la: S[i][0], lo: S[i][1], r: 22, w: .5 + i * .25, map: M })); }, () => {});
  const f = () => { if (!cv.isConnected) return; requestAnimationFrame(f); const n = performance.now(), dt = Math.min(.05, (n - l) / 1000); l = n; T += dt; M.x += dt * .012; M.dirty = true; M.frame(dt); }; f();
}
