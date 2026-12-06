import {mountPreferences,homeURL} from './locale.js';
import {setupCopy} from './copy.js';
mountPreferences();setupCopy();
const link=document.querySelector('.nav nav a');if(link)link.href=homeURL();
for(const a of document.querySelectorAll('a[data-home]')){const u=homeURL();u.hash=a.dataset.home;a.href=u;}

// Keep the current section visible in the table of contents, without rewriting
// the URL or adding a browser-history entry every time the reader scrolls.
const tocNav=document.querySelector('.doc-nav');
const toc=[...document.querySelectorAll('.doc-nav a[href^="#"]')]
 .map(link=>({link,section:document.getElementById(link.hash.slice(1))})).filter(x=>x.section);
let frame=0, anchor=toc.find(x=>x.link.hash===location.hash), anchorY=null;
function focusAnchor(hash){
 anchor=toc.find(x=>x.link.hash===hash);anchorY=null;scheduleSection();
}
tocNav?.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');if(link)focusAnchor(link.hash);
});
function markSection(){
 frame=0;
 if(!toc.length)return;
 const edge=Math.min(130,window.innerHeight*.25);
 let active=toc[0];
 for(const entry of toc)if(entry.section.getBoundingClientRect().top<=edge)active=entry;
 const remaining=document.documentElement.scrollHeight-window.innerHeight-window.scrollY;
 if(anchorY!==null&&Math.abs(window.scrollY-anchorY)>3){anchor=null;anchorY=null;}
 if(window.scrollY>0&&remaining<=3){
  active=anchor??toc.at(-1);
  if(anchor)anchorY=window.scrollY;
 }else if(anchor){
  const margin=parseFloat(getComputedStyle(anchor.section).scrollMarginTop)||0;
  if(Math.abs(anchor.section.getBoundingClientRect().top-margin)<=3)anchorY=window.scrollY;
 }
 for(const {link} of toc){
  if(link===active.link){
   if(link.getAttribute('aria-current')!=='location'){
    link.setAttribute('aria-current','location');
    if(tocNav.scrollWidth>tocNav.clientWidth){
     const navBox=tocNav.getBoundingClientRect(), linkBox=link.getBoundingClientRect();
     if(linkBox.left<navBox.left||linkBox.right>navBox.right)tocNav.scrollLeft+=linkBox.left-navBox.left;
    }
   }
  }
  else link.removeAttribute('aria-current');
 }
}
function scheduleSection(){if(!frame)frame=requestAnimationFrame(markSection)}
window.addEventListener('scroll',scheduleSection,{passive:true});
window.addEventListener('resize',scheduleSection,{passive:true});
window.addEventListener('hashchange',()=>focusAnchor(location.hash));
window.addEventListener('load',scheduleSection,{once:true});
document.fonts?.ready.then(scheduleSection);
markSection();
