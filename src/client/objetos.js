// Muebles y personajes con modelo (public/escuela/*.glb): se cargan aparte y sustituyen a los provisionales
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { MODELOS } from '../shared/modelos.js';
import { PISO } from './mundo.js';
const TINTE = {
    verdeMesa: '#d3eb9c',
    madera: '#e9bd7c',
    crema: '#f3e9c6',
    amarilloMesa: '#f3dc52',
    azulMesa: '#b9cbe8',
    azul: '#4f86cf',
    rojo: '#e04a3c',
    n0: '#4a69b8',
    n1: '#c9473f',
    n2: '#3f9a86',
    n3: '#6b6f78',
    n4: '#c99a3c',
    n5: '#8557a8',
  },
  LEJOS = { arbol: 200, planta: 60, figura: 60 };
let cache;
const load = () =>
  (cache ||= (() => {
    const L = new GLTFLoader(),
      o = {};
    for (const [k, v] of Object.entries(MODELOS))
      o[k] = L.loadAsync(`/escuela/${k}.glb?${v.v}`).catch((e) => {
        console.error(k, e);
        return null;
      });
    return o;
  })());
export const modelo = (k) => load()[k] || Promise.resolve(null);
// uv.x marca qué partes toman el color de cada uno; el resto conserva el suyo
export const tinte = (m, inst, col) => {
  m.onBeforeCompile = (s) => {
    if (!inst) s.uniforms.uT = { value: col };
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\n' + (inst ? 'attribute vec3 aT;' : 'uniform vec3 uT;'))
      .replace('#include <color_vertex>', `#include <color_vertex>\nvColor.rgb *= mix(vec3(1.), ${inst ? 'aT' : 'uT'}, uv.x);`);
  };
  m.customProgramCacheKey = () => (inst ? 'tinteI' : 'tinte');
  return m;
};
// Modelos con textura: el color de cada uno tiñe solo las partes blancas
export const tinteTex = (m, inst, col, alto) => {
  m.onBeforeCompile = (s) => {
    if (!inst) s.uniforms.uT = { value: col };
    if (inst)
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec3 aT; varying vec3 vT;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvT = aT;');
    if (alto)
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nvarying float vA;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>\nvA = step(${alto.toFixed(3)}, position.y);`);
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\n' + (inst ? 'varying vec3 vT;' : 'uniform vec3 uT;') + (alto ? ' varying float vA;' : ''),
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>\n{ float hi = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), lo = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b)); diffuseColor.rgb *= mix(vec3(1.), ${inst ? 'vT' : 'uT'} * 1.25, smoothstep(.2, .42, hi) * (1. - smoothstep(.18, .38, (hi - lo) / max(hi, .001)))${alto ? ' * vA' : ''}); }`,
      );
  };
  m.customProgramCacheKey = () => (inst ? 'texI' : 'tex') + (alto || '');
  return m;
};
// Personaje con esqueleto: una copia por jugador, con sus animaciones
export const persona = async (c) => {
  const m = await modelo('persona');
  if (!m) return null;
  const g = clone(m.scene),
    ms = [];
  g.traverse((x) => {
    if (x.isMesh) {
      x.material = tinteTex(new T.MeshLambertMaterial({ map: x.material.map }), false, c, x.name === 'arma' ? 1.322 : 0);
      x.frustumCulled = false;
      ms.push(x.material);
    }
  });
  const mx = new T.AnimationMixer(g),
    a = {};
  for (const k of m.animations) {
    a[k.name] = mx.clipAction(k);
    a[k.name].play().setEffectiveWeight(k.name === 'quieto' ? 1 : 0);
  }
  return { g, ms, mx, a };
};
export const piezas = async (k) => {
  const m = await modelo(k),
    o = {};
  m?.scene.traverse((x) => {
    if (x.isMesh) o[x.name || x.parent.name] = x.geometry;
  });
  return m ? o : null;
};
export class Objetos {
  constructor(B) {
    this.B = B;
    this.g = new T.Group();
    this.L = [];
    // Se tiñen solo las partes claras de los pupitres y las sillas.
    const paleta = (o) => {
      if (o.tipo !== 'pupitre' && o.tipo !== 'silla') return TINTE[o.c] || '#fff';
      const f = Math.round(o.y / PISO),
        sala = B.W.pisos[f]?.en(o.x, -o.z);
      if (sala?.t !== 'aula') return TINTE[o.c] || '#fff';
      const mesa = o.tipo === 'pupitre';
      if (!f) return mesa ? '#fadd49' : '#f1ce32';
      if (f === 1) return mesa ? (sala.x < 25 ? '#eff4eb' : '#d6ecac') : '#357998';
      return mesa ? '#e4bf87' : '#c9995d';
    };
    const G = {};
    for (const o of B.W.objetos) (G[o.tipo] ||= []).push(o);
    const c = new T.Color(),
      M = new T.Matrix4(),
      q = new T.Quaternion(),
      U = new T.Vector3(0, 1, 0);
    this.p = Promise.all(
      Object.keys(G)
        .filter((k) => MODELOS[k])
        .map(async (k) => {
          const m = await modelo(k);
          if (!m) return;
          let src;
          m.scene.updateMatrixWorld(true);
          m.scene.traverse((x) => {
            if (x.isMesh && !src) src = x;
          });
          const geo = src.geometry,
            tx = src.material.map,
            mat = tx ? new T.MeshLambertMaterial({ map: tx }) : tinte(new T.MeshLambertMaterial({ vertexColors: true }), true),
            L = G[k],
            im = new T.InstancedMesh(geo, mat, L.length),
            d = MODELOS[k];
          if (k === 'mochila') tinteTex(mat, true);
          im.frustumCulled = false;
          const base = L.map((o) => {
            const e = o.e || 1,
              s = [e * (o.w && d.w ? o.w / d.w : 1), e * (o.h && d.h ? o.h / d.h : 1), e * (o.d && d.d ? o.d / d.d : 1)];
            M.compose(new T.Vector3(o.x, o.y, o.z), q.setFromAxisAngle(U, o.ry + (d.ry || 0)), new T.Vector3(...s));
            const f = Math.floor((o.y + 0.3) / PISO);
            return { o, m: M.toArray(), f, s: B.W.pisos[f]?.en(o.x, -o.z) };
          });
          im.setColorAt(0, c.set('#fff'));
          const aT = new T.InstancedBufferAttribute(new Float32Array(L.length * 3), 3);
          geo.setAttribute('aT', aT);
          im.count = 0;
          this.g.add(im);
          this.L.push({ im, base, k, aT, t: base.map((b) => new T.Color(paleta(b.o))), far: LEJOS[k] || 30 });
          B.W.raiz.children.forEach((x) => {
            if (x.userData.tipo === k) x.visible = false;
          });
          this.v = -1;
        }),
    );
  }
  // Solo se dibuja lo que está cerca y delante de la cámara
  ver(cam, en, v) {
    const p = cam.position,
      e = cam.matrixWorld.elements,
      dx = -e[8],
      dz = -e[10],
      l = Math.hypot(dx, dz) || 1,
      X = dx / l,
      Z = dz / l,
      f = Math.floor((p.y - 0.6) / PISO),
      out = f > 2,
      c = new T.Color(),
      cos = Math.cos(Math.min(1.5, Math.atan(Math.tan(cam.fov * 0.00873) * Math.max(1, cam.aspect)) + 0.3)),
      flat = Math.abs(e[9]) < 0.75,
      sala = out ? null : this.B.W.pisos[Math.max(0, f)]?.en(p.x, -p.z),
      abierta = !sala || sala.fuera || sala.t === 'paso' || sala.esc;
    if (this.v !== v) {
      this.v = v;
      for (const g of this.L) g.c = g.base.map((b, i) => en(b.o.x, b.o.y + 0.5, b.o.z, c).toArray());
    }
    for (const g of this.L) {
      if (out && g.k !== 'arbol') {
        g.im.visible = false;
        continue;
      }
      let n = 0;
      const A = g.im.instanceMatrix.array,
        C = g.im.instanceColor.array,
        far = out ? 200 : g.far;
      for (let i = 0; i < g.base.length; i++) {
        const b = g.base[i],
          ax = b.o.x - p.x,
          az = b.o.z - p.z,
          d = Math.hypot(ax, az);
        if (
          d > far ||
          (g.k !== 'arbol' && !out && b.f !== f && d > 14) ||
          (!out && b.s && b.s !== sala && !b.s.fuera && b.s.t !== 'paso' && d > (abierta ? 17 : 9)) ||
          (flat && d > 3 && (ax * X + az * Z) / d < cos)
        )
          continue;
        A.set(b.m, n * 16);
        C.set(g.c[i], n * 3);
        const t = g.t[i];
        g.aT.array[n * 3] = t.r;
        g.aT.array[n * 3 + 1] = t.g;
        g.aT.array[n * 3 + 2] = t.b;
        n++;
      }
      g.im.count = n;
      g.im.visible = n > 0;
      if (n) {
        g.im.instanceMatrix.clearUpdateRanges();
        g.im.instanceMatrix.addUpdateRange(0, n * 16);
        g.im.instanceMatrix.needsUpdate = true;
        g.im.instanceColor.clearUpdateRanges();
        g.im.instanceColor.addUpdateRange(0, n * 3);
        g.im.instanceColor.needsUpdate = true;
        g.aT.clearUpdateRanges();
        g.aT.addUpdateRange(0, n * 3);
        g.aT.needsUpdate = true;
      }
    }
  }
}
