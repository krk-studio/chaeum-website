//: 스크롤하면 하루씩 지나고 전략서가 채워집니다.
const days=$('days'),ksay=$('ksay'),D=q=>days.querySelector(q),dA=q=>[...days.querySelectorAll(q)],dIn=D('.d-in'),dOut=D('.d-out'),num=D('.num'),roll=num.querySelector('span'),kdl=D('.kd'),kds=dA('.kd li'),sw=D('.sw'),sheet=D('.sheet'),srow=dA('.sheet dl div'),frs=dA('.fr span'),kbub=document.querySelector('.k-pain .bub'),kbs=[...kbub.children].map((el,i)=>({el,p:i*2.1,w:.8+i*.2,x:0,y:0}));
[...kbub.children].forEach((e,i)=>e.style.setProperty('--i',i));
{const h=ksay.querySelector('h2');h.setAttribute('aria-label',h.innerText.replace(/\s+/g,' '));[...h.childNodes].forEach(c=>{if(c.nodeType!==3)return;const f=document.createElement('span');f.setAttribute('aria-hidden','true');[...c.data].forEach(x=>{const i=document.createElement('span');i.className='kch';i.textContent=x;f.append(i)});c.replaceWith(f)})}
const chs=[...ksay.querySelectorAll('.kch')],FP=[[-.36,-.2],[.35,-.24],[-.4,.06],[.39,.04],[-.33,.3],[.34,.29],[-.2,.4],[.2,-.02]];
function kscene(p,t){const W=days.clientWidth,H=innerHeight,m=W<900,sW=sheet.offsetWidth,sH=sheet.offsetHeight,go=sg(p,.09,.17),end=sg(p,.86,.95),d=Math.min(6.999,Math.max(0,(p-.14)/(.72/7))),di=Math.floor(d),dq=d-di;
 const topE=m?Math.max(224,dOut.offsetHeight+108):252,bot=88,fit=(a,w)=>Math.min(1.12,(H-a-bot)/sH,w/sW),s0=fit(topE,W-40)*(m?.7:.86),s1=m?fit(238,W-40):fit(100,W*.5),s2=fit(topE,W-40);
 const S=mid(mid(s0,s1,go),s2,end),xA=W/2,xB=m?W/2:W/2+Math.min(W*.44,600)-sW*s1/2,cx=mid(mid(xA,xB,go),W/2,end),cT=a=>a+(H-a-bot)/2,cy=mid(mid(cT(topE)+(1-sg(p,0,.05))*70,cT(m?238:100),go),cT(topE),end),k=1-sg(p,.1,.84);
 sw.style.transform=`translate(${cx-sW/2}px,${cy-sH/2+Math.sin(t*1.1)*5}px)`;sheet.style.transform=`scale(${S}) rotateX(${(m?10:16)*k+Math.sin(t*.8)*1.2*k}deg) rotateY(${(m?-9:-24)*k+Math.cos(t*.7)*2*k}deg) rotateZ(${(m?1:3)*k}deg)`;
 fade(dIn,1-sg(p,.06,.11),-sg(p,.06,.11)*50);const on=sg(p,.105,.145)*(1-sg(p,.85,.89));
 num.style.opacity=on;num.style.transform=m?'none':'translateY(-78%)';kdl.style.opacity=on;kdl.style.transform=m?'none':'translateY(64px)';
 const rl=di+sg(dq,.86,1)*(di<6?1:0);roll.firstElementChild.style.marginTop=-rl+'em';
 kds.forEach((e,i)=>{const o=1-Math.min(1,Math.abs(rl-i)*2.2);e.style.opacity=Math.max(0,o);e.style.transform=`translateY(${(i-rl)*46}px)`});
 srow.forEach((e,i)=>{const q=sg(d,i+.12,i+.66);e.lastElementChild.style.clipPath=`inset(0 ${100-q*100}% 0 0)`;e.style.setProperty('--h',(d>i&&d<i+1&&p>.13&&p<.86)?sg(dq,0,.14)*100+'%':'0%')});
 frs.forEach((e,i)=>{const [fx,fy]=FP[i],q=sg(p,.035+i*.009,.1+i*.009),x=mid(W/2+fx*W*(m?1.02:1),cx,q),y=mid(cT(topE)+fy*(H-topE)*(m?1.12:1),cy,q);e.style.opacity=(m&&i>5?0:1)*sg(p,-.02,.005+i*.001)*(1-sg(q,.6,1));e.style.transform=`translate(${Math.min(W-e.offsetWidth-10,Math.max(10,x+Math.cos(t*.7+i*2)*8-e.offsetWidth/2))}px,${y+Math.sin(t+i*1.7)*10-22}px) scale(${1-q*.8})`});
 fade(dOut,sg(p,.89,.95),(1-sg(p,.89,.95))*50)}
function kit(t){if(live.has(days))kscene(Math.min(1,Math.max(0,-days.getBoundingClientRect().top/(days.offsetHeight-innerHeight))),t);if(live.has(kbub))drift(kbs,t);
 if(live.has(ksay)){const q=ksay.getBoundingClientRect(),k=Math.min(1,Math.max(0,(innerHeight*.75-q.top)/(q.height*.85)));chs.forEach((e,i)=>e.style.opacity=.13+.87*Math.min(1,Math.max(0,k*(chs.length+5)-i)/4))}}
[days,ksay,kbub].forEach(e=>eye.observe(e));
if(!calm.matches){const o2=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){o2.unobserve(e.target);e.target.classList.add('in')}}),{threshold:.25});o2.observe(kbub)}
calm.addEventListener('change',()=>{if(calm.matches)[...days.querySelectorAll('*'),...chs,...kbub.children].forEach(e=>e.removeAttribute('style'))});
scenes.push(kit);
