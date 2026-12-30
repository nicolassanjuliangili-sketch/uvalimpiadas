// Pintura mojada, neblina de los impactos y polvo en el aire
import * as T from 'three';

// Cuatro salpicaduras en una imagen: la altura va en el color y la forma en la transparencia. La cuarta chorrea hacia abajo
export function manchas() {
  const S = 256, c = document.createElement('canvas');
  c.width = c.height = S * 2;
  const g = c.getContext('2d', { willReadFrequently: true });
  let s = 11;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647, o = (x, y, a, b, q = 0) => { g.beginPath(); g.ellipse(x, y, a, b, q, 0, 7); g.fill(); };
  g.fillStyle = '#fff';
  for (let k = 0; k < 4; k++) {
    g.save();
    g.beginPath();
    g.rect((k % 2) * S + 3, (k >> 1) * S + 3, S - 6, S - 6);
    g.clip();
    g.translate((k % 2) * S + S / 2, (k >> 1) * S + S / 2 - (k === 3 ? 34 : 0));
    const R = k === 3 ? 40 : 46, f = [r() * 6, r() * 6, r() * 6];
    g.beginPath();
    for (let i = 0; i <= 90; i++) { const a = (i / 90) * 6.2832, q = R + Math.sin(a * 5 + f[0]) * 6 + Math.sin(a * 11 + f[1]) * 5 + Math.sin(a * 3 + f[2]) * 6; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); }
    g.fill();
    // Dedos y gotas que salen disparados
    for (let i = 0; i < 17; i++) {
      const a = r() * 6.28, l = R + 8 + r() * 46, w = 3 + r() * 6;
      g.beginPath();
      g.moveTo(Math.cos(a - 0.17) * R * 0.8, Math.sin(a - 0.17) * R * 0.8);
      g.quadraticCurveTo(Math.cos(a) * l * 0.72, Math.sin(a) * l * 0.72, Math.cos(a - w / l / 2) * l, Math.sin(a - w / l / 2) * l);
      g.lineTo(Math.cos(a + w / l / 2) * l, Math.sin(a + w / l / 2) * l);
      g.quadraticCurveTo(Math.cos(a) * l * 0.72, Math.sin(a) * l * 0.72, Math.cos(a + 0.17) * R * 0.8, Math.sin(a + 0.17) * R * 0.8);
      g.fill();
      o(Math.cos(a) * l, Math.sin(a) * l, w * 1.15, w * 0.85, a);
    }
    for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = R + 16 + r() ** 0.7 * 52, w = 0.9 + r() ** 3 * 6; o(Math.cos(a) * d, Math.sin(a) * d, w * 1.5, w, a); }
    if (k === 3) for (let i = 0; i < 7; i++) { const x = (i - 3) * 11 + r() * 6, l = 50 + r() * 92, w = 2.2 + r() * 2.4; g.fillRect(x - w, 0, w * 2, l); o(x, l, w * 1.5, w * 2.1); }
    g.restore();
  }
  // Altura: la forma difuminada dos veces, para que el centro abombe y el borde haga un cordón
  const N = S * 2, im = g.getImageData(0, 0, N, N), D = im.data, A = new Float32Array(N * N), B = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) A[i] = D[i * 4 + 3] / 255;
  const caja = (X, Y, w, q) => { for (let j = 0; j < N; j++) { let m = 0; for (let i = -w; i <= w; i++) m += X[j * (q ? 1 : N) + Math.max(0, i) * (q ? N : 1)]; for (let i = 0; i < N; i++) { Y[j * (q ? 1 : N) + i * (q ? N : 1)] = m / (w * 2 + 1); m += X[j * (q ? 1 : N) + Math.min(N - 1, i + w + 1) * (q ? N : 1)] - X[j * (q ? 1 : N) + Math.max(0, i - w) * (q ? N : 1)]; } } };
  const dif = (w) => { const X = A.slice(), Y = B; for (let k = 0; k < 2; k++) { caja(X, Y, w, false); caja(Y, X, w, true); } return X; }, f = dif(3), a = dif(9);
  for (let i = 0; i < N * N; i++) { const h = Math.min(1, f[i] * 0.72 + Math.max(0, 1 - a[i]) * f[i] * 0.5) * 255; D[i * 4] = D[i * 4 + 1] = D[i * 4 + 2] = Math.max(6, h); }
  g.putImageData(im, 0, 0);
  const t = new T.CanvasTexture(c);
  t.premultiplyAlpha = false;
  t.anisotropy = 4;
  return t;
}

export const matMancha = () => {
  const m = new T.MeshBasicMaterial({ map: manchas(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float forma; varying vec3 vPM, vNM;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv = uv * .5 + vec2(mod(forma, 2.), 1. - floor(forma * .5 + .01)) * .5;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvPM = mvPosition.xyz; vNM = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * vec3(0., 0., 1.));');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPM, vNM;')
      .replace('#include <map_fragment>', `vec4 tx = texture2D(map, vMapUv); float al = smoothstep(.32, .62, tx.a); if (al < .02) discard; diffuseColor.a = al;`)
      .replace('#include <opaque_fragment>', `
        float h = tx.r; vec3 Nn = normalize(vNM), sx = dFdx(vPM), sy = dFdy(vPM), r1 = cross(sy, Nn), r2 = cross(Nn, sx); float dt_ = dot(sx, r1);
        vec3 gr = sign(dt_) * (dFdx(h) * r1 + dFdy(h) * r2), n = normalize(abs(dt_) * Nn - gr * .03), v = normalize(vPM), R = reflect(v, n);
        vec3 U = (viewMatrix * vec4(0., 1., 0., 0.)).xyz, Ls = (viewMatrix * vec4(-.52, .74, .43, 0.)).xyz;
        float luz = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)), fr = .05 + .6 * pow(1. - max(0., dot(-v, n)), 4.);
        outgoingLight *= .62 + .3 * h + .28 * dot(n, U) * (1. - abs(dot(Nn, U)) * .6) + .1;
        outgoingLight += vec3(1., .97, .92) * luz * (pow(max(0., dot(R, Ls)), 40.) * 1.6 + smoothstep(.55, .95, dot(R, U)) * .34 + fr * .35);
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'mancha2';
  return m;
};

// Nube fina de pintura que se abre y se apaga
export class Niebla {
  constructor(n = 90) {
    const g = new T.BufferGeometry(), a = (k, e) => g.setAttribute(k, (this[k] = new T.BufferAttribute(new Float32Array(n * e), e)));
    a('position', 3); a('vel', 3); a('col', 3); a('dat', 2); // nacimiento, tamaño
    this.dat.array.fill(-99);
    this.n = n;
    this.i = 0;
    this.m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, px: { value: 800 } },
      vertexShader: `attribute vec3 vel, col; attribute vec2 dat; uniform float t, px; varying vec3 c; varying float a, g;
        void main(){ float v=(t-dat.x)/.75; a=v<0.||v>1.?0.:pow(1.-v,1.6)*.55; c=col; g=dat.x*7.; vec3 p=position+vel*(1.-exp(-v*4.))*.35-vec3(0.,v*v*.18,0.); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=a>0.?min(420.,px*dat.y*(.35+1.1*sqrt(max(v,0.)))/max(.3,-q.z)):0.; }`,
      fragmentShader: `varying vec3 c; varying float a, g;
        float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7))+g)*43758.5); } float r(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y); }
        void main(){ vec2 d=gl_PointCoord-.5; float k=smoothstep(.5,.05,length(d))*(.35+.9*r(gl_PointCoord*6.)*r(gl_PointCoord*13.+3.)); if(k*a<.004) discard; gl_FragColor=vec4(c,k*a); }` });
    this.o = new T.Points(g, this.m);
    this.o.frustumCulled = false;
    this.o.renderOrder = 8;
  }
  pon(p, n, c, tam = 0.7, q = 3) {
    for (let k = 0; k < q; k++) {
      const i = this.i, r = () => Math.random() - 0.5;
      this.position.setXYZ(i, p[0] + n.x * 0.08, p[1] + n.y * 0.08, p[2] + n.z * 0.08);
      this.vel.setXYZ(i, n.x * 1.3 + r() * 1.6, n.y * 1.3 + r() * 1.4 + 0.2, n.z * 1.3 + r() * 1.6);
      this.col.setXYZ(i, c.r, c.g, c.b);
      this.dat.setXY(i, this.m.uniforms.t.value, tam * (0.6 + Math.random() * 0.7));
      this.i = (i + 1) % this.n;
    }
    for (const a of [this.position, this.vel, this.col, this.dat]) a.needsUpdate = true;
  }
  paso(dt, px) { this.m.uniforms.t.value += dt; this.m.uniforms.px.value = px; }
}

// Motas que flotan alrededor de la cámara y se ven al cruzar la luz
export class Polvo {
  constructor(n = 190) {
    const g = new T.BufferGeometry(), p = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) p[i] = Math.random() * 12;
    g.setAttribute('position', new T.BufferAttribute(p, 3));
    this.m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { t: { value: 0 }, c: { value: new T.Vector3() }, luz: { value: new T.Color() }, px: { value: 800 } },
      vertexShader: `uniform float t, px; uniform vec3 c; varying float a; void main(){ vec3 s=vec3(sin(t*.3+position.y*3.),sin(t*.21+position.x*2.)*.6,cos(t*.26+position.z*3.))*.3+vec3(t*.12,-t*.03,t*.05); vec3 p=mod(position+s-c,12.)-6.; vec4 q=viewMatrix*vec4(p+c,1.); float d=-q.z; a=smoothstep(.35,1.2,d)*smoothstep(6.,3.,length(p))*(.5+.5*sin(t*1.3+position.x*40.)); gl_Position=projectionMatrix*q; gl_PointSize=clamp(px*.011/max(d,.2),1.,9.); }`,
      fragmentShader: `uniform vec3 luz; varying float a; void main(){ float k=smoothstep(.5,.1,length(gl_PointCoord-.5)); gl_FragColor=vec4(luz*k*a*.42,1.); }` });
    this.o = new T.Points(g, this.m);
    this.o.frustumCulled = false;
    this.o.renderOrder = 9;
  }
  paso(dt, cam, luz, px) { const u = this.m.uniforms; u.t.value += dt; u.c.value.copy(cam); u.luz.value.copy(luz); u.px.value = px; }
}
