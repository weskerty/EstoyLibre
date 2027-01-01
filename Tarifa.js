/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{KT}from'./Geo.js';
export const TF={
  PY:{m:'Gs',d:0,r:500,moto:[3000,1500,6000],coche:[5000,2500,10000]},
  XX:{m:'US$',d:2,r:10,moto:[50,25,100],coche:[100,40,150]}
};
const ZH={'America/Asuncion':'PY'},SR=['https://routing.openstreetmap.de/routed-car','https://router.project-osrm.org'],RC=new Map();
export const PA1=()=>ZH[Intl.DateTimeFormat().resolvedOptions().timeZone]||'XX';
export const PX1=(p,s,k)=>{const f=TF[p],[b,x,n]=f[s];return Math.ceil(Math.max(n,b+Math.round(x*k))/f.r)*f.r;};
export const PF1=(p,v)=>TF[p].m+' '+(v/10**TF[p].d).toFixed(TF[p].d).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const KL=L=>Math.max(.1,Math.round(L*13.5)/10);
export async function RU1(a,b){
  const q=[a,b].map(p=>p[1].toFixed(5)+','+p[0].toFixed(5)).join(';'),c=RC.get(q);if(c)return c;
  const L=KT(...a,...b);
  for(const u of SR)try{
    const j=await(await fetch(u+'/route/v1/driving/'+q+'?overview=full&geometries=geojson',{signal:AbortSignal.timeout(7000)})).json(),r=j.routes[0],w=j.waypoints.map(x=>x.distance),k=(r.distance+w[0]+w[1])/1e3;
    if(j.code!=='Ok'||!(k>=L*.95)||Math.max(...w)>2e3)break;
    const x={k:Math.max(.1,Math.round(k*10)/10),l:0,m:Math.max(1,Math.round(r.duration/50)),g:[a,...r.geometry.coordinates.map(p=>[p[1],p[0]]),b]};
    if(RC.size>20)RC.clear();RC.set(q,x);return x;
  }catch(e){}
  return{k:KL(L),l:1,m:Math.max(1,Math.round(L*3)),g:[a,b]};
}
export async function CK1(a,b,k,l,ru){
  const L=KT(...a,...b);
  if(l)return Math.abs(k-KL(L))<.15?1:0;
  if(k<L*.95-.1)return 0;
  const r=await(ru||RU1)(a,b);
  return r.l?2:k>=r.k*.9-.3?1:0;
}
