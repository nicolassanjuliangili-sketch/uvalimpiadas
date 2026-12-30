// Detalle compartido del edificio. Se genera una vez, sin descargar imágenes ni volver a dibujar la escena.
import * as T from 'three';
import { PISO } from './mundo.js';

// Ruido periódico por octavas. R = nubes y desgaste, GB = relieve fino, A = grano.
let detalle;
function ruido() {
  if (detalle) return detalle;
  const n = 256, data = new Uint8Array(n * n * 4), campo = new Float32Array(n * n);
  let seed = 1985;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const curva = (v) => v * v * (3 - 2 * v);
  for (let l = 4, peso = 0.44; l <= n; l *= 2, peso *= 0.58) {
    const p = Float32Array.from({ length: l * l }, rnd);
    for (let y = 0; y < n; y++) {
      const v = (y * l) / n, j = Math.floor(v), a = curva(v - j);
      for (let x = 0; x < n; x++) {
        const u = (x * l) / n, i = Math.floor(u), b = curva(u - i);
        const k = (i + 1) % l, t = ((j + 1) % l) * l;
        const m = p[j * l + i] * (1 - b) + p[j * l + k] * b;
        campo[y * n + x] += (m * (1 - a) + (p[t + i] * (1 - b) + p[t + k] * b) * a) * peso;
      }
    }
  }
  for (let i = 0; i < campo.length; i++) {
    data[i * 4] = Math.min(255, campo[i] * 255);
    data[i * 4 + 1] = rnd() * 255;
    data[i * 4 + 2] = rnd() * 255;
    data[i * 4 + 3] = rnd() * 255;
  }
  detalle = new T.DataTexture(data, n, n);
  detalle.wrapS = detalle.wrapT = T.RepeatWrapping;
  detalle.magFilter = T.LinearFilter;
  detalle.minFilter = T.LinearMipmapLinearFilter;
  detalle.generateMipmaps = detalle.needsUpdate = true;
  return detalle;
}

// Un canal por planta. Las huellas de los muebles y las paredes se mezclan en la propia pasada del suelo.
export function contactos(W) {
  const c = document.createElement('canvas');
  c.width = 896;
  c.height = 1024;
  const g = c.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'lighter';
  g.scale(12.8, 12.8);
  g.translate(16, 78);
  const colores = ['#ff0000', '#00ff00', '#0000ff'];
  const sello = (f, x, z, w, d, a) => {
    if (!colores[f]) return;
    g.globalAlpha = a;
    g.fillStyle = colores[f];
    g.fillRect(x - w / 2, z - d / 2, w, d);
  };
  for (const [x, y, z, X, Y, Z] of W.cajas) {
    const f = Math.round(y / PISO);
    if (Math.abs(y - f * PISO) > 0.04 || Y - y < 0.22 || Math.min(X - x, Z - z) > 2.6) continue;
    const pared = Y - y > 1.65;
    for (const r of [0.055, 0.15, 0.29])
      sello(f, (x + X) / 2, (z + Z) / 2, X - x + 2 * r, Z - z + 2 * r, pared ? 0.19 : 0.064);
  }
  for (const o of W.objetos) {
    if (o.tipo !== 'silla' && o.tipo !== 'taburete' && o.tipo !== 'pupitre') continue;
    const f = Math.round(o.y / PISO), a = (o.w || 0.42) / 2 - 0.05, b = (o.d || 0.42) / 2 - 0.05;
    g.save();
    g.translate(o.x, o.z);
    g.rotate(-o.ry);
    sello(f, 0, 0, a * 2 + 0.32, b * 2 + 0.32, 0.14);
    for (const x of [-a, a]) for (const z of [-b, b]) sello(f, x, z, 0.16, 0.16, 0.55);
    g.restore();
  }
  const t = new T.CanvasTexture(c);
  t.flipY = false;
  return t;
}

const sol = 'vec3(-0.5198,0.7397,0.4298)';
const cabecera = `
  varying vec3 vW;
  varying vec3 vN;
  uniform sampler2D uDetalle;
  const vec3 sol = ${sol};
`;
function mundo(s) {
  s.uniforms.uDetalle = { value: ruido() };
  s.vertexShader = s.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vN;')
    .replace('#include <project_vertex>', `#include <project_vertex>
      vW = (modelMatrix * vec4(position,1.)).xyz;
      vN = mat3(modelMatrix) * normal;`);
}

// Color, relieve y aspereza salen de fotos (fotos.js); la luz, del mapa calculado con tools/luz.mjs.
// El mapa de luz no guarda dirección: fuera se usa la del sol y dentro la de los fluorescentes del techo.
// Las lámparas se reflejan en su posición de la planta, sin renderizar una segunda cámara.
const CIELO = `
  uniform sampler2D uCielo;
  vec3 cieloEn(vec3 d, float lod){
    float u = atan(d.x,-d.z)*.15915494 + ${(((214.19 + 129.6) / 360) % 1).toFixed(5)};
    float v = 1. - acos(clamp(d.y,-.09,1.))/1.68163;
    vec3 c = textureLod(uCielo, vec2(u,v), lod).rgb * 1.95;
    return c/(1.-.35*min(c,vec3(2.6)));
  }`;
export function superficie(m, k, brillo, mapas, relieve) {
  const suelo = ['terrazo', 'pista', 'limaSuelo', 'acera', 'extra'].includes(k);
  const pared = ['aula','blanco','piedra','hormigon','mosaico','mosaicoAzul','paves','pavesT','barro'].includes(k);
  const pista = k === 'pista' || k === 'extra';
  const metal = k === 'metal' || k === 'blancoMet';
  const espejo = k === 'espejo' || k === 'pantalla';
  m.customProgramCacheKey = () => 'real-' + [suelo, pared, pista, metal, espejo, k === 'techo', k === 'pavesT', m.transparent].map(Number).join('');
  m.onBeforeCompile = (s) => {
    mundo(s);
    Object.assign(s.uniforms, {
      uLamps: mapas.lamps, uBox: mapas.box, uContactos: mapas.contactos, uCielo: { value: mapas.cielo },
      uRel: { value: relieve.t }, uRk: { value: relieve.k }, uF0: { value: brillo },
    });
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\n' + cabecera + CIELO + `
        uniform sampler2D uContactos;
        uniform sampler2D uLamps;
        uniform sampler2D uRel;
        uniform vec4 uBox;
        uniform float uRk;
        uniform vec2 uF0;
      `)
      .replace('#include <opaque_fragment>', `
      {
        vec3 N = normalize(vN);
        vec3 E = cameraPosition - vW;
        float dist = length(E);
        vec3 V = E/dist;
        vec2 st = vec2(vW.x + vW.z * abs(N.x), vW.y + vW.z * abs(N.y));
        vec4 fino = texture2D(uDetalle,st * .54);
        float manchas = texture2D(uDetalle,st * .103).r - .5;
        float altura = mod(vW.y + .025,${PISO.toFixed(2)});
        float piso = floor((vW.y + .025) / ${PISO.toFixed(2)});
        vec3 rel = texture2D(uRel, vMapUv).rgb;
        // Base tangente a partir de la propia textura
        vec3 dpx = dFdx(vW), dpy = dFdy(vW);
        vec2 dux = dFdx(vMapUv), duy = dFdy(vMapUv);
        float det = dux.x*duy.y - duy.x*dux.y;
        vec3 TT = normalize((dpx*duy.y - dpy*dux.y)*sign(det)+1e-6), BB = normalize((dpy*dux.x - dpx*duy.x)*sign(det)+1e-6);
        vec2 r2 = (rel.xy*2.-1.)*uRk*(1.-smoothstep(9.,34.,dist)*.75);
        vec3 B = normalize(N + TT*r2.x + BB*r2.y);
        float aspera = clamp(rel.z + manchas*.16, .04, 1.);
        vec3 luz = lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
        float L = dot(luz, vec3(.23,.66,.11));
        // Patio y rampa a cielo abierto
        vec2 pb = vW.xz + N.xz*.45;
        vec2 bordes = smoothstep(vec2(0.,-56.2),vec2(.4,-55.8),pb)*(1.-smoothstep(vec2(36.4,-11.4),vec2(36.8,-11.),pb));
        float abierto = bordes.x*bordes.y;
        float dia = smoothstep(.72,2.25,L)*max(abierto,.35);
        vec3 clima = mix(mix(vec3(.93,.985,1.03),vec3(.80,.92,1.10),abierto),vec3(1.16,1.02,.85),dia);
        vec3 D = normalize(mix(vec3(0.,1.,0.)+N*.55+V*.25, mix(vec3(.1,1.,-.1)+N*.4,sol,dia), abierto));
        float sesgo = dot(B,D) - dot(N,D);
        outgoingLight *= clima * clamp(1. + sesgo*mix(1.5,2.1,dia), .25, 2.2);
        outgoingLight *= 1. + manchas*${pista ? '.30' : '.17'} + (fino.r-.5)*.08;
        ${pared ? `
          float pie = 1.-smoothstep(.0,.54 + manchas*.48,altura);
          float mancha = texture2D(uDetalle,st*vec2(.48,.054)).r;
          outgoingLight *= 1. - pie*(.16 + mancha*.30) - smoothstep(2.94,3.23,altura)*.12;
          outgoingLight *= 1. + (mancha-.5)*.18;
          aspera = min(1.,aspera + pie*.25);
        ` : ''}
        ${suelo ? `
          vec2 uvSuelo = (vW.xz + vec2(16.,78.)) / vec2(70.,80.);
          vec3 marcas = texture2D(uContactos,uvSuelo,1.1).rgb;
          float oclusion = piso < .5 ? marcas.r : (piso < 1.5 ? marcas.g : marcas.b);
          outgoingLight *= 1. - .8 * oclusion * max(0.,N.y);
        ` : ''}
        ${pista ? `
          // Charcos secándose: más oscuros y casi espejo
          float agua = smoothstep(.60,.68,texture2D(uDetalle,vW.xz*.043).r + fino.r*.10)*step(.5,N.y);
          outgoingLight *= 1.-agua*.42; aspera = mix(aspera,.05,agua); B = normalize(mix(B,N,agua*.93));
        ` : ''}
        vec3 R = reflect(-V,B);
        float f = 1.-clamp(dot(V,B),0.,1.);
        float suave = 1.-aspera;
        float fr = uF0.x + (max(suave,uF0.x)-uF0.x)*f*f*f*f*f;
        float alto = max(.01,R.y);
        // El fluorescente se refleja borroso y entero: con todo el relieve del terrazo salía a trozos
        vec3 Rl = ${suelo ? 'normalize(mix(reflect(-V,N),R,.22))' : 'R'};
        float t = max(0.,3.12-altura)/max(.01,Rl.y);
        vec2 q = (vW.xz + Rl.xz*t - uBox.xy)/uBox.zw;
        vec3 luces = texture2D(uLamps,vec2(q.x,1.-q.y),clamp(${suelo ? '1.9' : '.8'}+aspera*5.2+t*.17,0.,4.6)).rgb;
        float lampara = piso<.5 ? luces.r : (piso<1.5 ? luces.g : luces.b);
        vec3 dentro = vec3(1.,.96,.87)*lampara*(${suelo ? '4.6-aspera*3.4' : '6.4-aspera*4.2'})*(1.-smoothstep(8.,26.,t))*smoothstep(.02,.18,R.y);
        dentro += mix(vec3(.13,.14,.135),vec3(.42,.46,.46),smoothstep(-.2,.6,R.y))*min(1.3,L)*1.1;
        vec3 fuera = R.y>-.08 ? cieloEn(normalize(vec3(R.x,max(R.y,.02),R.z)),aspera*7.)*.95 : vec3(.2,.24,.2)*L;
        // Fachadas de enfrente: tapan el cielo rasante
        fuera = mix(vec3(.34,.33,.30)*min(1.2,L+.2),fuera,smoothstep(.16,.34,R.y));
        vec3 spec = mix(dentro,fuera,abierto);
        float destello = max(0.,dot(R,sol));
        float pot = exp2(2.+suave*9.);
        spec += vec3(1.,.86,.62)*dia*pow(destello,pot)*(pot*.012+.25)*3.2;
        outgoingLight = mix(outgoingLight, outgoingLight*${metal ? '.35' : '1.'}, 1.) + ${metal ? 'mix(vec3(1.),diffuseColor.rgb*1.4,.6)*' : ''}fr*uF0.y*spec*smoothstep(.02,.24,L);
      }
      #include <opaque_fragment>`);
  };
  return m;
}

// Vidrio: el reflejo del cielo aparece al mirar de lado. Se conserva la transparencia de las galerías.
export function cristal(ventana, mapas) {
  const m = new T.MeshBasicMaterial({ transparent: !ventana, depthWrite: ventana, side: T.DoubleSide });
  m.forceSinglePass = true;
  m.customProgramCacheKey = () => ventana ? 'ventanal3' : 'vidrio2';
  m.onBeforeCompile = (s) => {
    mundo(s);
    s.uniforms.uCielo = { value: mapas.cielo };
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + cabecera + CIELO)
      .replace('#include <opaque_fragment>', `
        vec3 V=normalize(vW-cameraPosition);
        vec3 N=normalize(vN); if(dot(N,V)>0.) N=-N;
        N=normalize(N+(texture2D(uDetalle,vec2(vW.x+vW.z,vW.y)*.13).rgb-.5)*.02);
        vec3 R=reflect(V,N);
        float f=1.-abs(dot(V,N));
        float fr=.05+.95*f*f*f*f*f;
        outgoingLight = cieloEn(normalize(vec3(R.x,abs(R.y),R.z)),1.5)*vec3(.9,1.,1.02);
        outgoingLight += vec3(1.,.86,.6)*pow(max(0.,dot(R,sol)),900.)*30.;
        float sucio=texture2D(uDetalle,vec2(vW.x+vW.z,vW.y)*.31).r;
        diffuseColor.a = clamp(fr + ${ventana ? '.20' : '.055'} + sucio*.05,0.,1.);
        outgoingLight = mix(vec3(.62,.72,.70)*.5,outgoingLight,clamp(fr/diffuseColor.a,0.,1.));
        ${ventana ? `
          // Vidrio al ácido con la luz de la calle detrás y sombras de ramas muy difuminadas
          float hv = fract(vW.y / 3.4) * 3.4, ramas = texture2D(uDetalle, vec2(vW.x + vW.z, vW.y) * .19).r * .6 + texture2D(uDetalle, vec2(vW.x + vW.z, vW.y) * .07 + .3).r * .4;
          vec3 dia = mix(vec3(.60, .74, .70), vec3(.93, 1., 1.06), smoothstep(1.7, 2.6, hv)) * (.72 + .55 * smoothstep(.3, .7, ramas));
          outgoingLight = dia * 1.12 + outgoingLight * fr * .5; diffuseColor.a = 1.;` : ''}
        #include <opaque_fragment>`);
  };
  return m;
}

// El cielo es una foto; el sol va aparte para que deslumbre de verdad
export function cielo(tex) {
  const dome = new T.Mesh(new T.SphereGeometry(380, 40, 24), new T.ShaderMaterial({
    uniforms: { uCielo: { value: tex }, uDetalle: { value: ruido() } },
    side: T.BackSide, depthWrite: false, toneMapped: false, fog: false,
    vertexShader: `
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }`,
    fragmentShader: `
      varying vec3 dir;
      ${CIELO}
      void main(){
        vec3 d=normalize(dir);
        vec3 c=cieloEn(d,0.)*vec3(1.06,1.03,1.02)*1.18;
        // El azul más profundo se aclara un poco, como en una cámara
        c+=vec3(.075,.12,.15)*(1.-smoothstep(.05,.75,dot(c,vec3(.333))));
        float s=max(0.,dot(d,${sol}));
        c=mix(c,vec3(1.05,1.02,.97),smoothstep(.16,.0,d.y)*.35);
        c+=vec3(1.,.82,.55)*(.10*pow(s,8.)+.6*pow(s,90.)+5.*pow(s,1400.))+vec3(60.,52.,38.)*smoothstep(.99985,.99994,s);
        gl_FragColor=vec4(c,1.);
      }`,
  }));
  dome.frustumCulled = false;
  dome.renderOrder = 20;
  return dome;
}
