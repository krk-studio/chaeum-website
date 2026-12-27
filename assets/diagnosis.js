const bone=$('bone'),bub=document.querySelector('.bub'),stm=document.querySelector('.l-say'),talk=document.querySelector('.talk');
[['.bub li'],['.nt dl div'],['.l-what dl div']].forEach(([q])=>document.querySelectorAll(q).forEach((e,i)=>e.style.setProperty('--i',i)));
const lab=[...document.querySelectorAll('.b-lab li')],dots=lab.map(()=>$('goog').appendChild(document.createElementNS('http://www.w3.org/2000/svg','circle'))),bcap=document.querySelector('.b-cap'),bsub=document.querySelector('.b-sub'),bend=document.querySelector('.b-end'),bs=[...bub.children].map((el,i)=>({el,p:i*1.7,w:.75+i%3*.22,x:0,y:0}));
// 스크롤 진행(p)에 따라: 하나 -> 갈라짐 -> 공전 -> 합쳐짐 -> 화면을 채움
function scene(p,t){const W=bone.clientWidth,H=innerHeight,m=W<900,top=m?186:236,A=(H-95-top)/2,out=sg(p,.13,.34)*(1-sg(p,.64,.76)),grow=sg(p,0,.1),full=sg(p,.78,.93),cy=H/2+(top+A-H/2)*out,turn=t*.17+p*5;
 const R=m?W*.31:Math.min(W,H)*.25,rc=m?W*.17:A*.42,rb=m?W*.148:A*.265,rs=m?W*.08:A*.165,bx=m?W/2-rb-6:A*1.2,by=A*.735,sx=m?W/2-rs-5:Math.min(W*.42,A*2),sy=A-rs-2;
 let c=(R*(.35+.65*grow)*(1-out)+rc*out)*(1+.02*Math.sin(t*1.6));c+=(Math.hypot(W,H)*.56-c)*full;
 const put=(i,x,y,q,fs,o)=>{dots[i].setAttribute('cx',x);dots[i].setAttribute('cy',y);dots[i].setAttribute('r',Math.max(0,q));const l=lab[i];l.style.fontSize=fs+'px';l.style.opacity=o;l.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`};
 put(0,W/2,cy,c,R*.44*(1-out)+rc*.44*out,grow*(1-sg(p,.76,.81)));
 for(let i=1;i<9;i++){const big=i<5,k=big?i-1:i-5,late=sg(p,.13+k*.025,.32+k*.025)*(1-sg(p,.62+k*.012,.75)),a=turn+k*Math.PI/2+(big?0:Math.PI/4),wob=Math.sin(t*1.4+i*1.9)*5;
  put(i,W/2+Math.cos(a)*(big?bx:sx)*late,cy+(Math.sin(a)*(big?by:sy)+wob)*late,(big?rb:rs)*(late>.001?.45+.55*late:0),big?rb*(m?.29:.31):rs*.4,sg(late,.55,.95))}
 const sep=sg(p,.4,.42)*(1-sg(p,.6,.62));$('goog').setAttribute('filter',sep>.5||full>.6?'none':'url(#goo)');
 fade(bcap,sg(p,.18,.27)*(1-sg(p,.44,.48)),(1-sg(p,.18,.27))*50-sg(p,.44,.48)*30);fade(bsub,sg(p,.48,.53)*(1-sg(p,.66,.73)),(1-sg(p,.48,.53))*40);
 const e=sg(p,.88,.96);bend.style.opacity=e;bend.style.transform=`translateY(-50%) scale(${.86+.14*e})`}
scenes.push(t=>{
 if(live.has(bone))scene(Math.min(1,Math.max(0,-bone.getBoundingClientRect().top/(bone.offsetHeight-innerHeight))),t);
 if(live.has(bub))drift(bs,t);
 if(live.has(stm)){const q=stm.getBoundingClientRect(),k=Math.min(1,Math.max(0,1-(q.top+q.height/2-innerHeight/2)/innerHeight));stm.querySelector('h2').style.transform=`scale(${.55+k*.45})`;stm.querySelector('img').style.transform=`scale(${1.28-k*.2})`}
});
[bone,bub,stm].forEach(e=>eye.observe(e));
calm.addEventListener('change',()=>{if(calm.matches){document.documentElement.classList.remove('js');[...bub.children,...stm.children].forEach(e=>{e.style.transform=''});scene(.42,0)}else if(live.size&&!raf)raf=requestAnimationFrame(frame)});
if(!calm.matches){document.documentElement.classList.add('js');const once=new IntersectionObserver(l=>l.forEach(e=>{if(!e.isIntersecting)return;once.unobserve(e.target);if(e.target===talk){let d=200;talk.querySelectorAll('p:not(.cap)').forEach(p=>{setTimeout(()=>p.classList.add('ty'),d);setTimeout(()=>{p.classList.remove('ty');p.classList.add('on')},d+850);d+=1250})}else e.target.classList.add('in')}),{threshold:.25});[bub,talk,document.querySelector('.nt'),document.querySelector('.l-what dl'),...document.querySelectorAll('.fix li')].forEach(e=>once.observe(e))}
if(calm.matches){addEventListener('hashchange',()=>scene(.42,0));addEventListener('resize',()=>scene(.42,0));setTimeout(()=>scene(.42,0))}
