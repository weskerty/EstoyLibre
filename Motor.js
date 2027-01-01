/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{SL_N as N,SL_R1,SL_PV,SL_NW as NW,SL_T0,AM_T,AM_N,AM_G,AM_Y,BL_S,BL_C,PV1,PU_CADA,PU_FIN}from'p2p';
import{GH,GE1,GD1,ZB1,KT,OC}from'./Geo.js';
import{TF,PX1,PF1,CK1}from'./Tarifa.js';
export const ET='estoylibre:1',SV={moto:['🏍️','Moto'],coche:['🚗','Coche']};
const TL=600,IH=/^[0-9a-f]{64}$/,I0='0'.repeat(12),TG=(v,k)=>v.tags.find(t=>t[0]===k)?.[1];
const AZ=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('');
export const CJ={get(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};

export function MT1(o){
  const C=o.caja||CJ,RD=o.red||ET,M={AV:new Map(),BS:new Map(),CH:new Map(),CO:C.get('el_c')||{},my:null,LL:null,VJ:null,gp:null,gx:0,ms:'',me:''};
  const NO=new Map(),LQ=new Map(),RJ=new Set(),RC=new Map(),BB=new Map(),LE=C.get('el_l')||{};
  let P=null,Y=null,K=null,LR=0,TM=0,TP=0,TS=0,LT=0,LP=[0,0],gm=0,ti=0,tg=0,su='';
  const UP=()=>o.on?.(),SU=n=>o.suena?.(n),AV1=(n,t)=>{SU(n);o.avisa?.(t);};
  const GU=()=>{TS=Date.now();C.set('el_s',M.my?{t:TS,TM,my:M.my,VJ:M.VJ}:null);};
  const SE=(p,k,i,d,s)=>K?K.senal(p,{k,i,...d},s).catch(()=>false):Promise.resolve(false);
  const GS=async(p,k,i,d)=>{for(let n=0;n<12;n++){if(await SE(p,k,i,d||{},21600))return;await new Promise(r=>setTimeout(r,5000));}};

  const GC=()=>{
    const l=Object.entries(M.CO).sort((a,b)=>(b[1].f||0)-(a[1].f||0)||(b[1].t||0)-(a[1].t||0)).slice(0,200);M.CO=Object.fromEntries(l);C.set('el_c',M.CO);
  };
  const FC=(w,k)=>{const c=M.CO[w.p]||{};M.CO[w.p]={...c,n:w.n,s:w.s,r:M.my.m==='l'?'b':'l',t:NW(),c:(c.c||0)+(k?1:0),...(w.v?{v:w.v}:{})};GC();};
  M.estrella=(p,n,s)=>{const c=M.CO[p]||{n,s,t:NW()};if(c.f)delete c.f;else c.f=1;M.CO[p]=c;if(!c.f&&!c.c)delete M.CO[p];GC();EX();UP();};
  M.oculta=(p,n,q)=>{BL_C(p,n,q);BB.clear();if(!q){delete M.CO[p];GC();if(M.LL?.p===p)M.no();}UP();};

  const IV=v=>{
    const t=NW(),q=M.AV.get(v.pubkey);
    if(v.kind!==30078||TG(v,'d')!==RD||!IH.test(v.pubkey)||v.content.length>600||v.created_at<t-TL||v.created_at>t+120||+TG(v,'expiration')<=t||q&&q.t>=v.created_at||M.AV.size>3000&&!q||!N.verifyEvent(v))return;
    let c;try{c=JSON.parse(v.content);}catch(e){return;}
    const g=v.tags.find(t=>t[0]==='g'&&GH.test(t[1]||''))?.[1];
    if(!c||!/^[lx]$/.test(c.m)||!g||!Object.hasOwn(SV,c.s))return;
    const[a,b]=GD1(g),h=i=>parseInt(v.pubkey.slice(i,i+4),16)/65535-.5;
    M.AV.set(v.pubkey,{p:v.pubkey,t:v.created_at,m:c.m,s:c.s,x:AM_T(c.x,80),z:c.z?1:0,n:AM_T(TG(v,'n'),24)||'anon',a:a+h(0)*.003,o:b+h(4)*.006,e:q?.e});
    UP();
  };
  const OB=p=>{let b=BB.get(p);if(b===undefined)BB.set(p,b=BL_S(p));return b;};
  M.li=s=>{
    const t=NW()-TL,y=M.my,r=y&&y.a!=null?[y.a,y.o]:M.gp,L=[];
    for(const n of M.AV.values()){
      if(n.m!=='l'||n.t<t||n.p===M.me||s&&n.s!==s||OB(n.p))continue;
      const e=n.e&&Date.now()-n.e.t<18e4?n.e:null,a=e?e.a:n.a,b=e?e.o:n.o;
      L.push({...n,a,o:b,e:!!e,z:e?0:n.z,f:M.CO[n.p]?.f?1:0,d:r?KT(...r,a,b):null});
    }
    return L.sort((a,b)=>a.z-b.z||(a.d??0)-(b.d??0)||b.t-a.t);
  };
  const LI=()=>{
    const y=M.my,c=y&&y.m==='b'&&y.a!=null?[y.a,y.o]:M.gp,g=y&&(y.m==='l'||M.VJ)?'':'s'+(c?GE1(...c,4):'');
    if(g===su)return;su=g;
    if(!g){LR=0;return P.x('el');}
    P.s('el',SL_PV,()=>{const f={kinds:[30078],'#t':[RD],since:NW()-TL,limit:500};return[f,...g.length>1?[{...f,'#g':ZB1(g.slice(1))}]:[]];},IV,(u,x)=>{if(!x&&!LR){LR=Date.now();EX();}UP();});
  };
  const PU=m=>{
    const y=M.my;if(!y||y.m!=='l'||y.a==null)return;
    const g=GE1(y.a,y.o,6);TM=Math.max(NW(),TM+1);TP=Date.now();y.g=g;y.z=M.gx?0:1;
    const v=N.finalizeEvent({kind:30078,created_at:TM,tags:[['d',RD],['t',RD],...Array.from(g,(_,i)=>['g',g.slice(0,6-i)]),['n',Y.n],['expiration',String(TM+TL)]],content:JSON.stringify({m:m||'l',s:y.s,x:y.x,z:y.z})},Y.s);
    P.p(v,SL_PV,m?null:r=>{if(M.my===y){y.r=r;UP();}});GU();
  };
  const EX=()=>{if(K&&!(M.my&&(M.my.m==='l'||M.VJ))&&!o.oculto?.())for(const n of M.li().filter(n=>n.f).slice(0,8))SE(n.p,'e',I0);};

  const LA=b=>{const y=M.my;SE(b.p,'q',y.i,{s:y.s,x:y.x,km:y.k,l:y.l,tf:y.tf,g:GE1(y.a,y.o,6),h:GE1(y.ta,y.to,6),n:Y.n});b.u=Date.now();};
  const LV=()=>{const w=M.VJ,y=M.my;if(y.a==null)return;LT=Date.now();LP=[y.a,y.o];SE(w.p,'g',w.i,{a:+y.a.toFixed(5),o:+y.o.toFixed(5),z:M.gx?0:1});};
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
  const VE=async w=>{const r=await CK1([w.a,w.o],[w.ta,w.to],w.k,w.l,o.ruta).catch(()=>2);if(M.VJ!==w)return;if(!r)return MA(w);w.ok=r;GU();UP();};
  const BR=()=>{const y=M.my,t=Date.now();y.w=t+6e3;y.f=Math.max(y.f,t+36e5);M.BS.clear();LI();TI();};
  const OR=(y,n)=>n.p===y.pr?0:n.f&&n.d<15?1:2;
  const BU=t=>{
    const y=M.my;let h=0;
    for(const[p,b]of M.BS){
      if(t-b.t<(b.k?35e3:9e3)){if(!b.k&&t-b.u>3e3)LA(b);continue;}
      SE(p,'c',y.i);NO.set(p,t+(b.k?18e4:6e4));M.BS.delete(p);h=1;
    }
    if(!M.BS.size)y.u=t;
    if(t>=Math.min(y.w,(LR||1/0)+3e3)){
      const k=(M.BS.has(y.pr)?1:3+3*Math.min(2,Math.floor((t-y.u)/15e3)))-M.BS.size;
      if(k>0){
        const L=M.li(y.s).filter(n=>!(NO.get(n.p)>t)&&!M.BS.has(n.p)).sort((a,b)=>OR(y,a)-OR(y,b));
        for(const n of L.slice(0,L[0]?.p===y.pr?1:k)){const b={...n,t};M.BS.set(n.p,b);LQ.set(n.p,n);LA(b);h=1;}
      }
    }
    if(h)UP();
  };
  const TI=()=>{
    const y=M.my,t=Date.now(),w=M.VJ;if(!y)return;
    if(t-TS>15e3)GU();
    if(w){
      PR(t);if(M.VJ!==w)return;
      if(y.m==='l'&&w.et&&w.et<4&&t-LT>(KT(y.a,y.o,...LP)>.01?4e3:12e3))LV();
      if(!(t/1e3%5|0))UP();return;
    }
    if(t>y.f)return M.quita();
    if(y.m==='b')return BU(t);
    if(M.LL){if(t-M.LL.t>38e3){M.ms='No contestaste a '+M.LL.n;M.LL=null;SU(0);}UP();}
    if(t-TP>24e4)PU();
  };

  function SN({p,d}){
    const{k,i}=d,y=M.my,w=M.VJ,l=M.LL,b=M.BS.get(p);
    if(k==='w'){const c=Object.hasOwn(M.CO,p)&&M.CO[p];if(w?.p===p||c&&(c.f||c.c&&NW()-c.t<86400))o.llamada?.(p,d);else if(c&&d.t==='o')SE(p,'w',i,{t:'n',i,g:1});return;}
    if(typeof i!=='string'||!/^[0-9a-f]{12}$/.test(i))return;
    if(k==='e'){
      const n=M.AV.get(p);
      if(!M.CO[p]?.f)return;
      if(OC(d)&&n){n.e={a:d.a,o:d.o,t:Date.now()};UP();}
      else if(d.a==null&&y?.m==='l'&&y.a!=null&&!w)SE(p,'e',i,{a:+y.a.toFixed(5),o:+y.o.toFixed(5)});
      return;
    }
    if(!y||y.m==='b'&&i!==y.i){if(k==='y')SE(p,'c',i);return;}
    const v=w&&w.p===p&&w.i===i;
    if(y.m==='l'){
      if(k==='q'){
        if(y.a==null)return;
        if(w)return v?0:SE(p,'o',i);
        if(l)return SE(p,l.p===p&&l.i===i?'k':'o',i);
        const u=Math.round(d.km*10)/10;if(RJ.has(i)||d.s!==y.s||!GH.test(d.g)||!GH.test(d.h)||typeof d.tf!=='string'||!Object.hasOwn(TF,d.tf)||!(u>0&&u<2e3)||u<KT(...GD1(d.g),...GD1(d.h))-1.5)return SE(p,'n',i);
        const t=Date.now(),r=(RC.get(p)||[]).filter(x=>t-x<6e5);if(r.length>4)return SE(p,'n',i);r.push(t);RC.set(p,r);if(RC.size>500)RC.clear();
        const[a,b]=GD1(d.g),h=GD1(d.h);
        M.LL={p,i,n:AM_T(d.n,24)||'anon',x:AM_T(d.x,120),s:y.s,a,o:b,t,d:KT(y.a,y.o,a,b),ta:h[0],to:h[1],g:d.g,h:d.h,k:u,l:d.l?1:0,tf:d.tf,pr:PX1(d.tf,y.s,u)};
        M.ms='';SE(p,'k',i);AV1(50,'🔔 '+M.LL.n+' pide '+y.s);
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
      if(k==='y'){
        if(w){if(!v)SE(p,'c',i,{w:1});return;}
        if(NO.get(p)===1/0)return SE(p,'c',i);
        const pr=PX1(y.tf,y.s,y.k);if(d.pr!==pr){NO.set(p,1/0);M.BS.delete(p);SE(p,'c',i,{d:1});M.ms='⚠️ '+LQ.get(p).n+' mando otro precio, seguimos buscando';return UP();}
        for(const q of M.BS.keys())if(q!==p)SE(q,'c',i,{w:1});
        M.BS.clear();M.VJ={...LQ.get(p),i,et:1,n:AM_T(d.n,24)||LQ.get(p).n,v:AM_T(d.v,40),c:AM_T(d.c,16),t:Date.now(),pr,k:y.k,l:y.l,tf:y.tf};M.ms='';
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
        if(w.et===1&&!w.z&&w.d<.2&&!w.ll){w.ll=1;AV1(4,'📍 '+w.n+' esta llegando');}
      }
      else if(v&&k==='l'){SE(p,'r',i);if(w.et!==1)return;w.et=2;AV1(4,'📍 '+w.n+' llego');}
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

  const CN=p=>M.VJ?.p===p||M.LL?.p===p||Object.hasOwn(M.CO,p);
  const LM=m=>{
    if(!CN(m.p))return;const l=M.CH.get(m.p)||[];l.push(m);l.sort((a,b)=>a.t-b.t);if(l.length>200)l.shift();M.CH.set(m.p,l);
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
    if(!K||Y.n!==y.n){Y=y;M.me=y.d;K?.fin();K=await PV1({local:1,P,desde:259200,tope:300,archivos:1,llega:LM,senal:SN});}
    return true;
  };
  const AR=()=>{PU_FIN(ti);ti=PU_CADA(TI,1000);LI();GU();PU();TI();UP();};
  M.pone=async y=>{
    if(!await ID(y.n))return false;
    const t=Date.now(),l=y.m==='l';delete y.n;
    M.my={...y,...(l&&M.gp?{a:M.gp[0],o:M.gp[1]}:{}),i:AZ(6),w:t+6e3,f:t+(l?432e5:36e5),...(l?{}:{pin:String(crypto.getRandomValues(new Uint32Array(1))[0]%9000+1000)})};
    NO.clear();LQ.clear();M.BS.clear();M.ms='';AR();return true;
  };
  M.quita=()=>{
    const y=M.my;if(!y)return;
    if(M.LL)SE(M.LL.p,'n',M.LL.i);for(const p of M.BS.keys())SE(p,'c',y.i);
    if(!M.VJ)PU('x');PU_FIN(ti);SU(0);M.my=M.LL=M.VJ=null;M.BS.clear();M.ms='';GU();LI();UP();
  };
  M.si=()=>{const l=M.LL,y=M.my;if(!l)return;M.VJ={...l,et:0};M.LL=null;M.ms='';SU(0);PD('y',{n:Y.n,v:y.v,c:y.c,pr:l.pr},5);GU();UP();};
  M.no=()=>{const l=M.LL;if(!l)return;RJ.add(l.i);SE(l.p,'n',l.i);M.LL=null;SU(0);UP();};
  M.llegue=()=>{const w=M.VJ;if(w?.et!==1)return;w.et=2;PD('l',0,20);GU();UP();};
  M.pin=n=>{if(M.VJ?.et===1||M.VJ?.et===2){M.ms='';PD('p',{n:String(n).slice(0,8)},8);UP();}};
  M.cancela=()=>{const w=M.VJ;if(!w)return;GS(w.p,'c',w.i);M.VJ=null;M.ms='';if(M.my.m==='b')return M.quita();PU();GU();UP();};
  M.termina=()=>{const w=M.VJ;if(!w)return;if(w.et<4){FC(w,1);GS(w.p,'f',w.i);}if(M.my.m==='b'){if(w.et===4)return M.quita();w.et=4;}else{M.VJ=null;M.ms=w.et>2?'Cobrale '+PF1(w.tf,w.pr)+' a '+w.n:'';PU();}GU();UP();};
  M.gu=(a,b,x,f)=>{
    const y=M.my,w=M.VJ;M.gp=[a,b];M.gx=x;if(P)LI();
    if(y&&y.m==='l'){y.a=a;y.o=b;if(w)w.d=KT(a,b,w.a,w.o);else if(y.z!==(x?0:1)||GE1(a,b,6)!==y.g&&(f||Date.now()-TP>3e4))PU();}
    UP();
  };
  M.ps=c=>{const x=c.accuracy<2000?1:0;if(gm&&c.accuracy>200||!x&&M.gx&&KT(...M.gp,c.latitude,c.longitude)<100)return;M.gu(c.latitude,c.longitude,x);};
  M.toca=(a,b)=>{gm=1;M.gu(a,b,1,1);};
  M.vuelve=()=>{if(!P)return;P.v();if(M.my?.m==='l'&&!M.VJ&&Date.now()-TP>2e5)PU();if(M.my)TI();};
  M.sale=()=>{const y=M.my;if(!y)return;if(M.LL)SE(M.LL.p,'o',M.LL.i);for(const p of M.BS.keys())SE(p,'c',y.i);if(!M.VJ)PU('x');GU();};
  M.red=()=>!!P&&SL_PV.some(P.o);
  M.listo=()=>LR>0;
  M.oc=BL_S;
  M.nombre=AM_N;
  M.ini=async()=>{
    await SL_T0;P=SL_R1({op:UP,cl:UP});LI();
    const s=C.get('el_s'),e=s?Date.now()-s.t:0;
    if(await ID())if(s?.my&&[s.VJ,s.my.m==='b'&&s.my].every(v=>!v||TF[v.tf])&&e<(s.VJ?216e5:s.my.m==='b'?18e4:6e5)){
      M.my=s.my;M.VJ=s.VJ||null;TM=s.TM||0;M.my.w=Date.now()+6e3;if(M.VJ?.q)M.VJ.q.u=0;
      if(M.my.m==='l'&&M.my.a!=null&&!M.gp){M.gp=[M.my.a,M.my.o];M.gx=M.my.z?0:1;}
      if(M.VJ)LQ.set(M.VJ.p,M.VJ);if(M.my.m==='l'&&M.VJ?.et&&!M.VJ.ok)VE(M.VJ);AR();
    }else C.set('el_s',null);
    tg=setInterval(EX,60e3);UP();
  };
  M.fin=()=>{M.my=M.LL=M.VJ=null;PU_FIN(ti);clearInterval(tg);K?.fin();P?.fin();};
  return M;
}
