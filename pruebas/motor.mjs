import{registerHooks}from'node:module';
import{readFileSync}from'node:fs';
import{EV,ES,SI,HASTA,FIN,SO,MAL,SOLO,PASO}from'../../P2P/pruebas/rele.mjs';
registerHooks({resolve:(s,c,n)=>s==='p2p'?{url:new URL('../../P2P/1/p2p.js'+new URL(c.parentURL).search,import.meta.url).href,shortCircuit:true}:n(s,c)});
Object.defineProperty(globalThis,'localStorage',{value:{getItem(){throw new Error('x');},setItem(){throw new Error('x');},removeItem(){throw new Error('x');}},configurable:true});
let n=0;const LA=-25.3,LO=-57.6,{PX1,PF1,PG1,NH1,CK1,TB1,TV,PS1}=await import('../Tarifa.js'),{AJ}=await import('../Ajustes.js'),{BN1,SE1}=await import('../Sello.js'),{SL_N:N}=await import('../../P2P/1/p2p.js'),{GE1}=await import('../Geo.js'),KL=(a,b)=>{const r=Math.PI/180,s=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;return 12742*Math.asin(Math.sqrt(s));},RUTA=async(a,b)=>({k:Math.round(KL(a,b)*14)/10,l:0}),T0=Date.now(),RJ=new Set(process.argv.slice(2));
const U8=h=>Uint8Array.from({length:32},()=>h),SK=U8(7),LK=U8(9),AH=()=>Date.now()/1e3|0,LE=f=>JSON.parse(readFileSync(new URL(f,import.meta.url)));
AJ.sello=N.getPublicKey(SK);PS1(LE('../paises.json'));SI('tabla de precios firmada',TB1(LE('../precios.json').t)===1&&PG1(GE1(LA,LO,6))==='PY');
const DIA=(h=>h>=2&&h<7)(new Date().getUTCHours())?1.5:1,PC=(s,k)=>Math.ceil(PX1('6ex0bb',s,k,1798920000)*DIA/500)*500;
const SE=(p,c,x=864000)=>{const t=AH(),e=N.finalizeEvent({kind:21777,created_at:t,tags:[['p',p],['c',c],['expiration',String(t+x)]],content:''},SK);return{c,t,x:t+x,s:e.sig};};
const CU=n=>Buffer.from(n.padEnd(8,'.')).toString('hex').slice(0,16);
const PE=async(red,caja,v,nom)=>{const q=v||'?'+ ++n,{MT1}=await import('../Motor.js'+q),K=caja||new Map(),K0=0;let z={q,K,s:[],a:[],l:[]};z.o={red,caja:{get:k=>K.has(k)?JSON.parse(K.get(k)):null,set:(k,v)=>v==null?K.delete(k):K.set(k,JSON.stringify(v))},suena:x=>z.s.push(x),avisa:x=>z.a.push(x),llamada:(p,d)=>z.l.push([p,d]),ruta:async(a,b)=>(z.r=(z.r||0)+1,RUTA(a,b))};if(nom){const{AM_G,AM_Y}=await import('../../P2P/1/p2p.js'+q);AM_G(nom);const y=await AM_Y();K.set('el_z',JSON.stringify({p:y.d,z:SE(y.d,CU(nom),2e6)}));}z=Object.assign(z,{M:MT1(z.o)});await z.M.ini();return z;};
const CH=async(r,nom,km,s='moto',o,lib)=>{const z=await PE(r,0,0,lib?'':nom);z.M.gu(LA+km/111,LO,1);await z.M.pone({m:'l',s,x:'con aire',v:'Vehiculo '+nom,c:'ABC'+nom,n:nom,...o});return z;};
const CL=async(r,nom,o,lib)=>{const z=await PE(r,0,0,lib?'':nom);await z.M.pone({m:'b',s:'moto',x:'porton verde',a:LA,o:LO,ta:LA-.05,to:LO,k:7.8,l:0,n:nom,...o});return z;};
AJ.segundos={marcha:4,parado:12,todos:20};SOLO[AJ.vivo]=[20000,20001,21059,30078];
const E={
  async servidores(){
    const r='sv',a=await CH(r,'A',3),x=await CL(r,'Ana');await HASTA(()=>a.M.LL);a.M.si();await HASTA(()=>x.M.VJ?.et===1&&a.M.VJ?.et===1&&x.M.VJ.lt&&!a.M.VJ.q);await ES(1500);
    const MU=async(km,n)=>{PASO.length=0;for(let i=1;i<=n;i++){a.M.gu(LA+(km-i*.02)/111,LO,1);await ES(4300);}const c={};for(const[h,k]of PASO)if(k===21059)c[h]=(c[h]||0)+1;return c;},VI=async km=>HASTA(()=>Math.abs(x.M.VJ.d-km)<.015,3000);
    let c=await MU(3,3);SI('en vivo casi todo por el propio',c[AJ.vivo]>=3&&AJ.nostr.slice(1).every(h=>(c[h]||0)<=1)&&!c['relay.ditto.pub']);SI('y el cliente lo ve',await VI(2.94));
    const CO=(z,f)=>{for(const w of[...SO])if(w.u.includes(AJ.vivo)&&f(w))w.close();};MAL.push(AJ.vivo);CO(0,()=>1);await ES(200);
    c=await MU(2.8,2);SI('propio caido: sigue por los publicos',!c[AJ.vivo]&&AJ.nostr.slice(1).every(h=>c[h]>=2));SI('y el cliente lo sigue viendo',await VI(2.76));MAL.length=0;
    SI('vuelve solo al propio',await HASTA(()=>[...SO].filter(w=>w.a&&w.u.includes(AJ.vivo)).length>=2,20000));
    SI('chat no toca el propio',(PASO.length=0,await x.M.manda(a.M.me,'hola'))&&await HASTA(()=>a.M.CH.get(x.M.me)?.[0]?.x==='hola')&&!PASO.some(([h,k])=>h===AJ.vivo&&k===1059)&&PASO.filter(([,k])=>k===1059).length>=AJ.chat.length);
    a.M.cancela();SI('cancelar llega',await HASTA(()=>!x.M.VJ));
  },
  async viaje(){
    const r='v',a=await CH(r,'A',2),b=await CH(r,'B',4),c=await CH(r,'C',4.5),d=await CH(r,'D',8),x=await CL(r,'Ana');
    SI('suenan los tres mas cercanos',await HASTA(()=>a.M.LL&&b.M.LL&&c.M.LL));SI('el cuarto todavia no',!d.M.LL);
    const l=a.M.LL;SI('el chofer calcula el precio',l.pr===PC('moto',7.8)&&PF1('PY',15000)==='Gs 15.000'&&l.x==='porton verde'&&l.n==='Ana'&&l.cu===CU('Ana')&&!l.bl,[l.pr,l.cu]);
    SI('no trae el punto exacto ni el codigo',l.a!==LA&&!JSON.stringify(l).includes(x.M.my.pin));
    b.M.si();SI('acepta y el cliente lo ve',await HASTA(()=>x.M.VJ?.v==='Vehiculo B'&&x.M.VJ.c==='ABCB'&&x.M.VJ.n==='B'&&x.M.VJ.x==='con aire'&&x.M.VJ.cu===CU('B')));SI('a los otros les deja de sonar',await HASTA(()=>!a.M.LL&&!c.M.LL&&/ya lo lleva otro/.test(a.M.ms)));
    SI('recien ahi tiene los puntos exactos',await HASTA(()=>b.M.VJ?.et===1&&b.M.VJ.a===LA&&b.M.VJ.ta===LA-.05));SI('mide el viaje por su cuenta',await HASTA(()=>b.M.VJ.ok===1)&&b.r===1&&!x.r);SI('mismo precio en los dos',x.M.VJ.pr===l.pr&&b.M.VJ.pr===l.pr);SI('el chofer sale de la lista',await HASTA(()=>!a.M.AV.size||1)&&EV.some(e=>e.v.kind===30078&&e.v.pubkey===b.M.me&&/"x"/.test(e.v.content)));SI('el anuncio publico no lleva nombre, detalle ni vehiculo',!EV.some(e=>e.v.kind===30078&&/"n"|con aire|Vehiculo|ABC/.test(JSON.stringify([e.v.content,e.v.tags]))));
    SI('el cliente lo ve venir',await HASTA(()=>x.M.VJ.lt&&Math.abs(x.M.VJ.d-4)<.1));b.M.gu(LA+.001,LO,1);SI('avisa que esta llegando',await HASTA(()=>x.a.some(t=>/esta llegando/.test(t)),9000));
    b.M.llegue();SI('llego',await HASTA(()=>x.M.VJ.et===2&&!b.M.VJ.q));
    b.M.pin('0000');SI('codigo malo no pasa',await HASTA(()=>b.M.ms==='Codigo equivocado')&&x.M.VJ.et===2);b.M.pin(x.M.my.pin);SI('codigo bueno: en viaje',await HASTA(()=>b.M.VJ.et===3&&x.M.VJ.et===3));
    SI('chat sale',await x.M.manda(b.M.me,'hola'));SI('chat llega',await HASTA(()=>b.M.CH.get(x.M.me)?.[0]?.x==='hola'&&b.M.sin(x.M.me)===1));b.M.lee(x.M.me);SI('leido',!b.M.sin(x.M.me));
    await a.M.manda(x.M.me,'spam').catch(()=>{});await ES(300);SI('un desconocido no puede escribir',!x.M.CH.has(a.M.me));
    b.M.termina();SI('terminado en los dos',await HASTA(()=>x.M.VJ?.et===4&&!b.M.VJ&&b.M.my.m==='l'));SI('queda en contactos',x.M.CO[b.M.me].c===1&&x.M.CO[b.M.me].v==='Vehiculo B'&&b.M.CO[x.M.me].r==='b');x.M.termina();SI('el cliente vuelve al inicio',!x.M.my&&!x.M.VJ);
    x.M.senal(b.M.me,{t:'o',i:'c'.repeat(12)});SI('terminado el viaje se puede llamar',await HASTA(()=>b.l.length===1&&b.l[0][0]===x.M.me));
    b.M.CO[x.M.me].t-=9e4;x.M.senal(b.M.me,{t:'o',i:'d'.repeat(12)});SI('al otro dia ya no, y se avisa',await HASTA(()=>x.l.some(([,d])=>d.t==='n'&&d.g))&&b.l.length===1);
  },
  async siguiente(){
    const r='s',L=[];for(let i=1;i<6;i++)L.push(await CH(r,'S'+i,i));const x=await CL(r,'Beto');
    await HASTA(()=>L[2].M.LL);L[0].M.no();SI('rechaza y llama al cuarto',await HASTA(()=>L[3].M.LL,3000)&&!L[4].M.LL);const t=Date.now();SI('a los 15 s suma mas',await HASTA(()=>L[4].M.LL,20000)&&Date.now()-t>9000);
    L[1].M.si();L[2].M.si();SI('dos aceptan a la vez: queda uno solo',await HASTA(()=>x.M.VJ&&[L[1],L[2]].filter(z=>z.M.VJ?.et===1).length===1&&[L[1],L[2]].filter(z=>!z.M.VJ).length===1,8000));
    const g=L.find(z=>z.M.VJ);g.M.cancela();SI('el chofer cancela y sigue buscando',await HASTA(()=>!x.M.VJ&&x.M.my&&x.M.BS.size));SI('no vuelve a llamar al que cancelo',!x.M.BS.has(g.M.me)&&!x.M.BS.has(L[0].M.me));
  },
  async recarga(){
    const r='r',a=await CH(r,'R',3),x=await CL(r,'Caro');await HASTA(()=>a.M.LL);a.M.si();await HASTA(()=>x.M.VJ?.lt);
    const pin=x.M.my.pin;x.M.sale();x.M.fin();const y=await PE(r,x.K,x.q);SI('el cliente recarga y sigue en viaje',y.M.VJ?.n==='R'&&y.M.my.pin===pin);y.M.VJ.lt=0;SI('y lo sigue viendo',await HASTA(()=>y.M.VJ.lt,15000));
    a.M.sale();a.M.fin();await ES(100);y.M.cancela();await ES(300);const b=await PE(r,a.K,a.q);SI('cancela con el chofer desconectado: se entera al volver',await HASTA(()=>!b.M.VJ&&/cancelo/.test(b.M.ms)));SI('y vuelve a estar libre',b.M.my?.m==='l');
    b.M.sale();b.M.fin();const c=await PE(r,b.K,b.q);SI('el chofer recarga y sigue libre',c.M.my?.m==='l'&&await HASTA(()=>c.M.my.r===1));
    const K=new Map(c.K);K.set('el_s',JSON.stringify({...JSON.parse(K.get('el_s')),t:Date.now()-7e5}));const d=await PE(r,K,c.q);SI('guardado viejo no revive',!d.M.my);
  },
  async mudo(){
    const r='m',a=await CH(r,'M1',1),b=await CH(r,'M2',2),x=await CL(r,'Dora');await HASTA(()=>a.M.LL&&b.M.LL);a.M.si();a.M.fin();
    SI('el que acepta y se cae no traba',await HASTA(()=>x.M.VJ?.n==='M1'));SI('a los 25 s llama a otro',await HASTA(()=>!x.M.VJ&&x.M.BS.has(b.M.me),32000)&&/dejo de contestar/.test(x.M.ms));
    await HASTA(()=>b.M.LL);b.M.si();SI('y viaja con el otro',await HASTA(()=>x.M.VJ?.n==='M2'&&b.M.VJ?.et===1));
  },
  async verificar(){
    const r='ve',a=await CH(r,'Vera',6),b=await CH(r,'Suelto',1,'moto',{},1),x=await CL(r,'Eva');
    SI('llama al verificado aunque haya otro mas cerca',await HASTA(()=>a.M.LL)&&!b.M.LL&&x.M.BS.size===1&&!x.M.pg);a.M.no();
    SI('sin verificados cerca pregunta',await HASTA(()=>x.M.pg==='s'&&x.M.ns===1)&&!b.M.LL);x.M.resp('s',1);SI('si quiere, llama al sin verificar',await HASTA(()=>b.M.LL)&&!x.M.pg);
    b.M.si();SI('y se ve sin sello',await HASTA(()=>x.M.VJ?.n==='Suelto'&&x.M.VJ.cu===''));x.M.cancela();a.M.quita();await HASTA(()=>!b.M.VJ);
    const c=await CH(r,'Lejano',14),y=await CL(r,'Ivo',{},1);SI('verificado lejos: lo llama y pregunta igual',await HASTA(()=>c.M.LL&&y.M.pg==='s',9000));SI('el chofer ve que el cliente no esta verificado',c.M.LL.cu===''&&c.s.includes(50));y.M.resp('s',0);await ES(1500);SI('si no quiere, no lo llama ni insiste',!b.M.LL&&!y.M.pg);y.M.quita();
    const z=await PE(r);z.K.set('el_z',JSON.stringify({p:'0'.repeat(64),z:SE('0'.repeat(64),CU('Ana'))}));const w=await PE(r,z.K,z.q);SI('sello de otra llave no vale',!!w.M.sello()===true&&(await w.M.pone({m:'l',s:'moto',x:'',v:'v',c:'',n:'Trucho'}),!w.M.sello()));
  },
  async bloqueo(){
    const r='bl',a=await CH(r,'Bruno',2),x=await PE(r,0,0,'Eva'),J={m:'b',s:'moto',x:'',a:LA,o:LO,ta:LA-.05,to:LO,k:7.8,l:0,n:'Eva'};
    x.M.bloquea(a.M.me,'Bruno','moto',CU('Bruno'));await HASTA(()=>x.M.li().length===1);SI('el bloqueado se ve en el mapa con marca',x.M.li()[0].bl===1);
    await x.M.pone({...J});SI('solo queda el bloqueado: pregunta antes',await HASTA(()=>x.M.pg==='b')&&x.M.lb.length===1&&!a.M.LL);x.M.resp('b',[a.M.me]);SI('si lo marca, lo llama',await HASTA(()=>a.M.LL));x.M.quita();await HASTA(()=>!a.M.LL);
    await x.M.pone({...J});await HASTA(()=>x.M.pg==='b');const b=await CH(r,'Nuevo',5);SI('si aparece otro, llama a ese y deja de preguntar',await HASTA(()=>b.M.LL)&&!x.M.pg&&!a.M.LL);x.M.quita();
    const c=await PE(r,0,0,'Bruno');c.M.gu(LA,LO,1);await c.M.pone({m:'l',s:'moto',x:'',v:'otro',c:'',n:'Otro'});SI('misma cuenta en otro telefono sigue bloqueada',await HASTA(()=>x.M.li().filter(n=>n.bl).length===2));
    a.M.bloquea(x.M.me,'Eva','moto',CU('Eva'));b.M.quita();c.M.quita();const n=a.s.length;await x.M.pone({...J});await HASTA(()=>x.M.pg==='b');x.M.resp('b',[a.M.me]);SI('al chofer le aparece el bloqueado sin sonido',await HASTA(()=>a.M.LL?.bl===1)&&!a.s.slice(n).includes(50));
    await x.M.manda(a.M.me,'hola');await ES(300);SI('un bloqueado no puede escribir',!a.M.CH.size);x.M.quita();x.M.libera(x.M.QB[0]);SI('desbloquear',!x.M.li()[0].bl);
  },
  async baneado(){
    const r='bn',a=await CH(r,'Banned',1),b=await CH(r,'Bueno',3),x=await PE(r);x.M.gu(LA,LO,1);await HASTA(()=>x.M.li().length===2);const k=AJ.llave,LF=(t,b,r,K=LK)=>BN1(N.finalizeEvent({kind:21779,created_at:AH()+t,tags:[],content:JSON.stringify({b,r})},K));AJ.llave=N.getPublicKey(LK);
    SI('lista de expulsados firmada',LF(0,[CU('Banned')],{})===1&&LF(5,[],{},SK)===0);
    SI('el expulsado desaparece',x.M.li().length===1&&x.M.li()[0].p===b.M.me);a.M.quita();const y=await CL(r,'Banned');await HASTA(()=>y.M.BS.size);await ES(600);SI('y sus pedidos no le suenan a nadie',!b.M.LL);y.M.quita();
    const z={c:CU('Bueno'),t:AH(),x:AH()+999},f={kind:21777,created_at:z.t,tags:[['p',b.M.me],['c',z.c],['expiration',String(z.x)]],content:''};z.s=N.finalizeEvent(f,SK).sig;const g=SE1(z,b.M.me)===z.c;LF(6,[CU('Banned')],{[z.c]:z.t});SI('cuenta cerrada: el sello viejo no vale',g&&SE1(z,b.M.me)==='');LF(7,[CU('Banned')],{[z.c]:z.t-1});SI('y el nuevo si',SE1(z,b.M.me)===z.c);AJ.llave=k;
  },
  async precio(){
    const r='p',a=await CH(r,'P1',1),x=await CL(r,'Gil',{pr:1000});SI('si sube el precio pregunta antes de llamar',await HASTA(()=>x.M.pg==='p'&&x.M.my.pn===PC('moto',7.8))&&!a.M.LL);x.M.resp('p');SI('acepta y llama',await HASTA(()=>a.M.LL?.pr===PC('moto',7.8)));
    x.M.cambia('coche');SI('cambiar a coche recalcula',x.M.my.pr===PC('coche',7.8)&&await HASTA(()=>!a.M.LL));x.M.quita();
    const H=h=>Date.UTC(2027,0,2,h)/1e3;SI('noche: 23 a 4 hora del lugar',NH1('6ex0bb',H(2))===1&&NH1('6ex0bb',H(6))===1&&NH1('6ex0bb',H(7))===0&&NH1('6ex0bb',H(1))===0);SI('noche 50 % mas',PX1('6ex0bb','moto',7.8,H(3))===22500&&PX1('6ex0bb','moto',7.8,H(12))===15000);
    const P=(a,o)=>PG1(GE1(a,o,6)),L=[['PY',-25.51,-54.62],['BR',-25.52,-54.57],['AR',-25.6,-54.57],['AR',-27.37,-55.9],['PY',-27.33,-55.87],['BO',-16.5,-68.15],['CL',-33.45,-70.66],['PE',-12.05,-77.04],['EC',-.2,-78.5],['CO',4.65,-74.1],['VE',10.48,-66.9],['PA',9,-79.5],['CR',9.93,-84.08],['NI',12.13,-86.25],['HN',14.08,-87.2],['SV',13.69,-89.2],['GT',14.63,-90.5],['MX',19.43,-99.13],['CU',23.11,-82.36],['DO',18.48,-69.9],['UY',-34.9,-56.17],['BR',-3.1,-60],['XX',40.4,-3.7],['XX',18.54,-72.33]];
    SI('pais por el punto',L.every(([c,a,o])=>P(a,o)===c),L.filter(([c,a,o])=>P(a,o)!==c).join(' '));
  },
  async trampa(){
    const r='t',a=await CH(r,'T1',1),x=await CL(r,'Corto',{k:4.5});await HASTA(()=>a.M.LL);a.M.si();SI('distancia achicada: el chofer la mide y corta',await HASTA(()=>!a.M.VJ&&/no coincide/.test(a.M.ms)));SI('el cliente se entera y no sigue buscando',await HASTA(()=>!x.M.my&&/otra distancia/.test(x.M.ms)));
    const y=await CL(r,'Lejos',{k:5.7});await HASTA(()=>a.M.LL?.n==='Lejos');a.M.LL.pr=99000;a.M.si();SI('chofer que cambia el precio: el cliente lo descarta',await HASTA(()=>/otro precio/.test(y.M.ms)&&!y.M.VJ&&!y.M.BS.has(a.M.me)));SI('y el chofer se entera',await HASTA(()=>!a.M.VJ&&/otro precio/.test(a.M.ms)));y.M.quita();
    const z=await CL(r,'Mueve');await HASTA(()=>a.M.LL?.n==='Mueve');z.M.my.ta=LA-.2;a.M.si();SI('destino cambiado al confirmar: se corta',await HASTA(()=>!a.M.VJ&&/no coincide/.test(a.M.ms)));
    const A=[LA,LO],B=[LA-.05,LO];SI('linea recta: vale solo si el chofer tampoco puede medir',await CK1(A,B,7.5,1,[async()=>null])===2&&await CK1(A,B,5.7,1,[async()=>null])===0&&await CK1(A,B,7.5,1,[async()=>({k:9.5,l:0})])===0&&await CK1(A,B,7.5,1,[async()=>({k:7.8,l:0})])===1);SI('mas corto que la linea recta nunca',await CK1(A,B,4,0,[()=>{throw 1;}])===0);SI('si el servidor no anda lo dice',await CK1(A,B,7.8,0,[async()=>null])===2);
SI('tarifas',PC('moto',1)===6000*DIA&&PC('coche',10)===30000*DIA&&PF1('XX',300)==='US$ 3,00'&&PF1('PY',1250000)==='Gs 1.250.000');SI('otra forma de medir que si coincide alcanza',await CK1(A,B,7.5,0,[async()=>({k:9.5,l:0}),async()=>({k:7.6,l:0})])===1&&await CK1(A,B,7.5,0,[async()=>({k:9.5,l:0}),async()=>({k:9.4,l:0})])===0);
  },
  async lejos(){
    const r='lj',a=await CH(r,'L1',18),z=await CH(r,'L2',120),x=await CL(r,'Hugo',{pr:PC('moto',7.8)}),V=Math.round(18*1.35);
    SI('mas lejos pregunta con el precio completo',await HASTA(()=>x.M.pg==='p'&&Math.abs(x.M.my.pn-PC('moto',7.8+(V-3)/2))<=1000)&&!a.M.LL,[x.M.my.pn]);SI('dice a cuanto esta',Math.abs(x.M.my.pd-18)<1);SI('a mas de 100 km no existe',x.M.li().length===1);
    x.M.resp('p');SI('si acepta lo llama y el chofer calcula lo mismo',await HASTA(()=>a.M.LL?.pr===x.M.my.pr&&x.M.my.pr===x.M.my.pn));const b=await CH(r,'L3',1);SI('aparece uno al lado: suena con su precio',await HASTA(()=>b.M.LL?.pr===PC('moto',7.8)));
    b.M.si();SI('y paga menos de lo que habia aceptado',await HASTA(()=>x.M.VJ?.pr===PC('moto',7.8)&&b.M.VJ?.et===1));SI('precio de ida',PX1('6ex0bb','moto',7.8,1798920000,3)===15000&&PX1('6ex0bb','coche',5,1798920000,18)===36500);
    x.M.cancela();await HASTA(()=>!b.M.VJ);b.M.quita();const{PV1,AM_G,SL_R1}=await import('../../P2P/1/p2p.js'+z.q),K=await PV1({local:1,P:SL_R1(),senal(){}});await HASTA(()=>!a.M.LL);
    for(const d of[3,undefined,2,500,'9',null])await K.senal(a.M.me,{k:'q',i:'e'.repeat(11)+(d?d%7|0:0),s:'moto',g:GE1(LA,LO,6),h:GE1(LA-.05,LO,6),km:7.8,hr:AH(),tv:TV(),d});await ES(400);SI('pedido que esconde la ida no suena',!a.M.LL);z.M.quita();
  },
  async molesto(){
    const r='mo',a=await CH(r,'Q1',1),u=await CL(r,'Anon',{sv:1},1);await HASTA(()=>a.M.LL?.n==='Anon');const x=await CL(r,'Olga');SI('un verificado pasa adelante del sin verificar',await HASTA(()=>a.M.LL?.n==='Olga'));SI('y el otro queda en espera',await HASTA(()=>!u.M.BS.size)&&u.M.my);
    const y=await CL(r,'Pia');await ES(700);SI('dos verificados: suena el primero',a.M.LL?.n==='Olga');x.M.quita();y.M.quita();u.M.quita();await HASTA(()=>!a.M.LL);
    const{PV1,AM_G,SL_R1,SL_N:S}=await import('../../P2P/1/p2p.js'+u.q);let c=0;for(let j=0;j<7;j++){const q=await PE(r,0,0,0),m=await import('../../P2P/1/p2p.js'+q.q);m.AM_G('F'+j);const K=await m.PV1({local:1,P:m.SL_R1(),senal(){}}),i='f'.repeat(11)+j;await K.senal(a.M.me,{k:'q',i,s:'moto',g:GE1(LA,LO,6),h:GE1(LA-.05,LO,6),km:7.8,hr:AH(),tv:TV(),n:'F'});await ES(150);if(a.M.LL){c++;await K.senal(a.M.me,{k:'c',i});await HASTA(()=>!a.M.LL);}}SI('tope de timbres entre todos los sin verificar',c===4,[c]);
    const v=await CL(r,'Rita');SI('a los verificados no les afecta',await HASTA(()=>a.M.LL?.n==='Rita'));v.M.quita();await HASTA(()=>!a.M.LL);
    const b=await CH(r,'Q2',1,'coche');b.M.recibe(0);const w=await CL(r,'Anon2',{s:'coche',sv:1},1);SI('chofer que no quiere sin verificar',await HASTA(()=>w.M.my&&!w.M.BS.size&&w.M.li('coche').length===1,7000)&&!b.M.LL);w.M.quita();
  },
  async lista(){
    const r='ls',x=await PE(r);x.M.gu(LA,LO,1);const t=AH();for(let i=0;i<3000;i++)x.M.AV.set('f'+i,{p:'f'+i,g:'6ex0bb',t:i<10?t-700:t,m:'l',s:'moto',z:0,a:LA+1+i/1e4,o:LO});
    const a=await CH(r,'Zoe',1),b=await CH(r,'Yan',2,'moto',{},1);SI('lista llena: entran nuevos',await HASTA(()=>x.M.AV.has(a.M.me)&&x.M.AV.has(b.M.me)));SI('los vencidos se borran',!x.M.AV.has('f3')&&x.M.AV.has('f500')&&x.M.AV.size<3000);SI('y salen los mas lejanos',!x.M.AV.has('f2999')||x.M.AV.size===2992);
  },
  async llegada(){
    const r='ll',a=await CH(r,'K1',5),x=await CL(r,'Nora');await HASTA(()=>a.M.LL);a.M.si();await HASTA(()=>a.M.VJ?.et===1);a.M.gu(LA+.03,LO,1,0,10);SI('lejos pide confirmar',!a.M.cerca());
    a.M.gu(LA+.002,LO,1,0,10);SI('a 200 m no pide',a.M.cerca());await ES(1300);SI('y no avisa solo',a.M.VJ.et===1);a.M.gu(LA+.0002,LO,1,0,500);await ES(1300);SI('con mala senal tampoco',a.M.VJ.et===1&&a.M.cerca());a.M.gu(LA+.0002,LO,1,0,10);SI('a 30 m avisa solo',await HASTA(()=>a.M.VJ.et===2&&x.M.VJ.et===2)&&x.a.some(t=>/llego/.test(t)));
  },
  async idafalsa(){
    const N=async(r,km=18)=>{const a=await CH(r,'F'+r,km,'coche'),x=await CL(r,'C'+r,{s:'coche'});await HASTA(()=>a.M.LL,9000);return[a,x];},VA=(a,km,g=1)=>a.M.gu(LA+km/111,LO,g,0,10),PM=PC('coche',7.8);
    const S=async()=>{const[a,x]=await N('f1'),l=a.M.LL.pr;a.M.si();await HASTA(()=>x.M.VJ?.lt&&a.M.VJ?.et===1);SI('lejos de verdad: viaja con la ida',x.M.VJ.pr===l&&l>PM);VA(a,.44);SI('salta de 18 km a 440 m: se cancela y avisa',await HASTA(()=>!x.M.VJ&&/no estaba donde dijo/.test(x.M.ms))&&x.M.my?.m==='b'&&!!await HASTA(()=>!a.M.VJ));await ES(7000);SI('no lo vuelve a llamar',!a.M.LL);};
    const H=async()=>{const[a,x]=await N('f2');a.M.si();await HASTA(()=>x.M.VJ?.lt&&a.M.VJ?.et===1);x.M.VJ.t-=12e5;VA(a,.44);await HASTA(()=>x.M.VJ?.d<.5);SI('si tardo lo normal no se cancela',x.M.VJ?.et===1);a.M.llegue();SI('llegue a 440 m del punto',await HASTA(()=>x.M.VJ?.et===2&&!a.M.VJ.q)&&!a.M.cerca());a.M.pin(x.M.my.pin);SI('y el codigo entra',await HASTA(()=>a.M.VJ?.et===3&&x.M.VJ?.et===3));};
    const Z=async()=>{const[a,x]=await N('f3');a.M.si();await HASTA(()=>x.M.VJ?.lt&&a.M.VJ?.et===1);x.M.VJ.z=1;a.M.gx=0;a.M.llegue();SI('llego sin mostrar donde esta: se cancela',await HASTA(()=>!x.M.VJ&&/no estaba donde dijo/.test(x.M.ms)));};
    const M1=async()=>{const[a,x]=await N('f4');VA(a,.44);a.M.si();SI('se movio antes de aceptar: no acepta con el precio viejo',!a.M.VJ&&/precio corregido/.test(a.M.ms));SI('le vuelve a sonar con el precio de cerca',await HASTA(()=>a.M.LL?.pr===PM,40000));a.M.si();await HASTA(()=>x.M.VJ?.lt);await ES(500);SI('y viaja',x.M.VJ?.et===1&&x.M.VJ.pr===PM);};
    await Promise.all([S(),H(),Z(),M1()]);
  },
  async buscar(){
    const{IX1,CI1,BU2,RV2}=await import('../Buscar.js'),a=(LA+.3)*1e4|0,B=IX1([[-11,-24,{s:'Avenida Mariscal López\nPalma\nCoronel Oviedo',x:[[0,0,1],[1,2,1],[a+275000-3000,10,20],[24000,0,30]],p:'Mercado 4\n<b>Kiosco</b>',q:[[a+275000-3000,5],[24000,5]]}]]),C=CI1({p:'Encarnación',q:[[-273300],[-558700]]}),Q=(q)=>BU2(B,C,q,[LA,LO]);
    SI('esquina con abreviatura',Q('mcal lopez y palma')[0]?.t==='Avenida Mariscal López y Palma'&&Q('palma casi av mariscal lopez')[0]?.t==='Palma y Avenida Mariscal López');SI('calle con numero y sin terminar',Q('palma 500')[0]?.t==='Palma'&&Q('pal')[0]?.t==='Palma');SI('lugar con numero en el nombre',Q('mercado 4')[0]?.t==='Mercado 4'&&!!Q('mercado 4')[0].s);SI('ciudad',Q('encarnacion')[0]?.c===1&&Math.abs(Q('encarnacion')[0].a+27.33)<.001);
    SI('texto raro no rompe',['','  ','.*(','\\','constructor','__proto__'].every(q=>!Q(q).length));SI('nombre del punto',RV2(B,(a-3000)/1e4,-57.6)==='Avenida Mariscal López y Palma'&&RV2(B,-20,-50)==='');
  },
  async malo(){
    const r='x',a=await CH(r,'X1',1),m=await PE(r),{PV1,AM_G,SL_R1}=await import('../../P2P/1/p2p.js'+m.q);AM_G('Malo');const HR=AH(),TN=TV();const K=await PV1({local:1,P:SL_R1(),senal(){}}),i='a'.repeat(12),S=d=>K.senal(a.M.me,d);
    for(const d of[{},{k:'q'},{k:'q',i:1},{k:'q',i,s:'avion',g:'6ex0aa'},{k:'q',i,s:'moto',g:'zz'},{k:'q',i,s:'moto',g:'6ex0bb',h:'6ex0bb',km:3,d:17,hr:HR,tv:TN,v:{c:'__proto__'},s:'avion'},{k:'q',i,s:'moto',g:'6ex0bb',h:'6ex0bb',km:'3a',d:17,hr:HR,tv:TN},{k:'q',i,s:'moto',g:'6ex0bb',h:'6ex00b',km:.5,d:17,hr:HR,tv:TN},{k:'v',i,a:1,o:1},{k:'y',i},{k:'c',i},{k:'p',i,ok:1,a:1,o:1},{k:'g',i,a:'x',o:null},{k:'__proto__',i},{k:'q',i,s:'moto',g:'6ex0bb',h:'6ex0bb',km:3,d:17,hr:HR-2000,tv:TN},{k:'q',i,s:'moto',g:'6ex0bb',h:'6ex0bb',km:3,d:17,hr:HR,tv:'x'},{k:'T',i,e:{kind:21778,created_at:TN+9,pubkey:AJ.llave,content:'{}',tags:[],id:'0'.repeat(64),sig:'0'.repeat(128)}},{k:'t',i}])await S(d);await ES(300);SI('basura no hace nada',!a.M.LL&&!a.M.VJ&&a.M.my.m==='l');
    let c=0;for(let j=0;j<8;j++){await S({k:'q',i:'b'.repeat(11)+j,s:'moto',g:'6ex0bb',h:'6ex0bb',km:3,d:17,hr:HR,tv:TN,n:'<img src=x onerror=alert(1)>',x:'y'.repeat(900)});await ES(60);if(a.M.LL){c++;SI('texto cortado '+j,a.M.LL.x.length<=120&&a.M.LL.n.length<=24);await S({k:'c',i:'b'.repeat(11)+j});await ES(60);}}SI('tope de timbres por persona '+c,c===5);
    const z=await CL(r,'Fede');await HASTA(()=>a.M.LL);a.M.si();await HASTA(()=>z.M.VJ);await K.senal(z.M.me,{k:'c',i:z.M.my.i});await K.senal(z.M.me,{k:'g',i:z.M.my.i,a:1,o:1});await ES(300);SI('un tercero no puede cancelar ni mover el viaje',z.M.VJ?.n==='X1'&&z.M.VJ.a!==1);
  }
};
await Promise.all(Object.entries(E).filter(([k])=>RJ.size?RJ.has(k):!/^(servidores|idafalsa)$/.test(k)).map(([k,f])=>f().catch(e=>SI(k+' '+(e.stack||e).slice(0,300),0))));
console.log((Date.now()-T0)/1e3|0,'s');FIN();
