// Guerra de pintura: el servidor lleva la vida, los puntos y el tiempo. Cada móvil mueve a su personaje y dice a quién ha dado.
export const LIMIT = 180,
  LIFE = 4,
  REVIVE = 3,
  SAFE = 1500,
  EYE = 1.55;
const num = (v, a, b) => {
    v = +v;
    return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : 0;
  },
  r2 = (v) => Math.round(v * 100) / 100;
const vec = (a) => Array.isArray(a) && a.length === 3 && a.every((v) => Number.isFinite(v) && Math.abs(v) < 300);

export class PaintCore {
  constructor({ ids, bots = [], startAt, now, emit, team = () => -1, keep, save, limit = LIMIT }) {
    Object.assign(this, { startAt, now, emit, team, limit, saveNow: save });
    this.bots = new Set(bots);
    this.traps = new Map();
    this.d = [];
    this.k = new Map(
      ids.map((id) => [
        id,
        {
          id,
          x: 0,
          y: 0,
          z: 0,
          a: 0,
          b: 0,
          t: 0,
          seen: 0,
          v: LIFE,
          p: keep?.[id]?.[0] || 0,
          m: keep?.[id]?.[1] || 0,
          hurt: 0,
          safe: startAt + SAFE,
          cae: 0,
          tk: 6,
          tt: 0,
          run: 0,
          best: 0,
          head: 0,
          far: 0,
          shots: 0,
          hits: 0,
          dist: 0,
          fin: 0,
        },
      ]),
    );
  }
  dump() {
    return Object.fromEntries([...this.k.values()].map((e) => [e.id, [e.p, e.m]]));
  }
  time() {
    return (this.now() - this.startAt) / 1000;
  }
  open() {
    const t = this.time();
    return t > 0 && t <= this.limit + 0.4;
  }
  // m = [x, y, z, giro, inclinación, hora]
  pos(id, m) {
    const e = this.k.get(id);
    if (!e || !e.v || !Array.isArray(m) || !vec(m.slice(0, 3))) return;
    const n = this.now();
    if (e.seen) {
      const l = Math.hypot(m[0] - e.x, m[2] - e.z);
      if (l < 3) e.dist += l;
    }
    e.x = m[0];
    e.y = m[1];
    e.z = m[2];
    e.a = num(m[3], -1e4, 1e4);
    e.b = num(m[4], -1.6, 1.6);
    e.t = num(m[5], n - 1000, n + 50);
    e.seen = n;
  }
  away(e) {
    return !e.seen || this.now() - e.seen > 2500;
  }
  handle(id, m) {
    const e = this.k.get(id);
    if (!e) return;
    const n = this.now();
    if (m.t === 'p') this.pos(id, m.k);
    else if (m.t === 'viva' && !e.v && n - e.cae > REVIVE * 1000 - 500) {
      e.v = LIFE;
      e.safe = n + SAFE;
      e.seen = 0;
      this.pos(id, m.k);
    } else if (m.t === 'd' && e.v && this.open() && vec(m.f)) {
      // Unas 6 bolas por segundo; el margen absorbe los tirones de la red
      e.tk = Math.min(6, e.tk + (n - e.tt) / 150);
      e.tt = n;
      if (e.tk < 1) return;
      e.tk--;
      e.shots++;
      e.safe = Math.min(e.safe, n);
      const o = this.k.get(m.a),
        f = m.f.map(r2),
        hit =
          !!o &&
          o !== e &&
          o.v > 0 &&
          o.safe <= n &&
          !this.away(o) &&
          !this.mate(id, o.id) &&
          Math.hypot(o.x - f[0], o.y + 0.9 - f[1], o.z - f[2]) < 4.2;
      if (this.d.length < 90) this.d.push([id, ...f, num(m.n, 0, 6) | 0, hit ? o.id : 0]);
      if (!hit) return;
      e.hits++;
      this.heal(o);
      o.v = Math.max(0, o.v - (m.cab ? 2 : 1));
      o.hurt = n;
      if (o.v) return;
      o.cae = n;
      o.m++;
      o.run = 0;
      e.p++;
      e.best = Math.max(e.best, ++e.run);
      if (m.cab) e.head++;
      e.far = Math.max(e.far, Math.round(Math.hypot(o.x - e.x, o.y - e.y, o.z - e.z)));
      this.emit({ t: 'fx', f: 'cae', id: o.id, by: id });
      this.saveNow?.();
    }
  }
  mate(a, b) {
    const t = this.team(a);
    return t >= 0 && t === this.team(b);
  }
  // Seis segundos sin recibir pintura y vuelves a estar entero
  heal(e) {
    if (e.v && e.v < LIFE && this.now() - e.hurt > 6000) e.v = LIFE;
  }
  order() {
    return [...this.k.values()].sort((a, b) => b.p - a.p || a.m - b.m || b.hits - a.hits);
  }
  snap(all) {
    const n = this.now(),
      k = [];
    for (const e of this.k.values()) {
      this.heal(e);
      if (e.seen || all)
        k.push([
          e.id,
          r2(e.x),
          r2(e.y),
          r2(e.z),
          r2(e.a),
          r2(e.b),
          Math.round(e.t - this.startAt),
          e.v,
          e.p,
          e.safe > n || this.away(e) ? 1 : 0,
        ]);
    }
    const d = all ? [] : this.d;
    if (!all) this.d = [];
    return { t: 's', T: n, k, d };
  }
  over(now, live) {
    if (this.time() > this.limit + 1.8) return true;
    if (this.k.size <= this.bots.size) return false;
    for (const id of this.k.keys())
      if (!this.bots.has(id) && live(id)) {
        this.doneAt = 0;
        return false;
      }
    this.doneAt ||= now + 2600;
    return now > this.doneAt;
  }
  result() {
    return {
      rows: this.order().map((e) => ({ id: e.id, ok: e.seen > 0, n: e.p, txt: `${e.p} ${e.p === 1 ? 'mancha' : 'manchas'}` })),
      last: 'Acabó con más pintura encima que las paredes',
      pool: [
        ['A la cabeza', 'Remató # veces en plena frente', (e) => e.head, 2],
        ['En racha', 'Manchó a # sin caer', (e) => e.best, 3],
        ['Vista de lince', 'Acertó desde # metros', (e) => e.far, 22],
        ['Lienzo humano', 'Cayó # veces', (e) => e.m, 4],
        ['Gotelé', 'Lanzó # bolas de pintura', (e) => e.shots, 90],
        ['Hora de educación física', 'Corrió # metros', (e) => Math.round(e.dist), 350],
        ['Puntería fina', 'Acertó el # % de las bolas', (e) => (e.shots > 25 ? Math.round((e.hits / e.shots) * 100) : 0), 35],
      ],
    };
  }
}
