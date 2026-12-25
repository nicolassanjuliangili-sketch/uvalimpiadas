// ¿Cuánto cuesta?: partida del móvil, práctica y retransmisión en la tele
import { BYP, PriceCore, pickDemo, icons, eur, scoreP, HIT } from '../shared/price.js';
import { nf } from '../shared/geo.js'; import { colorOf, faceURL, el, esc } from './art.js'; import { sfx } from './audio.js';
const buzz = p => { try { navigator.vibrate?.(p); } catch {} }, load = k => icons(BYP[k].ic).map(s => { const i = new Image(); i.src = s; return i; });
export const prePrice = L => L.forEach(load);
export const pic = t => { const L = icons(t.ic); return `<div class="pic n${L.length}">${L.map(s => `<img src="${s}" alt="">`).join('')}</div>`; };
const how = d => Math.abs(d) < HIT ? '¡Clavado!' : d < 0 ? 'Te has quedado corto' : 'Te has pasado';
// El precio sale rodando, como en un marcador
function roll(e, to, ms = 900) { const t0 = performance.now(), f = () => { if (!e.isConnected) return; const u = Math.min(1, (performance.now() - t0) / ms), k = 1 - (1 - u) ** 3; e.textContent = u < 1 ? eur(to > 100 ? Math.round(to * k) : to * k) : eur(to); if (u < 1) requestAnimationFrame(f); }; f(); }

export class PriceView {
  constructor(root, { race, players, me, now, send, code, onEnd }) {
    Object.assign(this, { race, me, now, send, code, onEnd }); this.P = new Map(players.map(p => [p.id, p])); this.spect = !race.ids.includes(me); this.i = -1; this.ph = ''; this.count = 9; this.s = ''; this.km = []; const p = this.P.get(me);
    this.root = el(`<div class="race price pre"><div class="gtop"><div class="pips">${race.places.map(() => '<i></i>').join('')}</div><b class="gt" hidden></b></div><section class="what"></section><section class="say"><img class="face" data-av="${p?.av || 0}" style="--c:${p ? colorOf(p) : '#ccc'}" src="${p ? faceURL(p, code) : ''}" alt=""><output><b></b><span>€</span></output></section><section class="keys">${['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', '<'].map(k => `<button data-k="${k}"${k === '<' ? ' aria-label="Borrar"' : ''}>${k === '<' ? '<svg viewBox="0 0 48 36"><path d="M16 3h28v30H16L3 18zM23 12l12 12M35 12 23 24"/></svg>' : k}</button>`).join('')}</section><button class="btn gok" disabled></button><section class="rev" hidden></section><div class="big"></div><div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><b>Gira el móvil</b><span>Se juega en vertical</span></div></div>`);
    root.append(this.root); this.q = s => this.root.querySelector(s); this.root.addEventListener('contextmenu', e => e.preventDefault()); this.q('.keys').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b) { e.preventDefault(); this.key(b.dataset.k); b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 110); } }); this.q('.gok').onclick = () => this.ok();
    this.kd = e => { if (/^[0-9]$/.test(e.key)) this.key(e.key); else if (e.key === ',' || e.key === '.') this.key(','); else if (e.key === 'Backspace') this.key('<'); else if (e.key === 'Enter') { e.preventDefault(); this.ok(); } }; addEventListener('keydown', this.kd); prePrice(race.places); this.draw(); const f = () => { if (this.dead) return; this.raf = requestAnimationFrame(f); this.frame(); }; f();
  }
  debug() { this.dbg = !this.dbg; this.q('.fps').hidden = !this.dbg; }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); removeEventListener('keydown', this.kd); this.root.remove(); }
  get v() { return +this.s.replace(',', '.') || 0; }
  key(k) {
    if (this.ph !== 'look' || this.sent || this.spect || this.now() < this.from) return; let s = this.s; if (k === '<') s = s.slice(0, -1); else if (k === ',') { if (s.includes(',')) return; s = (s || '0') + ','; } else { const [a, b] = s.split(','); if (b !== undefined ? b.length >= 2 : a.length >= 7) return buzz(30); s = s === '0' ? k : s + k; }
    this.s = s; sfx('gate'); buzz(8); clearTimeout(this.tt); this.tt = setTimeout(() => { if (this.v && !this.sent && this.ph === 'look') this.send({ t: 'pin', i: this.i, v: this.v }); }, 500); this.draw();
  }
  draw() { const [a, b] = this.s.split(','), o = this.q('.say b'); o.textContent = this.s ? nf(+a) + (b !== undefined ? ',' + b : '') : '0'; this.q('.say').classList.toggle('no', !this.s); this.q('.say').classList.toggle('lg', o.textContent.length > 7); this.label(); }
  ok() { if (!this.v || this.sent || this.ph !== 'look' || this.now() < this.from) return; clearTimeout(this.tt); this.sent = true; this.send(this.lastPin = { t: 'pin', i: this.i, v: this.v, ok: true }); sfx('got'); buzz(25); this.label(); }
  label() { const b = this.q('.gok'), m = this.miss ?? this.race.ids.length; this.root.classList.toggle('sent', !!this.sent); b.disabled = !this.v || this.sent; b.classList.toggle('sent', !!this.sent); b.textContent = this.spect ? 'Entras en la próxima prueba' : this.sent ? (m > 0 ? `Dicho. Faltan ${m}` : 'Dicho') : this.v ? 'Este es mi precio' : 'Di un precio'; }
  msg(m) {
    if (m.t !== 's') return; this.from = m.from; this.until = m.until; this.miss = this.race.ids.length - m.k.length; if (m.i !== this.i || (m.ph === 'look' && this.ph === 'show')) this.next(m.i); if (m.ph === 'look' && m.k.includes(this.me)) this.sent = true; if (m.ph === 'look' && this.sent && this.lastPin?.i === m.i && !m.k.includes(this.me) && this.now() - (this.rs || 0) > 1500) { this.rs = this.now(); this.send(this.lastPin); }
    this.label(); if (m.ph === 'show' && this.ph !== 'show' && m.g) this.reveal(m.g);
  }
  next(i) { this.i = i; this.ph = 'look'; this.s = ''; this.sent = false; const t = BYP[this.race.places[i]]; this.root.classList.remove('show'); this.q('.rev').hidden = true; const w = this.q('.what'); w.innerHTML = `${pic(t)}<h2>${esc(t.n)}</h2><p>${esc(t.d)}</p>`; w.className = 'what'; void w.offsetWidth; w.className = 'what in'; this.root.querySelectorAll('.pips i').forEach((e, j) => { e.className = j < i ? 'was' : j === i ? 'on' : ''; }); this.draw(); }
  reveal(g) {
    this.ph = 'show'; const t = BYP[this.race.places[this.i]], me = g.find(q => q[0] === this.me), d = me?.[2]; this.km[this.i] = d ?? null; const best = [...g].sort((a, b) => scoreP(b[2]) - scoreP(a[2]))[0], win = best?.[0] === this.me && g.length > 1, hit = d != null && Math.abs(d) < HIT; this.root.classList.add('show'); const r = this.q('.rev'); r.hidden = false;
    r.innerHTML = `<small>Cuesta</small><b class="pr0"><i>?</i> €</b><div class="v">${this.spect ? '' : d == null ? '<h3>No has dicho nada</h3>' : `<h3 class="${hit ? 'top' : d > 0 ? 'over' : ''}">${how(d)}</h3><p>${hit ? '' : `Has dicho <strong>${eur(me[1])} €</strong>${d > 0 ? ', y pasarse vale la mitad' : ''}`}</p>`}${win ? '<em>Nadie se ha acercado más</em>' : ''}</div><small class="src">${esc(t.src)}</small>`;
    setTimeout(() => { if (this.dead || this.ph !== 'show') return; roll(r.querySelector('i'), t.p); }, 1200); setTimeout(() => { if (this.dead || this.ph !== 'show') return; r.classList.add('go'); sfx(d == null ? 'trap' : hit || win ? 'fin' : d > 0 ? 'hurt' : 'box'); buzz(hit || win ? [60, 40, 60, 40, 140] : 40); }, 2150); r.classList.remove('go');
  }
  final() { const d = this.q('.done'), s = this.km.reduce((a, k) => a + scoreP(k), 0); d.hidden = false; d.innerHTML = `<small>Tu ojo para los precios</small><b>${Math.round(s / 250)} %</b><div class="tr">${this.km.map(k => `<i class="${k != null && Math.abs(k) < .1 ? 'on' : ''}">${k == null ? '—' : Math.abs(k) < HIT ? 'clavado' : k > 9 ? '×' + nf(k + 1) : (k > 0 ? '+' : '−') + Math.max(1, Math.round(Math.abs(k) * 100)) + ' %'}</i>`).join('')}</div><p>tu desvío en cada precio</p><button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>`; d.onclick = e => { const a = e.target.dataset?.a; if (a) this.onEnd(a); }; sfx('fin'); }
  frame() {
    const now = this.now(), t = (now - this.race.startAt) / 1000, left = Math.max(0, Math.ceil(-t));
    if (left !== this.count) { const b = this.q('.big'); if (left > 3) { if (!b.firstChild) b.innerHTML = '<div class="sm">¿Cuánto cuesta?</div>'; } else if (left > 0) { b.innerHTML = `<div>${left}</div>`; sfx('beep'); } else { this.root.classList.remove('pre'); b.innerHTML = ''; if (this.count < 9) sfx('go'); const w = this.q('.what'); w.classList.remove('in'); void w.offsetWidth; w.classList.add('in'); } this.count = left; }
    const g = this.q('.gt'), s = Math.max(0, Math.ceil((this.until - now) / 1000)), on = this.ph === 'look' && now >= this.from && t >= 0; if (g.hidden === on) g.hidden = !on; if (on && this.sec !== s) { this.sec = s; g.textContent = s; g.classList.toggle('hot', s <= 10); if (s <= 5 && s > 0 && !this.sent) sfx('beep'); } if (this.dbg && this.ping) this.q('.fps').textContent = Math.round(this.ping()) + ' ms';
  }
}
export function practicePrice(root, me, { onExit }) {
  const bots = ['Paquita', 'Turbo', 'Curro'].map((name, i) => ({ id: 'b' + i, name, av: (i * 5 + 3 + (me.av || 0)) % 12, n: i + 1, team: -1, bot: true })), players = [...bots, { ...me, id: 'me', n: 0, team: -1 }], ids = players.map(p => p.id), places = pickDemo(practicePrice.used ||= []), startAt = Date.now() + 3300, now = () => Date.now(); let view;
  const core = new PriceCore({ ids, bots: bots.map(b => b.id), places, startAt, now, emit() {} }), cur = {}, stop = cur.stop = () => { clearInterval(iv); view.destroy(); };
  cur.view = view = new PriceView(root, { race: { startAt, ids, places }, players, me: 'me', now, send: m => core.handle('me', m), onEnd: a => { stop(); onExit(a === 'again'); } }); view.msg(core.snap(true)); const iv = setInterval(() => { if (core.over(now(), () => true)) { clearInterval(iv); view.final(); return; } const s = core.snap(); if (s) view.msg(s); }, 100);
  const x = el('<button class="quit" aria-label="Salir">×</button>'); x.onclick = () => { stop(); onExit(); }; view.root.append(x); view.core = core; return cur;
}

export class PriceTV {
  constructor(r, { P, now, code, before }) {
    Object.assign(this, { race: r, P, now, code }); this.i = -1; this.ph = ''; this.count = 9; prePrice(r.places); const f0 = id => `class="face" data-av="${P(id).av}" style="--c:${colorOf(P(id))}" src="${faceURL(P(id), code)}" alt=""`; this.f0 = f0;
    this.root = el(`<div id="tv" class="ptv pre"><div class="rays"></div><div class="lap" hidden></div><b class="gt" hidden></b><section class="what"></section><section class="cost"><small></small><div class="tag"><b>?</b><span>€</span></div><p class="src"></p></section><section class="line"></section><div class="wall2${r.ids.length > 14 ? ' many' : ''}">${r.ids.map(id => `<img data-id="${id}" ${f0(id)}>`).join('')}</div><div class="big"></div>${r.dbl ? '<div class="x2">Puntos dobles</div>' : ''}</div>`); document.body.insertBefore(this.root, before); this.q = s => this.root.querySelector(s); const f = () => { if (this.dead) return; this.raf = requestAnimationFrame(f); if (!this.pause) this.frame(); }; f();
  }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); this.root.remove(); }
  msg(m) {
    if (m.t !== 's') return; this.from = m.from; this.until = m.until; if (m.i !== this.i || (m.ph === 'look' && this.ph === 'show')) this.next(m.i);
    if (m.ph === 'look') { const k = new Set(m.k); let nw = false; for (const e of this.root.querySelectorAll('.wall2 img')) { const o = k.has(e.dataset.id); if (o && !e.classList.contains('ok')) nw = true; e.classList.toggle('ok', o); } if (nw) sfx('join'); } else if (this.ph !== 'show' && m.g) this.reveal(m.g);
  }
  next(i) { const t = BYP[this.race.places[i]]; this.i = i; this.ph = 'look'; this.root.classList.remove('show', 'told'); for (const e of this.root.querySelectorAll('.wall2 img')) e.classList.remove('ok'); const w = this.q('.what'); w.innerHTML = `${pic(t)}<h2>${esc(t.n)}</h2><p>${esc(t.d)}</p>`; w.className = 'what'; void w.offsetWidth; w.className = 'what in'; this.q('.cost small').textContent = '¿Cuánto cuesta?'; this.q('.tag b').textContent = '?'; this.q('.src').textContent = ''; this.q('.line').innerHTML = ''; const l = this.q('.lap'); l.hidden = false; l.textContent = `Precio ${i + 1} de ${this.race.places.length}`; }
  // Las caras caen en una línea: a la izquierda quien se queda corto y a la derecha quien se pasa
  reveal(g) {
    this.ph = 'show'; const at = this.i, t = BYP[this.race.places[at]], L = this.q('.line'), X = d => 50 + Math.max(-1, Math.min(1, Math.log(Math.max(1e-4, 1 + d)) / Math.log(4))) * 45, rem = parseFloat(getComputedStyle(document.documentElement).fontSize), W = innerWidth, side = Math.max(g.filter(q => q[2] <= HIT).length, g.filter(q => q[2] > HIT).length), md = side <= 8 ? 0 : side <= 18 ? 1 : 2, few = !md, w = [8.2, 5, 4][md], h = [7.6, 4.8, 3.9][md], nr = [2, 3, 4][md], S = [...g].sort((a, b) => a[2] - b[2]), best = [...g].sort((a, b) => scoreP(b[2]) - scoreP(a[2]))[0]; this.root.classList.add('show');
    // Cada lado se ordena desde el centro hacia fuera, en pocas filas, sin que nadie tape a nadie
    const wp = w * rem / (W - 6 * rem) * 100, pos = new Map(), lay = (list, sg) => { const R = Array.from({ length: nr }, () => []), from = sg < 0 ? 50 - wp * .4 : 50 + wp * .7, end = sg < 0 ? wp / 2 : 100 - wp / 2; for (const q of list) { const want = X(q[2]), lim = R.map(r => r.length ? r.at(-1)[1] + sg * wp : from); let r = lim.findIndex(l => (want - l) * sg >= 0), x = want; if (r < 0) { r = lim.indexOf(sg < 0 ? Math.max(...lim) : Math.min(...lim)); x = lim[r]; } R[r].push([q[0], x]); } R.forEach((r, y) => { for (let k = r.length - 1, e = end; k >= 0; k--, e -= sg * wp) { if ((r[k][1] - e) * sg > 0) r[k][1] = e; pos.set(r[k][0], [r[k][1], y]); } }); };
    lay(S.filter(q => q[2] <= HIT).reverse(), -1); lay(S.filter(q => q[2] > HIT), 1);
    const pins = S.map(([id, v, d], j) => { const [x, r] = pos.get(id); return `<div class="pin m${md}${d > HIT ? ' over' : ''}${id === best[0] ? ' best' : ''}" style="left:${x.toFixed(2)}%;bottom:${(1 + r * h).toFixed(1)}rem;--i:${j}"><img ${this.f0(id)}>${few ? `<span>${eur(v)} €</span>` : ''}</div>`; });
    L.innerHTML = `<div class="bar"><i></i><i></i></div><div class="mk"><b>${eur(t.p)} €</b></div><span class="l">Cortos</span><span class="r">Se han pasado</span>${pins.join('')}`; if (!g.length) L.insertAdjacentHTML('beforeend', '<p class="nada">Nadie ha dicho nada</p>'); sfx('drum'); const ok = () => !this.dead && this.i === at && this.ph === 'show';
    setTimeout(() => { if (ok()) { this.q('.cost small').textContent = 'Cuesta'; roll(this.q('.tag b'), t.p, 850); } }, 1300); setTimeout(() => { if (!ok()) return; this.root.classList.add('told'); sfx('fin'); this.q('.src').innerHTML = `${best ? `<img ${this.f0(best[0])}><span>Quien más se acerca<b>${esc(this.P(best[0]).name)}</b>${Math.abs(best[2]) < HIT ? 'lo ha clavado' : `con ${eur(best[1])} €`}</span>` : ''}`; this.q('.src').dataset.s = t.src; }, 2250);
  }
  frame() {
    const now = this.now(), t = (now - this.race.startAt) / 1000, left = Math.max(0, Math.ceil(-t));
    if (left !== this.count) { const b = this.q('.big'); if (left > 3) { if (!b.firstChild) b.innerHTML = '<div class="win">¿Cuánto cuesta?</div>'; } else if (left > 0) { b.innerHTML = `<div>${left}</div>`; sfx('beep'); } else { this.root.classList.remove('pre'); b.innerHTML = ''; if (this.count < 9) sfx('go'); } this.count = left; }
    const g = this.q('.gt'), s = Math.max(0, Math.ceil((this.until - now) / 1000)), on = this.ph === 'look' && t >= 0 && now >= this.from; if (g.hidden === on) g.hidden = !on; if (on && this.sec !== s) { this.sec = s; g.textContent = s; g.classList.toggle('hot', s <= 10); if (s <= 10 && s > 0) sfx('beep'); }
  }
}
// Escaparate con cosas de muestra mientras se explican las reglas
export function priceIntro(box) { const L = pickDemo([]).map(k => BYP[k]); let i = 0; const f = () => { if (!box.isConnected) return clearInterval(iv); const t = L[i++ % L.length]; box.innerHTML = `<div class="rays"></div><div class="what in">${pic(t)}<div class="tag"><b>?</b><span>€</span></div></div>`; }, iv = setInterval(f, 2000); f(); }
