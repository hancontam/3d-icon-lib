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
const compactToc=window.matchMedia('(max-width: 650px)');
const tocToggle=document.createElement('button');
const tocCurrent=document.createElement('span');
const tocList=document.createElement('div');
if(tocNav&&toc.length){
 tocToggle.type='button';tocToggle.className='doc-toc-toggle';
 tocToggle.setAttribute('aria-controls','doc-toc-links');tocToggle.setAttribute('aria-expanded','false');
 const words=document.createElement('span');words.className='doc-toc-text';
 const title=document.createElement('span');title.className='doc-toc-title';title.textContent=tocNav.getAttribute('aria-label');
 tocCurrent.className='doc-toc-current';words.append(title,tocCurrent);
 const arrow=document.createElementNS('http://www.w3.org/2000/svg','svg');
 arrow.setAttribute('viewBox','0 0 24 24');arrow.setAttribute('aria-hidden','true');
 arrow.innerHTML='<path d="m6 9 6 6 6-6"/>';
 tocToggle.append(words,arrow);
 tocList.id='doc-toc-links';tocList.className='doc-toc-list';
 tocList.append(...toc.map(({link})=>link));
 tocNav.append(tocToggle,tocList);tocNav.classList.add('has-toc-toggle');
 function close(restore=false){
  tocToggle.setAttribute('aria-expanded','false');
  if(restore&&compactToc.matches)tocToggle.focus({preventScroll:true});
 }
 tocToggle.addEventListener('click',()=>{
  const open=tocToggle.getAttribute('aria-expanded')==='true';
  tocToggle.setAttribute('aria-expanded',String(!open));
 });
 tocNav.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(!link)return;
  focusAnchor(link.hash);
  if(!compactToc.matches)return;
  close();
  const heading=anchor?.section.querySelector('h2');
  if(heading){
   heading.tabIndex=-1;
   requestAnimationFrame(()=>heading.focus({preventScroll:true}));
  }
 });
 tocNav.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&compactToc.matches&&tocToggle.getAttribute('aria-expanded')==='true'){
   e.preventDefault();close(true);
  }
 });
 document.addEventListener('pointerdown',e=>{if(!tocNav.contains(e.target))close();});
 tocNav.addEventListener('focusout',e=>{if(!tocNav.contains(e.relatedTarget))close();});
 compactToc.addEventListener('change',()=>close());
}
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
 const sectionLabel=active.link.textContent.trim();
 if(tocCurrent.textContent!==sectionLabel)tocCurrent.textContent=sectionLabel;
 for(const {link} of toc){
  if(link===active.link)link.setAttribute('aria-current','location');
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
