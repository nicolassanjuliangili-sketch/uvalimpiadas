// El móvil de cada jugador: su línea del tiempo y dónde va la canción que suena en la tele
import { LISTA } from './canciones.js'; import { Red, lee, guarda, esc, carta, estrella, despierta, corte } from './comun.js';
const TX = {
  es: { mote: 'Tu mote', sala: 'Código de la sala', entra: 'Entrar', dentro: 'Ya estás dentro', mira: 'La partida empieza en la tele.', como: 'Sonará una canción. Ponla en tu línea del tiempo, antes o después de las que ya tienes. Cada acierto es una carta.', de: 'de', cartas: 'cartas', listos: 'Atentos a la tele…', donde: '¿Dónde va la canción?', aqui: 'Aquí', nos: 'Va aquí', fija: 'Confirmar', quien: '¿La conoces? Escríbela', quien2: 'Título y artista, una estrella. Solo uno de los dos, media.', tit: 'Canción', art: 'Artista', manda: 'Enviar', ni: 'Ni idea', espera: 'Hecho. A ver los demás…', bien: '¡Clavada!', mal: 'No va ahí', nada: 'No la has colocado', uno: '¡Una estrella!', medio: 'Media estrella', extra: 'Tres estrellas: te llevas una carta extra', gana: '¡Has ganado!', puesto: 'Has quedado en el puesto', ganador: 'Gana', corte: 'Sin conexión. Volviendo a entrar…', echado: 'Te han sacado de la sala', llena: 'La sala está llena', noesta: 'No encuentro esa sala', idioma: 'English', cant: 'Estrellas' },
  en: { mote: 'Your nickname', sala: 'Room code', entra: 'Join', dentro: 'You are in', mira: 'The game starts on the TV.', como: 'A song will play. Put it on your timeline, before or after the ones you already have. Each right one is a card.', de: 'of', cartas: 'cards', listos: 'Watch the TV…', donde: 'Where does the song go?', aqui: 'Here', nos: 'Goes here', fija: 'Confirm', quien: 'Know it? Write it down', quien2: 'Title and artist, one star. Just one of them, half a star.', tit: 'Song', art: 'Artist', manda: 'Send', ni: 'No idea', espera: 'Done. Waiting for the others…', bien: 'Nailed it!', mal: 'Not there', nada: 'You did not place it', uno: 'One star!', medio: 'Half a star', extra: 'Three stars: you get an extra card', gana: 'You win!', puesto: 'You finished in place', ganador: 'Winner:', corte: 'No connection. Rejoining…', echado: 'You were removed from the room', llena: 'The room is full', noesta: 'I can\'t find that room', idioma: 'Polski', cant: 'Stars' },
  pl: { mote: 'Twoja ksywka', sala: 'Kod pokoju', entra: 'Dołącz', dentro: 'Jesteś w grze', mira: 'Gra zacznie się na telewizorze.', como: 'Usłyszysz piosenkę. Umieść ją na swojej osi czasu, przed kartami, które już masz, albo po nich. Każde trafienie to jedna karta.', de: 'z', cartas: 'kart', listos: 'Patrz na telewizor…', donde: 'Gdzie pasuje ta piosenka?', aqui: 'Tutaj', nos: 'Pasuje tutaj', fija: 'Zatwierdź', quien: 'Znasz ją? Napisz', quien2: 'Tytuł i wykonawca: gwiazdka. Tylko jedno z nich: pół gwiazdki.', tit: 'Piosenka', art: 'Wykonawca', manda: 'Wyślij', ni: 'Nie wiem', espera: 'Gotowe. Czekamy na resztę…', bien: 'Trafione!', mal: 'To nie tutaj', nada: 'Nie umieszczono piosenki', uno: 'Gwiazdka!', medio: 'Pół gwiazdki', extra: 'Trzy gwiazdki: dostajesz dodatkową kartę', gana: 'Wygrywasz!', puesto: 'Twoje miejsce:', ganador: 'Wygrywa', corte: 'Brak połączenia. Łączę ponownie…', echado: 'Usunięto cię z pokoju', llena: 'Pokój jest pełny', noesta: 'Nie ma takiego pokoju', idioma: 'Español', cant: 'Gwiazdki' },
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
const fichas = (f) => `<div class="ests" role="img" aria-label="${t.cant}: ${f / 2}">${[0, 1, 2].map((i) => estrella(Math.max(0, Math.min(2, f - i * 2)))).join('')}</div>`;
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
  oye(y) { app.className = 'mov'; const form = y.fijo && !y.listo ? `<form class="acc quien" autocomplete="off"><p><b>${t.quien}</b> ${t.quien2}</p><label>${t.tit}<input name="tt" maxlength="80" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="next"></label><label>${t.art}<input name="ta" maxlength="80" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send"></label><button type="button" class="btn alt" data-a="ni">${t.ni}</button><button class="btn oro">${t.manda}</button></form>` : '';
    return `${arriba(y)}${form || `<p class="dicho" aria-live="polite">${y.listo ? t.espera : t.donde}</p>`}${linea(y)}${y.fijo ? '' : `<footer class="acc"><button class="btn oro" data-a="fija" ${g == null ? 'disabled' : ''}>${t.fija}</button></footer>`}`; },
  vista(y) { app.className = 'mov'; const c = LISTA[E.n]; return `${arriba(y)}<section class="veo ${y.ok ? 'si' : 'no'}"><h1>${y.ok ? t.bien : y.g == null ? t.nada : t.mal}</h1><p><b>${c.y}</b> ${esc(c.t)}, ${esc(c.a)}</p>${y.e ? `<p class="premio">${estrella(y.e)}<span>${y.e > 1 ? t.uno : t.medio}</span></p>` : ''}${y.extra != null ? `<p>${t.extra}</p>` : ''}</section>${linea(y)}`; },
  fin(y) { app.className = 'mov'; return `<section class="veo ${E.puesto === 1 ? 'si' : ''}"><h1>${E.puesto === 1 ? t.gana : `${t.ganador} ${esc(E.gana)}`}</h1>${E.puesto > 1 ? `<p>${t.puesto} ${E.puesto}</p>` : ''}</section>${linea(y)}`; },
};
function pinta() { document.documentElement.lang = len; const h = E?.yo ? V[E.fase](E.yo) : V.entrar(), sin = h.replace(/\be\d+\b/g, ''); if (sin === viejo) return; viejo = sin; const y = scrollY; app.innerHTML = h; scrollTo(0, app.querySelector('.quien') ? 0 : y); }
app.addEventListener('submit', (ev) => { ev.preventDefault(); if (ev.target.tt) { if (document.activeElement === ev.target.tt && !ev.target.ta.value && ev.submitter !== document.activeElement && !ev.target.pasado) { ev.target.pasado = true; return ev.target.ta.focus(); } return dice(true); } const f = new FormData(ev.target), n = f.get('n').trim(); if (!n) return; if (f.get('c')) { code = f.get('c').toUpperCase(); history.replaceState(null, '', '?' + code); } guarda('mote', n); err = ''; despierta(); conecta(n); });
app.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.a === 'len') { const n = app.querySelector('[name=n]')?.value; if (n) guarda('mote', n); len = { es: 'en', en: 'pl', pl: 'es' }[len]; t = TX[len]; guarda('len', len); return pinta(); }
  if (d.g != null) { g = +d.g; red.manda({ t: 'pon', g, r: E.ronda }); return pinta(); }
  if (d.a === 'fija') return red.manda({ t: 'pon', g, fijo: true, r: E.ronda }); if (d.a === 'ni') { const f = b.form; f.tt.value = f.ta.value = ''; dice(true); } });
let escT; const dice = (fin) => { clearTimeout(escT); const f = app.querySelector('.quien'); if (f && E) red.manda({ t: 'dice', tt: f.tt.value, ta: f.ta.value, fin, r: E.ronda }); };
app.addEventListener('input', (ev) => { if (ev.target.form?.tt) { clearTimeout(escT); escT = setTimeout(dice, 250); } });
pinta(); if (code && lee('yo:' + code)) conecta();
