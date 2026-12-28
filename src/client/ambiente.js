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
    if (Math.abs(y - f * PISO) > 0.04 || Y - y < 0.22 || Math.min(X - x, Z - z) > 2.2) continue;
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

// La intensidad del mapa de luz separa el cielo en sombra de la luz directa.
// Las lámparas se reflejan en su posición de la planta, sin renderizar una segunda cámara.
export function superficie(m, k, brillo, mapas) {
  const suelo = ['terrazo', 'pista', 'limaSuelo', 'acera', 'extra'].includes(k);
  const pared = ['aula','blanco','piedra','hormigon','mosaico','mosaicoAzul','paves','pavesT','barro'].includes(k);
  const baldosa = k.startsWith('mosaico') || k.startsWith('paves');
  const pista = k === 'pista' || k === 'extra';
  const reflejo = !!brillo;
  if (!suelo && !pared && !reflejo && k !== 'techo') return m;
  m.customProgramCacheKey = () => 'lisieux-' + [suelo, pared, baldosa, k.startsWith('paves'), pista, reflejo].map(Number).join('');
  m.onBeforeCompile = (s) => {
    mundo(s);
    Object.assign(s.uniforms, {
      uLamps: mapas.lamps, uBox: mapas.box, uContactos: mapas.contactos,
      uG: { value: new T.Vector2(...(brillo || [0, 0])) },
    });
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\n' + cabecera + `
        uniform sampler2D uContactos;
        uniform sampler2D uLamps;
        uniform vec4 uBox;
        uniform vec2 uG;
      `)
      .replace('#include <opaque_fragment>', `
      {
        vec3 N = normalize(vN);
        vec3 V = normalize(cameraPosition - vW);
        vec2 st = vec2(vW.x + vW.z * abs(N.x), vW.y + vW.z * abs(N.y));
        vec4 fino = texture2D(uDetalle,st * .54);
        float manchas = texture2D(uDetalle,st * .103).r - .5;
        float altura = mod(vW.y + .025,${PISO.toFixed(2)});
        float piso = floor((vW.y + .025) / ${PISO.toFixed(2)});
        vec3 luz = lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
        float L = dot(luz, vec3(.23,.66,.11));
        float dia = smoothstep(.72,2.25,L);
        vec3 clima = mix(vec3(.82,.92,1.065),vec3(1.13,1.015,.885),dia);
        float grano = fino.a - .5;
        outgoingLight *= clima * (1. + manchas * ${pista ? '.48' : '.21'} + (fino.r-.5)*.11 + grano*.087);
        ${pared ? `
          float pie = 1.-smoothstep(.0,.54 + manchas*.48,altura);
          float mancha = texture2D(uDetalle,st*vec2(.48,.054)).r;
          outgoingLight *= 1. - pie*(.14 + mancha*.28) - smoothstep(2.94,3.23,altura)*.095;
          outgoingLight *= 1. + (mancha-.5)*.16;
        ` : ''}
        ${suelo ? `
          vec2 uvSuelo = (vW.xz + vec2(16.,78.)) / vec2(70.,80.);
          vec3 marcas = texture2D(uContactos,uvSuelo,1.1).rgb;
          float oclusion = piso < .5 ? marcas.r : (piso < 1.5 ? marcas.g : marcas.b);
          outgoingLight *= 1. - .76 * oclusion * max(0.,N.y);
        ` : ''}
        ${pista ? `
          vec2 juntas = abs(fract(vW.xz / 4.8 + .5)-.5);
          float borde = min(juntas.x,juntas.y);
          outgoingLight *= .78 + .22 * smoothstep(.0005,.0018 + fwidth(borde),borde);
          outgoingLight *= .96 + .09 * smoothstep(.29,.64,fino.r+grano*.3);
        ` : ''}
        ${reflejo ? `
          vec2 relieve = (fino.gb - .5) * uG.y;
          ${baldosa ? `
            vec2 celda = fract(st * ${k.startsWith('paves') ? '5.' : '25.'})-.5;
            relieve += celda * smoothstep(.29,.465,abs(celda)) * .19 * (1.-smoothstep(1.,6.,length(cameraPosition-vW)));
          ` : ''}
          vec3 B = normalize(N + vec3(relieve.x,relieve.y,relieve.x+relieve.y));
          vec3 R = reflect(-V,B);
          float f = 1.-clamp(dot(V,N),0.,1.);
          float fr = uG.x + .46*f*f*f*f;
          float alto = max(.01,R.y);
          float t = max(0.,3.12-altura)/alto;
          vec2 q = (vW.xz + R.xz*t - uBox.xy)/uBox.zw;
          vec3 luces = texture2D(uLamps,vec2(q.x,1.-q.y),clamp(1.25+t*.15+uG.y*32.,0.,3.6)).rgb;
          float lampara = piso<.5 ? luces.r : (piso<1.5 ? luces.g : luces.b);
          vec3 spec = vec3(1.,.945,.81)*lampara*3.4*(1.-smoothstep(5.,19.,t))*smoothstep(.02,.18,R.y);
          spec += mix(vec3(.14,.155,.16),vec3(.46,.61,.8),smoothstep(.04,.55,R.y))*min(1.2,L);
          float destello = max(0.,dot(R,sol));
          spec += vec3(1.,.84,.58)*dia*(pow(destello,36.)*1.7 + pow(destello,210.)*4.);
          outgoingLight += fr*spec*smoothstep(.03,.24,L)*(.92+grano*.24);
        ` : ''}
      }
      #include <opaque_fragment>`);
  };
  return m;
}

// Vidrio: el reflejo del cielo aparece al mirar de lado. Se conserva la transparencia de las galerías.
export function cristal(ventana) {
  const m = new T.MeshBasicMaterial({ transparent: !ventana, depthWrite: ventana, side: T.DoubleSide });
  m.forceSinglePass = true;
  m.customProgramCacheKey = () => ventana ? 'ventanal' : 'vidrio';
  m.onBeforeCompile = (s) => {
    mundo(s);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + cabecera)
      .replace('#include <opaque_fragment>', `
        vec3 V=normalize(vW-cameraPosition);
        vec3 R=reflect(V,normalize(vN));
        float f=1.-abs(dot(V,normalize(vN)));
        float nube=texture2D(uDetalle,R.xz/(abs(R.y)+.24)*.22).r;
        vec3 cielo=mix(vec3(.16,.23,.26),vec3(.55,.79,1.06),smoothstep(-.07,.2,R.y));
        outgoingLight=cielo*(.75+nube*.46)+vec3(1.,.84,.58)*pow(max(0.,dot(R,sol)),65.)*2.;
        ${ventana ? 'outgoingLight += vec3(.46,.48,.44);' : 'diffuseColor.a=.105+.48*f*f*f;'}
        #include <opaque_fragment>`);
  };
  return m;
}

// Una bóveda sin costura, con el sol alineado con el de tools/luz.mjs. Se dibuja tras los opacos.
export function cielo() {
  const dome = new T.Mesh(new T.SphereGeometry(195, 32, 16), new T.ShaderMaterial({
    uniforms: { uDetalle: { value: ruido() } },
    side: T.BackSide, depthWrite: false, toneMapped: false,
    vertexShader: `
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }`,
    fragmentShader: `
      varying vec3 dir;
      uniform sampler2D uDetalle;
      void main(){
        vec3 d=normalize(dir);
        vec3 sol=normalize(${sol});
        float h=max(0.,d.y);
        float s=max(0.,dot(d,sol));
        vec2 st=d.xz/(.16+h)*.215;
        float base=texture2D(uDetalle,st).r;
        float borde=texture2D(uDetalle,st*3.46).r;
        float forma=base+.34*(borde-.5)+.12*(texture2D(uDetalle,st*11.).r-.5);
        float densidad=smoothstep(.45,.63,forma)*smoothstep(.01,.18,h);
        float sombra=texture2D(uDetalle,st+vec2(-.017,.014)).r;
        vec3 nube=mix(vec3(.34,.43,.54),vec3(1.,.955,.86),smoothstep(-.11,.12,forma-sombra+.04));
        vec3 fondo=mix(vec3(.94,.88,.77),vec3(.062,.249,.55),smoothstep(.0,.83,pow(h,.64)));
        vec3 c=mix(fondo,nube,densidad);
        c+=vec3(1.,.79,.5)*(.21*pow(s,5.)+.52*pow(s,44.)+1.6*pow(s,520.)+4.*smoothstep(.99980,.99996,s));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  }));
  dome.frustumCulled = false;
  dome.renderOrder = 20;
  return dome;
}
