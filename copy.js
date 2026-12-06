import {words} from './locale.js';
const paths={
 idle:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 5a1 1 0 0 0-1-1H6a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1"/>',
 copied:'<path d="m5 12 4 4L19 6"/>',
 selected:'<path d="M5 4h4M5 4v4m14-4h-4m4 0v4M5 20h4m-4 0v-4m14 4h-4m4 0v-4M9 10h6m-6 4h6"/>'
};
export function setupCopy(){
 for(const b of document.querySelectorAll('[data-copy]')){
  let timer;
  const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
  icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');
  const label=document.createElement('span');b.replaceChildren(icon,label);
  function show(state,text){b.dataset.state=state;icon.innerHTML=paths[state];label.textContent=text}
  show('idle',words.copy);
  b.addEventListener('click',async()=>{
   const el=document.getElementById(b.dataset.copy);if(!el)return;
   try{if(!navigator.clipboard?.writeText)throw Error('No clipboard');await navigator.clipboard.writeText(el.textContent);show('copied',words.copied);}
   catch{const r=document.createRange();r.selectNodeContents(el);window.getSelection().removeAllRanges();window.getSelection().addRange(r);show('selected',words.selected);}
   const status=document.querySelector('#copy-status');if(status)status.textContent=label.textContent;
   clearTimeout(timer);timer=setTimeout(()=>show('idle',words.copy),2000);
  });
 }
}
