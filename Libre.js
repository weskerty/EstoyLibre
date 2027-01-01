/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{MT1,SV,CJ}from'./Motor.js';
import{KT,KE,KM,MI}from'./Geo.js';
import{CT1}from'./Chat.js';
import{D,$,E,BT,H,T,R,AB,CE,CT,OV,SY}from'./Ui.js';
const TI0='Estoy Libre',ST={p:0},T0=Date.now(),SN=new Audio('cat.mp3'),L=window.L;
let map=null,CG=null,LN=null,MR={},KP='',KM0='',KV='',MT=0,SEL='',UL=null,TD=0,GT=0,wi=null,WL=null,wb=0,RG=null,CX=null;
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
const M=window.__EL=MT1({red:new URLSearchParams(location.search).get('red')?.slice(0,40),on:()=>{if(!TD)TD=setTimeout(()=>{TD=0;D1();},80);},suena:SU,avisa:AV1,oculto:()=>D.hidden,abierto:()=>C.abierto(),llamada:(p,d)=>C.llamada(p,d)}),C=CT1(M,SU);
const NM=n=>n.n+' #'+n.p.slice(-4),IC=s=>SV[s][0],DS=n=>n.d==null?'':n.z?'distancia sin confirmar':'a '+(n.e?KE(n.d):KM(n.d));
const CB=(p,n)=>{const b=BT('💬 Chat',()=>C.abre(p,n));b.dataset.c=p;return b;};
const IN=(t,v,o)=>{const i=E('input',{value:v||'',autocomplete:'off',...o});return[E('label',{},t,i),i];};
const IR=(a,o)=>R(...[['🗺️ Google Maps','https://www.google.com/maps/dir/?api=1&destination='+a+','+o],['🧭 Waze','https://waze.com/ul?ll='+a+','+o+'&navigate=yes']].map(([t,u])=>E('a',{href:u,target:'_blank',rel:'noopener',textContent:t,className:'B'})));

async function BD(f,i,r){
  f.preventDefault();const q=i.value.trim();if(!q)return;i.blur();r.replaceChildren(T('Buscando...'));
  try{
    const b=map.getBounds().pad(8),j=await(await fetch('https://nominatim.openstreetmap.org/search?'+new URLSearchParams({format:'jsonv2',limit:5,q,'accept-language':navigator.language||'es',viewbox:[b.getWest(),b.getNorth(),b.getEast(),b.getSouth()].map(x=>x.toFixed(4)).join()}),{signal:AbortSignal.timeout(10000)})).json();
    r.replaceChildren(...(j.length?j.map(x=>({...x,t:String(x.display_name).split(',').slice(0,4).join(',')})).filter((x,i,l)=>l.findIndex(y=>y.t===x.t)===i).map(x=>BT('📍 '+x.t,()=>{MT=1;map.setView([+x.lat,+x.lon],17);r.replaceChildren();},'','li')):[T('No se encontro. Move el mapa')]));
  }catch(e){r.replaceChildren(T('Error Buscador. Move el mapa'));}
}
const PE=s=>{PS();Object.assign(ST,{s,pr:'',of:'',x:'',a:null,ta:null});PA0(1);UB();};
const PA0=n=>{
  const v=ST.p;ST.p=n;AB(()=>{ST.p=v;if(v===1)ST.a=null;if(v===2)ST.ta=null;VI();D1();});VI();D1();
};
const VI=()=>{
  MT=0;const c=ST.p===1?M.gp||ST.ul||CJ.get('el_g'):ST.p===2?[ST.a,ST.o]:null;
  if(c&&map)map.setView(c,ST.p===1?16:14,{animate:false});
};
const PO=()=>{
  if(map.getZoom()<13)return map.setZoom(15);
  const c=map.getCenter().wrap();
  if(ST.p===1){ST.a=c.lat;ST.o=c.lng;ST.ul=[c.lat,c.lng];CJ.set('el_g',ST.ul);PA0(2);}else{ST.ta=c.lat;ST.to=c.lng;PA0(3);}
};
const BU=async()=>{
  const n=ST.n?.trim()||M.nombre();if(!n){SY('Falta tu nombre');return $('NO')?.focus();}
  PS();const y={m:'b',s:ST.s,x:(ST.x||'').trim(),of:(ST.of||'').trim(),a:ST.a,o:ST.o,pr:ST.pr||'',n,...(ST.ta!=null?{ta:ST.ta,to:ST.to}:{})};
  CT();if(!await M.pone(y))SY('Error Nombre');
};
const PB=async()=>{
  const n=ST.n?.trim()||M.nombre(),v=(ST.v||'').trim();if(!n){SY('Falta tu nombre');return $('NO')?.focus();}if(!v){SY('Falta el vehiculo');return $('VE')?.focus();}
  PS();const u={s:ST.s,v,c:(ST.c||'').trim(),x:(ST.x||'').trim()};CJ.set('el_u',u);
  if(CJ.get('el_b'))BO(1);CT();UB();if(!await M.pone({m:'l',...u,n}))SY('Error Nombre');
};
const FO=()=>{const u=CJ.get('el_u')||{};Object.assign(ST,{s:SV[u.s]?u.s:'moto',v:u.v||'',c:u.c||'',x:u.x||''});PA0('l');};
const CO=async()=>{
  const w=M.VJ,y=M.my,x='Voy en '+w.s+' con '+NM(w)+': '+[w.v,w.c&&'chapa '+w.c].filter(Boolean).join(', ')+'. Sali a las '+new Date(w.t).toTimeString().slice(0,5)+' de https://www.google.com/maps?q='+y.a.toFixed(5)+','+y.o.toFixed(5)+(y.ta!=null?' hacia https://www.google.com/maps?q='+y.ta.toFixed(5)+','+y.to.toFixed(5):'');
  try{if(navigator.share)await navigator.share({text:x});else{await navigator.clipboard.writeText(x);SY('Copiado');}}catch(e){if(e.name!=='AbortError')SY('Error Compartir');}
};
const ES=(p,n,s,r)=>{if(r==='b'&&!M.CO[p]?.f&&!confirm('Guardar a '+n+'? Si tambien te guarda, ve tu lugar exacto mientras estes libre'))return;M.estrella(p,n,s);};
const OC=(p,n)=>{if(confirm('No ver mas a '+n+' ni recibir sus pedidos?')){M.oculta(p,n);return 1;}};

function TA(n){
  return E('div',{className:'TA'},E('b',{textContent:IC(n.s)+' '+NM(n)}),T([DS(n),n.x].filter(Boolean).join(' · ')),R(BT('Pedirle',()=>{PE(n.s);ST.pr=n.p;ST.pn=n.n;SEL='';D1();},'','si'),BT(M.CO[n.p]?.f?'⭐ Guardado':'⭐ Guardar',()=>ES(n.p,n.n,n.s)),BT('🚫',()=>OC(n.p,n.n),'Ocultar'),BT('✕',()=>{SEL='';D1();},'Cerrar')));
}
function VJ(y,w){
  const c=y.m==='l',x=[];
  if(c){
    if(!w.et)x.push(H('⏳ Esperando a '+NM(w)));
    else if(w.et===1)x.push(H('🧭 Anda a buscar a '+NM(w)),E('p',{id:'KM',className:'GR'}),w.x?T('📝 '+w.x):null,IR(w.a,w.o),R(BT('📍 Ya llegue',M.llegue,'','si')));
    else if(w.et===2){
      const i=E('input',{id:'PN',inputMode:'numeric',maxLength:4,placeholder:'Codigo',autocomplete:'off'}),f=()=>{if(i.value.length===4)M.pin(i.value);else i.focus();};i.setAttribute('aria-label','Codigo del cliente');
      x.push(H('📍 Le avisamos que llegaste'),T('Cuando suba '+w.n+', pedile el codigo de 4 numeros'),E('form',{className:'R',onsubmit:e=>{e.preventDefault();f();}},i,E('button',{textContent:'▶️ Ya subio',className:'si'})),w.x?T('📝 '+w.x):null);
    }
    else x.push(H('▶️ En viaje con '+NM(w)),E('p',{id:'KM',className:'GR'}),w.te?IR(w.ta,w.to):T('No marco el destino en el mapa: preguntale'));
    if(w.of)x.push(T('💵 Ofrece: '+w.of));
  }else{
    const a=E('p',{className:'AU'},E('b',{textContent:w.v||SV[w.s][1]}),w.c?E('span',{textContent:w.c}):null),p=E('p',{className:'PI'},'Codigo ',E('b',{textContent:y.pin}),' · decilo recien al subir');
    if(w.et===1)x.push(H('✅ '+NM(w)+' va hacia vos'),E('p',{id:'KM',className:'GR'}),a,p);
    else if(w.et===2)x.push(H('📍 '+NM(w)+' llego, buscalo'),E('p',{id:'KM',className:'GR'}),a,p);
    else if(w.et===3)x.push(H('▶️ En viaje con '+NM(w)),E('p',{id:'KM',className:'GR'}),a);
    else return[H('🏁 Viaje terminado'),T('Como te fue con '+w.n+'?'),R(BT(M.CO[w.p]?.f?'⭐ Guardado':'⭐ Guardar',()=>ES(w.p,w.n,w.s)),BT('🚫 No llamarlo mas',()=>{if(OC(w.p,w.n))M.termina();})),R(CB(w.p,w.n),BT('Listo',M.termina,'','si'))];
  }
  if(w.et)x.push(R(CB(w.p,w.n),!c&&w.et>0?BT('📤 Compartir viaje',CO):null,w.et===3||c&&w.et===2?BT(w.et===3?'🏁 Terminado':'🏁 Terminar sin codigo',()=>{if(w.et===3||confirm('Terminar sin codigo?')){if(c)UL={p:w.p,n:w.n,s:w.s};M.termina();}},'',w.et===3?'si':''):null,w.et<3?BT('✖️ Cancelar',()=>{if(confirm('Cancelar el viaje?'))M.cancela();},'','no'):null));
  return x;
}
function PA(Q){
  const y=M.my,w=M.VJ,l=M.LL,s=Q.find(n=>n.p===SEL),B=[...M.BS.values()],cm=Q.filter(n=>n.s==='moto').length,cc=Q.length-cm;
  const K=JSON.stringify([ST.p,ST.s,ST.pr,M.ms,y&&[y.m,y.s,y.r,y.a==null,M.gx],l?.i,w&&[w.i,w.p,w.et,w.te,w.v],ST.p?0:[s&&[s,M.CO[s.p]?.f],M.red(),y?[cm,cc]:[cm,cc,Q[0]&&DS(Q[0]),M.listo(),Date.now()-T0>5000],B.map(b=>b.p+b.k)],UL&&[UL.p,M.CO[UL.p]?.f],BS(),w?.et===4&&M.CO[w.p]?.f]);
  if(K===KP)return;KP=K;
  const x=[],e=$('P');e.className=l?'al':y&&y.m==='l'&&y.a==null?'fa':'';
  if(M.ms&&y)x.push(T('ℹ️ '+M.ms,'MS'));
  if(l){
    x.push(H('🔔 '+NM(l)+' pide '+l.s),E('p',{className:'GR',textContent:'A '+KM(l.d)+(MI(l.d,l.s)?' · '+MI(l.d,l.s):'')+(l.km!=null?' · viaje de '+KM(l.km):'')}),l.of?E('p',{className:'AU'},E('b',{textContent:'💵 Ofrece '+l.of})):null,l.x?T('📝 '+l.x):null,E('progress',{id:'TR',max:35}),R(BT('✅ Aceptar',M.si,'','si gr'),BT('✖️ No',M.no,'','no gr')),R(BT('🚫 No me llames mas',()=>OC(l.p,l.n))));
  }
  else if(w)x.push(...VJ(y,w));
  else if(y&&y.m==='b'){
    const q=y.s==='moto'?'coche':'moto',n=y.s==='moto'?cm:cc,z=q==='moto'?cm:cc;
    x.push(H(B.length?'📞 Llamando a '+B.length:'🔎 Buscando '+SV[y.s].join(' ').toLowerCase()),...(B.length?B.map(b=>T(NM(b)+' · '+DS(b)+(b.k?' · le esta sonando 🔔':''),'LI')):[T(n?'Nadie acepto todavia, seguimos llamando':'No hay '+y.s+' libre ahora. Deja la pagina abierta: llamamos apenas aparezca')]),!B.length&&z?R(BT('Hay '+z+' '+q+' libre: pedir '+q,()=>{y.s=q;D1();},'','si')):null,R(BT('✖️ Cancelar',M.quita,'','no')));
  }
  else if(y&&y.a==null)x.push(H('📍 Falta tu ubicacion'),T('Todavia no figuras libre. Permiti la ubicacion en el navegador, o toca el mapa donde estas'),R(BT('🔄 Reintentar',UB,'','si'),BT('Cancelar',M.quita)));
  else if(y)x.push(H('🟢 Estas libre'),T(SV[y.s].join(' ')+(y.r===1?' · te suena el gato si te piden':y.r===2?' · ⚠️ sin conexion, reintentando':' · publicando...')),M.gx?null:T('📍 Tu ubicacion es aproximada: toca el mapa donde estas','MS'),self.Notification?.permission==='default'?R(BT('🔔 Avisarme aunque use otra app',()=>{KP='';Notification.requestPermission().then(()=>{KP='';D1();},()=>{});})):null,/Android/.test(navigator.userAgent)?R(Object.assign(BT(BS()?'📱 Suena con la pantalla apagada':'📱 Que suene con la pantalla apagada (pausa tu musica)',()=>{const n=!BS();CJ.set('el_b',n?1:null);BO(n);}),{ariaPressed:String(BS())})):null,UL&&!M.CO[UL.p]?.f?R(BT('⭐ Guardar a '+UL.n,()=>ES(UL.p,UL.n,UL.s,'b'))):null,R(BT('⏹️ Dejar de estar libre',()=>{UL=null;M.quita();})));
  else if(ST.p===1||ST.p===2){
    const i=E('input',{placeholder:'Buscar calle o lugar',autocomplete:'off',enterKeyHint:'search'}),r=E('div',{className:'RE'});i.setAttribute('aria-label','Buscar calle o lugar');
    x.push(H(ST.p===1?'📍 Donde te buscamos?':'🏁 A donde vas?'),E('form',{className:'R',onsubmit:f=>BD(f,i,r)},i,E('button',{textContent:'🔎',ariaLabel:'Buscar'})),r,T('O move el mapa hasta dejar el pin en el lugar','G'),R(Object.assign(BT('',PO,'','si'),{id:'PO'}),ST.p===2?BT('Saltar',()=>{ST.ta=null;PA0(3);}):null,BT('Atras',CE)));
  }
  else if(ST.p===3||ST.p==='l'){
    const c=ST.p==='l',g=(k,t,v,o)=>{const[a,i]=IN(t,v,o);i.oninput=()=>{ST[k]=i.value;};return a;},n=g('n','Tu nombre',ST.n??M.nombre(),{id:'NO',maxLength:24});
    if(c){
      const h=['moto','coche'].map(k=>{const b=BT(SV[k].join(' '),()=>{ST.s=k;h.forEach(z=>z.setAttribute('aria-pressed',z===b));});b.setAttribute('aria-pressed',ST.s===k);return b;});
      x.push(H('🟢 Estoy libre'),n,R(...h),g('v','Vehiculo y color',ST.v,{id:'VE',maxLength:40,placeholder:'Ej: Toyota Vitz gris'}),g('c','Chapa (opcional)',ST.c,{maxLength:16}),g('x','Detalle (opcional)',ST.x,{maxLength:80,placeholder:'Ej: con aire, 4 lugares'}),T('Todos ven tu nombre, el detalle y tu zona a 1 km. El vehiculo, la chapa y tu lugar exacto, solo el cliente que aceptes. Deja la pagina abierta'+(/Android/.test(navigator.userAgent)?'.':' y la pantalla prendida.'),'G'),R(BT('🟢 Publicar',PB,'','si'),BT('Atras',CE)));
    }else x.push(H(SV[ST.s][0]+' Pedir '+ST.s),T((ST.ta!=null?'Viaje de '+KE(KT(ST.a,ST.o,ST.ta,ST.to))+' en linea recta':'Sin destino marcado')+(ST.pr?' · primero a '+ST.pn:'')),n,g('of','Cuanto ofreces (opcional)',ST.of,{maxLength:24,placeholder:'Ej: 20.000'}),g('x','Nota (opcional)',ST.x,{maxLength:120,placeholder:'Ej: porton verde, voy con valija'}),T('Ven la zona, no el punto exacto: ese lo ve solo el que acepta.','G'),R(BT('🔎 Buscar '+ST.s,BU,'','si'),BT('Atras',CE)));
  }
  else{
    if(s)x.push(TA(s));
    x.push(T(!M.red()?'Conectando...':Q.length?'🏍️ '+cm+' · 🚗 '+cc+' libres ahora'+(Q[0].d==null?'':', el mas cercano '+DS(Q[0])):M.listo()&&Date.now()-T0>5000?'Nadie libre ahora. Pedi igual: llamamos apenas aparezca uno':'Buscando quien esta libre...'),R(BT('🏍️ Pedir moto',()=>PE('moto'),'','si gr'),BT('🚗 Pedir coche',()=>PE('coche'),'','si gr')),R(BT('🟢 Tengo vehiculo: estoy libre',FO)));
  }
  e.replaceChildren(...x.filter(Boolean));e.scrollTop=0;
}
const PN=(h,s)=>L.divIcon({html:E('div',{textContent:h,style:`font-size:${s}px;line-height:1`}),className:'',iconSize:[s,s],iconAnchor:[s/2,/📍|🏁/u.test(h)?s*.92:s/2]});
const MK=(k,c,h,s)=>{let m=MR[k];if(m&&(!c||m.h!==h)){m.remove();m=MR[k]=null;}if(!c)return;if(!m){m=MR[k]=L.marker(c,{icon:PN(h,s),interactive:false,zIndexOffset:900}).addTo(map);m.h=h;}m.setLatLng(c);};
function MP(Q=M.li()){
  if(!map)return;
  const y=M.my,w=M.VJ||M.LL,c=y?.m==='l',p=ST.p,u=M.VJ?.et>0&&M.VJ,A=c?y.a!=null&&[y.a,y.o]:y?[y.a,y.o]:p>1&&p!=='l'?[ST.a,ST.o]:null,B=y?.ta!=null&&!c?[y.ta,y.to]:p===3&&ST.ta!=null?[ST.ta,ST.to]:c&&w?.ta!=null&&(w.te||!M.VJ)?[w.ta,w.to]:null,S=w&&(!c||u||M.LL)?[w.a,w.o]:null;
  $('PI').hidden=p!==1&&p!==2;$('PI').textContent=p===2?'🏁':'📍';if($('PO'))$('PO').textContent=map.getZoom()<13?'🔍 Acercar':p===1?'✅ Buscarme aca':'✅ Voy aca';
  MK('y',M.gp,c?IC(y.s):'🔵',c?34:16);MK('a',c?null:A,'📍',34);MK('b',B,'🏁',32);MK('s',u?.et===3&&c?null:S,S?c?u?'📍':'🙋':IC(w.s):'',36);
  const G=u?.et===3?[S&&!c?S:A,B]:S?[A,S]:A&&B?[A,B]:0;
  if(G&&G[0]&&G[1]){LN=LN||L.polyline([],{color:'#16a34a',weight:4,dashArray:'2 10'}).addTo(map);LN.setLatLngs(G);}else if(LN){LN.remove();LN=null;}
  const V=p?[]:y?w?[]:[...M.BS.values()]:Q.slice(0,60),K=V.map(n=>n.p+n.s+n.a+n.f+(n.p===SEL)).join();
  if(K!==KM0){KM0=K;CG.clearLayers();V.forEach(n=>CG.addLayer(L.marker([n.a,n.o],{title:n.n,icon:L.divIcon({html:E('div',{className:'IC'+(n.p===SEL?' on':'')+(n.f?' f':''),textContent:IC(n.s)}),className:'',iconSize:[38,38],iconAnchor:[19,19]})}).on('click',()=>{SEL=n.p;D1();})));}
  const k=[y?.m,w?.i,u?.et,p,!!M.gp].join()+(p?'':!!V.length);
  if(k!==KV){KV=k;if(w||p===3)MT=0;}
  const X=(y||p===3?[A,B&&(p===3||u?.et===3||M.LL)?B:null,S,...V.map(n=>[n.a,n.o])]:p?[]:[M.gp,...V.slice(0,M.gp?4:60).map(n=>[n.a,n.o])]).filter(Boolean),z=X.join()+k;
  if(X.length&&(!MT||u&&Date.now()-MT>2e4)&&z!==MP.z){MP.z=z;X.length>1?map.fitBounds(X,{padding:[40,40],maxZoom:16,animate:false}):map.setView(X[0],15,{animate:false});}
}
function D1(){
  if(CX)return;
  const y=M.my,w=M.VJ,l=M.LL,Q=M.li();PA(Q);MP(Q);EF();C.pinta();
  if(l&&$('TR'))$('TR').value=35-(Date.now()-l.t)/1e3;
  if(w&&$('KM')){const c=y.m==='l',s=w.lt?Math.round((Date.now()-w.lt)/1e3):0,d=c&&w.et===3?w.te?KT(y.a,y.o,w.ta,w.to):null:!c&&w.et===3?y.ta!=null?KT(w.a,w.o,y.ta,y.to):null:w.d,m=d==null?'':MI(d,w.s);$('KM').textContent=(d==null||w.z?w.et===3?'':'Distancia sin confirmar':(w.et===3?'Faltan ':'A ')+KE(d)+(m?' · '+m:''))+(!c&&s>25?' · ubicacion de hace '+(s<90?s+' s':Math.round(s/60)+' min'):!c&&!w.lt?' · conectando':'');}
  for(const b of D.querySelectorAll('[data-c]')){const n=M.sin(b.dataset.c);b.textContent='💬 Chat'+(n?' ('+n+')':'');b.classList.toggle('al',!!n);}
  let n=0;for(const p of M.CH.keys())n+=M.sin(p);$('TC').textContent=n?'💬 '+n:'⭐';
  D.title=(l?'🔔 '+l.n+' pide '+l.s+' - ':n?'💬 '+n+' - ':w?'✅ ':y?y.m==='l'?'🟢 ':'🔎 ':'')+TI0;
}
function EF(){
  const y=M.my,g=y?.m==='l';
  if(g&&wi===null&&navigator.geolocation)wi=navigator.geolocation.watchPosition(p=>M.ps(p.coords),()=>{},{enableHighAccuracy:true,maximumAge:2000});else if(!g&&wi!==null){navigator.geolocation.clearWatch(wi);wi=null;}
  if(!g&&BS())BO(0);
  if(y&&!BS()&&!WL&&!wb&&!D.hidden&&navigator.wakeLock){wb=1;navigator.wakeLock.request('screen').then(x=>{wb=0;WL=x;x.onrelease=()=>{WL=null;};if(!M.my||BS())x.release();},()=>{setTimeout(()=>{wb=0;},20000);});}else if((!y||BS())&&WL)WL.release();
}
function UB(q){navigator.geolocation?.getCurrentPosition(p=>{M.ps(p.coords);if(ST.p===1&&!MT)map?.setView(M.gp,16,{animate:false});},()=>{if(q===1)SY('Sin acceso a la ubicacion');},{enableHighAccuracy:true,maximumAge:10000,timeout:12000});}
function GE(){
  const c=E('div',{className:'LS'}),F=()=>{
    const Q=M.li(),l=Object.entries(M.CO).filter(([p,x])=>x.f||x.c||M.CH.has(p)).map(([p,x])=>({p,...x,q:Q.find(n=>n.p===p),k:M.sin(p)})).sort((a,b)=>!!b.k-!!a.k||!!b.q-!!a.q||(b.f||0)-(a.f||0)||b.t-a.t);
    c.replaceChildren(...(l.length?l.map(x=>E('div',{className:'TA'},E('b',{textContent:(x.q?'🟢 ':'')+IC(x.s in SV?x.s:'moto')+' '+x.n+' #'+x.p.slice(-4)}),T([x.q&&'libre '+DS(x.q),x.r==='b'?'cliente':x.v,x.c&&x.c+(x.c>1?' viajes':' viaje'),new Date(x.t*1e3).toLocaleDateString()].filter(Boolean).join(' · ')),R(CB(x.p,x.n),x.q&&!M.my?BT('Pedirle',()=>{CE();setTimeout(()=>{PE(x.q.s);ST.pr=x.p;ST.pn=x.n;},50);},'','si'):null,BT('⭐',()=>{ES(x.p,x.n,x.s,x.r);F();},x.f?'Quitar de guardados':'Guardar',x.f?'al':''),BT('🚫',()=>{if(OC(x.p,x.n))F();},'Ocultar')))):[T('Aca quedan tus viajes y los que guardes con ⭐. Si tu chofer guardado esta cerca y libre, lo llamamos primero.','G')]));D1();
  };
  const d=OV('⭐ Contactos y viajes',c),t=setInterval(F,5000);d.fin=()=>clearInterval(t);F();
}
const AY=()=>OV('❔ Como funciona',E('div',{className:'LS'},...[['🔎 Para pedir','Marca en el mapa donde te buscan y a donde vas. Llamamos a los tres mas cercanos a la vez; el primero que acepta viene. Lo ves acercarse en el mapa y hablas con el por chat, audio o llamada.'],['🟢 Para manejar','Toca "estoy libre" y deja la pagina abierta con la pantalla prendida; en Android hay un boton para que suene tambien con la pantalla apagada. Cuando te piden suena un gato: ves la distancia y lo que ofrecen, y decidis.'],['🔢 El codigo','Al subir, el cliente le dice al chofer 4 numeros. Asi los dos saben que es la persona correcta.'],['💵 El precio','Lo arreglan entre ustedes. Nadie cobra comision.'],['🔒 Quien ve que','Del chofer, todos ven el nombre y la zona a 1 km. El punto exacto lo ve solo quien acepta. Los mensajes van cifrados y pasan por servidores publicos de Nostr. El mapa y el buscador son de OpenStreetMap.'],['⚠️ Cuidado','No verificamos a nadie. Mira que el vehiculo y la chapa coincidan y comparti el viaje con alguien.']].flatMap(([a,b])=>[H(a),T(b)]),R(E('a',{className:'B',href:'https://github.com/weskerty/EstoyLibre',target:'_blank',rel:'noopener',textContent:'Codigo libre'}),E('a',{className:'B',href:'https://cheagana.com/',textContent:'😻 Mas apps'}))));

const INI=()=>{
  navigator.locks?.request('estoylibre',{steal:true},()=>new Promise(()=>{})).catch(()=>{
    CX=1;CT();SU(0);BO(0);C.corta();M.fin();if(wi!==null)navigator.geolocation.clearWatch(wi);WL?.release();D.title=TI0;
    $('P').className='';$('P').replaceChildren(H('Seguis en otra pestana'),T('Lo abriste de nuevo y todo paso para alla'),R(BT('🔄 Usar esta',()=>location.reload(),'','si')));
  });
  return M.ini().then(D1);
};
map=L.map('M',{minZoom:3,worldCopyJump:true,zoomControl:false});
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',maxZoom:19}).addTo(map);
CG=L.layerGroup().addTo(map);{const g=CJ.get('el_g');map.setView(Array.isArray(g)&&g.every(Number.isFinite)?g:[-25.3,-57.5],g?14:9);}
map.on('click',e=>{if(ST.p===1||ST.p===2){MT=1;map.panTo(e.latlng);}else if(M.my?.m==='l'&&!M.VJ&&!M.gx){const c=e.latlng.wrap();M.toca(c.lat,c.lng);}else if(SEL){SEL='';D1();}});
map.on('zoomend',()=>MP());for(const k of['pointerdown','wheel'])$('M').addEventListener(k,()=>{MT=Date.now();},{passive:true});
new ResizeObserver(()=>map.invalidateSize({pan:false})).observe($('M'));
$('GP').onclick=()=>{MT=0;MP.z='';if(M.gp&&!M.VJ)map.setView(M.gp,16);UB(1);D1();};$('TC').onclick=GE;$('TM').onclick=AY;
D.addEventListener('visibilitychange',()=>{if(D.hidden||CX)return;M.vuelve();D1();RG?.getNotifications?.({tag:'el'}).then(l=>l.forEach(n=>n.close())).catch(()=>{});});
addEventListener('pagehide',()=>M.sale());addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
navigator.permissions?.query({name:'geolocation'}).then(p=>{if(p.state==='granted')UB();}).catch(()=>{});
if(navigator.serviceWorker&&!/^(localhost|127\.)/.test(location.hostname))navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>{RG=r;}).catch(()=>{});
setInterval(()=>{if(!D.hidden||M.my)D1();},1000);D1();INI().catch(()=>SY('Error de conexion'));
