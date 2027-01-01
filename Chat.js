/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{SL_P1}from'p2p';
import{AS1,AB1,AF1}from'./Archivos.js';
import{D,$,E,BT,OV,CE,SY}from'./Ui.js';
const RA={l:['Ya salgo','Estoy afuera','Hay trafico, llego en un rato','Donde estas?'],b:['Ya bajo','Estoy en la puerta','Cuanto sale?','Donde estas?']},MA={audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}};
export function CT1(M,SU){
  const FI=new Map();let CU=null,MR=null,CA=null,KC='';
  const FU=m=>{
    const d=E('div',{}),a=/^audio\/[\w.+-]+$/.test(m.f.m),i=/^image\/(webp|jpeg|png)$/.test(m.f.m);if(!a&&!i){d.textContent='📎 Archivo';return d;}
    const P=b=>{let u=FI.get(m.id);if(!u)FI.set(m.id,u=URL.createObjectURL(b));d.replaceChildren(a?E('audio',{src:u,controls:true}):E('a',{href:u,target:'_blank'},E('img',{src:u,alt:'Foto'})));},G=()=>{d.textContent=a?'🎤 ...':'📷 ...';AB1(m.f).then(P,()=>d.replaceChildren(BT('🔄 Error, reintentar',G)));};
    m.b||FI.has(m.id)?P(m.b):G();return d;
  };
  const DI=()=>{
    if(!CU)return;M.lee(CU.p);const L=M.CH.get(CU.p)||[],k=L.map(m=>m.id+m.e).join();if(k===KC)return;KC=k;
    const l=CU.l,V=new Map([...l.children].map(x=>[x.dataset.k,x]));
    l.replaceChildren(...L.map(m=>{
      const q=m.id+m.e,v=V.get(q);if(v)return v;
      const h=new Date(m.t*1e3).toTimeString().slice(0,5),e=E('div',{className:'ME'+(m.yo?' yo':'')},m.f?FU(m):E('span',{textContent:m.x}),E('small',{textContent:h+(m.e===0?' 🕓':'')}),m.e===2?BT('⚠️ Reenviar',()=>M.reintenta(m.p,m)):null);e.dataset.k=q;return e;
    }));
    if(!L.length)l.append(E('p',{className:'G',textContent:'Arreglen aca el precio y el lugar. Solo ustedes dos pueden leerlo.'}));l.scrollTop=l.scrollHeight;
  };
  const EN=async(f,t)=>{const c=CU;if(!c)return;SY('Enviando...');try{const b=await f,x=await AS1(b);SY('');await M.manda(c.p,'',x,b);}catch(e){SY('Error '+t);}};
  const GR=async b=>{
    if(MR){MR.stop();return;}
    let s;try{s=await navigator.mediaDevices.getUserMedia(MA);}catch(e){return SY('Sin permiso de microfono');}
    if(!CU||MR)return s.getTracks().forEach(t=>t.stop());
    const t=['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/ogg;codecs=opus'].find(x=>MediaRecorder.isTypeSupported(x)),r=MR=new MediaRecorder(s,{...(t?{mimeType:t}:{}),audioBitsPerSecond:24000}),L=[],a=Date.now(),k=setInterval(()=>{const n=(Date.now()-a)/1e3|0;b.textContent='⏹️ '+n+' s';if(n>119)r.stop();},250);b.textContent='⏹️ 0 s';
    r.ondataavailable=e=>{if(e.data.size)L.push(e.data);};
    r.onstop=()=>{clearInterval(k);MR=null;b.textContent='🎤';s.getTracks().forEach(t=>t.stop());if(CU&&L.length&&Date.now()-a>700)EN(new Blob(L,{type:(r.mimeType||'audio/webm').split(';')[0]}),'Audio');};
    r.start();
  };
  const abre=(p,n)=>{
    if(CU)return;
    const l=E('div',{className:'CL'}),i=E('input',{maxLength:1000,placeholder:'Mensaje',autocomplete:'off',enterKeyHint:'send'}),f=E('input',{type:'file',accept:'image/*',hidden:true}),en=()=>{const x=i.value.trim();if(!x)return;i.value='';M.manda(p,x);};i.setAttribute('aria-label','Mensaje');
    f.onchange=()=>{const x=f.files[0];f.value='';if(x)EN(AF1(x),'Foto');};
    const g=BT('🎤',()=>GR(g),'Grabar audio'),c=E('div',{className:'CC'},l,E('div',{className:'RA'},RA[M.VJ&&M.my?.m==='l'||M.CO[p]?.r==='b'?'l':'b'].map(x=>BT(x,()=>M.manda(p,x)))),E('form',{className:'CF',onsubmit:e=>{e.preventDefault();en();}},self.MediaRecorder?g:null,BT('📷',()=>f.click(),'Mandar foto'),f,i,E('button',{textContent:'➤',ariaLabel:'Enviar'})));
    const d=OV(n+' #'+p.slice(-4),c,[self.RTCPeerConnection&&navigator.mediaDevices?BT('📞',()=>LL(p,n),'Llamar'):null]);CU={p,n,l};KC='';d.fin=()=>{CU=null;if(MR){MR.ondataavailable=null;MR.stop();}};DI();
  };

  const au=E('audio',{autoplay:true});
  const BA=(t,...b)=>{const x=$('LL');x.hidden=!t;x.replaceChildren(E('b',{textContent:t||''}),...b);};
  const FL=t=>{const a=CA;if(!a)return;CA=null;clearTimeout(a.T);clearInterval(a.R);SU(0);a.c?.close();a.m?.getTracks().forEach(x=>x.stop());au.srcObject=null;BA('');if(t)SY(t);};
  const CO=()=>{const a=CA;M.senal(a.p,{t:a.e==='r'?'n':'x',i:a.i});FL('Llamada terminada');};
  const UN=a=>{
    a.c.on('stream',s=>{au.srcObject=s;au.play().catch(()=>{});});a.c.on('close',()=>{if(CA===a)FL(a.e==='c'?'Llamada terminada':'No se pudo conectar. Proba con un audio 🎤');});
    a.c.on('open',()=>{if(CA!==a)return;a.e='c';clearTimeout(a.T);SU(0);const t=Date.now(),m=BT('🔇',()=>{const k=a.m.getAudioTracks()[0];k.enabled=!k.enabled;m.setAttribute('aria-pressed',!k.enabled);},'Silenciar microfono');const h=()=>{const n=(Date.now()-t)/1e3|0;$('LL').firstChild.textContent='📞 '+a.n+' '+(n/60|0)+':'+String(n%60).padStart(2,'0');};BA('📞 '+a.n,m,BT('Cortar',CO,'','no'));a.R=setInterval(h,1000);});
  };
  const LL=async(p,n)=>{
    if(CA)return;const a=CA={p,n,e:'l',i:Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>x.toString(16).padStart(2,'0')).join('')};BA('📞 Llamando a '+n,BT('Cortar',CO,'','no'));
    try{a.m=await navigator.mediaDevices.getUserMedia(MA);}catch(e){return FL('Sin permiso de microfono');}
    if(CA!==a)return a.m.getTracks().forEach(x=>x.stop());
    a.c=SL_P1(1,s=>{a.o=s;M.senal(p,{t:'o',i:a.i,s});},p,{s:a.m});UN(a);
    a.R=setInterval(()=>{if(a.o&&a.e==='l')M.senal(p,{t:'o',i:a.i,s:a.o});},4000);a.T=setTimeout(()=>{if(CA===a){M.senal(p,{t:'x',i:a.i});FL('No contesta');}},45000);
  };
  const AT=async()=>{
    const a=CA;SU(0);a.e='w';clearTimeout(a.T);BA('📞 Conectando con '+a.n,BT('Cortar',CO,'','no'));
    try{a.m=await navigator.mediaDevices.getUserMedia(MA);}catch(e){M.senal(a.p,{t:'n',i:a.i});return FL('Sin permiso de microfono');}
    if(CA!==a)return a.m.getTracks().forEach(x=>x.stop());
    a.c=SL_P1(0,s=>M.senal(a.p,{t:'a',i:a.i,s}),a.p,{s:a.m});UN(a);a.c.signal(a.o);a.T=setTimeout(()=>{if(CA===a)FL('No se pudo conectar. Proba con un audio 🎤');},25000);
  };
  const VI=new Set();
  const llamada=(p,d)=>{
    const a=CA,s=d.s;if(typeof d.i!=='string'||!/^[0-9a-f]{12}$/.test(d.i))return;
    if(d.t==='o'){
      if(a&&a.p===p&&a.i===d.i||VI.has(d.i)||s?.type!=='offer'||typeof s.sdp!=='string'||s.sdp.length>20000)return;
      if(a||M.LL)return M.senal(p,{t:'n',i:d.i,b:1});
      VI.add(d.i);const n=M.VJ?.p===p?M.VJ.n:M.CO[p].n,b=CA={p,n,e:'r',i:d.i,o:{type:'offer',sdp:s.sdp}};SU(20);BA('📞 '+n+' te llama',BT('Atender',AT,'','si'),BT('Rechazar',CO,'','no'));b.T=setTimeout(()=>{if(CA===b)FL('Llamada perdida de '+n);},46000);return;
    }
    if(!a||a.p!==p||a.i!==d.i)return;
    if(d.t==='a'&&a.e==='l'&&s?.type==='answer'&&typeof s.sdp==='string'){a.e='w';clearInterval(a.R);clearTimeout(a.T);a.c.signal({type:'answer',sdp:s.sdp});BA('📞 Conectando con '+a.n,BT('Cortar',CO,'','no'));a.T=setTimeout(()=>{if(CA===a)FL('No se pudo conectar. Proba con un audio 🎤');},20000);}
    else if(d.t==='n')FL(d.b?'Esta ocupado':'No puede atender');
    else if(d.t==='x')FL('Llamada terminada');
  };
  return{abre,pinta:DI,llamada,abierto:()=>D.hidden?null:CU?.p,cierra:()=>{if(CU)CE();}};
}
