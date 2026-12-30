// Dibujo de la guerra de pintura: edificio, personajes, bolas y manchas
import { EN } from '../shared/idioma.js';
import SALAS from '../i18n/en.salas.js';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { construir, PISO } from './mundo.js';
import { PLANTAS } from '../shared/plano.js';
import { Phys, NORM } from './paintphys.js';
import { colorOf, faceURL, loadImg } from './art.js';
import { EYE } from '../shared/paint.js';
import { decorar } from './lisieux.js';
import { vestir } from './luz.js';
import { cielo } from './ambiente.js';
import { barrio } from './barrio.js';
import { foto } from './fotos.js';
import { Cine } from './cine.js';
import { cubrir } from '../shared/cobertura.js';
import { Niebla, Polvo, matMancha } from './efectos.js';
import { Atrezo } from './atrezo.js';
import { Objetos } from './objetos.js';
import { Brazos, entornos, soldado } from './tropa.js';
export { PISO };
let B = null; // el edificio se monta una vez y sirve para todas las partidas
export const building = () =>
  (B ||= (() => {
    const W = construir(PLANTAS);
    // La decoración va primero porque los objetos de los pasillos esquivan los murales
    const dec = new T.Group();
    decorar({ ...W, raiz: dec });
    W.carteles = dec.userData.carteles;
    const O = cubrir(W),
      ph = new Phys(W),
      L = vestir(W);
    W.raiz.add(dec);
    W.raiz.add(cielo(foto('cielo', { rep: false })), barrio());
    const b = { W, ph, L };
    b.A = new Atrezo(b, O);
    W.raiz.add(b.A.g);
    b.O = new Objetos(b);
    W.raiz.add(b.O.g);
    return b;
  })());
export const roomName = (s) =>
  !s
    ? ''
    : ((EN && SALAS[s.n]) || s.n)
        .replace(/ con fotos nuevas/i, ' grande')
        .replace(/ -? ?exteriores| \+ salida 1/i, '')
        .replace(' / profes', '');
export const FLOORS = ['1ª planta', '2ª planta (ESO)', '3ª planta (Bach.)'];
const paint = (g, c) => {
  const k = new T.Color(c),
    n = g.attributes.position.count,
    a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) k.toArray(a, i * 3);
  g.setAttribute('color', new T.BufferAttribute(a, 3));
  return g;
};
const bx = (w, h, d, x, y, z, c, ry = 0) => paint(new T.BoxGeometry(w, h, d).rotateY(ry).translate(x, y, z), c);
const gun = (c, x, y, z) => [
  bx(0.07, 0.1, 0.42, x, y, z, '#3a4046'),
  bx(0.05, 0.14, 0.07, x, y - 0.1, z + 0.12, '#3a4046'),
  bx(0.1, 0.12, 0.14, x, y + 0.11, z + 0.04, c),
  bx(0.045, 0.045, 0.16, x, y + 0.01, z - 0.28, '#e9e9e6'),
];
const LEG = mergeGeometries([bx(0.18, 0.8, 0.2, 0, -0.4, 0, '#2b3440')]),
  UP = new T.Vector3(0, 0, 1);

const dibujo = (f) => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  f(c.getContext('2d'));
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
};
const sombra = () =>
  dibujo((g) => {
    const q = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    q.addColorStop(0, 'rgba(0,0,0,.62)');
    q.addColorStop(0.5, 'rgba(0,0,0,.32)');
    q.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = q;
    g.fillRect(0, 0, 128, 128);
  });
const silueta = () =>
  dibujo((g) => {
    g.filter = 'blur(2px)';
    g.fillStyle = '#04100c';
    const o = (x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); };
    o(64, 14, 12, 12); o(64, 46, 21, 26); o(40, 44, 9, 22, 0.5); o(88, 40, 9, 22, -0.7); o(54, 92, 10, 36, 0.08); o(76, 92, 10, 36, -0.12);
  });
export class PaintWorld {
  constructor(cv, { code, tv } = {}) {
    this.code = code;
    this.b = building();
    this.ph = this.b.ph;
    const r = (this.r = new T.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }));
    this.tv = tv;
    this.pr = 1;
    r.setPixelRatio(this.pr);
    this.fc = 0;
    this.cv = cv;
    r.toneMapping = T.NoToneMapping;
    this.cine = new Cine(r, tv);
    this.envs = entornos(r);
    const S = (this.scene = new T.Scene());
    S.background = new T.Color('#b9d2df');
    S.fog = new T.FogExp2('#c3cdd3', 0.0032);
    const hemi = new T.HemisphereLight(0xd3e7ff, 0xba947b, 2.15),
      key = new T.DirectionalLight(0xffe6bf, 2.55);
    key.position.set(-0.52, 0.74, 0.43);
    S.add(this.b.W.raiz, hemi, key);
    this.cam = new T.PerspectiveCamera(75, 1, 0.05, 900);
    this.cam.rotation.order = 'YXZ';
    S.add(this.cam);
    this.k = new Map();
    this.frustum = new T.Frustum();
    this.proyeccion = new T.Matrix4();
    this.volumen = new T.Sphere(new T.Vector3(), 1.55);
    this.mat = new T.MeshLambertMaterial({ vertexColors: true });
    const im = (g, n, o = {}) => {
      const m = new T.InstancedMesh(g, new T.MeshBasicMaterial(o), n);
      m.frustumCulled = false;
      m.count = 0;
      const z = new T.Matrix4().makeScale(0, 0, 0);
      for (let i = 0; i < n; i++) {
        m.setMatrixAt(i, z);
        m.setColorAt(i, new T.Color('#fff'));
      }
      S.add(m);
      return m;
    };
    this.spl = im(new T.PlaneGeometry(1, 1), 420);
    this.spl.material.dispose();
    this.spl.material = matMancha();
    this.spl.geometry.setAttribute('forma', (this.forma = new T.InstancedBufferAttribute(new Float32Array(420), 1)));
    this.spl.renderOrder = 5;
    this.niebla = new Niebla();
    this.polvo = new Polvo(tv ? 0 : 190);
    S.add(this.niebla.o, this.polvo.o);
    this.si = 0;
    this.balls = im(new T.SphereGeometry(0.055, 7, 5), 70);
    for (const m of [this.balls]) {
      const previo = m.material.onBeforeCompile;
      m.material.onBeforeCompile = (s) => {
        previo.call(m.material, s);
        s.vertexShader = s.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vBrillo;')
          .replace('#include <project_vertex>', `#include <project_vertex>
            vec3 N = normalize(mat3(modelViewMatrix)*mat3(instanceMatrix)*normal);
            vec3 R = reflect(normalize(mvPosition.xyz),N);
            vec3 L = mat3(viewMatrix)*vec3(-.52,.74,.43);
            vBrillo = vec3(.84,.91,1.) * (.085 * max(0.,R.y) + .75 * pow(max(0.,dot(R,L)),12.));`);
        s.fragmentShader = s.fragmentShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vBrillo;')
          .replace('#include <opaque_fragment>', 'outgoingLight += vBrillo;\n#include <opaque_fragment>');
      };
      m.material.customProgramCacheKey = () => 'bola';
    }
    this.bl = Array(70).fill(null);
    this.bi = 0;
    this.M = new T.Matrix4();
    this.centro = new T.Vector3();
    this.escala = new T.Vector3();
    this.rotacion = new T.Quaternion();
    this.C = new T.Color();
    this.dots = im(new T.SphereGeometry(0.026, 8, 6), 160);
    this.dl = Array(160).fill(null);
    this.di = 0;
    this.bajo = new T.MeshBasicMaterial({
      map: sombra(),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    this.size();
  }
  size() {
    const w = this.cv.clientWidth || innerWidth,
      h = this.cv.clientHeight || innerHeight;
    if (w === this.w && h === this.h) return;
    this.w = w;
    this.h = h;
    // Presupuesto en píxeles físicos. Los menús y el visor mantienen resolución nativa.
    const limite = this.tv ? 2400000 : matchMedia('(pointer:coarse)').matches ? 1350000 : 1900000;
    this.max = Math.min(devicePixelRatio || 1, this.tv ? 1.5 : 2, Math.sqrt(limite / (w*h)));
    this.min = Math.min(this.max, Math.max(.62, this.max * .58));
    this.pr = this.max;
    this.fc = this.lento = this.rapido = 0;
    this.r.setDrawingBufferSize(w, h, this.pr);
    const a = (this.cam.aspect = w / h);
    this.cam.fov = a < 1 ? Math.min(92, 2 * Math.atan(Math.tan(0.5) / a) * 57.3) : 66;
    this.cam.updateProjectionMatrix();
  }
  pace(dt) {
    if (dt <= 0 || dt > .25) return;
    this.ft = (this.ft || 16.67) * .94 + dt * 60;
    // Evita reaccionar a la compilación inicial, a un fotograma suelto o al cambio de pestaña.
    if (++this.fc < 30) return;
    this.lento = this.ft > 23 ? this.lento + dt : 0;
    this.rapido = this.ft < 18.5 ? this.rapido + dt : 0;
    let pr = this.pr;
    if (this.lento > .68) {
      // Si ni con menos píxeles llega, se quitan el suavizado y parte del resplandor
      if (pr <= this.min * 1.01) { this.lento = 0; this.fc = 0; return this.cine.ligero(); }
      // Cuanto más lejos esté de ir fino, mayor el salto: así se ajusta en un par de segundos
      pr = Math.max(this.min, pr * Math.max(.6, Math.min(.9, Math.sqrt(17 / this.ft))));
    }
    if (this.rapido > 4) pr = Math.min(this.max, pr * 1.085);
    if (pr === this.pr) return;
    this.lento = this.rapido = 0;
    this.fc = 0;
    this.pr = pr;
    this.r.setPixelRatio(pr);
  }
  weapon(c) {
    this.gun = new Brazos(c, this.envs);
    this.cam.add(this.gun.g);
    Object.defineProperty(this.gun, 'visible', { get: () => this.gun.g.visible, set: (v) => (this.gun.g.visible = v) });
  }
  person(p) {
    const mat = this.mat.clone(),
      c = colorOf(p),
      g = new T.Group(),
      body = new T.Group(),
      top = new T.Mesh(
        mergeGeometries([
          bx(0.5, 0.62, 0.27, 0, 1.11, 0, c),
          bx(0.12, 0.12, 0.42, 0.29, 1.25, -0.18, c),
          bx(0.12, 0.12, 0.42, -0.22, 1.25, -0.2, c, -0.5),
          bx(0.16, 0.1, 0.16, 0, 1.45, 0, '#e0b08c'),
          ...gun(c, 0.15, 1.3, -0.5),
        ]),
        mat,
      ),
      L = [-0.11, 0.11].map((x) => {
        const m = new T.Mesh(LEG, mat);
        m.position.set(x, 0.8, 0);
        body.add(m);
        return m;
      });
    body.add(top);
    g.add(body);
    const cv = document.createElement('canvas');
    cv.width = cv.height = 256;
    const x = cv.getContext('2d'),
      t = new T.CanvasTexture(cv);
    t.colorSpace = T.SRGBColorSpace;
    const draw = (i) => {
      x.clearRect(0, 0, 256, 256);
      x.fillStyle = c;
      x.beginPath();
      x.arc(128, 160, 88, 0, 7);
      x.fill();
      if (i) {
        x.save();
        x.beginPath();
        x.arc(128, 160, 78, 0, 7);
        x.clip();
        x.drawImage(i, 50, 82, 156, 156);
        x.restore();
      }
      x.font = '800 40px "Figtree Variable",system-ui';
      x.textAlign = 'center';
      x.lineWidth = 9;
      x.lineJoin = 'round';
      x.strokeStyle = '#0e2a22';
      x.strokeText(p.name, 128, 50, 250);
      x.fillStyle = '#fff';
      x.fillText(p.name, 128, 50, 250);
      t.needsUpdate = true;
    };
    draw();
    loadImg(faceURL(p, this.code))
      .then(draw)
      .catch(() => {});
    const h = new T.Sprite(new T.SpriteMaterial({ map: t, alphaTest: 0.4 }));
    h.scale.set(0.6, 0.6, 1);
    h.position.y = 2.12;
    g.add(h);
    const so = new T.Mesh(new T.PlaneGeometry(1.15, 1.15), this.bajo);
    so.rotation.x = -Math.PI / 2;
    so.position.y = 0.02;
    g.add(so);
    const larga = new T.Mesh(new T.PlaneGeometry(0.75, 1.72).translate(0, 0.8, 0).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: (this.siluetaT ||= silueta()), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5 }));
    larga.rotation.y = Math.atan2(-0.5198, 0.4298);
    larga.position.y = 0.025;
    larga.renderOrder = 4;
    g.add(larga);
    this.scene.add(g);
    const k = { larga, mat, g, body, L, h, c, id: p.id, ph: 0, x: 0, y: -50, z: 0, a: 0, fall: 0, on: false };
    g.visible = false;
    this.k.set(p.id, k);
    soldado(new T.Color(c).offsetHSL(0, 0.12, -0.07), this.envs.fuera).then((q) => {
      if (!q || this.dead) return;
      q.ms.forEach((m) => (m.color = k.mat.color));
      q.g.rotation.y = Math.PI;
      body.clear();
      body.add(q.g);
      k.r = q;
      k.L = [];
    });
    return k;
  }
  // q = {x,y,z,a,v,safe} ya interpolado, o null si no hay noticias
  move(id, q, dt) {
    const k = this.k.get(id);
    if (!k) return;
    if (!q) {
      k.g.visible = false;
      k.on = false;
      return;
    }
    const v = Math.hypot(q.x - k.x, q.z - k.z) / Math.max(dt, 0.001);
    k.x = q.x;
    k.y = q.y;
    k.z = q.z;
    k.a = q.a;
    this.b.L.en(q.x, q.y + 1, q.z, k.mat.color);
    this.sombra(k, q);
    k.g.position.set(q.x, q.y, q.z);
    k.body.rotation.y = q.a;
    k.on = q.v > 0;
    k.safe = q.safe;
    if (v < 14) k.ph += v * dt * 2.6;
    const s = Math.sin(k.ph) * Math.min(0.7, v < 14 ? v * 0.16 : 0);
    k.L.forEach((l, i) => {
      const w = i ? -1 : 1;
      l.rotation.x = s * w + (l.r ? 0.08 : 0);
      if (l.r) l.r.rotation.x = -0.12 - Math.max(0, Math.cos(k.ph) * w) * Math.min(1.1, v < 14 ? v * 0.24 : 0);
    });
    if (k.r) this.anda(k, q, v, dt);
    else k.body.position.y = Math.abs(Math.cos(k.ph)) * Math.min(0.045, v < 14 ? v * 0.012 : 0);
    k.fall = q.v ? 0 : Math.min(1, k.fall + dt * (k.r ? 1.4 : 4));
    k.g.rotation.x = 0;
    k.body.rotation.x = k.r ? 0 : -1.5 * k.fall;
    k.h.position.y = 2.12 - 1.3 * k.fall;
    // De cerca, la cara no tapa la pantalla; la de quien sigue la cámara no se dibuja
    const lejos = this.cam.position.distanceTo(k.g.position), e = 0.6 * Math.min(1, Math.max(0.16, lejos / 3.2));
    k.h.scale.set(e, e, 1);
    k.h.visible = this.sigue !== k.id;
    k.gone = q.v ? 0 : (k.gone || 0) + dt;
    k.g.visible = !k.hide && k.gone < 2.3 && (!q.safe || ((performance.now() / 110) | 0) % 2 === 0);
  }
  // Al sol, la sombra se alarga hacia el lado contrario; dentro es solo una mancha bajo los pies
  sombra(k, q) {
    const c = k.mat.color, sol = this.fuera(q.x, q.z) ? Math.min(1, Math.max(0, (c.g - 0.75) / 0.5)) : 0;
    k.sol = (k.sol || 0) + (sol - (k.sol || 0)) * 0.2;
    k.larga.visible = k.sol > 0.05 && !!q.v;
    k.larga.material.opacity = 0.62 * k.sol;
  }
  // Mezcla de pasos según hacia dónde se mueve respecto a donde apunta. Al caer, una de dos caídas
  anda(k, q, v, dt) {
    const A = k.r.a, u = v < 14 && q.v ? v : 0, e = 1 - Math.exp(-dt * 10);
    k.pendiente = Math.min(0.12, (k.pendiente || 0) + dt);
    if (!q.v) {
      if (!k.cae) {
        k.cae = A[Math.random() < 0.6 ? 'cae1' : 'cae2'];
        k.cae.reset().setEffectiveTimeScale(k.cae === A.cae1 ? 1.9 : 1.5).setEffectiveWeight(1).play();
        for (const n of ['quieto', 'andar', 'correr', 'atras', 'lado']) A[n].setEffectiveWeight(0);
      }
      return;
    }
    if (k.cae) { k.cae.stop(); k.cae = null; }
    const dx = q.x - (k.qx ?? q.x), dz = q.z - (k.qz ?? q.z), d = Math.hypot(dx, dz) || 1, al = -(dx * Math.sin(q.a) + dz * Math.cos(q.a)) / d, la = (dx * Math.cos(q.a) - dz * Math.sin(q.a)) / d;
    k.qx = q.x;
    k.qz = q.z;
    k.vv = (k.vv || 0) + (u - (k.vv || 0)) * e;
    if (d > 0.004) { k.al = (k.al ?? 1) + (al - (k.al ?? 1)) * e; k.la = (k.la || 0) + (la - (k.la || 0)) * e; }
    const s = k.vv, m = Math.min(1, s / 0.7), c = Math.min(1, Math.max(0, (s - 1.6) / 1.4)), f = Math.max(0, k.al ?? 1), b = Math.max(0, -(k.al ?? 1)), l = Math.abs(k.la || 0), t = Math.max(0.05, f + b + l);
    A.quieto.setEffectiveWeight(1 - (m * Math.min(t, f + b + l)) / t);
    A.andar.setEffectiveWeight((m * (1 - c) * f) / t);
    A.correr.setEffectiveWeight((m * c * f) / t);
    A.atras.setEffectiveWeight((m * b) / t);
    A.lado.setEffectiveWeight((m * l) / t);
    A.andar.setEffectiveTimeScale(Math.max(0.6, s / 1.3));
    A.correr.setEffectiveTimeScale(Math.max(0.7, s / 4.6));
    A.atras.setEffectiveTimeScale(Math.min(2.6, Math.max(0.6, s / 1.5)));
    A.lado.setEffectiveTimeScale((k.la > 0 ? -1 : 1) * Math.min(2.6, Math.max(0.6, s / 1.6)));
  }
  ball(o, f, n, c) {
    const l = Math.hypot(f[0] - o[0], f[1] - o[1], f[2] - o[2]);
    if (!this.balls.count) this.bi = 0;
    this.bl[this.bi] = { o, f, n, c, t: 0, T: Math.max(0.03, l / 75) };
    this.balls.setColorAt(this.bi, this.C.set(c));
    this.balls.instanceColor.needsUpdate = true;
    this.balls.count = Math.max(this.balls.count, this.bi + 1);
    this.bi = (this.bi + 1) % 70;
  }
  splat(f, n, c) {
    if (!n) return this.burst(f, c, 7);
    const N = new T.Vector3(...NORM[n]),
      q0 = new T.Quaternion().setFromUnitVectors(UP, N),
      q = new T.Quaternion(),
      e = this.b.L.en(f[0] + N.x * 0.3, f[1] + N.y * 0.3, f[2] + N.z * 0.3, new T.Color());
    this.C.set(c).multiply(e.multiplyScalar(1.05));
    const col = this.C.clone();
    this.niebla.pon(f, N, col, 0.75, 3);
    const pared = Math.abs(N.y) < 0.5;
    for (let i = 0; i < 3; i++) {
      const k = i ? 0.22 + Math.random() * 0.26 : 0.72 + Math.random() * 0.24,
        r = i ? 0.16 + Math.random() * 0.24 : 0,
        a = Math.random() * 6.3,
        chorro = pared && !i && Math.random() < 0.65,
        P = new T.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0.01 + i * 0.002 + (this.si % 5) * 0.0008).applyQuaternion(q0);
      q.setFromAxisAngle(UP, chorro ? (Math.random() - 0.5) * 0.2 : Math.random() * 6.3).premultiply(q0);
      P.x += f[0];
      P.y += f[1];
      P.z += f[2];
      this.forma.setX(this.si, chorro ? 3 : (Math.random() * 3) | 0);
      this.spl.setMatrixAt(this.si, this.M.compose(P, q, new T.Vector3(k, k, k)));
      this.spl.setColorAt(this.si, col);
      this.spl.count = Math.max(this.spl.count, this.si + 1);
      this.si = (this.si + 1) % 420;
    }
    this.forma.needsUpdate = true;
    this.spl.instanceMatrix.needsUpdate = true;
    this.spl.instanceColor.needsUpdate = true;
  }
  burst(f, c, n) {
    if (n > 5) this.niebla.pon(f, new T.Vector3(0, 0.4, 0), new T.Color(c).multiply(this.b.L.en(f[0], f[1], f[2], this.C).clone()), n > 12 ? 1.5 : 0.8, n > 12 ? 7 : 3);
    if (!this.dots.count) this.di = 0;
    for (let i = 0; i < n; i++) {
      this.dl[this.di] = { p: [...f], v: [(Math.random() - 0.5) * 4, Math.random() * 3.4, (Math.random() - 0.5) * 4], t: 0 };
      this.dots.setColorAt(this.di, this.C.set(c));
      this.dots.count = Math.max(this.dots.count, this.di + 1);
      this.di = (this.di + 1) % 160;
    }
    this.dots.instanceColor.needsUpdate = true;
  }
  muzzle() {
    const v = new T.Vector3(...this.gun.boca(this.cam.aspect));
    this.cam.updateMatrixWorld();
    v.applyMatrix4(this.cam.matrixWorld);
    return [v.x, v.y, v.z];
  }
  // Patio y rampa a cielo abierto
  fuera(x, z) {
    return x > 0.2 && x < 36.6 && z < -11.4 && z > -56;
  }
  render(dt) {
    let z = false;
    let activas = 0;
    for (let i = 0; i < this.balls.count; i++) {
      const b = this.bl[i];
      if (!b) continue;
      z = true;
      b.t += dt;
      const u = Math.min(1, b.t / b.T);
      if (u === 1) {
        this.bl[i] = null;
        this.M.makeScale(0, 0, 0);
        this.splat(b.f, b.n, b.c);
        if (b.n && this.cam.position.distanceToSquared(this.centro.set(...b.f)) < 225) this.burst(b.f, b.c, 5);
      } else {
        activas = i + 1;
        const [x,y,z] = b.o, dx=b.f[0]-x, dy=b.f[1]-y, dz=b.f[2]-z;
        // Estela corta del color del jugador en la dirección real de la bola.
        const k = Math.min(3.4, dt * 160);
        this.centro.set(dx,dy,dz).normalize();
        this.M.makeRotationFromQuaternion(this.rotacion.setFromUnitVectors(UP,this.centro));
        this.M.scale(this.escala.set(1,1,1+k)).setPosition(x+dx*u,y+dy*u,z+dz*u);
      }
      this.balls.setMatrixAt(i, this.M);
    }
    if (z) this.balls.instanceMatrix.needsUpdate = true;
    z = false;
    this.balls.count = activas;
    activas = 0;
    for (let i = 0; i < this.dots.count; i++) {
      const d = this.dl[i];
      if (!d) continue;
      z = true;
      d.t += dt;
      if (d.t > 0.7) {
        this.dl[i] = null;
        this.M.makeScale(0, 0, 0);
      } else {
        activas = i + 1;
        d.v[1] -= 10 * dt;
        for (let j = 0; j < 3; j++) d.p[j] += d.v[j] * dt;
        const s = (1.35 - d.t * 1.3) * (0.55 + ((i * 7) % 10) / 9);
        this.M.makeScale(s, s, s).setPosition(...d.p);
      }
      this.dots.setMatrixAt(i, this.M);
    }
    this.dots.count = activas;
    if (z) this.dots.instanceMatrix.needsUpdate = true;
    this.size();
    this.expo(dt);
    const px = (this.h * this.pr) / (2 * Math.tan(this.cam.fov / 114.6));
    this.niebla.paso(dt, px);
    this.polvo.paso(dt, this.cam.position, this.motas, px);
    this.cam.updateMatrixWorld();
    this.frustum.setFromProjectionMatrix(this.proyeccion.multiplyMatrices(this.cam.projectionMatrix, this.cam.matrixWorldInverse));
    for (const k of this.k.values()) {
      if (!k.g.visible) continue;
      this.volumen.center.set(k.x,k.y+.91,k.z);
      if (!this.frustum.intersectsSphere(this.volumen)) {
        k.fuera = true;
        k.g.visible = false;
        continue;
      }
      if (!k.r) continue;
      const lejos = this.cam.position.distanceToSquared(this.volumen.center) > 400;
      if (!lejos || k.pendiente >= .04) {
        k.r.mx.update(k.pendiente || 0);
        k.pendiente = 0;
      }
    }
    this.b.A.ver(this.cam, this.frustum, this.b.L.en, this.b.L.sondas.v || 0);
    this.b.O.ver(this.cam, this.b.L.en, this.b.L.sondas.v || 0);
    this.cine.render(this.scene, this.cam, this.ex, dt);
    for (const k of this.k.values()) if (k.fuera) { k.g.visible = true; k.fuera = false; }
  }
  // El ojo se adapta al pasar del patio al pasillo
  expo(dt) {
    const p = this.cam.position,
      c = this.b.L.en(p.x, p.y, p.z, this.C),
      l = Math.max(0.12, c.r * 0.3 + c.g * 0.5 + c.b * 0.2),
      e = Math.max(0.86, Math.min(2.1, 0.98 / Math.pow(l, 0.55)));
    this.gun?.luz(c, this.fuera(p.x, p.z));
    (this.motas ||= new T.Color()).copy(c);
    this.ex = this.ex ? this.ex + (e - this.ex) * (1 - Math.exp(-dt * 2.5)) : e;
    this.mat.color
      .copy(c)
      .multiplyScalar(1 / Math.max(0.6, l))
      .lerp(this.C.set('#fff'), 0.5);
  }
  dispose() {
    this.dead = true;
    this.scene.remove(this.b.W.raiz);
    this.scene.traverse((o) => {
      if (o.isInstancedMesh) o.dispose();
      if (o.geometry && o.geometry !== LEG && !o.geometry.attributes.uv1 && !o.material?.vertexColors) o.geometry.dispose();
      const m = o.material;
      if (m) {
        m.map?.dispose?.();
        m.dispose?.();
      }
    });
    this.cine.dispose();
    this.envs.dentro.dispose();
    this.envs.fuera.dispose();
    this.r.dispose();
    this.r.forceContextLoss?.();
  }
}
// Posiciones de los demás, un poco por detrás para que el movimiento sea continuo
export class Trail {
  constructor() {
    this.m = new Map();
  }
  push(k) {
    for (const [id, x, y, z, a, b, t, v, p, safe] of k) {
      let e = this.m.get(id);
      if (!e) this.m.set(id, (e = { b: [] }));
      if (e.v === 0 && v) e.b = [];
      e.v = v;
      e.p = p;
      e.safe = safe;
      const l = e.b[e.b.length - 1];
      if (l && t <= l[0]) continue;
      if (l && Math.hypot(l[1] - x, l[2] - y, l[3] - z) > 7) e.b = [];
      e.b.push([t, x, y, z, a, b]);
      if (e.b.length > 12) e.b.shift();
    }
  }
  at(id, t) {
    const e = this.m.get(id),
      b = e?.b;
    if (!b?.length) return null;
    let i = b.length - 1;
    while (i > 0 && b[i - 1][0] > t) i--;
    const n = b[i],
      p = b[Math.max(0, i - 1)],
      u = n[0] > p[0] ? Math.max(0, Math.min(1, (t - p[0]) / (n[0] - p[0]))) : 1,
      L = (j) => p[j] + (n[j] - p[j]) * u;
    return {
      x: L(1),
      y: L(2),
      z: L(3),
      a: p[4] + Math.atan2(Math.sin(n[4] - p[4]), Math.cos(n[4] - p[4])) * u,
      b: L(5),
      v: e.v,
      p: e.p,
      safe: e.safe,
    };
  }
}
void EYE;
