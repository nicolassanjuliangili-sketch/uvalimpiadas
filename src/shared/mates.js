// Sin calculadora: 90 segundos de cuentas, cada cual a su ritmo. Todo el mundo recibe las mismas y en el mismo orden.
// Gana quien más acierte; si hay empate, quien llegó antes a esos aciertos.
export const PLAY_T = 90e3;
export const SHOW_M = 11e3;
export const TOTAL = 70;

import { MIL } from './idioma.js';
const rng = seed => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const mil = n => String(n).replace(/\B(?=(\d{3})+$)/g, MIL);
const hhmm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

// Cada familia devuelve [pregunta, resultado, unidad]. n(a, b) es un entero entre a y b; de(...) elige uno
const FACIL = {
  suma: n => { const a = n(12, 49), b = n(7, 39); return [`${a} + ${b}`, a + b]; },
  resta: n => { const b = n(6, 28), r = n(8, 45); return [`${b + r} − ${b}`, r]; },
  tabla: n => { const a = n(4, 9), b = n(6, 9); return [`${a} × ${b}`, a * b]; },
  doble: n => { const a = n(16, 48); return [`El doble de ${a}`, a * 2]; },
  mitad: n => { const a = n(17, 49); return [`La mitad de ${a * 2}`, a]; },
};
const MEDIA = {
  producto: n => { const a = n(12, 29), b = n(3, 7); return [`${a} × ${b}`, a * b]; },
  hueco: n => { const a = n(14, 48), r = n(13, 49); return [`? + ${a} = ${a + r}`, r]; },
  division: n => { const b = n(3, 9), r = n(11, 24); return [`${b * r} : ${b}`, r]; },
  cadena: n => { const a = n(20, 60), b = n(11, 39), c = n(5, 19); return [`${a} + ${b} − ${c}`, a + b - c]; },
  orden: n => { const a = n(4, 20), b = n(3, 9), c = n(4, 9); return [`${a} + ${b} × ${c}`, a + b * c]; },
  serie: n => { const a = n(2, 9), d = n(4, 12); return [`${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, ?`, a + 4 * d]; },
};
const DIFICIL = {
  cuadrado: n => { const a = n(11, 16); return [`${a} × ${a}`, a * a]; },
  tanto: (n, de) => { const p = de(5, 15, 20, 25, 30, 40, 75), a = n(2, 9) * (p % 25 ? 20 : 40); return [`El ${p} % de ${a}`, (a * p) / 100]; },
  partes: (n, de) => { const [t, a, b] = de(['tres cuartos', 3, 4], ['dos tercios', 2, 3], ['tres quintos', 3, 5]), k = n(6, 25); return [`${t[0].toUpperCase() + t.slice(1)} de ${k * b}`, k * a]; },
  dobla: n => { const a = n(3, 9); return [`${a}, ${a * 2}, ${a * 4}, ${a * 8}, ?`, a * 16]; },
  parentesis: n => { const a = n(12, 25), b = n(3, 9), c = n(4, 9); return [`(${a} − ${b}) × ${c}`, (a - b) * c]; },
  grande: n => { const a = n(12, 19), b = n(11, 15); return [`${a} × ${b}`, a * b]; },
  resta3: n => { const b = n(125, 389), r = n(115, 480); return [`${b + r} − ${b}`, r]; },
};
// Cosas de la vida: aquí se lee, pero la cuenta es más fácil
const VIDA = {
  cena: n => { const p = n(4, 8), c = n(12, 27); return [`Sois ${p} y la cena cuesta ${p * c} €. ¿Cuánto paga cada uno?`, c, '€']; },
  bizum: n => { const p = n(3, 6), c = n(11, 24); return [`Pagas tú los ${p * c} € de una cena de ${p}, contigo incluido. ¿Cuánto te deben entre todos?`, c * (p - 1), '€']; },
  rebaja: (n, de) => { const p = de(20, 25, 30, 40, 50), a = n(2, 7) * 20; return [`Unas zapatillas de ${a} € tienen un ${p} % de descuento. ¿Cuánto pagas?`, a - (a * p) / 100, '€']; },
  uvas: n => { const p = n(7, 15); return [`Sois ${p} y tocan 12 uvas por persona. ¿Cuántas uvas hacen falta?`, p * 12, 'uvas']; },
  campanadas: n => { const m = n(12, 48); return [`Son las 23:${m}. ¿Cuántos minutos faltan para las doce?`, 60 - m, 'min']; },
  copas: (n, de) => { const c = n(6, 9), t = de(40, 50, 60); return [`Cada copa cuesta ${c} € y tienes ${t} €. ¿Cuántas puedes pagar?`, Math.floor(t / c), 'copas']; },
  edad: n => { const a = n(1994, 2003); return [`Alguien nació en ${a}. ¿Cuántos años cumple en 2027?`, 2027 - a, 'años']; },
  pizza: n => { const p = n(4, 7), t = n(2, 4), q = Math.ceil((p * t + 1) / 8); return [`Hay ${q} ${q === 1 ? 'pizza' : 'pizzas'} de 8 trozos y sois ${p}. Si cada uno come ${t}, ¿cuántos trozos sobran?`, q * 8 - p * t, 'trozos']; },
  peli: n => { const a = 20 * 60 + n(6, 19) * 5, d = n(17, 28) * 5; return [`La peli empieza a las ${hhmm(a)} y acaba a las ${hhmm(a + d)}. ¿Cuántos minutos dura?`, d, 'min']; },
  piso: n => { const p = n(3, 5), c = n(25, 45) * 10; return [`El alquiler son ${mil(p * c)} € al mes entre ${p}. ¿Cuánto paga cada uno al mes?`, c, '€']; },
  coche: (n, de) => { const v = de(80, 100, 120), m = de(15, 30, 45); return [`Conduces ${m} minutos a ${v} km/h. ¿Cuántos kilómetros haces?`, (v * m) / 60, 'km']; },
  cuota: n => { const c = n(6, 19); return [`Una suscripción cuesta ${c} € al mes. ¿Cuánto pagas en un año?`, c * 12, '€']; },
  promo: n => { const g = n(2, 3), c = n(3, 9); return [`Llevas ${g * 3} latas de ${c} € cada una, con un 3 × 2. ¿Cuánto pagas?`, g * 2 * c, '€']; },
  bateria: n => { const g = n(5, 9), h = n(5, 11); return [`Al móvil le queda un ${g * h} % y gasta un ${g} % cada hora. ¿Cuántas horas aguanta?`, h, 'horas']; },
};

export function cuentas(seed) {
  const r = rng(seed | 0), n = (a, b) => a + Math.floor(r() * (b - a + 1)), de = (...a) => a[Math.floor(r() * a.length)];
  // De cada familia sale una antes de repetir ninguna
  const saco = F => { let L = [], ult; return () => { if (!L.length) { L = Object.keys(F); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } if (L.at(-1) === ult) L.reverse(); } ult = L.pop(); const [q, a, u] = F[ult](n, de); return { q, a, u: u || '', f: ult, v: F === VIDA }; }; };
  const f = saco(FACIL), m = saco(MEDIA), d = saco(DIFICIL), v = saco(VIDA), out = [], ya = new Set();
  while (out.length < TOTAL) {
    const i = out.length, t = i % 4 === 3 ? v() : i < 5 ? f() : i < 13 || i % 2 ? m() : d();
    if (ya.has(t.q)) continue;
    ya.add(t.q);
    out.push(t);
  }
  return out;
}

export class MatesCore {
  constructor({ ids, bots = [], seed, startAt, now, keep, save }) {
    Object.assign(this, { startAt, now, save, traps: new Map(), bots: new Set(bots), T: cuentas(seed), ev: [], ph: 'look', until: startAt + PLAY_T });
    // scores: lo que ha contestado cada uno, en orden (null si ha pasado). Sirve también para seguir donde ibas si recargas
    this.k = new Map(ids.map((id, i) => [id, { id, scores: [], ok: 0, mal: 0, at: 0, rac: 0, max: 0, vida: 0, fin: 0, skill: (i * 0.618 + 0.3) % 1 }]));
    if (keep) { this.ph = keep.ph; this.until = keep.until; for (const [id, o] of keep.k) if (this.k.has(id)) Object.assign(this.k.get(id), o); }
    for (const id of this.bots) if (this.k.has(id)) this.k.get(id).next = Math.max(now(), startAt) + 1500 + Math.random() * 3000;
    this.sv = 0;
  }
  dump() { return { ph: this.ph, until: this.until, k: [...this.k.values()].map(({ id, next, ...o }) => [id, o]) }; }
  pos() {}
  // El móvil manda siempre su lista entera: si se pierde un mensaje, el siguiente lo arregla
  handle(id, m) {
    const e = this.k.get(id), t = this.now() - this.startAt;
    if (!e || m.t !== 'r' || !Array.isArray(m.a) || this.ph !== 'look' || t < 0) return;
    const top = Math.min(TOTAL, m.a.length, Math.floor(t / 400) + 1);
    if (Number.isInteger(m.m) && m.m > e.mal && m.m < 999) { e.mal = m.m; e.rac = 0; this.ev.push([id, 0]); }
    for (let i = e.scores.length; i < top; i++) {
      const v = Number.isInteger(m.a[i]) ? m.a[i] : null, ok = v === this.T[i].a;
      e.scores.push(ok ? v : null);
      if (ok) { e.ok++; e.at = t; e.rac++; e.max = Math.max(e.max, e.rac); if (this.T[i].v) e.vida++; } else e.rac = 0;
      this.ev.push([id, ok ? (e.rac && e.rac % 5 === 0 ? e.rac : 1) : 0]);
    }
  }
  order() { return [...this.k.values()].sort((a, b) => b.ok - a.ok || a.at - b.at || a.mal - b.mal); }
  // Durante la prueba solo se dice quién acaba de acertar o fallar; los totales salen al cerrar
  snap(all) {
    const n = this.now();
    if (!all && !this.ev.length && n - (this.ls || 0) < 1000) return null;
    this.ls = n;
    const s = { t: 's', T: n, ph: this.ph, until: this.until };
    if (this.ph === 'show') s.g = [...this.k.values()].map(e => [e.id, e.ok]);
    else if (!all) { s.ev = this.ev; this.ev = []; }
    return s;
  }
  over(now) {
    if (this.ph === 'show') return now >= this.until;
    for (const id of this.bots) {
      const e = this.k.get(id);
      if (!e || !e.next || now < e.next || e.scores.length >= TOTAL) continue;
      const i = e.scores.length, dif = 1 + i / 22 + (this.T[i].v ? 0.5 : 0);
      if (Math.random() < 0.12) this.handle(id, { t: 'r', a: e.scores, m: e.mal + 1 });
      else this.handle(id, { t: 'r', a: [...e.scores, Math.random() < 0.93 ? this.T[i].a : null], m: e.mal });
      e.next = now + (2300 + (1 - e.skill) * 3600) * dif * (0.6 + Math.random() * 0.8);
    }
    if (now - this.sv > 5000 && now > this.startAt) { this.sv = now; this.save?.(); }
    if (now < this.until + 500) return false;
    this.ph = 'show';
    // La tele cuenta de una en una: cuanto más alto el mejor resultado, más dura
    this.until = now + 3500 + Math.min(SHOW_M, 2500 + 330 * Math.max(0, ...[...this.k.values()].map(e => e.ok)));
    this.save?.();
    return false;
  }
  result() {
    return {
      rows: this.order().map(e => ({ id: e.id, ok: e.scores.length > 0 || e.mal > 0, n: `${e.ok}`, txt: `${e.ok} ${e.ok === 1 ? 'cuenta bien' : 'cuentas bien'}` })),
      last: 'Paga con tarjeta y no mira el recibo',
      pool: [
        ['Calculadora humana', 'Hizo # cuentas seguidas sin pasar ni fallar', e => e.max, 7],
        ['El que divide la cuenta', 'Acertó # problemas de la vida real', e => e.vida, 3],
        ['A ojo de buen cubero', 'Probó # resultados que no eran', e => e.mal, 4],
        ['Paso palabra', 'Se saltó # cuentas', e => e.scores.filter(v => v == null).length, 3],
        ['Sin prisa pero sin pausa', 'Acertó # y no falló ninguna', e => (e.mal || e.scores.includes(null) ? 0 : e.ok), 5],
      ],
    };
  }
}
