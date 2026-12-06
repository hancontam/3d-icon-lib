import {mountPreferences,homeURL} from './locale.js';
import {setupCopy} from './copy.js';
mountPreferences();setupCopy();
const link=document.querySelector('.nav nav a');if(link)link.href=homeURL();
for(const a of document.querySelectorAll('a[data-home]')){const u=homeURL();u.hash=a.dataset.home;a.href=u;}
