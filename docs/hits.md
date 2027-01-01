# Uvahits

Juego de canciones en `/hits` (tele) y `/hits/j` (móvil). Lo lleva Claude. Va aparte de las olimpiadas: no suma puntos ni sale en sus pruebas.

| Archivo | Qué es |
|---|---|
| `public/hits/canciones.js` | La lista: idioma, año, artista y título |
| `public/hits/musica.js` | De dónde salen los 30 segundos de cada canción (Deezer y, si falla, iTunes) |
| `public/hits/tele.js`, `movil.js`, `comun.js`, `hits.css` | Las pantallas. Se sirven tal cual, sin `npm run montar` |
| `public/hits/qr.js` | Copia de `qrcode-generator` |
| `src/server/hits.js` | La sala y los puntos. Usa el mismo Durable Object que las olimpiadas, con nombre `hits:CODIGO` |
| `src/server/acierto.js` | Decide si lo escrito vale, aunque tenga faltas |

## Lo que ha decidido Nico

- La tele pone la música y todos juegan a la vez, cada uno con su móvil.
- Solo hay que adivinar artista, canción y año. Vale más el artista, luego la canción y luego el año.
- Hay rondas de puntos dobles que se llaman «XQueipo Round» y «Mompart Way».
- Aquí sí se ve la clasificación: después de cada canción sale el podio de tres y cómo van todos.
- 30 canciones por partida.
- Cada jugador se hace una foto con la cámara para entrar, y sale en la sala, el podio y la clasificación. Se guarda solo en la sala y se borra al día siguiente.
- En cada partida, 85 % de canciones en inglés, 10 % en español y 5 % en polaco, porque juega una chica inglesa. Las portuguesas siguen en la lista, pero no salen. Solo temazos muy famosos y de años distintos: en una partida no suena dos veces el mismo año.

## Puntos

- Artista 500, canción 300, año 200. Un año de diferencia, 120; dos, 80; de tres a cinco, 40.
- Enviar pronto suma hasta la mitad más de lo acertado. Si se acaba el tiempo cuenta lo escrito, sin ese extra.
- Una de cada cinco canciones vale doble: primero XQueipo Round, luego Mompart Way, y se van turnando.
- Si empatan: más plenos y, luego, más rápido.
