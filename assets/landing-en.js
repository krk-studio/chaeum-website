(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const chat = function (el) {
const all = this._chats = this._chats || new Map();
all.forEach((v, k) => { if (k === el || !k.isConnected) { v.io.disconnect(); v.ts.forEach(clearTimeout); all.delete(k); } });
if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
const ms = [...el.querySelectorAll('[data-m]')], end = el.querySelector('[data-end]'), ease = 'cubic-bezier(.22,.8,.3,1)', gap = Number(el.dataset.gap) || (end ? 950 : 380), c = { ts: [] }; all.set(el, c);
const parts = (m) => [m.querySelector('[data-t]'), m.querySelector('[data-d]')];
ms.forEach((m) => { m.style.opacity = '0'; }); if (end) end.style.opacity = '0';
const at = (f, t) => c.ts.push(setTimeout(f, t));
const play = () => {
ms.forEach((m, i) => {
const [t, d] = parts(m), s = 150 + i * gap, from = m.dataset.m === 'r' ? 'translate(26px,16px) scale(.92)' : 'translate(-26px,16px) scale(.92)';
at(() => { if (d) { t.style.opacity = '0'; d.style.opacity = '1'; } m.style.opacity = '1'; m.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }], { duration: 420, easing: ease }); }, s);
if (d) at(() => { d.style.opacity = '0'; t.style.opacity = '1'; t.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: ease }); }, s + 560);
});
if (end) at(() => { end.style.opacity = '1'; end.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 700, easing: ease }); }, 150 + ms.length * gap + 350);
};
c.io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { c.io.disconnect(); play(); } }, { threshold: 0, rootMargin: '0px 0px -30% 0px' });
c.io.observe(el);
};
  const flow = function (el) {
if (this._flow) { cancelAnimationFrame(this._flow.raf); this._flow.io.disconnect(); this._flow = null; }
if (!el) return;
const q = (s) => [...el.querySelectorAll(s)], cs = q('[data-c]'), lit = q('[data-lit]'), ln = q('[data-lens]'), tx = q('[data-tx]'), rp = q('[data-rp]')[0], fin = q('[data-fin]')[0];
const sg = (p, a, b) => { const x = Math.min(1, Math.max(0, (p - a) / (b - a))); return x * x * (3 - 2 * x); };
const draw = (s, t) => {
const W = el.clientWidth, H = el.clientHeight, m = W < 900, X = W / 2, Y = H / 2, r = cs[0].offsetWidth / 2, go = sg(s, 6.3, 7.8), out = (1 - sg(s, 11.7, 12.5));
const on = [0.3, 1.5, 2.7, 3.9].map((a) => sg(s, a, a + 0.9)), wide = m ? 12 : 36, over = m ? 26 : 46;
const gap = [1, 2, 3].map((i) => wide - (wide + over) * on[i]), pos = [0]; gap.forEach((g, i) => pos.push(pos[i] + r * 2 + g));
const mid = pos[3] / 2, bob = (i) => Math.sin(t * 0.8 + i * 1.3) * (m ? 2 : 5) * (1 - go);
const P = pos.map((v, i) => m ? [X + bob(i), Y + (v - mid) * (1 - go)] : [X + (v - mid) * (1 - go), Y + bob(i)]);
cs.forEach((c, i) => { c.style.transform = 'translate(' + (P[i][0] - r) + 'px,' + (P[i][1] - r) + 'px)'; lit[i].style.opacity = on[i]; tx[i].style.opacity = 1 - sg(s, 6.2, 6.8); c.style.opacity = (1 - sg(s, 7.5, 8)) * out; });
ln.forEach((l, i) => {
const a = P[i], b = P[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), half = Math.max(0, r - d / 2), chord = Math.sqrt(Math.max(0, r * r - d * d / 4)), k = on[i + 1], flash = Math.sin(Math.PI * sg(s, 1.9 + i * 1.2, 3.1 + i * 1.2));
l.setAttribute('d', half < 0.5 ? '' : 'M0 ' + -chord + 'A' + r + ' ' + r + ' 0 0 1 0 ' + chord + 'A' + r + ' ' + r + ' 0 0 1 0 ' + -chord + 'Z');
l.setAttribute('transform', 'translate(' + (a[0] + b[0]) / 2 + ' ' + (a[1] + b[1]) / 2 + ') rotate(' + Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + ')'); l.style.opacity = k * (0.78 + 0.22 * flash) * (1 - sg(s, 7.7, 8.2)) * out;
});
const fk = sg(s, 7.4, 8.1), z = 0.76 + 0.24 * sg(s, 7.4, 8.4) + 0.012 * Math.sin(t * 1.3) * fk, u = Math.min(1, Math.max(0, (s - 7.7) / 1.8));
fin.style.opacity = fk * out; fin.style.transform = 'translate(' + X + 'px,' + Y + 'px) translate(-50%,-50%) scale(' + z.toFixed(4) + ')'; fin.firstElementChild.style.opacity = sg(s, 7.9, 8.6);
rp.style.opacity = (u > 0 && u < 1 ? 0.7 * (1 - u) : 0) * out; rp.style.transform = 'translate(' + X + 'px,' + Y + 'px) translate(-50%,-50%) scale(' + (1 + 0.55 * (1 - (1 - u) * (1 - u))).toFixed(3) + ')';
};
// 공개 사이트: 네 원이 스크롤을 따라 이어지고 하나로 합쳐진다. 올리면 다시 풀린다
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
if (D) return held([[-0.3, 0.2], [0, 1.4], [0.42, 4.9], [0.55, 6.2], [0.86, 9.6]]);
const V = innerHeight, m = el.clientWidth < 900, f = el.getBoundingClientRect(), c = f.top + f.height / 2, Q = [[Math.max(0.75 * V + f.height / 2, 0.8 * V), 0.2], [(m ? 0.56 : 0.62) * V, 4.9], [(m ? 0.52 : 0.57) * V, 6.2], [(m ? 0.34 : 0.4) * V, 9.6]];
if (c >= Q[0][0]) return Q[0][1]; for (let i = 1; i < Q.length; i++) if (c > Q[i][0]) { const a = Q[i - 1], b = Q[i]; return a[1] + (b[1] - a[1]) * (a[0] - c) / (a[0] - b[0]); } return 9.6;
};
el.__draw = draw; el.__aim = aim;
if (still) { const once = () => draw(5.6, 0); once(); addEventListener('resize', once); return; }
const tick = (n) => { if (!o.on) return; const d = o.last ? Math.min(0.05, (n - o.last) / 1000) : 0; o.last = n; o.t += d; const g = aim(); o.p = o.p === null ? g : o.p + (g - o.p) * (1 - Math.exp(-d * 9)); el.__p = o.p; draw(o.p, o.t); requestAnimationFrame(tick); };
new IntersectionObserver((e) => { const v = e[e.length - 1].isIntersecting; if (v === o.on) return; o.on = v; o.last = 0; if (v) requestAnimationFrame(tick); }).observe(el);
draw(0.2, 0);
};
  const orbc = function (el) {
if (this._orbc) { cancelAnimationFrame(this._orbc.raf); this._orbc.io.disconnect(); this._orbc = null; }
if (!el) return;
const q = (s) => [...el.querySelectorAll(s)], cs = q('[data-c]'), ls = q('[data-l]'), g = q('[data-goo]')[0], ring = q('[data-ring]')[0], bs = q('[data-b]'), ds = q('[data-d]'), fs = q('[data-f]'), rs = q('[data-r]'), list = el.nextElementSibling, cards = [...list.querySelectorAll('[data-step]')], panel = cards.map((c) => c.firstElementChild.lastElementChild);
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
const W = el.clientWidth, H = el.clientHeight, m = W < 900, X = W / 2, Y = Number(m ? el.dataset.ym : el.dataset.y), pos = [], n = cs.length - 1; shine(X, Y, m);
const S = m ? [[-112, -128, 50], [104, -150, 42], [-100, 44, 42], [116, 4, 46], [-40, 158, 46], [96, 146, 42]] : [[-440, -96, 92], [-210, 132, 76], [-150, -160, 70], [180, 128, 84], [236, -136, 74], [462, 28, 88]];
const L = m ? [[-104, 128, 50], [-47, 126, 39], [14, 116, 47], [74, 142, 41], [127, 122, 49], [194, 116, 41]] : [[-108, 164, 73], [-42, 196, 56], [12, 230, 77], [66, 166, 56], [140, 208, 75], [196, 206, 58]];
const C = m ? 66 : 102, sway = 0.07 * Math.sin(t * 0.45);
const back = sg(p, 0.9, 1), core = sg(p, 0.3, 0.4) * (1 - sg(p, 0.89, 0.95)), pulse = 1 + 0.03 * Math.sin(t * 1.3);
for (let i = 1; i <= n; i++) {
const k = i - 1, a = L[k][0] * Math.PI / 180 + sway + 0.06 * Math.sin(t * 0.6 + k * 1.9), R = L[k][2] * (1 + 0.05 * Math.sin(t * 1.1 + k * 2.6)), into = sg(p, 0.24 + k * 0.012, 0.36 + k * 0.012), out = sg(p, 0.43 + k * 0.012, 0.535 + k * 0.012);
const fx = Math.sin(t * 0.8 + k * 2.1) * (m ? 5 : 13), fy = Math.cos(t * 0.7 + k * 1.7) * (m ? 6 : 13);
const br = L[k][1] * (1 + 0.06 * Math.sin(t * (0.8 + k * 0.07) + k * 2.2)), sx = S[k][0] + fx, sy = S[k][1] + fy;
let x = sx * (1 - into) + Math.cos(a) * br * out, y = sy * (1 - into) + Math.sin(a) * br * out, r = S[k][2] * (1 - into) + R * (0.6 + 0.4 * out) * into, c = into;
x += (sx - x) * back; y += (sy - y) * back; r += (S[k][2] - r) * back; c *= 1 - back;
const live = c * out, dir = Math.atan2(y, x);
blob(cs[i], X + x, Y + y, r, 0.05 + 0.09 * live, t, k * 1.7, dir, 0.1 * live); paint(i, c, X + x, Y + y, r);
pos[i] = [X + x, Y + y, r];
const h = Math.hypot(x, y) || 1, md = (C + h - r) / 2 / h;
blob(bs[k], X + x * md, Y + y * md, (m ? 21 : 37) * (1 + 0.14 * Math.sin(t * 0.9 + k * 1.4)) * sg(out, 0.3, 1) * (1 - sg(back, 0, 0.35)), 0.1, t, k * 2.9, dir, 0.5);
ls[i].style.transform = 'translate(' + (X + x) + 'px,' + (Y + y) + 'px) translate(-50%,-50%)'; ls[i].style.opacity = Math.max(1 - sg(into, 0.25, 0.7), sg(out, 0.55, 0.95));
}
blob(cs[0], X, Y, C * core * pulse, 0.12, t, 4.2, 0.2 * Math.sin(t * 0.3), 0.06);
ls[0].style.transform = 'translate(' + X + 'px,' + Y + 'px) translate(-50%,-50%)'; ls[0].style.opacity = sg(core, 0.6, 1);
ring.style.opacity = core;
const er = el.getBoundingClientRect(), lr = list.getBoundingClientRect(), zk = er.width / W || 1, oy = (lr.top - er.top) / zk, ox = (lr.left - er.left) / zk, box = cards.map((c) => [ox + c.offsetLeft, oy + c.offsetTop, c.offsetWidth, c.offsetHeight]), fade = 1 - sg(p, 0.89, 0.93), z = pos[m ? 3 : 5];
box.forEach((b, j) => {
const q0 = box[j - 1], row = j > 0 && Math.abs(b[1] - q0[1]) < 4, side = j > 0 && !row && b[2] < q0[2] * 1.5, s0 = 0.6 + j * 0.044, tm = (v) => Math.min(1, Math.max(0, (p - s0 - v) / 0.022)), lx = b[0] + b[2] * (j === 0 ? 0.5 : m ? (j % 2 ? 0.72 : 0.28) : row ? 0.26 : 0.78), ly = b[1] + 34;
const from = j === 0 ? [z[0], z[1]] : !row ? [!m && side ? q0[0] + q0[2] * 0.12 : lx, q0[1] + q0[3] - 26] : [q0[0] + q0[2] * 0.8, q0[1] + 30], lift = row ? 92 : 0;
[0, 0.004, 0.008].forEach((lag, n) => {
const u = tm(lag), e = ds[j * 3 + n], v = j === 0 ? Math.pow(u, 1.7) : u, x = from[0] + (lx - from[0]) * (j === 0 ? Math.sin(u * Math.PI / 2) : u), y = from[1] + (ly - from[1]) * v - lift * 4 * u * (1 - u);
if (u <= 0 || u >= 1) { e.setAttribute('d', ''); return; }
const R = [m ? 25 : 44, m ? 10 : 17, m ? 6 : 9][n] * sg(u, 0, 0.3), vy = !row ? 1 : (ly - from[1]) - lift * 4 * (1 - 2 * u), vx = j === 0 ? (lx - from[0]) / 400 * (1 - u) : !row ? 0 : lx - from[0];
blob(e, x, y, R, 0.08, t, j * 2 + n, Math.atan2(vy, vx), 0.16);
});
const k = sg(p, s0 + 0.018, s0 + 0.044), far = Math.hypot(Math.max(lx - b[0], b[0] + b[2] - lx), b[3]) * 1.12;
rs[j].setAttribute('x', b[0]); rs[j].setAttribute('y', b[1]); rs[j].setAttribute('width', b[2]); rs[j].setAttribute('height', b[3]); rs[j].setAttribute('rx', m ? 16 : 28);
blob(fs[j], lx, ly, far * k, 0.2 * (1 - 0.7 * k), t * 1.6, j * 2.4, 1.2, 0.12 * (1 - k)); fs[j].style.opacity = fade;
cards[j].firstElementChild.style.color = mix([255, 255, 255], [58, 49, 46], sg(k, 0.12, 0.4) * fade);
});
g.setAttribute('filter', p > 0.22 && p < 0.985 ? 'url(#goo3)' : 'none');
};
// 공개 사이트: 물방울이 스크롤을 따라 움직인다. 내려간 만큼만 진행하고, 올리면 되돌아간다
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
// 도형이 다 만들어진 뒤에 카드가 올라오고, 그때 물방울이 떨어진다
if (D) { const a = held([[-0.3, 0], [0, 0.1], [0.45, 0.43], [0.86, 0.6]]); if (a < 0.6) return a; const V = innerHeight, t0 = cards[0].getBoundingClientRect().top, y = 1 - t0 / V, Q = [[0.1, 0.6]]; let c = 0, last = null;
cards.forEach((e, j) => { const d = (e.getBoundingClientRect().top - t0) / V; c = last !== null && Math.abs(d - last) < 0.01 ? c + 1 : 0; last = d; const s = Math.max(d + 0.14 + c * 0.2, Q[Q.length - 1][0] + 0.001); Q.push([s, 0.6 + j * 0.044], [s + 0.2, 0.6 + (j + 1) * 0.044]); });
if (y <= 0.1) return 0.6; for (let i = 1; i < Q.length; i++) if (y < Q[i][0]) { const u = Q[i - 1], b = Q[i]; return u[1] + (b[1] - u[1]) * (y - u[0]) / (b[0] - u[0]); } return 0.831; }
const V = innerHeight, m = el.clientWidth < 900, f = el.getBoundingClientRect(), k = f.width / el.clientWidth, top = (e) => e.getBoundingClientRect().top - f.top, Q = [[-0.85 * V, 0], [Number(m ? el.dataset.ym : el.dataset.y) * k - 0.5 * V, 0.6]];
cards.forEach((c, j) => { const y = top(c), s = m ? y - 0.72 * V : y - 0.66 * V + j * 0.1 * V, e = m ? y - 0.42 * V : s + 0.1 * V; Q.push([s, 0.6 + j * 0.044], [e, 0.6 + (j + 1) * 0.044]); });
for (let i = 1; i < Q.length; i++) Q[i][0] = Math.max(Q[i][0], Q[i - 1][0] + 1);
const y = -f.top; if (y <= Q[0][0]) return 0; for (let i = 1; i < Q.length; i++) if (y < Q[i][0]) { const a = Q[i - 1], b = Q[i]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); } return 0.831;
};
el.__draw = draw; el.__aim = aim;
if (still) { const once = () => draw(0.87, 0); once(); addEventListener('resize', once); return; }
const tick = (n) => { if (!o.on) return; const d = o.last ? Math.min(0.05, (n - o.last) / 1000) : 0; o.last = n; o.t += d; const g = aim(); o.p = o.p === null ? g : o.p + (g - o.p) * (1 - Math.exp(-d * 9)); el.__p = o.p; draw(o.p, o.t); requestAnimationFrame(tick); };
new IntersectionObserver((e) => { const v = e[e.length - 1].isIntersecting; if (v === o.on) return; o.on = v; o.last = 0; if (v) requestAnimationFrame(tick); }).observe(sec);
draw(0, 0);
};
  const gal = function (el) {
if (!el || el.__gal) return; el.__gal = true;
const S = [...el.querySelectorAll('[data-sl]')], B = [...el.querySelectorAll('[data-th]')]; let n = 0, x0 = null;
const go = (i) => { n = (i + S.length) % S.length; S.forEach((s, j) => { s.style.opacity = j === n ? '1' : '0'; s.style.visibility = j === n ? 'visible' : 'hidden'; }); B.forEach((b, j) => { b.style.boxShadow = j === n ? '0 0 0 2px #4B4545' : 'none'; b.setAttribute('aria-pressed', String(j === n)); }); };
B.forEach((b, i) => { b.onclick = () => go(i); });
el.querySelector('[data-pv]').onclick = () => go(n - 1); el.querySelector('[data-nx]').onclick = () => go(n + 1);
const m = el.querySelector('[data-stage]'); m.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true }); m.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) go(n + (d < 0 ? 1 : -1)); });
go(0);
const O = [...el.querySelectorAll('[data-op]')], U = [...el.querySelectorAll('[data-ol]')]; O.forEach((b, i) => { b.onclick = () => { O.forEach((c, j) => { const y = j === i; c.setAttribute('aria-pressed', String(y)); c.style.background = y ? '#FFFFFF' : 'rgba(255,255,255,0.42)'; c.style.boxShadow = y ? '0 0 0 2px #4B4545' : 'none'; U[j].hidden = !y; }); el.querySelector('[data-price]').textContent = b.dataset.op; }; });
const T = el.querySelector('[data-end]'), C = [...el.querySelectorAll('[data-cd]')]; if (!T) return;
const end = T.dataset.end ? Date.parse(T.dataset.end) : Date.now() + 7 * 864e5 - 1000;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let first = true;
const flip = (u, v) => { const o = u.dataset.v; if (o === v) return; u.dataset.v = v; const H = {}; u.querySelectorAll('[data-h]').forEach((h) => { H[h.dataset.h] = h; h.getAnimations().forEach((a) => a.cancel()); }); const put = (h, t) => { h.firstElementChild.textContent = t; };
put(H.a, v); if (first || calm) { put(H.b, v); return; }
put(H.b, o); put(H.c, o); put(H.d, v); H.c.style.visibility = H.d.style.visibility = 'visible';
H.c.animate([{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-90deg)' }], { duration: 230, easing: 'ease-in', fill: 'both' });
H.d.animate([{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(0deg)' }], { duration: 260, delay: 230, easing: 'cubic-bezier(.3,1.3,.6,1)', fill: 'both' }).onfinish = () => { put(H.b, v); H.c.style.visibility = H.d.style.visibility = 'hidden'; }; };
const tick = () => { if (!el.isConnected) { clearInterval(iv); return; } const r = Math.floor((end - Date.now()) / 1000);
if (r < 0) { clearInterval(iv); el.querySelectorAll('[data-sale]').forEach((x) => { x.style.display = 'none'; }); const P = el.querySelector('[data-price]'); P.textContent = P.dataset.price; return; }
[Math.floor(r / 86400), Math.floor(r / 3600) % 24, Math.floor(r / 60) % 60, r % 60].forEach((v, i) => { flip(C[i], String(v).padStart(2, '0')); }); };
const iv = setInterval(tick, 1000); tick(); first = false;
};
  const box = {};
  $$('[data-chat]').forEach((e) => chat.call(box, e)); $$('[data-gal]').forEach((e) => gal.call({}, e));
  if ($('[data-flow]')) { const f = $('[data-flow]'); flow.call({}, f); }
  if ($('[data-orbc]')) { const f = $('[data-orbc]'), s = matchMedia('(max-width: 899px)'), b = $('feGaussianBlur', f), d = () => b.setAttribute('stdDeviation', s.matches ? 9 : 15); d(); s.addEventListener('change', d); orbc.call({}, f); }

  // 따라다니는 막대: 구간 끝에 걸려 밀려 올라가기 전에 먼저 사라진다
  $$('[data-stick]').forEach((b) => { const z = b.parentElement, f = () => b.classList.toggle('off', z.getBoundingClientRect().bottom < innerHeight + 60); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); f(); });

  // 진단: 고른 시간을 신청 페이지로 넘긴다
  const buy = $('a[href^="/en/contact?about=diagnosis"]');
  if (buy) $$('[data-op]').forEach((b, i) => b.addEventListener('click', () => { buy.href = '/en/contact?about=diagnosis-' + (i ? 60 : 30); }));

  // 키트: 내 이야기 카드 고르기
  const needs = $$('[data-need]'), st = needs.length && $('[role=status]', needs[0].closest('section'));
  needs.forEach((b) => b.addEventListener('click', () => {
    const y = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', y); $('[data-on]', b).hidden = !y;
    const n = needs.filter((x) => x.getAttribute('aria-pressed') === 'true').length;
    st.textContent = n ? n + (n > 1 ? ' of these sound' : ' of these sounds') + ' like you. Start with your brand.' : "If even one fits, start with your brand.";
  }));

  // 키트: 출시 알림 신청. 문의와 같은 길로 노션과 Slack에 도착한다
  const nf = $('#nform');
  if (nf) nf.addEventListener('submit', async (e) => {
    e.preventDefault();
    const m = nf.elements.email, s = $('#nst'), b = $('button[type=submit]', nf), email = m.value.trim();
    if (!email || !m.checkValidity()) { s.textContent = '이메일 주소를 확인해 주세요.'; return m.focus(); }
    if (!nf.elements.agree.checked) { s.textContent = '개인정보 수집에 동의해 주세요.'; return nf.elements.agree.focus(); }
    b.disabled = true; s.textContent = '보내는 중이에요.';
    const safe = email.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    try {
      const r = await fetch('https://hook.us2.make.com/9wb2ur4hgefz9d4jti9sog7157kaown9', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ source: 'chaeum.cloud/creative-kit', kind: '문의', submittedAt: new Date().toISOString(), name: '출시 알림', email, message: 'Creative Kit 출시 알림 신청', summary: '*Creative Kit 출시 알림 신청* ' + safe, text: '*Creative Kit 출시 알림 신청*\n• 이메일: ' + safe }) });
      if (!r.ok) throw 0;
      nf.reset(); s.textContent = '신청됐어요. 출시하면 가장 먼저 알려 드릴게요.';
    } catch (_) { s.textContent = '보내지 못했어요. 다시 누르거나 hanna@chaeum.cloud로 보내 주세요.'; }
    b.disabled = false;
  });
})();
// 유리 말풍선: 이음새가 보이지 않게 실제 크기에 맞춘 한 장으로 그린다
(() => {
  const L = document.querySelectorAll('.l124,.l267,.l280,.l456'); let n = 0;
  const stops = (a, b) => `<stop offset="0" stop-color="#fff" stop-opacity="${a}"/><stop offset=".42" stop-color="#fff" stop-opacity="${b}"/><stop offset="1" stop-color="#fff" stop-opacity="${b}"/>`;
  L.forEach((el) => {
    const id = 'gl' + n++; let key = '';
    const draw = () => {
      const c = getComputedStyle(el), R = +c.getPropertyValue('--r'), t = +c.getPropertyValue('--t'), W = parseFloat(c.width), H = parseFloat(c.height), k = [R, t, W, H].join();
      if (!R || !W || !H || k === key) return; key = k;
      const a = .5, r = R - a, d = `M${t + a} ${R}A${r} ${r} 0 0 1 ${t + R} ${a}H${W - R}A${r} ${r} 0 0 1 ${W - a} ${R}V${H - R}A${r} ${r} 0 0 1 ${W - R} ${H - a}H1C${t * .66} ${H - R * .14} ${t + a} ${H - R * .5} ${t + a} ${H - R}Z`;
      el.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;left:0;top:0;display:block;overflow:visible"><defs><linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1">${stops(.27, .14)}</linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1">${stops(.66, .3)}</linearGradient></defs><path d="${d}" fill="#211C1A" fill-opacity=".3"/><path d="${d}" fill="url(#${id}f)" stroke="url(#${id}s)"/></svg>`;
    };
    draw();
    if (window.ResizeObserver) new ResizeObserver(draw).observe(el); else addEventListener('resize', draw);
  });
})();
