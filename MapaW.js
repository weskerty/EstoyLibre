/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{CU1,IN1,GR1,RT1}from'./Calles.js';
import{KT}from'./Geo.js';
let D=null,U=[],Z=null,L=null,AN=0,poco=0,tr=0,G={k:''};
const FI=new Map(),BJ=new Map(),PQ=([i,j])=>Math.floor(i/5)+'_'+Math.floor(j/5),RX=/^(-?\d+_-?\d+)\.([0-9a-f]{32})$/;
const TI=k=>FI.get(k)===L.p[k][1];
const LJ=k=>{const[i,j]=k.split('_').map(x=>x*2.5);return Z?KT(...Z,Math.min(Math.max(Z[0],i),i+2.5),Math.min(Math.max(Z[1],j),j+2.5)):1e9;},ZN=k=>LJ(k)<(poco?50:200);
const AV=e=>{const K=L?Object.keys(L.p).filter(k=>TI(k)||BJ.has(k)||ZN(k)):[],S=l=>l.reduce((s,k)=>s+L.p[k][0],0);postMessage({b:S(K.filter(TI)),t:S(K),f:L?.f||'',e:e||''});};
const PO=async(k,b)=>{
  const h=await(await D.getFileHandle(k,{create:true})).createSyncAccessHandle();
  try{h.truncate(0);if(h.write(b,{at:0})!==b.length)throw Error('lleno');h.flush();}finally{h.close();}
};
const VL=l=>l&&typeof l.f==='string'&&l.p&&Object.entries(l.p).every(([k,x])=>/^-?\d+_-?\d+$/.test(k)&&x[0]>0&&x[0]<1e8&&/^[0-9a-f]{32}$/.test(x[1]))?l:null;
async function LT(){
  for(const u of U)try{const r=await fetch(u+'lista.json',{cache:'no-cache',signal:AbortSignal.timeout(10000)}),l=r.ok&&VL(await r.json());if(l){await PO('lista.json',new TextEncoder().encode(JSON.stringify(l))).catch(()=>{});return l;}}catch(e){}
  try{return VL(JSON.parse(await(await(await D.getFileHandle('lista.json')).getFile()).text()));}catch(e){return null;}
}
const BX=k=>{
  if(BJ.has(k))return BJ.get(k);
  const p=(async()=>{
    const[n,h]=L.p[k];
    for(const u of U)try{
      const r=await fetch(u+k+'.bin?'+h,{signal:AbortSignal.timeout(240000)});if(!r.ok)continue;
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
  const V=[];for await(const[k,h]of D.entries()){const x=RX.exec(k);if(x)V.push([x[1],x[2],(await h.getFile()).size]);}
  for(const[k,h,n]of V){const x=L.p[k];if(x&&x[1]===h&&x[0]===n){const v=FI.get(k);if(v)await D.removeEntry(k+'.'+v).catch(()=>{});FI.set(k,h);}else if(x&&x[1]!==h&&!FI.has(k)&&(!Z||ZN(k)))FI.set(k,h);else await D.removeEntry(k+'.'+h).catch(()=>{});}
  AV();
})().catch(()=>AV('sin mapas'));
addEventListener('message',async({data:d})=>{
  if(d.z){Z=d.z;if(!d.u)IN.then(TO);}
  if(d.i){let r=null;try{await IN;r=await RU(d.a,d.b);}catch(e){}postMessage({i:d.i,r});}
});
addEventListener('online',()=>TO());
IN.then(TO);
