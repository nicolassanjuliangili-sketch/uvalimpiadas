// Visor de fotos en 360°: un solo rectángulo y un sombreador, sin 3D pesado
import { photoURL } from '../shared/geo.js';
const cache = new Map(), wait = ms => new Promise(r => setTimeout(r, ms));
// Primero por nuestra web (con caché); si falla, directa de Wikimedia
async function get(k, w) { for (let n = 0; n < 4; n++) { try { const r = await fetch(n % 2 ? photoURL(k, w) : `/api/geo/${k}/${w}`); if (r.ok) return await createImageBitmap(await r.blob()); } catch {} await wait(500 * n); } throw Error('foto'); }
export function photo(k, w) { const id = k + w; if (!cache.has(id)) { const p = get(k, w); p.catch(() => cache.delete(id)); cache.set(id, p); } return cache.get(id); }
export function forget(keep = []) { for (const [id, p] of cache) if (!keep.some(k => id.startsWith(k))) { cache.delete(id); p.then(b => b.close?.(), () => {}); } }
const FS = `#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform sampler2D t;uniform vec4 v;uniform float a;
void main(){vec3 d=normalize(vec3(p.x*v.w*v.z,p.y*v.z,-1.));float c=cos(v.y),s=sin(v.y);d=vec3(d.x,d.y*c-d.z*s,d.y*s+d.z*c);float l=atan(d.x,-d.z)+v.x;o=vec4(texture(t,vec2(l*.15915494+.5,.5-asin(clamp(d.y,-1.,1.))*.31830989)).rgb*a,1.);}`;
export class Pano {
  constructor(cv, { fov = 74, spin = 0, touch = true, onLook } = {}) {
    Object.assign(this, { cv, fov, spin, yaw: 0, pitch: 0, vy: 0, vp: 0, a: 0, ready: false, dirty: true, onLook }); const g = this.g = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!g) return;
    const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); return x; }, P = g.createProgram(); g.attachShader(P, sh(g.VERTEX_SHADER, '#version 300 es\nout vec2 p;void main(){p=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(p,0.,1.);}')); g.attachShader(P, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(P); g.useProgram(P);
    this.uv = g.getUniformLocation(P, 'v'); this.ua = g.getUniformLocation(P, 'a'); this.max = g.getParameter(g.MAX_TEXTURE_SIZE); const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); for (const [k, v] of [[g.TEXTURE_WRAP_S, g.REPEAT], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, v);
    if (touch) this.touch();
  }
  // Carga ligera primero y luego la nítida, sin cortar lo que se está viendo
  async show(k, yaw = 0, big = 0) {
    this.k = k; this.ready = false; this.a = 0; this.yaw = yaw; this.pitch = 0; this.vy = this.vp = 0; this.dirty = true; if (!this.g) return;
    for (const w of big ? [1920, 3840, 0] : [1920, 3840]) { try { const b = await photo(k, w); if (this.k !== k || this.dead) return; if (b.width > this.max) return; const g = this.g; g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, b); this.ready = true; this.dirty = true; } catch { if (this.k !== k) return; } }
  }
  touch() {
    const c = this.cv, pt = new Map(); let pin = 0, lt = 0; const f = () => 2 * Math.tan(this.fov * Math.PI / 360) / c.clientHeight;
    c.addEventListener('pointerdown', e => { try { c.setPointerCapture(e.pointerId); } catch {} pt.set(e.pointerId, [e.clientX, e.clientY]); pin = 0; this.held = true; this.vy = this.vp = 0; });
    c.addEventListener('pointermove', e => { const q = pt.get(e.pointerId); if (!q) return; const n = performance.now(), dt = Math.max(.008, (n - lt) / 1000); lt = n; const k = f() / pt.size, dx = (e.clientX - q[0]) * k, dy = (e.clientY - q[1]) * k; this.turn(-dx, dy); if (pt.size === 1) { this.vy = this.vy * .5 - dx / dt * .5; this.vp = this.vp * .5 + dy / dt * .5; } pt.set(e.pointerId, [e.clientX, e.clientY]); if (pt.size === 2) { const [a, b] = [...pt.values()], D = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pin) this.zoom(pin / D); pin = D; } this.spin = 0; this.onLook?.(); });
    const up = e => { pt.delete(e.pointerId); pin = 0; if (!pt.size) { this.held = false; if (performance.now() - lt > 80) this.vy = this.vp = 0; } }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('wheel', e => { e.preventDefault(); this.zoom(1 + Math.sign(e.deltaY) * .08); }, { passive: false });
  }
  zoom(k) { this.fov = Math.max(28, Math.min(100, this.fov * k)); this.dirty = true; }
  turn(y, p) { this.yaw += y; this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch + p)); this.dirty = true; }
  frame(dt) {
    const g = this.g, c = this.cv; if (!g) return; const r = Math.min(2, devicePixelRatio || 1), W = Math.round(c.clientWidth * r), H = Math.round(c.clientHeight * r); if (!W || !H) return; if (c.width !== W || c.height !== H) { c.width = W; c.height = H; this.dirty = true; }
    if (!this.held && (Math.abs(this.vy) + Math.abs(this.vp) > .01)) { this.turn(this.vy * dt, this.vp * dt); const d = Math.exp(-dt * 4.5); this.vy *= d; this.vp *= d; } if (this.spin) { this.yaw += this.spin * dt; this.dirty = true; } if (this.ready && this.a < 1) { this.a = Math.min(1, this.a + dt * 3); this.dirty = true; } if (!this.ready && this.a) { this.a = 0; this.dirty = true; }
    if (!this.dirty) return; this.dirty = false; g.viewport(0, 0, W, H); g.uniform4f(this.uv, this.yaw, this.pitch, Math.tan(this.fov * Math.PI / 360), W / H); g.uniform1f(this.ua, this.a); g.drawArrays(g.TRIANGLES, 0, 3);
  }
  dispose() { this.dead = true; this.g?.getExtension('WEBGL_lose_context')?.loseContext(); }
}
