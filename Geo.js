/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
const B3='0123456789bcdefghjkmnpqrstuvwxyz';
export const GH=/^[0-9b-hjkmnp-z]{6}$/;
export function GE1(a,o,n){
  const A=[-90,90],O=[-180,180];let s='',e=1,v=0,k=0;
  while(s.length<n){const r=e?O:A,x=e?o:a,m=(r[0]+r[1])/2,b=x>=m?1:0;v=v*2+b;r[b?0:1]=m;e^=1;if(++k===5){s+=B3[v];v=k=0;}}
  return s;
}
export function GD1(g){
  const A=[-90,90],O=[-180,180];let e=1;
  for(const c of g){const v=B3.indexOf(c);for(let k=4;k>=0;k--){const r=e?O:A;r[v>>k&1?0:1]=(r[0]+r[1])/2;e^=1;}}
  return[(A[0]+A[1])/2,(O[0]+O[1])/2];
}
export function ZB1(g){
  const[a,o]=GD1(g),n=g.length*5,x=360/2**Math.ceil(n/2),y=180/2**Math.floor(n/2),R=new Set([g]);
  for(const i of[-1,0,1])for(const j of[-1,0,1])if(Math.abs(a+i*y)<90)R.add(GE1(a+i*y,(o+j*x+540)%360-180,g.length));
  return[...R];
}
export const KT=(a,o,b,p)=>{const r=Math.PI/180,s=Math.sin((b-a)*r/2)**2+Math.cos(a*r)*Math.cos(b*r)*Math.sin((p-o)*r/2)**2;return 12742*Math.asin(Math.sqrt(Math.min(1,s)));};
export const OC=d=>Number.isFinite(d.a)&&Number.isFinite(d.o)&&Math.abs(d.a)<=90&&Math.abs(d.o)<=180;
export const KE=k=>k<1?Math.round(k*100)*10+' m':(k<20?k.toFixed(1).replace('.',','):Math.round(k))+' km';
export const KM=k=>k<1.5?'1 km o menos':(k<20?Math.round(k):Math.round(k/5)*5)+' km';
export const MI=(k,s)=>k>150?'':Math.max(1,Math.round(k*1.35/(s==='moto'?30:25)*60))+' min';
