/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{SL_N as N,SL_R1,SL_NW as NW,SL_T0,AM_T,AM_N,AM_G,AM_Y,BL_S,PV1,PU_CADA,PU_FIN}from'p2p';
import{GH,GE1,GD1,ZB1,KT,OC}from'./Geo.js';
import{PX1,VN1,PF1,PG1,NH1,CK1,TB1,TV,TE}from'./Tarifa.js';
import{SE1,SP1,BN2}from'./Sello.js';
import{AJ}from'./Ajustes.js';
export const ET='estoylibre:2',SV={moto:['🏍️','Moto'],coche:['🚗','Coche']};
const TL=600,DM=100,LX=3e3,VT=4,IH=/^[0-9a-f]{64}$/,I0='0'.repeat(12),TG=(v,k)=>v.tags.find(t=>t[0]===k)?.[1];
const AZ=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('');
export const CJ={get(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};

export function MT1(o){
  const C=o.caja||CJ,RD=o.red||ET,M={AV:new Map(),BS:new Map(),CH:new Map(),CO:C.get('el_c')||{},QB:C.get('el_q')||[],my:null,LL:null,VJ:null,gp:null,gx:0,ms:'',me:'',pg:'',lb:[],ns:0,nv:C.get('el_nv')?1:0};
  const NO=new Map(),LQ=new Map(),RJ=new Set(),RC=new Map(),BB=new Map(),TX=new Map(),LE=C.get('el_l')||{};
  let P=null,Y=null,K=null,LR=0,TM=0,TP=0,TS=0,LT=0,LG=0,LP=[0,0],gm=0,ti=0,su='',pk=null,ga=1e4,gt=0,ZE=C.get('el_z');
  const UP=()=>o.on?.(),SU=n=>o.suena?.(n),AV1=(n,t)=>{SU(n);o.avisa?.(t);};
  const GU=()=>{TS=Date.now();C.set('el_s',M.my?{t:TS,e:RD,TM,my:M.my,VJ:M.VJ}:null);},GT=()=>C.set('el_t',{...C.get('el_t'),t:TE()});
  const SE=(p,k,i,d,s,u)=>K?K.senal(p,{k,i,...d},s,u).catch(()=>false):Promise.resolve(false);
  const GS=async(p,k,i,d)=>{for(let n=0;n<12;n++){if(await SE(p,k,i,d||{},21600))return;await new Promise(r=>setTimeout(r,5000));}};

  const QF=(p,c)=>M.QB.find(q=>q.p===p||c&&q.cu===c);
  const PC=p=>M.VJ?.p===p||!QF(p,M.CO[p]?.cu)&&(M.LL?.p===p||Object.hasOwn(M.CO,p)&&NW()-M.CO[p].t<86400);
  const FC=(w,k)=>{
    const c=M.CO[w.p]||{};M.CO[w.p]={n:w.n,s:w.s,r:M.my.m==='l'?'b':'l',t:NW(),c:(c.c||0)+(k?1:0),cu:w.cu||c.cu||'',v:w.v||'',h:w.c||''};
    M.CO=Object.fromEntries(Object.entries(M.CO).sort((a,b)=>b[1].t-a[1].t).slice(0,100));C.set('el_c',M.CO);
  };
  M.puede=PC;M.bloqueado=QF;
  M.bloquea=(p,n,s,cu)=>{if(!QF(p,cu)){M.QB.unshift({p,cu:cu||'',n,s,t:NW()});C.set('el_q',M.QB);}if(M.LL?.p===p)M.no();UP();};
  M.libera=q=>{M.QB=M.QB.filter(x=>x!==q);C.set('el_q',M.QB);UP();};
  const ZS=()=>ZE&&Y&&ZE.p===Y.d&&SE1(ZE.z,Y.d)?ZE.z:null;
  M.sello=()=>Y?ZS()?.c||'':ZE?.z?.x>NW()?ZE.z.c:'';
  M.verifica=async v=>{
    if(!await ID())return{e:0};const r=await SP1(Y,v);
    if(r.z){ZE={p:Y.d,z:r.z};C.set('el_z',ZE);if(M.my?.m==='l'&&!M.VJ)PU();}else if(r.e===410||r.e===403||r.e===404&&!ZS()){if(ZE)o.fuera?.(r.m);OZ();}
    UP();return r;
  };
  const OZ=()=>{ZE=null;C.set('el_z',null);if(M.my&&!M.VJ)M.quita();};
  let VF=0;
  M.revisa=()=>{if(!ZE||!Y||VF||ZS()&&NW()-ZE.z.t<172800)return;VF=1;M.verifica().finally(()=>{VF=0;});};
  M.cierra=async()=>{
    if(M.VJ)return 0;
    if(Y)await SP1(Y,'','salir');
    OZ();M.CO={};for(const k of['el_c','el_l','el_u'])C.set(k,null);UP();return 1;
  };

  const RF=()=>M.my&&M.my.a!=null?[M.my.a,M.my.o]:M.gp;
  const HU=()=>{
    const t=NW()-TL,r=RF();for(const[p,n]of M.AV)if(n.t<t)M.AV.delete(p);if(M.AV.size<LX)return;
    [...M.AV.values()].filter(n=>!n.cu).map(n=>[n,r?KT(...r,n.a,n.o):-n.t]).sort((a,b)=>b[1]-a[1]).slice(0,200).forEach(([n])=>{if(n.cu!==undefined||!(n.cu=SE1(n.q,n.p)))M.AV.delete(n.p);});
  };
  const IV=v=>{
    const t=NW(),q=M.AV.get(v.pubkey);
    if(v.kind!==30078||TG(v,'d')!==RD||!IH.test(v.pubkey)||v.content.length>600||v.created_at<t-TL||v.created_at>t+120||+TG(v,'expiration')<=t||q&&q.t>=v.created_at||!N.verifyEvent(v))return;
    let c;try{c=JSON.parse(v.content);}catch(e){return;}
    const g=v.tags.find(t=>t[0]==='g'&&GH.test(t[1]||''))?.[1];
    if(!c||!/^[lx]$/.test(c.m)||!g||!Object.hasOwn(SV,c.s))return;
    const[a,b]=GD1(g),h=i=>parseInt(v.pubkey.slice(i,i+4),16)/65535-.5;
    if(!q&&M.AV.size>=LX)HU();
    M.AV.set(v.pubkey,{p:v.pubkey,g,t:v.created_at,m:c.m,s:c.s,z:c.z?1:0,q:c.v,a:a+h(0)*.003,o:b+h(4)*.006});
    UP();
  };
  const OB=p=>{let b=BB.get(p);if(b===undefined)BB.set(p,b=BL_S(p));return b;};
  M.li=(s,c)=>{
    const t=NW()-TL,r=c||RF(),f=c||M.my||M.gx,L=[];let k=0;
    for(const n of M.AV.values())if(n.m==='l'&&n.t>=t&&n.p!==M.me&&(!s||n.s===s)&&!BN2(n.p,n.q?.c)&&!OB(n.p)){const d=r?KT(...r,n.a,n.o):null;if(!(f&&d>DM))L.push({n,z:n.z,t:n.t,d});}
    return L.sort((a,b)=>a.z-b.z||(a.d??0)-(b.d??0)||b.t-a.t).map(({n,d})=>{if(n.cu===undefined&&k++<20)n.cu=SE1(n.q,n.p);return{p:n.p,g:n.g,t:n.t,s:n.s,z:n.z,a:n.a,o:n.o,cu:n.cu||'',bl:QF(n.p,n.cu)?1:0,d};});
  };
  const LI=()=>{
    const y=M.my,c=y&&y.m==='b'&&y.a!=null?[y.a,y.o]:pk||M.gx&&M.gp,g=y&&(y.m==='l'||M.VJ)?'':'s'+(c?GE1(...c,4):'');
    if(g===su)return;su=g;
    if(!g){LR=0;return P.x('el');}
    P.s('el',AJ.nostr,()=>{const f={kinds:[30078],'#t':[RD],since:NW()-TL,limit:500},z=g.slice(1);return z?[z.slice(0,3),z].map(z=>({...f,'#g':ZB1(z)})):[f];},IV,(u,x)=>{if(!x&&!LR)LR=Date.now();UP();});
  };
  M.mira=c=>{pk=c;if(P)LI();};
  const PU=m=>{
    const y=M.my;if(!y||y.m!=='l'||y.a==null)return;
    const g=GE1(y.a,y.o,6);TM=Math.max(NW(),TM+1);TP=Date.now();y.g=g;y.z=M.gx?0:1;
    const v=N.finalizeEvent({kind:30078,created_at:TM,tags:[['d',RD],['t',RD],...Array.from(g,(_,i)=>['g',g.slice(0,6-i)]),['expiration',String(TM+TL)]],content:JSON.stringify({m:m||'l',s:y.s,z:y.z,v:ZS()})},Y.s);
    P.p(v,AJ.nostr,m?null:r=>{if(M.my===y){y.r=r;UP();}});GU();
  };
  const LA=b=>{const y=M.my;b.va=Math.min(y.va,VN1(b,y.g));b.pr=PX1(y.g,y.s,y.k,y.h,b.va);b.nc=y.nc;SE(b.p,'q',y.i,{s:y.s,x:y.x,km:y.k,l:y.l,d:b.va,hr:y.h,tv:TV(),g:y.g,h:GE1(y.ta,y.to,6),n:Y.n,v:ZS()});b.u=Date.now();};
  const LV=()=>{const w=M.VJ,y=M.my;if(y.a==null)return;LT=Date.now();LP=[y.a,y.o];const e=LT-LG>AJ.segundos.todos*1e3||!P.o(AJ.vivo);if(e)LG=LT;SE(w.p,'g',w.i,{a:+y.a.toFixed(5),o:+y.o.toFixed(5),z:M.gx?0:1},0,e?AJ.nostr.filter(P.o):[AJ.vivo]);};
  const PD=(k,d,m)=>{M.VJ.q={k,d:d||{},n:0,m,u:0};PR(Date.now());};
  const PR=t=>{
    const w=M.VJ,q=w.q;if(!q||t-q.u<3500)return;
    if(q.n++<q.m){q.u=t;return SE(w.p,q.k,w.i,q.d);}
    w.q=null;
    if(q.k==='y'){M.VJ=null;M.ms=w.n+' no confirmo';PU();}
    else if(q.k==='v'&&!w.lt){GS(w.p,'c',w.i);NO.set(w.p,1/0);M.VJ=null;M.ms=w.n+' dejo de contestar';BR();}
    GU();UP();
  };
  const MA=w=>{GS(w.p,'c',w.i,{d:1});RJ.add(w.i);M.VJ=null;M.ms='⚠️ La distancia que mando '+w.n+' no coincide: cancelado';AV1(1,M.ms);PU();GU();UP();};
  const VE=async w=>{const r=await CK1([w.a,w.o],[w.ta,w.to],w.k,w.l,o.ruta&&[o.ruta]).catch(()=>2);if(M.VJ!==w)return;if(!r)return MA(w);w.ok=r;GU();UP();};
  const LF=(v,g)=>M.gx&&v-VN1({g:GE1(M.my.a,M.my.o,6)},g)>VT,FA=(w,c)=>w.va-(c?VN1({g:GE1(w.a,w.o,6)},M.my.g):3)>VT+(Date.now()-w.t)/3.6e6*150;
  const IF=w=>{GS(w.p,'c',w.i,{d:1});NO.set(w.p,1/0);M.VJ=null;M.ms='⚠️ '+w.n+' no estaba donde dijo, seguimos buscando';AV1(1,M.ms);BR();GU();UP();};
  const BR=()=>{const y=M.my,t=Date.now();y.w=t+6e3;y.f=Math.max(y.f,t+36e5);y.t0=0;M.BS.clear();LI();TI();};
  const OR=n=>n.cu&&!n.bl&&n.d<10?0:1,QB=w=>{for(const p of M.BS.keys())if(p!==w)SE(p,'c',M.my.i,w?{w:1}:{});M.BS.clear();};
  const BU=t=>{
    const y=M.my,H=NW(),F=v=>PX1(y.g,y.s,y.k,H,v),V=n=>VN1(n,y.g);let h=0;if(!F())return;
    if(M.BS.size&&F(y.va)!==y.pr)QB();y.h=H;
    for(const[p,b]of M.BS){
      if(t-b.t<(b.k?35e3:9e3)){if(!b.k&&t-b.u>3e3)LA(b);continue;}
      SE(p,'c',y.i);NO.set(p,t+(b.k?18e4:6e4));M.BS.delete(p);h=1;
    }
    if(!M.BS.size)y.u=t;
    if(t<Math.min(y.w,(LR||1/0)+3e3)){if(h)UP();return;}
    y.t0=y.t0||t;
    const L=M.li(y.s).filter(n=>!(NO.get(n.p)>t)&&!M.BS.has(n.p)),X=L.filter(n=>n.bl?y.bq?.includes(n.p):n.cu||y.sv).sort(OS),Z=X.filter(n=>F(Math.max(3,V(n)-VT))<=y.pm);
    if(!M.BS.size&&Z.length){let v=V(Z[0]);while(F(v)>y.pm)v--;y.va=v;y.pr=F(v);y.nc=NH1(y.g,H);}
    const W=Z.filter(n=>V(n)<=y.va+VT);
    const S=L.filter(n=>!n.cu&&!n.bl),B=L.filter(n=>n.bl),l=t-y.t0>45e3,A=[...M.BS.values(),...W];
    for(const n of W.slice(0,Math.max(0,3+3*Math.min(2,Math.floor((t-y.u)/15e3))-M.BS.size))){const b={...n,t};M.BS.set(n.p,b);LQ.set(n.p,b);LA(b);h=1;}
    const g=y.sv==null&&S.length&&(l||!A.some(n=>!OR(n)))?'s':!y.bq&&B.length&&(y.sv!=null||!S.length)&&(l||!A.length)&&!(X.length&&!A.length)?'b':X.length&&!A.length?'p':'';
    if(g==='b')M.lb=B;if(g==='p'){const n=X.reduce((a,b)=>V(b)<V(a)?b:a),p=F(V(n));if(p!==y.pn){y.pn=p;y.nn=NH1(y.g,H);h=1;}y.pd=n.z?null:n.d;}if(g!==M.pg||M.ns!==S.length){if(g&&g!==M.pg)SU(1);M.pg=g;M.ns=S.length;h=1;}
    if(h)UP();
  };
  M.resp=(k,v)=>{const y=M.my;if(y?.m!=='b')return;if(k==='s')y.sv=v?1:0;else if(k==='b')y.bq=v||[];else y.pm=y.pn;M.pg='';if(!M.VJ)BU(Date.now());GU();UP();};
  M.va=(L,g)=>L.length?VN1(L.sort(OS)[0],g):3;
  M.cambia=s=>{const y=M.my;QB();y.s=s;y.t0=0;y.va=M.va(M.li(s).filter(n=>!n.bl),y.g);y.pr=y.pm=PX1(y.g,s,y.k,NW(),y.va);BU(Date.now());GU();UP();};
  const OS=M.orden=(a,b)=>OR(a)-OR(b)||a.z-b.z||a.d-b.d;
  const TI=()=>{
    const y=M.my,t=Date.now(),w=M.VJ;if(!y)return;
    if(t-TS>15e3)GU();
    if(w){
      PR(t);if(M.VJ!==w)return;
      if(y.m==='l'&&w.et===1&&M.gx&&ga<60&&w.d<.03){M.llegue();AV1(1,'📍 Llegaste, le avisamos a '+w.n);}
      if(y.m==='l'&&w.et&&w.et<4&&t-LT>AJ.segundos[KT(y.a,y.o,...LP)>.01?'marcha':'parado']*1e3)LV();
      if(!(t/1e3%5|0))UP();return;
    }
    if(t>y.f)return M.quita();
    if(y.m==='b')return BU(t);
    if(M.LL){if(t-M.LL.t>38e3){M.ms='No contestaste a '+M.LL.n;M.LL=null;SU(0);}UP();}
    if(t-TP>24e4)PU();
  };

  function SN({p,d}){
    const{k,i}=d,y=M.my,w=M.VJ,l=M.LL,b=M.BS.get(p);
    if(k==='w'){if(w?.p===p||PC(p)&&M.CO[p]?.c)o.llamada?.(p,d);else if(Object.hasOwn(M.CO,p)&&d.t==='o')SE(p,'w',i,{t:'n',i,g:1});return;}
    if(typeof i!=='string'||!/^[0-9a-f]{12}$/.test(i))return;
    if(k==='T'){if(y&&!w&&TB1(d.e)){GT();if(y.m==='b')BU(Date.now());UP();}return;}
    if(!y||y.m==='b'&&i!==y.i){if(k==='y')SE(p,'c',i);return;}
    const v=w&&w.p===p&&w.i===i;
    if(y.m==='l'){
      if(k==='q'){
        if(y.a==null)return;
        if(w)return v?0:SE(p,'o',i);
        const u=Math.round(d.km*10)/10,cu=SE1(d.v,p),va=d.d??3;
        if(l&&(l.p===p||l.cu||!cu))return SE(p,l.p===p&&l.i===i?'k':'o',i);
        if(!cu&&M.nv||!Number.isInteger(va)||va<3||va>DM*1.4||RJ.has(i)||BN2(p,cu)||d.s!==y.s||!GH.test(d.g)||!GH.test(d.h)||!(Math.abs(NW()-d.hr)<900)||!Number.isSafeInteger(d.tv)||!(u>0&&u<2e3)||u<KT(...GD1(d.g),...GD1(d.h))-1.5)return SE(p,'n',i);
        if(VN1(y,d.g)-va>VT+3)return SE(p,'o',i);
        if(LF(va,d.g)){PU();return SE(p,'o',i);}
        const t=Date.now(),r=(RC.get(cu)||[]).filter(x=>t-x<6e5);if(r.length>4)return SE(p,'n',i);
        if(d.tv!==TV()){const x=(TX.get(p)||0)+1;if(x>6)return SE(p,'n',i);if(TX.size>500)TX.clear();TX.set(p,x);return d.tv>TV()?SE(p,'t',i):SE(p,'T',i,{e:TE()});}
        const pr=PX1(d.g,y.s,u,d.hr,va);if(!pr)return SE(p,'n',i);if(l)SE(l.p,'o',l.i);r.push(t);RC.set(cu,r);if(RC.size>500)RC.clear();
        const[a,b]=GD1(d.g),h=GD1(d.h);
        M.LL={p,i,n:AM_T(d.n,24)||'anon',x:AM_T(d.x,120),s:y.s,a,o:b,t,d:KT(y.a,y.o,a,b),ta:h[0],to:h[1],g:d.g,h:d.h,k:u,l:d.l?1:0,va,tf:PG1(d.g),pr,nc:NH1(d.g,d.hr),cu,bl:QF(p,cu)?1:0};
        M.ms='';SE(p,'k',i);AV1(M.LL.bl?0:50,(M.LL.bl?'🚫 ':'🔔 ')+M.LL.n+' pide '+y.s+(M.LL.bl?' (lo bloqueaste)':''));
      }
      else if(k==='c'&&l&&l.p===p&&l.i===i){M.LL=null;SU(0);M.ms=d.w?'A '+l.n+' ya lo lleva otro':l.n+' cancelo';}
      else if(!v)return;
      else if(k==='c'||k==='f'){if(k==='f'&&w.et)FC(w,1);M.VJ=null;M.ms=k==='f'?w.n+' termino el viaje. Cobra '+PF1(w.tf,w.pr):d.w?'A '+w.n+' ya lo lleva otro':d.d?w.n+' calculo otro precio: cancelado':w.n+' cancelo';AV1(1,M.ms);PU();}
      else if(k==='v'&&OC(d)&&OC({a:d.ta,o:d.to})){
        if(w.q?.k==='y')w.q=null;
        if(!w.et){
          if(KT(...GD1(w.g),d.a,d.o)>1.5||KT(...GD1(w.h),d.ta,d.to)>1.5)return MA(w);
          Object.assign(w,{et:1,a:d.a,o:d.o,ta:d.ta,to:d.to});FC(w);PU('x');VE(w);
        }
        w.d=KT(y.a,y.o,w.a,w.o);LV();
      }
      else if(k==='r'){if(w.q?.k==='l')w.q=null;}
      else if(k==='p'&&w.q?.k==='p'){
        w.q=null;if(d.ok){w.et=3;M.ms='';}else M.ms='Codigo equivocado';
      }
      else return;
    }else{
      if(!LQ.has(p)&&!v)return;
      if(k==='t')return SE(p,'T',i,{e:TE()});
      if(k==='y'){
        if(w){if(!v)SE(p,'c',i,{w:1});return;}
        if(NO.get(p)===1/0)return SE(p,'c',i);
        const q=LQ.get(p),n=AM_T(d.n,24)||'anon';if(d.pr!==q.pr){NO.set(p,1/0);M.BS.delete(p);SE(p,'c',i,{d:1});M.ms='⚠️ '+n+' mando otro precio, seguimos buscando';return UP();}
        QB(p);M.pg='';M.VJ={...q,i,et:1,n,v:AM_T(d.v,40),c:AM_T(d.c,16),x:AM_T(d.x,80),t:Date.now(),k:y.k,l:y.l,tf:y.tf};M.ms='';
        PD('v',{a:+y.a.toFixed(5),o:+y.o.toFixed(5),ta:+y.ta.toFixed(5),to:+y.to.toFixed(5)},6);FC(M.VJ);AV1(4,'✅ '+M.VJ.n+' va hacia vos');LI();
      }
      else if(v&&(k==='c'||k==='f')){
        if(k==='f'){FC(w,1);w.et=4;w.q=null;AV1(1,'🏁 Viaje terminado');}
        else if(d.d){M.quita();M.ms='⚠️ '+w.n+' midio otra distancia y cancelo. Volve a pedir';AV1(1,M.ms);return UP();}
        else{NO.set(p,1/0);M.VJ=null;M.ms=w.n+' cancelo';AV1(1,M.ms);BR();}
      }
      else if(v&&k==='g'&&OC(d)&&w.et<4){
        if(w.q?.k==='v')w.q=null;
        Object.assign(w,{a:d.a,o:d.o,z:d.z?1:0,lt:Date.now(),d:KT(y.a,y.o,d.a,d.o)});
        if(w.et===1&&!w.z&&FA(w,1))return IF(w);
        if(w.et===1&&!w.z&&w.d<.2&&!w.ll){w.ll=1;AV1(4,'📍 '+w.n+' esta llegando');}
      }
      else if(v&&k==='l'){SE(p,'r',i);if(w.et!==1)return;if((!w.lt||w.z)&&FA(w,0))return IF(w);w.et=2;AV1(4,'📍 '+w.n+' llego');}
      else if(v&&k==='p'){
        if(d.n===y.pin||w.et===3){if(w.et<3){w.et=3;AV1(1,'▶️ Viaje en curso');}SE(p,'p',i,{ok:1});}
        else{w.px=w.px||[];if(!w.px.includes(d.n))w.px.push(String(d.n).slice(0,8));if(w.px.length>5)return;SE(p,'p',i,{ok:0});}
      }
      else if(!b)return;
      else if(k==='k'){b.k=1;return UP();}
      else if(k==='n'||k==='o'){NO.set(p,k==='n'?1/0:Date.now()+25e3);M.BS.delete(p);BU(Date.now());return UP();}
      else return;
    }
    GU();UP();
  }

  const LM=m=>{
    if(!PC(m.p))return;const l=M.CH.get(m.p)||[];l.push(m);l.sort((a,b)=>a.t-b.t);if(l.length>200)l.shift();M.CH.set(m.p,l);
    if(!m.yo&&m.t>NW()-60&&o.abierto?.()!==m.p){if(!M.LL)SU(1);o.avisa?.('💬 '+m.n+(m.x?': '+m.x.slice(0,80):''));}
    UP();
  };
  M.sin=p=>(M.CH.get(p)||[]).filter(m=>!m.yo&&m.t>(LE[p]||0)).length;
  M.lee=p=>{if(!M.sin(p))return;LE[p]=NW();C.set('el_l',LE);UP();};
  M.manda=async(p,x,f,b)=>{
    const m={id:AZ(8),p,yo:1,n:Y.n,x,t:NW(),e:0,...(f?{f}:{}),...(b?{b}:{})},l=M.CH.get(p)||[];l.push(m);M.CH.set(p,l);UP();
    m.e=await K.manda(p,x,f).catch(()=>false)?1:2;UP();return m.e===1;
  };
  M.reintenta=(p,m)=>{const l=M.CH.get(p);l.splice(l.indexOf(m),1);return M.manda(p,m.x,m.f,m.b);};
  M.senal=(p,d)=>SE(p,'w',d.i,d);

  const ID=async n=>{
    n=AM_T(n,24);if(n&&n!==AM_N())AM_G(n);
    const y=await AM_Y();if(!y)return false;
    if(!K||Y.n!==y.n){Y=y;M.me=y.d;K?.fin();K=await PV1({local:1,P,u:AJ.chat,us:AJ.nostr,desde:259200,tope:300,archivos:1,llega:LM,senal:SN});}
    return true;
  };
  const AR=()=>{PU_FIN(ti);ti=PU_CADA(TI,1000);LI();GU();PU();TI();UP();};
  M.pone=async y=>{
    if(!await ID(y.n))return false;
    const t=Date.now(),l=y.m==='l';delete y.n;
    if(!l){y.g=GE1(y.a,y.o,6);y.h=NW();y.va=3;y.pm=y.pr||1e12;y.pr=y.pr||PX1(y.g,y.s,y.k,y.h);if(!y.pr)return false;y.tf=PG1(y.g);y.nc=NH1(y.g,y.h);}
    M.my={...y,...(l&&M.gp?{a:M.gp[0],o:M.gp[1]}:{}),i:AZ(6),w:t+6e3,f:t+(l?432e5:36e5),...(l?{}:{pin:String(crypto.getRandomValues(new Uint32Array(1))[0]%9000+1000)})};
    NO.clear();LQ.clear();M.BS.clear();M.ms='';AR();return true;
  };
  M.quita=()=>{
    const y=M.my;if(!y)return;
    if(M.LL)SE(M.LL.p,'n',M.LL.i);QB();
    if(!M.VJ)PU('x');PU_FIN(ti);SU(0);M.my=M.LL=M.VJ=null;M.pg=M.ms='';GU();LI();UP();
  };
  M.si=()=>{const l=M.LL,y=M.my;if(!l)return;if(LF(l.va,l.g)){M.no(1);PU();M.ms='Te moviste desde que te pidieron. Si sigue buscando te vuelve a sonar con el precio corregido';return UP();}M.VJ={...l,et:0};M.LL=null;M.ms='';SU(0);PD('y',{n:Y.n,v:y.v,c:y.c,x:y.x,pr:l.pr},5);GU();UP();};
  M.no=o=>{const l=M.LL;if(!l)return;if(o!==1)RJ.add(l.i);SE(l.p,o===1?'o':'n',l.i);M.LL=null;SU(0);UP();};
  M.cerca=()=>!M.gx||ga>200||Date.now()-gt>6e4||M.VJ.d<.3;
  M.recibe=v=>{M.nv=v?0:1;C.set('el_nv',M.nv||null);if(!v&&M.LL&&!M.LL.cu)M.no();UP();};
  M.llegue=()=>{const w=M.VJ;if(w?.et!==1)return;w.et=2;LV();PD('l',0,20);GU();UP();};
  M.pin=n=>{if(M.VJ?.et===1||M.VJ?.et===2){M.ms='';PD('p',{n:String(n).slice(0,8)},8);UP();}};
  M.cancela=()=>{const w=M.VJ;if(!w)return;GS(w.p,'c',w.i);M.VJ=null;M.ms='';if(M.my.m==='b')return M.quita();PU();GU();UP();};
  M.termina=()=>{const w=M.VJ;if(!w)return;if(w.et<4){FC(w,1);GS(w.p,'f',w.i);}if(M.my.m==='b'){if(w.et===4)return M.quita();w.et=4;}else{M.VJ=null;M.ms=w.et>2?'Cobrale '+PF1(w.tf,w.pr)+' a '+w.n:'';PU();}GU();UP();};
  M.gu=(a,b,x,f,c=1e4)=>{
    const y=M.my,w=M.VJ;M.gp=[a,b];M.gx=x;ga=c;gt=Date.now();if(P)LI();
    if(y&&y.m==='l'){y.a=a;y.o=b;if(w)w.d=KT(a,b,w.a,w.o);else if(y.z!==(x?0:1)||GE1(a,b,6)!==y.g&&(f||Date.now()-TP>3e4))PU();}
    UP();
  };
  M.ps=c=>{const x=c.accuracy<2000?1:0;if(gm&&c.accuracy>200||!x&&M.gx&&KT(...M.gp,c.latitude,c.longitude)<100)return;M.gu(c.latitude,c.longitude,x,0,c.accuracy);};
  M.toca=(a,b)=>{gm=1;M.gu(a,b,1,1);};
  M.vuelve=()=>{if(!P)return;P.v();if(M.my?.m==='l'&&!M.VJ&&Date.now()-TP>2e5)PU();if(M.my)TI();};
  M.sale=()=>{const y=M.my;if(!y)return;if(M.LL)SE(M.LL.p,'o',M.LL.i);for(const p of M.BS.keys())SE(p,'c',y.i);if(!M.VJ)PU('x');GU();};
  M.red=()=>!!P&&AJ.nostr.some(P.o);
  M.listo=()=>LR>0;
  M.oc=BL_S;
  M.nombre=AM_N;M.nombra=ID;
  M.ini=async()=>{
    await SL_T0;P=SL_R1({op:UP,cl:UP});LI();
    const s=C.get('el_s'),e=s?Date.now()-s.t:0;
    if(await ID())if(s?.my&&s.e===RD&&e<(s.VJ?216e5:s.my.m==='b'?18e4:6e5)){
      M.my=s.my;M.VJ=s.VJ||null;TM=s.TM||0;M.my.w=Date.now()+6e3;if(M.VJ?.q)M.VJ.q.u=0;
      if(M.my.m==='l'&&M.my.a!=null&&!M.gp){M.gp=[M.my.a,M.my.o];M.gx=M.my.z?0:1;}
      if(M.VJ)LQ.set(M.VJ.p,M.VJ);if(M.my.m==='l'&&M.VJ?.et&&!M.VJ.ok)VE(M.VJ);AR();
    }else C.set('el_s',null);
    M.revisa();UP();
  };
  M.fin=()=>{M.my=M.LL=M.VJ=null;PU_FIN(ti);K?.fin();P?.fin();};
  return M;
}
