// Modelos y dibujos de la Avenida de las Uvas (public/kart). Se descargan una vez y se comparten entre carreras
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const V = 1, C = {}, L = new THREE.TextureLoader(), ruta = (k) => `/kart/${k}?${V}`;
const NOMBRES = ['cielo.webp', 'calzada.webp', 'calzada_n.webp', 'acera.webp', 'acera_n.webp', 'cesped.webp', 'hojas.webp', 'matas.webp', 'kart.glb', 'kart2.glb', 'casaA.glb', 'casaB.glb', 'publico.glb', 'torre.glb'];
// Deja los archivos en la caché del navegador mientras la gente espera en la sala
let bajando;
export const bajaKarts = () => navigator.connection?.saveData || (bajando ||= Promise.all(NOMBRES.map((k) => fetch(ruta(k)).then((r) => r.blob()).catch(() => {}))));

// Mientras llega cada dibujo se ve su color medio (o nada, si es una hoja recortada)
const PROVISIONAL = { calzada: '#767c90', acera: '#efd9b4', cesped: '#5fbf43' };
export function mapa(k, { srgb = !k.endsWith('_n'), rep = true, aniso = 8 } = {}) {
  if (C[k]) return C[k];
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = c.height = 1;
  if (!srgb || PROVISIONAL[k]) { g.fillStyle = srgb ? PROVISIONAL[k] : 'rgb(128,128,255)'; g.fillRect(0, 0, 1, 1); }
  const t = (C[k] = new THREE.Texture(c));
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  t.llega = L.loadAsync(ruta(k + '.webp')).then((x) => { t.dispose(); t.image = x.image; t.needsUpdate = true; }).catch((e) => console.error('mapa', k, e));
  return t;
}
export const cielo = () => (C.cieloP ||= L.loadAsync(ruta('cielo.webp')).then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; }));

// Devuelve la malla ya colocada en su sitio, con números normales en vez de comprimidos
export const malla = (k) => (C['m:' + k] ||= new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(ruta(k + '.glb')).then((g) => {
  g.scene.updateMatrixWorld(true);
  let m;
  g.scene.traverse((o) => o.isMesh && (m ||= o));
  const geo = new THREE.BufferGeometry();
  for (const n of ['position', 'normal', 'uv']) {
    const a = m.geometry.attributes[n], s = a.itemSize, o = new Float32Array(a.count * s);
    for (let i = 0; i < a.count; i++) for (let j = 0; j < s; j++) o[i * s + j] = a.getComponent(i, j);
    geo.setAttribute(n, new THREE.BufferAttribute(o, s));
  }
  geo.setIndex(m.geometry.index);
  geo.applyMatrix4(m.matrixWorld);
  geo.normalizeNormals();
  for (const t of [m.material.map, m.material.roughnessMap]) if (t) t.anisotropy = 6;
  return { geo, map: m.material.map, mr: m.material.roughnessMap, nor: m.material.normalMap };
}).catch((e) => (console.error('malla', k, e), null)));
