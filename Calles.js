/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
const R=Math.PI/180,F=Math.floor,CU=5e4,LE=111195;
export const PQ1=(a,o)=>F(a*1e5/25e4)+'_'+F(o*1e5/25e4);
export function CU1(a,b,m){
  const c=Math.cos(a[0]*R),d=m/111,e=d/Math.max(.2,c),L=[];
  const[x0,x1]=[Math.min(a[0],b[0])-d,Math.max(a[0],b[0])+d],[y0,y1]=[Math.min(a[1],b[1])-e,Math.max(a[1],b[1])+e];
  for(let i=F(x0*2);i<=F(x1*2);i++)for(let j=F(y0*2);j<=F(y1*2);j++)L.push([i,j]);
  return L;
}
export const IN1=b=>{const h=new DataView(b),n=h.getInt32(0,true),L=[];for(let i=0;i<n;i++)L.push([0,4,8,12].map(k=>h.getInt32(4+i*16+k,true)));return L;};
const MO=(x,y)=>{let r=0;for(let i=15;i>=0;i--)r=r*4+((x>>i&1)<<1|y>>i&1);return r;};
const CF=(n,d,L,A,B)=>{
  const U=new Int32Array(n).fill(-1),I=new Uint32Array(n),W=new Uint32Array(n),P=d.slice(0,n),S=[],C=[];let t=0;
  const en=v=>{I[v]=W[v]=++t;S.push(v);C.push(v);};
  for(let r=0;r<n;r++){
    if(I[r])continue;en(r);
    while(C.length){
      const i=C[C.length-1];
      if(P[i]<d[i+1]){const e=L[P[i]++],v=e&1?A[e>>1]:B[e>>1];if(!I[v])en(v);else if(U[v]<0)W[i]=Math.min(W[i],I[v]);continue;}
      C.pop();if(C.length){const p=C[C.length-1];W[p]=Math.min(W[p],W[i]);}
      if(W[i]===I[i]){let v;do{v=S.pop();U[v]=i;}while(v!==i);}
    }
  }
  return U;
};
export function GR1(C){
  const la=[],lo=[],A=[],B=[],V=[],M=[],G=[],T=new Map(),P=[];
  for(const[ca,co,b]of C){
    const u=new Uint8Array(b),h=new Uint32Array(b.slice(0,32)),[n,x]=h,z0=la.length;let o=32;
    const S=[2,3,4,5,6,7].map(i=>{let p=o;o+=h[i];return()=>{let r=0,m=1,b;do{b=u[p++];r+=(b&127)*m;m*=128;}while(b&128);return r;};}),z=f=>{const v=f();return v&1?-(v+1)/2:v/2;},X=[];
    let a=0,c=0;
    for(let i=0;i<n+x;i++){a+=z(S[0]);c+=z(S[1]);if(i<n){la.push(ca*CU+a);lo.push(co*CU+c);}else X.push([ca*CU+a,co*CU+c]);}
    T.set(ca+'_'+co,[z0,n,ca*CU,co*CU]);
    for(let f=0;f<n;f++){
      let k=S[2]();
      while(k--){
        const g=f+z(S[2]);A.push(z0+f);if(g<n)B.push(z0+g);else{P.push([B.length,X[g-n]]);B.push(0);}
        V.push(S[3]());M.push(S[4]());
        let q=S[5](),x=la[z0+f],y=lo[z0+f],l=null;if(q){l=[];while(q--){x+=z(S[5]);y+=z(S[5]);l.push(x,y);}}G.push(l);
      }
    }
  }
  const E=new Map();
  for(const[i,[x,y]]of P){
    const t=T.get(F(x/CU)+'_'+F(y/CU));let r=-1;
    if(t){const k=MO(x-t[2],y-t[3]);let a=t[0],b=a+t[1]-1;while(a<=b){const m=a+b>>1,v=MO(la[m]-t[2],lo[m]-t[3]);if(v===k){r=m;break;}v<k?a=m+1:b=m-1;}}
    if(r<0){const k=x+'_'+y;r=E.get(k);if(r==null){E.set(k,r=la.length);la.push(x);lo.push(y);}}
    B[i]=r;
  }
  const n=la.length,e=A.length,d=new Uint32Array(n+1);
  for(let i=0;i<e;i++){d[A[i]+1]++;if(!(V[i]&32))d[B[i]+1]++;}
  for(let i=0;i<n;i++)d[i+1]+=d[i];
  const w=d.slice(),L=new Uint32Array(d[n]);for(let i=0;i<e;i++){L[w[A[i]]++]=i*2;if(!(V[i]&32))L[w[B[i]]++]=i*2+1;}
  return{n,e,U:CF(n,d,L,A,B),G,d,L,la:Float64Array.from(la,x=>x/1e5),lo:Float64Array.from(lo,x=>x/1e5),A:Uint32Array.from(A),B:Uint32Array.from(B),V:Uint8Array.from(V),M:Float64Array.from(M)};
}
const AL=.02;
const PU=(g,i)=>{const p=[[g.la[g.A[i]],g.lo[g.A[i]]]],l=g.G[i];if(l)for(let k=0;k<l.length;k+=2)p.push([l[k]/1e5,l[k+1]/1e5]);p.push([g.la[g.B[i]],g.lo[g.B[i]]]);return p;};
function CE1(g,[a,o],r){
  const c=Math.cos(a*R),K=new Map(),x=r/LE;
  for(let i=0;i<g.e;i++){
    const f=g.A[i],t=g.B[i],m=g.M[i]/LE,u=g.U[f],b=K.get(u),l=b?b.d:x;if(u!==g.U[t])continue;
    if(Math.min(Math.abs(g.la[f]-a),Math.abs(g.la[t]-a))>l+m||Math.min(Math.abs(g.lo[f]-o),Math.abs(g.lo[t]-o))*c>l+m)continue;
    const P=PU(g,i);let s=0,d=l,h=-1,y=0;
    for(let k=1;k<P.length;k++){
      const[p,q]=[P[k-1],P[k]],dx=(q[1]-p[1])*c,dy=q[0]-p[0],L=dx*dx+dy*dy,z=L?Math.max(0,Math.min(1,((o-p[1])*c*dx+(a-p[0])*dy)/L)):0,e=Math.hypot((o-p[1])*c-z*dx,a-p[0]-z*dy),j=Math.sqrt(L);
      if(e<d){d=e;h=y+z*j;}y+=j;s=y;
    }
    if(h>=0)K.set(u,{i,d,m:s?h/s*g.M[i]:0});
  }
  return K;
}
export function RT1(g,A,B){
  const KA=CE1(g,A,2e3),KB=CE1(g,B,2e3);let a,b,z=1/0;
  for(const[u,x]of KA){const y=KB.get(u);if(y&&x.d+y.d<z){z=x.d+y.d;a=x;b=y;}}
  if(!a)return null;
  const{n,d,L,A:F,B:T,V,M,la,lo}=g,ve=i=>1/(.72/(V[i]&31)+AL),un=i=>V[i]&32,ex=(a.d+b.d)*LE;
  const ok=(m,t,p)=>({m:m+ex,t:t+ex/5,g:[A,...p,B]});
  if(a.i===b.i&&(b.m>=a.m||!un(a.i))){const m=Math.abs(a.m-b.m);return ok(m,m*.72/(V[a.i]&31),[]);}
  const D=new Float64Array(n).fill(1/0),W=new Int32Array(n).fill(-1),H=[],cb=Math.cos(B[0]*R),he=i=>Math.hypot(la[i]-B[0],(lo[i]-B[1])*cb)*LE*(.04+AL)*.995;
  const pon=(k,i)=>{let j=H.length;H.push(0);while(j){const p=j-1>>1;if(H[p][0]<=k)break;H[j]=H[p];j=p;}H[j]=[k,i];};
  const saca=()=>{const r=H[0],x=H.pop();if(H.length){let j=0;for(;;){let c=2*j+1;if(c>=H.length)break;if(c+1<H.length&&H[c+1][0]<H[c][0])c++;if(H[c][0]>=x[0])break;H[j]=H[c];j=c;}H[j]=x;}return r;};
  let mj=1/0,f=-1;const fin=(i,t)=>{if(t<mj){mj=t;f=i;}},ini=(i,t)=>{if(t<D[i]){D[i]=t;pon(t+he(i),i);}},q=M[b.i]-b.m;
  ini(T[a.i],(M[a.i]-a.m)/ve(a.i));if(!un(a.i))ini(F[a.i],a.m/ve(a.i));
  while(H.length){
    const[k,i]=saca();if(k>=mj)break;if(k>D[i]+he(i)+1e-9)continue;
    if(i===F[b.i])fin(i,D[i]+b.m/ve(b.i));if(i===T[b.i]&&!un(b.i))fin(i,D[i]+q/ve(b.i));
    for(let j=d[i];j<d[i+1];j++){const e=L[j]>>1,v=L[j]&1?F[e]:T[e],t=D[i]+M[e]/ve(e);if(t<D[v]){D[v]=t;W[v]=L[j];pon(t+he(v),v);}}
  }
  if(f<0)return null;
  const tt=i=>.72/(V[i]&31);let tm=0;let m=f===F[b.i]&&(f!==T[b.i]||b.m<=q||un(b.i))?b.m:q,x=f;const p=[];
  while(W[x]>=0){const e=W[x]>>1;m+=M[e];tm+=M[e]*tt(e);const P=PU(g,e);p.push(W[x]&1?P:P.reverse());x=W[x]&1?T[e]:F[e];}
  m+=x===T[a.i]&&(x!==F[a.i]||un(a.i)||M[a.i]-a.m<=a.m)?M[a.i]-a.m:a.m;
  return ok(m,tm+(a.m+b.m)/20,p.reverse().flatMap(l=>l.reverse()));
}
