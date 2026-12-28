// Movimiento, rayos y reapariciones sobre las cajas del edificio
import { PISO } from './mundo.js';
import { EYE } from '../shared/paint.js';
const R0 = 0.28,
  TALL = 1.7,
  key = (a, b) => a * 1000 + b;
export class Phys {
  constructor(W) {
    this.W = W;
    this.g = new Map();
    W.pisos.forEach((q, f) =>
      q.salas.forEach((s) => {
        s.f = f;
      }),
    );
    W.cajas.forEach((c) => {
      for (let i = Math.floor(c[0] / 2); i <= Math.floor(c[3] / 2); i++)
        for (let j = Math.floor(c[2] / 2); j <= Math.floor(c[5] / 2); j++) {
          const k = key(i, j);
          this.g.has(k) || this.g.set(k, []);
          this.g.get(k).push(c);
        }
    });
    this.rooms = W.pisos.flatMap((q) => q.salas).filter((s) => !s.fuera && !s.esc && s.w * s.d > 14 && s.t !== 'mostrador');
  }
  hit(x, y, z) {
    for (let i = Math.floor((x - R0) / 2); i <= Math.floor((x + R0) / 2); i++)
      for (let j = Math.floor((z - R0) / 2); j <= Math.floor((z + R0) / 2); j++) {
        const L = this.g.get(key(i, j));
        if (L)
          for (const c of L)
            if (x + R0 > c[0] && x - R0 < c[3] && y + TALL > c[1] && y < c[4] && z + R0 > c[2] && z - R0 < c[5]) return c;
      }
    return null;
  }
  floor(y) {
    return Math.max(0, Math.min(this.W.pisos.length - 1, Math.floor((y + 0.4) / PISO)));
  }
  room(p) {
    return this.W.pisos[this.floor(p.y)].en(p.x, -p.z);
  }
  // f y l: adelante y derecha, de -1 a 1
  step(p, f, l, jump, dt, V = 6) {
    const s = Math.sin(p.a),
      c = Math.cos(p.a),
      k = 1 - Math.exp(-dt * (p.on ? 14 : 4));
    p.vx += ((-s * f + c * l) * V - p.vx) * k;
    p.vz += ((-c * f - s * l) * V - p.vz) * k;
    if (jump && p.on) {
      p.vy = 5.2;
      p.on = false;
    }
    p.vy -= 14 * dt;
    for (const e of ['x', 'z']) {
      const a = p[e];
      p[e] += p['v' + e] * dt;
      const h = this.hit(p.x, p.y, p.z);
      if (h) {
        const up = h[4] - p.y;
        if (up > 0 && up <= 0.36 && !this.hit(p.x, h[4] + 0.001, p.z)) p.y = h[4] + 0.001;
        else {
          p[e] = a;
          p['v' + e] = 0;
        }
      }
    }
    const y = p.y;
    p.y += p.vy * dt;
    const h = this.hit(p.x, p.y, p.z);
    p.on = false;
    if (h) {
      if (p.vy <= 0) {
        p.y = h[4] + 0.001;
        p.on = true;
        if (this.hit(p.x, p.y, p.z)) p.y = y;
      } else p.y = y;
      p.vy = 0;
    }
  }
  spot(s) {
    let m = null;
    const Y = s.f * PISO + 0.02;
    for (let i = 1; i < 12; i++)
      for (let j = 1; j < 12; j++) {
        const x = s.x + (s.w * i) / 12,
          z = -(s.y + (s.d * j) / 12);
        if (this.W.pisos[s.f].en(x, -z) !== s || this.hit(x, Y, z) || !this.hit(x, Y - 0.1, z)) continue;
        const e = Math.hypot(x - s.x - s.w / 2, z + s.y + s.d / 2) + Math.random() * 2.5;
        if (!m || e < m.e) m = { x, y: Y, z, e };
      }
    return m;
  }
  // Ni encima de un rival ni en la otra punta del edificio: a unos 18 metros. Con poca gente se empieza en las plantas bajas
  spawn(foes, n = 20) {
    let m = null;
    const F = n <= 6 ? 1 : n <= 12 ? 2 : 3,
      L = foes.length ? this.rooms : this.rooms.filter((s) => s.f < F);
    for (let i = 0; i < 9; i++) {
      const q = this.spot(L[(Math.random() * L.length) | 0]);
      if (!q) continue;
      const d = foes.length ? Math.min(...foes.map((j) => Math.hypot(j.x - q.x, (j.y - q.y) * 3, j.z - q.z))) : 18,
        e = d < 9 ? 100 - d : Math.abs(d - 18);
      if (!m || e < m.e2) {
        m = q;
        m.e2 = e;
      }
    }
    return m || { x: 35, y: 0.02, z: -8 };
  }
  // Primer muro en esa dirección: distancia y cara (1 a 6)
  ray(o, d, max = 90) {
    let s = max,
      n = 0;
    this.walk(o, d, max, (c) => {
      const r = box(o, d, c);
      if (r && r.s < s) {
        s = r.s;
        n = r.e * 2 + (d[r.e] > 0 ? 1 : 2);
      }
      return s;
    });
    return { s, n };
  }
  // Recorre solo las casillas de 2 m por las que pasa el rayo, de cerca a lejos
  walk(o, d, max, f) {
    let i = Math.floor(o[0] / 2),
      j = Math.floor(o[2] / 2),
      lim = max;
    const u = d[0] > 0 ? 1 : -1,
      v = d[2] > 0 ? 1 : -1,
      du = Math.abs(d[0]) > 1e-9 ? 2 / Math.abs(d[0]) : 1e9,
      dv = Math.abs(d[2]) > 1e-9 ? 2 / Math.abs(d[2]) : 1e9;
    let a = du > 1e8 ? 1e9 : ((u > 0 ? (i + 1) * 2 - o[0] : o[0] - i * 2) / 2) * du,
      b = dv > 1e8 ? 1e9 : ((v > 0 ? (j + 1) * 2 - o[2] : o[2] - j * 2) / 2) * dv,
      t = 0;
    while (t <= lim) {
      const L = this.g.get(key(i, j));
      if (L) for (const c of L) if (!c[6]) lim = f(c);
      if (a < b) {
        t = a;
        a += du;
        i += u;
      } else {
        t = b;
        b += dv;
        j += v;
      }
    }
  }
  sees(a, b) {
    const o = [a.x, a.y + EYE, a.z],
      v = [b.x - o[0], b.y + 1.1 - o[1], b.z - o[2]],
      l = Math.hypot(...v) || 1;
    return (
      this.ray(
        o,
        v.map((q) => q / l),
        l,
      ).s >= l
    );
  }
}
export const box = (o, d, c) => {
  let a = 0,
    b = 200,
    e = -1;
  for (let i = 0; i < 3; i++) {
    if (Math.abs(d[i]) < 1e-9) {
      if (o[i] < c[i] || o[i] > c[i + 3]) return null;
      continue;
    }
    let u = (c[i] - o[i]) / d[i],
      v = (c[i + 3] - o[i]) / d[i];
    if (u > v) [u, v] = [v, u];
    if (u > a) {
      a = u;
      e = i;
    }
    b = Math.min(b, v);
    if (a > b) return null;
  }
  return e < 0 ? null : { s: a, e };
};
export const NORM = [
  [0, 1, 0],
  [-1, 0, 0],
  [1, 0, 0],
  [0, -1, 0],
  [0, 1, 0],
  [0, 0, -1],
  [0, 0, 1],
];

// ---------- Bots ----------
// Rejilla de sitios pisables, calculada a trozos para no congelar el móvil
const ST = 0.25;
export class Nav {
  constructor(ph) {
    this.ph = ph;
    this.x = [];
    this.y = [];
    this.z = [];
    this.nb = [];
    this.id = new Map();
    this.q = [];
    const s = ph.W.pisos[0].salas.find((s) => /vest/i.test(s.n)) || ph.rooms[0],
      p = ph.spot(s);
    this.o = p;
    this.add(0, 0, p.y);
    this.i = 0;
  }
  add(a, b, y) {
    const k = a + ',' + b + ',' + Math.round(y / 0.3);
    let i = this.id.get(k);
    if (i === undefined) {
      i = this.x.length;
      this.id.set(k, i);
      this.x.push(this.o.x + a * ST);
      this.y.push(y);
      this.z.push(this.o.z + b * ST);
      this.nb.push([]);
      this.q.push(a, b);
    }
    return i;
  }
  // Devuelve true cuando ha terminado
  work(ms) {
    if (this.ready) return true;
    const t = performance.now(),
      ph = this.ph;
    while (this.i < this.x.length) {
      if (!(this.i & 31) && performance.now() - t > ms) return false;
      const i = this.i++,
        a = this.q[i * 2],
        b = this.q[i * 2 + 1],
        y0 = this.y[i];
      for (const [u, v] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const x = this.o.x + (a + u) * ST,
          z = this.o.z + (b + v) * ST;
        let y = y0,
          h = ph.hit(x, y, z),
          n = 0;
        if (!h) {
          for (let d = 0.3; d < 2.6; d += 0.3) {
            h = ph.hit(x, y0 - d, z);
            if (h) {
              y = Math.min(y0, h[4] + 0.001);
              break;
            }
          }
          if (!h) continue;
          h = ph.hit(x, y, z);
        }
        while (h && n++ < 8 && h[4] - y0 <= 0.36) {
          y = h[4] + 0.001;
          h = ph.hit(x, y, z);
        }
        if (h) continue;
        if (x < -8) continue;
        this.nb[i].push(this.add(a + u, b + v, y));
      }
    }
    this.ready = true;
    this.from = new Int32Array(this.x.length);
    this.Q = new Int32Array(this.x.length);
    return true;
  }
  near(p) {
    let m = -1,
      md = 9;
    for (let i = 0; i < this.x.length; i++) {
      const d = Math.abs(this.x[i] - p.x) + Math.abs(this.z[i] - p.z) + Math.abs(this.y[i] - p.y) * 2;
      if (d < md) {
        md = d;
        m = i;
      }
    }
    return m;
  }
  path(a, b) {
    const f = this.from.fill(-1),
      Q = this.Q;
    let h = 0,
      t = 0;
    Q[t++] = b;
    f[b] = b;
    while (h < t) {
      const i = Q[h++];
      if (i === a) break;
      for (const j of this.nb[i])
        if (f[j] < 0) {
          f[j] = i;
          Q[t++] = j;
        }
    }
    if (f[a] < 0) return null;
    const r = [a];
    while (a !== b && r.length < 4000) {
      a = f[a];
      r.push(a);
    }
    return r.map((_, i) => {
      let x = 0,
        y = 0,
        z = 0,
        n = 0;
      for (let j = Math.max(0, i - 2); j <= Math.min(r.length - 1, i + 2); j++) {
        x += this.x[r[j]];
        y += this.y[r[j]];
        z += this.z[r[j]];
        n++;
      }
      return [x / n, y / n, z / n];
    });
  }
}
export class PaintBots {
  // foe(a, b): true si b es rival de a
  constructor(ph, bots, { now, startAt, limit = 180, send, foe, n = 20 }) {
    Object.assign(this, { ph, now, startAt, limit, send, foe });
    this.nav = new Nav(ph);
    this.b = bots.map(({ id }, i) => {
      const p = ph.spawn([], n);
      return {
        id,
        ...p,
        a: Math.random() * 6,
        b: 0,
        v: LIFE_,
        u: 0,
        skill: (i * 0.618 + Math.random() * 0.3) % 1,
        cd: 1,
        look: Math.random() * 0.3,
        re: 0,
      };
    });
    this.O = new Map();
  }
  // Los bots ven las mismas posiciones que reciben los móviles
  see(k) {
    for (const e of k) {
      const b = this.b.find((b) => b.id === e[0]);
      if (b) {
        if (!e[7] && b.v) {
          b.v = 0;
          b.up = this.now() + 3100;
          b.path = null;
        }
      }
      this.O.set(e[0], { id: e[0], x: e[1], y: e[2], z: e[3], v: e[7], safe: e[9], mv: e });
    }
  }
  step(dt) {
    const t = (this.now() - this.startAt) / 1000;
    this.nav.work(6);
    if (t < 0 || t > this.limit) return;
    for (const b of this.b) {
      const foes = [...this.O.values()].filter((o) => o.id !== b.id && o.v && !o.safe && this.foe(b.id, o.id));
      if (!b.v) {
        if (this.now() < b.up) continue;
        Object.assign(b, this.ph.spawn(foes));
        b.v = LIFE_;
        b.path = null;
        b.tg = null;
        this.send(b.id, { t: 'viva', k: this.k(b) });
      }
      if ((b.look -= dt) < 0) {
        b.look = 0.25;
        const c = foes
          .map((o) => [o, Math.hypot(o.x - b.x, o.y - b.y, o.z - b.z)])
          .filter((q) => q[1] < 26)
          .sort((p, q) => p[1] - q[1])
          .slice(0, 3)
          .find((q) => this.ph.sees(b, q[0]));
        if (!c) b.tg = null;
        else {
          if (b.tg !== c[0].id) b.re = 0.9 - b.skill * 0.5;
          b.tg = c[0].id;
        }
      }
      const o = b.tg && this.O.get(b.tg);
      let want = null;
      if (this.nav.ready) {
        if (!b.path || b.i >= b.path.length - 1) {
          const N = this.nav,
            a = N.near(b),
            g =
              foes.length && Math.random() < 0.65
                ? N.near(foes[(Math.random() * foes.length) | 0])
                : (Math.random() * N.x.length) | 0;
          b.path = a >= 0 && g >= 0 ? N.path(a, g) : null;
          b.i = 0;
          b.u = 0;
        }
        if (b.path?.length > 1) {
          const V = ((o ? 1.9 : 3.9 + b.skill) * dt) / ST;
          b.u += V;
          while (b.u >= 1 && b.i < b.path.length - 1) {
            b.u--;
            b.i++;
          }
          const p = b.path[b.i],
            q = b.path[Math.min(b.path.length - 1, b.i + 1)],
            w = b.path[Math.min(b.path.length - 1, b.i + 6)];
          b.x = p[0] + (q[0] - p[0]) * b.u;
          b.y = p[1] + (q[1] - p[1]) * b.u;
          b.z = p[2] + (q[2] - p[2]) * b.u;
          if (Math.hypot(w[0] - b.x, w[2] - b.z) > 0.05) want = Math.atan2(b.x - w[0], b.z - w[2]);
        }
      }
      let pit = 0;
      if (o) {
        const d = Math.hypot(o.x - b.x, o.z - b.z);
        want = Math.atan2(b.x - o.x, b.z - o.z);
        pit = Math.atan2(o.y - b.y - 0.3, d);
      }
      if (want !== null) b.a += Math.atan2(Math.sin(want - b.a), Math.cos(want - b.a)) * Math.min(1, dt * 7);
      b.b += (pit - b.b) * Math.min(1, dt * 7);
      b.cd -= dt;
      if (o && (b.re -= dt) < 0 && b.cd < 0) {
        b.cd = 0.34 + Math.random() * 0.3;
        const d = Math.hypot(o.x - b.x, o.y - b.y, o.z - b.z),
          ok = Math.random() < (0.2 + b.skill * 0.28) * Math.min(1, 12 / d);
        if (ok) this.send(b.id, { t: 'd', f: [o.x, o.y + 1.1, o.z], n: 0, a: o.id, cab: Math.random() < 0.08 });
        else {
          const e = [b.x, b.y + EYE, b.z],
            v = [
              o.x + (Math.random() - 0.5) * 2.4 - e[0],
              o.y + 1.1 + (Math.random() - 0.3) * 1.4 - e[1],
              o.z + (Math.random() - 0.5) * 2.4 - e[2],
            ],
            l = Math.hypot(...v),
            q = v.map((c) => c / l),
            r = this.ph.ray(e, q, 60);
          this.send(b.id, { t: 'd', f: e.map((c, i) => c + q[i] * r.s), n: r.s < 60 ? r.n : 0, a: 0 });
        }
      }
    }
  }
  k(b) {
    return [b.x, b.y, b.z, b.a, b.b, Math.round(this.now())];
  }
  pack() {
    return this.b.filter((b) => b.v).map((b) => [b.id, ...this.k(b)]);
  }
}
const LIFE_ = 4;
