/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{KT}from'./Geo.js';
const F=Math.floor,AB={av:'avenida',avda:'avenida',mcal:'mariscal',gral:'general',tte:'teniente',cnel:'coronel',cap:'capitan',cptan:'capitan',pdte:'presidente',dr:'doctor',dra:'doctora',ing:'ingeniero',prof:'profesor',sta:'santa',sto:'santo',gdor:'gobernador',r:'rua'},GE=/^(de|del|la|el|los|las|y|e|da|do|dos|das|calle|avenida|rua|barrio)$/;
const PA=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(x=>Object.hasOwn(AB,x)?AB[x]:x),UT=w=>{const u=w.filter(x=>!GE.test(x));return u.length?u:w;};
const EN=t=>{const w=PA(t);return{t,n:' '+w.join(' ')+' ',w:UT(w).length||1};};
const LP=({p,q},a,o)=>{let x=a*25e3,y=o*25e3;return p?p.split('\n').map((t,i)=>{x+=q[0][i];y+=q[1][i];return{...EN(t),a:x/1e4,o:y/1e4};}):[];};
export const CI1=j=>LP(j,0,0);
export function IX1(L){
  const S=new Map(),R=new Map(),P=[];
  for(const[a,o,j]of L){
    const H=j.s.split('\n').map(t=>{const e=EN(t),v=S.get(e.n);if(v)return v;e.X=[];S.set(e.n,e);return e;}),[I,J,A,O]=j.x;let i=0,x=a*25e3,y=o*25e3;
    I.forEach((d,k)=>{i+=d;x+=A[k];y+=O[k];const u=H[i],v=H[i+J[k]],c=[x/1e4,y/1e4,u,v],g=F(x/50)+'_'+F(y/50),l=R.get(g);u.X.push(c);if(v!==u)v.X.push(c);l?l.push(c):R.set(g,[c]);});
    for(const p of LP(j,a,o))P.push(p);
  }
  return{S:[...S.values()],R,P};
}
export function RV2({R},a,o){
  const x=F(a*200),y=F(o*200);let m=.3,c=null;
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const p of R.get((x+i)+'_'+(y+j))||[]){const d=KT(a,o,p[0],p[1]);if(d<m){m=d;c=p;}}
  return c?c[2]===c[3]?c[2].t:c[2].t+' y '+c[3].t:'';
}
const CA=q=>{const l=UT(PA(q));return e=>{let p=0;for(const x of l)if(e.n.includes(' '+x+' '))p+=2;else if(e.n.includes(' '+x))p++;else return 0;return l.length?p/l.length/Math.sqrt(Math.max(1,e.w/l.length)):0;};};
export function BU2(B,C,q,[a,o]){
  const Q=[],D=p=>KT(a,o,p[0],p[1]),ad=(t,p,x,c)=>{const d=D(x);Q.push({t,a:x[0],o:x[1],d,c,p:c?p-.3-d/2e3:p-d/25});},m=/^(.{2,}?)\s+(?:y|e|con|com|casi|esq\.?|esquina|c\/|&)\s+(.{2,})$/i.exec(q);
  if(m){const f=CA(m[1]),g=CA(m[2]),G=new Set(B.S.filter(s=>g(s)));for(const s of B.S){const p=f(s);if(p)for(const x of s.X){const v=x[2]===s?x[3]:x[2];if(v!==s&&G.has(v))ad(s.t+' y '+v.t,p+g(v),x);}}}
  for(const u of new Set([q,q.replace(/\s+\d{1,5}$/,'')])){
    if(Q.length)break;const f=CA(u);
    for(const s of B.S){const p=f(s);if(p){let n=null,d=1e9;for(const x of s.X){const e=D(x);if(e<d){d=e;n=x;}}ad(s.t,p,n);}}
    for(const x of B.P){const p=f(x);if(p)ad(x.t,p,[x.a,x.o],0);}
    for(const x of C){const p=f(x);if(p)ad(x.t,p,[x.a,x.o],1);}
  }
  const V=new Set(),r=[];
  for(const x of Q.sort((x,y)=>y.p-x.p)){const s=x.c===0?RV2(B,x.a,x.o):'',k=x.t+'|'+s+'|'+!!x.c;if(V.has(k)||!x.c&&x.d>80&&r.length)continue;V.add(k);r.push({t:x.t,s,a:x.a,o:x.o,d:x.d,c:x.c?1:0});if(r.length>5)break;}
  return r;
}
