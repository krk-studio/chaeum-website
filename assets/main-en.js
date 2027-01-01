(() => {
  const $ = (s, e = document) => e.querySelector(s), small = matchMedia('(max-width: 899px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');

  // 상단 메뉴
  const nav = $('#nav'), menu = $('#menu'), mb = $('#mb'), home = document.body.matches('.home, .clear'), edge = () => document.body.matches('.clear') ? 24 : innerHeight - 90;
  const bar = () => nav.classList.toggle('on', !home || menu.classList.contains('open') || scrollY > edge());
  const toggle = (o) => { menu.classList.toggle('open', o); mb.textContent = o ? "Close" : "Menu"; mb.setAttribute('aria-expanded', o); document.documentElement.style.overflow = o ? 'hidden' : ''; bar(); };
  addEventListener('scroll', bar, { passive: true }); addEventListener('resize', bar); bar();
  mb.addEventListener('click', () => toggle(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) toggle(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { toggle(false); mb.focus(); } });
  small.addEventListener('change', () => toggle(false));

  // 히어로 영상: 화면 크기에 맞는 영상 하나만 받는다
  const v = $('#s1 video');
  if (v) {
    const load = () => {
      const k = (small.matches ? 'm' : 'd') + (v.dataset.v || '');
      v.poster = '/img/home/p' + k + '.jpg'; v.src = '/img/home/v' + k + '.mp4'; v.muted = true;
      if (calm.matches) { v.autoplay = false; v.pause(); } else { const r = v.play(); if (r) r.catch(() => {}); }
    };
    load(); small.addEventListener('change', load);
    const cap = $('[data-cap]'), snd = $('[data-snd]'), orb = $('[data-orb]');
    (function (el) {
if (this._cap) { cancelAnimationFrame(this._cap); this._cap = 0; }
if (!el) return;
const L = [[0.0, 0.85, "Up till dawn", 2], [0.85, 1.99, "making Reels,", 2], [1.99, 3.43, "so why no orders?", 2], [3.43, 4.11, "I reshot", 4], [4.11, 5.07, "the photos,", 4], [5.07, 6.03, "I even used", 4], [6.03, 6.67, "trending music!", 4], [6.67, 7.94, "I know.", 3], [7.94, 9.74, "It's not your fault.", 3], [9.74, 10.7, "You're posting", 3], [10.7, 11.37, "without a concept.", 3], [13.4, 14.87, "With one concept,", 9], [14.87, 15.81, "new creative", 9], [15.81, 17.2, "keeps coming.", 9]];
const v = el.parentNode.parentNode.querySelector('video'), sm = matchMedia('(max-width: 899px)'), Ym = JSON.parse(el.getAttribute('data-cap-m')), Yd = JSON.parse(el.getAttribute('data-cap')); let last = '';
// 컴퓨터: [시작, 끝, 왼쪽 구절, 오른쪽이 나오는 시간, 오른쪽 구절, 컷]. 오른쪽이 나올 때 왼쪽도 남는다
const D = [[0.0, 1.99, "Up till dawn", 0.85, "making Reels,", 2], [1.99, 3.43, "so why", 2.64, "no orders?", 2], [3.43, 5.07, "I reshot", 4.11, "the photos,", 4], [5.07, 6.67, "I even used", 6.03, "trending music!", 4], [6.67, 9.74, "I know.", 7.94, "It's not your fault.", 3], [9.74, 11.37, "You're posting", 10.7, "without a concept.", 3], [13.4, 15.81, "With one concept,", 14.87, "new creative", 9], [15.81, 17.2, "keeps", 16.44, "coming.", 9]];
const r = el.cloneNode(false); r.removeAttribute('data-cap'); r.removeAttribute('data-cap-m'); r.setAttribute('data-capr', ''); el.after(r);
const f = () => { const t = v.currentTime, m = sm.matches, c = (m ? L : D).find((c) => t >= c[0] && t < c[1]), a = c ? c[2] : '', b = c && !m && t >= c[3] ? c[4] : '', k = m + a + '|' + b; if (k !== last) { last = k; el.textContent = a; r.textContent = b; if (c) el.style.top = r.style.top = (m ? Ym[c[3]] : Yd[c[5]]) + '%'; } this._cap = requestAnimationFrame(f); };
f();
}).call({}, cap);
    (function (b) {
if (this._snd) { this._snd(); this._snd = null; }
if (!b) return;
const s = b.closest('section'), v = s.querySelector('video'), q = (n) => b.querySelector('[data-s' + n + ']'); let p = 0;
const set = (on) => { v.muted = !on; b.setAttribute('aria-pressed', on ? 'true' : 'false'); q('on').style.display = on ? 'inline-flex' : 'none'; q('off').style.display = on ? 'none' : 'inline-flex'; };
const click = () => { if (v.muted) { p = 0; v.currentTime = 0; set(true); const r = v.play(); if (r) r.catch(() => { set(false); v.play().catch(() => {}); }); } else set(false); };
const tick = () => { if (!v.muted && !('keep' in v.dataset) && v.currentTime < p - 5) set(false); p = v.currentTime; };
const io = new IntersectionObserver((e) => { if (!e[0].isIntersecting && !v.muted) set(false); }, { threshold: 0.2 });
b.addEventListener('click', click); v.addEventListener('timeupdate', tick); io.observe(s);
this._snd = () => { b.removeEventListener('click', click); v.removeEventListener('timeupdate', tick); io.disconnect(); };
}).call({}, snd);
    const blur = $('feGaussianBlur', orb), dev = () => blur.setAttribute('stdDeviation', small.matches ? 9 : 15);
    dev(); small.addEventListener('change', dev);
    (function (el) {
if (this._orb) { cancelAnimationFrame(this._orb.raf); this._orb.io.disconnect(); this._orb = null; }
if (!el) return;
const q = (s) => [...el.querySelectorAll(s)], cs = q('[data-c]'), ls = q('[data-l]'), g = q('[data-goo]')[0], ring = q('[data-ring]')[0], bs = q('[data-b]');
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), gold = hex(cs[0].getAttribute('data-c')), col = cs.map((c) => hex(c.getAttribute('data-c')));
const sg = (p, a, b) => { const x = Math.min(1, Math.max(0, (p - a) / (b - a))); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => 'rgb(' + a.map((v, j) => Math.round(v + (b[j] - v) * k)).join(',') + ')';
const blob = (e, x, y, r, w, t, s, ang, st) => {
if (r < 0.5) { e.setAttribute('d', ''); return; }
const N = 14, P = [], ca = Math.cos(ang), sa = Math.sin(ang);
for (let j = 0; j < N; j++) { const a = j / N * 2 * Math.PI, k = r * (1 + w * (0.5 * Math.sin(2 * a + t * 0.9 + s) + 0.34 * Math.sin(3 * a - t * 0.7 + s * 2.3) + 0.16 * Math.sin(5 * a + t * 1.1 + s * 1.7))), u = Math.cos(a) * k * (1 + st), v = Math.sin(a) * k * (1 - st * 0.7); P.push([x + u * ca - v * sa, y + u * sa + v * ca]); }
let d = 'M' + P[0].map((v) => v.toFixed(1)).join(' ');
for (let j = 0; j < N; j++) { const a = P[(j + N - 1) % N], b = P[j], c = P[(j + 1) % N], f = P[(j + 2) % N]; d += 'C' + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (f[0] - b[0]) / 6, c[1] - (f[1] - b[1]) / 6, c[0], c[1]].map((v) => v.toFixed(1)).join(' '); }
e.setAttribute('d', d + 'Z');
};
const PL = ['#F8F5F2', '#D6CCC5', '#F3EEEA', '#C9BEB7'].map(hex), NS = 'http://www.w3.org/2000/svg', sv = g.ownerSVGElement, uid = 'pl' + (window._pl = (window._pl || 0) + 1);
const gr = cs.map((c, i) => { const e = document.createElementNS(NS, 'linearGradient'); e.id = uid + i; e.setAttribute('gradientUnits', 'userSpaceOnUse'); PL.forEach((v, j) => { const st = document.createElementNS(NS, 'stop'); st.setAttribute('offset', [0, .42, .58, 1][j]); st.setAttribute('stop-color', 'rgb(' + v.join(',') + ')'); e.append(st); }); sv.append(e); c.setAttribute('fill', 'url(#' + e.id + ')'); return e; });
bs.forEach((e) => e.setAttribute('fill', 'url(#' + uid + '0)'));
const lay = (e, x, y, w) => { e.setAttribute('x1', x - w); e.setAttribute('y1', y - w); e.setAttribute('x2', x + w); e.setAttribute('y2', y + w); };
const shine = (X, Y, m) => { shine.at = [X, Y, m ? 130 : 230]; lay(gr[0], ...shine.at); };
const paint = (i, c, x, y, r) => { const [X, Y, w] = shine.at, k = (a, b) => a + (b - a) * c; lay(gr[i], k(x, X), k(y, Y), k(r * .8, w)); };
const draw = (p, t) => {
const W = el.clientWidth, H = el.clientHeight, m = W < 900, X = W / 2, Y = H / 2, n = cs.length - 1; shine(X, Y, m);
const S = m ? [[-112, -128, 50], [104, -150, 42], [-100, 44, 42], [116, 4, 46], [-40, 158, 46], [96, 146, 42]] : [[-440, -96, 92], [-210, 132, 76], [-150, -160, 70], [180, 128, 84], [236, -136, 74], [462, 28, 88]];
const L = m ? [[-104, 128, 50], [-47, 126, 39], [14, 116, 47], [74, 142, 41], [127, 122, 49], [194, 116, 41]] : [[-108, 184, 82], [-42, 218, 62], [12, 256, 86], [66, 186, 62], [140, 232, 84], [196, 228, 64]];
const C = m ? 66 : 112, sway = 0.07 * Math.sin(t * 0.45);
const back = sg(p, 0.9, 1), core = sg(p, 0.3, 0.4) * (1 - sg(p, 0.89, 0.95)), pulse = 1 + 0.03 * Math.sin(t * 1.3);
for (let i = 1; i <= n; i++) {
const k = i - 1, a = L[k][0] * Math.PI / 180 + sway + 0.06 * Math.sin(t * 0.6 + k * 1.9), R = L[k][2] * (1 + 0.05 * Math.sin(t * 1.1 + k * 2.6)), into = sg(p, 0.24 + k * 0.012, 0.36 + k * 0.012), out = sg(p, 0.47 + k * 0.012, 0.6 + k * 0.012);
const fx = Math.sin(t * 0.8 + k * 2.1) * (m ? 5 : 13), fy = Math.cos(t * 0.7 + k * 1.7) * (m ? 6 : 13);
const br = L[k][1] * (1 + 0.06 * Math.sin(t * (0.8 + k * 0.07) + k * 2.2)), sx = S[k][0] + fx, sy = S[k][1] + fy;
let x = sx * (1 - into) + Math.cos(a) * br * out, y = sy * (1 - into) + Math.sin(a) * br * out, r = S[k][2] * (1 - into) + R * (0.6 + 0.4 * out) * into, c = into;
x += (sx - x) * back; y += (sy - y) * back; r += (S[k][2] - r) * back; c *= 1 - back;
const live = c * out, dir = Math.atan2(y, x);
blob(cs[i], X + x, Y + y, r, 0.05 + 0.09 * live, t, k * 1.7, dir, 0.1 * live); paint(i, c, X + x, Y + y, r);
const h = Math.hypot(x, y) || 1, md = (C + h - r) / 2 / h;
blob(bs[k], X + x * md, Y + y * md, (m ? 21 : 37) * (1 + 0.14 * Math.sin(t * 0.9 + k * 1.4)) * sg(out, 0.3, 1) * (1 - sg(back, 0, 0.35)), 0.1, t, k * 2.9, dir, 0.5);
ls[i].style.transform = 'translate(' + (X + x) + 'px,' + (Y + y) + 'px) translate(-50%,-50%)'; ls[i].style.opacity = Math.max(1 - sg(into, 0.25, 0.7), sg(out, 0.55, 0.95));
}
blob(cs[0], X, Y, C * core * pulse, 0.12, t, 4.2, 0.2 * Math.sin(t * 0.3), 0.06);
ls[0].style.transform = 'translate(' + X + 'px,' + Y + 'px) translate(-50%,-50%)'; ls[0].style.opacity = sg(core, 0.6, 1);
ring.style.opacity = core;
g.setAttribute('filter', p > 0.22 && p < 0.985 ? 'url(#goo)' : 'none');
};
// 여섯 방울이 스크롤을 따라 "브랜드 전략"으로 뭉쳐진다. 올리면 다시 흩어진다
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, o = { on: false, t: 0, last: 0, p: null };
// 컴퓨터: 타이틀과 그림을 한 화면에 붙잡아 두고, 스크롤한 만큼 효과가 끝까지 진행된 뒤 놓아준다
const pc = matchMedia('(min-width: 900px)'), box = document.createElement('div'), pin = document.createElement('div'), sec = el.parentElement;
let S = 0, D = 0;
if (!still) { sec.insertBefore(box, sec.firstChild); box.append(pin); while (box.nextSibling && !pin.contains(el)) pin.append(box.nextSibling); pin.style.display = 'flow-root'; }
const fit = () => {
if (still) return; if (!pc.matches) { D = 0; box.style.height = pin.style.position = pin.style.top = ''; return; }
const V = innerHeight, k = pin.getBoundingClientRect().width / pin.offsetWidth || 1, h = pin.getBoundingClientRect().height; S = 72 + Math.max(0, (V - 72 - h) / 2); D = h > V ? 0 : V;
pin.style.position = 'sticky'; pin.style.top = S / k + 'px'; box.style.height = (h + D) / k + 'px';
};
fit(); addEventListener('resize', fit); if (document.fonts) document.fonts.ready.then(fit);
const held = (q) => { const s = S - box.getBoundingClientRect().top, Q = q.map((a) => [a[0] < 0 ? a[0] * innerHeight : a[0] * D, a[1]]); if (s <= Q[0][0]) return Q[0][1]; for (let i = 1; i < Q.length; i++) if (s < Q[i][0]) { const a = Q[i - 1], b = Q[i]; return a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0]); } return Q[Q.length - 1][1]; };
const aim = () => {
if (D) return held([[-0.3, 0.1], [0, 0.16], [0.45, 0.44], [0.86, 0.66]]);
const V = innerHeight, f = el.getBoundingClientRect(), c = f.top + f.height / 2, Q = [[Math.max(0.6 * V + f.height / 2, 0.8 * V), 0.1], [0.64 * V, 0.44], [0.45 * V, 0.66]];
if (c >= Q[0][0]) return Q[0][1]; for (let i = 1; i < Q.length; i++) if (c > Q[i][0]) { const a = Q[i - 1], b = Q[i]; return a[1] + (b[1] - a[1]) * (a[0] - c) / (a[0] - b[0]); } return 0.66;
};
el.__draw = draw; el.__aim = aim;
if (still) { const once = () => draw(0.75, 0); once(); addEventListener('resize', once); return; }
const tick = (n) => { if (!o.on) return; const d = o.last ? Math.min(0.05, (n - o.last) / 1000) : 0; o.last = n; o.t += d; const g = aim(); o.p = o.p === null ? g : o.p + (g - o.p) * (1 - Math.exp(-d * 9)); el.__p = o.p; draw(o.p, o.t); requestAnimationFrame(tick); };
new IntersectionObserver((e) => { const v = e[e.length - 1].isIntersecting; if (v === o.on) return; o.on = v; o.last = 0; if (v) requestAnimationFrame(tick); }).observe(el);
draw(0.1, 0);
}).call({}, orb);
  }

  // 문의 접수: Make를 거쳐 노션과 Slack으로 도착한다
  const cf = $('#cform');
  if (cf) {
    const ENDPOINT = 'https://hook.us2.make.com/9wb2ur4hgefz9d4jti9sog7157kaown9';
    const LB = { name: '이름', company: '브랜드, 회사', email: '이메일', website: '웹사이트', message: '내용' };
    const st = $('#cst'), sub = $('#csub'), val = (n) => cf.elements[n].value.trim();
    const esc = (x) => String(x).trim().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const say = (t, n) => { st.textContent = t; if (n) cf.elements[n].focus(); };
    cf.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!val('name')) return say("Please enter your name.", 'name');
      if (!val('company')) return say("Please enter your company or brand.", 'company');
      if (!val('email') || !cf.elements.email.checkValidity()) return say("Please check your email address.", 'email');
      if (!cf.elements.agree.checked) return say("Please agree to the collection of your information.", 'agree');
      const d = Object.fromEntries(new FormData(cf)); delete d.agree;
      const body = JSON.stringify({ source: 'chaeum.cloud/en/contact', kind: '문의', submittedAt: new Date().toISOString(), ...d,
        summary: '*새 문의* ' + [d.name, d.company].filter(Boolean).map(esc).join(' / '),
        text: ['*chaeum 문의가 접수되었습니다.*', ...Object.keys(LB).map((k) => '• ' + LB[k] + ': ' + (esc(d[k] || '') || '-'))].join('\n') });
      sub.disabled = true; say("Sending…");
      try {
        const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
        if (!r.ok) throw 0;
        cf.reset(); say("Thank you. We’ll reply to your email.");
      } catch (_) { say("It didn’t send. Please try again or email marketing@chaeum.cloud."); }
      sub.disabled = false;
    });
    const about = { 'diagnosis-30': "I’d like to book the 30-minute Brand Diagnosis.", 'diagnosis-60': "I’d like to book the 1-hour Brand Diagnosis.", consulting: "I’d like to ask about Brand Consulting.", kit: "I’d like to ask about Creative Kit.", session: "I’d like to ask about Brand Diagnosis." }[new URLSearchParams(location.search).get('about')];
    if (about && !val('message')) cf.elements.message.value = about + '\n';
    const pv = $('.pv', cf), box = $('#pvc');
    pv.addEventListener('click', () => { box.hidden = !box.hidden; pv.setAttribute('aria-expanded', !box.hidden); pv.textContent = box.hidden ? "Details" : "Close"; });
  }
})();
