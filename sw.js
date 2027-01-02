const C='estoylibre',P=new URL('../P2P/1/p2p.js',registration.scope).href,MA=registration.scope+'mapas/';
const L=['./','Libre.js','Motor.js','Ajustes.js','Sello.js','Geo.js','Tarifa.js','Mapa.js','MapaW.js','Calles.js','Buscar.js','Qr.js','Chat.js','Archivos.js','Ui.js','estilo.css','paises.json','precios.json','manifest.json','icono.svg','icono.png','cat.mp3','lib/leaflet/leaflet.js','lib/leaflet/leaflet.css','lib/qr/index.js','lib/qr/decode.js',P];
const RE=async u=>{const r=await fetch(u,{cache:'no-cache',signal:AbortSignal.timeout(6000)});if(r.status===200)await(await caches.open(C)).put(u,r.clone()).catch(()=>{});return r;};
addEventListener('install',e=>{skipWaiting();e.waitUntil(Promise.all(L.map(u=>RE(new URL(u,registration.scope).href))));});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  const u=e.request.url.split(/[?#]/)[0];
  if(e.request.method!=='GET'||e.request.headers.has('range')||u.startsWith(MA)||!u.startsWith(registration.scope)&&u!==P)return;
  e.respondWith(RE(u).catch(async()=>await caches.match(u)||Response.error()));
});
addEventListener('notificationclick',e=>{
  e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')));
});
