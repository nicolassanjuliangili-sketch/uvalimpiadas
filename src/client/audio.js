// Todo el sonido se sintetiza: ni archivos ni derechos
let C, out, music, muted = false, step = 0, next = 0, tm, mode = null, noiseB;
export function audioOn() {
  if (!C) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; C = new A(); out = C.createGain(); const cp = C.createDynamicsCompressor(); out.connect(cp).connect(C.destination); music = C.createGain(); music.gain.value = 0.32; music.connect(out);
    noiseB = C.createBuffer(1, C.sampleRate, C.sampleRate); const d = noiseB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  if (C.state !== 'running') C.resume().catch(() => {});
}
export const setMute = m => { muted = m; if (out) out.gain.value = m ? 0 : 1; };
export const isMuted = () => muted;
const f = n => 440 * 2 ** ((n - 69) / 12);
function tone(fr, t, len, type = 'square', vol = 0.12, to = null, dst = out) { const o = C.createOscillator(), g = C.createGain(); o.type = type; o.frequency.setValueAtTime(fr, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0008, t + len); o.connect(g).connect(dst); o.start(t); o.stop(t + len + 0.02); }
function noise(t, len, vol = 0.2, fc = 3000, type = 'highpass', dst = out) { const s = C.createBufferSource(), g = C.createGain(), q = C.createBiquadFilter(); s.buffer = noiseB; q.type = type; q.frequency.value = fc; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + len); s.connect(q).connect(g).connect(dst); s.start(t, Math.random() * 0.5); s.stop(t + len); }
export function sfx(n) {
  if (!C || muted || C.state !== 'running') return; const t = C.currentTime + 0.005;
  ({
    beep: () => tone(440, t, 0.22, 'square', 0.16), go: () => { tone(880, t, 0.6, 'square', 0.16); tone(1318, t, 0.6, 'triangle', 0.16); },
    box: () => [76, 79, 84].forEach((k, i) => tone(f(k), t + i * 0.05, 0.12, 'square', 0.07)), got: () => [72, 84].forEach((k, i) => tone(f(k), t + i * 0.09, 0.2, 'triangle', 0.2)),
    pad: () => { tone(220, t, 0.4, 'sawtooth', 0.12, 900); noise(t, 0.35, 0.12, 1200); }, mini: () => { tone(330, t, 0.25, 'sawtooth', 0.09, 990); noise(t, 0.2, 0.08, 2000); },
    cava: () => { tone(160, t, 0.08, 'sine', 0.5, 700); noise(t + 0.04, 0.5, 0.18, 4000); }, wall: () => { tone(110, t, 0.16, 'square', 0.18, 50); noise(t, 0.12, 0.2, 500, 'lowpass'); },
    hurt: () => { [70, 66, 62, 57].forEach((k, i) => tone(f(k), t + i * 0.09, 0.14, 'sawtooth', 0.12)); noise(t, 0.2, 0.2, 800, 'lowpass'); }, block: () => { tone(1200, t, 0.25, 'sine', 0.2, 2400); },
    uva: () => tone(900, t, 0.35, 'triangle', 0.2, 250), warn: () => { tone(1046, t, 0.09, 'square', 0.12); tone(1046, t + 0.14, 0.09, 'square', 0.12); }, trap: () => tone(200, t, 0.18, 'sine', 0.35, 70),
    confeti: () => { noise(t, 0.6, 0.2, 2500); [84, 88, 91].forEach((k, i) => tone(f(k), t + i * 0.06, 0.2, 'triangle', 0.1)); }, campana: () => [1, 2.01, 2.99, 4.2].forEach((m, i) => tone(220 * m, t, 2.2 / (i + 1), 'sine', 0.3 / (i + 1))),
    cohete: () => { tone(120, t, 1.2, 'sawtooth', 0.16, 700); noise(t, 1.2, 0.18, 900); }, lap: () => [79, 83, 86].forEach((k, i) => tone(f(k), t + i * 0.08, 0.2, 'square', 0.09)),
    spark1: () => tone(1400, t, 0.08, 'square', 0.05), spark2: () => tone(2000, t, 0.1, 'square', 0.06), join: () => { tone(f(72 + Math.floor(Math.random() * 5) * 2), t, 0.14, 'triangle', 0.25); tone(f(84), t + 0.08, 0.16, 'triangle', 0.18); },
    flap: () => tone(300, t, 0.1, 'triangle', 0.16, 560), gate: () => tone(988, t, 0.07, 'square', 0.035), uvita: () => { tone(1046, t, 0.07, 'square', 0.07); tone(1568, t + 0.06, 0.12, 'square', 0.07); }, puff: () => noise(t, 0.16, 0.12, 900, 'bandpass'), wind: () => { noise(t, 1.9, 0.26, 700, 'bandpass'); tone(260, t, 1.6, 'sine', 0.07, 520); },
    fin: () => [67, 72, 76, 79, 84].forEach((k, i) => tone(f(k), t + i * 0.1, i === 4 ? 0.7 : 0.14, 'square', 0.1)), drum: () => { for (let i = 0; i < 22; i++) noise(t + i * 0.055, 0.05, 0.04 + i * 0.008, 900, 'bandpass'); noise(t + 1.25, 0.9, 0.35, 5000); },
    paint: () => { noise(t, 0.05, 0.3, 700, 'lowpass'); noise(t, 0.13, 0.12, 3200, 'highpass'); tone(170, t, 0.07, 'square', 0.07, 60); noise(t + 0.055, 0.03, 0.05, 2400, 'bandpass'); }, paintfar: () => tone(360, t, 0.07, 'triangle', 0.035, 150), reload: () => { tone(180, t, 0.09, 'square', 0.05, 240); tone(240, t + 0.5, 0.1, 'square', 0.05, 320); },
    salto: () => tone(330, t, 0.16, 'triangle', 0.17, 700), desliza: () => noise(t, 0.3, 0.13, 1500, 'bandpass'), lado: () => noise(t, 0.09, 0.06, 2600, 'bandpass'), giro: () => { noise(t, 0.28, 0.13, 1900, 'bandpass'); tone(520, t, 0.16, 'triangle', 0.1, 880); },
    cascabel: () => { const k = f(88 + [0, 2, 4, 7, 9][sfx.n = ((sfx.n || 0) + 1) % 5]); tone(k, t, 0.16, 'sine', 0.09); tone(k * 2.76, t, 0.09, 'sine', 0.035); }, estampa: () => { tone(150, t, 0.22, 'square', 0.2, 45); noise(t, 0.35, 0.3, 700, 'lowpass'); [72, 67, 60].forEach((k, i) => tone(f(k), t + 0.12 + i * 0.09, 0.13, 'triangle', 0.14)); }, tropiezo: () => { tone(190, t, 0.13, 'square', 0.14, 90); noise(t, 0.12, 0.14, 700, 'lowpass'); },
    trineo: () => { [76, 79, 84, 88, 91].forEach((k, i) => { tone(f(k), t + i * 0.06, 0.24, 'triangle', 0.13); tone(f(k + 12), t + i * 0.06, 0.12, 'sine', 0.06); }); noise(t, 0.9, 0.14, 5200); }, regalo: () => [79, 83, 86, 91].forEach((k, i) => tone(f(k), t + i * 0.055, 0.17, 'triangle', 0.13)), tio: () => { for (let i = 0; i < 3; i++) tone(95, t + i * 0.13, 0.11, 'sine', 0.4, 55); },
    boom: () => { noise(t, 0.9, 0.35, 260, 'lowpass'); noise(t + 0.1, 0.7, 0.07, 5000); },
  }[n] || (() => {}))();
}
// Música: dos patrones originales, sala y carrera
const SONG = {
  lobby: { bpm: 112, ch: [[60, 64, 67], [57, 60, 64], [65, 69, 72], [55, 59, 62]], mel: [0, -1, 2, -1, 1, -1, 2, 3, -1, 2, -1, 1, 0, -1, -1, -1], bass: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0] },
  fly: { bpm: 138, ch: [[62, 66, 69], [59, 62, 66], [55, 59, 62], [57, 61, 64]], mel: [2, -1, 1, 2, -1, 3, -1, 2, 1, -1, 2, -1, 0, 1, 2, -1], bass: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1] },
  geo: { bpm: 96, ch: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], mel: [0, -1, -1, 2, -1, -1, 1, -1, -1, 3, -1, -1, 2, -1, -1, -1], bass: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0] },
  price: { bpm: 124, ch: [[60, 64, 67], [65, 69, 72], [62, 65, 69], [67, 71, 74]], mel: [0, -1, 1, 2, -1, 1, -1, 3, -1, 2, 1, -1, 2, -1, -1, 1], bass: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0] },
  trivia: { bpm: 118, ch: [[57, 60, 64], [62, 65, 69], [55, 59, 62], [60, 64, 67]], mel: [0, -1, 2, -1, -1, 1, -1, 2, -1, 3, -1, -1, 2, -1, 1, -1], bass: [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0] },
  mates: { bpm: 152, ch: [[60, 64, 67], [60, 64, 67], [65, 69, 72], [67, 71, 74]], mel: [0, 1, 2, -1, 2, 1, 0, -1, 1, 2, 3, -1, 2, -1, 1, -1], bass: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1] },
  paint: { bpm: 146, ch: [[52, 55, 59], [52, 55, 59], [48, 52, 55], [50, 54, 57]], mel: [0, -1, 0, 2, -1, 1, 0, -1, 3, -1, 2, 1, -1, 0, -1, 1], bass: [1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0] },
  tio: { bpm: 176, bells: true, ch: [[60, 64, 67], [60, 64, 67], [60, 64, 67], [60, 64, 67], [65, 69, 72], [60, 64, 67], [62, 66, 69], [55, 59, 62], [60, 64, 67], [60, 64, 67], [60, 64, 67], [60, 64, 67], [65, 69, 72], [60, 64, 67], [55, 59, 62], [60, 64, 67]], bass: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
    tune: '76 76 76 - 76 76 76 - 76 79 72 74 76 - - - 77 77 77 77 77 76 76 76 76 74 74 76 74 - 79 - 76 76 76 - 76 76 76 - 76 79 72 74 76 - - - 77 77 77 77 77 76 76 76 79 79 77 74 72 - - -'.split(' ').map(Number) },
  guerra: { bpm: 92, ch: [[40, 47, 52], [40, 47, 52], [36, 43, 48], [38, 45, 50]], mel: [0, -1, -1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 2, -1, 1, -1], bass: [1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1] },
  resumen: { bpm: 122, ch: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]], mel: [2, -1, 1, -1, 3, -1, 2, 1, -1, 2, -1, 3, -1, 1, 0, -1], bass: [1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1] },
  race: { bpm: 158, ch: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]], mel: [0, 1, 2, -1, 3, -1, 2, 1, 2, -1, 1, 0, 1, 2, 1, -1], bass: [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0] },
};
export function song(n, fast = false) {
  if (mode === n) { song.k = fast ? 1.14 : 1; return; } mode = n; song.k = 1; clearInterval(tm); if (!n || !C) { if (!C) mode = null; return; } step = 0; next = C.currentTime + 0.1;
  tm = setInterval(() => { if (C.state !== 'running') { next = C.currentTime + 0.1; return; } if (next < C.currentTime - 0.3) next = C.currentTime + 0.05; const S = SONG[mode]; if (!S) return;
    while (next < C.currentTime + 0.18) { const d = 60 / S.bpm / 4 / song.k, i = step % 16, bar = Math.floor(step / 16), ch = S.ch[bar % S.ch.length], t = next;
      if (S.bass[i]) tone(f(ch[0] - 24 + (i % 8 === 7 ? 7 : 0)), t, d * 1.7, 'triangle', 0.42, null, music);
      if (S.tune) { const n = i % 4 ? 0 : S.tune[(bar % 16) * 4 + i / 4]; if (n) { tone(f(n), t, d * 3.4, 'triangle', 0.26, null, music); tone(f(n + 12), t, d * 2.2, 'sine', 0.09, null, music); } if (S.bells && i % 2 === 0) noise(t, 0.045, i % 4 ? 0.1 : 0.2, 9000, 'highpass', music); }
      const m = S.tune ? -1 : S.mel[(i + (bar % 4 === 3 ? 3 : 0)) % 16]; if (m >= 0 && bar % 8 !== 7) tone(f((ch[m % 3] + (m > 2 ? 12 : 0)) + 12), t, d * 1.5, 'square', 0.1, null, music);
      if (i % 4 === 2) ch.forEach(n => tone(f(n), t, d * 1.1, 'sawtooth', 0.035, null, music));
      if (i % 8 === 0) tone(120, t, 0.13, 'sine', 0.6, 42, music); if (i % 8 === 4) noise(t, 0.12, 0.22, 1800, 'highpass', music); if (i % 2 === 0) noise(t, 0.03, 0.08, 8000, 'highpass', music);
      step++; next += d; } }, 60);
}
