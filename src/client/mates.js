// Sin calculadora: partida del móvil, práctica y retransmisión en la tele
import './mates.css';
import { cuentas, MatesCore } from '../shared/mates.js';
import { colorOf, faceURL, el, esc } from './art.js';
import { sfx } from './audio.js';

const buzz = p => { try { navigator.vibrate?.(p); } catch {} };
const cara = (p, code) => `class="face" data-av="${p.av}" style="--c:${colorOf(p)}" src="${faceURL(p, code)}" alt=""`;
// El hueco de las cuentas con incógnita se pinta como una casilla
const enun = t => esc(t.q).replace(/\?(?= \+)|\?$/, m => (t.v ? m : '<u></u>'));
const huecos = (t, v = '') => { const n = String(t.a).length; return Array.from({ length: n }, (_, i) => `<i class="${i < v.length ? 'on' : i === v.length ? 'cur' : ''}">${v[i] ?? ''}</i>`).join('') + (t.u ? `<span>${t.u}</span>` : ''); };

export class MatesView {
  constructor(root, { race, players, me, now, send, onEnd, code }) {
    Object.assign(this, { race, me, now, send, onEnd });
    this.spect = !race.ids.includes(me);
    this.T = cuentas(race.seed);
    // Si recargas a mitad, sigues donde ibas
    this.a = [...(race.mine || [])];
    this.m = 0; this.v = ''; this.count = 9; this.until = race.startAt + 90e3; this.ph = 'look';
    const yo = players.find(p => p.id === me);
    const teclas = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-k="${n}">${n}</button>`).join('');
    this.root = el(`<div class="race mates pre"><div class="mt">${yo ? `<img ${cara(yo, code)}>` : ''}<div class="tb"><i></i></div><b class="seg">90</b></div>
      <section class="hoja"><h2></h2><div class="hu"></div><p class="av"></p></section>
      <section class="te">${teclas}<button data-k="b" class="x" aria-label="Borrar"><svg viewBox="0 0 32 24"><path d="M11 3h18v18H11L2 12zM16 8l8 8M24 8l-8 8"/></svg></button><button data-k="0">0</button><button data-k="p" class="ps">Paso</button></section>
      <div class="big"></div><div class="done" hidden></div><div class="fps" hidden></div><div class="rot"><b>Gira el móvil</b><span>Se juega en vertical</span></div></div>`);
    root.append(this.root);
    this.q = s => this.root.querySelector(s);
    this.root.addEventListener('contextmenu', e => e.preventDefault());
    this.q('.te').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b) return; e.preventDefault(); b.classList.remove('dn'); void b.offsetWidth; b.classList.add('dn'); this.key(b.dataset.k); });
    this.kd = e => { const k = e.key === 'Backspace' ? 'b' : e.key === ' ' || e.key.toLowerCase() === 'p' ? 'p' : /^\d$/.test(e.key) ? e.key : null; if (k) this.key(k); };
    addEventListener('keydown', this.kd);
    this.pinta();
    const f = () => { if (this.dead) return; this.raf = requestAnimationFrame(f); this.frame(); };
    f();
  }
  get t() { return this.T[this.a.length]; }
  // Tras recargar o reconectar, la sala dice lo que ya tenías contestado
  retoma(L) { if (Array.isArray(L) && L.length > this.a.length) { this.a = [...L]; this.v = ''; this.pinta(); } }
  debug() { this.dbg = !this.dbg; this.q('.fps').hidden = !this.dbg; }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); removeEventListener('keydown', this.kd); this.root.remove(); }
  pinta(nueva = true) {
    const t = this.t;
    if (this.spect) { this.q('.hoja h2').textContent = 'Entras en la próxima prueba'; this.root.classList.add('mira'); return; }
    if (!t) { this.q('.hoja h2').textContent = '¡Las has hecho todas!'; this.q('.hu').innerHTML = ''; return; }
    if (nueva) { const h = this.q('.hoja h2'); h.innerHTML = enun(t); h.className = t.v ? 'txt' : t.q.length > 13 ? 'cta lar' : 'cta'; void h.offsetWidth; h.classList.add('in'); }
    this.q('.hu').innerHTML = huecos(t, this.v);
  }
  // No hay botón de confirmar: al rellenar las casillas se corrige solo
  key(k) {
    const now = this.now();
    if (this.spect || !this.t || this.lock > now || now < this.race.startAt || now >= this.until || this.ph !== 'look') return;
    if (k === 'b') { this.v = this.v.slice(0, -1); return this.pinta(false); }
    if (k === 'p') return this.paso();
    if (this.v === '' && k === '0') return;
    this.v += k; this.pinta(false);
    const t = this.t, h = this.q('.hoja');
    if (this.v.length < String(t.a).length) return sfx('gate');
    if (+this.v === t.a) { this.a.push(t.a); this.manda(); sfx('uvita'); buzz(20); h.classList.add('si'); this.sigue(190); }
    else { this.m++; this.manda(); sfx('trap'); buzz([30, 40, 30]); h.classList.add('no'); this.lock = now + 650; setTimeout(() => { if (this.dead) return; h.classList.remove('no'); this.v = ''; if (this.t) this.pinta(false); }, 600); }
  }
  // Pasar enseña el resultado y cuesta un segundo y medio
  paso() { const t = this.t; this.a.push(null); this.manda(); sfx('lado'); this.q('.hu').innerHTML = huecos(t, String(t.a)); this.q('.hoja').classList.add('era'); this.q('.av').textContent = 'Era esto'; this.sigue(1500); }
  sigue(ms) { this.lock = this.now() + ms; setTimeout(() => { if (this.dead || this.ph !== 'look') return; this.q('.hoja').classList.remove('si', 'era'); this.q('.av').textContent = ''; this.v = ''; this.pinta(); }, ms); }
  manda() { this.send({ t: 'r', a: this.a, m: this.m }); this.env = this.now(); }
  msg(m) {
    if (m.t !== 's') return;
    if (m.ph === 'look') this.until = m.until;
    // Se repite de vez en cuando por si se perdió algún mensaje
    if (m.ph === 'look' && this.a.length && this.now() - (this.env || 0) > 2500) this.manda();
    if (m.ph === 'show' && this.ph !== 'show') { this.ph = 'show'; this.root.classList.add('fin'); const r = m.g?.find(g => g[0] === this.me); this.ok = r ? r[1] : 0; this.cierre(false); }
  }
  cierre(sala) {
    if (this.spect) return;
    const n = this.ok ?? this.a.filter(v => v != null).length, d = this.q('.done');
    d.hidden = false;
    d.innerHTML = `<small>${n >= 25 ? 'Esto no es normal' : n >= 17 ? 'Menudo coco' : n >= 10 ? 'Muy bien' : n >= 5 ? 'Aprobado' : 'La calculadora te echa de menos'}</small><b>${n}</b><p>${n === 1 ? 'cuenta bien' : 'cuentas bien'}</p>${sala ? '<button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>' : ''}`;
    d.onclick = e => { const a = e.target.dataset?.a; if (a) this.onEnd(a); };
    if (!sala) sfx('fin');
  }
  final() { this.cierre(true); }
  frame() {
    const now = this.now(), t = (now - this.race.startAt) / 1000, left = Math.max(0, Math.ceil(-t));
    if (left !== this.count) {
      const b = this.q('.big');
      if (left > 3) { if (!b.firstChild) b.innerHTML = '<div class="sm">Sin calculadora</div>'; }
      else if (left > 0) { b.innerHTML = `<div>${left}</div>`; sfx('beep'); }
      else { this.root.classList.remove('pre'); b.innerHTML = ''; if (this.count < 9) sfx('go'); }
      this.count = left;
    }
    const q = Math.max(0, this.until - now), s = Math.min(90, Math.ceil(q / 1000));
    if (this.ph === 'look') this.q('.tb i').style.transform = `scaleX(${Math.min(1, q / 90e3)})`;
    if (s !== this.sec) { this.sec = s; this.q('.seg').textContent = s; this.root.classList.toggle('hot', s <= 10); if (s <= 5 && s > 0) sfx('beep'); if (!s && t > 0) this.root.classList.add('fin'); }
    if (this.dbg && this.ping) this.q('.fps').textContent = Math.round(this.ping()) + ' ms';
  }
}

export function practiceMates(root, me, { onExit }) {
  const bots = ['Paquita', 'Turbo', 'Curro'].map((name, i) => ({ id: 'b' + i, name, av: (i * 5 + 3 + (me.av || 0)) % 12, n: i + 1, team: -1, bot: true }));
  const players = [...bots, { ...me, id: 'me', n: 0, team: -1 }], ids = players.map(p => p.id), seed = (Math.random() * 1e9) | 0, startAt = Date.now() + 3300, now = () => Date.now(), cur = {};
  const core = new MatesCore({ ids, bots: bots.map(b => b.id), seed, startAt, now });
  let iv, view;
  const stop = (cur.stop = () => { clearInterval(iv); view.destroy(); });
  cur.view = view = new MatesView(root, { race: { startAt, ids, seed }, players, me: 'me', now, send: m => core.handle('me', m), onEnd: a => { stop(); onExit(a === 'again'); } });
  iv = setInterval(() => { core.over(now()); const s = core.snap(); if (s) view.msg(s); if (core.ph === 'show') { clearInterval(iv); view.final(); } }, 100);
  const x = el('<button class="quit" aria-label="Salir">×</button>');
  x.onclick = () => { stop(); onExit(); };
  view.root.append(x); view.core = core;
  return cur;
}

export class MatesTV {
  constructor(r, { P, now, code, before }) {
    Object.assign(this, { race: r, P, now }); this.count = 9; this.ph = 'look'; this.until = r.startAt + 90e3;
    const n = r.ids.length, cols = n <= 6 ? n : n <= 14 ? Math.ceil(n / 2) : n <= 27 ? Math.ceil(n / 3) : Math.ceil(n / 4);
    this.root = el(`<div id="tv" class="mtv pre"><div class="lap">Sin calculadora</div><div class="rel"><b>90</b><span>segundos</span></div>
      <div class="cl" style="--n:${cols};--f:${n <= 6 ? 11 : n <= 14 ? 7.4 : n <= 27 ? 4.9 : 3.6}rem">${r.ids.map(id => `<div data-id="${id}"><img ${cara(P(id), code)}><b>${esc(P(id).name)}</b></div>`).join('')}</div>
      <p class="pie">Todo el mundo tiene las mismas cuentas, en el mismo orden</p><div class="co" hidden></div><div class="big"></div>${r.dbl ? '<div class="x2">Puntos dobles</div>' : ''}</div>`);
    document.body.insertBefore(this.root, before);
    this.code = code; this.q = s => this.root.querySelector(s);
    const f = () => { if (this.dead) return; this.raf = requestAnimationFrame(f); if (!this.pause) this.frame(); };
    f();
  }
  destroy() { this.dead = true; clearInterval(this.iv); cancelAnimationFrame(this.raf); this.root.remove(); }
  msg(m) {
    if (m.t !== 's') return;
    if (m.ph === 'look') {
      this.until = m.until; let ok = 0;
      for (const [id, v] of m.ev || []) {
        const e = this.root.querySelector(`.cl [data-id="${id}"]`); if (!e) continue;
        const c = v ? 'si' : 'no', b = el(`<em class="${c}">${v > 1 ? `¡${v} seguidas!` : v ? '✓' : '✗'}</em>`);
        e.classList.remove('si', 'no'); void e.offsetWidth; e.classList.add(c); e.append(b); setTimeout(() => b.remove(), v > 1 ? 1500 : 700);
        ok ||= v; if (v > 1) sfx('box');
      }
      if (ok && performance.now() - (this.ls || 0) > 160) { this.ls = performance.now(); sfx('gate'); }
    } else if (this.ph !== 'show' && m.g) this.recuento(m);
  }
  // Suben todas las columnas a la vez y se van parando: la última en pie gana
  recuento(m) {
    this.ph = 'show'; this.root.classList.add('show'); const top = Math.max(1, ...m.g.map(g => g[1])), paso = Math.min(330, 8500 / top), c = this.q('.co'), tarde = Math.max(0, this.now() - m.T);
    c.hidden = false; c.style.setProperty('--n', m.g.length);
    c.innerHTML = m.g.map(([id, v]) => `<div data-v="${v}"><b>0</b><img ${cara(this.P(id), this.code)}><i style="--c:${colorOf(this.P(id))}"></i></div>`).join('');
    const L = [...c.children], fin = Math.max(...m.g.map(g => g[1])); sfx('drum'); let k = 0;
    const sube = () => { L.forEach(e => { const v = +e.dataset.v, x = Math.min(v, k); e.style.setProperty('--h', x / top); e.firstChild.textContent = x; if (v <= k && !e.classList.contains('ya')) e.classList.add('ya'); if (k >= fin && v === fin) e.classList.add('gana'); }); if (k >= fin) { clearInterval(this.iv); sfx(fin ? 'fin' : 'hurt'); } else if (k) sfx('gate'); k++; };
    if (tarde > 4000) { k = fin; sube(); } else setTimeout(() => { if (!this.dead) this.iv = setInterval(sube, paso); }, 900);
  }
  frame() {
    const now = this.now(), t = (now - this.race.startAt) / 1000, left = Math.max(0, Math.ceil(-t));
    if (left !== this.count) {
      const b = this.q('.big');
      if (left > 3) { if (!b.firstChild) b.innerHTML = '<div class="win">Sin calculadora</div>'; }
      else if (left > 0) { b.innerHTML = `<div>${left}</div>`; sfx('beep'); }
      else { this.root.classList.remove('pre'); b.innerHTML = ''; if (this.count < 9) sfx('go'); }
      this.count = left;
    }
    const s = Math.max(0, Math.min(90, Math.ceil((this.until - now) / 1000)));
    if (this.ph === 'look' && s !== this.sec) { this.sec = s; this.q('.rel b').textContent = s; this.root.classList.toggle('hot', s <= 10); if (s <= 10 && s > 0) sfx('beep'); }
  }
}

// Muestra para la pantalla de reglas: una mano invisible que resuelve cuentas
export function matesIntro(box) {
  const T = [{ q: '7 × 8', a: 56 }, { q: 'Sois 6 y la cena cuesta 132 €. ¿Cuánto paga cada uno?', a: 22, u: '€', v: 1 }, { q: '? + 17 = 45', a: 28 }, { q: 'El 30 % de 80', a: 24 }];
  let i = 0, k = 0;
  const f = () => { if (!box.isConnected) return clearInterval(iv); const t = T[i % T.length], s = String(t.a); if (k > s.length + 1) { i++; k = 0; return f(); } if (!k) box.innerHTML = `<div class="rays"></div><div class="hoja mu"><h2 class="${t.v ? 'txt' : 'cta'} in">${enun(t)}</h2><div class="hu"></div></div>`; box.querySelector('.hu').innerHTML = huecos(t, s.slice(0, k)); box.querySelector('.hoja').classList.toggle('si', k >= s.length); k++; };
  const iv = setInterval(f, 750); f();
}
