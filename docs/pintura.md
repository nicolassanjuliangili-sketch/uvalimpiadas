# Guerra de pintura

Lee antes `AGENTS.md`. Aquí está lo que hace falta para mejorar este juego sin romper el resto.

## Cómo se juega hoy

Tres minutos por las tres plantas de una escuela, en primera persona, hasta 20 jugadores. Gana quien más rivales mancha.

- Cuatro bolas manchan a un rival; en la cabeza cuentan doble. Se vuelve a los 3 segundos, con 1,5 segundos de protección.
- La vida se recupera tras 6 segundos sin recibir. Cada carga son 24 bolas.
- Por equipos no hay fuego amigo.
- Una flecha señala al rival más cercano y hay un plano de la planta.
- La tele retransmite siguiendo a quien está en acción.
- Al alternar juegos se guarda para la gran final. En `/solo` dura 2 minutos contra bots.

## Lo que ya decidió Nico (no lo deshagas sin preguntarle)

- **Dos joysticks:** el izquierdo anda y el derecho mira. Sin botón de disparar, de saltar ni de recargar.
- **Dispara y recarga solo:** al apuntar a alguien o muy cerca de él.
- Se juega en vertical y en horizontal. En el ordenador: WASD, ratón y R para recargar.
- Es pintura y broma: nada de sangre ni armas realistas.
- Durante la partida cada uno ve sus manchas, pero no la clasificación.

## Archivos

| Archivo | Qué hace |
|---|---|
| `src/shared/paint.js` | Reglas y árbitro (`PaintCore`): vida, puntos, tiempo y premios. Se ejecuta en el servidor y en la práctica |
| `src/client/paint.js` | Partida del móvil (`PaintView`), práctica (`practicePaint`), tele (`PaintTV`) y presentación (`paintIntro`) |
| `src/client/paintphys.js` | Movimiento, choques, rayos, reapariciones y bots |
| `src/client/paintworld.js` | Dibujo: personajes, bolas, manchas y calidad automática |
| `src/client/luz.js` | Materiales, reflejos, cielo y calle |
| `src/client/lisieux.js` | Decoración agrupada de las aulas, el patio y las calles de Les Corts |
| `src/client/objetos.js` | Carga de muebles y personajes con modelo (`public/escuela/*.glb`) |
| `src/client/paint.css` | Pantalla del juego |
| `test/paint.mjs` | Partida por red con 20 invitados simulados |

**No se editan a mano:** `src/client/mundo.js`, `src/shared/plano.js`, `src/shared/luz.js`, `src/shared/modelos.js` y `public/escuela`. El plano original del edificio no está en este repositorio, así que mover paredes o cambiar salas hay que pedírselo a Nico. Si se movieran, habría que recalcular la luz con `tools/luz.mjs`.

## Cómo encaja con la sala

El servidor es quien manda: decide vida, puntos y tiempo. Cada móvil mueve a su personaje y dice a quién ha dado; el servidor comprueba que sea posible.

Mensajes del móvil al servidor:

| Mensaje | Significado |
|---|---|
| `{t:'p', k:[x,y,z,giro,inclinación,hora]}` | Dónde estoy, unas 10 veces por segundo |
| `{t:'d', f:[x,y,z], n, a, cab}` | Disparo: punto de impacto, cara del muro, rival o 0, y si fue en la cabeza |
| `{t:'viva', k}` | He vuelto a aparecer |

Del servidor a todos:

| Mensaje | Significado |
|---|---|
| `{t:'s', T, k, d}` | Foto de la partida: `k` son los jugadores `[id,x,y,z,giro,inclinación,hora,vida,manchas,protegido]` y `d` los disparos nuevos |
| `{t:'fx', f:'cae', id, by}` | `by` ha manchado del todo a `id` |

`PaintCore` debe conservar estos métodos, porque la sala los llama en todos los juegos: `handle`, `pos`, `order`, `snap`, `over`, `result` y `dump`. `PaintView` y `PaintTV` deben conservar `msg` y `destroy`.

## Qué no puede empeorar

- **Descarga:** `public/escuela` pesa unos 3 MB. No debería crecer más de 1 MB.
- **Red:** con 20 jugadores, cada paquete ronda 1 KB y llegan unos 10 por segundo.
- **Fluidez:** `paintworld.js` baja la resolución si el móvil va justo. No la quites.
- `npm run comprobar` tiene que terminar en «Todo bien».

## Cómo probarlo

- En el ordenador: `npm run probar`, abrir http://localhost:8787/solo y elegir Guerra de pintura.
- En el móvil, sin publicar: en cada pull request, Cloudflare deja un comentario con la dirección de una copia completa de la web con ese cambio. Tiene sus propias salas y no toca la web de la fiesta. Se añade `/solo` al final para jugar sin tele.
- Las simulaciones no dicen si es divertido ni si va fluido en un móvil de verdad. Eso lo prueba Nico.

## Historial

Lo más nuevo, arriba. Una línea por decisión: fecha, quién y qué.

- 28 dic 2026, ChatGPT: detalles de cada edad y del barrio en una textura generada al arrancar. Se conserva el plano con su luz. El balanceo de la marcadora no mueve la mira.
- 28 dic 2026, Claude: código repartido en líneas normales, sin cambiar el juego, y versiones de prueba sin publicar.
- 27 dic 2026, Claude: luz calculada de antemano, modelos de muebles y personajes, y dos joysticks con disparo automático.
- 27 dic 2026, Claude: primera versión, con tele, bots, práctica y hasta 20 jugadores.

### Luz y rendimiento en la copia de Lisieux

- `src/client/ambiente.js` crea el cielo, el relieve, el reflejo del vidrio y las sombras de contacto. Reutiliza el mapa de luz y la dirección del sol originales. El arbolado exterior usa la última casilla del atlas de decoración.
- Se limita la resolución del mundo 3D a 2,1 millones de píxeles en el jugador y 2,4 en la tele. Se reduce si los fotogramas tardan más de 23 ms de forma sostenida y se recupera por pasos tras 4 s por debajo de 18,5 ms. El visor sigue a resolución nativa. Se omiten las poses fuera de cámara y se espacian las de rivales a más de 20 m.
- En `/solo?visita`, pulsa Guerra de pintura para inspeccionar siete vistas sin partida. En `/solo?silencio&fps`, el mismo botón inicia la práctica sin sonido con tiempos y carga de dibujo. En `/solo` se mantiene la práctica normal.
