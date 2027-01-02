const C='estoylibre',B=registration.scope,E=new URL(location.href).searchParams.get('e')||'',NO=['mapas/','cdn-cgi/'].map(x=>B+x);
const L=['','Libre.js','Motor.js','Ajustes.js','Sello.js','Geo.js','Tarifa.js','Mapa.js','MapaW.js','Calles.js','Buscar.js','Qr.js','Chat.js','Archivos.js','Ui.js','estilo.css','paises.json','precios.json','manifest.json','icono.svg','icono.png','cat.mp3','lib/leaflet/leaflet.js','lib/leaflet/leaflet.css','lib/qr/index.js','lib/qr/decode.js','lib/p2p/p2p.js'];
const PI=async(u,t,k=u)=>{const r=await fetch(u,{cache:'no-cache',signal:AbortSignal.timeout(t)});if(r.status>=500)throw Error(r.status);if(r.status===200)await(await caches.open(C)).put(k,r.clone()).catch(()=>{});return r;};
const BU=async u=>{
  const c=await caches.match(u);
  try{return await PI(u,c?3000:15000);}catch(e){if(c)return c;}
  if(E)try{const r=await PI(E+u.slice(B.length),8000,u);if(r.ok)return r;}catch(e){}
  return Response.error();
};
addEventListener('install',e=>{skipWaiting();e.waitUntil(Promise.all(L.map(u=>PI(B+u,15000))));});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  const u=e.request.url.split(/[?#]/)[0];
  if(e.request.method!=='GET'||e.request.headers.has('range')||!u.startsWith(B)||NO.some(x=>u.startsWith(x)))return;
  e.respondWith(BU(u));
});
addEventListener('notificationclick',e=>{
  e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')));
});
