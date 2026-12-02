/* v8 组件：什么是 AI（拆成两页）、AI 视频三步（第一步换成一个人说话） */
(function () {
  const V = window.VIZ, $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const rv = (root) => (k) => $$(root, '[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= k));
  const bgi = (s) => `background-image:url('${s}')`;
  const P = V._props;

  /* 什么是 AI ①：以前的电脑，人把规则写死 */
  V.rules = (el, o) => {
    el.innerHTML = `<div class="ru8">
      <div class="book"><div class="bh">电脑的规则 <small>（人一条条写好的）</small></div>
        ${o.rules.map((r, i) => `<div class="rl"><span class="n">${i + 1}</span><span class="t">${r}</span><b class="c1">✓</b><b class="c2 ${i === o.fail ? 'no' : ''}">${i === o.fail ? '✗' : '✓'}</b></div>`).join('')}
        <div class="end">全都对上 → <b>是猫</b></div></div>
      <div class="tests">
        <div class="tc r" data-k="1">${P.pola({ img: o.cat, cap: '这只：普通的猫', rot: -3 })}<div class="stp ok">是猫 ✓</div></div>
        <div class="tc r" data-k="2">${P.pola({ img: o.odd, cap: '这只：没毛的猫', rot: 3 })}<div class="stp no">"不是猫" ✗</div></div>
      </div>
      <div class="why r" data-k="3">规则写不全：世上的例外太多了</div></div>`;
    const base = rv(el), box = el.firstChild;
    return { steps: 3, show(k) { base(k); box.classList.toggle('t1', k === 1); box.classList.toggle('t2', k >= 2); } };
  };

  /* 什么是 AI ②：给它看一大堆猫，自己找规律 */
  V.learnai = (el, o) => {
    el.innerHTML = `<div class="la8">
      <div class="cwall">${o.cats.slice(0, 24).map((s, i) => `<i style="${bgi(s)};--d:${(i * .05).toFixed(2)}s"></i>`).join('')}<div class="lb">给它看一大堆猫的照片：几万、几百万张</div></div>
      <div class="mid r" data-k="1"><div class="ar">→</div><div class="ai">AI</div><div class="tx">自己找出<br>"猫长什么样"</div><div class="ar">→</div></div>
      <div class="test r" data-k="2">${P.pola({ img: o.odd, cap: '同一只没毛的猫', rot: 3 })}<div class="stp ok">是猫 ✓</div><div class="nt">这次认对了</div></div>
      <div class="def r" data-k="3">AI ＝ 看大量例子，<b>自己学会规律</b>的程序</div></div>`;
    return { steps: 3, show: rv(el) };
  };

  /* AI 视频三步：一个人说一句话 → 出一张图 → 动起来 */
  const PERSON = `<svg viewBox="0 0 200 230" class="pp"><defs><linearGradient id="ppB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd24d"/><stop offset="1" stop-color="#e0a600"/></linearGradient></defs>
    <path d="M22 230 Q24 168 100 156 Q176 168 178 230 Z" fill="url(#ppB)"/><path d="M80 150 h40 v22 q-20 12 -40 0 Z" fill="#e7b896"/>
    <circle cx="100" cy="98" r="50" fill="#f3cfae"/><path d="M50 98 Q46 40 100 38 Q156 40 150 98 Q146 66 116 60 Q96 74 62 70 Q54 80 50 98 Z" fill="#2b2420"/>
    <circle cx="80" cy="104" r="5" fill="#2b2420"/><circle cx="120" cy="104" r="5" fill="#2b2420"/><path d="M70 92 q10 -6 20 0 M110 92 q10 -6 20 0" stroke="#2b2420" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="70" cy="122" r="7" fill="#f0a98f" opacity=".6"/><circle cx="130" cy="122" r="7" fill="#f0a98f" opacity=".6"/>
    <ellipse class="mouth" cx="100" cy="128" rx="11" ry="7" fill="#8a3b2e"/>
    <g class="waves" fill="none" stroke="#FFC200" stroke-width="4" stroke-linecap="round"><path d="M160 112 q10 10 0 22"/><path d="M172 104 q16 18 0 38"/></g></svg>`;
  V.steps3b = (el, o) => {
    el.innerHTML = `<div class="s3"><div><div class="s3m talk8">${PERSON}<div class="bub"><span class="ty"></span><i></i></div></div><div class="s3n"><b>01</b><span>说一句话</span></div></div>
      <div class="s3a r" data-k="1">→</div><div class="r" data-k="1"><div class="s3m"><img src="${o.img}"></div><div class="s3n"><b>02</b><span>出一张图</span></div></div>
      <div class="s3a r" data-k="2">→</div><div class="r" data-k="2"><div class="s3m"><video src="${o.video}" muted loop playsinline></video></div><div class="s3n"><b>03</b><span>让它动起来</span></div></div></div>`;
    const ty = $(el, '.ty'), v = $(el, 'video'), tk = $(el, '.talk8'); let timer, n = 0;
    tk.classList.add('talking');
    timer = setInterval(() => { n++; ty.textContent = o.prompt.slice(0, n); if (n >= o.prompt.length) { clearInterval(timer); tk.classList.remove('talking'); } }, 110);
    const base = rv(el);
    return { steps: 2, show(k, instant) { base(k); if (instant && k > 0 || k >= 1) { clearInterval(timer); ty.textContent = o.prompt; tk.classList.remove('talking'); } if (k >= 2) v.play().catch(() => {}); else v.pause(); }, destroy() { clearInterval(timer); v.pause(); } };
  };
})();
