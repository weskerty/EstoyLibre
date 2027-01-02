/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{SL_N as N,SL_NW as NW}from'p2p';
import{AJ}from'./Ajustes.js';
import{KT,GD1}from'./Geo.js';
import{RL1}from'./Mapa.js';
import{BN1}from'./Sello.js';
const NC=[23,4,1.5],IK=[3,.5],HZ={
  PY:-3,AR:-3,BO:-4,CO:-5,CR:-6,CU:'America/Havana',DO:-4,SV:-6,GT:-6,HN:-6,NI:-6,PA:-5,PE:-5,UY:-3,VE:-4,
  CL:a=>a<-49?-3:'America/Santiago',
  EC:(a,o)=>o<-85?-6:-5,
  BR:(a,o)=>o<-66.6&&a<-7?-5:o<(a>-9?-58:a>-18?-52:a>-24?a*.6-39.9:-99)?-4:-3,
  MX:(a,o)=>a>28&&o<-114?-8:o<(a>26?-108.7:-105.2)?-7:o>-87.9||o>-89.1&&a<19.6?-5:-6
};
let TB=null,PS=null;const CG=new Map();
export const TV=()=>TB?.v||0,TE=()=>TB?.e;
export function TB1(e){
  if(!e||e.kind!==21778||e.pubkey!==AJ.llave||!(e.created_at>TV())||e.created_at>NW()+86400)return 0;
  try{if(!N.verifyEvent(e))return 0;const{kind,created_at,tags,content,pubkey,id,sig}=e;TB={v:created_at,e:{kind,created_at,tags,content,pubkey,id,sig},t:JSON.parse(content)};return 1;}catch(x){return 0;}
}
export const PS1=j=>{
  PS=Object.entries(j).map(([k,l])=>[k,l.map(r=>{
    const p=new Float64Array(r.length),b=[90,-90,180,-180];let x=0,y=0;
    for(let i=0;i<r.length;i+=2){p[i]=(x+=r[i])/1e3;p[i+1]=(y+=r[i+1])/1e3;b[0]=Math.min(b[0],p[i]);b[1]=Math.max(b[1],p[i]);b[2]=Math.min(b[2],p[i+1]);b[3]=Math.max(b[3],p[i+1]);}
    return{p,b};
  })]);CG.clear();
};
const DE=({p,b},a,o)=>{
  if(a<b[0]||a>b[1]||o<b[2]||o>b[3])return 0;let d=0;
  for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if(p[i]>a!==p[j]>a&&o<(p[j+1]-p[i+1])*(a-p[i])/(p[j]-p[i])+p[i+1])d^=1;
  return d;
};
export const PG1=g=>{
  if(!PS||!TB)return'';let c=CG.get(g);
  if(!c){const[a,o]=GD1(g);c=PS.find(([,l])=>l.some(r=>DE(r,a,o)))?.[0]||'XX';if(CG.size>2000)CG.clear();CG.set(g,c);}
  return TB.t[c]?c:'XX';
};
export const NH1=(g,h)=>{
  const[a,o]=GD1(g),f=HZ[PG1(g)]??Math.round(o/15),z=typeof f==='function'?f(a,o):f,H=typeof z==='string'?+new Intl.DateTimeFormat('en',{timeZone:z,hour:'numeric',hourCycle:'h23'}).format(h*1e3):((Math.floor(h/3600+z)%24)+24)%24;
  return H>=NC[0]||H<NC[1]?1:0;
};
export const VN1=(n,g)=>n.z?IK[0]:Math.max(IK[0],Math.round(KT(...GD1(n.g),...GD1(g))*1.35));
export const PX1=(g,s,k,h,v=IK[0])=>{const f=TB?.t[PG1(g)];if(!f)return 0;const[b,x,n]=f[s];return Math.ceil((Math.max(n,b+Math.round(x*k))+Math.round(x*(v-IK[0])*IK[1]))*(NH1(g,h)?NC[2]:1)/f.r)*f.r;};
export const PF1=(p,v)=>{const f=TB?.t[p];return f?f.m+' '+(v/10**f.d).toFixed(f.d).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.'):'...';};
export async function TR1(C){
  const J=async(u,o)=>(await fetch(u,o)).json(),s=C.get('el_t');
  if(s){TB1(s.t);BN1(s.b);}
  if(!PS)PS1(await J('paises.json'));
  if(!TB)TB1((await J('precios.json')).t);
}
export async function TR2(C){
  for(const u of AJ.precios)try{const j=await(await fetch(u,{cache:'no-cache',signal:AbortSignal.timeout(9000)})).json(),a=TB1(j.t),b=BN1(j.b);if(a||b)C.set('el_t',{t:TE(),b:b?j.b:C.get('el_t')?.b});return;}catch(e){}
}

const SR=['https://routing.openstreetmap.de/routed-car','https://router.project-osrm.org'],RC=new Map(),KR=m=>Math.max(.1,Math.round(m/100)/10),KL=L=>Math.max(.1,Math.round(L*13.5)/10),MT=t=>Math.max(1,Math.round(t/50));
const ML=async(a,b)=>{const r=await RL1(a,b);return r&&r.m/1e3>=KT(...a,...b)*.95?{k:KR(r.m),l:0,m:MT(r.t),g:r.g}:null;};
const MS=async(a,b)=>{
  const q=[a,b].map(p=>p[1].toFixed(5)+','+p[0].toFixed(5)).join(';');
  for(const u of SR)try{
    const j=await(await fetch(u+'/route/v1/driving/'+q+'?overview=full&geometries=geojson',{signal:AbortSignal.timeout(7000)})).json(),r=j.routes[0],w=j.waypoints.map(x=>x.distance),k=r.distance+w[0]+w[1];
    if(j.code!=='Ok'||!(k/1e3>=KT(...a,...b)*.95)||Math.max(...w)>2e3)break;
    return{k:KR(k),l:0,m:MT(r.duration),g:[a,...r.geometry.coordinates.map(p=>[p[1],p[0]]),b]};
  }catch(e){}
  return null;
};
export async function RU1(a,b){
  const q=[...a,...b].join(),c=RC.get(q);if(c)return c;
  const r=await ML(a,b)||await MS(a,b),L=KT(...a,...b);
  if(r){if(RC.size>20)RC.clear();RC.set(q,r);return r;}
  return{k:KL(L),l:1,m:Math.max(1,Math.round(L*3)),g:[a,b]};
}
export async function CK1(a,b,k,l,R=[ML,MS]){
  const L=KT(...a,...b);let n=!l||k>=KL(L)-.15?2:0;
  if(k<L*.95-.1)return 0;
  for(const f of R){const r=await f(a,b);if(r){if(k>=r.k*.9-.3)return 1;n=0;}}
  return n;
}
