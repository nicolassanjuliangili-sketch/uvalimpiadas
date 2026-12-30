# Karts

Lee antes `AGENTS.md`. El circuito que se está mejorando es **Avenida de las Uvas** (`uvas`); los otros dos se dejan como están hasta que Nico diga.

## Lo que ya decidió Nico (no lo deshagas sin preguntarle)

- Aspecto de juego de karts de consola: de día, colores vivos, casas, colinas y globos. Todo es propio: ni personajes ni objetos de otros juegos.
- **Hace falta derrapar.** Esquinas de 90 grados y dos horquillas. A fondo y sin derrapar te vas fuera; levantando el pie se pasa, pero más lento.
- **El kart solo gira si giras tú:** no sigue la curva ni se endereza solo. Solo llevan guía los bots (`k.ayuda`) y el cohete.
- **La cámara sigue al kart por detrás y llega tarde a los giros:** primero se ve girar el kart. No se adelanta a la curva ni se inclina.
- Los rivales se ven semitransparentes. Durante la carrera no salen puestos.
- Primero se aprueba esta versión y después se mejora con modelos de Meshy.

## Archivos

| Archivo | Qué hace |
|---|---|
| `src/shared/track.js` | Circuitos. `esq` son esquinas `[x, z, altura, radio]` unidas por rectas; `agarre: true` activa la conducción con derrape |
| `src/shared/kart.js` | Física. Lo que cambia con `agarre` está en «Dirección» |
| `src/client/sol.js` | Decorado de la Avenida, bloques sorpresa y sombras calculadas una sola vez |
| `src/client/scene.js` | Lo común a los tres circuitos |
| `src/client/race.js` | Partida del móvil, cámara y aviso de «¡Derrapa!» en la primera vuelta |
| `src/client/art.js` | Iconos de los objetos |

- El radio de una esquina no puede bajar de 15,5: la valla interior se cruzaría.
- Dos tramos paralelos necesitan 30 metros de separación.
- `/solo` abre siempre la Avenida. `/solo?circuito=turron` y `/solo?circuito=cava` abren los otros.
- `node test/thumbs.mjs` simula manos hábiles y torpes; `node test/sim.mjs`, carreras de bots.

## Historial

- 30 dic 2026, Claude: circuito un 30 % más largo con otra horquilla, conducción sin ayudas y cámara que va detrás del kart.
- 30 dic 2026, Claude: Avenida de las Uvas nueva (trazado, decorado de día, conducción con derrape), bloques sorpresa de cristal, ruleta e iconos redibujados.
