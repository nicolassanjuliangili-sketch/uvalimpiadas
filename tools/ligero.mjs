// Aligera un modelo: quita lo que no se usa, reduce las fotos y comprime la forma
// npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp (en otra carpeta)
// node ligero.mjs entrada salida tamColor tamNormal [conMR]
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, dedup, weld, meshopt, textureCompress, resample } from '@gltf-transform/functions'; import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer'; import sharp from 'sharp';
await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const [, , a, b, tc, tn, mr] = process.argv; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const d = await io.read(a);
for (const m of d.getRoot().listMaterials()) { for (const e of m.listExtensions()) if (/specular|transmission|clearcoat|ior|volume/.test(e.extensionName)) m.setExtension(e.extensionName, null); if (!mr) m.setMetallicRoughnessTexture(null); m.setOcclusionTexture(null); if (!mr && m.getEmissiveTexture()) m.setEmissiveTexture(null); }
await d.transform(resample(), prune(), dedup(), weld());
const N = new Set(d.getRoot().listMaterials().map((m) => m.getNormalTexture()).filter(Boolean)), M = new Set(d.getRoot().listMaterials().map((m) => m.getMetallicRoughnessTexture()).filter(Boolean));
for (const t of d.getRoot().listTextures()) { const s = N.has(t) || M.has(t) ? +tn : +tc; const im = await sharp(t.getImage()).resize(s, s, { fit: 'inside', withoutEnlargement: true }).webp({ quality: N.has(t) ? 82 : M.has(t) ? 70 : 82, effort: 6, smartSubsample: true }).toBuffer(); t.setImage(new Uint8Array(im)).setMimeType('image/webp'); }
await d.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }));
await io.write(b, d);
