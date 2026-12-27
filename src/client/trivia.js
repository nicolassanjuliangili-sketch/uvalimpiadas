// Sabelotodo: partida del móvil, práctica y retransmisión en la tele
import './trivia.css'; import { BYT, TriviaCore, pickDemoT, DEMO_T, orden, NIVEL } from '../shared/trivia.js';
import { colorOf, faceURL, el, esc } from './art.js'; import { sfx } from './audio.js';
const buzz = p => { try { navigator.vibrate?.(p); } catch {} }, ABCD = ['A', 'B', 'C', 'D'];
const dif = n => `<span class="dif" role="img" aria-label="Dificultad ${n} de 5">${[1, 2, 3, 4, 5].map(i => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span>`;
const segs = ms => (ms / 1000).toFixed(1).replace('.', ',') + ' s';
const opts = (t, seed, tag = 'button') => orden(t.k, seed).map((v, i) => `<${tag} class="op o${i}" data-v="${v}"><em>${ABCD[i]}</em><span>${esc(t.o[v])}</span></${tag}>`).join('');

export class TriviaView {
  constructor(root, { race, players, me, now, send, onEnd }) {
    Object.assign(this, { race, me, now, send, onEnd }); this.spect = !race.ids.includes(me); this.i = -1; this.ph = ''; this.count = 9; this.km = [];
    this.root = el(`<div class="race quiz pre"><div class="gtop"><div class="pips">${race.places.map(() => '<i></i>').join('')}</div><b class="gt" hidden></b></div><section class="ask"></section><section class="ops"></section><p class="est"></p><section class="rev" hidden></section><div class="big"></div><div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><b>Gira el móvil</b><span>Se juega en vertical</span></div></div>`);
    root.append(this.root); this.q = s => this.root.querySelector(s); this.root.addEventListener('contextmenu', e => e.preventDefault()); this.q('.ops').addEventListener('click', e => { const b = e.target.closest('.op'); if (b) this.say(+b.dataset.v); });
    this.kd = e => { const i = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase()); const b = i >= 0 && e.key.length === 1 && this.root.querySelectorAll('.op')[i]; if (b) this.say(+b.dataset.v); }; addEventListener('keydown', this.kd); const f = () => { if (this.dead) return; this.raf = requestAnimationFrame(f); this.frame(); }; f();
  }
  debug() { this.dbg = !this.dbg; this.q('.fps').hidden = !this.dbg; }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); removeEventListener('keydown', this.kd); this.root.remove(); }
  // Un toque y queda dicho: aquí no hay vuelta atrás
  say(v) { if (this.sent || this.spect || this.ph !== 'look' || this.now() < this.from || this.now() >= this.until) return; this.sent = true; this.mine = v; this.send(this.lastPin = { t: 'pin', i: this.i, v, ok: true }); sfx('got'); buzz(25); this.label(); }
  label() { this.root.classList.toggle('sent', !!this.sent); for (const b of this.root.querySelectorAll('.op')) b.classList.toggle('me', this.sent && +b.dataset.v === this.mine); const m = this.miss ?? 0; this.q('.est').textContent = this.spect ? 'Entras en la próxima prueba' : this.ph !== 'look' ? '' : this.sent ? (m > 0 ? `Dicho. ${m === 1 ? 'Falta 1' : `Faltan ${m}`}` : 'Dicho') : 'Un toque y queda dicho'; }
  msg(m) {
    if (m.t !== 's') return; this.from = m.from; this.until = m.until; this.miss = this.race.ids.length - m.k.length; if (m.i !== this.i) this.next(m.i);
    if (m.ph === 'look' && m.k.includes(this.me)) this.sent = true; if (m.ph === 'look' && this.sent && this.lastPin?.i === m.i && !m.k.includes(this.me) && this.now() - (this.rs || 0) > 1500) { this.rs = this.now(); this.send(this.lastPin); }
    if (m.ph === 'show' && this.ph !== 'show' && m.g) this.reveal(m.g); this.label();
  }
  next(i) { this.i = i; this.ph = 'look'; this.sent = false; this.mine = null; const t = this.T = BYT[this.race.places[i]]; this.root.classList.remove('show', 'told'); this.q('.rev').hidden = true; const a = this.q('.ask'); a.innerHTML = `<p>${dif(t.n)}${NIVEL[t.n]}</p><h2>${esc(t.q)}</h2>`; a.className = 'ask'; void a.offsetWidth; a.className = 'ask in'; this.q('.ops').innerHTML = opts(t, this.race.seed); this.root.querySelectorAll('.pips i').forEach((e, j) => { e.className = j === i ? 'on' : j < i ? (this.km[j] ? 'si' : 'was') : ''; }); }
  reveal(g) {
    this.ph = 'show'; const t = this.T, at = this.i, me = g.find(q => q[0] === this.me), ok = me?.[1] === 0; if (me) { this.mine = me[1]; this.sent = true; } this.km[at] = me ? ok : null; this.root.classList.add('show'); const ac = g.filter(q => q[1] === 0).sort((a, b) => a[2] - b[2]), first = ac[0]?.[0] === this.me && ac.length > 1, n = this.km.filter(Boolean).length;
    setTimeout(() => { if (this.dead || this.i !== at || this.ph !== 'show') return; this.root.classList.add('told'); for (const b of this.root.querySelectorAll('.op')) b.classList.add(b.dataset.v === '0' ? 'si' : 'no'); this.root.querySelectorAll('.pips i')[at].className = ok ? 'si' : 'was'; const r = this.q('.rev'); r.hidden = false; r.innerHTML = `${this.spect ? '' : `<h3 class="${ok ? 'top' : ''}">${ok ? first ? '¡Correcto, y antes que nadie!' : '¡Correcto!' : me ? 'No era esa' : 'Se acabó el tiempo'}</h3>`}<p>${esc(t.dato)}</p>${this.spect ? '' : `<small>Llevas ${n} de ${at + 1}</small>`}`; sfx(ok ? 'fin' : me ? 'hurt' : 'trap'); buzz(ok ? [60, 40, 120] : 40); }, 1300);
  }
  final() { const d = this.q('.done'), n = this.km.filter(Boolean).length, N = this.race.places.length; d.hidden = false; d.innerHTML = `<small>${n >= 9 ? 'Sabelotodo de verdad' : n >= 6 ? 'Muy bien' : n >= 4 ? 'No está mal' : 'Mejor con las uvas'}</small><b>${n} de ${N}</b><p>${n === 1 ? 'acierto' : 'aciertos'}</p><button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>`; d.onclick = e => { const a = e.target.dataset?.a; if (a) this.onEnd(a); }; sfx('fin'); }
  frame() {
    const now = this.now(), t = (now - this.race.startAt) / 1000, left = Math.max(0, Math.ceil(-t));
    if (left !== this.count) { const b = this.q('.big'); if (left > 3) { if (!b.firstChild) b.innerHTML = '<div class="sm">Sabelotodo</div>'; } else if (left > 0) { b.innerHTML = `<div>${left}</div>`; sfx('beep'); } else { this.root.classList.remove('pre'); b.innerHTML = ''; if (this.count < 9) sfx('go'); } this.count = left; }
    const g = this.q('.gt'), s = Math.max(0, Math.ceil((this.until - now) / 1000)), on = this.ph === 'look' && now >= this.from && t >= 0; if (g.hidden === on) g.hidden = !on; if (on && this.sec !== s) { this.sec = s; g.textContent = s; g.classList.toggle('hot', s <= 5); if (s <= 5 && s > 0 && !this.sent) sfx('beep'); } if (this.dbg && this.ping) this.q('.fps').textContent = Math.round(this.ping()) + ' ms';
  }
}
export function practiceTrivia(root, me, { onExit }) {
  const bots = ['Paquita', 'Turbo', 'Curro'].map((name, i) => ({ id: 'b' + i, name, av: (i * 5 + 3 + (me.av || 0)) % 12, n: i + 1, team: -1, bot: true })), players = [...bots, { ...me, id: 'me', n: 0, team: -1 }], ids = players.map(p => p.id), places = pickDemoT(practiceTrivia.used ||= []), seed = Math.random() * 1e9 | 0, startAt = Date.now() + 3300, now = () => Date.now(); let view;
  const core = new TriviaCore({ ids, bots: bots.map(b => b.id), places, startAt, now, emit() {} }), cur = {}, stop = cur.stop = () => { clearInterval(iv); view.destroy(); };
  cur.view = view = new TriviaView(root, { race: { startAt, ids, places, seed }, players, me: 'me', now, send: m => core.handle('me', m), onEnd: a => { stop(); onExit(a === 'again'); } }); view.msg(core.snap(true)); const iv = setInterval(() => { if (core.over(now(), () => true)) { clearInterval(iv); view.final(); return; } const s = core.snap(); if (s) view.msg(s); }, 100);
  const x = el('<button class="quit" aria-label="Salir">×</button>'); x.onclick = () => { stop(); onExit(); }; view.root.append(x); view.core = core; return cur;
}

export class TriviaTV {
  constructor(r, { P, now, code, before }) {
    Object.assign(this, { race: r, P, now, code }); this.i = -1; this.ph = ''; this.count = 9; const f0 = id => `class="face" data-av="${P(id).av}" style="--c:${colorOf(P(id))}" src="${faceURL(P(id), code)}" alt=""`; this.f0 = f0;
    this.root = el(`<div id="tv" class="qtv pre"><div class="rays"></div><div class="lap" hidden></div><b class="gt" hidden></b><section class="ask"></section><section class="ops"></section><p class="dato"></p><div class="wall2${r.ids.length > 14 ? ' many' : ''}">${r.ids.map(id => `<img data-id="${id}" ${f0(id)}>`).join('')}</div><div class="big"></div>${r.dbl ? '<div class="x2">Puntos dobles</div>' : ''}</div>`); document.body.insertBefore(this.root, before); this.q = s => this.root.querySelector(s); const f = () => { if (this.dead) return; this.raf = requestAnimationFrame(f); if (!this.pause) this.frame(); }; f();
  }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); this.root.remove(); }
  msg(m) {
    if (m.t !== 's') return; this.from = m.from; this.until = m.until; if (m.i !== this.i) this.next(m.i);
    if (m.ph === 'look') { const k = new Set(m.k); let nw = false; for (const e of this.root.querySelectorAll('.wall2 img')) { const o = k.has(e.dataset.id); if (o && !e.classList.contains('ok')) nw = true; e.classList.toggle('ok', o); } if (nw) sfx('join'); } else if (this.ph !== 'show' && m.g) this.reveal(m.g);
  }
  next(i) { const t = this.T = BYT[this.race.places[i]]; this.i = i; this.ph = 'look'; this.root.classList.remove('show', 'told'); for (const e of this.root.querySelectorAll('.wall2 img')) e.classList.remove('ok'); const a = this.q('.ask'); a.innerHTML = `<p>${dif(t.n)}${NIVEL[t.n]}</p><h2>${esc(t.q)}</h2>`; a.className = 'ask'; void a.offsetWidth; a.className = 'ask in'; this.q('.ops').innerHTML = opts(t, this.race.seed, 'div'); this.q('.dato').innerHTML = ''; const l = this.q('.lap'); l.hidden = false; l.textContent = `Pregunta ${i + 1} de ${this.race.places.length}`; }
  // Primero se ve qué ha dicho cada uno; un redoble después, cuál era la buena
  reveal(g) {
    this.ph = 'show'; const at = this.i, t = this.T; this.root.classList.add('show'); let j = 0; for (const o of this.root.querySelectorAll('.op')) { const L = g.filter(q => String(q[1]) === o.dataset.v); o.insertAdjacentHTML('beforeend', `<div class="quien${L.length > 7 ? ' lot' : ''}">${L.map(q => `<img ${this.f0(q[0]).replace('style="', `style="--i:${j++};`)}>`).join('')}</div>`); } sfx('drum');
    setTimeout(() => { if (this.dead || this.i !== at || this.ph !== 'show') return; this.root.classList.add('told'); for (const o of this.root.querySelectorAll('.op')) o.classList.add(o.dataset.v === '0' ? 'si' : 'no'); const ac = g.filter(q => q[1] === 0).sort((a, b) => a[2] - b[2]), f = ac[0]; this.q('.dato').innerHTML = `<span>${esc(t.dato)}</span><span class="f">${f ? `<img ${this.f0(f[0])}><b>${esc(this.P(f[0]).name)}</b>${ac.length > 1 ? 'antes que nadie, en' : 'es la única persona que acierta, en'} ${segs(f[2])}` : g.length ? 'No ha acertado nadie' : 'Nadie ha contestado'}</span>`; sfx(f ? 'fin' : 'hurt'); }, 1300);
  }
  frame() {
    const now = this.now(), t = (now - this.race.startAt) / 1000, left = Math.max(0, Math.ceil(-t));
    if (left !== this.count) { const b = this.q('.big'); if (left > 3) { if (!b.firstChild) b.innerHTML = '<div class="win">Sabelotodo</div>'; } else if (left > 0) { b.innerHTML = `<div>${left}</div>`; sfx('beep'); } else { this.root.classList.remove('pre'); b.innerHTML = ''; if (this.count < 9) sfx('go'); } this.count = left; }
    const g = this.q('.gt'), s = Math.max(0, Math.ceil((this.until - now) / 1000)), on = this.ph === 'look' && t >= 0 && now >= this.from; if (g.hidden === on) g.hidden = !on; if (on && this.sec !== s) { this.sec = s; g.textContent = s; g.classList.toggle('hot', s <= 5); if (s <= 5 && s > 0) sfx('beep'); }
  }
}
// Preguntas de muestra mientras se explican las reglas: son las de la práctica, así que no destripan la partida
export function triviaIntro(box) { const L = [1, 3, 2, 4].map(n => DEMO_T.find(t => t.n === n)); let i = 0; const f = () => { if (!box.isConnected) return clearInterval(iv); const t = L[i++ % L.length]; box.innerHTML = `<div class="rays"></div><div class="qm"><h2>${esc(t.q)}</h2>${opts(t, 7, 'div')}</div>`; }, iv = setInterval(f, 3600); f(); }
