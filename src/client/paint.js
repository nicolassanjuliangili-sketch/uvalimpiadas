// Guerra de pintura: partida del móvil, práctica y retransmisión en la tele
import './paint.css';
import { LIMIT, LIFE, REVIVE, EYE, PaintCore } from '../shared/paint.js';
import { pendientes, baja, V } from './fotos.js';
import { real } from './tropa.js';
import { PaintWorld, Trail, building, roomName, FLOORS, PISO } from './paintworld.js';
import { PaintBots, box } from './paintphys.js';
import { colorOf, el, esc, faceURL } from './art.js';
import { sfx, setMute, isMuted } from './audio.js';
const buzz = (p) => {
    try {
      navigator.vibrate?.(p);
    } catch {}
  },
  wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)),
  LAG = 220,
  AMMO = 24,
  foe = (a, b) => !(a?.team >= 0 && a.team === b?.team),
  txt = (n) => `${n} ${n === 1 ? 'mancha' : 'manchas'}`,
  mmss = (s) => `${(s / 60) | 0}:${String(s % 60).padStart(2, '0')}`;
// Se monta durante la explicación para que la salida no dé tirones
export const prePaint = () => {
  try {
    building();
    real('persona');
    real('brazos');
  } catch (e) {
    console.error(e);
  }
};
export { baja as bajaPintura };
// Espera a que esté todo descargado y va contando lo que lleva
export const preparada = (cb) => {
  prePaint();
  const b = building(), L = [...pendientes, real('persona'), real('brazos'), b.A.p, b.O.p, b.L.lista];
  let n = 0;
  L.forEach((p) => Promise.resolve(p).catch(() => {}).then(() => cb(++n / L.length)));
  return Promise.race([Promise.allSettled(L), new Promise((r) => setTimeout(r, 30000))]);
};
const TRUCOS = ['Asómate y vuelve a cubrirte: los sacos paran la pintura', 'En la cabeza cuenta doble', 'La flecha de arriba señala al rival más cercano', 'Desde el segundo piso se ve todo el patio', 'La marcadora dispara sola cuando apuntas a alguien', 'La marcadora se recarga sola cuando no tienes a nadie cerca'];
// La presentación y la partida comparten el mismo mundo: así el colegio solo se monta una vez
let lista = null;
const abre = (stage, code, tv) => {
  if (!lista) {
    const cv = el('<canvas class="gl"></canvas>');
    stage.prepend(cv);
    lista = { cv, w: new PaintWorld(cv, { code, tv }) };
  } else stage.prepend(lista.cv);
  return lista.w;
};
export const sueltaPintura = () => {
  if (!lista) return;
  lista.w.r.setAnimationLoop(null);
  lista.w.dispose();
  lista.cv.remove();
  lista = null;
};
// Se lo queda la partida, limpio de manchas y sin quien no juegue
const toma = (viejo, ids, me) => {
  if (!lista) return null;
  const { cv, w } = lista;
  lista = null;
  viejo.replaceWith(cv);
  w.r.setAnimationLoop(null);
  for (const [id, k] of [...w.k]) if (id === me || !ids.includes(id)) { w.scene.remove(k.g); w.k.delete(id); } else k.g.visible = false;
  w.spl.count = w.balls.count = w.dots.count = 0;
  w.bl.fill(null);
  w.dl.fill(null);
  w.sigue = null;
  w.ex = null;
  w.w = 0;
  w.size();
  return w;
};
const portada = (root) => {
  const e = el(`<div class="prep"><img src="/real/portada.webp?${V}" alt=""><div><small>El cole, Les Corts</small><b>Guerra de pintura</b><p>${TRUCOS[(Math.random() * TRUCOS.length) | 0]}</p><i><s></s></i><em>Vista aérea y edificios: ICGC (CC BY 4.0)</em></div></div>`);
  root.append(e);
  return { e, va: (n) => (e.querySelector('s').style.width = n * 100 + '%'), fuera: () => { e.classList.add('va'); setTimeout(() => e.remove(), 600); } };
};

export class PaintView {
  constructor(root, { race, players, me, now, send, code, onEnd, debug, limit = LIMIT }) {
    Object.assign(this, { race, me, now, send, onEnd, limit });
    this.P = new Map(players.map((p) => [p.id, p]));
    this.ids = race.ids.filter((id) => this.P.has(id));
    this.spect = !race.ids.includes(me);
    this.tr = new Trail();
    this.count = 9;
    this.last = performance.now();
    this.kills = 0;
    this.life = LIFE;
    this.ammo = AMMO;
    this.cd = 0;
    this.rl = 0;
    this.keys = new Set();
    this.mv = [0, 0];
    this.lk = [0, 0];
    this.touch = matchMedia('(pointer:coarse)').matches;
    this.root = el(
      `<div class="race pw"><canvas class="gl"></canvas><div class="hurt"></div><i class="x"></i><div class="top"><b class="ck"></b><div class="nr" hidden><i>➤</i><span></span></div></div><div class="kl"><b>0</b><span>manchas</span></div><div class="lf"></div><div class="carga"><b>24</b><span>/ 24</span></div><div class="rm"></div><canvas class="mm" width="200" height="280"></canvas><div class="st"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="74"/></svg><i></i></div><div class="st lk"><svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="74"/><circle class="am" cx="80" cy="80" r="74" pathLength="100"/></svg><i><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="13"/><path d="M32 8v14M32 42v14M8 32h14M42 32h14"/></svg></i></div><div class="toast"></div><div class="big"></div><div class="out" hidden></div><div class="done" hidden></div><div class="fps" hidden></div></div>`,
    );
    this.root.classList.toggle('raton', !this.touch);
    root.append(this.root);
    this.q = (s) => this.root.querySelector(s);
    this.w = toma(this.q('.gl'), this.ids, me) || new PaintWorld(this.q('.gl'), { code });
    this.ph = this.w.ph;
    for (const id of this.ids) if (id !== me && !this.w.k.has(id)) this.w.person(this.P.get(id));
    this.col = colorOf(this.P.get(me) || { team: -1, n: 0 });
    this.w.weapon(this.col);
    this.p = { x: 35, y: 0.02, z: -8, vx: 0, vy: 0, vz: 0, a: 0, b: 0, on: true };
    if (!this.spect) this.born(this.ph.spawn([], this.ids.length));
    else {
      this.w.gun.visible = false;
      this.final('Entras en la próxima prueba');
    }
    if (debug) this.debug();
    this.lives();
    this.controls();
    // Mientras llega lo que falte se ve la portada, como mucho hasta que empieza la partida
    const pt = portada(this.root);
    this.tapa = () => { if (!pt.ido) { pt.ido = true; pt.fuera(); } };
    preparada(pt.va).then(() => setTimeout(this.tapa, 900));
    this.w.r.compile(this.w.scene, this.w.cam);
    this.w.r.setAnimationLoop(() => this.frame());
  }
  debug() {
    this.dbg = !this.dbg;
    this.q('.fps').hidden = !this.dbg;
  }
  destroy() {
    this.dead = true;
    this.off.abort();
    if (document.pointerLockElement) document.exitPointerLock?.();
    this.w.r.setAnimationLoop(null);
    this.w.dispose();
    this.root.remove();
  }
  time() {
    return (this.now() - this.race.startAt) / 1000;
  }
  born(s) {
    Object.assign(this.p, { x: s.x, y: s.y, z: s.z, vx: 0, vy: 0, vz: 0, b: 0 });
    let m = -1;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 6.283,
        r = this.ph.ray([s.x, s.y + EYE, s.z], [-Math.sin(a), 0, -Math.cos(a)], 30).s;
      if (r > m) {
        m = r;
        this.p.a = a;
      }
    }
    this.ammo = AMMO;
    this.rl = 0;
    this.eye = null;
  }
  controls() {
    const R = this.root,
      o = (this.off = new AbortController()),
      on = (t, n, f, x = {}) => t.addEventListener(n, f, { signal: o.signal, ...x }),
      T = new Map(),
      RAD = 58;
    // Dos joysticks: el izquierdo anda y el derecho mira. Cada uno acude a donde se apoya el dedo en su mitad de la pantalla
    const joy = (n, put) => {
      const st = this.q(n),
        kn = st.querySelector('i');
      let s0,
        sp = null;
      return {
        get busy() {
          return !!sp;
        },
        down(x, y) {
          const c = st.getBoundingClientRect();
          s0 = [c.left + c.width / 2, c.top + c.height / 2];
          sp = Math.hypot(x - s0[0], y - s0[1]) < 70 ? { x: s0[0], y: s0[1] } : { x, y };
          st.classList.add('on');
          this.move(x, y);
        },
        move(x, y) {
          let dx = x - sp.x,
            dy = y - sp.y;
          const l = Math.hypot(dx, dy);
          if (l > RAD) {
            sp.x += dx * (1 - RAD / l);
            sp.y += dy * (1 - RAD / l);
            dx *= RAD / l;
            dy *= RAD / l;
          }
          st.style.transform = `translate(${sp.x - s0[0]}px,${sp.y - s0[1]}px)`;
          kn.style.transform = `translate(${dx}px,${dy}px)`;
          put(dx / RAD, dy / RAD);
        },
        up() {
          sp = null;
          st.classList.remove('on');
          st.style.transform = kn.style.transform = '';
          put(0, 0);
        },
      };
    };
    const anda = joy('.st', (x, y) => {
        this.mv = Math.hypot(x, y) < 0.16 ? [0, 0] : [-y, x];
      }),
      mira = joy('.lk', (x, y) => {
        this.lk = Math.hypot(x, y) < 0.1 ? [0, 0] : [x, y];
      });
    const off = (e) => {
      const t = T.get(e.pointerId);
      if (!t) return;
      T.delete(e.pointerId);
      t.j?.up();
    };
    on(R, 'pointerdown', (e) => {
      if (e.target.closest('.done button,.quit')) return;
      e.preventDefault();
      if (e.pointerType === 'mouse' && !this.touch) {
        R.requestPointerLock?.()?.catch?.(() => {});
        T.set(e.pointerId, { x: e.clientX, y: e.clientY });
        return;
      }
      if (!this.touch) this.root.classList.remove('raton');
      this.touch = true;
      try {
        R.setPointerCapture(e.pointerId);
      } catch {}
      const b = R.getBoundingClientRect(),
        j = e.clientX - b.left < b.width / 2 ? anda : mira;
      if (j.busy) return;
      T.set(e.pointerId, { j });
      j.down(e.clientX, e.clientY);
    });
    on(R, 'pointermove', (e) => {
      if (document.pointerLockElement === R) return this.turn(e.movementX * 0.0023, e.movementY * 0.0023);
      const t = T.get(e.pointerId);
      if (!t) return;
      if (t.j) return t.j.move(e.clientX, e.clientY);
      this.turn((e.clientX - t.x) * 0.0062, (e.clientY - t.y) * 0.005);
      t.x = e.clientX;
      t.y = e.clientY;
    });
    for (const n of ['pointerup', 'pointercancel']) on(R, n, off);
    on(window, 'blur', () => {
      this.keys.clear();
      for (const t of T.values()) t.j?.up();
      T.clear();
    });
    for (const n of ['touchstart', 'touchmove'])
      on(
        R,
        n,
        (e) => {
          if (!e.target.closest('.done button,.quit')) e.preventDefault();
        },
        { passive: false },
      );
    on(R, 'contextmenu', (e) => e.preventDefault());
    on(window, 'keydown', (e) => {
      if (e.metaKey || e.ctrlKey || !/^(Arrow|Key[WASDR]$)/.test(e.code)) return;
      e.preventDefault();
      this.keys.add(e.code);
      if (e.code === 'KeyR') this.reload();
    });
    on(window, 'keyup', (e) => this.keys.delete(e.code));
  }
  turn(x, y) {
    if (this.fin) return;
    this.p.a -= x;
    this.p.b = Math.max(-1.45, Math.min(1.45, this.p.b - y));
  }
  reload() {
    if (this.rl <= 0 && this.ammo < AMMO) {
      this.rl = 1.1;
      sfx('reload');
    }
  }
  toast(h, c = '') {
    const t = this.q('.toast'),
      n = el(`<div class="${c}">${h}</div>`);
    t.prepend(n);
    while (t.children.length > 2) t.lastChild.remove();
    setTimeout(() => n.remove(), 1900);
  }
  big(h, c = '') {
    this.q('.big').innerHTML = h ? `<div class="${c}">${h}</div>` : '';
  }
  lives() {
    this.q('.lf').innerHTML = Array.from({ length: LIFE }, (_, i) => `<i class="${i < this.life ? '' : 'no'}"></i>`).join('');
  }
  // A quién apunta: rayo contra muros y rivales. «cerca» es el rival a la vista más próximo al punto de mira, a un metro y poco
  aim() {
    const p = this.p,
      c = Math.cos(p.b),
      d = [-Math.sin(p.a) * c, Math.sin(p.b), -Math.cos(p.a) * c],
      o = [p.x, p.y + EYE, p.z],
      w = this.ph.ray(o, d, 70);
    let m = { s: w.s, n: w.s < 70 ? w.n : 0, k: null },
      pull = null;
    for (const [id, k] of this.w.k) {
      if (!k.on || k.safe || !foe(this.P.get(this.me), this.P.get(id))) continue;
      const dx = k.x - o[0],
        dz = k.z - o[2],
        D = Math.hypot(dx, dz),
        e = this.touch ? 0.4 + Math.min(0.3, D * 0.012) : 0.33,
        r = box(o, d, [k.x - e, k.y, k.z - e, k.x + e, k.y + 1.95, k.z + e]);
      if (r && r.s < m.s && r.s < 48) m = { s: r.s, n: 0, k, head: k.y + 1.5 < o[1] + d[1] * r.s };
      if (D < 40) {
        const a = wrap(Math.atan2(-dx, -dz) - p.a),
          h = o[1] + Math.tan(p.b) * D - k.y,
          v = Math.max(0, 0.2 - h, h - 1.9),
          l = Math.hypot(Math.sin(a) * D, v);
        if (Math.abs(a) < 0.7 && l < 1 + D * 0.025 && (!pull || l / D < pull.l) && this.ph.sees(p, k))
          pull = { a, b: Math.atan2(k.y + 1.15 - o[1], D) - p.b, l: l / D };
      }
    }
    this.pull = pull;
    m.o = o;
    m.f = o.map((v, i) => v + d[i] * m.s);
    return m;
  }
  shoot(m) {
    this.ammo--;
    this.cd = 0.18;
    const b = this.w.muzzle();
    this.send({ t: 'd', f: m.f.map((v) => Math.round(v * 100) / 100), n: m.n, a: m.k?.id || 0, cab: m.head ? 1 : 0 });
    this.w.ball(b, m.f, m.n, this.col);
    this.w.gun.dispara();
    sfx('paint');
    if (m.k) {
      const x = this.q('.x');
      x.className = 'x';
      void x.offsetWidth;
      x.className = m.head ? 'x hit head' : 'x hit';
      sfx(m.head ? 'uvita' : 'gate');
    }
    if (!this.ammo) this.reload();
  }
  die(by) {
    if (this.out || this.fin) return;
    this.out = this.now();
    this.life = 0;
    this.lives();
    const p = this.P.get(by),
      d = this.q('.out');
    d.hidden = false;
    d.innerHTML = `${p ? `<img src="${faceURL(p, this.w.code)}" style="--c:${colorOf(p)}" alt=""><b>${esc(p.name)}</b><span>te ha puesto perdido</span>` : '<b>¡Al agua!</b>'}<p></p>`;
    this.w.cine.dano = 1;
    this.splash(p ? colorOf(p) : '#fff', 7);
    this.w.gun.visible = false;
    sfx('hurt');
    buzz([120, 50, 180]);
  }
  splash(c, n) {
    const h = this.q('.hurt');
    for (let i = 0; i < n; i++) {
      const s = 60 + Math.random() * 130,
        e = el(
          `<i style="left:${Math.random() * 100}%;top:${Math.random() * 90}%;width:${s}px;height:${s * (0.8 + Math.random() * 0.4)}px;background:${c};border-radius:${[0, 0, 0, 0].map(() => 38 + Math.random() * 30 + '%').join(' ')}"></i>`,
        );
      h.append(e);
      setTimeout(() => e.remove(), n > 3 ? 2900 : 1300);
    }
  }
  msg(m) {
    if (m.t === 's') {
      this.tr.push(m.k);
      const me = m.k.find((k) => k[0] === this.me);
      if (me && !this.spect) {
        const [, , , , , , , v, p] = me;
        if (p !== this.kills) {
          this.kills = p;
          const k = this.q('.kl');
          k.hidden = false;
          k.firstChild.textContent = p;
          k.lastChild.textContent = p === 1 ? 'mancha' : 'manchas';
          k.className = 'kl';
          void k.offsetWidth;
          k.className = 'kl up';
        }
        if (!this.out) {
          if (!v && this.time() > 0) {
            const s = this.now() - (this.back || 0);
            if (s > 4000) this.die();
            else if (s > 900) this.alive();
          } else if (v && v !== this.life) {
            this.life = v;
            this.lives();
          }
        }
      }
      for (const [id, x, y, z, n, a] of m.d || []) {
        if (id === this.me) continue;
        const k = this.w.k.get(id),
          c = colorOf(this.P.get(id) || { team: -1, n: 0 });
        if (k?.g.visible) this.w.ball([k.x - Math.sin(k.a) * 0.8, k.y + 1.3, k.z - Math.cos(k.a) * 0.8], [x, y, z], n, c);
        else if (n) this.w.splat([x, y, z], n, c);
        if (a === this.me && !this.out) {
          this.splash(c, 2);
          this.w.cine.dano = Math.max(this.w.cine.dano, 0.45);
          sfx('block');
          buzz(60);
          this.from = { id, t: performance.now() };
        } else if (k && Math.hypot(k.x - this.p.x, (k.y - this.p.y) * 2, k.z - this.p.z) < 16) sfx('paintfar');
      }
    } else if (m.t === 'fx' && m.f === 'cae') {
      const a = this.P.get(m.id),
        b = this.P.get(m.by);
      const k = this.w.k.get(m.id);
      if (k?.on) this.w.burst([k.x, k.y + 1.1, k.z], b ? colorOf(b) : '#fff', 22);
      if (m.id === this.me) this.die(m.by);
      else if (m.by === this.me && a) {
        this.toast(`¡Has manchado a ${esc(a.name)}!`, 'good');
        sfx('got');
        buzz(40);
      }
    }
  }
  k() {
    const p = this.p,
      r = (v) => Math.round(v * 100) / 100;
    return [r(p.x), r(p.y), r(p.z), r(wrap(p.a)), r(p.b), Math.round(this.now())];
  }
  alive() {
    this.back = this.now();
    this.send({ t: 'viva', k: this.k() });
  }
  foes() {
    const L = [],
      m = this.P.get(this.me);
    for (const [id, k] of this.w.k) if (k.on && foe(m, this.P.get(id))) L.push(k);
    return L;
  }
  final(t) {
    if (this.fin) return;
    this.fin = true;
    this.big('');
    this.q('.out').hidden = true;
    for (const s of ['.st', '.lk', '.x', '.top', '.kl', '.lf', '.carga', '.mm', '.rm']) this.q(s).hidden = true;
    if (document.pointerLockElement) document.exitPointerLock?.();
    const d = this.q('.done');
    d.hidden = false;
    d.innerHTML = `<small>${esc(t)}</small>${this.spect ? '' : `<b>${this.kills}</b><p>${txt(this.kills).replace(/^\d+ /, '')}</p>`}${this.onEnd ? '<button class="btn" data-a="again">Otra vez</button><button class="btn alt" data-a="exit">Salir</button>' : '<p class="tv">Mira la tele</p>'}`;
    if (this.onEnd)
      d.onclick = (e) => {
        const a = e.target.dataset?.a;
        if (a) this.onEnd(a);
      };
    if (!this.spect) sfx('fin');
  }
  frame() {
    if (this.dead) return;
    const pn = performance.now(),
      raw = (pn - this.last) / 1000,
      dt = Math.min(0.1, raw);
    this.last = pn;
    const t = this.time(),
      p = this.p,
      w = this.w,
      K = this.keys,
      T = t * 1000 - LAG;
    const left = Math.max(0, Math.ceil(-t));
    if (left !== this.count) {
      if (left <= 2) this.tapa();
      if (left <= 3 && left > 0) {
        this.big(left);
        sfx('beep');
      }
      if (left <= 0 && this.count > 0 && this.count < 9) {
        this.big('¡YA!', 'go');
        sfx('go');
        setTimeout(() => this.big(''), 600);
      }
      this.count = left;
    }
    for (const id of this.ids) if (id !== this.me) w.move(id, this.tr.at(id, T), dt);
    const play = t > 0 && t < this.limit && !this.fin && !this.spect;
    if (t >= this.limit && !this.fin) this.final('¡Tiempo!');
    if (this.out && !this.fin) {
      const s = REVIVE - (this.now() - this.out) / 1000,
        e = this.q('.out p'),
        h = s > 0 ? `Vuelves en ${Math.ceil(s)}` : '';
      if (e.textContent !== h) e.textContent = h;
      if (s <= 0) {
        this.out = 0;
        this.q('.out').hidden = true;
        w.gun.visible = true;
        this.life = LIFE;
        this.lives();
        this.born(this.ph.spawn(this.foes()));
        this.alive();
      }
    }
    if (play && !this.out) {
      const f = this.mv[0] + (K.has('KeyW') || K.has('ArrowUp') ? 1 : 0) - (K.has('KeyS') || K.has('ArrowDown') ? 1 : 0),
        l = this.mv[1] + (K.has('KeyD') ? 1 : 0) - (K.has('KeyA') ? 1 : 0),
        n = Math.max(1, Math.hypot(f, l)),
        r = (K.has('ArrowLeft') ? 1 : 0) - (K.has('ArrowRight') ? 1 : 0);
      if (r) this.turn(-r * dt * 2.4, 0);
      // Joystick de mirar: fino cerca del centro, rápido en el borde y más lento con un rival cerca del punto de mira
      const [lx, ly] = this.lk,
        lm = Math.hypot(lx, ly);
      this.tope = lm > 0.93 && !this.near ? Math.min(1, (this.tope || 0) + dt * 2.5) : 0;
      if (lm) {
        const g = Math.pow(lm, 0.7) * (this.near ? 0.5 : 1) * dt;
        this.turn(lx * g * (2.9 + this.tope * 1.5), ly * g * 1.7);
      }
      for (let q = dt; q > 1e-4; q -= 1 / 90) {
        this.ph.step(p, f / n, l / n, false, Math.min(q, 1 / 90));
      }
      if (p.y < -7) {
        this.born(this.ph.spawn(this.foes()));
      }
      const m = this.aim();
      this.near = !!m.k || !!this.pull;
      if (this.touch && this.pull) {
        const e = Math.min(1, dt * (Math.hypot(f, l) > 0.1 || lm ? 4 : 1.8));
        p.a += this.pull.a * e;
        p.b += this.pull.b * e;
      }
      this.q('.x').classList.toggle('on', !!m.k);
      this.cd -= dt;
      if (this.rl > 0 && (this.rl -= dt) <= 0) {
        this.ammo = AMMO;
      }
      // Dispara solo al apuntar a alguien o muy cerca, y recarga solo en los ratos tranquilos
      this.lock = this.near ? (this.lock || 0) + dt : 0;
      this.calma = this.near ? 0 : (this.calma || 0) + dt;
      if (this.calma > 1.5 && this.ammo < AMMO / 2) this.reload();
      if (this.cd <= 0 && this.rl <= 0 && this.ammo > 0 && this.lock > 0.09) this.shoot(m);
    }
    const now = this.now();
    if (!this.spect && !this.out && !this.fin && now - (this.ls || 0) > 95) {
      this.ls = now;
      this.send({ t: 'p', k: this.k() });
    }
    if (this.fin) this.spectate(dt);
    else {
      this.eye =
        this.eye == null || Math.abs(this.eye - p.y) > 1 || !p.on ? p.y : this.eye + (p.y - this.eye) * (1 - Math.exp(-dt * 20));
      const dn = this.out ? Math.min(1, (now - this.out) / 350) : 0;
      w.cam.position.set(p.x, this.eye + EYE - dn * 1.15, p.z);
      w.cam.rotation.set(p.b, p.a, dn * 0.5);
    }
    if (w.gun) {
      const andar = p.on && !this.out ? Math.min(1, Math.hypot(p.vx, p.vz) / 6) : 0;
      this.paso = (this.paso || 0) + dt * andar * 9.4;
      this.balance = (this.balance || 0) + (andar - (this.balance || 0)) * (1 - Math.exp(-dt * 12));
      const dx = wrap(p.a - (this.ga ?? p.a)), dy = p.b - (this.gb ?? p.b);
      this.ga = p.a;
      this.gb = p.b;
      w.gun.mueve({ asp: w.cam.aspect, dt, anda: this.balance, paso: this.paso, dx: dx / Math.max(dt, 0.008) * 0.05, dy: dy / Math.max(dt, 0.008) * 0.05, rec: this.rl > 0 ? 1 - this.rl / 1.1 : 0 });
      if (this.fin) w.gun.visible = false;
    }
    w.render(dt);
    w.pace(raw);
    this.hud(t, pn);
    if (this.dbg)
      this.q('.fps').textContent =
        `${Math.round(1000 / (w.ft || 16))} fps · x${w.pr.toFixed(2)} · ${w.cine.info.calls} dib · ${Math.round(w.cine.info.triangles / 1000)}k${this.ping ? ' · ' + Math.round(this.ping()) + ' ms' : ''}`;
  }
  spectate(dt) {
    const o = this.fo && this.w.k.get(this.fo);
    if (!o?.on) this.fo = [...this.w.k.values()].find((k) => k.on)?.id;
    if (o) follow(this.w, o, dt, (this.c3 ||= {}));
  }
  hud(t, pn) {
    if (this.fin || pn - (this.ht || 0) < 90) return;
    this.ht = pn;
    const s = Math.max(0, Math.ceil(this.limit - Math.max(0, t))),
      ck = this.q('.ck'),
      c = mmss(s);
    if (ck.textContent !== c) ck.textContent = c;
    ck.classList.toggle('hot', s <= 20);
    const e = this.q('.am');
    e.style.strokeDasharray = `${(this.rl > 0 ? 1 - this.rl / 1.1 : this.ammo / AMMO) * 100} 100`;
    e.classList.toggle('rl', this.rl > 0);
    const carga = this.q('.carga'),
      resto = String(this.ammo).padStart(2, '0');
    if (carga.firstChild.textContent !== resto) carga.firstChild.textContent = resto;
    carga.classList.toggle('recarga', this.rl > 0);
    carga.classList.toggle('poca', this.ammo <= 6);
    // Flecha hacia el rival más cercano, para que nadie se pierda por el edificio
    const p = this.p,
      F = this.ph.floor(p.y);
    let m = null,
      md = 1e9;
    for (const k of this.foes()) {
      const d = Math.hypot(k.x - p.x, (k.y - p.y) * 2.5, k.z - p.z);
      if (d < md) {
        md = d;
        m = k;
      }
    }
    const n = this.q('.nr');
    n.hidden = !m;
    if (m) {
      const f = this.ph.floor(m.y) - F,
        a = wrap(p.a - Math.atan2(p.x - m.x, p.z - m.z));
      n.firstChild.style.transform = `rotate(${a * 57.3 - 90}deg)`;
      const h = `${Math.round(Math.hypot(m.x - p.x, m.z - p.z))} m${f ? (f > 0 ? ', arriba' : ', abajo') : ''}`;
      if (n.lastChild.textContent !== h) n.lastChild.textContent = h;
    }
    const rm = this.ph.room(p),
      h = rm ? `<b>${esc(roomName(rm))}</b>${FLOORS[F]}` : '';
    const R = this.q('.rm');
    if (R.h !== h) {
      R.h = h;
      R.innerHTML = h;
    }
    minimap(
      this.q('.mm'),
      this.ph,
      F,
      [
        [p.x, p.z, p.a, '#fff', true],
        ...[...this.w.k.values()]
          .filter((k) => k.on && !foe(this.P.get(this.me), this.P.get(k.id)) && this.ph.floor(k.y) === F)
          .map((k) => [k.x, k.z, k.a, k.c]),
      ],
      rm,
    );
  }
}
let MB;
const minimap = (cv, ph, f, L, cur) => {
  const g = cv.getContext('2d'),
    W = cv.width,
    H = cv.height,
    S0 = ph.W.pisos[0].salas;
  MB ||= [
    Math.min(...S0.map((s) => s.x)),
    Math.max(...S0.map((s) => s.x1)),
    Math.min(...S0.map((s) => s.y)),
    Math.max(...S0.map((s) => s.y1)),
  ];
  const k = Math.min((W - 8) / (MB[1] - MB[0]), (H - 8) / (MB[3] - MB[2])),
    X = (x) => 4 + (x - MB[0]) * k,
    Y = (y) => H - 4 - (y - MB[2]) * k;
  g.clearRect(0, 0, W, H);
  g.lineWidth = 1.5;
  for (const s of ph.W.pisos[f].salas) {
    g.fillStyle = s === cur ? 'rgba(185,231,84,.95)' : s.fuera ? 'rgba(162,192,201,.33)' : 'rgba(231,241,245,.71)';
    g.strokeStyle = 'rgba(10,24,31,.91)';
    g.fillRect(X(s.x), Y(s.y1), s.w * k, s.d * k);
    g.strokeRect(X(s.x), Y(s.y1), s.w * k, s.d * k);
  }
  for (const [x, z, a, c, me] of L.reverse()) {
    g.save();
    g.translate(X(x), Y(-z));
    g.rotate(-a);
    g.fillStyle = me ? '#e4412f' : c;
    g.strokeStyle = '#fff';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(0, -11);
    g.lineTo(8, 8);
    g.lineTo(-8, 8);
    g.closePath();
    g.stroke();
    g.fill();
    g.restore();
  }
};
// Cámara a la espalda de alguien, sin atravesar paredes
function follow(w, k, dt, c) {
  w.sigue = k.id;
  k.h.visible = false;
  const e = c.id === k.id ? Math.min(1, dt * 6) : 1;
  c.a = c.id === k.id ? c.a + wrap(k.a - c.a) * Math.min(1, dt * 3.5) : k.a;
  c.id = k.id;
  c.x = e === 1 ? k.x : c.x + (k.x - c.x) * Math.min(1, dt * 12);
  c.y = e === 1 ? k.y : c.y + (k.y - c.y) * e;
  c.z = e === 1 ? k.z : c.z + (k.z - c.z) * Math.min(1, dt * 12);
  const o = [c.x, c.y + 1.75, c.z],
    d = [Math.sin(c.a) * 0.95 + Math.cos(c.a) * 0.2, 0.2, Math.cos(c.a) * 0.95 - Math.sin(c.a) * 0.2],
    l = Math.hypot(...d),
    u = d.map((v) => v / l),
    s = Math.max(0.5, Math.min(2.9, w.ph.ray(o, u, 4).s - 0.25));
  c.s = e === 1 || s < c.s ? s : c.s + (s - c.s) * dt * 3;
  w.cam.position.set(...o.map((v, i) => v + u[i] * c.s));
  w.cam.lookAt(c.x - Math.sin(c.a) * 5, c.y + 1.25, c.z - Math.cos(c.a) * 5);
}

export function practicePaint(root, me, o) {
  if (new URLSearchParams(location.search).has('visita')) return visita(root, o.onExit);
  const cur = {}, pt = portada(root);
  let ya = false;
  cur.stop = () => { ya = true; pt.e.remove(); };
  preparada(pt.va).then(() => { if (!ya) { practica(root, me, o, cur); setTimeout(() => pt.e.remove(), 60); } });
  return cur;
}
function practica(root, me, { n = 5, onExit }, cur) {
  const opciones = new URLSearchParams(location.search);
  const silencio = opciones.has('silencio'), previo = isMuted();
  if (silencio) setMute(true);
  const names = ['Paquita', 'Turbo', 'Curro', 'Lola', 'Chispas', 'Maruja', 'Rayo'],
    bots = names
      .slice(0, n)
      .map((name, i) => ({ id: 'b' + i, name, av: (i * 5 + 3 + (me.av || 0)) % 12, n: i + 1, team: -1, bot: true })),
    players = [...bots, { ...me, id: 'me', n: 0, team: -1 }],
    ids = players.map((p) => p.id),
    startAt = Date.now() + 3600,
    now = () => Date.now(),
    limit = 120;
  let view, bd;
  const all = (m) => {
      view.msg(m);
      if (m.t === 's') bd.see(m.k);
    },
    core = new PaintCore({ ids, bots: bots.map((b) => b.id), startAt, now, emit: all, limit }),
    stop = (cur.stop = () => {
      clearInterval(iv);
      view.destroy();
      if (silencio) setMute(previo);
    });
  let iv;
  cur.view = view = new PaintView(root, {
    race: { startAt, ids },
    debug: opciones.has('fps'),
    players,
    me: 'me',
    now,
    limit,
    send: (m) => core.handle('me', m),
    onEnd: (a) => {
      stop();
      onExit(a === 'again');
    },
  });
  bd = new PaintBots(view.ph, bots, { now, startAt, limit, n: ids.length, send: (id, m) => core.handle(id, m), foe: () => true });
  let last = Date.now(),
    c = 0;
  iv = setInterval(() => {
    const t = Date.now(),
      dt = Math.min(0.2, (t - last) / 1000);
    last = t;
    bd.step(dt);
    if (++c % 3 === 0) {
      for (const [id, ...k] of bd.pack()) core.pos(id, k);
      all(core.snap());
    }
  }, 33);
  const x = el('<button class="quit" aria-label="Salir">×</button>');
  x.onclick = () => {
    stop();
    onExit();
  };
  view.root.append(x);
  cur.core = core;
  cur.bots = bd;
  return cur;
}

// Recorrido opcional y silencioso. La cámara solo dibuja al cambiar de vista o al cargar los modelos.
function visita(root, onExit) {
  const puntos = [
    ['Patio',9,1.58,-37,25,4,-12],
    ['Pabellón',8,1.58,-20,16,5,-49],
    ['Galería',38,1.54,-17,39,1.5,-35],
    ['Primaria',29.5,1.54,-6.8,24,1.38,-3.6],
    ['Secundaria',21.7,4.96,-7.42,17,4.63,-4.2],
    ['Vestíbulo',38,1.57,-7,39,1.82,-13.7],
    ['Pista',34,5,-36,5,4,-11],
  ];
  const panel = el('<div class="race pw visita"><canvas class="gl"></canvas><div class="hurt"></div><nav><button aria-label="Anterior">‹</button><span></span><button aria-label="Siguiente">›</button></nav><button class="quit" aria-label="Salir">×</button></div>');
  root.append(panel);
  const w = new PaintWorld(panel.querySelector('canvas'));
  let i = 0;
  function ver() {
    if (w.dead) return;
    const [nombre,x,y,z,X,Y,Z] = puntos[i];
    w.cam.position.set(x,y,z);
    w.cam.lookAt(X,Y,Z);
    w.ex = null;
    w.render(0);
    panel.querySelector('span').textContent = (i+1) + ' / ' + puntos.length + '   ·   ' + nombre;
  }
  function stop() {
    window.removeEventListener('resize',ver);
    panel.remove();
    w.dispose();
  }
  const [antes, despues, salir] = panel.querySelectorAll('button');
  antes.onclick = () => { i = (i+puntos.length-1)%puntos.length; ver(); };
  despues.onclick = () => { i = (i+1)%puntos.length; ver(); };
  salir.onclick = () => { stop(); onExit(); };
  window.addEventListener('resize',ver);
  ver();
  Promise.all([w.b.O.p, w.b.L.lista]).then(ver);
  return { stop };
}

export class PaintTV {
  constructor(r, { P, now, send, code, before }) {
    Object.assign(this, { race: r, now, P, count: 9, tr: new Trail(), ids: r.ids, code, hot: new Map() });
    this.root = el(
      '<div id="tv" class="ptv"><canvas class="gl"></canvas><div class="lap"></div><div class="feed"></div><div class="big"></div><div class="cam"></div></div>',
    );
    document.body.insertBefore(this.root, before);
    this.q = (s) => this.root.querySelector(s);
    this.w = toma(this.q('.gl'), r.ids) || new PaintWorld(this.q('.gl'), { code, tv: true });
    for (const id of r.ids) if (!this.w.k.has(id)) this.w.person(P(id));
    this.w.r.compile(this.w.scene, this.w.cam);
    this.c3 = {};
    this.until = 0;
    const bots = r.ids.filter((id) => P(id).bot).map((id) => ({ id }));
    if (bots.length)
      this.bd = new PaintBots(this.w.ph, bots, {
        now,
        startAt: r.startAt,
        n: r.ids.length,
        send: (id, m) => send({ t: 'bot', id, m }),
        foe: (a, b) => foe(P(a), P(b)),
      });
    this.lb = Date.now();
    this.iv = setInterval(() => {
      if (!this.bd) return;
      const n = Date.now(),
        dt = Math.min(0.5, (n - this.lb) / 1000);
      this.lb = n;
      this.bd.step(dt);
      if (n - (this.bs || 0) > 95) {
        this.bs = n;
        const k = this.bd.pack();
        if (k.length) send({ t: 'bots', k: k.map(([id, ...m]) => [id, ...m.map((v) => Math.round(v * 100) / 100)]) });
      }
    }, 40);
    this.last = performance.now();
    this.w.r.setAnimationLoop(() => {
      if (!this.dead && !this.pause) this.frame();
    });
  }
  destroy() {
    this.dead = true;
    clearInterval(this.iv);
    this.w.r.setAnimationLoop(null);
    this.w.dispose();
    this.root.remove();
  }
  time() {
    return (this.now() - this.race.startAt) / 1000;
  }
  big(h, c = '') {
    this.q('.big').innerHTML = h ? `<div class="${c}">${h}</div>` : '';
  }
  feed(h) {
    const f = this.q('.feed'),
      n = el(`<div>${h}</div>`);
    f.prepend(n);
    while (f.children.length > 5) f.lastChild.remove();
    setTimeout(() => n.remove(), 5000);
  }
  msg(m) {
    if (m.t === 's') {
      this.tr.push(m.k);
      this.bd?.see(m.k);
      for (const [id, x, y, z, n, a] of m.d || []) {
        const k = this.w.k.get(id),
          c = colorOf(this.P(id));
        this.hot.set(id, (this.hot.get(id) || 0) + (a ? 3 : 1));
        if (k?.on) this.w.ball([k.x - Math.sin(k.a) * 0.8, k.y + 1.3, k.z - Math.cos(k.a) * 0.8], [x, y, z], n, c);
        if (id === this.c3.id) sfx('paint');
      }
    } else if (m.t === 'fx' && m.f === 'cae') {
      const a = this.P(m.id),
        b = this.P(m.by),
        k = this.w.k.get(m.id),
        nm = (p) => `<b style="color:${colorOf(p)}">${esc(p.name)}</b>`;
      if (k) this.w.burst([k.x, k.y + 1.1, k.z], colorOf(b), 26);
      this.feed(`${nm(b)} mancha a ${nm(a)}`);
      if (m.id === this.c3.id) {
        this.until = Math.min(this.until, performance.now() + 900);
        this.next = m.by;
        sfx('hurt');
      } else if (m.by === this.c3.id) sfx('got');
    }
  }
  frame() {
    const pn = performance.now(),
      raw = (pn - this.last) / 1000,
      dt = Math.min(0.1, raw),
      t = this.time(),
      w = this.w;
    this.last = pn;
    const left = Math.max(0, Math.ceil(-t));
    if (left !== this.count) {
      if (left <= 3 && left > 0) {
        this.big(left);
        sfx('beep');
      }
      if (left <= 0 && this.count > 0 && this.count < 9) {
        this.big('¡YA!', 'go');
        sfx('go');
        setTimeout(() => this.big(''), 800);
      }
      this.count = left;
    }
    for (const id of this.ids) w.move(id, this.tr.at(id, t * 1000 - LAG), dt);
    for (const [id, v] of this.hot) this.hot.set(id, v * Math.exp(-dt / 3));
    const cur = w.k.get(this.c3.id);
    if (t < 0) orbit(w, pn / 1000);
    else {
      if (!this.c3.id || pn > this.until || (cur && !cur.on && cur.gone > 1.2)) {
        const L = [...w.k.values()].filter((k) => k.on),
          n = w.k.get(this.next);
        let b = n?.on ? n : null;
        if (!b)
          for (const k of L)
            if (k !== cur && (!b || (this.hot.get(k.id) || 0) + Math.random() > (this.hot.get(b.id) || 0) + Math.random())) b = k;
        this.next = null;
        if ((b ||= L[0])) {
          this.c3 = {};
          follow(w, b, dt, this.c3);
          this.until = pn + 7000;
          this.q('.cam').innerHTML =
            `<img class="face" style="--c:${b.c}" src="${faceURL(this.P(b.id), this.code)}" alt=""><b>${esc(this.P(b.id).name)}</b>`;
        } else orbit(w, pn / 1000);
      } else if (cur) follow(w, cur, dt, this.c3);
    }
    w.render(dt);
    w.pace(raw);
    const s = Math.max(0, Math.ceil(LIMIT - t)),
      h = t < 0 ? '' : s ? mmss(s) : '¡Tiempo!';
    if (this.s !== h) {
      this.s = h;
      const l = this.q('.lap');
      l.textContent = h;
      l.hidden = !h;
      l.classList.toggle('hot', s <= 20);
    }
  }
}
const orbit = (w, t) => {
  const a = t * 0.16;
  w.cam.position.set(20 + Math.cos(a) * 52, 34, -38 + Math.sin(a) * 58);
  w.cam.lookAt(20, 2, -36);
};
// Presentación: vista de satélite, vuelo alrededor del colegio y una escaramuza de verdad
const ZONAS = [['Patio', 15, 1.5, -36], ['Galería', 38, 3, -20], ['Segunda planta', 20, 6.6, -6], ['Tercera planta', 24, 10.4, -8]];
export class Operacion {
  constructor(stage, players, me, code, tv) {
    this.w = abre(stage, code, tv);
    this.tv = tv;
    this.modo = -1;
    this.t = 0;
    this.tm = 0;
    this.c3 = {};
    this.tr = new Trail();
    this.hot = new Map();
    const w = this.w, L = players.filter((p) => p.id !== me).slice(0, tv ? 12 : 6), fijos = ['Paquita', 'Turbo', 'Curro', 'Lola', 'Chispas'];
    for (let i = 0; L.length < 5; i++) L.push({ id: 'x' + i, name: fijos[i], av: (i * 5 + 3) % 12, n: i + 4, team: -1 });
    this.L = L;
    for (const p of L) if (!w.k.has(p.id)) w.person(p);
    this.zonas = el(`<div class="zonas">${ZONAS.map(([n]) => `<span><i></i><b>${n}</b></span>`).join('')}</div>`);
    stage.append(this.zonas);
    let l = performance.now();
    w.r.setAnimationLoop(() => {
      const p = performance.now(), raw = (p - l) / 1000;
      l = p;
      this.frame(Math.min(0.1, raw), raw);
    });
  }
  // La escaramuza: los mismos rivales de mentira de la práctica, con las caras de la sala y todos en el patio
  pelea() {
    const ids = this.L.map((p) => p.id), now = () => Date.now(), t0 = now() - 4000, P = new Map(this.L.map((p) => [p.id, p])), w = this.w,
      ve = (m) => {
        if (m.t !== 's') { if (m.f === 'cae') { const k = w.k.get(m.id); if (k) w.burst([k.x, k.y + 1.1, k.z], colorOf(P.get(m.by)), 26); } return; }
        this.tr.push(m.k);
        this.bd.see(m.k);
        for (const [id, x, y, z, n] of m.d || []) {
          const k = w.k.get(id);
          this.hot.set(id, (this.hot.get(id) || 0) + 1);
          if (k?.on) w.ball([k.x - Math.sin(k.a) * 0.8, k.y + 1.3, k.z - Math.cos(k.a) * 0.8], [x, y, z], n, colorOf(P.get(id)));
          if (id === this.c3.id) sfx('paint');
        }
      };
    this.core = new PaintCore({ ids, bots: ids, startAt: t0, now, emit: ve, limit: 999 });
    this.bd = new PaintBots(w.ph, this.L, { now, startAt: t0, limit: 999, n: ids.length, send: (id, m) => this.core.handle(id, m), foe: () => true });
    const sitios = [[12, -40], [20, -30], [9, -28], [24, -38], [15, -24], [27, -29], [7, -36], [18, -44]];
    this.bd.b.forEach((b, i) => { const s = sitios[i % 8]; Object.assign(b, { x: s[0], y: 0.02, z: s[1], cd: 0.3 }); });
    let last = now(), c = 0;
    this.iv = setInterval(() => {
      const t = now();
      this.bd.step(Math.min(0.2, (t - last) / 1000));
      last = t;
      if (++c % 3 === 0) { for (const [id, ...k] of this.bd.pack()) this.core.pos(id, k); ve(this.core.snap()); }
    }, 33);
  }
  paso(i) {
    this.modo = i;
    this.tm = 0;
    this.c3 = {};
    if (i === 0) this.pelea();
    this.zonas.classList.toggle('on', i === 0);
    sfx(i ? 'boom' : 'puff');
  }
  frame(dt, raw) {
    const w = this.w, cam = w.cam, v = (this.v ||= cam.position.clone());
    this.t += dt;
    this.tm += dt;
    const tm = this.tm;
    if (this.bd) for (const p of this.L) w.move(p.id, this.tr.at(p.id, Date.now() - (this.core.startAt || 0) - LAG), dt);
    for (const [id, h] of this.hot) this.hot.set(id, h * Math.exp(-dt / 2));
    if (this.modo < 0) {
      // Satélite: baja en picado mientras gira
      const a = -0.5 + this.t * 0.16, h = 205 - 112 * (1 - (1 - Math.min(1, this.t / 3.6)) ** 3);
      cam.position.set(20 + Math.sin(a) * 9, h, -34 + Math.cos(a) * 9);
      cam.up.set(-Math.sin(a), 0, -Math.cos(a));
      cam.lookAt(20, 0, -34);
    } else if (this.modo === 0) {
      const a = 2.35 + tm * 0.2, r = this.tv ? 56 : 74;
      cam.up.set(0, 1, 0);
      cam.position.set(20 + Math.cos(a) * r, 34 - tm * 1.7, -34 + Math.sin(a) * r);
      cam.lookAt(20, 3, -32);
      ZONAS.forEach(([, x, y, z], i) => {
        const e = this.zonas.children[i];
        v.set(x, y, z).project(cam);
        e.style.transform = `translate(${(v.x * 0.5 + 0.5) * w.w}px,${(0.5 - v.y * 0.5) * w.h}px)`;
        e.classList.toggle('iz', v.x > (this.tv ? 0.6 : 0.2));
      });
    } else {
      cam.up.set(0, 1, 0);
      const cur = w.k.get(this.c3.id), L = [...w.k.values()].filter((k) => k.on);
      if (!cur || !cur.on || tm > (this.corte || 0)) {
        const b = L.filter((k) => k !== cur).sort((a, z) => (this.hot.get(z.id) || 0) - (this.hot.get(a.id) || 0))[0];
        if (b) { this.c3 = {}; follow(w, b, dt, this.c3); this.corte = tm + 2.4; }
      } else follow(w, cur, dt, this.c3);
    }
    w.render(dt);
    w.pace(raw);
  }
  stop() {
    clearInterval(this.iv);
    this.w.r.setAnimationLoop(null);
    this.w.cam.up.set(0, 1, 0);
    this.zonas.remove();
  }
}
void PISO;
