/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{E,OV,CE}from'./Ui.js';
export const QV1=t=>{
  const c=E('canvas',{className:'QR'});c.setAttribute('role','img');c.setAttribute('aria-label','QR del codigo');
  import('./lib/qr/index.js').then(q=>{const m=q.default(t,'raw',{ecc:'medium',border:2}),n=c.width=c.height=m.length,x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,n,n);x.fillStyle='#000';m.forEach((f,i)=>f.forEach((v,j)=>{if(v)x.fillRect(j,i,1,1);}));}).catch(()=>c.remove());
  return c;
};
export function QL1(f){
  const v=E('video',{playsInline:true,muted:true}),t=E('p',{textContent:'Apunta al QR del cliente'}),d=OV('📷 Escanear',E('div',{className:'QL'},v,t));let s=null,k=0,z=0;
  d.fin=()=>{z=1;clearTimeout(k);s?.getTracks().forEach(x=>x.stop());};
  (async()=>{
    try{
      const q=await import('./lib/qr/decode.js');s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment',width:{ideal:1280}}});if(z)return d.fin();
      v.srcObject=s;await v.play();const c=E('canvas'),x=c.getContext('2d',{willReadFrequently:true}),h=()=>{
        if(z)return;const w=v.videoWidth,a=v.videoHeight;
        if(w){
          const e=Math.min(1,640/Math.max(w,a));c.width=w*e;c.height=a*e;x.drawImage(v,0,0,c.width,c.height);
          let r='';try{r=q.default(x.getImageData(0,0,c.width,c.height));}catch(e){}
          if(r){if(f(r))return CE();t.textContent='Ese QR no es del viaje';}
        }
        k=setTimeout(h,150);
      };h();
    }catch(e){if(!z)t.textContent='Sin camara: escribi el codigo';}
  })();
}
