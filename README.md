# Estoy Libre

Pedi moto o coche - Alternativa a Taxi/Bolt/Uber. Gratis, sin cuenta, sin comision y sin servidor propio.

Usar: https://git.cheagana.com/EstoyLibre/

*Free ride hailing on the web. No accounts, no fees, no backend: drivers and riders find each other over public Nostr relays. Anyone can host a copy and it joins the same network. MIT.*

## Que hace

- El cliente marca en el mapa donde lo buscan y a donde va. La app llama a los 3 libres mas cercanos a la vez; el primero que acepta viene. A los 15 segundos sin respuesta suma mas.
- El chofer toca "estoy libre", y cuando lo piden suena un gato: ve la distancia, el largo del viaje y lo que ofrecen, y decide.
- Viaje en vivo en el mapa, aviso de llegada, codigo de 4 numeros al subir.
- Chat con audios, fotos y llamada. El precio se arregla ahi.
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
| `Geo.js` | zonas del mapa (geohash) y distancias |
| `Ui.js` | botones y ventanas |

La conexion, el cifrado y el chat son de [P2P](https://github.com/weskerty/P2P), que se carga de `../P2P/1/p2p.js`.

Probar: clonar este repo y P2P uno al lado del otro, `python3 -m http.server` en la carpeta que los contiene y abrir `/EstoyLibre/?red=prueba` (`red` = lista aparte, para no aparecer en la real). `node pruebas/motor.mjs` corre las pruebas; con un nombre (`viaje`, `siguiente`, `recarga`, `mudo`, `favorito`, `malo`) corre una sola.

Copia propia: bifurcar este repo y P2P, o cambiar en `index.html` la direccion de `p2p` por `https://git.cheagana.com/P2P/1/p2p.js`. Mientras `ET` de `Motor.js` sea igual, todas las copias comparten choferes y clientes.

## Protocolo

Libre: evento Nostr `30078` (se reemplaza), firmado por el chofer, vence a los 10 minutos y se renueva cada 4.

- Etiquetas: `d` y `t` = `estoylibre:1`, `g` = geohash de 6 letras a 1 (la mas fina, ~1 km), `n` nombre, `expiration`.
- Contenido: `{"m":"l","s":"moto","x":"detalle","z":0}`. `m` `l` libre, `x` dejo de estar. `s` `moto` o `coche`. `z` 1 = ubicacion aproximada.

Pedido: nunca es publico. Mensajes cifrados de uno a uno (sobre `21059`, no se guarda; `1059` si tiene que llegar aunque el otro este desconectado) con `{"k":tipo,"i":id,...}`. `i` = 12 hexadecimales por busqueda.

| `k` | De | Datos |
|---|---|---|
| `q` | cliente | pide: `s`, `x` nota, `of` oferta, `g` zona de salida, `h` zona de destino, `n` nombre |
| `k` `n` `o` | chofer | le esta sonando / no quiere / ocupado |
| `y` | chofer | acepta: `v` vehiculo, `c` chapa, `n` nombre |
| `v` | cliente | confirma con el punto exacto `a`,`o` |
| `g` | chofer | posicion en vivo `a`,`o`, cada 4 a 12 segundos |
| `l` / `r` | chofer / cliente | llegue / recibido |
| `p` | chofer, cliente | codigo `n` / `ok` 1 o 0, con el destino exacto |
| `f` `c` | los dos | termino / cancelo (se guardan 6 horas). `w` 1 = lo lleva otro |
| `e` | los dos | lugar exacto entre los que se guardaron mutuamente |
| `w` | los dos | llamada de voz (WebRTC) |

Lo que ve cada uno: todos, el nombre y la zona del chofer; el chofer al que le suena, la zona del cliente y del destino; el que acepta, el punto exacto de salida; el destino exacto, recien con el codigo.

## Que falta

- iPhone: recibir pedidos con la pantalla apagada, sin probar.
- Con otra app adelante o la pantalla apagada el navegador puede dejar de dar la posicion: el cliente ve "ubicacion de hace N". Una app lo resolveria.
- Otros idiomas.
- No hay verificacion de personas ni administrador: cada uno bloquea a quien quiera.

## Licencia y menciones

Codigo: [MIT](LICENSE). Lo de otros autores mantiene su licencia: [LICENCIAS.txt](LICENCIAS.txt).

- [Leaflet](https://leafletjs.com) 1.9.4, Volodymyr Agafonkin y CloudMade, BSD-2-Clause
- Mapa y buscador: [OpenStreetMap](https://www.openstreetmap.org/copyright) y sus colaboradores, ODbL
- [P2P](https://github.com/weskerty/P2P), MIT, con [noble](https://paulmillr.com/noble/) y [nostr-tools](https://github.com/nbd-wtf/nostr-tools)
- Ideas, sin usar su codigo: [Ridestr](https://github.com/variablefate/ridestr) (llamar por tandas, codigo al subir, mostrar la ubicacion de a poco, choferes de confianza) y [LibreTaxi](https://github.com/ro31337/libretaxi) (oferta en el pedido, arreglo directo)
- Gato, icono y el resto: cheagana.com
