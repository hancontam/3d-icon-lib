import {homeURL,loc} from './locale.js';

const l=loc;
const artPath=(variant,name)=>new URL('./assets/'+variant+'/'+name+'.webp',import.meta.url).href;
const icon=(name,size)=>'<img class="look-icon" width="'+size+'" height="'+size+'" data-art="'+name+'" src="'+artPath('clay',name)+'" alt="">';
const caption=(title,note,id)=>'<figcaption><div><h3>'+title+'</h3><p>'+note+'</p></div><button type="button" class="button subtle look-link" data-look-icon="'+id+'">'+l('Xem icon','View icon','查看图标')+'</button></figcaption>';
const use=(key,stage,cap)=>'<figure class="look-case look-'+key+'"><div class="look-stage">'+stage+'</div>'+cap+'</figure>';
const bottle=()=>icon('water-bottle',196);
const inline=(name,label)=>'<span>'+icon(name,24)+label+'</span>';
const app=(name,label)=>'<div><button type="button" data-launch="'+name+'" aria-pressed="false">'+icon(name,43)+'</button><small>'+label+'</small></div>';
const title=l('Đặt icon vào đúng chỗ.','See the icons in use.','让图标融入界面。');

export function mountLookbook(showIcon){
 const book=document.querySelector('#lookbook');
 if(!book)return;
 book.querySelector('#look-title').textContent=title;
 book.querySelector('#look-intro').textContent=l('Hai phong cách 3D, từ màn hình ứng dụng đến những chi tiết nhỏ trong một dòng chữ. Đổi kiểu để so ngay trên cùng một giao diện.','Two 3D styles, from full app screens to the small details beside a label. Switch styles to compare them in the same interface.','两种 3D 风格，从应用界面到文字旁的小细节。切换风格，即可在同一界面中比较。');
 const library=homeURL();library.hash='library';book.querySelector('.look-browse').href=library;
 book.querySelector('.look-browse').textContent=l('Xem bộ icon','Browse icons','浏览图标');
 book.querySelector('.look-demos').textContent=l('Xem các ứng dụng','Explore use cases','查看使用场景');
 book.querySelector('#look-cases-title').textContent=l('Một bộ, nhiều cách dùng','One set, many uses','一套图标，多种用法');
 book.querySelector('.look-style').setAttribute('aria-label',l('Phong cách trong lookbook','Lookbook style','预览风格'));
 book.querySelector('#look-lead').innerHTML=use('wellness',
 '<div class="look-device"><div class="water-top">'+icon('droplet',23)+'<b>'+l('Uống nước','Hydrate','喝水')+'</b></div><div class="water-content">'+bottle()+'<div><span>'+l('Mục tiêu hôm nay','Today’s goal','今日目标')+'</span><strong id="look-water-count" aria-live="polite">1.250 / 2.000 ml</strong><progress id="look-water-progress" value="1250" max="2000" aria-label="'+l('Tiến độ uống nước','Hydration progress','饮水进度')+'"></progress><button type="button" id="look-water-add">'+l('+ 250 ml','+ 250 ml','+ 250 毫升')+'</button></div></div></div>',
 caption(l('Thẻ theo dõi thói quen','Habit tracker','习惯追踪卡片'),l('Icon lớn dẫn mắt về mục tiêu.','A hero icon draws attention to the goal.','大图标引导视线关注目标。'),'water-bottle'));
 book.querySelector('#look-examples').innerHTML=[
 use('workspace','<div class="look-empty"><div class="look-ui-tab">'+icon('folder',20)+l('Không gian làm việc','Workspace','工作区')+'</div><div class="look-empty-body">'+icon('folder',104)+'<strong>'+l('Chưa có dự án nào','No projects yet','暂无项目')+'</strong><small>'+l('Dự án mới sẽ hiện ở đây.','New projects will appear here.','新项目将在此处显示。')+'</small></div></div>',caption(l('Màn hình trống','Empty state','空状态'),l('Cho người dùng biết điều gì sẽ xuất hiện ở đây.','Show what will go here before there is content.','在还没有内容时，告诉用户这里会显示什么。'),'folder')),
 use('store','<div class="look-storefront">'+icon('gift',123)+'<div><span>'+l('Quà cuối tuần','Weekend picks','周末好礼')+'</span><strong>'+l('Gói quà miễn phí','Free gift wrapping','免费礼品包装')+'</strong></div></div>',caption(l('Banner cửa hàng','Store banner','商店横幅'),l('Một hình thay cho cả đoạn mô tả.','One image sets the tone for the offer.','一张图就能传达优惠主题。'),'gift')),
 use('launcher','<div class="look-launcher">'+app('water-bottle',l('Uống nước','Hydrate','喝水'))+app('camera',l('Kho ảnh','Photos','照片'))+app('moon',l('Giấc ngủ','Sleep','睡眠'))+'</div><div class="look-browser"><span>'+icon('camera',16)+'<small aria-live="polite">'+l('Kho ảnh','Photos','照片')+'</small></span><span aria-hidden="true">＋</span></div>',caption(l('Icon ứng dụng & favicon','App icons & favicons','应用图标与网站图标'),l('Chọn một ứng dụng để thử favicon trên tab thật.','Pick an app to try its favicon in your browser tab.','选择应用，在浏览器标签页上查看它的网站图标。'),'camera')),
 use('editor','<div class="look-panel"><strong>'+l('Tùy chọn','Quick settings','快捷设置')+'</strong><div class="look-toolbar">'+inline('house',l('Trang chủ','Home','首页'))+inline('bell',l('Thông báo','Alerts','通知'))+inline('heart',l('Yêu thích','Saved','收藏'))+'</div><div class="look-inline"><span>'+l('Cỡ icon','Icon size','图标尺寸')+'</span>'+[16,24,32,48].map(n=>'<div>'+icon('bell',n)+'<small>'+n+'</small></div>').join('')+'</div></div>',caption(l('Điều hướng & icon cạnh chữ','Navigation & inline icons','导航及行内图标'),l('So nét thật ở 16, 24, 32 và 48 px.','Check legibility at 16, 24, 32, and 48 px.','比较 16、24、32 和 48 像素下的清晰度。'),'bell'))
 ].join('');
 const selector=book.querySelector('.look-style').cloneNode(true);
 book.querySelector('.look-projects-head').append(selector);
 const buttons=[...book.querySelectorAll('[data-look-style]')];
 const tabs=[...book.querySelectorAll('[data-launch]')];
 const tabIcon=book.querySelector('.look-browser img');
 const tabName=book.querySelector('.look-browser small');
 const favicon=document.querySelector('link[rel="icon"]');
 let activeTab='camera', activeFavicon=false;
 function syncTab() {
   const tab=tabs.find(b=>b.dataset.launch===activeTab);
   for(const b of tabs)b.setAttribute('aria-pressed',String(b===tab));
   tabIcon.dataset.art=activeTab;
   tabIcon.src=artPath(variant,activeTab);
   tabName.textContent=tab.nextElementSibling.textContent;
   if(activeFavicon)favicon.href=tabIcon.src;
 }
 for(const b of tabs){
   b.setAttribute('aria-label',b.nextElementSibling.textContent);
   b.addEventListener('click',()=>{activeFavicon=true;activeTab=b.dataset.launch;syncTab();});
 }
 let variant='clay';
 function switchStyle(next) {
   variant=next;
   book.dataset.lookTheme=next;
   for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.lookStyle===next));
   for(const im of book.querySelectorAll('[data-art]'))im.src=artPath(next,im.dataset.art);
   syncTab();
 }
 for(const b of buttons)b.addEventListener('click',()=>switchStyle(b.dataset.lookStyle));
 for(const b of book.querySelectorAll('[data-look-icon]'))b.addEventListener('click',()=>showIcon(b.dataset.lookIcon,variant));
 const step=book.querySelector('#look-water-add');
 const counter=book.querySelector('#look-water-count');
 const progress=book.querySelector('#look-water-progress');
 step.addEventListener('click',()=>{
   progress.value=progress.value===2000?1250:Math.min(2000,progress.value+250);
   const num=new Intl.NumberFormat(document.documentElement.lang);
   counter.textContent=num.format(progress.value)+' / '+num.format(2000)+' ml';
   step.textContent=progress.value===2000?l('Bắt đầu lại','Reset','重置'):l('+ 250 ml','+ 250 ml','+ 250 毫升');
 });
 switchStyle('clay');
 counter.textContent=new Intl.NumberFormat(document.documentElement.lang).format(1250)+' / '+new Intl.NumberFormat(document.documentElement.lang).format(2000)+' ml';
}
