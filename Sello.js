/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{SL_N as N,SL_NW as NW}from'p2p';
import{AJ}from'./Ajustes.js';
const VC=new Map();let BA=new Set(),RE={},BV=0;
export function SE1(s,p){
  if(!s||typeof s!=='object'||!/^[0-9a-f]{16}$/.test(s.c)||!/^[0-9a-f]{128}$/.test(s.s)||!Number.isSafeInteger(s.t)||!Number.isSafeInteger(s.x)||s.x<=NW())return'';
  const k=[p,s.c,s.t,s.x,s.s].join();let c=VC.get(k);
  if(c===undefined){
    const e={kind:21777,created_at:s.t,tags:[['p',p],['c',s.c],['expiration',String(s.x)]],content:'',pubkey:AJ.sello};c='';
    try{if(N.verifyEvent({...e,id:N.getEventHash(e),sig:s.s}))c=s.c;}catch(x){}
    if(VC.size>3000)VC.clear();VC.set(k,c);
  }
  return s.t<=RE[s.c]?'':c;
}
export function BN1(e){
  if(!e||e.kind!==21779||e.pubkey!==AJ.llave||!(e.created_at>BV)||e.created_at>NW()+86400)return 0;
  try{if(!N.verifyEvent(e))return 0;const{b,r}=JSON.parse(e.content);BA=new Set(b);RE=Object.assign(Object.create(null),r);BV=e.created_at;return 1;}catch(x){return 0;}
}
export const BN2=(...l)=>l.some(x=>x&&BA.has(x));
export async function SP1(Y,v,a='sello'){
  const ev=N.finalizeEvent({kind:27235,created_at:NW(),tags:[['u',AJ.api]],content:v||''},Y.s);
  try{
    const r=await fetch(AJ.api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:a,ev}),signal:AbortSignal.timeout(15000)}),d=await r.json();
    if(r.ok&&SE1(d,Y.d))return{z:{c:d.c,t:d.t,x:d.x,s:d.s}};
    return{e:r.status,m:typeof d.error==='string'?d.error.slice(0,80):''};
  }catch(x){return{e:0,m:'Sin conexion con las cuentas, proba de nuevo'};}
}
