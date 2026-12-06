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
 function select(id,label,options,value,change){
  const s=document.createElement('select');s.id=id;s.setAttribute('aria-label',label);s.title=label;
  for(const [k,v] of options)s.add(new Option(v,k));
  const field=document.createElement('span');field.className='pref-field';
  const mark=document.createElementNS('http://www.w3.org/2000/svg','svg');
  mark.setAttribute('viewBox','0 0 24 24');mark.setAttribute('aria-hidden','true');mark.classList.add('pref-symbol');
  const themeIcons={
   system:'<rect x="3" y="4.5" width="18" height="12.5" rx="2"/><path d="M12 17v3m-4 0h8"/>',
   light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
   dark:'<path d="M20.3 15A8.6 8.6 0 0 1 9 3.7 8.6 8.6 0 1 0 20.3 15Z"/>'
  };
  const globe='<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="3.6" ry="9"/><path d="M3 12h18"/>';
  const refresh=()=>{mark.innerHTML=id==='theme-select'?(themeIcons[s.value]??themeIcons.system):globe;};
  s.value=value;refresh();s.addEventListener('change',()=>{refresh();change(s.value);});
  field.append(mark,s);controls.append(field);
 }
 const mode=document.documentElement.dataset.theme??'system';
 select('theme-select',words.theme,[['system',loc('Hệ thống','System','跟随系统')],['light',loc('Sáng','Light','浅色')],['dark',loc('Tối','Dark','深色')]],mode,v=>{
  if(v==='system')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=v;
  save(settings.theme,v);
 });
 select('language-select',words.language,[['vi','VI'],['en','EN'],['zh','中文']],lang,v=>{
  save(settings.language,v);const next=isDocs?docsURL(v):homeURL(v);next.hash=location.hash;location.assign(next);
 });
 const brand=document.querySelector('.brand');if(brand)brand.href=homeURL();
}
export function localizeGallery(){
 if(isDocs)return;
 const set=(s,v)=>{const e=document.querySelector(s);if(e)e.textContent=v;};
 set('.skip',words.skip);document.querySelector('.nav nav').setAttribute('aria-label',words.navigation);
 const links=[...document.querySelectorAll('.nav nav a')];links[0].textContent=words.library;links[0].href=homeURL();links[1].textContent=words.docs;links[1].href=docsURL();
 const title=document.querySelector('#title');title.replaceChildren(loc('Icon 3D','3D icons','3D 图标'),document.createElement('br'),loc('của TamCon','by TamCon','TamCon 出品'));
 set('.summary',loc('Từ chiếc bình nước đến những đồ vật quen thuộc. Hai phong cách, cùng một thư viện cho web.','From a water bottle to everyday objects. Two styles in one library for the web.','从水瓶到日常用品。两种风格，一个面向网页的图标库。'));
 set('.hero .main',loc('Khám phá icon','Explore icons','浏览图标'));set('.hero .subtle',loc('Xem tài liệu','Read the docs','查看文档'));document.querySelector('.hero .subtle').href=docsURL();
 set('.specimen figcaption span',loc('Một icon, hai phong cách','One icon, two styles','同一图标，两种风格'));
 document.querySelector('.clay-sample img').alt=loc('Bình nước Clay','Clay water bottle','Clay 风格水瓶');document.querySelector('.pastel-sample img').alt=loc('Bình nước Soft Pastel','Soft Pastel water bottle','Soft Pastel 风格水瓶');
 set('#library-title',loc('Thư viện icon','Icon library','图标库'));set('.library-top p',loc('Chọn một icon để tải ảnh hoặc lấy mã.','Pick an icon to download the image or copy its code.','选择图标即可下载图片或复制代码。'));
 const search=document.querySelector('#search');search.placeholder=loc('Tìm icon…','Search icons…','搜索图标…');search.setAttribute('aria-label',loc('Tìm icon','Search icons','搜索图标'));
 set('[data-filter=""]',loc('Tất cả','All','全部'));document.querySelector('.filters .segmented').setAttribute('aria-label',loc('Lọc theo phong cách','Filter by style','按风格筛选'));
 set('#empty',loc('Không tìm thấy icon. Thử từ khóa khác hoặc chọn “Tất cả”.','No icons found. Try another search or select All.','未找到图标。请更换关键词或选择“全部”。'));
 set('#webp',loc('Tải WebP','Download WebP','下载 WebP'));set('#png',loc('Tải PNG gốc','Download original PNG','下载原始 PNG'));set('.copy',words.copy);
 document.querySelector('#variants').setAttribute('aria-label',loc('Chọn phong cách','Choose a style','选择风格'));
 document.querySelector('#formats').setAttribute('aria-label',loc('Định dạng mã','Code format','代码格式'));
 document.querySelector('.close').setAttribute('aria-label',words.close);
 const license=document.querySelector('.footer a');license.textContent=words.license;license.href=new URL('#license',docsURL());
}
