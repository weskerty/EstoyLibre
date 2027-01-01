/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{SL_N as N,SL_NW as NW}from'p2p';
const B=['blossom.ditto.pub','blossom.yakihonne.com','nostr.download','blossom.data.haus'],X=/^https:\/\/([\w.-]+)\/([0-9a-f]{64})(?:\.\w{1,5})?$/,MX=8e6;
const HX=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join(''),UH=h=>Uint8Array.from(h.match(/../g),x=>parseInt(x,16));
const Q=(u,o,t)=>fetch(u,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(t),...o});
const CK=(k,u)=>crypto.subtle.importKey('raw',k,'AES-GCM',false,[u]);
export async function AS1(f){
  const k=crypto.getRandomValues(new Uint8Array(32)),v=crypto.getRandomValues(new Uint8Array(12)),b=await crypto.subtle.encrypt({name:'AES-GCM',iv:v},await CK(k,'encrypt'),await f.arrayBuffer()),x=HX(await crypto.subtle.digest('SHA-256',b)),t=NW();
  const a='Nostr '+btoa(JSON.stringify(N.finalizeEvent({kind:24242,created_at:t-60,tags:[['t','upload'],['x',x],['expiration',String(t+3600)]],content:'upload'},N.generateSecretKey()))),L=[...B];
  const S=async()=>{for(let s;s=L.shift();)try{if((await Q('https://'+s+'/upload',{method:'PUT',headers:{authorization:a,'content-type':'application/octet-stream','x-sha-256':x},body:b},15000+b.byteLength/20)).ok)return'https://'+s+'/'+x;}catch(e){}throw new Error('Error Archivo');};
  const u=await S();S().catch(()=>{});return{u,m:f.type,k:HX(k),v:HX(v),x,s:f.size};
}
export async function AB1(f){
  const m=X.exec(f.u),G=async u=>{const r=await Q(u,{},20000);if(!r.ok||+r.headers.get('content-length')>MX)throw new Error('Error Archivo');const b=await r.arrayBuffer();if(b.byteLength>MX)throw new Error('Error Archivo');return b;};
  const b=await G(f.u).catch(e=>{if(!m)throw e;return Promise.any(B.filter(s=>s!==m[1]).map(s=>G('https://'+s+'/'+m[2])));});
  return new Blob([await crypto.subtle.decrypt({name:'AES-GCM',iv:UH(f.v)},await CK(UH(f.k),'decrypt'),b)],{type:f.m});
}
export async function AF1(f){
  const i=await createImageBitmap(f),k=Math.min(1,1400/Math.max(i.width,i.height)),c=document.createElement('canvas');
  c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);i.close();
  return new Promise((r,n)=>c.toBlob(b=>b?r(b):n(new Error('Error Foto')),'image/jpeg',.8));
}
