# Uvalimpiadas

Pruebas multijugador para Nochevieja: karts, vuelo entre botellas, una carrera navideña, adivinar lugares del mundo, acertar precios, un concurso de preguntas, cuentas contrarreloj y una guerra de pintura por la escuela. La tele abre la sala, los invitados entran con el QR y ponen su mote.

## Publicar en Cloudflare

El repositorio está conectado a Cloudflare: cada cambio que llega a la rama `main` se publica solo en un par de minutos. No subas nada durante la fiesta, porque una publicación a media carrera puede cortarla.

La dirección es del estilo `https://uvalimpiadas.TU-CUENTA.workers.dev`. Ábrela en el ordenador conectado a la tele.

Para probar los juegos con un solo móvil, sin sala ni tele, añade `/solo` al final de la dirección. Se juega contra rivales de mentira y no cuenta para ninguna sala.

Para publicar a mano desde el Terminal (Node 22 o posterior): `npm install`, `npx wrangler login` y `npm run publicar`.

## Trabajar con varias IA

ChatGPT, Claude y Gemini siguen la misma guía, `AGENTS.md`, y cada juego grande tiene la suya en `docs/`. Cada IA trabaja en su rama y abre una pull request: ahí Cloudflare deja la dirección de una copia de la web con ese cambio, para probarla en el móvil sin tocar la de la fiesta. Lo que juntas en `main` se publica.

## Hacer pruebas

En la sala, el botón **Ajustes y pruebas** de la tele permite, además de elegir vueltas, circuito y bots:

- Abrir móviles de prueba en el mismo ordenador. Se manejan con el ratón o con el teclado.
- Lanzar una prueba rápida con 7 bots.
- Mostrar en cada móvil los fotogramas por segundo, la resolución y el retardo.

Sin publicar: `npm run probar` y abre http://localhost:8787 en el ordenador. Con `node test/swarm.mjs CODIGO 12` entran 12 invitados simulados.

## Los juegos

En la barra de la tele, **Juego** elige entre alternar o quedarse con uno. Al alternar, la guerra de pintura se guarda para la gran final. Los puntos se suman entre todos.

**Vuelo entre botellas:** cada toque te sube. Hay 3 intentos y dos minutos; cada obstáculo superado es un punto y solo cuenta el mejor intento. A igualdad de obstáculos, gana quien llegó más lejos.

**¡Que viene el Tió!:** carrera sin tiempo por un pueblo navideño de tres carriles, siempre recta y con el mismo recorrido para todo el mundo. Se desliza el dedo: a los lados cambia de carril, arriba salta y abajo se agacha. Se puede correr por el techo de los trenes subiendo por las rampas. Sale a 66 km/h y cada vez va más deprisa: al minuto y medio pasa de 180 km/h, y a los dos minutos es dificilísimo y llegar a tres es casi imposible. Un solo choque y el Tió te atrapa. Gana quien llegue más lejos. El imán atrae los cascabeles y con la barra llena se vuela en trineo. En el ordenador, flechas.

**¿Dónde estamos?:** cinco fotos en 360° de sitios reales. Se arrastra la foto para mirar alrededor, se toca el mapa y se confirma. Hay 45 segundos por sitio, o menos si ya ha contestado todo el mundo; si se acaba el tiempo, cuenta la última chincheta puesta. Cada sitio vale más cuanto menor es el error, y el resultado es el porcentaje de puntería. Hay 74 sitios, y no se repiten hasta que salen casi todos.

**¿Cuánto cuesta?:** cinco precios por partida, uno de cada tipo (supermercado, calle, casa, cosas de la vida y, para cerrar, uno gordo como un piso o un coche). Se juega a ojo: Nico quitó las pistas de rango. Son cosas que conoce todo el mundo (Nico pidió que fueran claras y fáciles). Se escribe el precio con el teclado y gana quien más se acerque; pasarse vale la mitad, y hasta un 1 % de error cuenta como clavado. Hay 35 segundos por precio. Primero sale siempre lo que no se ha visto, y el ordenador de la tele lo recuerda aunque abras otra sala. La práctica del móvil usa unas pocas cosas fijas para no destripar la partida.

**Sabelotodo:** seis preguntas de cultura general con cuatro opciones, para gente de 25 a 30 años. Hay una de cada nivel y dos del intermedio, en un orden distinto cada vez, y nunca se empieza por una fácil. Son 257 en total. Nico probó preguntas de lógica y prefirió estas. 20 segundos por pregunta, un solo toque, y gana quien más acierte; a igualdad de aciertos, quien los haya acertado más deprisa. Primero sale lo que no se ha visto, como en los precios, y la práctica usa un grupo aparte de 66, que el móvil va recordando. Están en `src/shared/preguntas.js`: para añadir una, copia una línea.

**Sin calculadora:** 90 segundos de cuentas, cada cual a su ritmo. Todo el mundo recibe las mismas y en el mismo orden: operaciones, series, porcentajes y, una de cada cuatro, algo de la vida real (repartir una cena, una rebaja, los minutos que faltan para las doce). Se escribe el resultado y se corrige solo al rellenar las casillas; si está mal, se vuelve a probar, y «Paso» enseña la solución y cuesta un segundo y medio. Gana quien más acierte; a igualdad, quien llegó antes. La tele solo dice quién acaba de acertar, y al final cuenta las columnas a la vez. Las cuentas se inventan en cada partida (`src/shared/mates.js`).

**Guerra de pintura:** tres minutos por las tres plantas de la escuela. Dos joysticks: el izquierdo anda y el derecho mira. Se dispara solo al apuntar a alguien o muy cerca; no hay botones de disparar ni de saltar. Cuatro bolas manchan a un rival, en la cabeza cuentan doble, y se vuelve a los 3 segundos. La vida se recupera tras 6 segundos sin recibir. Con equipos no hay fuego amigo. Se juega en vertical o en horizontal; en el ordenador, WASD, ratón y R.

El edificio sale del editor de planos: `node tools/escuela.mjs CARPETA` lo copia (solo medidas y nombres de sala) después `node tools/luz.mjs 200` calcula la luz (unos minutos) y `npm run montar` lo monta. Si se cambia el plano sin recalcular la luz, la escuela se ve gris. Los muebles se modelan en `tools/modelos.py`; el personaje, la pistola y los objetos sueltos se generaron con Meshy y `tools/meshy.py` los aligera. `MESHY=CARPETA sh tools/modelos.sh` rehace todo con Blender (CARPETA es la de los originales, que no están aquí por peso). El aspecto realista está en `public/real`: materiales, cielo y varios objetos de Poly Haven (CC0); vista aérea, contornos y alturas del barrio del Institut Cartogràfic i Geològic de Catalunya (CC BY 4.0); brazos, jugadores, sanitarios y otros objetos generados con Meshy. Con la sala local en marcha, `node test/paint.mjs` juega una partida con 20 invitados simulados.

Las fotos de lugares y de cosas son de Wikimedia Commons, Open Food Facts y Flickr, con licencia libre, y se descargan al jugar: hace falta internet. El autor y la licencia de cada una salen en pantalla.

Las cosas y sus precios están en `src/shared/prices.js` y sus fotos en `src/shared/photos.js`, enlazadas por el nombre: si cambias un nombre, cámbialo en los dos. Lo que no tenga foto sale con dibujos. El detalle de cada cosa debe dejar claro qué se paga (cuántas personas, cuánto tiempo, qué incluye), y la unidad («al mes», «por persona») sale junto al precio. Cuando la foto no es del producto exacto se avisa con «Foto de ejemplo». En el móvil, tocar la foto la agranda.

## Controles de los karts

Se juega en vertical. A la derecha, un joystick: arriba acelera, a los lados gira y abajo frena y da marcha atrás. A la izquierda, dos botones: el de arriba usa el objeto y el de abajo frena. Corriendo y girando, mantener el freno hace derrapar, y al soltarlo sale el miniturbo. En el aire, pulsar el freno hace un truco que da turbo al caer.

En el ordenador: flechas, espacio para el objeto y Mayús para frenar.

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
- Durante la carrera no se ven puestos ni puntos: el resultado sale al acabar.
- La meta se cierra 40 segundos después de la primera llegada.
- Quien entra tarde empieza con los puntos de quien va último.
- La sala, los puntos y las fotos se borran solos 24 horas después de la última carrera.

## Circuitos

- **Avenida de las Uvas:** de día entre casas y colinas, con esquinas de 90 grados, dos horquillas y un salto sobre el río. Hace falta derrapar.
- **Puerto del Turrón:** subida al pico, salto del barranco y bolas de nieve.
- **Muelle del Cava:** una botella gigante te dispara al otro lado del muelle, y hay bolas de Navidad colgadas que se balancean.

## Cambiar cosas

- `src/shared/track.js`: circuitos. `src/shared/items.js`: objetos y probabilidades. `src/shared/kart.js`: velocidad y manejo.
- `src/shared/fly.js`: dificultad del vuelo (intentos, tiempo, huecos, velocidad).
- `src/shared/run.js`: velocidad (`cruise`), huecos (`hueco`) y recorrido. `src/client/runworld.js`: su mundo, pieza a pieza. `node test/run.mjs` comprueba que siempre haya paso y `node test/tio.mjs` juega una carrera con 20 invitados simulados.
- `src/shared/paint.js`: duración, vida y premios de la guerra de pintura. `src/client/paint.js`: mandos y ayuda al apuntar. `src/client/luz.js`: materiales, brillos, cielo y calle.
- `src/shared/geo.js`: lugares, tiempo por sitio y puntuación. Para añadir uno, copia una línea de la lista con otra foto esférica (el doble de ancha que de alta) de Wikimedia Commons.
- `src/shared/prices.js`: lista de precios, con su fuente. Para añadir algo, copia una línea y cambia nombre, detalle, icono, precio, grupo y fuente; si el icono es nuevo, ejecuta `tools/icons.mjs` (Fluent Emoji de Microsoft, licencia MIT).
- `src/shared/trivia.js`: tiempo, reparto y desempate de Sabelotodo. `node test/trivia.mjs` revisa las preguntas y juega una partida con 20 invitados simulados.
- `src/shared/price.js`: tiempo, puntuación y reparto de los precios.
- `tools/world.mjs`: genera el mapa `public/world.json` (nombres de países y ciudades).
- `src/client/art.js`: personajes, iconos y colores. `src/client/scene.js`: escenarios 3D.
- `src/server/room.js`: sala, puntos y premios.

Tras cambiar algo de `src/client` o `src/shared`: `npm run montar` y subir los cambios a `main`.

## Idiomas, presentaciones y resumen

- **Idioma:** al entrar por primera vez, cada móvil elige español o inglés, y se puede cambiar arriba a la derecha. La tele tiene el suyo, en la portada y en «Ajustes y pruebas».
- **Presentaciones:** antes de cada prueba sale una animación de 17 segundos que explica el juego. Se puede saltar con «Salir ya».
- **Resumen de la noche:** «Terminar y ver el resumen» enseña en la tele los números, el mejor de cada juego, la evolución de los puestos, las distinciones y el podio. Al acabar, cada móvil enseña el suyo, que se puede guardar o compartir como imagen. En «Ajustes y pruebas» y en `/solo` hay uno de ejemplo.
