// Aspecto de la escuela: luz ya calculada (tools/luz.mjs), azulejo y terrazo que brillan, cielo y calle
import * as T from 'three';
import { LUZ } from '../shared/luz.js';
import { contactos, superficie, cristal } from './ambiente.js';
import { PISO } from './mundo.js';
import { foto, copia } from './fotos.js';
const cv = (w, h, f) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  f(c.getContext('2d'), w, h);
  return c;
};
const tex = (c, rep = true) => {
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  if (rep) t.wrapS = t.wrapT = T.RepeatWrapping;
  return t;
};
let sd = 11;
const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647,
  mix = (hex, k, s = 0) => {
    const c = new T.Color(hex);
    c.offsetHSL((rnd() - 0.5) * s * 0.4, (rnd() - 0.5) * s, k);
    return '#' + c.getHexString();
  };
const grain = (g, w, h, n, a) => {
  for (let i = 0; i < n; i++) {
    g.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`;
    const r = 1 + rnd() * 2;
    g.fillRect(rnd() * w, rnd() * h, r, r);
  }
};
// Foto de cada material: [nombre, repeticiones, fuerza del relieve]. Las que no están usan el enlucido liso con su color
const FOTO = {
    mosaico: ['mosaico', 1, 0.9], mosaicoAzul: ['mosaicoAzul', 1, 0.9], terrazo: ['terrazo', 1, 0.5], aula: ['aula', 1, 0.9], paves: ['paves', 1, 0.8],
    pista: ['pista', 1.4, 0.9], piedra: ['piedra', 1.5, 0.8], acera: ['acera', 0.8, 1], hormigon: ['hormigon', 0.42, 1], barro: ['ladrillo', 0.5, 1.1], techo: ['techo', 0.83, 0.8],
    madera: ['madera', 0.9, 0.7], maderaOsc: ['maderaOsc', 0.9, 0.7], verdeOsc: ['puerta', 0.7, 0.9], turquesa: ['puerta', 0.7, 0.9], metal: ['puerta', 1, 0.5], granate: ['puerta', 0.7, 0.8], panel: ['panel', 0.5, 1.2], blancoMet: ['puerta', 0.5, 0.3],
    espejo: ['liso', 0.3, 0], tablero: ['liso', 0.6, 0.1], tableroT: ['liso', 0.6, 0.1], tableroN: ['liso', 0.6, 0.1], tableroA: ['liso', 0.6, 0.1], tableroM: ['liso', 0.6, 0.1], blanco: ['liso', 0.8, 0.45], crema: ['liso', 0.8, 0.2],
  },
  PROPIO = ['mosaico', 'mosaicoAzul', 'terrazo', 'aula', 'paves', 'pista', 'piedra', 'acera', 'madera', 'barro', 'hormigon'],
  // Reflejo mirando de frente y fuerza
  BRILLO = { mosaico: [0.055, 1.25], mosaicoAzul: [0.055, 1.25], terrazo: [0.05, 1.15], paves: [0.09, 1.2], pavesT: [0.09, 1.2], metal: [0.5, 1], blancoMet: [0.28, 1], espejo: [0.85, 1], pantalla: [0.06, 1], tablero: [0.05, 1], tableroT: [0.05, 1], tableroN: [0.05, 1], tableroA: [0.05, 1], tableroM: [0.05, 1], pista: [0.03, 1], extra: [0.03, 1] };
export const luzReady = { p: null };
export function vestir(W) {
  const mapas = { lamps: { value: null }, box: { value: new T.Vector4(LUZ.x0, LUZ.z0, LUZ.nx, LUZ.nz) }, contactos: { value: contactos(W) }, cielo: foto('cielo', { rep: false }) };
  mapas.cielo.wrapS = T.RepeatWrapping;
  const ok = LUZ.caras === W.caras.length && LUZ.w === W.LW && LUZ.h === W.LH;
  if (!ok) console.warn('La luz no es de este plano: ejecuta node tools/luz.mjs');
  const flat = tex(
    cv(2, 2, (g) => {
      g.fillStyle = '#7d7d7d';
      g.fillRect(0, 0, 2, 2);
    }),
    false,
  );
  flat.channel = 1;
  const plano = new T.DataTexture(new Uint8Array([128, 128, 165, 255]), 1, 1);
  plano.needsUpdate = true;
  const mats = [],
    K = LUZ.max * Math.PI,
    veces = {};
  const make = (k, o) => {
    const p = {
      lightMap: flat,
      lightMapIntensity: K,
      transparent: o.transparent,
      opacity: o.opacity,
      side: o.side,
      depthWrite: o.depthWrite,
      polygonOffset: o.polygonOffset,
      polygonOffsetFactor: o.polygonOffsetFactor,
    };
    let m;
    if (k === 'luz') return new T.MeshBasicMaterial({ color: new T.Color(3.4, 3.3, 3.1) });
    if (k === 'ventana' || k === 'vidrio') return cristal(k === 'ventana', mapas);
    const t = k === 'pavesT' ? 'paves' : k,
      [f, rep, fuerza] = FOTO[t] || ['liso', 0.5, 0.8],
      // Cada escala necesita su copia de la textura, pero la imagen es la misma
      saca = (q) => (rep === 1 ? foto(q) : (veces[q + rep] ||= copia(q, rep)));
    const cartel = !!o.map && !FOTO[t];
    m = new T.MeshBasicMaterial({ ...p, map: cartel ? o.map : saca(f + '_d'), color: cartel || PROPIO.includes(t) ? '#fff' : o.color });
    if (k === 'espejo') m.color.set('#4a5a60');
    if (k === 'verdeOsc') m.color.set('#2f6b4f');
    if (k === 'pavesT') m.opacity = 0.8;
    mats.push(m);
    return superficie(m, k, new T.Vector2(...(BRILLO[k] || [0.04, 1])), mapas, { t: cartel ? plano : saca(f + '_n'), k: fuerza });
  };
  // el tamaño de las texturas nuevas es el mismo en metros que el de las antiguas
  W.raiz.traverse((m) => {
    if (!m.isMesh) return;
    m.castShadow = m.receiveShadow = false;
    if (m.name) m.material = make(m.name, m.material);
    else if (m.userData.cara !== undefined) m.material = make(W.caras[m.userData.cara].n[1] === 1 ? 'extra' : 'cartel', m.material);
    else {
      m.material = new T.MeshBasicMaterial({ map: copia('asfalto_d', 60), color: '#b9b4aa' });
    }
    // La pintura verde va debajo de las líneas originales, sobre su misma luz.
    if (m.userData.cara !== undefined && W.caras[m.userData.cara].n[1] === 1) {
      const c = m.material.map.image,
        q = c.getContext('2d');
      q.save();
      q.globalCompositeOperation = 'destination-over';
      q.fillStyle = 'rgba(38,92,70,.55)';
      q.fillRect(50, 85, c.width - 100, c.height * 0.34);
      q.fillRect(50, c.height * 0.58, c.width - 100, c.height * 0.34);
      q.restore();
      q.save();
      q.globalCompositeOperation = 'source-atop';
      grain(q, c.width, c.height, 22000, 0.065);
      q.restore();
      m.material.map.needsUpdate = true;
    }
    if (!m.material.transparent) m.matrixAutoUpdate = false;
    m.updateMatrix();
  });
  // Mapa de fluorescentes por planta (rojo, verde y azul) para los reflejos del suelo
  mapas.lamps.value = (() => {
    const k = 1024 / LUZ.nz,
      c = cv(Math.round((LUZ.nx * k) / 2) * 2, 1024, (g, w, h) => {
        g.fillStyle = '#000';
        g.fillRect(0, 0, w, h);
        g.globalCompositeOperation = 'lighter';
        for (const c of W.caras)
          if (c.m === 'luz' && c.n[1] < 0) {
            const x = c.p.map((p) => p[0]),
              z = c.p.map((p) => p[2]),
              f = Math.floor(c.p[0][1] / PISO);
            g.fillStyle = ['#f00', '#0f0', '#00f'][f];
            g.fillRect(
              (Math.min(...x) - LUZ.x0) * k,
              (Math.min(...z) - LUZ.z0) * k,
              (Math.max(...x) - Math.min(...x)) * k,
              (Math.max(...z) - Math.min(...z)) * k,
            );
          }
      }),
      t = new T.CanvasTexture(c);
    t.anisotropy = 4;
    return t;
  })();
  const sondas = { d: null };
  if (ok)
    luzReady.p = Promise.all([
      new T.TextureLoader().loadAsync('/escuela/luz.webp?' + LUZ.v).then((t) => {
        t.colorSpace = T.SRGBColorSpace;
        t.flipY = false;
        t.channel = 1;
        t.generateMipmaps = false;
        t.minFilter = t.magFilter = T.LinearFilter;
        for (const m of mats) m.lightMap = t;
      }),
      fetch('/escuela/sondas.bin?' + LUZ.v)
        .then((r) => r.arrayBuffer())
        .then((b) => {
          sondas.d = new Uint8Array(b);
          sondas.v = (sondas.v || 0) + 1;
        }),
    ]).catch((e) => console.error('luz', e));
  const DEC = Float32Array.from({ length: 256 }, (_, i) => Math.pow(i / 255, 2.2) * LUZ.max);
  // Luz en un punto, para personajes y muebles
  const en = (x, y, z, o) => {
    const d = sondas.d;
    if (!d) return o.setRGB(0.6, 0.6, 0.58);
    const f = Math.max(0, Math.min(LUZ.ny / 2 - 1, Math.floor((y + 0.3) / PISO))),
      hi = y - f * PISO > 1 ? 1 : 0,
      u = Math.max(0, Math.min(LUZ.nx - 1.001, x - LUZ.x0 - 0.5)),
      v = Math.max(0, Math.min(LUZ.nz - 1.001, z - LUZ.z0 - 0.5)),
      i = u | 0,
      j = v | 0,
      a = u - i,
      b = v - j,
      B = (f * 2 + hi) * LUZ.nx * LUZ.nz,
      q = [0, 0, 0];
    for (const [p, r, w] of [
      [i, j, (1 - a) * (1 - b)],
      [i + 1, j, a * (1 - b)],
      [i, j + 1, (1 - a) * b],
      [i + 1, j + 1, a * b],
    ])
      for (let k = 0; k < 3; k++) q[k] += DEC[d[(B + p + r * LUZ.nx) * 3 + k]] * w;
    return o.setRGB(q[0], q[1], q[2]);
  };
  return { en, sondas, lista: luzReady.p };
}
