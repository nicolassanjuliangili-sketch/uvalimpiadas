# Uvahits

Juego de canciones en `/hits` (tele) y `/hits/j` (móvil). Lo lleva Claude. Va aparte de las olimpiadas: no suma puntos ni sale en sus pruebas.

| Archivo | Qué es |
|---|---|
| `public/hits/canciones.js` | La lista: idioma, año, artista y título |
| `public/hits/musica.js` | De dónde salen los 30 segundos de cada canción (Deezer y, si falla, iTunes) |
| `public/hits/tele.js`, `movil.js`, `comun.js`, `hits.css` | Las pantallas. Se sirven tal cual, sin `npm run montar` |
| `public/hits/qr.js` | Copia de `qrcode-generator` |
| `src/server/hits.js` | La sala. Usa el mismo Durable Object que las olimpiadas, con nombre `hits:CODIGO` |

## Lo que ha decidido Nico

- La tele pone la música y todos juegan a la vez, cada uno con su móvil.
- Canciones en inglés, en español, en polaco y alguna en portugués. Solo temazos y de años distintos: en una partida no suena dos veces el mismo año.

## Reglas

- Cada uno empieza con una carta y coloca la canción que suena en su línea del tiempo. Si acierta, se queda la carta.
- Después puede escribir título y artista, con faltas incluidas (`src/server/acierto.js`). Los dos bien, una estrella; solo uno, media. Cada tres estrellas, una carta extra.
- Gana quien junta 5, 7 o 10 cartas. Si empatan: estrellas y, luego, rapidez.
- Hasta el final no se ven puestos.
