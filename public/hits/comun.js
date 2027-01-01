// Lo que comparten la tele (tele.js) y el móvil (movil.js) de Uvahits
import { LISTA } from './canciones.js';
export const lee = (k, d = null) => { try { return JSON.parse(localStorage.getItem('uva:hits:' + k)) ?? d; } catch { return d; } };
export const guarda = (k, v) => { try { v == null ? localStorage.removeItem('uva:hits:' + k) : localStorage.setItem('uva:hits:' + k, JSON.stringify(v)); } catch {} };
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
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
// La estrella de Uvahits: para quien acierta artista, canción y año
const PUNTA = 'M50 5c3 0 5 2 6 5l9 20c1 2 2 3 5 3l22 3c6 1 8 7 4 11L79 63c-2 2-2 3-2 6l4 22c1 6-4 9-9 7L53 87c-2-1-4-1-6 0L28 98c-5 2-10-1-9-7l4-22c0-3 0-4-2-6L4 47c-4-4-2-10 4-11l22-3c3 0 4-1 5-3l9-20c1-3 3-5 6-5z';
export const ESTRELLA = `<svg class="est" viewBox="0 0 100 104" aria-hidden="true"><path d="${PUNTA}" fill="#f2c14e" stroke="#b0831c" stroke-width="4"/><path d="M25 45h22c1 9-3 15-11 15S25 54 25 45zM53 45h22c0 9-3 15-11 15s-12-6-11-15zM46 46h8v4h-8z" fill="#1b1512"/><path d="M30 48l6 0-5 7zM58 48l6 0-5 7z" fill="#fff4dc"/><path d="M36 69c8 8 20 8 28-1-1 12-7 16-14 16s-13-4-14-15z" fill="#a92619"/><path d="M36 69c8 7 20 7 28-1l-1 4c-8 6-18 6-26 1z" fill="#fff"/></svg>`;
// Cuánto ha subido o bajado en la clasificación
export const mueve = (n) => n ? `<i class="mv ${n > 0 ? 'up' : 'dw'}">${n > 0 ? '▲' : '▼'}${Math.abs(n)}</i>` : '<i class="mv"></i>';
export const clase = (d) => d === 'XQueipo Round' ? 'xq' : d ? 'mw' : '';
// La foto de cada uno; si aún no ha llegado, su inicial
export const cara = (code, p) => p.ph ? `<img class="cara" src="/api/hits/r/${code}/photo?id=${p.id}&v=${p.ph}" alt="">` : `<span class="cara">${esc([...p.name][0] || '?')}</span>`;
