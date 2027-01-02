/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{CU1,IN1,GR1,RT1}from'./Calles.js';
import{KT}from'./Geo.js';
import{IX1,CI1,BU2,RV2}from'./Buscar.js';
let D=null,U=[],Z=null,L=null,AN=0,poco=0,tr=0,G={k:''},B={k:''},CI=null;
const FI=new Map(),BJ=new Map(),PQ=([i,j])=>Math.floor(i/5)+'_'+Math.floor(j/5),RX=/^(-?\d+_-?\d+n?|cn)\.([0-9a-f]{32})$/;
const TI=k=>FI.get(k)===L.p[k][1];
const LJ=(k,z=Z)=>{if(k==='cn')return 0;const[i,j]=k.split('_').map(x=>parseInt(x)*2.5);return z?KT(...z,Math.min(Math.max(z[0],i),i+2.5),Math.min(Math.max(z[1],j),j+2.5)):1e9;},ZN=k=>LJ(k)<(poco?50:200);
const AV=e=>{const K=L?Object.keys(L.p).filter(k=>TI(k)||BJ.has(k)||ZN(k)):[],S=l=>l.reduce((s,k)=>s+L.p[k][0],0);postMessage({b:S(K.filter(TI)),t:S(K),f:L?.f||'',e:e||''});};
const PO=async(k,b)=>{
  const h=await(await D.getFileHandle(k,{create:true})).createSyncAccessHandle();
  try{h.truncate(0);if(h.write(b,{at:0})!==b.length)throw Error('lleno');h.flush();}finally{h.close();}
};
const VE=o=>Object.entries(o).every(([k,x])=>/^-?\d+_-?\d+$/.test(k)&&x[0]>0&&x[0]<1e8&&/^[0-9a-f]{32}$/.test(x[1])),VL=l=>l&&typeof l.f==='string'&&l.p&&VE(l.p)&&VE(l.n||{})&&VE(l.c?{'0_0':l.c}:{})?l:null;
async function LT(){
  for(const u of U)try{const r=await fetch(u+'lista.json',{cache:'no-cache',signal:AbortSignal.timeout(10000)}),l=r.ok&&VL(await r.json());if(l){await PO('lista.json',new TextEncoder().encode(JSON.stringify(l))).catch(()=>{});return l;}}catch(e){}
  try{return VL(JSON.parse(await(await(await D.getFileHandle('lista.json')).getFile()).text()));}catch(e){return null;}
}
const BX=k=>{
  if(BJ.has(k))return BJ.get(k);
  const p=(async()=>{
    const[n,h]=L.p[k];
    for(const u of U)try{
      const r=await fetch(u+(k==='cn'?'ciudades.nom':k.endsWith('n')?k.slice(0,-1)+'.nom':k+'.bin')+'?'+h,{signal:AbortSignal.timeout(240000)});if(!r.ok)continue;
      const b=new Uint8Array(await r.arrayBuffer());if(b.length!==n||Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('').slice(0,32)!==h)continue;
      await PO(k+'.'+h,b);const v=FI.get(k);FI.set(k,h);if(v&&v!==h)await D.removeEntry(k+'.'+v).catch(()=>{});AV();return 1;
    }catch(e){if(/lleno|Quota/.test(e.name+e.message)){await D.removeEntry(k+'.'+h).catch(()=>{});AN=1;AV('lleno');return 0;}}
    return 0;
  })().finally(()=>BJ.delete(k));
  BJ.set(k,p);return p;
};
async function TO(){
  if(tr||!L)return;tr=1;let m=0;
  const f=async()=>{
    while(!AN&&m<6){
      const k=Object.keys(L.p).filter(k=>!TI(k)&&!BJ.has(k)&&ZN(k)).sort((a,b)=>LJ(a)-LJ(b))[0];if(!k)return;
      if(await BX(k))m=0;else{m++;await new Promise(r=>setTimeout(r,3000*m));}
    }
  };
  await Promise.all([f(),f(),f(),f()]);tr=0;AV(AN?'lleno':'');if(m)setTimeout(TO,60000);
}
const CD=async(f,o,n)=>new Response(f.slice(o,o+n).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
async function AB(a,b,m){
  const C=CU1(a,b,m).filter(c=>L.p[PQ(c)]),K=[...new Set(C.map(PQ))],q=C.join(';');if(!C.length)return null;if(G.k===q)return G.g;
  const H=(await Promise.all(K.map(async k=>{
    if(!FI.has(k)&&!await BX(k))throw Error('falta');
    const f=await(await D.getFileHandle(k+'.'+FI.get(k))).getFile(),h=IN1(await f.slice(0,404).arrayBuffer());
    return Promise.all(h.filter(([i,j])=>C.some(c=>c[0]===i&&c[1]===j)).map(async([i,j,o,n])=>[i,j,await CD(f,o,n)]));
  }))).flat();
  G={k:q,g:GR1(H)};return G.g;
}
const LN=async k=>{if(!FI.has(k)&&!await BX(k))throw Error('falta');const f=await(await D.getFileHandle(k+'.'+FI.get(k))).getFile();return JSON.parse(new TextDecoder().decode(await CD(f,0,f.size)));};
const IB=c=>{
  const K=Object.keys(L.p).filter(k=>/\dn$/.test(k)&&LJ(k,c)<30).sort(),q=K.join();if(!q)return null;
  if(B.k!==q)B={k:q,x:Promise.all(K.map(async k=>[...k.split('_').map(x=>parseInt(x)),await LN(k)])).then(IX1).catch(()=>{B={k:''};return null;})};
  return B.x;
};
const BQ=async(q,c)=>{CI=CI||L.p.cn&&await LN('cn').then(CI1).catch(()=>null);const b=await IB(c);return b||CI?BU2(b||{S:[],P:[],R:new Map()},CI||[],q,c):null;};
async function RU(a,b){
  const l=KT(...a,...b);if(!L||l>400)return null;let r=null;
  for(const m of[Math.max(8,l*.3),Math.min(150,Math.max(30,l*.8))]){
    const g=await AB(a,b,m).catch(()=>null);if(!g)break;const x=RT1(g,a,b);if(x&&(!r||x.t<r.t))r=x;
    if(r&&r.m/1e3<l*2.5+5)break;
  }
  return r;
}
const IN=(async()=>{
  const d=await new Promise(r=>{addEventListener('message',function f({data}){if(data.u){removeEventListener('message',f);r(data);}});});
  U=d.u;Z=d.z;poco=d.poco;
  D=await(await navigator.storage.getDirectory()).getDirectoryHandle('mapas',{create:true});
  L=await LT();if(!L)return AV('sin mapas');
  for(const k in L.n)L.p[k+'n']=L.n[k];if(L.c)L.p.cn=L.c;
  const V=[];for await(const[k,h]of D.entries()){const x=RX.exec(k);if(x)V.push([x[1],x[2],(await h.getFile()).size]);}
  for(const[k,h,n]of V){const x=L.p[k];if(x&&x[1]===h&&x[0]===n){const v=FI.get(k);if(v)await D.removeEntry(k+'.'+v).catch(()=>{});FI.set(k,h);}else if(x&&x[1]!==h&&!FI.has(k)&&(!Z||ZN(k)))FI.set(k,h);else await D.removeEntry(k+'.'+h).catch(()=>{});}
  AV();
})().catch(()=>AV('sin mapas'));
addEventListener('message',async({data:d})=>{
  if(d.z){Z=d.z;if(!d.u)IN.then(TO);}
  if(d.i){let r=null;try{await IN;r=await(d.q?BQ(d.q,d.c):d.r?IB(d.r)?.then(b=>b&&RV2(b,...d.r)):RU(d.a,d.b));}catch(e){}postMessage({i:d.i,r});}
});
addEventListener('online',()=>TO());
IN.then(TO);
