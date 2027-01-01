{const $=i=>document.getElementById(i),nav=$('nav'),menu=$('menu'),mb=$('mb'),co=$('co'),info=$('info');
const mm=o=>{menu.classList.toggle('open',o);mb.textContent=document.documentElement.lang==='en'?(o?'Close':'Menu'):(o?'닫기':'메뉴');mb.setAttribute('aria-expanded',o);nav.classList.toggle('on',o||!!co)};
mb.onclick=()=>mm(!menu.classList.contains('open'));menu.addEventListener('click',e=>{if(e.target!==menu)mm(false)});
if(co){nav.classList.add('on');const ci=o=>{info.hidden=!o;co.setAttribute('aria-expanded',o);if(o)info.scrollIntoView({block:'nearest'})};co.onclick=()=>ci(info.hidden);document.addEventListener('click',e=>{if(!e.target.closest('#co,#info'))ci(false)});addEventListener('keydown',e=>{if(e.key==='Escape')ci(false)})}
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){mm(false);mb.focus()}});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js');}
