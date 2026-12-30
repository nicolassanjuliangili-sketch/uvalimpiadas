// Acabado de la Avenida de las Uvas: cielo, luz, materiales, bordes de la pista, vegetación, agua, público y partículas
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { at, mod, ROAD, EDGE } from '../shared/track.js';
import { mapa, cielo, malla } from './activos.js';

const col = (c) => new THREE.Color(c), W = EDGE + 1.1, azar = (a, b) => a + Math.random() * (b - a);
export const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
export const SOL = new THREE.Vector3(112, 176, 74).normalize();

// ---------- Cielo y luz ambiente
export const CIELO = `uniform sampler2D uCielo; uniform float uHay;
vec3 cielo(vec3 d){ float e=asin(clamp(d.y,-1.,1.)), v=(1.5707963-e)/3.14159265*1.861818; vec3 g=mix(vec3(.62,.86,1.),vec3(.02,.12,.55),pow(max(d.y,0.),.55)); if(uHay<.5) return d.y<0.?vec3(.16,.42,.1):g; return texture2D(uCielo,vec2(.5+atan(-d.x,d.z)/6.2831853,1.-min(v,.998))).rgb; }`;
export function boveda(w) {
  const U = (w.uCielo = { uCielo: { value: null }, uHay: { value: 0 } });
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { ...U }, vertexShader: 'varying vec3 P; void main(){ P=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec3 P; ${CIELO} void main(){ vec3 d=normalize(P), c=cielo(d); float s=max(dot(d,normalize(vec3(${SOL.x},${SOL.y},${SOL.z}))),0.); c+=vec3(1.,.9,.7)*(pow(s,900.)*8.+pow(s,24.)*.16); gl_FragColor=vec4(c,1.); }` });
  const q = new THREE.Mesh(new THREE.SphereGeometry(700, 32, 20), m); q.renderOrder = -1;
  const ml = m.clone(); ml.uniforms = m.uniforms; ml.fragmentShader = m.fragmentShader.replace('gl_FragColor=vec4(c,1.);', 'c=mix(vec3(.52,.54,.6),c*1.15,smoothstep(-.03,.07,d.y)); gl_FragColor=vec4(c,1.);');
  const luz = () => { const p = new THREE.PMREMGenerator(w.r), s = new THREE.Scene(), b = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 20), ml); s.add(b); const rt = p.fromScene(s, 0, 0.1, 50); w.scene.environment = rt.texture; w.env?.dispose(); w.env = rt; p.dispose(); b.geometry.dispose(); };
  w.scene.environmentIntensity = 0.7; luz();
  cielo().then((t) => { if (w.muerto) return; U.uCielo.value = t; U.uHay.value = 1; luz(); }).catch(() => {});
  return q;
}

// ---------- Materiales
export const lacado = (o = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, side: THREE.DoubleSide, ...o });
export function hierba() {
  const m = new THREE.MeshLambertMaterial({ map: mapa('cesped') });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv=(modelMatrix*vec4(position,1.)).xz*.105;');
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `vec3 h1=texture2D(map,vMapUv).rgb, h2=texture2D(map,vMapUv*.11+.37).rgb; vec2 q=floor(vMapUv/.105/10.); float k=mod(q.x+q.y,2.);
      vec2 b=abs(fract(vMapUv/.105/10.)-.5); diffuseColor.rgb*=h1*mix(1.,h2.g/.40,.6)*mix(.86,1.12,k)*vec3(1.02,1.04,.86);`);
  };
  return m;
}
export const asfalto = () => { const a = mapa('calzada'), n = mapa('calzada_n'); a.anisotropy = n.anisotropy = 12; return new THREE.MeshStandardMaterial({ map: a, normalMap: n, normalScale: new THREE.Vector2(0.32, 0.32), roughness: 0.58, side: THREE.DoubleSide }); };

// ---------- Bordes: perfiles que recorren toda la pista con normales suaves
export function perfil(T, P, { paso = 1, lado = 1, uv, base = null, ok = null, duro = false, color = null }) {
  const N = Math.round(T.L / paso), J = P.length, pos = [], nor = [], uvs = [], cl = [], idx = [], n2 = [], o = {}; let ac = [0]; for (let j = 1; j < J; j++) ac.push(ac[j - 1] + Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]));
  for (let j = 0; j < J; j++) { const a = P[Math.max(0, j - 1)], b = P[Math.min(J - 1, j + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; n2.push([-dy / l, dx / l]); }
  for (let i = 0; i <= N; i++) { const s = i * T.L / N; at(T, s % T.L, 0, o); const lx = -o.tz * lado, lz = o.tx * lado; for (let j = 0; j < J; j++) { const d = P[j][0], x = o.x + lx * d, z = o.z + lz * d, y = base ? base(o.y, j, P[j][1]) : o.y + P[j][1]; pos.push(x, y, z); nor.push(lx * n2[j][0], n2[j][1], lz * n2[j][0]); const q = uv ? uv(s, j, ac[j], x, z) : [0, 0]; uvs.push(q[0], q[1]); if (color) cl.push(...color(s, j)); } }
  let gira = null; const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), Q = (i, v) => v.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
  for (let i = 0; i < N; i++) { const s0 = i * T.L / N, s1 = (i + 1) * T.L / N; if (T.inGap(s0) || T.inGap(s1)) continue; for (let j = 0; j < J - 1; j++) { const a = i * J + j, b = a + 1, c = a + J, d = c + 1; if (ok && !ok(s0, j, [a, b, c, d].map((q) => [pos[q * 3], pos[q * 3 + 1], pos[q * 3 + 2]]))) continue; if (gira == null) { Q(a, A); Q(b, B).sub(A); Q(c, C).sub(A); B.cross(C); gira = B.x * nor[a * 3] + B.y * nor[a * 3 + 1] + B.z * nor[a * 3 + 2] < 0; } gira ? idx.push(a, c, b, b, c, d) : idx.push(a, b, c, b, d, c); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); if (color) g.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx); if (duro) { const q = g.toNonIndexed(); q.computeVertexNormals(); return q; } return g;
}
const carteles = () => lienzo(4096, 128, (x) => { const B = [['UVALIMPIADAS', '#f0372b', '#ffffff', '#b81d18'], ['¡FELIZ 2027!', '#ffcf33', '#8a2a12', '#f09a1c'], ['12 UVAS, 12 DESEOS', '#1fa35c', '#ffffff', '#0f7a43'], ['CAVA & TURRÓN', '#2f7fe8', '#ffffff', '#1a56b8']]; for (let i = 0; i < 8; i++) { const [t, a, b, c] = B[i % 4], X = i * 512, g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, a); g.addColorStop(1, c); x.fillStyle = g; x.fillRect(X, 0, 512, 128); x.save(); x.beginPath(); x.rect(X, 0, 512, 128); x.clip(); x.fillStyle = 'rgba(255,255,255,.13)'; for (const d of [30, 420]) { x.beginPath(); x.moveTo(X + d, 128); x.lineTo(X + d + 60, 0); x.lineTo(X + d + 92, 0); x.lineTo(X + d + 32, 128); x.fill(); } x.restore(); x.font = '58px "Bowlby One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 9; x.strokeStyle = 'rgba(0,0,0,.28)'; x.strokeText(t, X + 256, 71, 430); x.fillStyle = b; x.fillText(t, X + 256, 67, 430); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(X, 0, 5, 128); x.fillRect(X, 118, 512, 10); } });
export function bordes(w, gy, far, rio) {
  const T = w.T, sc = w.scene, pon = (g, m, s = true) => { const q = new THREE.Mesh(g, m); q.matrixAutoUpdate = false; q.receiveShadow = true; q.castShadow = s; sc.add(q); return q; };
  const L = (n) => T.L / Math.round(T.L / n), piano = lienzo(512, 64, (x) => { for (let i = 0; i < 2; i++) { x.fillStyle = i ? '#fbfbfb' : '#f03328'; x.fillRect(i * 256, 0, 256, 64); } const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, 'rgba(30,30,50,.35)'); g.addColorStop(0.22, 'rgba(0,0,0,0)'); g.addColorStop(0.85, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(30,30,50,.35)'); x.fillStyle = g; x.fillRect(0, 0, 512, 64); x.fillStyle = 'rgba(30,20,30,.3)'; for (const i of [0, 254, 510]) x.fillRect(i, 0, 3, 64); for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(40,40,50,${Math.random() * 0.1})`; x.fillRect(Math.random() * 512, Math.random() * 64, 3 + Math.random() * 16, 1.5); } }); piano.wrapS = THREE.RepeatWrapping;
  const kl = L(5), bl = L(40), tl = L(7), al = 1.7, lp = new THREE.MeshStandardMaterial({ map: piano, roughness: 0.5 }), c = carteles(); c.wrapS = THREE.RepeatWrapping; c.anisotropy = 12;
  const tubo = lienzo(256, 8, (x) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, 256, 8); x.fillStyle = '#ffc21f'; x.fillRect(0, 0, 128, 8); x.fillStyle = 'rgba(60,30,0,.35)'; for (const i of [0, 126, 254]) x.fillRect(i, 0, 3, 8); }); tubo.wrapS = THREE.RepeatWrapping;
  const mv = hierba(), mc = new THREE.MeshStandardMaterial({ map: c, roughness: 0.38, side: THREE.DoubleSide }), mt = new THREE.MeshStandardMaterial({ map: tubo, roughness: 0.28 }), mm = new THREE.MeshStandardMaterial({ color: '#f3e2c4', roughness: 0.8, side: THREE.DoubleSide }), ma = new THREE.MeshStandardMaterial({ map: mapa('acera'), normalMap: mapa('acera_n'), normalScale: new THREE.Vector2(0.8, 0.8), roughness: 0.75 });
  const K = [], V = [], C = [], U = [], M = [], A = [];
  const arco = Array.from({ length: 8 }, (_, i) => { const a = Math.PI * 1.12 - i / 7 * Math.PI * 1.24; return [W + 0.2 + Math.cos(a) * 0.27, 1.02 + Math.sin(a) * 0.27]; });
  for (const e of [-1, 1]) {
    K.push(perfil(T, [[ROAD - 0.12, 0.012], [ROAD + 0.1, 0.09], [ROAD + 0.42, 0.15], [ROAD + 0.78, 0.13], [ROAD + 1.06, 0.03]], { lado: e, uv: (s, j, a) => [s / kl, a / 1.23] }));
    V.push(perfil(T, [[ROAD + 1.0, 0.02], [W, 0.02]], { lado: e }));
    C.push(perfil(T, [[W - 0.01, -0.04], [W - 0.01, 0.98]], { lado: e, uv: (s, j) => [s / bl * -e, j] }));
    U.push(perfil(T, arco, { lado: e, paso: 1.5, uv: (s) => [s / tl, 0.5] }));
    M.push(perfil(T, [[W + 0.4, 1], [W + 0.41, 0]], { lado: e, paso: 1.5, base: (y, j) => (j ? (y > 4 ? y - 1.3 : gy - 0.5) : y + 1) }));
    A.push(perfil(T, [[W + 0.3, gy + 0.16], [W + 1.8, gy + 0.16], [W + 3.3, gy + 0.16], [W + 4.8, gy + 0.16], [W + 5.0, gy + 0.12], [W + 5.02, gy - 0.05]], { lado: e, base: (y, j, h) => h, uv: (s, j, a) => [s / al, a / al], ok: (s, j, q) => q.every(([x, , z], i) => (j === 0 && (i === 0 || i === 2)) || (far(x, z) > W + 0.6 && !rio(x, z, 1.5))) && at(T, s, 0, {}).y < 1.6 }));
  }
  pon(mergeGeometries(K), lp, false); pon(mergeGeometries(V), mv, false); pon(mergeGeometries(C), mc); pon(mergeGeometries(U), mt); pon(mergeGeometries(M), mm); pon(mergeGeometries(A), ma, false); w.mAcera = ma;
}

// ---------- Vegetación con hojas de verdad
const cubreNormal = (m, viento, fuerza) => {
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = viento;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', `#include <begin_vertex>\n#ifdef USE_INSTANCING\n vec2 iq=instanceMatrix[3].xz; float ola=sin(uT*1.7+iq.x*.21+iq.y*.17+position.x*.6)*.6+sin(uT*3.1+iq.x*.6+position.z)*.4; transformed.xz+=ola*${fuerza}*max(position.y,0.);\n#endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*diffuseColor.rgb*vec3(.34,.42,.12);');
  };
  return m;
};
const carta = (P, N, U, Cc, I, c, n, giro, w, h, cel, tono, na) => { // tarjeta centrada en c, de cara a n
  const Z = n.clone().normalize(), X = new THREE.Vector3(0, 1, 0).cross(Z); if (X.lengthSq() < 1e-3) X.set(1, 0, 0); X.normalize(); const Y = Z.clone().cross(X), a = Math.cos(giro), b = Math.sin(giro), k = P.length / 3;
  for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const u = (i * a - j * b) * w / 2, v = (i * b + j * a) * h / 2, p = c.clone().addScaledVector(X, u).addScaledVector(Y, v); P.push(p.x, p.y, p.z); const q = na ? na(p) : Z; N.push(q.x, q.y, q.z); U.push((cel % 2 + (i + 1) / 2) / 2, 1 - (Math.floor(cel / 2) + (1 - j) / 2) / 2); const t = tono(p); Cc.push(t[0], t[1], t[2]); }
  I.push(k, k + 1, k + 2, k, k + 2, k + 3);
};
const cierra = (P, N, U, C, I) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g; };
// Copa hecha de racimos de hojas repartidos por varias bolas; la luz las trata como un volumen redondo
export function copa(bolas, n, tam, rnd) {
  const P = [], N = [], U = [], C = [], I = [], y0 = Math.min(...bolas.map((b) => b[1] - b[3])), y1 = Math.max(...bolas.map((b) => b[1] + b[3])), cen = new THREE.Vector3(0, (y0 + y1) / 2 - 0.4, 0), v = new THREE.Vector3();
  const tono = (p) => { const k = 0.42 + 0.75 * Math.pow(Math.max(0, (p.y - y0) / (y1 - y0)), 0.85); return [k * 0.98, k, k * 0.86]; };
  for (const [x, y, z, r] of bolas) for (let i = 0; i < n; i++) { const h = 1 - (i + 0.5) / n * 1.85, a = i * 2.39996 + x, q = Math.sqrt(Math.max(0, 1 - h * h)); v.set(Math.cos(a) * q, h, Math.sin(a) * q); const c = new THREE.Vector3(x, y, z).addScaledVector(v, r * 0.78); if (bolas.some((b) => b[0] !== x && Math.hypot(b[0] - c.x, b[1] - c.y, b[2] - c.z) < b[3] * 0.55)) continue; const d = v.clone().add(new THREE.Vector3(rnd() - 0.5, rnd() - 0.2, rnd() - 0.5).multiplyScalar(0.7)); carta(P, N, U, C, I, c, d, rnd() * 6.28, r * tam, r * tam, Math.floor(rnd() * 4), tono, (p) => p.clone().sub(cen).multiply(new THREE.Vector3(1, 1.15, 1)).normalize().addScaledVector(v, 0.6).normalize()); }
  return cierra(P, N, U, C, I);
}
export const matHojas = (w) => cubreNormal(new THREE.MeshLambertMaterial({ map: mapa('hojas', { rep: false, aniso: 4 }), alphaTest: 0.45, vertexColors: true, side: THREE.DoubleSide }), w.viento, 0.012);
export const matMatas = (w) => cubreNormal(new THREE.MeshLambertMaterial({ map: mapa('matas', { rep: false, aniso: 4 }), alphaTest: 0.4, vertexColors: true, side: THREE.DoubleSide }), w.viento, 0.09);
export function mata(cel, w = 1.5, h = 1.1) { const P = [], N = [], U = [], C = [], I = [], up = () => new THREE.Vector3(0, 1, 0); for (let i = 0; i < 2; i++) carta(P, N, U, C, I, new THREE.Vector3(0, h / 2 - 0.03, 0), new THREE.Vector3(Math.cos(i * 1.57 + 0.4), 0, Math.sin(i * 1.57 + 0.4)), 0, w, h, cel, (p) => { const k = 0.55 + 0.5 * p.y / h; return [k, k, k]; }, up); return cierra(P, N, U, C, I); }

// ---------- Agua con cáusticas, espuma en la orilla y reflejo del cielo
export function agua(w, borde) {
  const P = [], E = [], I = [], F = [1, 0.965, 0.8, 0.45, 0], n = borde.length; let cx = 0, cz = 0; borde.forEach(([x, z]) => { cx += x / n; cz += z / n; }); F.forEach((f, k) => borde.forEach(([x, z]) => { P.push(cx + (x - cx) * f, 0, cz + (z - cz) * f); E.push(k === 0 ? 0 : k === 1 ? 0.35 : 1); }));
  for (let k = 0; k < F.length - 1; k++) for (let i = 0; i < n; i++) { const a = k * n + i, b = k * n + (i + 1) % n, c = a + n, d = b + n; I.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('e', new THREE.Float32BufferAttribute(E, 1)); g.setIndex(I);
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...w.uCielo, t: w.viento }, vertexShader: 'attribute float e; varying float vE; varying vec3 P; void main(){ vE=e; vec4 q=modelMatrix*vec4(position,1.); P=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }',
    fragmentShader: `varying float vE; varying vec3 P; uniform float t; ${CIELO}
      float ca(vec2 u){ vec2 p=mod(u*6.2831853,6.2831853)-250., i=p; float c=1.; for(int n=0;n<4;n++){ float q=t*.55*(1.-3.5/float(n+1)); i=p+vec2(cos(q-i.x)+sin(q+i.y),sin(q-i.y)+cos(q+i.x)); c+=1./length(vec2(p.x/(sin(i.x+q)/.005),p.y/(cos(i.y+q)/.005))); } c/=4.; c=1.17-pow(c,1.4); return pow(abs(c),8.); }
      void main(){ vec2 u=P.xz; float a=t*1.3; vec2 g=vec2(cos(u.x*.9+a+u.y*.4)+.6*cos(u.x*2.1-a*1.4+u.y*1.3),cos(u.y*1.1-a*.9+u.x*.5)+.6*sin(u.y*2.4+a*1.2-u.x*.9))*.055; vec3 N=normalize(vec3(g.x,1.,g.y)), V=normalize(cameraPosition-P), R=reflect(-V,N); R.y=abs(R.y);
        float F=.05+.75*pow(clamp(1.-dot(N,V),0.,1.),4.); vec3 c=mix(vec3(.10,.72,.78),vec3(.01,.27,.62),smoothstep(.2,1.,vE)); c+=vec3(.55,.85,.8)*min(ca(u*.085),1.4)*.55; c=mix(c,cielo(R),F); c+=vec3(1.,.95,.8)*pow(max(dot(R,normalize(vec3(${SOL.x},${SOL.y},${SOL.z}))),0.),260.)*7.;
        float f=.16+.10*sin(t*1.4+u.x*.35+sin(u.y*.5))+.06*sin(u.x*1.9+u.y*1.4+t); c=mix(c,vec3(1.),smoothstep(f+.05,f-.02,vE)); c=mix(c,vec3(.95),.55*smoothstep(.03,0.,abs(vE-f-.13))); gl_FragColor=vec4(c,1.); }` });
  return new THREE.Mesh(g, m);
}

// ---------- Edificios y público: una textura para todos y cada uno con su color
export function tintado(m, { persona = false, w } = {}) {
  const q = new THREE.MeshStandardMaterial({ map: m.map, roughness: persona ? 0.7 : 0.62 });
  q.onBeforeCompile = (s) => {
    s.uniforms.uT = w.viento;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT; varying float vH;').replace('#include <begin_vertex>', `#include <begin_vertex>\n vH=0.;\n#ifdef USE_INSTANCING\n vec2 iq=instanceMatrix[3].xz; vH=fract(sin(dot(iq,vec2(12.9898,78.233)))*43758.5);${persona ? ' float br=smoothstep(.38,.85,abs(position.x))*step(1.2,position.y); transformed.x+=sin(uT*9.+vH*6.3)*.16*br; transformed.y+=abs(sin(uT*5.2+vH*6.3))*.4+br*sin(uT*9.+vH*9.)*.06;' : ''}\n#endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH;').replace('#include <color_fragment>', persona
      ? `vec3 q=diffuseColor.rgb; float M=max(q.r,max(q.g,q.b)), n=min(q.r,min(q.g,q.b)), S=(M-n)/max(M,.001); float bl=smoothstep(.2,.34,n)*smoothstep(.24,.12,S); float pelo=smoothstep(.16,.08,M)*step(q.b,q.r*.8); float piel=smoothstep(.3,.42,q.r)*smoothstep(.2,.3,S)*step(.16,q.b);
         q=mix(q,q*(vH<.33?vec3(.5,.5,.6):vH<.6?vec3(5.,3.8,2.):vec3(1.3)),pelo); q=mix(q,q*mix(vec3(1.),vec3(.52,.42,.36),step(.62,fract(vH*7.))),piel); diffuseColor.rgb=mix(q,q*vColor.rgb*1.1,bl);`
      : `vec3 q=diffuseColor.rgb; float M=max(q.r,max(q.g,q.b)), n=min(q.r,min(q.g,q.b)), S=(M-n)/max(M,.001); float bl=smoothstep(.08,.24,n)*smoothstep(.36,.2,S), cr=smoothstep(.10,.2,q.b-q.r)*step(q.r*1.7,q.b)*step(q.g*1.25,q.b);
         float ve=step(q.r*1.9,q.g)*step(q.b*.98,q.g)*(1.-cr), ro=step(max(q.g,q.b)*8.,q.r)*step(.12,q.r), na=step(q.b*2.6,q.r)*step(q.g*2.4,q.r)*(1.-ro)*step(.1,q.r);
         if(ve>.5) q=vH<.3?q:vH<.5?q.brg*1.3:vH<.75?q.rbg*vec3(1.,1.,1.7):q.gbr*vec3(1.8,.8,1.2); if(ro>.5) q=fract(vH*5.)<.35?q:fract(vH*5.)<.65?q.grb*vec3(1.,.55,1.6):q.gbr*vec3(1.,1.,.9);
         if(na>.5) q=vH<.62?q:vH<.8?q.bgr*vec3(1.6,1.5,.75):vH<.9?q.grb*vec3(.5,.75,2.6):q*vec3(.75,.5,.7);
         diffuseColor.rgb=mix(q,q*vColor.rgb*1.12,bl);`).replace('#include <roughnessmap_fragment>', persona ? '#include <roughnessmap_fragment>' : '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.06,cr);').replace('#include <metalnessmap_fragment>', persona ? '#include <metalnessmap_fragment>' : '#include <metalnessmap_fragment>\nmetalnessFactor=cr*.55;');
  };
  q.customProgramCacheKey = () => 'tinte' + persona;
  return q;
}
export function publico(w, rnd) {
  const T = w.T, L = [], ropa = ['#ff4a3c', '#ffc42e', '#3aa7f0', '#6fce3e', '#ff7ab8', '#9a70f0', '#1fc0a8', '#ffffff', '#ff8a2a'], G = [], tr = [[-46, 44], [w.ms - 20, w.ms + 20]];
  for (const [a, b] of tr) for (const e of [-1, 1]) for (let r = 0; r < (w.big ? 3 : 2); r++) for (let s = a + r * 0.7; s < b; s += w.big ? 1.45 : 1.75) { if (rnd() < 0.1 || T.inGap(s)) continue; const o = at(T, s + rnd() * 0.4, e * (W + 1.5 + r * 1.45), {}); if (o.y > 4) continue; L.push({ x: o.x, y: o.y + 0.32 + r * 0.62, z: o.z, r: Math.atan2(o.tz * e, -o.tx * e) + (rnd() - 0.5) * 0.7, s: 0.88 + rnd() * 0.22, c: ropa[Math.floor(rnd() * ropa.length)] }); }
  for (const [a, b] of tr) for (let s = a; s < b; s += 5) for (const e of [-1, 1]) { const o = at(T, s + 2.5, e * (W + 0.75), {}); if (o.y > 4 || T.inGap(s + 2.5)) continue; for (let r = 0; r < 3; r++) G.push(new RoundedBoxGeometry(1.45, 0.62 * (r + 1) + 0.5, 4.96, 1, 0.07).translate(-e * (0.75 + r * 1.45), 0.3 + 0.62 * r - (0.62 * (r + 1) + 0.5) / 2, 0).rotateY(Math.atan2(o.tx, o.tz)).translate(o.x, o.y, o.z)); }
  w.scene.add(Object.assign(new THREE.Mesh(mergeGeometries(G), new THREE.MeshStandardMaterial({ color: '#3f6fd6', roughness: 0.5 })), { receiveShadow: true, castShadow: true }));
  w.cm = { visible: true };
  malla('publico').then((m) => { if (!m || w.muerto) return; const g = new THREE.Group(), mat = tintado(m, { persona: true, w }), grupos = new Map(); g.visible = w.cm.visible;
    // En grupos pequeños para no dibujar a quien queda fuera de la pantalla
    for (const q of L) { const k = Math.round(q.x / 26) + ',' + Math.round(q.z / 26); grupos.has(k) ? grupos.get(k).push(q) : grupos.set(k, [q]); }
    for (const l of grupos.values()) { const q = w.inst(m.geo, l, mat); q.frustumCulled = true; q.receiveShadow = true; g.add(q); } w.scene.add(g); w.cm = g; });
}

// ---------- Arco hinchable de meta
export function arco(w, orient, s, txt, a, b) {
  const g = new THREE.Group(), R = W + 1.5, curva = new THREE.CatmullRomCurve3([[-R, -0.4], [-R, 4], [-R * 0.985, 8], [-R * 0.86, 11.4], [-R * 0.55, 13.3], [0, 13.9], [R * 0.55, 13.3], [R * 0.86, 11.4], [R * 0.985, 8], [R, 4], [R, -0.4]].map(([x, y]) => new THREE.Vector3(x, y, 0))), t = lienzo(512, 16, (x) => { x.fillStyle = a; x.fillRect(0, 0, 512, 16); x.fillStyle = b; x.fillRect(0, 0, 256, 16); x.fillStyle = 'rgba(40,10,0,.35)'; for (const i of [0, 254, 508]) x.fillRect(i, 0, 5, 16); }); t.wrapS = THREE.RepeatWrapping; t.repeat.set(9, 1);
  const tg = new THREE.TubeGeometry(curva, 108, 1.25, 16), p = tg.attributes.position, n = tg.attributes.normal; for (let i = 0; i < p.count; i++) { const u = tg.attributes.uv.getX(i) * 18, k = -0.13 * Math.pow(Math.abs(Math.cos(u * Math.PI)), 6); p.setXYZ(i, p.getX(i) + n.getX(i) * k, p.getY(i) + n.getY(i) * k, p.getZ(i) + n.getZ(i) * k); } tg.computeVertexNormals();
  const tubo = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ map: t, roughness: 0.26 })); tubo.castShadow = true; tubo.receiveShadow = true; g.add(tubo);
  const an = 18, al = 4, cart = lienzo(2048, 456, (x) => { const q = x.createLinearGradient(0, 0, 0, 456); q.addColorStop(0, '#e2281f'); q.addColorStop(1, '#a3120f'); x.fillStyle = q; x.fillRect(0, 0, 2048, 456); x.save(); x.globalAlpha = 0.16; x.fillStyle = '#ffd9a0'; x.translate(1024, 250); for (let i = 0; i < 24; i++) { x.rotate(6.2832 / 24); x.beginPath(); x.moveTo(0, 0); x.lineTo(1500, -95); x.lineTo(1500, 95); x.fill(); } x.restore(); x.font = '232px "Bowlby One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 46; x.strokeStyle = '#5a0c0a'; x.strokeText(txt, 1024, 252, 1780); const o = x.createLinearGradient(0, 130, 0, 350); o.addColorStop(0, '#fff7c9'); o.addColorStop(0.5, '#ffd338'); o.addColorStop(1, '#ff9d1c'); x.fillStyle = o; x.fillText(txt, 1024, 240, 1780); });
  const marco = new THREE.Mesh(new RoundedBoxGeometry(an + 0.9, al + 0.9, 2.9, 3, 0.4), new THREE.MeshStandardMaterial({ color: '#ffc02a', roughness: 0.25, metalness: 0.55 })); marco.position.y = 12.3; marco.castShadow = true; g.add(marco); const pl = new THREE.MeshStandardMaterial({ map: cart, roughness: 0.4, emissive: '#ffffff', emissiveMap: cart, emissiveIntensity: 0.28 }); for (const f of [0, Math.PI]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(an, al), pl); m.position.set(0, 12.3, f ? -1.46 : 1.46); m.rotation.y = f; g.add(m); }
  const bo = []; for (let i = 0; i < 44; i++) { const u = i / 44 * (an + al) * 2; let x, y; if (u < an) { x = -an / 2 + u; y = al / 2 + 0.22; } else if (u < an + al) { x = an / 2 + 0.22; y = al / 2 - (u - an); } else if (u < an * 2 + al) { x = an / 2 - (u - an - al); y = -al / 2 - 0.22; } else { x = -an / 2 - 0.22; y = -al / 2 + (u - an * 2 - al); } for (const z of [-1.47, 1.47]) bo.push(new THREE.SphereGeometry(0.16, 7, 5).translate(x, 12.3 + y, z)); } g.add(new THREE.Mesh(mergeGeometries(bo), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.7, 1.6) })));
  const es = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.92 : 2, q = i / 10 * 6.2832 + 1.5708; es[i ? 'lineTo' : 'moveTo'](Math.cos(q) * r, Math.sin(q) * r); } const st = new THREE.Mesh(new THREE.ExtrudeGeometry(es, { depth: 0.5, bevelSize: 0.22, bevelThickness: 0.25, bevelSegments: 3 }).translate(0, 0, -0.25), new THREE.MeshStandardMaterial({ color: '#ffc526', roughness: 0.18, metalness: 0.85 })); st.position.y = 17.1; st.castShadow = true; g.add(st);
  const pie = new THREE.Mesh(mergeGeometries([-R, R].map((x) => new THREE.CylinderGeometry(1.9, 2.1, 0.9, 24).translate(x, 0.35, 0))), new THREE.MeshStandardMaterial({ color: '#2f5fd0', roughness: 0.4 })); pie.castShadow = true; g.add(pie); w.scene.add(orient(g, s, 0)); return g;
}

// ---------- Partículas: humo suave, chispas que brillan y confeti sólido en una sola llamada
export class Particulas {
  constructor(sc, n) {
    this.n = n; this.i = 0; this.q = Array.from({ length: n }, () => ({ l: 0 })); const g = (this.g = new THREE.BufferGeometry());
    this.p = new Float32Array(n * 3).fill(-999); this.c = new Float32Array(n * 4); this.s = new Float32Array(n * 2); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('c', new THREE.BufferAttribute(this.c, 4)); g.setAttribute('s', new THREE.BufferAttribute(this.s, 2)); this.alto = { value: 800 };
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { h: this.alto }, vertexShader: 'attribute vec4 c; attribute vec2 s; varying vec4 vC; varying float vT; uniform float h; void main(){ vC=c; vT=s.y; vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(s.x*h*projectionMatrix[1][1]*.5/max(-q.z,.1),h*.35); }',
      fragmentShader: `varying vec4 vC; varying float vT; void main(){ vec2 d=gl_PointCoord*2.-1.; float r=length(d); if(r>1.) discard;
        if(vT<.5){ float a=smoothstep(1.,.15,r)*vC.a*.62; vec3 k=vC.rgb*(1.02-.28*(d.y*.5+.5)); gl_FragColor=vec4(k*a,a); }
        else if(vT<1.5){ float a=pow(1.-r,2.2)*1.4+smoothstep(.34,.12,r)*2.6+pow(max(0.,1.-abs(d.x)*7.),2.)*pow(1.-r,2.)*1.5+pow(max(0.,1.-abs(d.y)*7.),2.)*pow(1.-r,2.)*1.5; gl_FragColor=vec4((vC.rgb*1.7+vec3(.5)*smoothstep(.3,.05,r))*a*vC.a,0.); }
        else { float a=smoothstep(1.,.86,r)*vC.a; gl_FragColor=vec4(vC.rgb*(1.12-.4*(d.y*.5+.5))*a,a); } }` });
    this.m = new THREE.Points(g, m); this.m.frustumCulled = false; this.m.renderOrder = 7; sc.add(this.m); this.k = new THREE.Color();
  }
  echa(x, y, z, c, n, v, up, life, tipo = 2, tam = 0.5) { const k = this.k.set(c); for (let i = 0; i < n; i++) { const j = (this.i = (this.i + 1) % this.n), q = this.q[j]; q.l = q.m = life * azar(0.6, 1.3); q.x = (Math.random() - 0.5) * v; q.y = Math.random() * up; q.z = (Math.random() - 0.5) * v; q.t = tipo; q.s = tam * azar(0.7, 1.35); this.p.set([x + (Math.random() - 0.5) * 0.3, y, z + (Math.random() - 0.5) * 0.3], j * 3); this.c.set([k.r, k.g, k.b, 1], j * 4); this.s.set([q.s, tipo], j * 2); } }
  paso(dt) { let any = false; for (let i = 0; i < this.n; i++) { const q = this.q[i]; if (q.l <= 0) continue; any = true; q.l -= dt; const j = i * 3; if (q.l <= 0) { this.p[j + 1] = -999; this.c[i * 4 + 3] = 0; continue; } const u = q.l / q.m; if (q.t === 0) { const f = 1 - dt * 2.4; q.x *= f; q.y = q.y * f + dt * 0.9; q.z *= f; this.s[i * 2] = q.s * (1 + (1 - u) * 2.1); this.c[i * 4 + 3] = Math.min(1, u * 1.6) * Math.min(1, (1 - u) * 9 + 0.25); } else { q.y -= 14 * dt; this.s[i * 2] = q.s * (q.t === 1 ? 0.35 + 0.65 * u : Math.min(1, u * 2.5)); this.c[i * 4 + 3] = Math.min(1, u * 2.5); } this.p[j] += q.x * dt; this.p[j + 1] += q.y * dt; this.p[j + 2] += q.z * dt; } if (any || this.ant) for (const k of ['position', 'c', 's']) this.g.attributes[k].needsUpdate = true; this.ant = any; }
}
