//: 제각각인 여섯 화면이 콘셉트 하나로 이어집니다.
const one=$('one'),O=q=>one.querySelector(q),ocs=[...one.querySelectorAll('.oc li')],oz=ocs.map(e=>e.querySelector('.z')),oIn=O('.o-in'),oOut=O('.o-out'),ob=O('.ob'),obw=ob.querySelector('div'),on_=O('.o-n'),ols=ocs.map(()=>{const l=O('.ol').appendChild(document.createElementNS('http://www.w3.org/2000/svg','path'));l.setAttribute('pathLength',1);return l}),cwhy=$('cwhy'),cws=[...cwhy.querySelectorAll('span')],cstep=$('cstep'),cbub=document.querySelector('.c-pain .bub'),cbs=[...cbub.children].map((el,i)=>({el,p:i*2.3+1,w:.75+i*.22,x:0,y:0}));
[...cbub.children].forEach((e,i)=>e.style.setProperty('--i',i));
const RT=[-9,7,-5,8,-7,5],SX=[-.03,.045,-.055,.03,-.05,.06],SY=[.05,-.04,.03,-.05,.04,-.03];
function oscene(p,t){const W=one.clientWidth,H=innerHeight,m=W<900,top=m?186:238,bot=m?120:122,A=H-top-bot,cy=top+A/2,grid=sg(p,.72,.86),con=sg(p,.13,.24),capH=m?44:42;
 const gs=m?Math.min((W-40)/2/300,(A-24)/3/(225+capH)):Math.min(1.05,(A-22)/2/(225+capH),(W-160)/3/300),gw=300*gs+(m?12:18),gh=(225+capH)*gs+(m?10:16);
 const rs=m?Math.min((W-24)/3/300,.42):Math.min(.95,(A+20)/3/(225+capH)),rh=(225+capH)*rs;
 ocs.forEach((e,i)=>{const side=i<3?-1:1,k=i%3;let rx,ry;if(m){rx=(k-1)*(W-10)/3;ry=side*(A/2-rh/2+4)}else{const off=Math.min(W*.5-300*rs/2-46,560);rx=side*(off-(k===1?0:Math.min(70,W*.045)));ry=(k-1)*(rh+4)}
  const mess=1-sg(p,.28+i*.055,.4+i*.055),wipe=sg(p,.28+i*.055,.38+i*.055),in0=m?1:1-con*1;
  const sx=rx*(1-(m?0:.24)*(1-con))+SX[i]*W*mess+Math.cos(t*.6+i*1.9)*9*mess,sy=ry*(m?1-.38*(1-con):1)+SY[i]*A*mess+Math.sin(t*.8+i*1.3)*10*mess,row=m?Math.floor(i/2):Math.floor(i/3),col=m?i%2:i%3,nr=m?3:2,nc=m?2:3;
  const gx=(col-(nc-1)/2)*gw,gy=(row-(nr-1)/2)*gh-capH*gs*.3,s0=rs*(1+(m?.5:.22)*(1-con)),S=mid(s0,gs,grid),X=W/2+mid(sx,gx,grid),Y=cy+mid(sy,gy,grid),rot=RT[i]*mess*(m?1.1:1)+Math.sin(t*.7+i)*1.4*mess;
  e.style.transform=`translate(${X-150}px,${Y-112}px) rotate(${rot}deg) scale(${S})`;e.style.zIndex=mess>.5?i:6;e.lastElementChild.style.opacity=m?Math.max(grid,0):Math.max(wipe,grid);
  oz[i].style.clipPath=`inset(0 ${100-wipe*100}% 0 0)`;
  const l=ols[i],x0=W/2,y0=cy,x1=X-(m?0:side*150*S*.9),y1=m?Y-side*112*S*.9:Y,bx=m?0:side*(ob.offsetWidth/2+14),by=m?side*58:0;l.setAttribute('d',m?`M${x0+(k-1)*30} ${y0+by}Q${X} ${y0+by*1.2} ${x1} ${y1}`:`M${x0+bx} ${y0}Q${(x0+bx+x1)/2} ${Y} ${x1} ${y1}`);const q=sg(p,.25+i*.055,.32+i*.055);l.style.strokeDashoffset=1-q;l.style.opacity=(q>0?.75:0)*(1-sg(p,.7,.76))});
 fade(oIn,1-sg(p,.12,.19),-sg(p,.12,.19)*50);const b=con*(1-sg(p,.7,.78)),full=ob._w||(ob._w=obw.scrollWidth);
 ob.style.opacity=b;obw.style.width=full*sg(p,.16,.28)+'px';ob.style.transform=`translate(-50%,${cy}px) translateY(-50%) scale(${(1+.25*sg(p,.7,.78))*(1+.015*Math.sin(t*1.4))})`;
 fade(oOut,sg(p,.8,.88),(1-sg(p,.8,.88))*50);on_.style.opacity=Math.max(1-sg(p,.12,.19),0,sg(p,.86,.9))}
function cons(t){if(live.has(one))oscene(Math.min(1,Math.max(0,-one.getBoundingClientRect().top/(one.offsetHeight-innerHeight))),t);if(live.has(cbub))drift(cbs,t);
 if(live.has(cwhy)){const q=cwhy.getBoundingClientRect(),k=Math.min(1,Math.max(0,(innerHeight-q.top)/(q.height*.5+innerHeight*.5)));cws.forEach((e,i)=>{const o=1-sg(k,.25+i*.1,.72+i*.1);e.style.transform=`translateX(${[-1,1,-1][i]*o*innerWidth*.62}px)`;e.style.opacity=1-o*.75})}
 if(live.has(cstep)){const q=cstep.querySelector('ol'),b=q.getBoundingClientRect(),m=innerWidth<900,k=m?(innerHeight*.62-b.top)/b.height:(innerHeight*.9-b.top)/(innerHeight*.5),v=Math.min(1,Math.max(0,k));q.style.setProperty('--p',v);[...q.children].forEach((e,i)=>e.classList.toggle('on',v>=(m?e.offsetTop/b.height:i/5)+.01))}}
[one,cwhy,cstep,cbub].forEach(e=>eye.observe(e));addEventListener('resize',()=>{ob._w=0;obw.style.width='auto'});document.fonts&&document.fonts.ready.then(()=>{ob._w=0});
if(calm.matches)cstep.querySelectorAll('li').forEach(e=>e.classList.add('on'));else{const o3=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){o3.unobserve(e.target);e.target.classList.add('in')}}),{threshold:.2});[cbub,...document.querySelectorAll('.c-out dl div')].forEach(e=>o3.observe(e))}
calm.addEventListener('change',()=>{if(calm.matches){[...one.querySelectorAll('*'),...cws,...cbub.children].forEach(e=>e.removeAttribute('style'));cstep.querySelectorAll('li').forEach(e=>e.classList.add('on'))}});
scenes.push(cons);
