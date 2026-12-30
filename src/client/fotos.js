// Fotos de los materiales realistas (public/real). Se ve un color liso hasta que cada una llega
import * as T from 'three';
export const V = 2;
const C = new Map(), L = new T.TextureLoader();
export const pendientes = [];
// Descarga por adelantado todo lo de la guerra de pintura, sin montar nada: queda en la caché del navegador
let bajando;
export const baja = () => navigator.connection?.saveData || (bajando ||= Promise.all(__REAL__.map((k) => fetch(`/real/${k}?${V}`).then((r) => r.blob()).catch(() => {}))));
export function foto(k, { rep = true, srgb = !k.endsWith('_n'), aniso = 6, mapping } = {}) {
  let t = C.get(k);
  if (t) return t;
  const c = document.createElement('canvas');
  c.width = c.height = 1;
  const g = c.getContext('2d');
  g.fillStyle = srgb ? '#8a8a86' : 'rgb(128,128,190)';
  g.fillRect(0, 0, 1, 1);
  t = new T.Texture(c);
  t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace;
  if (rep) t.wrapS = t.wrapT = T.RepeatWrapping;
  if (mapping) t.mapping = mapping;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  t.copias = [];
  C.set(k, t);
  pendientes.push(L.loadAsync(`/real/${k}.webp?${V}`).then((x) => { const L = [t, ...t.copias]; L.forEach((q) => q.dispose()); t.image = x.image; L.forEach((q) => (q.needsUpdate = true)); }).catch((e) => console.error('foto', k, e)));
  return t;
}
// La misma foto con otro tamaño de repetición: comparte la imagen
export function copia(k, rep) {
  const t = foto(k), c = t.clone();
  c.repeat.set(rep, rep);
  t.copias.push(c);
  c.needsUpdate = true;
  return c;
}
