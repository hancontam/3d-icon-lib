import {loc,localizeGallery,mountPreferences,showcaseURL} from './locale.js';
import cards from './assets/catalog.js';
const zh={"water-bottle":"水瓶","water-glass":"水杯","coffee-mug":"咖啡杯","open-book":"打开的书","pencil":"铅笔","potted-plant":"盆栽","headphones":"耳机","smartphone":"手机","alarm-clock":"闹钟","backpack":"背包","heart":"爱心","star":"星星","banana":"香蕉","ice-cream":"冰淇淋","donut":"甜甜圈","laptop":"笔记本电脑","camera":"相机","game-controller":"游戏手柄","light-bulb":"灯泡","graduation-cap":"学士帽","house":"房子","key":"钥匙","umbrella":"雨伞","desk-lamp":"台灯","calendar":"日历","sun":"太阳","cloud":"云朵","moon":"月亮","flower":"花","bell":"铃铛","teapot":"茶壶","cupcake":"纸杯蛋糕","pizza":"披萨","apple":"苹果","orange":"橙子","croissant":"牛角面包","scissors":"剪刀","paper-plane":"纸飞机","music-note":"音符","gift":"礼物","envelope":"信封","cat":"猫","rocket":"火箭","rainbow":"彩虹","snowflake":"雪花","lightning":"闪电","sofa":"沙发","crown":"皇冠","battery":"电池","chat":"聊天","check":"完成","droplet":"水滴","flame":"火焰","folder":"文件夹","lock":"锁","search":"搜索","settings":"设置","shopping-bag":"购物袋","timer":"计时器","leaf":"叶子"};
const en=x=>x.id.replaceAll('-',' ').replace(/^./, c=>c.toUpperCase());
const name=x=>loc(x.label,en(x),zh[x.id]??en(x));import {setupCopy} from './copy.js';
const q=s=>document.querySelector(s), el=(tag,t='')=>Object.assign(document.createElement(tag),{textContent:t});
const imgPath=(id,style)=>new URL('./assets/'+style+'/'+id+'.webp',import.meta.url).href;
// Soft Pastel assets in the published npm 0.1.0 tarball.
const npmPastel010=new Set('battery bell calendar camera chat check cloud coffee-mug droplet envelope flame folder heart house leaf lock moon music-note search settings shopping-bag sun timer water-bottle'.split(' '));
const styles={'clay':'Clay','soft-pastel':'Soft Pastel'};
const choices=x=>[...(x.clay?['clay']:[]),...(x.pastel?['soft-pastel']:[])];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replaceAll('đ','d').replaceAll('-',' ');
const dialog=q('#detail'), grid=q('#grid'), input=q('#search'), count=q('#count'), group=q('#variants');
let mode='',format='react',preferredFormat='react',choice='',active=null;
const bind=(key,fn)=>document.querySelectorAll(`[data-${key}]`).forEach(b=>b.addEventListener('click',()=>{press(key,b.dataset[key]);fn(b.dataset[key])}));
function press(key,val){document.querySelectorAll(`[data-${key}]`).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===val)));}
function render(){
 const terms=norm(input.value).trim().split(/\s+/).filter(Boolean);
 const list=cards.filter(x=>(!mode||choices(x).includes(mode))&&terms.every(t=>norm(x.id+' '+x.label+' '+en(x)+' '+(zh[x.id]??'')).includes(t)));
 grid.replaceChildren(...list.map((x,i)=>{
  const variant=mode||choices(x)[0], b=el('button'), art=el('span'), label=el('span'), im=new Image(384,384);
  b.type='button';b.className='tile';b.setAttribute('aria-label',loc('Xem ','View ','查看 ')+name(x));
  art.className='tile-art'+(variant==='soft-pastel'?' is-pastel':'');
  im.src=imgPath(x.id,variant);im.alt='';im.loading=i<12?'eager':'lazy';im.decoding='async';
  label.className='tile-label';label.append(el('code',x.id));if(x.clay&&x.pastel&&!mode)label.append(el('small',loc('2 kiểu','2 styles','两种风格')));
  art.append(im);b.append(art,label);b.addEventListener('click',()=>show(x,variant));return b;
 }));
 count.value=loc(list.length+' icon',list.length+(list.length===1?' icon':' icons'),list.length+' 个图标');q('#empty').hidden=!!list.length;
}
function code(){
 if(!active)return;
 const {id}=active, label=name(active), url=new URL(imgPath(id,choice),location.href).href;
 q('#snippet').textContent={
  react:`import { Icon } from 'tamcon-3d-icons/react';\n\n<Icon name="${id}" variant="${choice}" size={48} />`,
  js:`import { iconUrl } from 'tamcon-3d-icons';\n\nconst img = new Image(48, 48);\nimg.src = iconUrl('${id}', { variant: '${choice}' });\nimg.alt = ${JSON.stringify(label)};\ndocument.body.append(img);`,
  html:`<img src="${url}"\n     width="48" height="48" alt=${JSON.stringify(label)}>`
 }[format];
}
function show(x,v){
 active=x;choice=v;q('#detail-name').textContent=name(x);q('#detail-id').textContent=x.id;
 group.replaceChildren(...choices(x).map(s=>{const b=el('button',styles[s]);b.type='button';b.dataset.variant=s;b.addEventListener('click',()=>{choice=s;update()});return b;}));
 update();dialog.showModal();
}
function update(){
 const {id}=active,label=name(active);const src=imgPath(id,choice), im=q('#detail-img'), png=q('#png'), webp=q('#webp');
 im.src=src;im.alt=label+' · '+styles[choice];im.parentElement.classList.toggle('is-pastel',choice==='soft-pastel');
 webp.href=src;webp.download=`${id}-${choice}.webp`;
 png.hidden=choice!=='clay';if(!png.hidden){png.href=new URL('./assets/clay-transparent/'+id+'.png',import.meta.url);png.download=id+'-clay.png';}
 const onNpm=choice==='soft-pastel'&&npmPastel010.has(id);
 const notice=q('#variant-availability');notice.hidden=onNpm;
 notice.textContent=choice==='clay'
  ?loc('Clay nền trong suốt chưa có trong npm 0.1.0. Tải ảnh hoặc dùng HTML.','Transparent Clay is not included in npm 0.1.0. Download the image or use HTML.','透明背景的 Clay 尚未包含在 npm 0.1.0 中。可下载图片或使用 HTML。')
  :loc('Biến thể này có trên web, chưa có trong npm 0.1.0. Tải WebP hoặc dùng HTML.','This variant is on the web, not in npm 0.1.0. Download the WebP or use HTML.','该变体已在网站提供，尚未进入 npm 0.1.0。请下载 WebP 或使用 HTML。');
 for(const tab of q('#formats').querySelectorAll('[data-format]'))tab.hidden=!onNpm&&tab.dataset.format!=='html';
 format=onNpm?preferredFormat:'html';press('format',format);press('variant',choice);code();
}
if(grid){
 bind('filter',x=>{mode=x;render()});
 input.addEventListener('input',render);
}
bind('format',x=>{format=x;if(q('#variant-availability').hidden)preferredFormat=x;code()});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
localizeGallery();mountPreferences();setupCopy();
if(grid){
 render();
 if(['#lookbook','#use-cases'].includes(location.hash)){
   const next=showcaseURL();next.hash=location.hash;location.replace(next);
 }
}
export function openIcon(id,style){
 const card=cards.find(x=>x.id===id);
 if(card&&choices(card).includes(style))show(card,style);
}
