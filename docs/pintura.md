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
- **Aspecto de paintball táctico realista** (30 dic): personajes, marcadora y colegio realistas, como un juego de consola. Siempre dispara pintura y nunca hay sangre. El color y la cara de cada jugador se tienen que ver.
- Durante la partida cada uno ve sus manchas, pero no la clasificación.

## Archivos

| Archivo | Qué hace |
|---|---|
| `src/shared/paint.js` | Reglas y árbitro (`PaintCore`): vida, puntos, tiempo y premios. Se ejecuta en el servidor y en la práctica |
| `src/client/paint.js` | Partida del móvil (`PaintView`), práctica (`practicePaint`), tele (`PaintTV`) y presentación (`paintIntro`) |
| `src/client/paintphys.js` | Movimiento, choques, rayos, reapariciones y bots |
| `src/client/paintworld.js` | Dibujo: personajes, bolas, manchas y calidad automática |
| `src/client/cine.js` | Imagen final: resplandor, curva de película, color, grano y daño |
| `src/client/tropa.js` | Jugadores animados, brazos y marcadora en primera persona, reflejos |
| `src/client/efectos.js` | Pintura mojada, neblina de los impactos y polvo en el aire |
| `src/shared/cobertura.js` | Parapetos del patio y objetos de los pasillos: dónde están y con qué se choca |
| `src/client/atrezo.js` | Dibujo de esos objetos, sus sombras y la red de las porterías |
| `src/client/barrio.js`, `src/client/calles.js` | Les Corts alrededor del colegio, con edificios y árboles en su sitio real |
| `src/client/fotos.js` | Carga de las fotos de los materiales y descarga por adelantado |
| `src/client/luz.js`, `src/client/ambiente.js` | Qué foto lleva cada material, luz calculada, reflejos, cielo y charcos |
| `src/client/lisieux.js` | Decoración agrupada de las aulas y el patio |
| `src/client/objetos.js` | Carga de muebles y personajes con modelo (`public/escuela/*.glb`) |
| `src/client/paint.css` | Pantalla del juego |
| `test/paint.mjs` | Partida por red con 20 invitados simulados |

`src/client/mundo.js` levanta el edificio a partir del plano. Desde el 30 de diciembre tiene cambios propios (pasarela unida al porche norte, baños, porterías y marcos de ventana), así que ya no se puede pisar con `tools/escuela.mjs`. Tras tocarlo: `node tools/luz.mjs 200` (unos minutos).

**No se editan a mano:** `src/shared/plano.js`, `src/shared/luz.js`, `src/shared/modelos.js` y `public/escuela`. El plano original del edificio no está en este repositorio, así que mover paredes o cambiar salas hay que pedírselo a Nico. Si se movieran, habría que recalcular la luz con `tools/luz.mjs`.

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

- **Descarga:** `public/escuela` pesa unos 3 MB y `public/real` unos 10 MB. Se bajan mientras se espera en la sala y quedan guardados en el móvil. No deberían crecer más. **Si cambias algo de `public/real`, sube `V` en `fotos.js`**, porque el móvil guarda esos archivos un año.
- **Red:** con 20 jugadores, cada paquete ronda 1 KB y llegan unos 10 por segundo.
- **Fluidez:** `paintworld.js` baja la resolución si el móvil va justo. No la quites.
- `npm run comprobar` tiene que terminar en «Todo bien».

## Cómo probarlo

- En el ordenador: `npm run probar`, abrir http://localhost:8787/solo y elegir Guerra de pintura.
- En el móvil, sin publicar: en cada pull request, Cloudflare deja un comentario con la dirección de una copia completa de la web con ese cambio. Tiene sus propias salas y no toca la web de la fiesta. Se añade `/solo` al final para jugar sin tele.
- Las simulaciones no dicen si es divertido ni si va fluido en un móvil de verdad. Eso lo prueba Nico.

## Lo que Nico no quiere en el patio

Ni autobús o furgoneta en el centro ni dron volando (30 dic). El círculo central queda despejado.

## Rehacer lo que no es código

Los originales no están en el repositorio por peso; estos programas dicen cómo se hizo cada cosa.

- `tools/texturas.py`: todas las fotos de `public/real/*.webp`.
- `tools/barrio.py`: baja del ICGC la vista aérea y los edificios y escribe `calles.js`.
- `tools/brazos.py`: brazos y marcadora, con su visor.
- `tools/ligero.mjs`: aligera cualquier modelo antes de guardarlo. Usa paquetes que no son del proyecto; se instalan aparte.

## Historial

Lo más nuevo, arriba. Una línea por decisión: fecha, quién y qué.

- 30 dic 2026, Claude: baños completos (cabinas, sanitarios, espejos y luz), porterías con red de verdad, pasarela del segundo piso unida al techo del porche norte, regleta de informática cortada en la puerta, y fuera el autobús y el dron.
- 30 dic 2026, Claude: aspecto realista de arriba abajo (materiales de foto, cielo real, barrio real, brazos y marcadora nuevos, jugadores animados, parapetos en el patio, objetos en los pasillos, pintura mojada y portada de carga). Las reglas y los mandos no cambian. Parte del trabajo de ChatGPT en `chatgpt/lisieux-color`.

- 28 dic 2026, ChatGPT: detalles de cada edad y del barrio en una textura generada al arrancar. Se conserva el plano con su luz. El balanceo de la marcadora no mueve la mira.
- 28 dic 2026, Claude: código repartido en líneas normales, sin cambiar el juego, y versiones de prueba sin publicar.
- 27 dic 2026, Claude: luz calculada de antemano, modelos de muebles y personajes, y dos joysticks con disparo automático.
- 27 dic 2026, Claude: primera versión, con tele, bots, práctica y hasta 20 jugadores.

### Luz y rendimiento en la copia de Lisieux

- `src/client/ambiente.js` crea el cielo, el relieve, el reflejo del vidrio y las sombras de contacto. Reutiliza el mapa de luz y la dirección del sol originales. 
- Se limita la resolución del mundo 3D a 1,35 millones de píxeles en móviles, 1,9 en ordenador y 2,4 en la tele. Se reduce si los fotogramas tardan más de 23 ms de forma sostenida y se recupera por pasos tras 4 s por debajo de 18,5 ms. El visor sigue a resolución nativa. Se omiten las poses fuera de cámara y se espacian las de rivales a más de 20 m. Si con la resolución mínima sigue sin llegar, `cine.ligero()` quita el suavizado y parte del resplandor.
- En `/solo?visita`, pulsa Guerra de pintura para inspeccionar siete vistas sin partida. En `/solo?silencio&fps`, el mismo botón inicia la práctica sin sonido con tiempos y carga de dibujo. En `/solo` se mantiene la práctica normal.
