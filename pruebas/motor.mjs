import{registerHooks}from'node:module';
import{EV,ES,SI,HASTA,FIN}from'../../P2P/pruebas/rele.mjs';
registerHooks({resolve:(s,c,n)=>s==='p2p'?{url:new URL('../../P2P/1/p2p.js'+new URL(c.parentURL).search,import.meta.url).href,shortCircuit:true}:n(s,c)});
Object.defineProperty(globalThis,'localStorage',{value:{getItem(){throw new Error('x');},setItem(){throw new Error('x');},removeItem(){throw new Error('x');}},configurable:true});
let n=0;const LA=-25.3,LO=-57.6,T0=Date.now(),RJ=new Set(process.argv.slice(2));
const PE=async(red,caja,v)=>{const q=v||'?'+ ++n,{MT1}=await import('../Motor.js'+q),K=caja||new Map(),z={q,K,s:[],a:[]};z.M=MT1({red,caja:{get:k=>K.has(k)?JSON.parse(K.get(k)):null,set:(k,v)=>v==null?K.delete(k):K.set(k,JSON.stringify(v))},suena:x=>z.s.push(x),avisa:x=>z.a.push(x)});await z.M.ini();return z;};
const CH=async(r,nom,km,s='moto',o)=>{const z=await PE(r);z.M.gu(LA+km/111,LO,1);await z.M.pone({m:'l',s,x:'',v:'Vehiculo '+nom,c:'ABC'+nom,n:nom,...o});return z;};
const CL=async(r,nom,o)=>{const z=await PE(r);await z.M.pone({m:'b',s:'moto',x:'porton verde',of:'20.000',a:LA,o:LO,ta:LA-.05,to:LO,n:nom,...o});return z;};
const E={
  async viaje(){
    const r='v',a=await CH(r,'A',2),b=await CH(r,'B',4),c=await CH(r,'C',6),d=await CH(r,'D',8),x=await CL(r,'Ana');
    SI('suenan los tres mas cercanos',await HASTA(()=>a.M.LL&&b.M.LL&&c.M.LL));SI('el cuarto todavia no',!d.M.LL);
    const l=a.M.LL;SI('el pedido trae oferta, detalle y distancia del viaje',l.of==='20.000'&&l.x==='porton verde'&&Math.abs(l.km-5.5)<1.2&&l.n==='Ana');
    SI('no trae el punto exacto ni el codigo',l.a!==LA&&!JSON.stringify(l).includes(x.M.my.pin));
    b.M.si();SI('acepta y el cliente lo ve',await HASTA(()=>x.M.VJ?.v==='Vehiculo B'&&x.M.VJ.c==='ABCB'));SI('a los otros les deja de sonar',await HASTA(()=>!a.M.LL&&!c.M.LL&&/ya lo lleva otro/.test(a.M.ms)));
    SI('recien ahi tiene el punto exacto',await HASTA(()=>b.M.VJ?.et===1&&b.M.VJ.a===LA));SI('el chofer sale de la lista',await HASTA(()=>!a.M.AV.size||1)&&EV.some(e=>e.v.kind===30078&&e.v.pubkey===b.M.me&&/"x"/.test(e.v.content)));
    SI('el cliente lo ve venir',await HASTA(()=>x.M.VJ.lt&&Math.abs(x.M.VJ.d-4)<.1));b.M.gu(LA+.001,LO,1);SI('avisa que esta llegando',await HASTA(()=>x.a.some(t=>/esta llegando/.test(t)),9000));
    b.M.llegue();SI('llego',await HASTA(()=>x.M.VJ.et===2&&!b.M.VJ.q));
    b.M.pin('0000');SI('codigo malo no pasa',await HASTA(()=>b.M.ms==='Codigo equivocado')&&x.M.VJ.et===2);b.M.pin(x.M.my.pin);SI('codigo bueno: en viaje con destino exacto',await HASTA(()=>b.M.VJ.et===3&&x.M.VJ.et===3&&b.M.VJ.ta===LA-.05));
    SI('chat sale',await x.M.manda(b.M.me,'hola'));SI('chat llega',await HASTA(()=>b.M.CH.get(x.M.me)?.[0]?.x==='hola'&&b.M.sin(x.M.me)===1));b.M.lee(x.M.me);SI('leido',!b.M.sin(x.M.me));
    await a.M.manda(x.M.me,'spam').catch(()=>{});await ES(300);SI('un desconocido no puede escribir',!x.M.CH.has(a.M.me));
    b.M.termina();SI('terminado en los dos',await HASTA(()=>x.M.VJ?.et===4&&!b.M.VJ&&b.M.my.m==='l'));SI('queda en contactos',x.M.CO[b.M.me].c===1&&x.M.CO[b.M.me].v==='Vehiculo B'&&b.M.CO[x.M.me].r==='b');x.M.termina();SI('el cliente vuelve al inicio',!x.M.my&&!x.M.VJ);
  },
  async siguiente(){
    const r='s',L=[];for(let i=1;i<6;i++)L.push(await CH(r,'S'+i,i));L[0].M.estrella;const x=await CL(r,'Beto');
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
  async favorito(){
    const r='f',a=await CH(r,'F1',1),b=await CH(r,'F2',2),c=await CH(r,'F3',3),d=await CH(r,'F4',9),x=await PE(r);x.M.gu(LA,LO,1);await HASTA(()=>x.M.li().length===4);
    x.M.estrella(d.M.me,'F4','moto');await x.M.pone({m:'b',s:'moto',x:'',a:LA,o:LO,n:'Eva'});SI('la estrella va primero',await HASTA(()=>d.M.LL)&&x.M.BS.size===3&&!c.M.LL);x.M.quita();SI('cancelar apaga todo',await HASTA(()=>!d.M.LL&&!a.M.LL&&!b.M.LL));
    SI('estrella de un solo lado no da ubicacion',!x.M.AV.get(d.M.me).e);d.M.estrella(x.M.me,'Eva','moto');x.M.estrella(d.M.me);x.M.estrella(d.M.me,'F4','moto');SI('estrella de los dos lados: lugar exacto',await HASTA(()=>x.M.AV.get(d.M.me).e&&Math.abs(x.M.AV.get(d.M.me).e.a-(LA+9/111))<1e-4));
    await x.M.pone({m:'b',s:'moto',x:'',a:LA,o:LO,n:'Eva',pr:c.M.me});SI('pedirle a uno: suena solo ese',await HASTA(()=>c.M.LL)&&x.M.BS.size===1);c.M.no();SI('si no quiere, sigue con los demas',await HASTA(()=>x.M.BS.size===3));x.M.quita();
  },
  async malo(){
    const r='x',a=await CH(r,'X1',1),m=await PE(r),{PV1,AM_G,SL_R1}=await import('../../P2P/1/p2p.js'+m.q);AM_G('Malo');const K=await PV1({local:1,P:SL_R1(),senal(){}}),i='a'.repeat(12),S=d=>K.senal(a.M.me,d);
    for(const d of[{},{k:'q'},{k:'q',i:1},{k:'q',i,s:'avion',g:'6ex0aa'},{k:'q',i,s:'moto',g:'zz'},{k:'v',i,a:1,o:1},{k:'y',i},{k:'c',i},{k:'p',i,ok:1,a:1,o:1},{k:'g',i,a:'x',o:null},{k:'__proto__',i},{k:'e',i:'0'.repeat(12)}])await S(d);await ES(300);SI('basura no hace nada',!a.M.LL&&!a.M.VJ&&a.M.my.m==='l');
    let c=0;for(let j=0;j<8;j++){await S({k:'q',i:'b'.repeat(11)+j,s:'moto',g:'6ex0bb',n:'<img src=x onerror=alert(1)>',x:'y'.repeat(900)});await ES(60);if(a.M.LL){c++;SI('texto cortado '+j,a.M.LL.x.length<=120&&a.M.LL.n.length<=24);await S({k:'c',i:'b'.repeat(11)+j});await ES(60);}}SI('tope de timbres por persona',c===5);
    const z=await CL(r,'Fede');await HASTA(()=>a.M.LL);a.M.si();await HASTA(()=>z.M.VJ);await K.senal(z.M.me,{k:'c',i:z.M.my.i});await K.senal(z.M.me,{k:'g',i:z.M.my.i,a:1,o:1});await ES(300);SI('un tercero no puede cancelar ni mover el viaje',z.M.VJ?.n==='X1'&&z.M.VJ.a!==1);
  }
};
await Promise.all(Object.entries(E).filter(([k])=>!RJ.size||RJ.has(k)).map(([k,f])=>f().catch(e=>SI(k+' '+(e.stack||e).slice(0,300),0))));
console.log((Date.now()-T0)/1e3|0,'s');FIN();
