/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{AJ}from'./Ajustes.js';
let W=null,n=0,Z0=null;const Q=new Map();
export const ME={b:0,t:0,f:'',e:''};
const ZA=()=>{W?.terminate();W=null;for(const f of Q.values())f(null);Q.clear();};
export function MP1(z,on){
  if(W||!self.Worker||!navigator.storage?.getDirectory||!self.DecompressionStream||!crypto.subtle)return;
  try{W=new Worker(new URL('MapaW.js',import.meta.url),{type:'module'});}catch(e){return;}
  W.onerror=()=>{ME.e='x';ZA();on();};
  W.onmessage=({data:d})=>{if(d.i){Q.get(d.i)?.(d.r);Q.delete(d.i);}else{Object.assign(ME,d);on();}};
  navigator.storage.persist?.().catch(()=>{});
  W.postMessage({u:AJ.mapas.map(u=>new URL(u,location.href.split(/[?#]/)[0]).href),z:Z0||z,poco:navigator.connection?.saveData?1:0});
}
export const MP2=z=>{Z0=z;W?.postMessage({z});},MP3=ZA;
const PM=d=>W?new Promise(ok=>{const i=++n,t=setTimeout(()=>{Q.delete(i);ok(null);},25000);Q.set(i,r=>{clearTimeout(t);ok(r);});W.postMessage({i,...d});}):Promise.resolve(null);
export const RL1=(a,b)=>PM({a,b}),BS1=(q,c)=>PM({q,c}),RV1=r=>PM({r});
