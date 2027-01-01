# ¡Vaya guasa!

Juego de fiesta aparte de las olimpiadas, de 3 a 24 personas. La tele abre `/guasa` y los móviles entran con el QR (`/g?CÓDIGO`). Con 16 dura unos 20 minutos. Lo lleva Claude.

| Archivo | Qué hay |
|---|---|
| `src/guasa/contenido.js` | Frases, datos, temas y respuestas de emergencia, en español e inglés. Aquí se añaden más |
| `src/guasa/nucleo.js` | Rondas, tiempos, votos y puntos. No toca la red |
| `src/server/guasa.js` | La sala. Comparte Durable Object con las olimpiadas sin tocar `room.js` |
| `src/guasa/tele.*`, `movil.*`, `comun.js` | Pantallas |

Decisiones:
- Los dos idiomas van en el mismo archivo (`L('es', 'en')`), no en `src/i18n`.
- Los puntos solo se ven entre rondas y al final.
- Nadie se queda sin entregar: el móvil guarda borradores y, si se acaba el tiempo, manda lo que haya.
- Con mucha gente, en las trolas cada móvil enseña la verdad y seis mentiras. Todas empiezan en mayúscula para no dar pistas.
- Las fotos y los dibujos se borran con la sala, a las 24 horas.
- Para probar en solitario: «Jugadores de prueba» en la sala, o varias ventanas con `/g?CÓDIGO&PRUEBA`.

Prueba por la red, con la web abierta en local: `node test/guasa.mjs 16` (tarda unos 10 minutos).
