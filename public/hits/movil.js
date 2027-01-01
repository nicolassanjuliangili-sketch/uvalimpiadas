// El móvil de cada jugador: su línea del tiempo y dónde va la canción que suena en la tele
import { LISTA } from './canciones.js'; import { Red, lee, guarda, esc, carta, despierta, corte } from './comun.js';
const TX = {
  es: { mote: 'Tu mote', sala: 'Código de la sala', entra: 'Entrar', dentro: 'Ya estás dentro', mira: 'La partida empieza en la tele.', como: 'Sonará una canción. Ponla en tu línea del tiempo, antes o después de las que ya tienes. Cada acierto es una carta.', de: 'de', cartas: 'cartas', listos: 'Atentos a la tele…', donde: '¿Dónde va la canción?', aqui: 'Aquí', nos: 'Va aquí', fija: 'Confirmar', quien: '¿Quién canta?', quien2: 'Tres aciertos te dan una carta extra.', ni: 'Ni idea', espera: 'Hecho. A ver los demás…', bien: '¡Clavada!', mal: 'No va ahí', nada: 'No la has colocado', qok: 'Y sabías quién canta', extra: 'Tres cantantes acertados: te llevas una carta extra', gana: '¡Has ganado!', puesto: 'Has quedado en el puesto', ganador: 'Gana', corte: 'Sin conexión. Volviendo a entrar…', echado: 'Te han sacado de la sala', llena: 'La sala está llena', noesta: 'No encuentro esa sala', idioma: 'English', cant: 'Cantantes acertados' },
  en: { mote: 'Your nickname', sala: 'Room code', entra: 'Join', dentro: 'You are in', mira: 'The game starts on the TV.', como: 'A song will play. Put it on your timeline, before or after the ones you already have. Each right one is a card.', de: 'of', cartas: 'cards', listos: 'Watch the TV…', donde: 'Where does the song go?', aqui: 'Here', nos: 'Goes here', fija: 'Confirm', quien: 'Who sings it?', quien2: 'Three right answers give you an extra card.', ni: 'No idea', espera: 'Done. Waiting for the others…', bien: 'Nailed it!', mal: 'Not there', nada: 'You did not place it', qok: 'And you knew who sings it', extra: 'Three singers right: you get an extra card', gana: 'You win!', puesto: 'You finished in place', ganador: 'Winner:', corte: 'No connection. Rejoining…', echado: 'You were removed from the room', llena: 'The room is full', noesta: 'I can\'t find that room', idioma: 'Polski', cant: 'Singers guessed right' },
  pl: { mote: 'Twoja ksywka', sala: 'Kod pokoju', entra: 'Dołącz', dentro: 'Jesteś w grze', mira: 'Gra zacznie się na telewizorze.', como: 'Usłyszysz piosenkę. Umieść ją na swojej osi czasu, przed kartami, które już masz, albo po nich. Każde trafienie to jedna karta.', de: 'z', cartas: 'kart', listos: 'Patrz na telewizor…', donde: 'Gdzie pasuje ta piosenka?', aqui: 'Tutaj', nos: 'Pasuje tutaj', fija: 'Zatwierdź', quien: 'Kto śpiewa?', quien2: 'Trzy trafienia dają dodatkową kartę.', ni: 'Nie wiem', espera: 'Gotowe. Czekamy na resztę…', bien: 'Trafione!', mal: 'To nie tutaj', nada: 'Nie umieszczono piosenki', qok: 'I wiesz, kto śpiewa', extra: 'Trzech wykonawców odgadniętych: dostajesz dodatkową kartę', gana: 'Wygrywasz!', puesto: 'Twoje miejsce:', ganador: 'Wygrywa', corte: 'Brak połączenia. Łączę ponownie…', echado: 'Usunięto cię z pokoju', llena: 'Pokój jest pełny', noesta: 'Nie ma takiego pokoju', idioma: 'Español', cant: 'Odgadnięci wykonawcy' },
};
const app = document.getElementById('app'); let len = lee('len') || (/^(es|ca|gl|eu|pt)/i.test(navigator.language) ? 'es' : /^pl/i.test(navigator.language) ? 'pl' : 'en'), t = TX[len], E = null, red = null, err = '', code = (location.search.match(/[A-Za-z]{4}/)?.[0] || '').toUpperCase(), viejo = '', g = null, r = -1, entrando = false;
function conecta(nombre) {
  if (red) { red.muerta = true; red.ws?.close(); } const yo = lee('yo:' + code); let ok = false; entrando = !!nombre;
  red = new Red(code, '', (m) => {
    if (m.t === 'abierta') { corte(false, ''); const y = lee('yo:' + code); return red.manda({ t: 'entra', ...(y || {}), name: nombre, vuelve: !nombre }); }
    if (m.t === 'cae') { if (!ok && m.n > 2) { red.muerta = true; E = null; corte(false, ''); err = t.noesta; code = ''; return pinta(); } return corte(true, t.corte); }
    if (m.t === 'tu') { ok = true; entrando = false; return guarda('yo:' + code, { id: m.id, k: m.k }); }
    if (m.t === 'llena' || m.t === 'echado') { err = t[m.t]; guarda('yo:' + code, null); red.muerta = true; E = null; return pinta(); }
    if (m.t === 'e') { ok = true; if (!m.yo && entrando) return; if (m.ronda !== r || m.fase === 'sala') { r = m.ronda; g = null; } E = m; if (m.fase === 'vista' && viejoFase !== 'vista') { navigator.vibrate?.(m.yo?.ok ? [60, 50, 60] : 180); scrollTo(0, 0); } viejoFase = m.fase; pinta(); }
  });
}
let viejoFase = '';
const fichas = (f) => `<div class="fic" role="img" aria-label="${t.cant}: ${f}">${[0, 1, 2].map((i) => `<i class="${i < f ? 'si' : ''}"></i>`).join('')}</div>`;
const arriba = (y) => `<header class="top"><div><h2>${esc(y.name)}</h2><p>${y.l.length} ${t.de} ${E.set.meta} ${t.cartas}</p></div>${fichas(y.f)}</header>`;
function linea(y) {
  const abre = E.fase === 'oye', fijo = y.fijo, v = E.fase === 'vista', N = [], s = y.fijo ? y.g : g;
  for (let i = 0; i <= y.l.length; i++) {
    if (abre && (!fijo || i === s)) N.push(`<li><button class="hueco ${i === s ? 'yo' : ''}" data-g="${i}" ${fijo ? 'disabled' : ''}>${i === s ? t.nos : t.aqui}</button></li>`);
    if (v && !y.ok && y.g === i) N.push(`<li>${carta(E.n, 'mal')}</li>`);
    if (i < y.l.length) N.push(`<li>${carta(y.l[i], v && (y.ok && y.l[i] === E.n || y.extra === y.l[i]) ? 'nueva' : '')}</li>`);
  }
  return `<ol class="linea">${N.join('')}</ol>`;
}
const V = {
  entrar() { app.className = 'entrar'; return `<h1>Uvahits</h1><form>${code ? '' : `<label>${t.sala}<input name="c" maxlength="4" autocapitalize="characters" autocomplete="off" required pattern="[A-Za-z]{4}"></label>`}<label>${t.mote}<input name="n" maxlength="14" autocomplete="off" required value="${esc(lee('mote', ''))}"></label><button class="btn">${t.entra}</button>${err ? `<p class="err" role="alert">${err}</p>` : ''}</form><button type="button" class="enl" data-a="len">${t.idioma}</button>`; },
  sala(y) { app.className = 'entrar'; return `<h1>${esc(y.name)}</h1><p class="vere">${t.dentro}. ${t.mira}</p><p>${t.como}</p><button class="enl" data-a="len">${t.idioma}</button>`; },
  carga(y) { app.className = 'mov'; return `${arriba(y)}<p class="dicho">${t.listos}</p>${linea(y)}`; },
  oye(y) { app.className = 'mov'; return `${arriba(y)}<p class="dicho" aria-live="polite">${y.listo ? t.espera : y.fijo ? '' : t.donde}</p>${linea(y)}
${y.listo ? '' : y.fijo ? `<footer class="acc quien"><p><b>${t.quien}</b> ${t.quien2}</p>${E.ops.map((o, i) => `<button class="btn alt" data-q="${i}">${esc(o)}</button>`).join('')}<button class="enl" data-q="-1">${t.ni}</button></footer>` : `<footer class="acc"><button class="btn oro" data-a="fija" ${g == null ? 'disabled' : ''}>${t.fija}</button></footer>`}`; },
  vista(y) { app.className = 'mov'; const c = LISTA[E.n]; return `${arriba(y)}<section class="veo ${y.ok ? 'si' : 'no'}"><h1>${y.ok ? t.bien : y.g == null ? t.nada : t.mal}</h1><p><b>${c.y}</b> ${esc(c.t)}, ${esc(c.a)}</p>${y.extra != null ? `<p>${t.extra}</p>` : y.qok ? `<p>${t.qok}</p>` : ''}</section>${linea(y)}`; },
  fin(y) { app.className = 'mov'; return `<section class="veo ${E.puesto === 1 ? 'si' : ''}"><h1>${E.puesto === 1 ? t.gana : `${t.ganador} ${esc(E.gana)}`}</h1>${E.puesto > 1 ? `<p>${t.puesto} ${E.puesto}</p>` : ''}</section>${linea(y)}`; },
};
function pinta() { document.documentElement.lang = len; const h = E?.yo ? V[E.fase](E.yo) : V.entrar(); if (h === viejo) return; viejo = h; const y = scrollY; app.innerHTML = h; scrollTo(0, y); }
app.addEventListener('submit', (ev) => { ev.preventDefault(); const f = new FormData(ev.target), n = f.get('n').trim(); if (!n) return; if (f.get('c')) { code = f.get('c').toUpperCase(); history.replaceState(null, '', '?' + code); } guarda('mote', n); err = ''; despierta(); conecta(n); });
app.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.a === 'len') { const n = app.querySelector('[name=n]')?.value; if (n) guarda('mote', n); len = { es: 'en', en: 'pl', pl: 'es' }[len]; t = TX[len]; guarda('len', len); return pinta(); }
  if (d.g != null) { g = +d.g; red.manda({ t: 'pon', g, r: E.ronda }); return pinta(); }
  if (d.a === 'fija') return red.manda({ t: 'pon', g, fijo: true, r: E.ronda }); if (d.q != null) red.manda({ t: 'quien', q: +d.q, r: E.ronda }); });
pinta(); if (code && lee('yo:' + code)) conecta();
