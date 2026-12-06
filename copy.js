export function setupCopy(){
 for(const b of document.querySelectorAll('[data-copy]')){
  let timer; const label=b.textContent;
  b.addEventListener('click',async()=>{
   const el=document.getElementById(b.dataset.copy);if(!el)return;
   try{if(!navigator.clipboard?.writeText)throw Error('No clipboard');await navigator.clipboard.writeText(el.textContent);b.textContent='Đã sao chép';}
   catch{const r=document.createRange();r.selectNodeContents(el);window.getSelection().removeAllRanges();window.getSelection().addRange(r);b.textContent='Đã chọn mã';}
   const status=document.querySelector('#copy-status');if(status)status.textContent=b.textContent;
   clearTimeout(timer);timer=setTimeout(()=>{b.textContent=label},1500);
  });
 }
}