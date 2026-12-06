import cards from './assets/catalog.js';import {setupCopy} from './copy.js';
const q=s=>document.querySelector(s), el=(tag,t='')=>Object.assign(document.createElement(tag),{textContent:t});
const imgPath=(id,style)=>`./assets/${style}/${id}.webp`;
const styles={'clay':'Clay','soft-pastel':'Soft Pastel'};
const choices=x=>[...(x.clay?['clay']:[]),...(x.pastel?['soft-pastel']:[])];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replaceAll('đ','d').replaceAll('-',' ');
const dialog=q('#detail'), grid=q('#grid'), input=q('#search'), count=q('#count'), group=q('#variants');
let mode='',format='react',choice='',active=null;
const bind=(key,fn)=>document.querySelectorAll(`[data-${key}]`).forEach(b=>b.addEventListener('click',()=>{press(key,b.dataset[key]);fn(b.dataset[key])}));
function press(key,val){document.querySelectorAll(`[data-${key}]`).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===val)));}
function render(){
 const terms=norm(input.value).trim().split(/\s+/).filter(Boolean);
 const list=cards.filter(x=>(!mode||choices(x).includes(mode))&&terms.every(t=>norm(x.id+' '+x.label).includes(t)));
 grid.replaceChildren(...list.map((x,i)=>{
  const variant=mode||choices(x)[0], b=el('button'), art=el('span'), label=el('span'), im=new Image(384,384);
  b.type='button';b.className='tile';b.setAttribute('aria-label','Xem '+x.label);
  art.className='tile-art'+(variant==='soft-pastel'?' is-pastel':'');
  im.src=imgPath(x.id,variant);im.alt='';im.loading=i<12?'eager':'lazy';im.decoding='async';
  label.className='tile-label';label.append(el('code',x.id));if(x.clay&&x.pastel&&!mode)label.append(el('small','2 kiểu'));
  art.append(im);b.append(art,label);b.addEventListener('click',()=>show(x,variant));return b;
 }));
 count.value=list.length+' icon';q('#empty').hidden=!!list.length;
}
function code(){
 if(!active)return;
 const {id,label}=active, url=new URL(imgPath(id,choice),location.href).href;
 q('#snippet').textContent={
  react:`import { Icon } from 'tamcon-3d-icons/react';\n\n<Icon name="${id}" variant="${choice}" size={48} />`,
  js:`import { iconUrl } from 'tamcon-3d-icons';\n\nconst img = new Image(48, 48);\nimg.src = iconUrl('${id}', { variant: '${choice}' });\nimg.alt = ${JSON.stringify(label)};\ndocument.body.append(img);`,
  html:`<img src="${url}"\n     width="48" height="48" alt=${JSON.stringify(label)}>`
 }[format];
}
function show(x,v){
 active=x;choice=v;q('#detail-name').textContent=x.label;q('#detail-id').textContent=x.id;
 group.replaceChildren(...choices(x).map(s=>{const b=el('button',styles[s]);b.type='button';b.dataset.variant=s;b.addEventListener('click',()=>{choice=s;update()});return b;}));
 update();dialog.showModal();
}
function update(){
 const {id,label}=active;const src=imgPath(id,choice), im=q('#detail-img'), png=q('#png'), webp=q('#webp');
 im.src=src;im.alt=label+' · '+styles[choice];im.parentElement.classList.toggle('is-pastel',choice==='soft-pastel');
 webp.href=src;webp.download=`${id}-${choice}.webp`;
 png.hidden=choice!=='clay';if(!png.hidden){png.href='./icons/'+id+'.png';png.download=id+'.png';}
 press('variant',choice);code();
}
bind('filter',x=>{mode=x;render()});bind('format',x=>{format=x;code()});
input.addEventListener('input',render);
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
setupCopy();render();