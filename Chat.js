/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
import{SL_P1}from'p2p';
import{AS1,AB1,AF1}from'./Archivos.js';
import{D,$,E,BT,OV,SY}from'./Ui.js';
const RA={l:['Ya salgo','Estoy afuera','Hay trafico, llego en un rato','Donde estas?'],b:['Ya bajo','Estoy en la puerta','Voy con valija','Donde estas?']},MA={audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}};
export function CT1(M,SU,AV){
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
    if(!L.length)l.append(E('p',{className:'G',textContent:'Solo ustedes dos pueden leer esto.'}));l.scrollTop=l.scrollHeight;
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

  const au=E('audio',{autoplay:true,hidden:true});D.body.append(au);
  const BA=(t,s,...b)=>{const x=$('LL');x.hidden=!t;x.replaceChildren(E('span',{className:'AO',textContent:'📞'}),E('div',{},E('b',{textContent:t||''}),E('small',{textContent:s||''})),...b);},BS=t=>{const x=$('LL').querySelector('small');if(x&&x.textContent!==t)x.textContent=t;};
  let tx=null,tk=0;
  const TO=n=>{
    clearInterval(tk);if(!n)return tx?.suspend();
    try{tx=tx||new AudioContext();tx.resume();const f=()=>{const o=tx.createOscillator(),g=tx.createGain();o.frequency.value=425;g.gain.value=.08;o.connect(g).connect(tx.destination);o.start();o.stop(tx.currentTime+1);};f();tk=setInterval(f,4000);}catch(e){}
  };
  const FL=t=>{const a=CA;if(!a)return;CA=null;clearTimeout(a.T);clearInterval(a.R);SU(0);TO(0);a.c?.close();a.m?.getTracks().forEach(x=>x.stop());a.x?.close();au.srcObject=null;BA('');if(t)SY(t);};
  const CO=()=>{const a=CA;if(!a)return;M.senal(a.p,{t:a.e==='r'?'n':'x',i:a.i});FL('Llamada terminada');};
  const CX=()=>BT('📵',CO,'Cortar','no'),NC='No se pudo conectar. Proba con un audio 🎤';
  const MC=async a=>{
    try{a.m=await navigator.mediaDevices.getUserMedia(MA);}catch(e){a.mu=1;a.x=new AudioContext();a.m=a.x.createMediaStreamDestination().stream;}
    if(CA===a)return 1;a.m.getTracks().forEach(x=>x.stop());a.x?.close();
  };
  const NV=async a=>{
    const L=[...(await a.c.pc.getStats()).values()],i=L.find(s=>s.type==='inbound-rtp'&&s.kind==='audio'),o=L.find(s=>s.type==='media-source'&&s.kind==='audio'),t=Date.now(),n=(t-a.t)/1e3|0;if(CA!==a)return;
    if(i&&i.packetsReceived!==a.by){a.by=i.packetsReceived;a.bt=t;}if(a.mu||!o||o.audioLevel>0||a.q)a.mt=t;
    a.ni.style.setProperty('--n',Math.min(1,Math.sqrt(o?.audioLevel||0)*1.6));a.su.style.setProperty('--n',Math.min(1,Math.sqrt(i?.audioLevel||0)*1.6));
    BS((n/60|0)+':'+String(n%60).padStart(2,'0')+(t-a.bt>5e3?' · no llega su voz':a.mu?' · sin microfono: solo escuchas':t-a.mt>8e3?' · tu microfono no capta nada':''));
  };
  const UN=a=>{
    a.c.on('stream',s=>{au.srcObject=s;const f=()=>au.play().then(()=>{$('LS1')?.remove();},()=>{if(CA===a&&!$('LS1'))$('LL').append(Object.assign(BT('🔊 Escuchar',f,'','si'),{id:'LS1'}));});f();});
    a.c.on('close',()=>{if(CA===a)FL(a.e==='c'?'Llamada terminada':NC);});
    a.c.on('open',()=>{
      if(CA!==a)return;a.e='c';clearTimeout(a.T);clearInterval(a.R);SU(0);TO(0);a.t=a.bt=a.mt=Date.now();a.ni=E('i',{className:'NV',title:'Tu voz'});a.su=E('i',{className:'NV',title:'Su voz'});
      const m=BT('🎤',()=>{a.q=!a.q;a.m.getAudioTracks()[0].enabled=!a.q;m.firstChild.data=a.q?'🔇':'🎤';m.setAttribute('aria-pressed',a.q);},'Silenciar microfono');m.append(a.ni);
      BA(a.n,'0:00',E('span',{className:'VO'},'🔊',a.su),a.mu?null:m,CX());a.R=setInterval(()=>NV(a).catch(()=>{}),400);
    });
  };
  const LL=async(p,n)=>{
    if(CA)return;const a=CA={p,n,e:'l',i:Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>x.toString(16).padStart(2,'0')).join('')};BA(n,'Llamando...',CX());
    if(!await MC(a))return;
    const S=()=>M.senal(p,{t:'o',i:a.i,s:{type:'offer',sdp:a.c.pc.localDescription.sdp}});let k=0;
    a.c=SL_P1(1,()=>{a.o=1;S();},p,{s:a.m});UN(a);
    a.R=setInterval(()=>{if(!a.o||a.e!=='l')return;S();if(++k===3&&!a.so)BS('Su telefono no responde, seguimos intentando');},4000);a.T=setTimeout(()=>{if(CA===a){M.senal(p,{t:'x',i:a.i});FL('No contesta');}},45000);
  };
  const AT=async()=>{
    const a=CA;SU(0);a.e='w';clearTimeout(a.T);BA(a.n,'Conectando...',CX());
    if(!await MC(a))return;
    a.c=SL_P1(0,s=>{a.an=s;M.senal(a.p,{t:'a',i:a.i,s});},a.p,{s:a.m});UN(a);a.c.signal(a.o);a.T=setTimeout(()=>{if(CA===a)FL(NC);},25000);
  };
  const VI=new Set();
  const llamada=(p,d)=>{
    const a=CA,s=d.s;if(typeof d.i!=='string'||!/^[0-9a-f]{12}$/.test(d.i))return;
    if(d.t==='o'){
      if(s?.type!=='offer'||typeof s.sdp!=='string'||s.sdp.length>20000)return;const o={type:'offer',sdp:s.sdp};
      if(a&&a.p===p&&a.i===d.i){if(a.e==='r'){a.o=o;M.senal(p,{t:'s',i:d.i});}else if(a.e==='w'&&a.an)M.senal(p,{t:'a',i:a.i,s:a.an});return;}
      if(VI.has(d.i))return;
      if(a||M.LL)return M.senal(p,{t:'n',i:d.i,b:1});
      VI.add(d.i);const n=M.VJ?.p===p?M.VJ.n:M.CO[p].n,b=CA={p,n,e:'r',i:d.i,o};M.senal(p,{t:'s',i:d.i});SU(20);AV('📞 '+n+' te llama');BA(n,'te llama',BT('📞 Atender',AT,'','si'),BT('Rechazar',CO,'','no'));b.T=setTimeout(()=>{if(CA===b)FL('Llamada perdida de '+n);},46000);return;
    }
    if(!a||a.p!==p||a.i!==d.i)return;
    if(d.t==='s'&&a.e==='l'&&!a.so){a.so=1;BS('Sonando en su telefono');TO(1);}
    else if(d.t==='a'&&a.e==='l'&&s?.type==='answer'&&typeof s.sdp==='string'){a.e='w';clearInterval(a.R);clearTimeout(a.T);TO(0);BS('Conectando...');a.c.signal({type:'answer',sdp:s.sdp});a.T=setTimeout(()=>{if(CA===a)FL(NC);},20000);}
    else if(d.t==='n')FL(d.g?'Todavia no puede recibir tus llamadas: mandale un mensaje':d.b?'Esta ocupado':'No puede atender');
    else if(d.t==='x')FL('Llamada terminada');
  };
  return{abre,llama:self.RTCPeerConnection&&navigator.mediaDevices?LL:null,pinta:DI,llamada,abierto:()=>D.hidden?null:CU?.p,corta:CO};
}
