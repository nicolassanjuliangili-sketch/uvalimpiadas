// Aspecto de la escuela: luz ya calculada (tools/luz.mjs), azulejo y terrazo que brillan, cielo y calle
import { RAIZ } from './base.js';
import * as T from 'three';
import { LUZ } from '../shared/luz.js';
import { PISO } from './mundo.js';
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
  t.anisotropy = 8;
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
const tiles = (b) =>
  cv(512, 512, (g) => {
    g.fillStyle = mix(b, 0.17);
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 16; i++)
      for (let j = 0; j < 16; j++) {
        const x = i * 32 + 2,
          y = j * 32 + 2,
          k = (rnd() - 0.5) * 0.1,
          q = g.createLinearGradient(x, y, x + 28, y + 28);
        q.addColorStop(0, mix(b, k + 0.07));
        q.addColorStop(0.5, mix(b, k));
        q.addColorStop(1, mix(b, k - 0.05));
        g.fillStyle = q;
        g.beginPath();
        g.roundRect(x, y, 28, 28, 4);
        g.fill();
        g.fillStyle = 'rgba(255,255,255,.2)';
        g.fillRect(x + 3, y + 1.5, 22, 1.5);
        g.fillStyle = 'rgba(0,0,0,.16)';
        g.fillRect(x + 3, y + 26, 23, 1.5);
      }
  });
const terrazo = () =>
  cv(1024, 1024, (g) => {
    g.fillStyle = '#7d4a41';
    g.fillRect(0, 0, 1024, 1024);
    const L = ['#99655a', '#633831', '#b08a7b', '#6f4239', '#8d5a4e', '#cdb09f', '#54302a'];
    for (let i = 0; i < 9000; i++) {
      const x = rnd() * 1024,
        y = rnd() * 1024,
        r = 1.2 + rnd() ** 3 * 9;
      g.fillStyle = L[(rnd() * (r > 6 ? 5 : 7)) | 0];
      g.beginPath();
      for (let k = 0; k < 5; k++) {
        const a = k * 1.256 + rnd() * 0.8,
          q = r * (0.6 + rnd() * 0.5);
        g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
      }
      g.fill();
    }
    g.strokeStyle = 'rgba(38,16,14,.55)';
    g.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      g.beginPath();
      g.moveTo(i * 205, 0);
      g.lineTo(i * 205, 1024);
      g.moveTo(0, i * 205);
      g.lineTo(1024, i * 205);
      g.stroke();
    }
  });
const madera = (b) =>
  cv(256, 256, (g) => {
    g.fillStyle = b;
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 90; i++) {
      const y = rnd() * 256,
        a = rnd() * 5;
      g.strokeStyle = rnd() > 0.4 ? 'rgba(70,35,8,.13)' : 'rgba(255,235,190,.12)';
      g.lineWidth = 0.6 + rnd() * 2;
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(85, y + a, 170, y - a, 256, y);
      g.stroke();
    }
  });
const liso = () =>
  cv(256, 256, (g) => {
    g.fillStyle = '#f4f4f4';
    g.fillRect(0, 0, 256, 256);
    grain(g, 256, 256, 2600, 0.028);
    for (let i = 0; i < 14; i++) {
      const x = rnd() * 256,
        y = rnd() * 256,
        r = 30 + rnd() * 60,
        q = g.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, `rgba(0,0,0,${rnd() * 0.03})`);
      q.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = q;
      g.fillRect(0, 0, 256, 256);
    }
  });
const aula = () =>
  cv(256, 1024, (g) => {
    g.fillStyle = '#f1eee6';
    g.fillRect(0, 0, 256, 1024);
    grain(g, 256, 1024, 4500, 0.02);
    const y = 1024 - 352;
    g.save();
    g.beginPath();
    g.rect(0, y, 256, 352);
    g.clip();
    g.fillStyle = '#e0c89c';
    g.fillRect(0, y, 256, 352);
    for (let i = 0; i < 130; i++) {
      const x = rnd() * 256;
      g.strokeStyle = rnd() > 0.4 ? 'rgba(120,72,20,.09)' : 'rgba(255,240,205,.13)';
      g.lineWidth = 0.6 + rnd() * 2;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + (rnd() - 0.5) * 6, 1024);
      g.stroke();
    }
    g.restore();
    g.fillStyle = 'rgba(80,48,14,.4)';
    g.fillRect(0, y + 8, 2, 330);
    g.fillStyle = '#b98f52';
    g.fillRect(0, y - 8, 256, 12);
    g.fillStyle = 'rgba(60,34,8,.35)';
    g.fillRect(0, y + 4, 256, 3);
    g.fillStyle = '#4e2a26';
    g.fillRect(0, 994, 256, 30);
    g.fillStyle = 'rgba(255,255,255,.12)';
    g.fillRect(0, 994, 256, 2);
  });
const paves = () =>
  cv(512, 512, (g) => {
    g.fillStyle = '#e6e9e3';
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        const x = i * 128 + 6,
          y = j * 128 + 6,
          q = g.createRadialGradient(x + 40, y + 34, 6, x + 58, y + 58, 86);
        q.addColorStop(0, '#f3fbf8');
        q.addColorStop(0.45, mix('#bcd3cf', (rnd() - 0.5) * 0.06));
        q.addColorStop(1, '#86a19d');
        g.fillStyle = q;
        g.beginPath();
        g.roundRect(x, y, 116, 116, 10);
        g.fill();
        for (let k = 0; k < 9; k++) {
          g.fillStyle = k & 1 ? 'rgba(255,255,255,.2)' : 'rgba(40,80,76,.09)';
          g.fillRect(x + 8 + k * 11.5, y + 6, 7, 104);
        }
        g.strokeStyle = 'rgba(255,255,255,.5)';
        g.lineWidth = 2;
        g.strokeRect(x + 7, y + 7, 102, 102);
      }
  });
const pista = () =>
  cv(512, 512, (g) => {
    g.fillStyle = '#87443f';
    g.fillRect(0, 0, 512, 512);
    grain(g, 512, 512, 16000, 0.05);
    for (let i = 0; i < 16; i++) {
      const x = rnd() * 512,
        y = rnd() * 512,
        r = 40 + rnd() * 90,
        q = g.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, `rgba(${rnd() > 0.5 ? '255,220,200' : '30,5,5'},.05)`);
      q.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = q;
      g.fillRect(0, 0, 512, 512);
    }
  });
// [color, textura, brillo, relieve del brillo]
const MADERA = { madera: '#c79a5b', maderaOsc: '#5a3422' },
  GLOSS = {
    mosaico: [0.1, 0.028],
    mosaicoAzul: [0.1, 0.028],
    terrazo: [0.1, 0],
    limaSuelo: [0.09, 0.008],
    pizarra: [0.03, 0.02],
    espejo: [0.6, 0],
    verdeOsc: [0.03, 0.02],
    madera: [0.03, 0.02],
    pantalla: [0.05, 0.01],
    negro: [0.06, 0.02],
  };
let shared;
const uni = () => (shared ||= { lamps: { value: null }, box: { value: new T.Vector4(LUZ.x0, LUZ.z0, LUZ.nx, LUZ.nz) } });
const gloss = (m, [f0, bump]) => {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uLamps: uni().lamps, uBox: uni().box, uG: { value: new T.Vector2(f0, bump) } });
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vN;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz; vN=normal;');
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vW; varying vec3 vN; uniform sampler2D uLamps; uniform vec4 uBox; uniform vec2 uG; float h1(vec3 p){p=fract(p*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}',
      )
      .replace(
        'vec3 outgoingLight = reflectedLight.indirectDiffuse;',
        `vec3 outgoingLight = reflectedLight.indirectDiffuse; { vec3 n=normalize(vN), V=normalize(vW-cameraPosition); vec3 c=floor((vW+n*.004)*25.); vec3 j=vec3(h1(c),h1(c+7.),h1(c+13.))-.5; float far=smoothstep(14.,3.,distance(vW,cameraPosition)); vec3 r=reflect(V,normalize(n+j*uG.y*(.35+.65*far))); float fr=uG.x+(1.-uG.x)*pow(1.-clamp(dot(-V,n),0.,1.),5.)*.75; vec3 lm=reflectedLight.indirectDiffuse/max(diffuseColor.rgb,vec3(.04)); float L=dot(lm,vec3(.33)); vec3 sp=lm*.5;
      float f=floor(vW.y/${PISO.toFixed(2)}+.02); if(r.y>.02){ float t=(f*${PISO.toFixed(2)}+3.1-vW.y)/r.y; vec2 p=(vW.xz+r.xz*t-uBox.xy)/uBox.zw; vec3 a=texture2D(uLamps,vec2(p.x,1.-p.y),clamp(1.6+t*.14+uG.y*50.,0.,3.6)).rgb; float q=f<.5?a.r:f<1.5?a.g:a.b; sp+=vec3(1.,.98,.92)*q*(uG.y>0.?1.9:2.4)*smoothstep(20.,5.,t)*smoothstep(.03,.2,L); } outgoingLight+=sp*fr; }`,
      );
  };
  m.customProgramCacheKey = () => 'brillo';
  return m;
};
export const luzReady = { p: null };
export function vestir(W) {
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
  const mats = [],
    K = LUZ.max * Math.PI,
    L0 = liso(),
    base = tex(L0),
    wood = {};
  const maps = {
      mosaico: () => tex(tiles('#93b592')),
      mosaicoAzul: () => tex(tiles('#92b7b1')),
      terrazo: () => tex(terrazo()),
      aula: () => tex(aula()),
      paves: () => tex(paves()),
      pista: () => tex(pista()),
    },
    made = {};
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
    if (k === 'ventana') return new T.MeshBasicMaterial({ color: new T.Color(1.25, 1.4, 1.5) });
    if (k === 'vidrio') {
      m = new T.MeshBasicMaterial({ color: '#cfe8ea', transparent: true, opacity: 0.16, depthWrite: false, side: T.DoubleSide });
      return m;
    }
    const t = k === 'pavesT' ? 'paves' : k;
    if (maps[t]) m = new T.MeshBasicMaterial({ ...p, map: (made[t] ||= maps[t]()) });
    else if (MADERA[k]) m = new T.MeshBasicMaterial({ ...p, map: (wood[k] ||= tex(madera(MADERA[k]))) });
    else m = new T.MeshBasicMaterial({ ...p, map: o.map || base, color: o.map ? '#fff' : o.color });
    if (k === 'pavesT') {
      m.opacity = 0.86;
    }
    if (k.startsWith('paves')) {
      m.color.setScalar(1.15);
    }
    mats.push(m);
    return GLOSS[k] ? gloss(m, GLOSS[k]) : m;
  };
  // el tamaño de las texturas nuevas es el mismo en metros que el de las antiguas
  W.raiz.traverse((m) => {
    if (!m.isMesh) return;
    m.castShadow = m.receiveShadow = false;
    if (m.name) m.material = make(m.name, m.material);
    else if (m.userData.cara !== undefined) m.material = make('extra', m.material);
    else {
      const t = tex(
        cv(256, 256, (g) => {
          g.fillStyle = '#74767a';
          g.fillRect(0, 0, 256, 256);
          grain(g, 256, 256, 7000, 0.05);
        }),
      );
      t.repeat.set(90, 90);
      m.material = new T.MeshBasicMaterial({ map: t });
    }
    if (!m.material.transparent) m.matrixAutoUpdate = false;
    m.updateMatrix();
  });
  // Mapa de fluorescentes por planta (rojo, verde y azul) para los reflejos del suelo
  uni().lamps.value = (() => {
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
      new T.TextureLoader().loadAsync(RAIZ + 'escuela/luz.webp?' + LUZ.v).then((t) => {
        t.colorSpace = T.SRGBColorSpace;
        t.flipY = false;
        t.channel = 1;
        t.generateMipmaps = false;
        t.minFilter = t.magFilter = T.LinearFilter;
        for (const m of mats) m.lightMap = t;
      }),
      fetch(RAIZ + 'escuela/sondas.bin?' + LUZ.v)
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
  return { en, sondas };
}
export function cielo() {
  const g = new T.Group(),
    dome = new T.Mesh(
      new T.SphereGeometry(190, 24, 14),
      new T.MeshBasicMaterial({
        side: T.BackSide,
        depthWrite: false,
        fog: false,
        toneMapped: false,
        map: tex(
          cv(1024, 512, (q, w, h) => {
            const l = q.createLinearGradient(0, 0, 0, h * 0.55);
            l.addColorStop(0, '#2f77c4');
            l.addColorStop(0.6, '#83b8e4');
            l.addColorStop(1, '#e6eef0');
            q.fillStyle = l;
            q.fillRect(0, 0, w, h);
            for (let i = 0; i < 26; i++) {
              const x = rnd() * w,
                y = h * (0.2 + rnd() * 0.24),
                s = 12 + rnd() * 30;
              for (let k = 0; k < 16; k++) {
                const a = x + (rnd() - 0.5) * s * 6,
                  b = y + (rnd() - 0.5) * s * 0.7,
                  r = s * (0.4 + rnd() * 0.7);
                for (const o of [0, w, -w]) {
                  const z = q.createRadialGradient(a + o, b, 0, a + o, b, r);
                  z.addColorStop(0, 'rgba(255,255,255,.17)');
                  z.addColorStop(1, 'rgba(255,255,255,0)');
                  q.fillStyle = z;
                  q.fillRect(a + o - r, b - r, r * 2, r * 2);
                }
              }
            }
          }),
          false,
        ),
      }),
    );
  dome.position.set(20, 0, -38);
  dome.renderOrder = -10;
  g.add(dome);
  // Bloques del Eixample alrededor
  const fac = [
      ['#d8c3a0', '#b98d6a'],
      ['#c9b79c', '#8f7a66'],
      ['#c48b67', '#a4644a'],
      ['#ded6c6', '#a7a196'],
    ].map(
      ([a, b]) =>
        new T.MeshBasicMaterial({
          map: tex(
            cv(256, 256, (q) => {
              q.fillStyle = a;
              q.fillRect(0, 0, 256, 256);
              for (let i = 0; i < 2; i++)
                for (let j = 0; j < 2; j++) {
                  const x = i * 128,
                    y = j * 128;
                  q.fillStyle = b;
                  q.fillRect(x, y + 118, 128, 10);
                  q.fillStyle = '#3d4a52';
                  q.fillRect(x + 34, y + 24, 56, 88);
                  q.fillStyle = i ^ j ? '#7f9b86' : '#93a9b4';
                  q.fillRect(x + 37, y + 27, 50, 38 + i * 20);
                  q.fillStyle = 'rgba(30,30,30,.55)';
                  for (let k = 0; k < 14; k++) q.fillRect(x + 20 + k * 6.6, y + 84, 1.6, 34);
                  q.fillRect(x + 18, y + 82, 92, 3);
                }
            }),
          ),
        }),
    ),
    top = new T.MeshBasicMaterial({ color: '#a08f80' });
  for (const [x, z, w, d, h, k] of [
    [-34, -20, 24, 40, 22, 0],
    [-34, -64, 24, 40, 25, 2],
    [78, -18, 24, 34, 24, 1],
    [78, -58, 24, 40, 21, 3],
    [-6, 34, 30, 20, 23, 3],
    [26, 35, 32, 20, 26, 2],
    [60, 34, 30, 20, 21, 0],
    [0, -108, 40, 24, 24, 1],
    [44, -108, 40, 24, 27, 0],
  ]) {
    const G = new T.BoxGeometry(w, h, d),
      u = G.attributes.uv;
    for (let i = 0; i < 24; i++) {
      const s = i < 8 ? d : w;
      u.setXY(i, u.getX(i) * Math.round(s / 6), u.getY(i) * Math.round(h / 6.4));
    }
    const m = new T.Mesh(
      G,
      [0, 1, 2, 3, 4, 5].map((i) => (i === 2 || i === 3 ? top : fac[k])),
    );
    m.position.set(x, h / 2 - 2, z);
    g.add(m);
  }
  return g;
}
