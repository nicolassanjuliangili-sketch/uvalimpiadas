# Uvalimpiadas

Carrera de karts multijugador para Nochevieja. La tele abre la sala, los invitados entran con el QR y ponen su mote.

## Publicar en Cloudflare

El repositorio está conectado a Cloudflare: cada cambio que llega a la rama `main` se publica solo en un par de minutos. No subas nada durante la fiesta, porque una publicación a media carrera puede cortarla.

La dirección es del estilo `https://uvalimpiadas.TU-CUENTA.workers.dev`. Ábrela en el ordenador conectado a la tele.

Para publicar a mano desde el Terminal (Node 22 o posterior): `npm install`, `npx wrangler login` y `npm run publicar`.

## Probar en casa sin publicar

`npm run probar` y abre http://localhost:8787 en el ordenador. Los móviles necesitan la versión publicada.

Con el servidor en marcha, `node test/swarm.mjs CODIGO 12` mete 12 invitados simulados en la sala. Para probar la publicada, añade al final `wss://uvalimpiadas.TU-CUENTA.workers.dev`.

## Mandos de la tele

| Tecla | Qué hace |
|---|---|
| Espacio | Empezar, saltar la presentación, siguiente pantalla |
| C | Campanadas: cuenta atrás y las 12 uvas |
| M | Sonido |
| F | Pantalla completa |

Durante la carrera la barra de botones se esconde: mueve el ratón para verla. En la sala, pulsa sobre una persona para darle el mando (podrá empezar carreras desde su móvil) o para sacarla.

## Reglas

- La primera persona se lleva 100 puntos, la última 10, y el resto se reparte en medio. En la gran final cuentan doble. Los bots no puntúan.
- La parrilla sale al revés de la clasificación, y quien va detrás recibe mejores objetos y algo más de velocidad.
- La meta se cierra 40 segundos después de la primera llegada.
- Quien entra tarde empieza con los puntos de quien va último.
- La sala, los puntos y las fotos se borran solos 24 horas después de la última carrera.

## Cambiar cosas

- `src/shared/track.js`: circuitos. `src/shared/items.js`: objetos y probabilidades. `src/shared/kart.js`: velocidad y manejo.
- `src/client/art.js`: personajes, iconos y colores. `src/client/scene.js`: escenarios 3D.
- `src/server/room.js`: sala, puntos y premios.

Tras cambiar algo de `src/client` o `src/shared`: `npm run montar` y subir los cambios a `main`.
