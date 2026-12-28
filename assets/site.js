
// 접수 주소: Make를 거쳐 Slack으로 도착합니다.
const ENDPOINT='https://hook.us2.make.com/9wb2ur4hgefz9d4jti9sog7157kaown9';
const LB={service:'서비스',format:'진행 방식',industry:'업종',size:'회사 규모',goal:'먼저 정리할 것',name:'이름',company:'브랜드, 회사',email:'이메일',website:'웹사이트',message:'내용'};
const pack=(source,title,f)=>{const d=Object.fromEntries(new FormData(f)),x=v=>String(v).trim().replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');delete d.agree;return JSON.stringify({source,kind:f.id==='form'?'상담 신청':'문의',submittedAt:new Date().toISOString(),...d,summary:'*새 '+(f.id==='form'?'상담 신청':'문의')+'* '+[d.name,d.service,d.industry,d.company].filter(Boolean).map(x).join(' / '),text:['*'+title+'*',...Object.keys(LB).filter(k=>k in d).map(k=>'• '+LB[k]+': '+(x(d[k])||'-'))].join('\n')})};
const $=i=>document.getElementById(i),panel=$('panel'),form=$('form'),steps=[...form.querySelectorAll('.step')];let n=0,opener=null;
const cur=document.querySelector('main');
const nav=$('nav'),sc=()=>{const pl=$('pill')||$('kpill')||$('cpill');if(pl)pl.hidden=scrollY<innerHeight*.7||(pl.id==='pill'&&panel.classList.contains('open'));nav.classList.toggle('on',cur.id!=='top'||scrollY>innerHeight-90)};addEventListener('scroll',sc,{passive:true});addEventListener('resize',sc);sc();
function say(t){$('err').textContent=t;$('err').hidden=!t}
function draw(){const d=form.service.value.startsWith('브랜드 진단');$('fmt').hidden=!d;form.elements.format.disabled=!d;steps.forEach((s,i)=>s.classList.toggle('on',i===n));$('back').style.visibility=n?'visible':'hidden';$('prog').textContent=(n+1)+' / '+steps.length;$('next').textContent=n===steps.length-1?'신청하기':'다음';say('')}
let done=false;
function toggle(o,b){panel.classList.toggle('open',o);sc();$('fab').setAttribute('aria-expanded',o);$('fab').textContent=o?'상담 닫기':'상담 시작';if(o&&done){opener=b;$('close').focus({preventScroll:true})}else if(o){opener=b;const f=steps[n].querySelector('input:checked')||steps[n].querySelector('input');f&&f.focus({preventScroll:true})}else opener&&opener.focus({preventScroll:true})}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>{if(b.id==='fab'&&panel.classList.contains('open'))return toggle(false);if(done)return toggle(true,b);const v=b.dataset.open;if(v){form.service.value=v;n=1}draw();toggle(true,b)}));
$('close').onclick=()=>toggle(false);addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('open'))toggle(false)});
form.addEventListener('click',e=>{if(e.target.type==='radio'&&e.detail>0)setTimeout(()=>{if(n<steps.length-1){n++;draw()}},180)});
$('back').onclick=()=>{n--;draw()};
form.addEventListener('submit',async e=>{e.preventDefault();const k=steps[n].dataset.key;if(k){if(!form[k].value)return say('하나를 선택해 주세요.');n++;return draw()}
 if(!form.elements.name.value.trim())return say('이름을 적어 주세요.');if(!form.email.value||!form.email.checkValidity())return say('이메일 주소를 확인해 주세요.');if(!form.agree.checked)return say('개인정보 수집에 동의해 주세요.');
 if(!ENDPOINT)return say('시안이라 아직 접수되지 않습니다. 급한 문의는 hanna@chaeum.cloud로 보내 주세요.');
 $('next').disabled=true;try{const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:pack('chaeum.cloud','chaeum 상담 신청이 접수되었습니다.',form)});if(!r.ok)throw 0;done=true;panel.querySelector('.ph p').textContent='신청을 받았습니다.';form.innerHTML='<p style="font-size:17px" role="status">적어 주신 이메일로 답장드리겠습니다.</p>';$('close').focus({preventScroll:true})}catch(_){$('next').disabled=false;say('보내지 못했습니다. 다시 누르거나 hanna@chaeum.cloud로 보내 주세요.')}});
const co=$('co'),info=$('info'),ci=o=>{info.hidden=!o;co.setAttribute('aria-expanded',o);if(o)info.scrollIntoView({block:'nearest'})};co.onclick=()=>ci(info.hidden);document.addEventListener('click',e=>{if(!e.target.closest('#co,#info'))ci(false)});addEventListener('keydown',e=>{if(e.key==='Escape')ci(false)});
const menu=$('menu'),mb=$('mb');function mm(o){menu.classList.toggle('open',o);mb.textContent=o?'닫기':'메뉴';mb.setAttribute('aria-expanded',o);o?nav.classList.add('on'):sc()}mb.onclick=()=>mm(!menu.classList.contains('open'));menu.addEventListener('click',e=>{if(e.target!==menu)mm(false)});

if($('cform')){const cf=$('cform'),st=t=>$('cst').textContent=t;cf.addEventListener('submit',async e=>{e.preventDefault();const v=n=>cf.elements[n].value.trim();
 if(!v('name'))return st('이름을 적어 주세요.');if(!v('company'))return st('회사명을 적어 주세요.');if(!v('email')||!cf.elements.email.checkValidity())return st('이메일 주소를 확인해 주세요.');if(!cf.elements.agree.checked)return st('개인정보 수집에 동의해 주세요.');
 if(!ENDPOINT)return st('시안이라 아직 접수되지 않습니다. 급한 문의는 hanna@chaeum.cloud로 보내 주세요.');
 $('csub').disabled=true;st('보내는 중입니다.');try{const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:pack('chaeum.cloud/contact','chaeum 문의가 접수되었습니다.',cf)});if(!r.ok)throw 0;cf.reset();st('문의를 받았습니다. 적어 주신 이메일로 답장드리겠습니다.')}catch(_){st('보내지 못했습니다. 다시 누르거나 hanna@chaeum.cloud로 보내 주세요.')}$('csub').disabled=false});}
document.querySelectorAll('button.pv').forEach(b=>b.onclick=()=>{const d=$(b.getAttribute('aria-controls'));d.hidden=!d.hidden;b.setAttribute('aria-expanded',!d.hidden);b.textContent=d.hidden?'자세히 보기':'접기';if(!d.hidden)d.scrollIntoView({block:'nearest',behavior:'smooth'})});
const calm=matchMedia('(prefers-reduced-motion: reduce)'),scenes=[];const live=new Set();let mx=0,my=0,raf=0;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
const sg=(p,a,b)=>{const x=Math.min(1,Math.max(0,(p-a)/(b-a)));return x*x*(3-2*x)},fade=(e,o,y)=>{e.style.opacity=o;e.style.transform=`translateY(${y}px)`};
const mid=(a,b,k)=>a+(b-a)*k;
function drift(l,t){l.forEach(b=>{const q=b.el.getBoundingClientRect(),dx=q.left+q.width/2-mx,dy=q.top+q.height/2-my,d=Math.hypot(dx,dy)||1,f=Math.max(0,1-d/260)*46;b.x+=(dx/d*f-b.x)*.08;b.y+=(dy/d*f-b.y)*.08;b.el.style.transform=`translate(${Math.cos(t*b.w*.8+b.p)*(innerWidth<900?9:26)+b.x}px,${Math.sin(t*b.w*1.25+b.p)*15+b.y}px) rotate(${Math.sin(t*b.w+b.p)*2.4}deg)`})}
function frame(ms){const t=ms/1000;scenes.forEach(f=>f(t));raf=live.size&&!calm.matches?requestAnimationFrame(frame):0}
const eye=new IntersectionObserver(l=>{l.forEach(e=>e.isIntersecting?live.add(e.target):live.delete(e.target));if(live.size&&!raf&&!calm.matches)raf=requestAnimationFrame(frame)});
if(!calm.matches)document.documentElement.classList.add('js');
draw();sc();
