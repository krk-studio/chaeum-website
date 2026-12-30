// 컨설팅 "제품 사진 한 장으로". 스크립트가 없거나 움직임 줄이기를 켠 기기에서는 완성된 화면이 그대로 보인다
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const en = document.documentElement.lang === 'en';
  // 사진마다 처음에 보이는 색과 자리. 얼굴에는 색을 돌리지 않는다
  const F = { lp1: ['grayscale(1) contrast(.92)', 'scale(1.14) translateX(-5%)'], lp2: ['sepia(.85) saturate(1.2)', 'scale(1.22) translateY(4%)'], lp3: ['grayscale(1) brightness(1.2)', 'scale(1.18)'], lp5: ['sepia(.8) brightness(1.08)', 'scale(1.2)'], lp6: ['hue-rotate(150deg) saturate(.75)', 'scale(1.6) rotate(-24deg)'], lp7: ['grayscale(1) contrast(1.1)', 'scale(1.15)'], lp8: ['sepia(.9) brightness(1.08)', 'scale(1.2)'], lp9: ['hue-rotate(-95deg) saturate(.8)', 'scale(1.25) rotate(12deg)'] };
  const L = [[en ? 'New<br>arrival' : '신제품<br>출시', "font-family:Georgia,'Times New Roman',serif;font-weight:400;color:#fff"], [en ? 'Today<br>only' : '오늘만<br>특가', 'font-weight:800;color:#D7CDC6'], [en ? 'Must<br>try' : '요즘<br>이거', 'font-weight:500;letter-spacing:.04em']];
  document.querySelectorAll('[data-one]').forEach((el) => {
    const $ = (s) => el.querySelector(s), con = $('[data-oc]'), tx = $('[data-ot]'), sw = [...$('[data-ow]').children], cards = [...el.querySelectorAll('[data-ok]')];
    const T0 = tx.innerHTML, S0 = [...el.querySelectorAll('[data-ol]')].map((p) => [p, p.innerHTML, p.getAttribute('style')]);
    let ts = [], tm = 0, seen = false;
    el.querySelectorAll('[data-ok] img').forEach((i) => { const f = F[(i.getAttribute('src').match(/(lp\d)\.jpg/) || [])[1]] || ['grayscale(1)', 'scale(1.15)']; i.style.setProperty('--f', f[0]); i.style.setProperty('--m', f[1]); });
    const cur = document.createElement('div'); cur.className = 'one-p'; cur.setAttribute('aria-hidden', 'true');
    cur.innerHTML = '<i class="one-r"></i><svg viewBox="0 0 26 26"><path d="M4 3l17.5 7.6-7.4 2.7-3 7.5z" fill="#211C1A" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg><b>chaeum</b>'; el.append(cur);
    const at = (f, t) => ts.push(setTimeout(f, t)), ease = 'cubic-bezier(.45,.05,.2,1)', wide = () => innerWidth >= 900; let P = [0, 0];
    const pos = (e, x, y) => { const a = el.getBoundingClientRect(), b = e.getBoundingClientRect(), z = a.width / el.offsetWidth || 1; return [(b.left - a.left + b.width * x) / z, (b.top - a.top + b.height * y) / z]; };
    const tr = (p) => `translate(${p[0]}px,${p[1]}px)`;
    const go = (p, d) => { cur.animate([{ transform: tr(P) }, { transform: tr(p) }], { duration: d, easing: ease }); cur.style.transform = tr(p); P = p; };
    const chars = () => { // 글자를 하나씩 보여 주려고 잠깐 나눈다. 끝나면 원래 글로 되돌린다
      const w = document.createTreeWalker(tx, 4), N = []; while (w.nextNode()) if (w.currentNode.data.trim() && !/^[()\s]+$/.test(w.currentNode.data)) N.push(w.currentNode);
      N.forEach((n) => { const f = document.createDocumentFragment(); [...n.data].forEach((c) => { if (c === ' ') { f.append(c); return; } const s = document.createElement('span'); s.className = 'oc-c'; s.textContent = c; f.append(s); }); n.replaceWith(f); });
    };
    const reset = () => {
      clearInterval(tm); tm = 0; ts.forEach(clearTimeout); ts = []; el.classList.add('rd'); el.classList.remove('go'); el.querySelectorAll('.ok').forEach((e) => e.classList.remove('ok'));
      tx.innerHTML = T0; chars(); cur.classList.remove('on', 'dn');
      S0.forEach(([p, , s], i) => { p.classList.remove('out'); p.innerHTML = L[i][0]; p.setAttribute('style', (s || '') + ';' + L[i][1]); });
    };
    const turn = (li, d) => {
      if (wide()) go(pos(li, .8, .56), d);
      at(() => {
        li.animate([{ outline: '2px solid rgba(211,200,193,1)', outlineOffset: '2px' }, { outline: '2px solid rgba(211,200,193,1)', outlineOffset: '4px', offset: .6 }, { outline: '2px solid rgba(211,200,193,0)', outlineOffset: '6px' }], { duration: 1000 });
        li.querySelectorAll('img').forEach((i, n) => at(() => i.classList.add('ok'), n * 140));
        const s = S0.find((x) => li.contains(x[0])); if (!s) return;
        s[0].classList.add('out'); at(() => { s[0].innerHTML = s[1]; s[2] === null ? s[0].removeAttribute('style') : s[0].setAttribute('style', s[2]); s[0].classList.remove('out'); }, 240);
      }, wide() ? d * .75 : 0);
    };
    const low = (e, r) => { const b = e.getBoundingClientRect(); return b.top + b.height * r < innerHeight; };
    const play = () => { // 콘셉트 카드가 보이면 시작하고, 화면마다 보일 때 차례로 맞춘다
      let step = 0, next = 0;
      tm = setInterval(() => {
        const now = performance.now(); if (now < next) return;
        if (step === 0) {
          if (!(low(con, .9) && (!wide() || low(cards[0], .8)))) return;
          P = pos(con, wide() ? 1.5 : .95, wide() ? 2.3 : 1.4); cur.style.transform = tr(P); step = 1; next = now + 700;
        } else if (step === 1) {
          cur.classList.add('on'); go(pos(con, .62, .66), 950); step = 2; next = now + 1080;
        } else if (step === 2) {
          cur.classList.add('dn'); at(() => cur.classList.remove('dn'), 180);
          cur.firstChild.animate([{ opacity: 1, transform: 'scale(.5)' }, { opacity: 0, transform: 'scale(2.1)' }], { duration: 620, easing: 'ease-out' });
          con.animate([{ scale: 1 }, { scale: .96, offset: .35 }, { scale: 1 }], { duration: 420, easing: 'ease-out' });
          const C = [...tx.querySelectorAll('.oc-c')], g = Math.min(110, 700 / C.length); C.forEach((c, i) => at(() => { c.style.opacity = 1; }, 220 + i * g));
          const e = 260 + C.length * g; sw.forEach((s, i) => at(() => s.classList.add('ok'), e + i * 110)); at(() => { tx.innerHTML = T0; el.classList.add('go'); }, e + 480);
          if (!wide()) at(() => cur.classList.remove('on'), e + 300); step = 3; next = now + e + 800;
        } else if (step < 3 + cards.length) {
          const li = cards[step - 3]; if (!low(li, wide() ? .5 : .45)) return; turn(li, 620); step++; next = now + (wide() ? 760 : 420);
        } else { clearInterval(tm); tm = 0; at(() => cur.classList.remove('on'), 500); at(() => { el.classList.remove('rd'); }, 1400); }
      }, 60);
    };
    reset();
    new IntersectionObserver((e) => { const v = e[e.length - 1].isIntersecting; if (v === seen) return; seen = v; reset(); if (v) play(); }).observe(el);
  });
})();
