// La tele de ¡Vaya guasa!: sala, rondas, votos y podio. Abre /guasa en el ordenador
import './tele.css';
import qrcode from 'qrcode-generator';
import { Net, store } from '../client/net.js'; import { audioOn, setMute, sfx, song } from '../client/audio.js';
import { RONDAS, RISAS, croqueta, cara, grande, retrato, bicho, cuelga, largo, esc } from './comun.js';

const EN = store.get('langtv') === 'en', L = (a, b) => EN ? b : a, LL = a => a[EN ? 1 : 0]; document.documentElement.lang = EN ? 'en' : 'es';
const app = document.getElementById('app'), vuela = document.getElementById('vuela'), off = document.getElementById('off'), pausa = document.getElementById('pausa'), ayuda = document.getElementById('ayuda');
const COLOR = { remata: '#ff8a1f', trola: '#ffd21f', pintura: '#8fb6ff', monstruo: '#7fd6ae', ultima: '#ff9cc8' };
let net, S = null, sala = store.get('guasa'), key = null, tos = [], pasos = [], mudo = !!store.get('gmudo'), voz = store.get('gvoz') !== false; setMute(mudo);
const P = id => S.players.find(p => p.id === id), F = (id, c) => cara(P(id), S.code, c), $ = s => app.querySelector(s), $$ = s => [...app.querySelectorAll(s)];
const guiones = s => esc(s).replace(/_{3,}/g, '<span class="hueco">&nbsp;</span>');

// ---------- Voz ----------
let vz = null; const busca = () => { const v = speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith(EN ? 'en' : 'es')); vz = v.find(v => /google/i.test(v.name) && /es-ES|en-GB/i.test(v.lang)) || v.find(v => /m[oó]nica|marisol|jorge|daniel/i.test(v.name)) || v.find(v => /es-ES|en-GB/i.test(v.lang)) || v[0] || null; };
if ('speechSynthesis' in window) { busca(); speechSynthesis.onvoiceschanged = busca; }
function di(t) { if (!voz || mudo || !('speechSynthesis' in window)) return; const u = new SpeechSynthesisUtterance(String(t).replace(/_{3,}/g, L('… lo que sea …', '… blank …')).slice(0, 200)); u.lang = EN ? 'en-GB' : 'es-ES'; if (vz) u.voice = vz; u.rate = 1.12; u.pitch = .85; u.onstart = () => document.body.classList.add('habla'); u.onend = u.onerror = () => { if (!speechSynthesis.pending) document.body.classList.remove('habla'); }; speechSynthesis.speak(u); }
const calla = () => { try { speechSynthesis.cancel(); } catch {} document.body.classList.remove('habla'); };

// ---------- Conexión ----------
async function abre() {
  if (sala) { try { const r = await fetch(`/api/r/${sala.code}/ws?g=1`); if (r.status === 404) sala = null; } catch {} }
  if (!sala) { try { const r = await fetch('/api/guasa', { method: 'POST' }); if (!r.ok) throw 0; sala = await r.json(); store.set('guasa', sala); } catch { app.innerHTML = `<div style="place-self:center;text-align:center"><h1>${L('No se ha podido abrir la sala', 'Couldn’t open the room')}</h1><p><button class="btn" onclick="location.reload()">${L('Reintentar', 'Try again')}</button></p></div>`; return; } }
  net = new Net(sala.code, `?g=1&host=${sala.token}`, m => {
    if (m.t === 'open') off.hidden = true; else if (m.t === 'down') { if (m.n > 1) off.hidden = false; if (m.n === 5) fetch(`/api/r/${sala.code}/ws?g=1`).then(r => { if (r.status === 404) { store.set('guasa', null); location.reload(); } }).catch(() => {}); }
    else if (m.t === 'guasa') { const nuevos = S ? m.players.filter(p => !p.bot && !S.players.some(q => q.id === p.id)).length : 0; S = m; if (nuevos) sfx('join'); render(); }
    else if (m.t === 'van') { if (S && m.key === S.key) { if (m.l.length > S.listos.length) sfx('uvita'); S.listos = m.l; marca(); } }
    else if (m.t === 'e') lanza(m);
  });
  try { navigator.wakeLock?.request('screen'); } catch {}
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) try { navigator.wakeLock?.request('screen'); } catch {} });
const cmd = (c, o = {}) => net.send({ t: 'cmd', c, ...o });
function lanza({ e, id }) { if (vuela.childElementCount > 50) return; const s = document.createElement('span'); s.innerHTML = `${RISAS[e]}<small>${esc(P(id)?.name || '')}</small>`; s.style.cssText = `left:${6 + Math.random() * 86}%;--x:${(Math.random() - .5) * 20}vw;--g:${(Math.random() - .5) * 60}deg`; vuela.append(s); setTimeout(() => s.remove(), 2900); }
function confeti() { const c = ['#ffd21f', '#e4312b', '#2b6fff', '#2fa84f', '#ff6fae', '#fff7e6']; for (let i = 0; i < 90; i++) { const s = document.createElement('i'); s.style.cssText = `left:${Math.random() * 100}%;background:${c[i % 6]};--x:${(Math.random() - .5) * 20}vw;animation-duration:${2.5 + Math.random() * 3}s;animation-delay:${Math.random() * 1.5}s`; vuela.append(s); setTimeout(() => s.remove(), 7200); } }

// ---------- Pantallas ----------
// pasos: [momento, qué hacer]. Cada uno ocurre una vez; con la pausa se recolocan
function agenda() { tos.forEach(clearTimeout); tos = []; if (S.pausa) return; for (const p of pasos) if (!p.ya) tos.push(setTimeout(() => { p.ya = 1; p[1](); }, Math.max(0, p[0]() - net.now()))); }
const en = (d, f) => pasos.push([() => S.desde + d, f]);
function render() {
  pausa.hidden = !S.pausa; if (S.pausa) { pausa.innerHTML = `${croqueta()}<h1>${L('Pausa', 'Paused')}</h1><p>${L('Pulsa P para seguir', 'Press P to carry on')}</p>`; calla(); }
  if (S.phase === 'sala') { if (key !== S.key) { key = S.key; pasos = []; calla(); document.body.dataset.g = ''; } song('lobby'); agenda(); return lobby(); }
  if (key === S.key) { agenda(); marca(); return; }
  key = S.key; pasos = []; calla(); document.body.dataset.g = S.phase === 'podio' ? '' : S.g; app.innerHTML = PANT[S.phase](); cuelga(app); marca(); agenda(); ayuda.hidden = false;
}
const qr = t => { const q = qrcode(0, 'M'); q.addData(t); q.make(); const n = q.getModuleCount(); let d = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`; return `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" shape-rendering="crispEdges"><path d="${d}" fill="#1b1512"/></svg>`; };
let vistos = new Set();
function lobby() {
  ayuda.hidden = true; const url = `${location.host}/g`, ps = [...S.players].sort((a, b) => a.n - b.n), n = ps.filter(p => p.on).length, J = S.set.juegos, mins = Math.round(J.reduce((s, g) => s + RONDAS[g].m, 0) * (.45 + Math.min(20, Math.max(4, n)) / 29));
  app.innerHTML = `<div class="sala"><div><div class="rotulo">${croqueta()}<h1>${L('¡Vaya guasa!', 'What a laugh!')}</h1></div><p class="lema">${L('Saca el móvil, di una barbaridad y que vote la sala.', 'Grab your phone, say something daft and let the room vote.')}</p>
    <div class="gente ${ps.length > 15 ? 'mil' : ''}">${ps.length ? ps.map(p => `<button data-id="${p.id}" class="${p.on ? '' : 'no'}" ${vistos.has(p.id) ? 'style="animation:none"' : ''} title="${L('Pulsa para sacar de la sala', 'Click to remove')}">${cara(p, S.code)}${esc(p.name)}</button>`).join('') : `<p>${L('Aquí irán saliendo las caras. Consejo: haceos la foto, que luego os la pintan.', 'Faces will pop up here. Tip: take the selfie, someone’s going to draw on it.')}</p>`}</div></div>
    <div><div class="entra">${qr(`${location.origin}/g?${S.code}`)}<p>${L('Escanea el código o entra en', 'Scan the code or go to')} ${esc(url)}<b>${S.code}</b></p></div>
    <div class="menu">${Object.entries(RONDAS).map(([g, r]) => `<button data-g="${g}" class="${J.includes(g) ? 'si' : ''}" style="--c:${COLOR[g]}" aria-pressed="${J.includes(g)}"><i>${J.includes(g) ? '✓' : ''}</i>${LL(r.n)}<small>${({ remata: L('Frases', 'One-liners'), trola: L('Mentiras', 'Lies'), pintura: L('Fotos', 'Photos'), monstruo: L('Dibujos', 'Drawings'), ultima: L('Final', 'Finale') })[g]}</small></button>`).join('')}</div>
    <div class="mando"><button class="btn go" ${n < 3 ? 'disabled' : ''}>${n < 3 ? L(`Faltan ${3 - n}`, `${3 - n} more needed`) : L(`Empezar, ${n} a jugar`, `Start with ${n}`)}</button></div>
    <div class="mando" style="margin-top:.7rem"><button class="btn op" data-a="bots">${L('Jugadores de prueba', 'Test players')}: ${S.set.bots}</button><button class="btn op" data-a="voz">${L('Voz', 'Voice')}: ${voz ? L('sí', 'on') : 'no'}</button><button class="btn op" data-a="lang">${EN ? 'Español' : 'English'}</button><small style="font-size:1.1rem;font-weight:800">≈ ${Math.max(2, mins)} min</small></div></div></div>`;
  vistos = new Set(ps.map(p => p.id));
  $('.go').onclick = () => { audioOn(); cmd('empieza'); }; $('.menu').onclick = e => { const b = e.target.closest('button'); if (!b) return; audioOn(); const g = b.dataset.g, j = J.includes(g) ? J.filter(x => x !== g) : [...J, g]; if (j.length) cmd('set', { juegos: j }); };
  $('.gente').onclick = e => { const b = e.target.closest('button'); if (b && !P(b.dataset.id)?.bot) { if (b.dataset.ok) cmd('echa', { id: b.dataset.id }); else { b.dataset.ok = 1; b.lastChild.textContent = L('¿Fuera?', 'Remove?'); setTimeout(() => S.phase === 'sala' && lobby(), 2500); } } };
  app.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { audioOn(); const a = b.dataset.a; if (a === 'bots') cmd('set', { bots: { 0: 3, 3: 7, 7: 12 }[S.set.bots] ?? 0 }); else if (a === 'voz') { voz = !voz; store.set('gvoz', voz); lobby(); if (voz) di(L('Hola, soy Doña Croqueta', 'Hello, I’m Lady Croquette')); } else { store.set('langtv', EN ? null : 'en'); location.reload(); } });
}
const cab = (t, peq = '') => `<div class="cab"><h2>${peq ? `<small>${peq}</small>` : ''}${t}</h2><div class="reloj"></div></div>`;
const fila = l => `<div class="fila">${l.map(id => `<div data-p="${id}">${F(id)}${esc(P(id)?.name || '')}</div>`).join('')}</div>`;
const marca = () => $$('[data-p]').forEach(d => { const ok = S.listos.includes(d.dataset.p); d.classList.toggle('ok', ok); });
const quien = o => `<div class="quien">${o.by.slice(0, 2).map(i => F(i)).join('')}<span>${o.by.length ? o.by.map(i => esc(P(i)?.name || '')).join(', ') : ''}${o.auto ? ` <small>${L('(en blanco)', '(blanked)')}</small>` : ''}</span><em>+${o.pts}</em></div><div class="vs">${o.vo.map((i, k) => F(i).replace('style="', `style="animation-delay:${k * .12}s;`)).join('')}</div>`;

const PANT = {
  intro() { const r = RONDAS[S.g]; song('resumen'); sfx('fin'); en(900, () => di(`${LL(r.n)}. ${LL(r.r)} ${LL(r.v)}`)); return `<div class="intro">${croqueta()}<div><small>${L('Ronda', 'Round')} ${S.ri + 1} ${L('de', 'of')} ${S.nr}</small><h1>${LL(r.n)}</h1><p>${LL(r.r)}</p></div></div>`; },
  escribe() {
    const T = { remata: [L('Remata tus dos frases', 'Finish your two lines'), L('Están en tu móvil. Lo primero que se te ocurra suele ser lo peor, o sea, lo mejor.', 'They’re on your phone. Your first idea is usually the worst, which is to say the best.')], pintura: [L('A pintarrajear', 'Get doodling'), L('En el móvil tienes la cara de alguien. Trátala con cariño. O no.', 'There’s a face on your phone. Be gentle. Or don’t.')], monstruo: S.paso ? [L('Ahora, dadle vida', 'Now bring it to life'), L('Mira el bicho que te ha tocado y contesta.', 'Look at your creature and answer.')] : [L('Dibuja tu trozo', 'Draw your bit'), L('Que llegue a las marcas de los bordes, para que encaje con los demás.', 'Reach the marks on the edges so it lines up with the rest.')] }[S.g];
    song(S.g === 'pintura' || S.g === 'monstruo' ? 'price' : 'trivia'); const reloj = S.until - S.desde; en(reloj - 10000, () => { if (S.phase === 'escribe') { song(S.g === 'pintura' || S.g === 'monstruo' ? 'price' : 'trivia', true); sfx('warn'); } });
    if (S.g === 'trola') { en(500, () => di(LL(S.p))); return `<div class="tajo">${cab('', L(`Dato ${S.paso + 1} de 3. Escribe una mentira que cuele`, `Fact ${S.paso + 1} of 3. Write a convincing lie`))}<div class="centro">${croqueta()}<h1>${guiones(LL(S.p))}</h1></div>${fila(S.faltan)}</div>`; }
    if (S.g === 'ultima') { en(500, () => di(LL(S.p))); return `<div class="tajo">${cab('', L('La misma para todo el mundo', 'The same one for everybody'))}<div class="centro">${croqueta()}<h1>${guiones(LL(S.p))}</h1></div>${fila(S.faltan)}</div>`; }
    en(400, () => di(T[0])); return `<div class="tajo">${cab('')}<div class="centro">${croqueta()}<div><h1>${T[0]}</h1><p>${T[1]}</p></div></div>${fila(S.faltan)}</div>`;
  },
  voto() {
    const D = S.d, t = LL(D.p); song(null); en(200, () => di(t));
    D.a.forEach((o, i) => pasos.push([() => S.d.rev[i], () => { $$('.carta')[i]?.classList.add('on'); sfx(D.tipo === 'trola' ? 'gate' : 'box'); if (typeof o.v === 'string' && D.tipo !== 'trola') di(o.v); }]));
    pasos.push([() => S.d.voteAt, () => { song('mates'); const h = $('.cab small'); if (h) h.textContent = D.tipo === 'ultima' ? L('Reparte tus tres votos en el móvil', 'Give out your three votes on your phone') : D.tipo === 'trola' ? L('¿Cuál es la verdad? Elige en el móvil', 'Which one is true? Pick on your phone') : L('¡Vota en el móvil!', 'Vote on your phone!'); sfx('go'); }]);
    return `<div class="duelo">${cab(guiones(t), D.tipo === 'trola' ? L('Una es verdad. El resto, trolas vuestras', 'One is true. The rest are your lies') : D.de > 1 ? `${D.n} ${L('de', 'of')} ${D.de}` : '&nbsp;')}${zona(D)}${fila(S.faltan)}</div>`;
  },
  revela() {
    const D = S.d, t = LL(D.p); song(null);
    if (D.tipo === 'trola') { D.orden.forEach((i, k) => { const o = D.a[i]; en(1200 + k * 3800, () => { const E = $('.escena'); E.innerHTML = `<div class="carta ${o.verdad ? 'verdad' : ''}">${esc(o.v)}</div><div class="caen">${o.vo.map((v, j) => `<div style="animation-delay:${.35 + j * .1}s">${F(v)}${esc(P(v)?.name || '')}</div>`).join('') || `<h2>${L('¡No ha picado nadie… en la verdad!', 'Nobody picked the truth!')}</h2>`}</div><div class="autor">${o.verdad ? L('¡Era la verdad!', 'That was the truth!') : o.by.length ? `${o.by.slice(0, 3).map(b => F(b)).join('')}${L('Trola de', 'A lie by')} ${o.by.map(b => esc(P(b)?.name || '')).join(L(' y ', ' and '))}` : L('Esta trola era mía', 'That lie was mine')}</div>`; di(o.v); sfx('drum'); }); en(1200 + k * 3800 + 1500, () => sfx(o.verdad ? 'fin' : 'hurt')); }); return `<div class="duelo">${cab(guiones(t), L('A ver quién ha picado', 'Let’s see who fell for it')).replace('class="reloj"', 'class="reloj" hidden')}<div class="escena"></div><div></div></div>`; }
    if (D.tipo === 'ultima') { const r = [...D.a].sort((a, b) => b.pts - a.pts).slice(0, 5); r.forEach((o, i) => en(800 + (r.length - 1 - i) * 1900, () => { $$('.lista .carta')[i]?.classList.add('on'); sfx(i ? 'box' : 'fin'); if (!i) { di(`${L('Y gana', 'And the winner is')}… ${o.v}`); confeti(); } })); return `<div class="duelo">${cab(guiones(t), L('Y la sala ha decidido', 'The room has decided'))}<div class="lista">${r.map((o, i) => `<div class="carta ${i ? '' : 'gana'}">${F(o.by[0])}<span>${esc(o.v)}<small>${esc(P(o.by[0])?.name || '')}</small></span><em>+${o.pts}</em></div>`).join('')}</div><div></div></div>`.replace('class="reloj"', 'class="reloj" hidden'); }
    const mx = Math.max(...D.a.map(o => o.vo.length)); en(900, () => { $('.duelo').classList.add('fin'); $$('.carta').forEach((c, i) => mx && D.a[i].vo.length === mx && c.classList.add('gana')); const pl = D.a.some(o => o.pleno); sfx(pl ? 'fin' : 'got'); if (pl) { confeti(); di(L('¡Pleno!', 'Clean sweep!')); } else if (!mx) di(L('Cero votos. Qué nivel.', 'Zero votes. Impressive.')); });
    return `<div class="duelo">${cab(guiones(t), '&nbsp;').replace('class="reloj"', 'class="reloj" hidden')}${zona(D, true)}<div></div></div>`;
  },
  marcador() {
    song('lobby'); const ps = [...S.players], n = ps.length, col = n > 8 ? 2 : 1, fil = Math.ceil(n / col), pon = l => l.forEach((p, i) => { const d = $(`[data-f="${p.id}"]`); d.style.transform = `translate(${col > 1 ? `calc(${Math.floor(i / fil)} * (100% + 1.4rem))` : 0}, calc(${i % fil} * var(--h)))`; d.querySelector('i').textContent = i + 1; });
    const antes = [...ps].sort((a, b) => (b.pts - b.gan) - (a.pts - a.gan)), ahora = [...ps].sort((a, b) => b.pts - a.pts); en(0, () => pon(antes)); en(2300, () => { pon(ahora); sfx('confeti'); di(`${L('En cabeza', 'In the lead')}, ${ahora[0].name}`); });
    return `<div class="duelo" style="grid-template-rows:auto 1fr">${cab(L('¿Cómo vamos?', 'How’s it going?')).replace('class="reloj"', 'class="reloj" hidden')}<div class="tabla" style="--h:${Math.min(5.4, 35 / fil)}rem">${antes.map(p => `<div data-f="${p.id}" style="width:${col > 1 ? 'calc(50% - .7rem)' : '100%'}"><i></i>${cara(p, S.code)}<span>${esc(p.name)}</span><b>${p.pts}</b><u>${p.gan ? '+' + p.gan : ''}</u></div>`).join('')}</div></div>`;
  },
  podio() {
    song('resumen'); const r = [...S.players].sort((a, b) => b.pts - a.pts), f = S.frases[0]; en(3300, () => { sfx('fin'); confeti(); if (r[0]) di(`${L('Y gana la noche', 'And tonight’s winner is')}… ${r[0].name}`); }); if (f) en(6500, () => di(`${L('Frase de la noche', 'Line of the night')}. ${LL(f.p)}… ${f.v}`));
    const caj = [[1, '62%', 1.2], [0, '88%', 2.4], [2, '42%', .3]].filter(([i]) => r[i]);
    setTimeout(() => { $('[data-o]')?.addEventListener('click', () => cmd('otra')); $('[data-s]')?.addEventListener('click', () => cmd('sala')); });
    return `<div class="podio"><div><h1>${L('¡Se acabó la guasa!', 'That’s all, folks!')}</h1><div class="cajones">${caj.map(([i, a, d]) => `<div style="animation-delay:${d}s">${cara(r[i], S.code)}${esc(r[i].name)}<div class="bl" style="--a:${parseFloat(a) * .17}rem">${i + 1}<small>${r[i].pts} ${L('puntos', 'points')}</small></div></div>`).join('')}</div></div>
      <div>${f ? `<div class="cita"><small>${L('Frase de la noche', 'Line of the night')}</small><p>${guiones(LL(f.p))}</p><b>${esc(f.v)}</b><span>${F(f.by)}${esc(P(f.by)?.name || '')}</span></div>` : ''}<div class="premios">${S.premios.slice(0, f ? 4 : 6).map((a, i) => `<div style="animation-delay:${5.5 + i * .6}s">${F(a.id)}<span><b>${esc(LL(a.t))}: ${esc(P(a.id)?.name || '')}</b>${esc(LL(a.w))}</span></div>`).join('')}</div><div class="mando"><button class="btn go" data-o>${L('Otra partida', 'Play again')}</button><button class="btn op" data-s>${L('Volver a la sala', 'Back to lobby')}</button></div></div></div>`;
  },
};
function zona(D, fin) {
  const on = fin ? ' on' : '', pie = o => fin ? quien(o) + (o.pleno ? `<div class="sello">${L('¡Pleno!', 'Clean sweep!')}</div>` : '') : '';
  if (D.tipo === 'foto') return `<div class="zona foto">${D.a.map(o => `<div class="carta${on}">${retrato(grande(P(D.modelo), S.code), o.v)}${pie(o)}</div>`).join('')}</div>`;
  if (D.tipo === 'adopta') return `<div class="zona adopta" style="--n:${D.a.length}">${D.a.map(o => `<div class="carta${on}"><div class="caja">${bicho(o.bicho)}</div>${pie(o)}</div>`).join('')}</div>`;
  const cs = D.a.map(o => `<div class="carta ${largo(o.v)}${on}"><span>${esc(o.v)}</span>${pie(o)}</div>`).join('');
  if (D.tipo === 'bicho') return `<div class="conbicho"><div class="caja">${bicho(D.bicho)}</div><div class="zona txt">${cs}</div></div>`;
  if (D.tipo === 'trola' || D.tipo === 'ultima') return `<div class="zona muchas" style="--n:${D.a.length > 12 ? 4 : D.a.length > 4 ? 3 : 2}">${cs}</div>`;
  return `<div class="zona txt">${cs}</div>`;
}
let seg = -1; setInterval(() => { const r = $('.reloj'); if (!r || !S || S.pausa) return; const v = S.phase === 'voto' && net.now() < S.d.voteAt, s = Math.max(0, Math.ceil((S.until - net.now()) / 1000)); r.textContent = v ? '' : s; r.classList.toggle('ya', !v && s <= 5); if (!v && s <= 5 && s !== seg && s > 0) sfx('beep'); seg = s; }, 200);

const acc = { sigue: () => cmd('sigue'), pausa: () => cmd('pausa'), mudo: () => { mudo = !mudo; store.set('gmudo', mudo || null); setMute(mudo); if (mudo) calla(); pintaAyuda(); }, full: () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(); } };
function pintaAyuda() { ayuda.innerHTML = [['sigue', L('Siguiente (→)', 'Next (→)')], ['pausa', L('Pausa (P)', 'Pause (P)')], ['mudo', mudo ? L('Con sonido (M)', 'Sound on (M)') : L('Sin sonido (M)', 'Mute (M)')], ['full', L('Pantalla completa (F)', 'Full screen (F)')]].map(([a, t]) => `<button data-a="${a}">${t}</button>`).join(''); } pintaAyuda();
ayuda.onclick = e => { const b = e.target.closest('button'); if (b) { acc[b.dataset.a](); b.blur(); } };
addEventListener('keydown', e => { const a = { ArrowRight: 'sigue', p: 'pausa', P: 'pausa', m: 'mudo', M: 'mudo', f: 'full', F: 'full' }[e.key]; if (a && !e.repeat && net) { audioOn(); acc[a](); } });
let tr; addEventListener('pointermove', () => { document.body.classList.add('raton'); clearTimeout(tr); tr = setTimeout(() => document.body.classList.remove('raton'), 2500); });
addEventListener('pointerdown', () => { audioOn(); if (S?.phase === 'sala') { song(null); song('lobby'); } });
off.textContent = L('Sin conexión. Reconectando…', 'Offline. Reconnecting…'); abre();
