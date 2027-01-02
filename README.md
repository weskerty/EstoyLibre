# Estoy Libre

Pedi moto o coche - Alternativa a Taxi/Bolt/Uber. Gratis, sin comision y sin servidor que maneje los viajes.

Usar: https://estoy.cheagana.com/

*Free ride hailing on the web. No fees, no dispatch server: drivers and riders find each other over public Nostr relays, and trips are measured on the phone with OpenStreetMap roads for all of Latin America. Accounts are optional and only add a verified badge. Anyone can host a copy and it joins the same network. MIT.*

## Que hace

- El cliente marca en el mapa donde lo buscan y a donde va. La app llama a los 3 choferes verificados mas cercanos a la vez; el primero que acepta viene. A los 15 segundos sin respuesta suma mas. Si el siguiente queda mas lejos y el viaje sale mas, pregunta antes; a mas de 100 km no llama a nadie.
- Si no hay verificados cerca, o nadie acepta en 45 segundos, pregunta antes de llamar a los que no estan verificados, y despues antes de llamar a los que el cliente bloqueo.
- El chofer toca "estoy libre", y cuando lo piden suena un gato: ve la distancia, el largo del viaje y lo que va a cobrar, y decide.
- El precio sale de la distancia por calle y del pais. Cada telefono mide y calcula por su cuenta; si no coinciden, el viaje se cancela solo. Se paga directo al chofer.
- Las calles de la zona se guardan en el telefono: medir un viaje no usa ningun servidor.
- Viaje en vivo en el mapa, aviso de llegada, codigo de 4 numeros o QR al subir.
- Chat con audios, fotos y llamada, hasta 24 horas despues del viaje.
- Bloquear, y quejas por correo con los datos del viaje (`correo` en `Ajustes.js`).
- Recargar la pagina no pierde el viaje. Si uno cancela con el otro desconectado, se entera al volver.
- En Android suena con la pantalla apagada (boton en "Estas libre").
- Se instala desde el navegador.

## Como esta hecho

Sin compilar y sin dependencias que instalar: HTML, CSS y modulos de JavaScript.

| Archivo | Que es |
|---|---|
| `Motor.js` | pedidos, llamadas a choferes, viaje y contactos. Sin pantalla: se prueba solo |
| `Libre.js` | mapa y panel |
| `Chat.js` `Archivos.js` | chat, audios, fotos (cifrados, en servidores Blossom) y llamada |
| `Ajustes.js` | direcciones y llaves publicas: lo unico que cambia una copia |
| `Sello.js` | cuentas verificadas y expulsadas |
| `Tarifa.js` | precio por pais y hora, y control de la distancia |
| `Mapa.js` `MapaW.js` | bajar y guardar el mapa de calles, en un hilo aparte |
| `Calles.js` | armar el grafo de calles y buscar el camino (A*) |
| `Buscar.js` | buscar calles, esquinas, lugares y ciudades, y dar nombre a un punto |
| `mapas/` | programas que arman el mapa (los corre GitHub) |
| `paises.json` `precios.json` | fronteras y precios de respaldo |
| `Qr.js` | crear y leer el QR del codigo |
| `Geo.js` | zonas del mapa (geohash) y distancias |
| `Ui.js` | botones y ventanas |

La conexion, el cifrado y el chat son de [P2P](https://github.com/weskerty/P2P), incluida en `lib/p2p/`.

Probar: `python3 -m http.server` en la carpeta y abrir `/?red=prueba` (`red` = lista aparte, para no aparecer en la real). `node pruebas/motor.mjs` corre las pruebas (pide [P2P](https://github.com/weskerty/P2P) clonado al lado); con un nombre (`viaje`, `siguiente`, `recarga`, `mudo`, `verificar`, `bloqueo`, `baneado`, `precio`, `trampa`, `malo`) corre una sola.

Copia propia: bifurcar este repo y prender Pages (Source: GitHub Actions). Anda en la raiz de un dominio o en una carpeta. En `Ajustes.js`, `espejo` = otra direccion con la MISMA copia, o `''`. Mientras `ET` de `Motor.js` sea igual, todas las copias comparten choferes y clientes.

## Cuentas

En `estoy.cheagana.com` hay que entrar con una cuenta para pedir o publicarse. Las copias no lo necesitan (`hosts` de `Ajustes.js`): funcionan igual y su gente aparece "sin verificar".

- La cuenta confirma el numero de telefono una vez. El servidor firma un sello con un codigo de cuenta al azar y la llave del telefono, y vale 30 dias. Ni el sello ni la red llevan el numero.
- Cada telefono comprueba el sello del otro con la llave publica `sello`, sin preguntarle al servidor. Si el servidor cae, los que ya entraron siguen funcionando.
- Las cuentas expulsadas van en la misma lista firmada que los precios y desaparecen para todos.
- Cerrar en todos los telefonos, cambiar la contrasena o el numero: el servidor deja de renovar esos sellos y la lista firmada lleva 30 dias `{codigo: fecha}`; un sello de esa fecha o anterior no vale para nadie. La app lee la lista al abrir y cada media hora; si su sello quedo anulado, o tiene mas de 2 dias, recien ahi le pregunta al servidor. Evento `21779`, contenido `{"b":[expulsados],"r":{codigo:fecha}}`.

Una copia puede aceptar nuestros sellos, que es lo que hace sin cambiar nada, o poner su propia llave y su propio servidor.

## Precio

`precios.json`, firmado con la llave `llave` de `Ajustes.js`: por pais, base, por kilometro y minimo de moto y coche, redondeado para arriba. Se baja de `precios`; si los dos telefonos tienen versiones distintas, el que tiene la nueva se la pasa al otro. Sin conexion con ninguno se usa el `precios.json` del repo. De 23 a 4, hora del lugar, se multiplica por 1,5.

El pais y la hora salen de la zona donde empieza el viaje, no del telefono: cambiar el idioma o el reloj no cambia el precio. Fuera de los paises de la lista vale `XX`, en dolares.

Ningun lado confia en el otro:

- El cliente manda los kilometros, nunca el precio. El chofer calcula el precio por su cuenta.
- El chofer acepta con su precio. Si no es igual al que calculo el cliente, el cliente lo descarta y sigue buscando.
- Al confirmar, el chofer recibe los puntos exactos, controla que esten en las zonas del pedido y mide el viaje por su cuenta. Si el cliente achico la distancia, se cancela antes de salir.

## Donde vive

`estoy.cheagana.com` (Cloudflare Pages) tiene la app y los mapas. GitHub Pages lleva un espejo de la app sola, por si el otro cae.

La app entera queda guardada en el telefono. `sw.js` pide cada archivo al sitio; con error o a los 3 segundos usa la copia del telefono, y lo que falte lo saca del espejo.

## Mapa de calles

`.github/workflows/mapas.yml` corre el 3 de cada mes: baja de [Geofabrik](https://download.geofabrik.de) las regiones de `PAISES`, deja solo las calles para autos, las corta en cuadros de medio grado agrupados en paquetes y los deja en un solo `mapas.tar` en el Release `mapas`, que se reemplaza, con el SHA-256 de cada uno en `lista.json`. La app los busca en las direcciones de `mapas` de `Ajustes.js`, en orden: la carpeta `mapas/` del sitio y estoy.cheagana.com, asi que una copia anda sin publicar los suyos; para usarlos, descomprimirlos ahi. Otra region = cambiar `PAISES` y correrlo a mano desde Actions.

El telefono guarda los paquetes en su disco (OPFS): los que quedan a menos de 200 km de donde esta (50 km con el ahorro de datos prendido), de 3 a 27 MB segun el lugar, nombres incluidos; un viaje mas lejos baja los que le faltan. Toda Latinoamerica son 301 MB. Comprueba cada uno y el mes siguiente baja los que cambiaron. Para medir abre solo los cuadros del viaje. Comparado con OSRM en 60 viajes por Asuncion: diferencia tipica 0,7 %, 9 de cada 10 menos de 9 %; entre ciudades, menos de 0,3 %.

Sin OPFS, fuera del mapa o a mas de 400 km se usan los servidores libres de rutas de OpenStreetMap; si tampoco responden, la linea recta por 1,35, y se avisa.

Los nombres van aparte, por los mismos paquetes (`.nom`, JSON comprimido: `s` calles, `x` esquinas en columnas calle, otra calle, latitud y longitud, `p` lugares y `q` sus puntos; todo en diferencias, en 1/10000 de grado) mas `ciudades.nom`. Paraguay: 0,8 MB. Busca en el telefono mientras se escribe, sin servidor; "Buscar mas lugares" usa [Nominatim](https://operations.osmfoundation.org/policies/nominatim/), que no permite buscar mientras se escribe.

Falta una calle? Se agrega en [OpenStreetMap](https://www.openstreetmap.org/fixthemap) y llega con el mapa del mes siguiente.

## Protocolo

Libre: evento Nostr `30078` (se reemplaza), firmado por el chofer, vence a los 10 minutos y se renueva cada 4.

Servidores, en `Ajustes.js`: `nostr` para choferes libres y pedidos, todos a la vez (dos copias de la app se ven si comparten al menos uno); `vivo` para la ubicacion en viaje, que es casi todo el trafico: cada `segundos.todos` un aviso va igual por todos, y si `vivo` no anda van todos; `chat` para los mensajes, que se guardan 30 dias. `mc.cheagana.com` es de cheagana.com: con mucho uso, pone el tuyo (acepta los tipos 21059 y 30078).

Cada cuanto manda la ubicacion el chofer, tambien en `Ajustes.js`: `segundos:{marcha:15,parado:30,todos:45}`. Entre aviso y aviso el coche se desliza en el mapa del cliente.

- Etiquetas: `d` y `t` = `estoylibre:2`, `g` = geohash de 6 letras a 1 (la mas fina, ~1 km), `expiration`.
- Contenido: `{"m":"l","s":"moto","z":0,"v":{sello}}`. `m` `l` libre, `x` dejo de estar. `s` `moto` o `coche`. `z` 1 = ubicacion aproximada. `v` falta si no esta verificado.

Sello: `{"c":codigo de cuenta,"t":creado,"x":vence,"s":firma}`. La firma es la del evento Nostr `21777` con `pubkey` = `sello`, `created_at` = `t`, etiquetas `[["p",llave del telefono],["c",c],["expiration","x"]]` y contenido vacio.

Pedido: nunca es publico. Mensajes cifrados de uno a uno (sobre `21059`, no se guarda; `1059` si tiene que llegar aunque el otro este desconectado) con `{"k":tipo,"i":id,...}`. `i` = 12 hexadecimales por busqueda.

| `k` | De | Datos |
|---|---|---|
| `q` | cliente | pide: `s`, `x` nota, `km` del viaje, `l` 1 = en linea recta, `d` km que hace el chofer para buscarlo (3 si falta), `hr` hora, `tv` version de los precios, `g` zona de salida, `h` zona de destino, `n` nombre, `v` sello |
| `t` / `T` | los dos | pide / manda la tabla de precios firmada |
| `k` `n` `o` | chofer | le esta sonando / no quiere / ocupado |
| `y` | chofer | acepta: `v` vehiculo, `c` chapa, `x` detalle, `n` nombre, `pr` precio que calculo |
| `v` | cliente | confirma con los puntos exactos de salida `a`,`o` y destino `ta`,`to` |
| `g` | chofer | posicion en vivo `a`,`o`, cada `segundos.marcha` o `segundos.parado`; si avanza mas rapido que 4 km + 150 km/h contra la `d` del pedido, el cliente cancela con `d` 1 y sigue buscando |
| `l` / `r` | chofer / cliente | llegue / recibido |
| `p` | chofer, cliente | codigo `n` / `ok` 1 o 0 |
| `f` `c` | los dos | termino / cancelo (se guardan 6 horas). `w` 1 = lo lleva otro, `d` 1 = no coincide el precio o la distancia |
| `w` | los dos | llamada de voz (WebRTC) |

Lo que ve cada uno: todos, que hay una moto o un coche libre en una zona de 1 km, sin nombre; el chofer al que le suena, el nombre del cliente, su zona y la del destino; el que acepta, los puntos exactos de salida y destino. Lo que se busca no sale del telefono, salvo con "Buscar mas lugares": OpenStreetMap recibe ese texto, sin nombre.

El QR es la direccion de la app con `#c` y el codigo: se lee desde la app o con la camara del telefono.

## Que falta

- iPhone: recibir pedidos con la pantalla apagada, sin probar.
- Con otra app adelante o la pantalla apagada el navegador puede dejar de dar la posicion: el cliente ve "ubicacion de hace N". Una app lo resolveria.
- Llamadas entre dos telefonos con datos moviles: van directo de uno a otro y algunas redes no lo dejan. No hay servidor intermediario.
- Otros idiomas.
- El sello confirma un numero de telefono, no la identidad ni el registro de conducir.

## Licencia y menciones

Codigo: [MIT](LICENSE). Lo de otros autores mantiene su licencia: [LICENCIAS.txt](LICENCIAS.txt).

- [Leaflet](https://leafletjs.com) 1.9.4, Volodymyr Agafonkin y CloudMade, BSD-2-Clause
- [qr](https://github.com/paulmillr/qr) 0.5.2, Paul Miller, MIT
- Mapa y buscador: [OpenStreetMap](https://www.openstreetmap.org/copyright) y sus colaboradores, ODbL
- Calles y fronteras: [OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL, bajadas de [Geofabrik](https://www.geofabrik.de) y procesadas con [osmium](https://osmcode.org)
- Rutas de respaldo: [OSRM](https://project-osrm.org/), en los servidores de [FOSSGIS](https://routing.openstreetmap.de/about.html)
- [P2P](https://github.com/weskerty/P2P), MIT, con [noble](https://paulmillr.com/noble/) y [nostr-tools](https://github.com/nbd-wtf/nostr-tools)
- Ideas, sin usar su codigo: [Ridestr](https://github.com/variablefate/ridestr) (llamar por tandas, codigo al subir, mostrar la ubicacion de a poco, choferes de confianza) y [LibreTaxi](https://github.com/ro31337/libretaxi) (trato directo, sin intermediario)
- Gato, icono y el resto: cheagana.com
