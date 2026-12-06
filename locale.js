const settings={language:'tamcon-language',theme:'tamcon-theme'};
const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const root=new URL('./',import.meta.url);
const routes={vi:'docs/',en:'docs/en/',zh:'docs/zh/'};
const isDocs=document.documentElement.hasAttribute('data-docs');
const map={vi:'vi',en:'en','zh-Hans':'zh'};
const wanted=new URL(location.href).searchParams.get('lang')??read(settings.language);
export const lang=isDocs?(map[document.documentElement.lang]??'vi'):(['vi','en','zh'].includes(wanted)?wanted:'vi');
document.documentElement.lang=lang==='zh'?'zh-Hans':lang;
if(isDocs)save(settings.language,lang);
export const loc=(vi,en,zh)=>({vi,en,zh})[lang];
export const homeURL=(l=lang)=>{const u=new URL(root);if(l!=='vi')u.searchParams.set('lang',l);else u.searchParams.set('lang','vi');return u;};
export const showcaseURL=(l=lang)=>new URL('showcase/'+homeURL(l).search,root);
const isShowcase=location.pathname===showcaseURL().pathname||location.pathname===new URL('showcase/index.html',root).pathname;
export const docsURL=(l=lang)=>new URL(routes[l],root);
export const words={
 skip:loc('Đến nội dung','Skip to content','跳转到正文'),navigation:loc('Điều hướng','Navigation','导航'),
 library:loc('Bộ icon','Icons','图标'),docs:loc('Tài liệu','Docs','文档'),license:loc('Giấy phép','License','许可'),
 theme:loc('Giao diện','Theme','主题'),language:loc('Ngôn ngữ','Language','语言'),
 copy:loc('Sao chép','Copy','复制'),copied:loc('Đã sao chép','Copied','已复制'),selected:loc('Đã chọn mã','Code selected','已选中代码'),
 close:loc('Đóng','Close','关闭')
};
export function mountPreferences(){
 const nav=document.querySelector('.nav nav');if(!nav)return;
 const side=document.createElement('div');side.className='nav-right';nav.before(side);side.append(nav);
 const controls=document.createElement('div');controls.className='prefs';side.append(controls);
 let active;
 function select(id,label,options,value,change){
  const field=document.createElement('div');field.className='pref-field';
  const trigger=document.createElement('button');trigger.id=id;trigger.type='button';trigger.className='pref-trigger';
  trigger.setAttribute('aria-haspopup','menu');trigger.setAttribute('aria-controls',id+'-menu');
  const menu=document.createElement('div');menu.id=id+'-menu';menu.className='pref-menu';menu.hidden=true;
  menu.setAttribute('role','menu');menu.setAttribute('aria-label',label);
  const shapes={
   system:'<rect x="3" y="4.5" width="18" height="12.5" rx="2"/><path d="M12 17v3m-4 0h8"/>',
   light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
   dark:'<path d="M20.3 15A8.6 8.6 0 0 1 9 3.7 8.6 8.6 0 1 0 20.3 15Z"/>',
   globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="3.6" ry="9"/><path d="M3 12h18"/>',
   chevron:'<path d="m6 9 6 6 6-6"/>',tick:'<path d="m5 12 4 4L19 6"/>'
  };
  function icon(kind,cls){
   const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
   s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.classList.add(cls);
   s.innerHTML=shapes[kind];return s;
  }
  const marker=icon('globe','pref-symbol'), text=document.createElement('span');
  trigger.append(marker,text,icon('chevron','pref-chevron'));
  const items=options.map(([key,title,short,language])=>{
   const item=document.createElement('button');item.type='button';item.tabIndex=-1;
   item.dataset.value=key;item.setAttribute('role','menuitemradio');
   if(language)item.lang=language;
   const word=document.createElement('span');word.textContent=title;
   item.append(word,icon('tick','pref-tick'));
   item.addEventListener('click',()=>{
    const changed=value!==key;value=key;update();close(true);if(changed)change(value);
   });
   return item;
  });
  const state={field,close};
  function update(){
   const [key,title,short]=options.find(o=>o[0]===value)??options[0];value=key;
   marker.innerHTML=shapes[id==='theme-select'?key:'globe'];
   text.textContent=short??title;trigger.setAttribute('aria-label',label+': '+title);
   for(const item of items)item.setAttribute('aria-checked',String(item.dataset.value===key));
  }
  function close(restore=false){
   if(menu.hidden)return;
   menu.hidden=true;trigger.setAttribute('aria-expanded','false');
   if(active===state)active=null;
   if(restore)trigger.focus({preventScroll:true});
  }
  function open(i=items.findIndex(item=>item.dataset.value===value)){
   if(active!==state)active?.close();
   active=state;menu.hidden=false;trigger.setAttribute('aria-expanded','true');items[i].focus({preventScroll:true});
  }
  trigger.setAttribute('aria-expanded','false');
  trigger.addEventListener('click',()=>menu.hidden?open():close(true));
  trigger.addEventListener('keydown',e=>{
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open(e.key==='ArrowDown'?0:items.length-1);}
  });
  menu.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true);return;}
   if(e.key==='Tab'){close(true);return;}
   const i=items.indexOf(document.activeElement);
   const next={ArrowDown:(i+1)%items.length,ArrowUp:(i+items.length-1)%items.length,Home:0,End:items.length-1}[e.key];
   if(typeof next==='number'){e.preventDefault();items[next].focus({preventScroll:true});}
  });
  field.addEventListener('focusout',e=>{if(!field.contains(e.relatedTarget))close();});
  menu.append(...items);field.append(trigger,menu);controls.append(field);update();
 }
 document.addEventListener('pointerdown',e=>{if(active&&!active.field.contains(e.target))active.close();});
 const mode=document.documentElement.dataset.theme??'system';
 select('theme-select',words.theme,[['system',loc('Hệ thống','System','跟随系统')],['light',loc('Sáng','Light','浅色')],['dark',loc('Tối','Dark','深色')]],mode,v=>{
  if(v==='system')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=v;
  save(settings.theme,v);
 });
 select('language-select',words.language,[['vi','Tiếng Việt','VI','vi'],['en','English','EN','en'],['zh','简体中文','中文','zh-Hans']],lang,v=>{
  save(settings.language,v);const next=isDocs?docsURL(v):isShowcase?showcaseURL(v):homeURL(v);next.hash=location.hash;location.assign(next);
 });
 const brand=document.querySelector('.brand');if(brand)brand.href=homeURL();
 for(const a of nav.querySelectorAll('[data-showcase]')){a.href=showcaseURL();a.textContent=loc('Showcase','Showcase','应用展示');}
}
export function localizeGallery(){
 if(isDocs)return;
 if(isShowcase)document.title=loc('Showcase','Showcase','应用展示')+' · TamCon 3D Icons';
 const set=(s,v)=>{const e=document.querySelector(s);if(e)e.textContent=v;};
 set('.skip',words.skip);document.querySelector('.nav nav').setAttribute('aria-label',words.navigation);
 const links=[...document.querySelectorAll('.nav nav a:not([data-showcase])')];links[0].textContent=words.library;links[0].href=homeURL();links[1].textContent=words.docs;links[1].href=docsURL();
 if(document.querySelector('#grid')){
 set('#title',loc('Icon 3D','3D icons','3D 图标'));
 set('.summary',loc('Hai phong cách: Clay và Soft Pastel. Tải ảnh hoặc lấy mã để dùng trên web.','Two styles: Clay and Soft Pastel. Download the images or copy the code for your website.','Clay 与 Soft Pastel 两种风格。下载图片或复制代码，在网页中使用。'));
 set('.hero .main',loc('Khám phá icon','Explore icons','浏览图标'));set('.hero .subtle',loc('Xem tài liệu','Read the docs','查看文档'));document.querySelector('.hero .subtle').href=docsURL();
 set('.specimen figcaption span',loc('Một icon, hai phong cách','One icon, two styles','同一图标，两种风格'));
 document.querySelector('.clay-sample img').alt=loc('Bình nước Clay','Clay water bottle','Clay 风格水瓶');document.querySelector('.pastel-sample img').alt=loc('Bình nước Soft Pastel','Soft Pastel water bottle','Soft Pastel 风格水瓶');
 set('#library-title',loc('Thư viện icon','Icon library','图标库'));set('.library-top p',loc('Chọn một icon để tải ảnh hoặc lấy mã.','Pick an icon to download the image or copy its code.','选择图标即可下载图片或复制代码。'));
 const search=document.querySelector('#search');search.placeholder=loc('Tìm icon…','Search icons…','搜索图标…');search.setAttribute('aria-label',loc('Tìm icon','Search icons','搜索图标'));
 set('[data-filter=""]',loc('Tất cả','All','全部'));document.querySelector('.filters .segmented').setAttribute('aria-label',loc('Lọc theo phong cách','Filter by style','按风格筛选'));
 set('#empty',loc('Không tìm thấy icon. Thử từ khóa khác hoặc chọn “Tất cả”.','No icons found. Try another search or select All.','未找到图标。请更换关键词或选择“全部”。'));
 }
 set('#webp',loc('Tải WebP','Download WebP','下载 WebP'));set('#png',loc('Tải PNG','Download PNG','下载 PNG'));set('.copy',words.copy);
 document.querySelector('#variants').setAttribute('aria-label',loc('Chọn phong cách','Choose a style','选择风格'));
 document.querySelector('#formats').setAttribute('aria-label',loc('Định dạng mã','Code format','代码格式'));
 document.querySelector('.close').setAttribute('aria-label',words.close);
 const license=document.querySelector('.footer a');license.textContent=words.license;license.href=new URL('#license',docsURL());
}
