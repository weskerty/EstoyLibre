/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{readdirSync,readFileSync,writeFileSync,mkdirSync,existsSync}from'fs';
import{createHash}from'crypto';
import{gzipSync}from'zlib';
import{fork}from'child_process';
import{availableParallelism}from'os';
const[,,V,O,K]=process.argv,CU=50000,BL=5,VE=[90,45,85,40,65,30,55,25,40,20,25,25,10,15],R=Math.PI/180e5,DI=Math.floor;
const KT=(a,b)=>{const s=Math.sin((b[0]-a[0])*R/2)**2+Math.cos(a[0]*R)*Math.cos(b[0]*R)*Math.sin((b[1]-a[1])*R/2)**2;return 12742016*Math.asin(Math.sqrt(s));};
const CE=p=>DI(p[0]/CU)*4096+DI(p[1]/CU);
const DP=(P,t)=>{
  const k=new Uint8Array(P.length);k[0]=k[P.length-1]=1;const S=[[0,P.length-1]],c=Math.cos(P[0][0]*R);
  while(S.length){
    const[a,b]=S.pop(),dx=(P[b][1]-P[a][1])*c,dy=P[b][0]-P[a][0],l=dx*dx+dy*dy;let m=0,j=-1;
    for(let i=a+1;i<b;i++){const x=(P[i][1]-P[a][1])*c,y=P[i][0]-P[a][0],s=l?Math.max(0,Math.min(1,(x*dx+y*dy)/l)):0,d=Math.hypot(x-s*dx,y-s*dy);if(d>m){m=d;j=i;}}
    if(m>t){k[j]=1;S.push([a,j],[j,b]);}
  }
  return P.filter((_,i)=>k[i]);
};
const MO=(x,y)=>{let r=0;for(let i=15;i>=0;i--)r=r*4+((x>>i&1)<<1|y>>i&1);return r;};

function lee(f){
  const b=readFileSync(f),A=new BigInt64Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)),W=[],N=new Map(),U=new Map();let i=0;
  const nd=(id,x,y)=>{let n=N.get(id);if(!n)N.set(id,n=[x,y,0,null]);return n;};
  while(i<A.length){
    const c=Number(A[i]),u=Number(A[i+1]),m=Number(A[i+2]),s=Number(A[i+3]),t=Number(A[i+4]),n=Number(A[i+5]),P=[];i+=6;
    for(let k=0;k<n;k++,i+=3){const p=nd(A[i],Number(A[i+1]),Number(A[i+2]));if(P.at(-1)!==p)P.push(p);}
    if(P.length<2)continue;
    if(t){for(const p of P)if(!p[3])p[3]=t;else if(p[3]!==t)typeof p[3]==='number'?p[3]=new Set([p[3],t]):p[3].add(t);const l=U.get(t);if(l)l.push(P[P.length>>1]);else U.set(t,[P[P.length>>1]]);}
    let v=m?m*.8:VE[c];if(s)v=Math.min(v,s);if(u===2)P.reverse();
    W.push([Math.max(1,Math.min(18,Math.round(v/5))),u?1:0,P]);
    P.forEach((p,k)=>{p[2]+=k&&k<P.length-1?1:2;if(k&&CE(p)!==CE(P[k-1]))p[2]+=9,P[k-1][2]+=9;});
  }
  return{W,N,U};
}
function une(W){
  const E=new Set(),G=new Map(),ad=(n,e)=>{const l=G.get(n);l?l.push(e):G.set(n,[e]);};
  for(const[v,u,P]of W){let s=[P[0]];for(let k=1;k<P.length;k++){s.push(P[k]);if(P[k][2]>1){const e={v,u,P:s};E.add(e);ad(s[0],e);ad(P[k],e);s=[P[k]];}}}
  for(const[n,l]of G){
    if(n[2]>8||l.length!==2||l[0]===l[1])continue;
    const[x,y]=l;if(x.v!==y.v||x.u!==y.u||x.P[0]===x.P.at(-1)||y.P[0]===y.P.at(-1))continue;
    let p=x.P,q=y.P;
    if(x.u){if(p.at(-1)!==n)[p,q]=[q,p];if(p.at(-1)!==n||q[0]!==n)continue;}
    else{if(p.at(-1)!==n)p=[...p].reverse();if(q[0]!==n)q=[...q].reverse();}
    const e={v:x.v,u:x.u,P:[...p,...q.slice(1)]};E.delete(x);E.delete(y);E.add(e);
    for(const t of[e.P[0],e.P.at(-1)])G.set(t,G.get(t).map(z=>z===x||z===y?e:z));
    G.delete(n);
  }
  return E;
}
function cuadro(k,L){
  const a=DI(k/4096)*CU,o=(k-DI(k/4096)*4096)*CU-180e5,S=Array.from({length:6},()=>[]),vi=(s,n)=>{while(n>127){s.push(n&127|128);n=DI(n/128);}s.push(n);},zz=(s,n)=>vi(s,n<0?-2*n-1:2*n),N=new Set(),X=new Map();
  for(const e of L)for(const p of[e.P[0],e.P.at(-1)])if(CE([p[0],p[1]+180e5])===k)N.add(p);else X.set(p,0);
  const Q=[...N].map(p=>[MO(p[0]-a,p[1]-o),p]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]),I=new Map(Q.map((p,i)=>[p,i]));let n=Q.length,x=0,y=0;
  for(const p of X.keys()){I.set(p,n++);Q.push(p);}
  for(const p of Q){zz(S[0],p[0]-a-x);zz(S[1],p[1]-o-y);x=p[0]-a;y=p[1]-o;}
  const D=Array.from({length:N.size},()=>[]);for(const e of L)D[I.get(e.P[0])].push([I.get(e.P.at(-1)),e]);
  D.forEach((l,f)=>{
    vi(S[2],l.length);l.sort((p,q)=>p[0]-q[0]||p[1].m-q[1].m);
    for(const[g,e]of l){
      zz(S[2],g-f);S[3].push(e.v|e.u<<5);vi(S[4],Math.round(e.m));const P=DP(e.P,9);vi(S[5],P.length-2);let[x,y]=P[0];
      for(const p of P.slice(1,-1)){zz(S[5],p[0]-x);zz(S[5],p[1]-y);x=p[0];y=p[1];}
    }
  });
  return gzipSync(Buffer.concat([Buffer.from(new Uint32Array([N.size,X.size,...S.map(s=>s.length)]).buffer),...S.map(s=>Buffer.from(s))]),{level:9});
}
const DL=(l,i)=>{let a=0;return l.map(r=>{const d=r[i]-a;a=r[i];return d;});},LU=(f,a,o)=>{
  const D=new Map();if(existsSync(f))for(const r of readFileSync(f,'utf8').split('\n').filter(Boolean)){const[x,y,t]=r.split('\t');D.set([t,DI(x/200),DI(y/200)].join(),[Math.round(x/10)-a,Math.round(y/10)-o,t]);}
  const l=[...D.values()].sort((a,b)=>MO(a[0],a[1])-MO(b[0],b[1]));return{p:l.map(r=>r[2]).join('\n'),q:[DL(l,0),DL(l,1)]};
};
const GU=(n,j)=>{const B=gzipSync(JSON.stringify(j),{level:9});writeFileSync(O+'/'+n+'.nom',B);return FI(B);},FI=B=>[B.length,createHash('sha256').update(B).digest('hex').slice(0,32)];
function nombres(k,ba,bo,{N,U}){
  const X=new Map(),V1=new Set(),I=new Map(),D=p=>DI(p[0]/(CU*BL))===ba&&DI(p[1]/(CU*BL))===bo,ad=(i,j,p)=>X.set([i,j,DI(p[0]/100),DI(p[1]/100)].join(),[i,j,Math.round(p[0]/10)-ba*25e3,Math.round(p[1]/10)-bo*25e3]);
  for(const p of N.values())if(p[3]instanceof Set&&D(p)){const l=[...p[3]];l.forEach((i,n)=>{V1.add(i);for(const j of l.slice(n+1))ad(Math.min(i,j),Math.max(i,j),p);});}
  for(const[i,l]of U){const p=!V1.has(i)&&l.find(D);if(p)ad(i,i,p);}
  const L=[...X.values()].sort((a,b)=>MO(a[2],a[3])-MO(b[2],b[3]));
  for(const r of L)for(const c of[0,1]){if(!I.has(r[c]))I.set(r[c],I.size);r[c]=I.get(r[c]);}
  for(const r of L)if(r[0]>r[1])[r[0],r[1]]=[r[1],r[0]];
  L.sort((a,b)=>a[0]-b[0]);
  return GU(k,{s:[...I.keys()].map(i=>NO[i]).join('\n'),x:[DL(L,0),L.map(r=>r[1]-r[0]),DL(L,2),DL(L,3)],...LU(V+'/'+k+'.p',ba*25e3,bo*25e3)});
}
function bloque(k){
  const[ba,bo]=k.split('_').map(Number),T=new Map(),J=lee(V+'/'+k+'.v'),n=nombres(k,ba,bo,J);J.N=J.U=null;
  for(const e of une(J.W)){
    let p=e.P[0],q=e.P.at(-1),c=DI(p[0]/CU),d=DI(p[1]/CU);
    if(DI(c/BL)!==ba||DI(d/BL)!==bo)continue;
    e.m=0;for(let i=1;i<e.P.length;i++)e.m+=KT(e.P[i-1],e.P[i]);
    const t=c*4096+d+360,l=T.get(t);l?l.push(e):T.set(t,[e]);
  }
  if(!T.size)return;
  const Z=[...T].sort((a,b)=>a[0]-b[0]).map(([t,L])=>[t,cuadro(t,L)]),H=new Int32Array(1+Z.length*4);H[0]=Z.length;let o=H.byteLength;
  Z.forEach(([t,z],i)=>{H.set([DI(t/4096),t-DI(t/4096)*4096-360,o,z.length],1+i*4);o+=z.length;});
  const B=Buffer.concat([Buffer.from(H.buffer),...Z.map(z=>z[1])]);writeFileSync(O+'/'+k+'.bin',B);
  return[FI(B),n];
}
const NO=K&&readFileSync(V+'/nombres.txt','utf8').split('\n');
if(K)process.on('message',k=>process.send([k,bloque(k)]));
else{
  mkdirSync(O,{recursive:true});const L=readdirSync(V).filter(f=>f.endsWith('.v')).map(f=>f.slice(0,-2)),p={},nb={},n=+process.env.HILOS||availableParallelism();let s=0;
  await Promise.all(Array.from({length:n},()=>new Promise((ok,no)=>{
    const h=fork(process.argv[1],[V,O,'1'],{execArgv:['--max-old-space-size=3600']}),x=()=>L.length?h.send(L.shift()):(h.disconnect(),ok());
    h.on('message',([k,r])=>{if(r){p[k]=r[0];nb[k]=r[1];s+=r[0][0]+r[1][0];}x();});h.on('exit',c=>{if(c)no(Error('salida '+c));});x();
  })));
  if(!Object.keys(p).length)throw Error('sin calles');
  const OR=o=>Object.fromEntries(Object.entries(o).sort(([a],[b])=>a<b?-1:1));
  writeFileSync(O+'/lista.json',JSON.stringify({f:process.env.FECHA||new Date().toISOString().slice(0,10),p:OR(p),n:OR(nb),c:GU('ciudades',LU(V+'/ciudades.txt',0,0))}));
  console.log(Object.keys(p).length,'paquetes, nombres',(Object.values(nb).reduce((s,x)=>s+x[0],0)/1048576).toFixed(1),'MB, total',(s/1048576).toFixed(1),'MB, el mayor',(Math.max(...Object.values(p).map(x=>x[0]))/1048576).toFixed(1),'MB');
}
