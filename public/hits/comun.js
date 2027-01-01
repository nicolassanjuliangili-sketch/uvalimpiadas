// Lo que comparten la tele (tele.js) y el móvil (movil.js) de Uvahits
import { LISTA } from './canciones.js';
export const lee = (k, d = null) => { try { return JSON.parse(localStorage.getItem('uva:hits:' + k)) ?? d; } catch { return d; } };
export const guarda = (k, v) => { try { v == null ? localStorage.removeItem('uva:hits:' + k) : localStorage.setItem('uva:hits:' + k, JSON.stringify(v)); } catch {} };
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const DEC = { 195: '#e9d8b4', 196: '#f4b183', 197: '#f2c14e', 198: '#f59ac5', 199: '#8fd3c8', 200: '#9fc5f8', 201: '#c9b3f5', 202: '#c4e05a' };
export const carta = (n, cl = '') => { const c = LISTA[n]; return `<div class="carta ${cl}" style="--d:${DEC[c.y / 10 | 0]}"><b>${c.y}</b><span><small>${esc(c.t)}</small>${esc(c.a)}</span></div>`; };
export class Red {
  constructor(code, q, on) { Object.assign(this, { code, q, on, off: 0, n: 0 }); this.abre(); addEventListener('online', () => this.toca()); document.addEventListener('visibilitychange', () => { if (!document.hidden) this.toca(); }); setInterval(() => { if (this.ws?.readyState === 1) { if (Date.now() - this.ult > 13000) return this.cae(this.ws); this.ws.send('ping'); } }, 4000); }
  toca() { if (!this.muerta && (!this.ws || this.ws.readyState > 1 || Date.now() - this.ult > 9000)) { clearTimeout(this.re); this.cae(this.ws, true); this.abre(); } }
  abre() {
    const w = this.ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/api/hits/r/${this.code}/ws${this.q}`); this.ult = Date.now();
    w.onopen = () => { this.n = 0; this.ult = Date.now(); this.on({ t: 'abierta' }); };
    w.onmessage = (e) => { if (w !== this.ws) return; this.ult = Date.now(); if (e.data === 'pong') return; const m = JSON.parse(e.data); if (m.T) this.off = m.T - Date.now(); this.on(m); };
    w.onclose = () => this.cae(w);
  }
  cae(w, ya) { if (!w || w !== this.ws || w.caida) return; w.caida = true; try { w.close(); } catch {} if (this.muerta || ya) return; this.on({ t: 'cae', n: ++this.n }); this.re = setTimeout(() => this.abre(), Math.min(4000, 400 * this.n)); }
  manda(m) { if (this.ws?.readyState === 1) this.ws.send(JSON.stringify(m)); }
  ahora() { return Date.now() + this.off; }
}
export const despierta = async () => { try { await navigator.wakeLock?.request('screen'); } catch {} };
document.addEventListener('visibilitychange', () => { if (!document.hidden) despierta(); });
export const corte = (si, txt) => { const a = document.getElementById('aviso'); a.textContent = txt; a.hidden = !si; };
