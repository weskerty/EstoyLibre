/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{MT1,SV,CJ}from'./Motor.js';
import{KT,KE,KM,MI}from'./Geo.js';
import{PA1,PX1,PF1,RU1}from'./Tarifa.js';
import{CT1}from'./Chat.js';
import{QV1,QL1}from'./Qr.js';
import{D,$,E,BT,IB,CD,H,T,R,AB,CE,CT,OV,SY}from'./Ui.js';
const TI0='Estoy Libre',ST={p:0},T0=Date.now(),SN=new Audio('cat.mp3'),L=window.L;
let map=null,CG=null,LN=[],MR={},FX=null,RG1={},KP='',KM0='',KV='',MT=0,SEL='',UL=null,TD=0,GT=0,wi=null,WL=null,wb=0,RG=null,CX=null;
const SU=n=>{
  clearTimeout(GT);SN.loop=n>1;navigator.vibrate?.(Array(n).fill([300,450]).flat());if(!n)return SN.pause();
  SN.currentTime=0;SN.muted=false;SN.play().catch(()=>{});GT=setTimeout(()=>{SN.loop=false;},n*750-300);
};
SN.onpause=()=>{if(SN.loop)setTimeout(()=>{if(SN.loop)SN.play().catch(()=>{});},600);};
const PS=()=>{if(SN.loop||!SN.paused)return;SN.muted=true;SN.play().then(()=>{if(SN.loop||!SN.muted)return;SN.pause();SN.currentTime=0;SN.muted=false;},()=>{SN.muted=false;});};
addEventListener('pointerup',PS,{once:true});
let SB=null;
const BS=()=>!!SB&&!SB.paused,BO=n=>{
  if(!n)return SB?.pause();
  if(!SB){
    const n=8e4,b=new DataView(new ArrayBuffer(44+n*2)),s=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));
    s(0,'RIFF');b.setUint32(4,36+n*2,true);s(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,8000,true);b.setUint32(28,16000,true);b.setUint16(32,2,true);b.setUint16(34,16,true);s(36,'data');b.setUint32(40,n*2,true);
    for(let i=0;i<n;i++)b.setInt16(44+i*2,Math.round((Math.random()-.5)*60),true);
    SB=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));SB.loop=true;SB.onplay=SB.onpause=()=>D1();
  }
  if(navigator.mediaSession)navigator.mediaSession.metadata=new MediaMetadata({title:'Estas libre',artist:'Estoy Libre',artwork:[{src:'icono.png',sizes:'512x512',type:'image/png'}]});
  SB.play().catch(()=>{});
};
const AV1=t=>{if(D.hidden&&self.Notification?.permission==='granted')RG?.showNotification(t,{tag:'el',renotify:true,icon:'icono.png',requireInteraction:!!M.LL}).catch(()=>{});};
const M=window.__EL=MT1({red:new URLSearchParams(location.search).get('red')?.slice(0,40),on:()=>{if(!TD)TD=setTimeout(()=>{TD=0;D1();},80);},suena:SU,avisa:AV1,oculto:()=>D.hidden,abierto:()=>C.abierto(),llamada:(p,d)=>C.llamada(p,d)}),C=CT1(M,SU,AV1);
const NM=n=>n.n+' #'+n.p.slice(-4),IC=s=>SV[s][0],DS=n=>n.d==null?'':n.z?'distancia sin confirmar':'a '+(n.e?KE(n.d):KM(n.d)),TZ=PA1(),KK=k=>String(k).replace('.',',')+' km';
const CB=(p,n)=>{const b=IB('💬','Chat',()=>C.abre(p,n));b.dataset.c=p;return b;},LB=(p,n)=>C.llama?IB('📞','Llamar',()=>C.llama(p,n)):null;
const IN=(t,v,o)=>{const i=E('input',{value:v||'',autocomplete:'off',...o});return[E('label',{},t,i),i];};
const IR=(a,o)=>R(...[['🗺️ Google Maps','https://www.google.com/maps/dir/?api=1&destination='+a+','+o],['🧭 Waze','https://waze.com/ul?ll='+a+','+o+'&navigate=yes']].map(([t,u])=>E('a',{href:u,target:'_blank',rel:'noopener',textContent:t,className:'B'})));
const PD=(n,t)=>E('div',{className:'ST'},...Array.from({length:t},(_,i)=>E('i',{className:i<n?'on':''}))),AC=(...x)=>E('div',{className:'AC'},...x);
const PZ=(w,t,g)=>CD(E('div',{className:'PX'},E('span',{textContent:t}),E('b',{textContent:PF1(w.tf,w.pr)})),E('small',{textContent:KK(w.k)+(w.l?' en linea recta':' por calle')+(g||'')}));
const PS1=(i,t,x,b)=>CD(E('div',{className:'DR'},E('span',{className:'AO',textContent:i}),E('div',{},E('b',{textContent:t}),x?E('small',{textContent:x}):null),b?E('span',{className:'CH',textContent:b}):null));

const FR=()=>{const r=$('P').getBoundingClientRect(),w=innerWidth,h=innerHeight;return r.width<w*.7?{x:(r.right+w)/2,y:h/2,l:r.right,b:0}:{x:w/2,y:(70+r.top)/2,l:0,b:h-r.top};};
const VC=(c,z,n)=>{const f=FR(),s=map.getSize(),p=map.project(c,z).subtract([f.x-s.x/2,f.y-s.y/2]);map.setView(map.unproject(p,z),z,{animate:!!n});};
const CP=f=>{f=f||FR();return map.containerPointToLatLng([f.x,f.y]);};
const RZ=()=>{
  const f=FR(),v=FX;FX=f;D.documentElement.style.setProperty('--PH',f.b+'px');$('PI').style.left=f.x+'px';$('PI').style.top=f.y+'px';
  if(v&&(v.x!==f.x||v.y!==f.y))if(ST.p===1||ST.p===2)VC(CP(v),map.getZoom());else MP();
};
const US=[],NC=new Map(),NO1=async(u,o)=>(await fetch('https://nominatim.openstreetmap.org/'+u+'?'+new URLSearchParams({format:'jsonv2','accept-language':navigator.language||'es',...o}),{signal:AbortSignal.timeout(10000)})).json();
const NA=(a,o)=>{
  const u=US.find(u=>KT(u.a,u.o,a,o)<.06);if(u)return u.t;
  const k=a.toFixed(4)+','+o.toFixed(4);if(NC.has(k))return NC.get(k);NC.set(k,'');
  NO1('reverse',{lat:a.toFixed(5),lon:o.toFixed(5),zoom:18}).then(j=>{const d=j.address||{};NC.set(k,[[d.road||j.name,d.house_number].filter(Boolean).join(' '),d.neighbourhood||d.suburb||d.city||d.town||d.village].filter(Boolean).join(', ').slice(0,80));D1();}).catch(()=>{});return'';
};
async function BD(f,i,r){
  f.preventDefault();const q=i.value.trim();if(!q)return;i.blur();r.replaceChildren(T('Buscando...'));
  try{
    const b=map.getBounds().pad(8),j=await NO1('search',{limit:5,q,viewbox:[b.getWest(),b.getNorth(),b.getEast(),b.getSouth()].map(x=>x.toFixed(4)).join()});
    r.replaceChildren(...(j.length?j.map(x=>({...x,t:String(x.display_name).split(',').slice(0,4).join(',')})).filter((x,i,l)=>l.findIndex(y=>y.t===x.t)===i).map(x=>BT('📍 '+x.t,()=>{MT=1;r.replaceChildren();VC([+x.lat,+x.lon],17);US.unshift({a:+x.lat,o:+x.lon,t:x.t.split(',').slice(0,2).join(',')});},'','li')):[T('No se encontro. Move el mapa')]));
  }catch(e){r.replaceChildren(T('Error Buscador. Move el mapa'));}
}
const PE=s=>{PS();Object.assign(ST,{s,pr:'',x:'',a:null,ta:null,ru:null});PA0(1);UB();};
const PA0=n=>{
  const v=ST.p;ST.p=n;AB(()=>{ST.p=v;if(v===1)ST.a=null;if(v===2)ST.ta=ST.ru=null;D1();VI();});D1();VI();
};
const VI=()=>{
  MT=0;RZ();const c=ST.p===1?M.gp||ST.ul||CJ.get('el_g'):ST.p===2?[ST.a,ST.o]:null;
  if(c&&map)VC(c,ST.p===1?16:14);
};
const PO=()=>{
  if(map.getZoom()<13)return VC(CP(),15);
  const c=CP().wrap();
  if(ST.p===1){ST.a=c.lat;ST.o=c.lng;ST.ul=[c.lat,c.lng];CJ.set('el_g',ST.ul);return PA0(2);}
  if(KT(ST.a,ST.o,c.lat,c.lng)<.1)return SY('Move el mapa hasta tu destino');
  ST.ta=c.lat;ST.to=c.lng;ST.ru=null;PA0(3);RU1([ST.a,ST.o],[ST.ta,ST.to]).then(r=>{if(ST.ta!==c.lat)return;ST.ru=r;D1();});
};
const BU=async()=>{
  const n=ST.n?.trim()||M.nombre();if(!n){SY('Falta tu nombre');return $('NO')?.focus();}if(!ST.ru)return SY('Midiendo el viaje...');
  PS();const y={m:'b',s:ST.s,x:(ST.x||'').trim(),a:ST.a,o:ST.o,ta:ST.ta,to:ST.to,k:ST.ru.k,l:ST.ru.l,tf:TZ,pr:ST.pr||'',n};
  CT();if(!await M.pone(y))SY('Error Nombre');
};
const PB=async()=>{
  const n=ST.n?.trim()||M.nombre(),v=(ST.v||'').trim();if(!n){SY('Falta tu nombre');return $('NO')?.focus();}if(!v){SY('Falta el vehiculo');return $('VE')?.focus();}
  PS();const u={s:ST.s,v,c:(ST.c||'').trim(),x:(ST.x||'').trim()};CJ.set('el_u',u);
  if(CJ.get('el_b'))BO(1);CT();UB();if(!await M.pone({m:'l',...u,n}))SY('Error Nombre');
};
const FO=()=>{const u=CJ.get('el_u')||{};Object.assign(ST,{s:SV[u.s]?u.s:'moto',v:u.v||'',c:u.c||'',x:u.x||''});PA0('l');};
const CO=async()=>{
  const w=M.VJ,y=M.my,x='Voy en '+w.s+' con '+NM(w)+': '+[w.v,w.c&&'chapa '+w.c].filter(Boolean).join(', ')+'. Sali a las '+new Date(w.t).toTimeString().slice(0,5)+' de https://www.google.com/maps?q='+y.a.toFixed(5)+','+y.o.toFixed(5)+' hacia https://www.google.com/maps?q='+y.ta.toFixed(5)+','+y.to.toFixed(5);
  try{if(navigator.share)await navigator.share({text:x});else{await navigator.clipboard.writeText(x);SY('Copiado');}}catch(e){if(e.name!=='AbortError')SY('Error Compartir');}
};
const ES=(p,n,s,r)=>{if(r==='b'&&!M.CO[p]?.f&&!confirm('Guardar a '+n+'? Si tambien te guarda, ve tu lugar exacto mientras estes libre'))return;M.estrella(p,n,s);};
const OC=(p,n)=>{if(confirm('No ver mas a '+n+' ni recibir sus pedidos?')){M.oculta(p,n);return 1;}};
const RQ=/#c(\d{4})$/,QT=p=>location.origin+location.pathname+location.search+'#c'+p;
const QC=()=>{const m=RQ.exec(location.hash);if(!m)return;history.replaceState(history.state,'',location.pathname+location.search);if(M.my?.m==='l'&&(M.VJ?.et===1||M.VJ?.et===2))M.pin(m[1]);else SY('Ese QR es para el chofer de ese viaje');};
const QG=p=>OV('Tu codigo',E('div',{className:'QG'},QV1(QT(p)),E('b',{textContent:p}),T('Mostraselo al chofer recien al subir')));

function TA(n){
  return CD(E('div',{className:'DR'},E('span',{className:'AO',textContent:IC(n.s)}),E('div',{},E('b',{textContent:NM(n)}),E('small',{textContent:[DS(n),n.x].filter(Boolean).join(' · ')})),BT('✕',()=>{SEL='';D1();},'Cerrar','x')),R(BT('Pedirle',()=>{PE(n.s);ST.pr=n.p;ST.pn=n.n;SEL='';D1();},'','si'),BT(M.CO[n.p]?.f?'⭐ Guardado':'⭐ Guardar',()=>ES(n.p,n.n,n.s)),BT('🚫',()=>OC(n.p,n.n),'Ocultar')));
}
const CN=()=>IB('✖️','Cancelar',()=>{if(confirm('Cancelar el viaje?'))M.cancela();},'no'),KI=()=>E('p',{id:'KM',className:'GR'});
function VJ(y,w){
  const c=y.m==='l',x=[PD(w.et===4?4:w.et+1,4)],lu=(a,o)=>{const t=NA(a,o);return t?T('📍 '+t):null;};
  if(c){
    if(!w.et)return[...x,H('Esperando a '+NM(w)),T('Le avisamos que aceptaste'),PZ(w,'Vas a cobrar')];
    if(w.et===1)x.push(H('Anda a buscar a '+NM(w)),KI(),lu(w.a,w.o),w.x?T('📝 '+w.x):null,IR(w.a,w.o),R(BT('📍 Ya llegue',M.llegue,'','si gr')));
    else if(w.et===2){
      const i=E('input',{id:'PN',inputMode:'numeric',maxLength:4,placeholder:'Codigo',autocomplete:'off'}),f=()=>{if(i.value.length===4)M.pin(i.value);else i.focus();};i.setAttribute('aria-label','Codigo del cliente');
      x.push(H('Llegaste. Le avisamos a '+w.n),T('Cuando suba, escanea su QR o escribi su codigo'),w.x?T('📝 '+w.x):null,navigator.mediaDevices?R(BT('📷 Escanear QR',()=>QL1(t=>{const m=RQ.exec(t);if(m)M.pin(m[1]);return m;}),'','gr')):null,E('form',{className:'R',onsubmit:e=>{e.preventDefault();f();}},i,E('button',{textContent:'▶️ Ya subio',className:'si'})));
    }
    else x.push(H('En viaje con '+NM(w)),KI(),lu(w.ta,w.to),IR(w.ta,w.to));
    x.push(PZ(w,w.et===3?'Cobrale':'Vas a cobrar',w.ok===1?' · ✓ medido por los dos':w.ok===2?' · sin mapa de calles para revisarlo':' · revisando...'));
    if(w.et===3)x.push(R(BT('🏁 Terminado',()=>{UL={p:w.p,n:w.n,s:w.s};M.termina();},'','si gr')));
    x.push(AC(CB(w.p,w.n),LB(w.p,w.n),w.et===2?IB('🏁','Sin codigo',()=>{if(confirm('Terminar sin codigo?')){UL={p:w.p,n:w.n,s:w.s};M.termina();}}):null,w.et<3?CN():null));
    return x;
  }
  if(w.et===4)return[...x,H('Viaje terminado'),PZ(w,'Pagale'),PS1(IC(w.s),NM(w),'Como te fue?'),R(BT(M.CO[w.p]?.f?'⭐ Guardado':'⭐ Guardar',()=>ES(w.p,w.n,w.s)),BT('🚫 No llamarlo mas',()=>{if(OC(w.p,w.n))M.termina();})),R(CB(w.p,w.n),BT('Listo',M.termina,'','si gr'))];
  x.push(H(w.et===1?NM(w)+' va hacia vos':w.et===2?NM(w)+' llego, buscalo':'En viaje con '+NM(w)),KI(),PS1(IC(w.s),w.v||SV[w.s][1],w.n,w.c));
  if(w.et<3){const q=QV1(QT(y.pin));x.push(CD(E('button',{type:'button',className:'PI',onclick:()=>QG(y.pin),ariaLabel:'Agrandar QR'},E('div',{},E('small',{textContent:'Tu codigo'}),E('b',{textContent:y.pin}),E('small',{textContent:'Mostralo o decilo recien al subir'})),q)));}
  x.push(PZ(w,w.et===3?'Pagale al llegar':'Vas a pagar',' · ✓ calculado por los dos'));
  if(w.et===3)x.push(R(BT('🏁 Terminado',M.termina,'','si gr')));
  x.push(AC(CB(w.p,w.n),LB(w.p,w.n),IB('📤','Compartir',CO),w.et<3?CN():null));
  return x;
}
const VH=(s,f)=>{const b=E('button',{type:'button',className:'VH',onclick:f},E('span',{textContent:IC(s)}),E('b',{textContent:SV[s][1]}),E('em',{}),E('small',{}));b.dataset.s=s;return b;};
function RS(Q){
  for(const b of D.querySelectorAll('.VH[data-s]')){
    const s=b.dataset.s,l=Q.filter(n=>n.s===s),r=ST.p===3?ST.ru:0;b.children[2].textContent=ST.p==='l'?'':r?PF1(TZ,PX1(TZ,s,r.k)):r===0?'desde '+PF1(TZ,PX1(TZ,s,0)):'...';b.children[3].textContent=ST.p==='l'?'':!M.red()?'':l.length?l.length+(l.length>1?' libres':' libre')+(l[0].d==null?'':', '+DS(l[0])):M.listo()&&Date.now()-T0>5000?'nadie libre ahora':'buscando...';
    if(ST.p)b.setAttribute('aria-pressed',ST.s===s);
  }
  if(ST.p!==3)return;const r=ST.ru;
  $('RA').textContent=NA(ST.a,ST.o)||'Punto en el mapa';$('RB').textContent=NA(ST.ta,ST.to)||'Punto en el mapa';$('RK').textContent=r?KK(r.k)+(r.l?' en linea recta, sin mapa de calles':' por calle · unos '+r.m+' min'):'Midiendo el viaje...';$('BU').textContent='Pedir '+ST.s+(r?' · '+PF1(TZ,PX1(TZ,ST.s,r.k)):'');
}
function PA(Q){
  const y=M.my,w=M.VJ,l=M.LL,s=Q.find(n=>n.p===SEL),B=[...M.BS.values()],cm=Q.filter(n=>n.s==='moto').length,cc=Q.length-cm;
  const K=JSON.stringify([ST.p,ST.p===3&&ST.pr,M.ms,y&&[y.m,y.s,y.r,y.a==null,M.gx],l?.i,w&&[w.i,w.p,w.et,w.ok,w.v,w.et&&y.m==='l'&&(w.et===3?NA(w.ta,w.to):NA(w.a,w.o))],ST.p?0:[s&&[s,M.CO[s.p]?.f],y?[cm,cc]:[!M.red(),!Q.length&&M.listo()&&Date.now()-T0>5000],B.map(b=>b.p+b.k)],UL&&[UL.p,M.CO[UL.p]?.f],BS(),w?.et===4&&M.CO[w.p]?.f]);
  if(K===KP)return;KP=K;
  const x=[],e=$('P');e.className=l?'al':y&&y.m==='l'&&y.a==null?'fa':'';
  if(M.ms&&!ST.p)x.push(T(M.ms,'MS'));
  if(l){
    x.push(H('🔔 '+NM(l)+' pide '+l.s),PZ(l,'Vas a cobrar'),E('p',{className:'GR',textContent:'Te queda a '+KM(l.d)+(MI(l.d,l.s)?' · '+MI(l.d,l.s):'')}),l.x?T('📝 '+l.x):null,E('progress',{id:'TR',max:35}),R(BT('✅ Aceptar',M.si,'','si gr'),BT('✖️ No',M.no,'','no gr')),R(BT('🚫 No me llames mas',()=>OC(l.p,l.n))));
  }
  else if(w)x.push(...VJ(y,w));
  else if(y&&y.m==='b'){
    const q=y.s==='moto'?'coche':'moto',n=y.s==='moto'?cm:cc,z=q==='moto'?cm:cc;
    x.push(H(B.length?'Llamando a '+B.length:'Buscando '+y.s),E('div',{className:'CA'}),...(B.length?B.map(b=>PS1(IC(b.s),NM(b),DS(b)+(b.k?' · le esta sonando 🔔':''))):[T(n?'Nadie acepto todavia, seguimos llamando':'No hay '+y.s+' libre ahora. Deja la pagina abierta: llamamos apenas aparezca')]),PZ({...y,pr:PX1(y.tf,y.s,y.k)},'Precio'),!B.length&&z?R(BT('Hay '+z+' '+q+' libre: pedir '+q+' por '+PF1(y.tf,PX1(y.tf,q,y.k)),()=>{y.s=q;D1();},'','si')):null,R(BT('✖️ Cancelar',M.quita,'','no')));
  }
  else if(y&&y.a==null)x.push(H('📍 Falta tu ubicacion'),T('Todavia no figuras libre. Permiti la ubicacion en el navegador, o toca el mapa donde estas'),R(BT('🔄 Reintentar',UB,'','si'),BT('Cancelar',M.quita)));
  else if(y)x.push(H('🟢 Estas libre'),T(SV[y.s].join(' ')+(y.r===1?' · te suena el gato si te piden':y.r===2?' · ⚠️ sin conexion, reintentando':' · publicando...')),M.gx?null:T('📍 Tu ubicacion es aproximada: toca el mapa donde estas','MS'),self.Notification?.permission==='default'?R(BT('🔔 Avisarme aunque use otra app',()=>{KP='';Notification.requestPermission().then(()=>{KP='';D1();},()=>{});})):null,/Android/.test(navigator.userAgent)?R(Object.assign(BT(BS()?'📱 Suena con la pantalla apagada':'📱 Que suene con la pantalla apagada (pausa tu musica)',()=>{const n=!BS();CJ.set('el_b',n?1:null);BO(n);}),{ariaPressed:String(BS())})):null,UL&&!M.CO[UL.p]?.f?R(BT('⭐ Guardar a '+UL.n,()=>ES(UL.p,UL.n,UL.s,'b'))):null,R(BT('⏹️ Dejar de estar libre',()=>{UL=null;M.quita();},'','no')));
  else if(ST.p===1||ST.p===2){
    const i=E('input',{placeholder:'Buscar calle o lugar',autocomplete:'off',enterKeyHint:'search'}),r=E('div',{className:'RE'});i.setAttribute('aria-label','Buscar calle o lugar');
    x.push(PD(ST.p,3),H(ST.p===1?'Donde te buscamos?':'A donde vas?'),T('Move el mapa hasta dejar el pin en el lugar, o buscalo','G'),E('form',{className:'SE',onsubmit:f=>BD(f,i,r)},i,E('button',{textContent:'🔎',ariaLabel:'Buscar'})),r,R(BT('←',CE,'Atras','x'),Object.assign(BT('',PO,'','si gr'),{id:'PO'})));
  }
  else if(ST.p===3||ST.p==='l'){
    const c=ST.p==='l',g=(k,t,v,o)=>{const[a,i]=IN(t,v,o);i.oninput=()=>{ST[k]=i.value;};return a;},n=g('n','Tu nombre',ST.n??M.nombre(),{id:'NO',maxLength:24}),v=E('div',{className:'GT'},...['moto','coche'].map(k=>VH(k,()=>{ST.s=k;D1();})));
    if(c)x.push(H('Estoy libre'),n,v,g('v','Vehiculo y color',ST.v,{id:'VE',maxLength:40,placeholder:'Ej: Toyota Vitz gris'}),g('c','Chapa (opcional)',ST.c,{maxLength:16}),g('x','Detalle (opcional)',ST.x,{maxLength:80,placeholder:'Ej: con aire, 4 lugares'}),T('Todos ven tu nombre, el detalle y tu zona a 1 km. El vehiculo, la chapa y tu lugar exacto, solo el cliente que aceptes. Deja la pagina abierta'+(/Android/.test(navigator.userAgent)?'.':' y la pantalla prendida.'),'G'),R(BT('←',CE,'Atras','x'),BT('🟢 Publicar',PB,'','si gr')));
    else{
      const o=g('x','Nota (opcional)',ST.x,{maxLength:120,placeholder:'Ej: porton verde, voy con valija'}),m=ST.n??M.nombre();
      x.push(PD(3,3),H('Tu viaje'+(ST.pr?', primero a '+ST.pn:'')),CD(E('div',{className:'RT'},E('span',{id:'RA'}),E('span',{id:'RB'})),E('small',{id:'RK'})),v,m?E('details',{},E('summary',{textContent:'✏️ '+m+' · agregar nota'}),n,o):E('div',{},n,o),R(BT('←',CE,'Atras','x'),Object.assign(BT('',BU,'','si gr'),{id:'BU'})));
    }
  }
  else{
    if(s)x.push(TA(s));else x.push(H('Pedi moto o coche'));
    if(!M.red())x.push(T('Conectando...','G'));else if(!Q.length&&M.listo()&&Date.now()-T0>5000)x.push(T('Nadie libre ahora. Pedi igual: llamamos apenas aparezca uno','G'));
    x.push(E('div',{className:'GT'},...['moto','coche'].map(k=>Object.assign(VH(k,()=>PE(k)),{ariaLabel:'Pedir '+k}))),R(BT('🟢 Tengo vehiculo: estoy libre',FO)));
  }
  e.replaceChildren(...x.filter(Boolean));e.scrollTop=0;
}
const PN=(h,c)=>L.divIcon({html:E('div',{className:c},E('span',{textContent:h})),className:'',iconSize:[0,0]});
const MK=(k,c,h,s)=>{let m=MR[k];if(m&&(!c||m.h!==h+s)){m.remove();m=MR[k]=null;}if(!c)return;if(!m){m=MR[k]=L.marker(c,{icon:PN(h,s),interactive:false,zIndexOffset:900}).addTo(map);m.h=h+s;}m.setLatLng(c);};
const LI=(k,g,o)=>{let n=LN[k];if(!g){n?.remove();LN[k]=null;return;}if(!n)n=LN[k]=L.polyline([],o).addTo(map);if(n.g!==g){n.g=g;n.setLatLngs(g);}};
const RG2=(a,b)=>{const q=a+';'+b;if(RG1.q!==q){RG1={q,g:null};RU1(a,b).then(r=>{if(RG1.q===q){RG1.g=r.g;MP();}});}return RG1.g;};
function MP(Q=M.li()){
  if(!map)return;
  const y=M.my,w=M.VJ||M.LL,c=y?.m==='l',p=ST.p,u=M.VJ?.et>0&&M.VJ,A=c?y.a!=null&&[y.a,y.o]:y?[y.a,y.o]:p>1&&p!=='l'?[ST.a,ST.o]:null,B=y&&!c?[y.ta,y.to]:p===3?[ST.ta,ST.to]:c&&w?[w.ta,w.to]:null,S=w&&(!c||u||M.LL)?[w.a,w.o]:null;
  $('PI').hidden=p!==1&&p!==2;$('PI').className=p===2?'fi':'';$('PI').firstChild.textContent=p===2?'🏁':'🙋';if($('PO'))$('PO').textContent=map.getZoom()<13?'Acercar':p===1?'Buscarme aca':'Voy aca';
  MK('y',M.gp,c?IC(y.s):'',c?'IC yo':'YO');MK('a',c?null:A,'🙋',y&&!c&&!M.VJ?'PQ ra':'PQ');MK('b',B,'🏁','PQ fi');MK('s',u?.et===3&&c?null:S,S?c?'🙋':IC(w.s):'',c?'PQ':'IC on');
  const t=p===3&&!y?RG2(A,B):y&&!c?RG2(A,B):c&&u?RG2([u.a,u.o],[u.ta,u.to]):c&&S?[S,B]:null,v=S&&A&&(!u||u.et<3)?M.LL||u?[A,S]:null:null;
  LI(0,t,{color:'#0a1a2e',weight:9,opacity:.75});LI(1,t,{color:'#4aa3ff',weight:5});const q=u&&u.et<3;if(t)for(const i of[0,1])LN[i].setStyle({opacity:q?.3:i?1:.75});LI(2,v&&v.join()!==LN[2]?.g?.join()?v:v&&LN[2].g,{color:'#30d158',weight:4,dashArray:'2 9'});
  const V=p?[]:y?w?[]:[...M.BS.values()]:Q.slice(0,60),K=V.map(n=>n.p+n.s+n.a+n.f+(n.p===SEL)).join();
  if(K!==KM0){KM0=K;CG.clearLayers();V.forEach(n=>CG.addLayer(L.marker([n.a,n.o],{title:n.n,icon:L.divIcon({html:E('div',{className:'IC'+(n.p===SEL?' on':'')+(n.f?' f':'')},E('span',{textContent:IC(n.s)})),className:'',iconSize:[0,0]})}).on('click',()=>{SEL=n.p;D1();})));}
  const k=[y?.m,w?.i,u?.et,p,!!M.gp].join()+(p?'':!!V.length);
  if(k!==KV){KV=k;if(w||p===3)MT=0;}
  const f=FR(),X=(y||p===3?[A,B&&(p===3||!c&&!u||u?.et===3||M.LL)?B:null,S,...p===3||u?.et===3?t||[]:[],...V.map(n=>[n.a,n.o])]:p?[]:[M.gp,...V.slice(0,M.gp?4:60).map(n=>[n.a,n.o])]).filter(Boolean),z=X.join()+k+(f.b/30|0);
  if(X.length&&(!MT||u&&Date.now()-MT>2e4)&&z!==MP.z){MP.z=z;X.length>1?map.fitBounds(X,{paddingTopLeft:[f.l+40,90],paddingBottomRight:[40,f.b+30],maxZoom:16,animate:false}):VC(X[0],15);}
}
function D1(){
  if(CX)return;
  const y=M.my,w=M.VJ,l=M.LL,Q=M.li();PA(Q);RS(Q);MP(Q);EF();C.pinta();
  if(l&&$('TR'))$('TR').value=35-(Date.now()-l.t)/1e3;
  if(w&&$('KM')){const c=y.m==='l',s=w.lt?Math.round((Date.now()-w.lt)/1e3):0,d=w.et===3?c?KT(y.a,y.o,w.ta,w.to):KT(w.a,w.o,y.ta,y.to):w.d,m=d==null?'':MI(d,w.s);$('KM').textContent=(d==null||w.z?w.et===3?'':'Distancia sin confirmar':(w.et===3?'Faltan ':'A ')+KE(d)+(m?' · '+m:''))+(!c&&s>25?' · ubicacion de hace '+(s<90?s+' s':Math.round(s/60)+' min'):!c&&!w.lt?' · conectando':'');}
  for(const b of D.querySelectorAll('[data-c]')){const n=M.sin(b.dataset.c);if(n)b.dataset.n=n;else delete b.dataset.n;}
  let n=0;for(const p of M.CH.keys())n+=M.sin(p);if(n)$('TC').dataset.n=n;else delete $('TC').dataset.n;
  D.title=(l?'🔔 '+l.n+' pide '+l.s+' - ':n?'💬 '+n+' - ':w?'✅ ':y?y.m==='l'?'🟢 ':'🔎 ':'')+TI0;
}
function EF(){
  const y=M.my,g=y?.m==='l';
  if(g&&wi===null&&navigator.geolocation)wi=navigator.geolocation.watchPosition(p=>M.ps(p.coords),()=>{},{enableHighAccuracy:true,maximumAge:2000});else if(!g&&wi!==null){navigator.geolocation.clearWatch(wi);wi=null;}
  if(!g&&BS())BO(0);
  if(y&&!BS()&&!WL&&!wb&&!D.hidden&&navigator.wakeLock){wb=1;navigator.wakeLock.request('screen').then(x=>{wb=0;WL=x;x.onrelease=()=>{WL=null;};if(!M.my||BS())x.release();},()=>{setTimeout(()=>{wb=0;},20000);});}else if((!y||BS())&&WL)WL.release();
}
function UB(q){navigator.geolocation?.getCurrentPosition(p=>{M.ps(p.coords);if(ST.p===1&&!MT)VC(M.gp,16);},()=>{if(q===1)SY('Sin acceso a la ubicacion');},{enableHighAccuracy:true,maximumAge:10000,timeout:12000});}
function GE(){
  const c=E('div',{className:'LS'}),F=()=>{
    const Q=M.li(),l=Object.entries(M.CO).filter(([p,x])=>x.f||x.c||M.CH.has(p)).map(([p,x])=>({p,...x,q:Q.find(n=>n.p===p),k:M.sin(p)})).sort((a,b)=>!!b.k-!!a.k||!!b.q-!!a.q||(b.f||0)-(a.f||0)||b.t-a.t);
    c.replaceChildren(...(l.length?l.map(x=>CD(E('div',{className:'DR'},E('span',{className:'AO'+(x.q?' li':''),textContent:x.r==='b'?'🙋':IC(x.s in SV?x.s:'moto')}),E('div',{},E('b',{textContent:x.n+' #'+x.p.slice(-4)}),E('small',{textContent:[x.q&&'libre '+DS(x.q),x.r==='b'?'cliente':x.v,x.c&&x.c+(x.c>1?' viajes':' viaje'),new Date(x.t*1e3).toLocaleDateString()].filter(Boolean).join(' · ')}))),AC(CB(x.p,x.n),x.f||x.c?LB(x.p,x.n):null,x.q&&!M.my?IB(IC(x.q.s),'Pedirle',()=>{CE();setTimeout(()=>{PE(x.q.s);ST.pr=x.p;ST.pn=x.n;},50);},'si'):null,IB('⭐',x.f?'Guardado':'Guardar',()=>{ES(x.p,x.n,x.s,x.r);F();},x.f?'on':''),IB('🚫','Ocultar',()=>{if(OC(x.p,x.n))F();})))):[T('Aca quedan tus viajes y los que guardes con ⭐. Si tu chofer guardado esta cerca y libre, lo llamamos primero.','G')]));D1();
  };
  const d=OV('Contactos y viajes',c),t=setInterval(F,5000);d.fin=()=>clearInterval(t);F();
}
const TT=s=>{const f=k=>PX1(TZ,s,k);return SV[s].join(' ')+': minimo '+PF1(TZ,f(0))+', 5 km '+PF1(TZ,f(5))+', 10 km '+PF1(TZ,f(10));};
const AY=()=>OV('Como funciona',E('div',{className:'LS'},...[['🔎 Para pedir','Marca en el mapa donde te buscan y a donde vas. Llamamos a los tres mas cercanos a la vez; el primero que acepta viene. Lo ves acercarse en el mapa y hablas con el por chat, audio o llamada.'],['🟢 Para manejar','Toca "estoy libre" y deja la pagina abierta con la pantalla prendida; en Android hay un boton para que suene tambien con la pantalla apagada. Cuando te piden suena un gato: ves la distancia y lo que vas a cobrar, y decidis.'],['💵 El precio','Sale de la distancia por calle. '+TT('moto')+'. '+TT('coche')+'. Cada telefono mide y calcula por su cuenta: si no da lo mismo, el viaje se cancela solo. Se paga directo al chofer, nadie cobra comision.'],['🔢 El codigo','Al subir, el cliente muestra un QR o dice 4 numeros. Asi los dos saben que es la persona correcta.'],['🔒 Quien ve que','Del chofer, todos ven el nombre y la zona a 1 km. Los puntos exactos de salida y destino los ve solo quien acepta. Los mensajes van cifrados y pasan por servidores publicos de Nostr. El mapa, el buscador y la medicion del viaje son de OpenStreetMap: reciben los puntos que marcas, sin tu nombre.'],['⚠️ Cuidado','No verificamos a nadie. Mira que el vehiculo y la chapa coincidan y comparti el viaje con alguien.']].map(([a,b])=>CD(H(a),T(b))),R(E('a',{className:'B',href:'https://github.com/weskerty/EstoyLibre',target:'_blank',rel:'noopener',textContent:'Codigo libre'}),E('a',{className:'B',href:'https://cheagana.com/',textContent:'😻 Mas apps'}))));

const INI=()=>{
  navigator.locks?.request('estoylibre',{steal:true},()=>new Promise(()=>{})).catch(()=>{
    CX=1;CT();SU(0);BO(0);C.corta();M.fin();if(wi!==null)navigator.geolocation.clearWatch(wi);WL?.release();D.title=TI0;
    $('P').className='';$('P').replaceChildren(H('Seguis en otra pestana'),T('Lo abriste de nuevo y todo paso para alla'),R(BT('🔄 Usar esta',()=>location.reload(),'','si')));
  });
  return M.ini().then(()=>{QC();D1();});
};
map=L.map('M',{minZoom:3,worldCopyJump:true,zoomControl:false});
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',maxZoom:19}).addTo(map);map.attributionControl.setPosition('topright').addAttribution('ruta: <a href="https://routing.openstreetmap.de/about.html" target="_blank" rel="noopener">FOSSGIS</a>, <a href="https://project-osrm.org/" target="_blank" rel="noopener">OSRM</a>');
CG=L.layerGroup().addTo(map);{const g=CJ.get('el_g');map.setView(Array.isArray(g)&&g.every(Number.isFinite)?g:[-25.3,-57.5],g?14:9);}
map.on('click',e=>{if(ST.p===1||ST.p===2){MT=1;VC(e.latlng,map.getZoom(),1);}else if(M.my?.m==='l'&&!M.VJ&&!M.gx){const c=e.latlng.wrap();M.toca(c.lat,c.lng);}else if(SEL){SEL='';D1();}});
map.on('zoomend',()=>MP());for(const k of['pointerdown','wheel'])$('M').addEventListener(k,()=>{MT=Date.now();},{passive:true});
new ResizeObserver(()=>{map.invalidateSize({pan:false});RZ();}).observe($('M'));new ResizeObserver(RZ).observe($('P'));map.on('movestart',()=>$('PI').classList.add('mv'));map.on('moveend',()=>$('PI').classList.remove('mv'));addEventListener('hashchange',QC);
$('GP').onclick=()=>{MT=0;MP.z='';if(M.gp&&!M.VJ)VC(M.gp,16);UB(1);D1();};$('TC').onclick=GE;$('TM').onclick=AY;
D.addEventListener('visibilitychange',()=>{if(D.hidden||CX)return;M.vuelve();D1();RG?.getNotifications?.({tag:'el'}).then(l=>l.forEach(n=>n.close())).catch(()=>{});});
addEventListener('pagehide',()=>M.sale());addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
navigator.permissions?.query({name:'geolocation'}).then(p=>{if(p.state==='granted')UB();}).catch(()=>{});
if(navigator.serviceWorker&&!/^(localhost|127\.)/.test(location.hostname))navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>{RG=r;}).catch(()=>{});
setInterval(()=>{if(!D.hidden||M.my)D1();},1000);D1();INI().catch(()=>SY('Error de conexion'));
