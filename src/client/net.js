// WebSocket con reconexión y reloj sincronizado con el servidor
export class Net {
  constructor(code, query, on) { Object.assign(this, { code, query, on, off: 0, rtt: 1e9, tries: 0, dead: false }); this.open(); 
    addEventListener('visibilitychange', () => { if (!document.hidden) this.poke(); }); addEventListener('online', () => this.poke()); }
  now() { return Date.now() + this.off; }
  poke() { if (this.dead) return; if (!this.ws || this.ws.readyState > 1) { clearTimeout(this.re); this.open(); } else { this.last = Date.now(); this.sync(); } }
  open() {
    if (this.ws && this.ws.readyState < 2) return;
    const ws = this.ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/api/r/${this.code}/ws${this.query || ''}`);
    ws.onopen = () => { this.tries = 0; this.last = Date.now(); this.rtt = 1e9; this.sync(); setTimeout(() => this.sync(), 300); setTimeout(() => this.sync(), 900); this.on({ t: 'open' });
      clearInterval(this.hb); this.hb = setInterval(() => { if (Date.now() - this.last > 14000) { ws.close(); this.down(ws); } else if (ws.readyState === 1) ws.send('ping'); if (Math.random() < 0.2) this.sync(); }, 4000); };
    ws.onmessage = e => { this.last = Date.now(); if (e.data === 'pong') return; const m = JSON.parse(e.data);
      if (m.t === 'c') { const rtt = Date.now() - m.a; if (rtt < this.rtt * 1.2) { this.rtt = Math.min(this.rtt, rtt); this.off = m.T + rtt / 2 - Date.now(); } return; }
      if (m.T && this.rtt === 1e9) this.off = m.T - Date.now(); this.on(m); };
    ws.onclose = () => this.down(ws);
  }
  down(ws) { if (ws !== this.ws || ws.isDown) return; ws.isDown = true; clearInterval(this.hb); if (this.dead) return; this.on({ t: 'down', n: ++this.tries }); this.re = setTimeout(() => this.open(), Math.min(4000, 300 * this.tries)); }
  sync() { this.send({ t: 'c', a: Date.now() }); }
  send(m) { if (this.ws && this.ws.readyState === 1) { this.ws.send(JSON.stringify(m)); return true; } return false; }
}
export const store = { get(k) { try { return JSON.parse(localStorage.getItem('uva:' + k)); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem('uva:' + k) : localStorage.setItem('uva:' + k, JSON.stringify(v)); } catch {} } };
