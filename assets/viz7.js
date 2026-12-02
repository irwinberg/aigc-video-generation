/* v9 组件：开场后的过渡页、便签规则两页、机器人认猫墙、机器人说一句话、滚动胶卷、案例墙 2、一句话页（胶卷底图） */
(function () {
  const V = window.VIZ, $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const rv = (root) => (k) => $$(root, '[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= k));
  const bgi = (s, pos) => `background-image:url('${s}')${pos ? ';background-position:' + pos : ''}`;
  const P = V._props;
  const vids = (el, on) => $$(el, 'video').forEach(v => on ? v.play().catch(() => {}) : v.pause());
  const ARROW = '<svg class="arw" viewBox="0 0 120 24" fill="none"><path d="M2 12 H112" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M100 2 L116 12 L100 22" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* 开场后的过渡页：大金人 + 课程名 */
  V.title = (el, o) => {
    el.innerHTML = `<div class="tt8" style="${bgi(o.bg)}"><i class="sh"></i><div class="tx"><div class="k">${o.kicker}</div><h2>${o.title}</h2><div class="s">${o.sub}</div></div></div>`;
    return { steps: 0, show() {} };
  };

  /* 便签：一张猫照片 → 一条条写成便签规则 */
  const NOTE_C = ['#ffe873', '#ffc6d9', '#bdf0c9', '#bfe3ff'];
  V.notes = (el, o) => {
    el.innerHTML = `<div class="nt8"><div class="ph">${P.pola({ img: o.cat, cap: '一只猫', rot: -2, tape: 'left:50%;top:-14px;margin-left:-58px' })}</div>
      <div class="ns">${o.rules.map((r, i) => `<div class="pn8 r" data-k="${i + 1}" style="--c:${NOTE_C[i % 4]};--r:${[-3, 2.5, 1.5, -2][i % 4]}deg"><b>${i + 1}</b>${r}</div>`).join('')}</div>
      <div class="arr8 r" data-k="1">${ARROW}<span>人把看到的，写成规则</span></div></div>`;
    return { steps: o.rules.length, show: rv(el) };
  };

  /* 按便签认一认：普通猫 / 没毛的猫 */
  V.judge = (el, o) => {
    const col = (img, cap, res, ok, k) => `<div class="jc r" data-k="0"><div class="pic">${P.pola({ img, cap, rot: k === 1 ? -2 : 2 })}<div class="stp8 ${ok ? 'ok' : 'no'} r" data-k="${k}">${res}</div></div>
      <div class="chk">${o.rules.map((r, i) => { const bad = !ok && i === o.fail; return `<div class="mn8"><span>${r}</span><b class="r ${bad ? 'no' : 'ok'}" data-k="${k}">${bad ? '✗' : '✓'}</b></div>`; }).join('')}</div></div>`;
    el.innerHTML = `<div class="jd8">${col(o.cat, '普通的猫', '是猫 ✓', true, 1)}${col(o.odd, '没毛的猫', '"不是猫" ✗', false, 2)}<div class="why r" data-k="3">规则写不全：世上的例外太多了</div></div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 机器人认猫：摊开一大墙照片，是猫的打勾，不是猫的打叉 */
  V.learnai2 = (el, o) => {
    const N = 40, nonPos = [3, 9, 14, 19, 26, 29, 33, 38], oddPos = 22, tiles = []; let ci = 0, ni = 0;
    for (let i = 0; i < N; i++) { if (i === oddPos) tiles.push({ s: o.odd, cat: 1, odd: 1 }); else if (nonPos.includes(i)) tiles.push({ s: o.non[ni++ % o.non.length], cat: 0 }); else tiles.push({ s: o.cats[ci++ % o.cats.length], cat: 1 }); }
    el.innerHTML = `<div class="la9"><div class="hd">给 AI 看一大堆照片：几万、几百万张</div>
      <div class="wall9">${tiles.map((t, i) => `<div class="t9 ${t.odd ? 'odd' : ''}" style="${bgi(t.s)};--d:${(i * .045).toFixed(2)}s"><b class="mk ${t.cat ? 'ok' : 'no'}">${t.cat ? '✓' : '✗'}</b>${t.odd ? '<span class="ol">没毛的，也认出来了</span>' : ''}</div>`).join('')}</div>
      <div class="bot9"><img src="${o.robot}"><div class="bb r" data-k="1">是猫的打 ✓，不是猫的打 ✗<br><small>我自己总结出"猫长什么样"</small></div></div>
      <div class="def r" data-k="3">AI ＝ 看大量例子，<b>自己学会规律</b>的程序</div></div>`;
    const box = el.firstChild, base = rv(el);
    return { steps: 3, show(k) { base(k); box.classList.toggle('scan', k >= 1); box.classList.toggle('odd', k >= 2); } };
  };

  /* AI 视频三步：机器人说一句话（真实对话气泡） → 出图 → 动起来 */
  V.steps3c = (el, o) => {
    el.innerHTML = `<div class="s3"><div><div class="s3m tk9"><img class="rb" src="${o.robot}"><div class="bub9"><span class="ty"></span></div></div><div class="s3n"><b>01</b><span>说一句话</span></div></div>
      <div class="s3a r" data-k="1">→</div><div class="r" data-k="1"><div class="s3m"><img src="${o.img}"></div><div class="s3n"><b>02</b><span>出一张图</span></div></div>
      <div class="s3a r" data-k="2">→</div><div class="r" data-k="2"><div class="s3m"><video src="${o.video}" muted loop playsinline></video></div><div class="s3n"><b>03</b><span>让它动起来</span></div></div></div>`;
    const ty = $(el, '.ty'), v = $(el, 'video'); let timer, n = 0;
    timer = setInterval(() => { n++; ty.textContent = o.prompt.slice(0, n); if (n >= o.prompt.length) clearInterval(timer); }, 110);
    const base = rv(el);
    return { steps: 2, show(k, instant) { base(k); if ((instant && k > 0) || k >= 1) { clearInterval(timer); ty.textContent = o.prompt; } if (k >= 2) v.play().catch(() => {}); else v.pause(); }, destroy() { clearInterval(timer); v.pause(); } };
  };

  /* 行业四个时期：一条胶卷从右往左走，正中间亮的就是当前时期，右边一台真实的摄影机 */
  V.camera2 = (el, o) => {
    const S = o.stages, F = [], FW = 300, G = 16, CX = 560;
    S.forEach((s, si) => s.frames.forEach(f => F.push(Object.assign({ si }, f))));
    el.innerHTML = `<div class="cm9"><div class="belt"><div class="rail">${F.map(f => `<div class="f9" data-si="${f.si}">${f.vid ? `<video src="${f.vid}" muted loop playsinline autoplay preload="auto"></video>` : `<div class="kb" style="${bgi(f.img)}"></div>`}</div>`).join('')}</div></div>
      <i class="spot"></i><img class="cam" src="${o.cam}">
      ${S.map((s, i) => `<div class="lb" data-i="${i}"><div class="nm"><b>${s.name}</b><span>${s.years}</span></div><div class="mk">${s.mark}</div></div>`).join('')}</div>`;
    vids(el, true);
    const rail = $(el, '.rail'), fs = $$(el, '.f9'), lbs = $$(el, '.lb');
    const at = (k) => { let a = F.findIndex(f => f.si === k), n = F.filter(f => f.si === k).length; const mid = (a + n / 2) * (FW + G) - G / 2; rail.style.transform = `translateX(${CX - mid}px)`;
      fs.forEach(f => f.classList.toggle('on', +f.dataset.si === k)); lbs.forEach(l => l.classList.toggle('on', +l.dataset.i === k)); };
    return { steps: S.length - 1, show(k) { at(k); }, destroy() { vids(el, false); } };
  };

  /* 案例墙 2：视频铺满，只留点赞数；鼠标移到哪个播哪个；标签放在视频角上 */
  const HEART = '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2.2 4.5 6 4.1c2.2-.2 3.9 1 6 3.2 2.1-2.2 3.8-3.4 6-3.2 3.8.4 5.6 4.3 4 7.6C19.5 16.4 12 21 12 21z" fill="#fff"/></svg>';
  V.cases2 = (el, o) => {
    const C = o.cats;
    el.innerHTML = `<div class="cs9"><div class="nav">${C.map((c, i) => `<div class="ci" data-i="${i}"><b>${c.name}</b><span>${c.items.length}</span></div>`).join('')}</div><div class="wall"></div></div>`;
    const wall = $(el, '.wall'), nav = $$(el, '.ci');
    const tile = (it, big) => { const src = big ? (it.full || it.clip) : it.clip;
      return `<div class="cv ${big ? 'big' : ''}">${src ? `<video src="${src}" poster="${it.cover}" muted loop playsinline preload="${big ? 'auto' : 'metadata'}"></video>` : `<div class="m" style="${bgi(it.cover)}"></div>`}
        ${it.sub ? `<i class="tg">${it.sub}</i>` : ''}<div class="lk">${HEART}<span>${it.likes_text}</span></div></div>`; };
    const set = (i) => { const c = C[i]; nav.forEach((n, j) => n.classList.toggle('cur', j === i)); vids(wall, false);
      wall.innerHTML = `<div class="wh"><div class="t">${c.name}</div><div class="d">${c.say}</div></div><div class="grid">${c.items.slice(0, 9).map((it, j) => tile(it, j === 0)).join('')}</div>`;
      const vs = $$(wall, 'video'); vs.forEach(v => { const t = v.closest('.cv'); t.onmouseenter = () => { vs.forEach(x => x !== v && x.pause()); v.play().catch(() => {}); }; t.onmouseleave = () => { if (!t.classList.contains('big')) { v.pause(); const m = $(wall, '.cv.big video'); if (m) m.play().catch(() => {}); } }; });
      const mv = $(wall, '.cv.big video'); if (mv) mv.play().catch(() => {}); };
    nav.forEach(n => n.onclick = () => set(+n.dataset.i));
    return { steps: C.length - 1, show(k) { set(k); }, destroy() { vids(el, false); } };
  };

  /* 一句话页：上下两段胶卷（透明底图），中间宋体大字，"→" 换成细长箭头 */
  V.state = (el, o) => {
    el.innerHTML = `<div class="st9 ${o.big ? 'big' : ''}"><img class="ft" src="assets/img/film_top.webp"><img class="fb" src="assets/img/film_bot.webp">
      <div class="tx"><div class="k">${o.k || '这一部分，记住一句话'}</div>${o.lines.map(l => `<div class="ln">${l.replace('→', ARROW)}</div>`).join('')}</div></div>`;
    return { steps: 0, show() {} };
  };
})();
