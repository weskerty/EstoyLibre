/*! Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT */
export const D=document,$=i=>D.getElementById(i);
export const E=(t,p,...c)=>{const e=Object.assign(D.createElement(t),p);e.append(...c.flat().filter(x=>x!=null&&x!==false));return e;};
export const BT=(x,f,a,c)=>{const b=E('button',{type:'button',textContent:x,onclick:f,className:c||''});if(a)b.setAttribute('aria-label',a);return b;};
export const IB=(i,x,f,c)=>{const b=E('button',{type:'button',onclick:f,className:'IB '+(c||'')},E('span',{textContent:i}),E('small',{textContent:x}));b.setAttribute('aria-label',x);return b;};
export const CD=(...x)=>E('div',{className:'CD'},...x);
export const H=x=>E('h2',{textContent:x}),T=(x,c)=>E('p',{textContent:x,className:c||''}),R=(...x)=>E('div',{className:'R'},...x);
const PL=[];
export const AB=f=>{PL.push(f);history.pushState({n:PL.length},'');},CE=()=>history.back(),CT=()=>PL.length?history.go(-PL.length):0;
if(history.state?.n)history.replaceState(null,'');
addEventListener('popstate',()=>{const n=history.state?.n||0;while(PL.length>n)PL.pop()();});
export function OV(t,c,x){
  const d=E('div',{className:'OV'},E('header',{},BT('←',CE,'Atras'),E('b',{textContent:t}),x),c);D.body.append(d);AB(()=>{d.remove();d.fin?.();});return d;
}
let ts=0;
export const SY=x=>{const a=$('AV');a.textContent=x;a.hidden=!x;clearTimeout(ts);ts=setTimeout(()=>{a.hidden=true;},5000);};
