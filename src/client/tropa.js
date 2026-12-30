// Jugadores y brazos en primera persona: modelos realistas (public/real/*.glb), reflejos y animaciones
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { V, foto } from './fotos.js';

const G = {};
export const real = (k) => (G[k] ||= new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(`/real/${k}.glb?${V}`).catch((e) => (console.error(k, e), null)));

// Las partes claras y sin color (mangas, camiseta, bolas del cargador) toman el color de cada jugador
export const teñir = (m, col, extra = '') => {
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = { value: col };
    if (m.userData.vista) {
      Object.assign(s.uniforms, m.userData.vista);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uPG;').replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position = uPG * mvPosition;\ngl_Position.z = gl_Position.z * .05 - gl_Position.w * .95;');
    }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uT;').replace('#include <map_fragment>', `#include <map_fragment>
      { float hi = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), lo = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
        float cl = smoothstep(.22, .42, hi) * (1. - smoothstep(.2, .42, (hi - lo) / max(hi, .001)));
        vec3 tono = uT * (hi * 1.22) + vec3(.035) * hi;
        diffuseColor.rgb = mix(diffuseColor.rgb, tono, cl * .94); ${extra} }`);
  };
  m.customProgramCacheKey = () => 'tropa' + !!m.userData.vista + extra.length;
  return m;
};

// Dos entornos para los reflejos: el patio con su cielo y un pasillo con fluorescentes
export function entornos(r) {
  const P = new T.PMREMGenerator(r), M = (c) => new T.MeshBasicMaterial({ color: c, side: T.DoubleSide }), caja = (S, w, h, d, x, y, z, c) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); S.add(m); };
  const D = new T.Scene(), F = new T.Scene(), k = (a, b, c) => new T.Color(a, b, c);
  caja(D, 8, 4, 20, 0, 0.5, 0, k(0.16, 0.2, 0.17));
  caja(D, 7.8, 0.1, 19.8, 0, 2.3, 0, k(0.55, 0.55, 0.5));
  caja(D, 7.8, 0.1, 19.8, 0, -1.4, 0, k(0.12, 0.09, 0.08));
  for (const z of [-6, -2, 2, 6]) caja(D, 0.35, 0.05, 1.8, 0.4, 2.2, z, k(16, 15, 13));
  caja(D, 0.1, 1.2, 3, 3.9, 1, -3, k(3, 3.4, 3.8));
  const cielo = new T.Mesh(new T.SphereGeometry(50, 32, 16), new T.ShaderMaterial({ side: T.BackSide, toneMapped: false, vertexShader: 'varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 d; void main(){ vec3 n=normalize(d); float s=max(0.,dot(n,normalize(vec3(-.52,.74,.43)))); vec3 c=mix(vec3(.9,.95,1.),vec3(.22,.42,.85),pow(max(n.y,0.),.6)); c=n.y<0.?vec3(.26,.32,.25):c*1.15; c+=vec3(1.,.86,.62)*(pow(s,60.)*3.+pow(s,900.)*70.); gl_FragColor=vec4(c,1.); }` }));
  F.add(cielo);
  for (const [x, z, w, d] of [[0, -20, 44, 4], [22, 0, 4, 44], [-22, 0, 4, 44]]) caja(F, w, 13, d, x, 3, z, k(0.4, 0.42, 0.4));
  const o = { dentro: P.fromScene(D, 0.03).texture, fuera: P.fromScene(F, 0.02).texture };
  P.dispose();
  return o;
}

const recorta = (c) => {
  // Los pasos no avanzan: el juego ya mueve al personaje
  for (const t of c.tracks) if (/Hips\.position$/.test(t.name)) {
    const n = t.times.length, v = t.values;
    for (let e = 0; e < 3; e++) { const d = v[(n - 1) * 3 + e] - v[e]; if (Math.abs(d) > 6) for (let i = 0; i < n; i++) v[i * 3 + e] -= (d * t.times[i]) / t.times[n - 1]; }
  }
  return c;
};
export async function soldado(col, env) {
  const m = await real('persona');
  if (!m) return null;
  if (!m.listo) { m.listo = true; for (const c of m.animations) if (!c.name.startsWith('cae')) recorta(c); }
  const g = clone(m.scene), ms = [];
  g.traverse((x) => {
    if (!x.isMesh) return;
    const o = x.material, arma = o.name === 'mArma';
    x.material = teñir(new T.MeshStandardMaterial({ map: o.map, normalMap: o.normalMap, roughness: arma ? 0.42 : 0.78, metalness: arma ? 0.55 : 0.04, envMap: env, envMapIntensity: 0.9 }), col);
    x.frustumCulled = false;
    ms.push(x.material);
  });
  const mx = new T.AnimationMixer(g), a = {};
  for (const c of m.animations) {
    const k = (a[c.name] = mx.clipAction(c));
    if (c.name.startsWith('cae')) { k.setLoop(T.LoopOnce); k.clampWhenFinished = true; } else k.play().setEffectiveWeight(c.name === 'quieto' ? 1 : 0);
  }
  return { g, ms, mx, a };
}

// Brazos y marcadora. Se dibujan con su propia lente y delante de todo, para que no atraviesen paredes ni se deformen
export class Brazos {
  constructor(col, envs) {
    this.g = new T.Group();
    this.envs = envs;
    this.pg = { uPG: { value: new T.Matrix4() } };
    this.lente = new T.PerspectiveCamera(50, 1, 0.01, 10);
    this.col = new T.Color(col);
    this.giro = new T.Group();
    this.g.add(this.giro);
    this.mats = [];
    real('brazos').then((m) => {
      if (!m || this.dead) return;
      m.scene.updateMatrixWorld(true);
      m.scene.traverse((x) => {
        if (!x.isMesh) return;
        const o = x.material, mat = teñir(Object.assign(o.map ? new T.MeshStandardMaterial({ map: o.map, normalMap: o.normalMap, roughnessMap: o.roughnessMap, metalnessMap: o.metalnessMap, roughness: 0.92, metalness: 1, envMap: envs.dentro }) : new T.MeshStandardMaterial({ color: o.color, roughness: o.roughness, metalness: o.metalness, envMap: envs.dentro }), { userData: { vista: this.pg } }), this.col);
        this.mats.push(mat);
        if (o.map) mat.normalScale.set(1.1, 1.1);
        const q = new T.Mesh(x.geometry, mat);
        q.applyMatrix4(x.matrixWorld);
        q.frustumCulled = false;
        q.renderOrder = 30;
        const caja = new T.Group();
        caja.rotation.y = Math.PI / 2;
        caja.add(q);
        caja.scale.setScalar(0.58);
        caja.position.set(-0.125, -0.145, 0.058);
        this.giro.add(caja);
      });
    });
    // Retícula roja del visor holográfico
    const cr = document.createElement('canvas');
    cr.width = cr.height = 128;
    const h = cr.getContext('2d');
    h.strokeStyle = h.fillStyle = '#ff3a28';
    h.lineWidth = 5;
    h.beginPath(); h.arc(64, 64, 40, 0, 7); h.stroke();
    h.beginPath(); h.arc(64, 64, 6, 0, 7); h.fill();
    for (const [a, b] of [[0, -1], [0, 1], [1, 0], [-1, 0]]) { h.beginPath(); h.moveTo(64 + a * 34, 64 + b * 34); h.lineTo(64 + a * 52, 64 + b * 52); h.stroke(); }
    const reti = new T.Mesh(new T.PlaneGeometry(0.03, 0.03), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cr), transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false, color: new T.Color(3, 3, 3) }));
    reti.position.set(-0.025, 0.112, -0.03);
    reti.renderOrder = 32;
    reti.material.onBeforeCompile = (s) => { Object.assign(s.uniforms, this.pg); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uPG;').replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position = uPG * mvPosition;\ngl_Position.z = gl_Position.z * .05 - gl_Position.w * .95;'); };
    this.giro.add(reti);
    // Fogonazo de gas y pintura en la boca del cañón
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d');
    for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28, d = Math.random() * 30, r = 10 + Math.random() * 26, q = x.createRadialGradient(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 0, 64 + Math.cos(a) * d, 64 + Math.sin(a) * d, r); q.addColorStop(0, 'rgba(255,255,255,.16)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); }
    this.gas = Array.from({ length: 5 }, () => {
      const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false, depthTest: false, opacity: 0, fog: false }));
      m.userData = { t: 9 };
      m.renderOrder = 31;
      m.material.onBeforeCompile = (s) => { Object.assign(s.uniforms, this.pg); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uPG;').replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position = uPG * mvPosition;\ngl_Position.z = gl_Position.z * .05 - gl_Position.w * .95;'); };
      this.giro.add(m);
      return m;
    });
    this.gi = 0;
    this.st = { bx: 0, by: 0, ry: 0, rx: 0, k: 0, kv: 0, f: 0 };
  }
  dispara() {
    this.st.kv += 9;
    this.st.f = 1;
    const m = this.gas[this.gi++ % this.gas.length];
    m.userData.t = 0;
    m.rotation.z = Math.random() * 6;
    m.material.color.copy(this.col).lerp(new T.Color('#fff'), 0.55).multiplyScalar(1.5);
  }
  // o: { asp, dt, anda, paso, dx, dy (giro de cámara), rec (0-1 recarga), aire, cerca }
  mueve(o) {
    const s = this.st, dt = Math.min(0.05, o.dt), po = o.asp < 1, l = this.lente;
    l.fov = po ? 56 : 48;
    l.aspect = o.asp;
    l.updateProjectionMatrix();
    this.pg.uPG.value.copy(l.projectionMatrix);
    // Retroceso con muelle: sube rápido y vuelve sola
    s.kv += (-s.k * 420 - s.kv * 26) * dt;
    s.k += s.kv * dt;
    const e = 1 - Math.exp(-dt * 9), lim = (v, m) => Math.max(-m, Math.min(m, v));
    s.ry += (lim(o.dx * 1.5, 0.11) - s.ry) * e;
    s.rx += (lim(o.dy * 1.5, 0.08) - s.rx) * e;
    s.t = (s.t || 0) + dt;
    const b = o.anda, t = o.paso, r = o.rec, res = Math.sin(s.t * 1.7) * (1 - b),
      baja = Math.sin(Math.PI * Math.min(1, r)) ** 0.7 || 0, golpe = r > 0.55 && r < 0.72 ? Math.sin((r - 0.55) / 0.17 * Math.PI) : 0;
    this.g.position.set((po ? 0.108 : 0.165) + Math.sin(t) * 0.0085 * b + s.ry * 0.09 - baja * 0.02, (po ? -0.216 : -0.182) + Math.abs(Math.cos(t)) * 0.009 * b + res * 0.0018 - baja * 0.05 + golpe * 0.014 + s.rx * 0.05, (po ? -0.6 : -0.5) + s.k * 0.16);
    this.g.rotation.set(s.k * 0.42 + s.rx * 0.6 + res * 0.004 + baja * 0.32, s.ry * 0.75 + (po ? 0.09 : 0.12) + baja * 0.2, Math.sin(t) * 0.016 * b - s.ry * 0.5 - baja * 0.62 - 0.035);
    for (const m of this.gas) {
      const u = m.userData;
      u.t += dt;
      const v = u.t / 0.24;
      m.visible = v < 1;
      if (v < 1) { m.material.opacity = (1 - v) ** 1.5 * 0.5; m.scale.setScalar(0.05 + v * 0.2); m.position.set(0, v * 0.02, -0.53 - v * 0.2); }
    }
  }
  // c: luz del sitio; fuera: a cielo abierto
  luz(c, fuera) {
    const e = fuera ? this.envs.fuera : this.envs.dentro, l = c.r * 0.3 + c.g * 0.5 + c.b * 0.2;
    for (const m of this.mats) {
      m.envMap = e;
      m.envMapIntensity = fuera ? 0.55 + 0.35 * Math.min(1.6, l) : 0.5 + 0.9 * Math.min(1.4, l);
    }
  }
  boca(asp) { return asp < 1 ? [0.05, -0.17, -1.05] : [0.11, -0.16, -1.0]; }
}
void foto;
