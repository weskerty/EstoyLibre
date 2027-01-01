# Estoy Libre

Pedi moto o coche - Alternativa a Taxi/Bolt/Uber. Gratis, sin cuenta, sin comision y sin servidor propio.

Usar: https://git.cheagana.com/EstoyLibre/

*Free ride hailing on the web. No accounts, no fees, no backend: drivers and riders find each other over public Nostr relays. Anyone can host a copy and it joins the same network. MIT.*

## Que hace

- El cliente marca en el mapa donde lo buscan y a donde va. La app llama a los 3 libres mas cercanos a la vez; el primero que acepta viene. A los 15 segundos sin respuesta suma mas.
- El chofer toca "estoy libre", y cuando lo piden suena un gato: ve la distancia, el largo del viaje y lo que va a cobrar, y decide.
- El precio sale de la distancia por calle. Cada telefono mide y calcula por su cuenta; si no coinciden, el viaje se cancela solo. Se paga directo al chofer.
- Viaje en vivo en el mapa, aviso de llegada, codigo de 4 numeros o QR al subir.
- Chat con audios, fotos y llamada.
- Choferes guardados con ⭐: se los llama primero si estan a menos de 15 km. Si los dos se guardan, se ve su lugar exacto.
- Recargar la pagina no pierde el viaje. Si uno cancela con el otro desconectado, se entera al volver.
- En Android suena con la pantalla apagada (boton en "Estas libre").
- Se instala desde el navegador. No pide datos personales.

## Como esta hecho

Sin compilar y sin dependencias que instalar: HTML, CSS y modulos de JavaScript.

| Archivo | Que es |
|---|---|
| `Motor.js` | pedidos, llamadas a choferes, viaje y contactos. Sin pantalla: se prueba solo |
| `Libre.js` | mapa y panel |
| `Chat.js` `Archivos.js` | chat, audios, fotos (cifrados, en servidores Blossom) y llamada |
| `Tarifa.js` | precio por pais, medicion por calle y control de la distancia |
| `Qr.js` | crear y leer el QR del codigo |
| `Geo.js` | zonas del mapa (geohash) y distancias |
| `Ui.js` | botones y ventanas |

La conexion, el cifrado y el chat son de [P2P](https://github.com/weskerty/P2P), que se carga de `../P2P/1/p2p.js`.

Probar: clonar este repo y P2P uno al lado del otro, `python3 -m http.server` en la carpeta que los contiene y abrir `/EstoyLibre/?red=prueba` (`red` = lista aparte, para no aparecer en la real). `node pruebas/motor.mjs` corre las pruebas; con un nombre (`viaje`, `siguiente`, `recarga`, `mudo`, `favorito`, `trampa`, `malo`) corre una sola.

Copia propia: bifurcar este repo y P2P, o cambiar en `index.html` la direccion de `p2p` por `https://git.cheagana.com/P2P/1/p2p.js`. Mientras `ET` de `Motor.js` sea igual, todas las copias comparten choferes y clientes.

## Precio

`TF` de `Tarifa.js`, por pais: base, por kilometro y minimo de moto y coche, redondeado para arriba. Hoy Paraguay y uno general en dolares (en centavos). Agregar un pais = una linea ahi y su huso horario en `ZH`. Todas las copias de la red tienen que usar los mismos numeros: si difieren, los viajes se cancelan.

Los kilometros son por calle, con los servidores libres de rutas de OpenStreetMap (`SR`, con uno de respaldo). Si ninguno responde se usa la linea recta por 1,35 y se avisa. Esos servidores son comunitarios y aceptan pocos pedidos por minuto: una copia con mucho uso necesita el suyo ([OSRM](https://github.com/Project-OSRM/osrm-backend)).

Ningun lado confia en el otro:

- El cliente manda los kilometros, nunca el precio. El chofer calcula el precio con su propia tarifa.
- El chofer acepta con su precio. Si no es igual al que calculo el cliente, el cliente lo descarta y sigue buscando.
- Al confirmar, el chofer recibe los puntos exactos, controla que esten en las zonas del pedido y mide el viaje por su cuenta. Si el cliente achico la distancia, se cancela antes de salir.

## Protocolo

Libre: evento Nostr `30078` (se reemplaza), firmado por el chofer, vence a los 10 minutos y se renueva cada 4.

- Etiquetas: `d` y `t` = `estoylibre:1`, `g` = geohash de 6 letras a 1 (la mas fina, ~1 km), `n` nombre, `expiration`.
- Contenido: `{"m":"l","s":"moto","x":"detalle","z":0}`. `m` `l` libre, `x` dejo de estar. `s` `moto` o `coche`. `z` 1 = ubicacion aproximada.

Pedido: nunca es publico. Mensajes cifrados de uno a uno (sobre `21059`, no se guarda; `1059` si tiene que llegar aunque el otro este desconectado) con `{"k":tipo,"i":id,...}`. `i` = 12 hexadecimales por busqueda.

| `k` | De | Datos |
|---|---|---|
| `q` | cliente | pide: `s`, `x` nota, `km` del viaje, `l` 1 = en linea recta, `tf` tarifa, `g` zona de salida, `h` zona de destino, `n` nombre |
| `k` `n` `o` | chofer | le esta sonando / no quiere / ocupado |
| `y` | chofer | acepta: `v` vehiculo, `c` chapa, `n` nombre, `pr` precio que calculo |
| `v` | cliente | confirma con los puntos exactos de salida `a`,`o` y destino `ta`,`to` |
| `g` | chofer | posicion en vivo `a`,`o`, cada 4 a 12 segundos |
| `l` / `r` | chofer / cliente | llegue / recibido |
| `p` | chofer, cliente | codigo `n` / `ok` 1 o 0 |
| `f` `c` | los dos | termino / cancelo (se guardan 6 horas). `w` 1 = lo lleva otro, `d` 1 = no coincide el precio o la distancia |
| `e` | los dos | lugar exacto entre los que se guardaron mutuamente |
| `w` | los dos | llamada de voz (WebRTC) |

Lo que ve cada uno: todos, el nombre y la zona del chofer; el chofer al que le suena, la zona del cliente y del destino; el que acepta, los puntos exactos de salida y destino. El servidor de rutas y el buscador reciben los puntos, sin nombre.

El QR es la direccion de la app con `#c` y el codigo: se lee desde la app o con la camara del telefono.

## Que falta

- iPhone: recibir pedidos con la pantalla apagada, sin probar.
- Con otra app adelante o la pantalla apagada el navegador puede dejar de dar la posicion: el cliente ve "ubicacion de hace N". Una app lo resolveria.
- Llamadas entre dos telefonos con datos moviles: van directo de uno a otro y algunas redes no lo dejan. No hay servidor intermediario.
- Tarifas de mas paises. Otros idiomas.
- No hay verificacion de personas ni administrador: cada uno bloquea a quien quiera.

## Licencia y menciones

Codigo: [MIT](LICENSE). Lo de otros autores mantiene su licencia: [LICENCIAS.txt](LICENCIAS.txt).

- [Leaflet](https://leafletjs.com) 1.9.4, Volodymyr Agafonkin y CloudMade, BSD-2-Clause
- [qr](https://github.com/paulmillr/qr) 0.5.2, Paul Miller, MIT
- Mapa y buscador: [OpenStreetMap](https://www.openstreetmap.org/copyright) y sus colaboradores, ODbL
- Rutas: [OSRM](https://project-osrm.org/), en los servidores de [FOSSGIS](https://routing.openstreetmap.de/about.html)
- [P2P](https://github.com/weskerty/P2P), MIT, con [noble](https://paulmillr.com/noble/) y [nostr-tools](https://github.com/nbd-wtf/nostr-tools)
- Ideas, sin usar su codigo: [Ridestr](https://github.com/variablefate/ridestr) (llamar por tandas, codigo al subir, mostrar la ubicacion de a poco, choferes de confianza) y [LibreTaxi](https://github.com/ro31337/libretaxi) (trato directo, sin intermediario)
- Gato, icono y el resto: cheagana.com
