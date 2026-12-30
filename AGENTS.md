# Guía para las IA que trabajan aquí

La leen ChatGPT (Codex), Claude y Gemini. Es la única guía: `CLAUDE.md` y `GEMINI.md` solo apuntan a ella. `LEEME.md` es la explicación para personas.

## Qué es

Uvalimpiadas: juegos en el móvil para la fiesta de Nochevieja de Nico (31 de diciembre de 2026, invitados de 25 a 30 años). La tele abre una sala, los invitados entran con un QR y ponen solo un mote. Un Worker de Cloudflare con un Durable Object por sala lleva la partida; el resto es JavaScript sin framework y three.js.

Habla con Nico en español y sin jerga. Los textos del juego, los comentarios y los commits, también en español.

## Cómo se trabaja

1. **Nunca subas nada directamente a `main`.** Cada cambio que llega a `main` se publica solo en la web real en un par de minutos.
2. Parte de lo último de `main` y crea una rama: `chatgpt/…`, `claude/…` o la que ponga tu herramienta.
3. Mira las pull requests abiertas. Si otra IA está tocando los mismos archivos, no los toques: dilo.
4. Haz un solo cambio con sentido por pull request. Pequeño gana a perfecto.
5. Ejecuta `npm run comprobar` y no abras la pull request si falla.
6. Abre la pull request contra `main` con la plantilla. Cloudflare deja ahí la dirección de una copia de la web con tu cambio, y **la junta Nico, después de probarla en su móvil.** Dile en dos frases qué mirar.
7. Si cambias una regla o una decisión, apúntalo en el documento del juego (`docs/`) en la misma pull request. Así la siguiente IA no lo deshace.

**Fechas:** los cambios se cierran el 30 de diciembre. El día 31 no se junta nada: una publicación puede cortar una partida.

## Órdenes

| Orden | Qué hace |
|---|---|
| `npm ci` | Instala todo (Node 22) |
| `npm run montar` | Crea `public/build` a partir de `src`. **Obligatorio tras tocar `src/client` o `src/shared`, y se sube con el commit** |
| `npm run probar` | Abre la web en http://localhost:8787. `/solo` son todos los juegos en un móvil, sin sala |
| `npm run comprobar` | Monta, comprueba que `public/build` está al día y juega una guerra de pintura con 20 invitados simulados |

No hace falta internet salvo para `npm ci`.

## Conflictos

`public/build` es código generado: si choca al juntar, no lo arregles a mano. Junta `main` en tu rama, resuelve solo `src`, ejecuta `npm run montar` y sube el resultado.

## De quién es cada parte

| Parte | Archivos |
|---|---|
| Guerra de pintura | Lista en `docs/pintura.md`. La han hecho ChatGPT y Claude: antes de tocarla, mira qué ramas hay abiertas |
| Karts | Lista en `docs/karts.md`. Los lleva Claude |
| Presentaciones, resumen e idiomas | `src/client/presenta.*`, `src/client/resumen.*`, `src/shared/resumen.js`, `src/i18n`. Los lleva Claude |
| Los demás juegos, sala, tele y puntos | El resto de `src`. Los lleva Claude |
| Compartidos | `src/client/player.js`, `src/client/host.js`, `src/client/audio.js`, `src/server/room.js`. Cambia solo las líneas que necesites y dilo en la pull request |

## Lo que Nico ya ha decidido para todos los juegos

- Se tiene que entender al momento, sin explicaciones.
- Durante la partida no se ven puestos ni clasificación. El resultado sale al final.
- La foto o la cara que elige cada invitado se ve en todos los juegos.
- Se juega bien en vertical y con los pulgares.
- Va fluido en móviles normales: nada de aumentar mucho el peso de las descargas ni los dibujos por fotograma.
- Todo se puede probar en solitario desde `/solo`.
- La web está en español y en inglés (hay invitados ingleses). Se escribe solo en español: `build.mjs` crea la versión en inglés cambiando los textos por los de `src/i18n/en.ui.js`. Si añades o cambias un texto, tradúcelo ahí; si tocas preguntas o precios, cambia también la misma línea de `src/i18n/preguntas.en.js` o `precios.en.js`. `npm run comprobar` avisa si falta algo.
- Antes de cada prueba sale una presentación de 17 segundos (`src/client/presenta.js`) y al terminar la noche, el resumen (`src/client/resumen.js`, cuentas en `src/shared/resumen.js`).

## Cuidado con

- El repositorio es público: ni claves, ni contraseñas, ni datos o fotos de invitados.
- No cambies `wrangler.jsonc` ni las migraciones: afecta a la web publicada.
- No añadas dependencias sin preguntar.
- Los archivos que empiezan por «Generado con…» o «Copia de…» no se editan a mano.
- Fuera de la guerra de pintura el código va en líneas muy largas. No lo reformatees: choca con lo que esté haciendo la otra IA.
