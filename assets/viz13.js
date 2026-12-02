/* v13 组件（2026-12-03 结构重排）：理论部分按"一条视频里有什么"讲，每样东西都是：出过什么问题 → 用什么解决 → 操作注意。
   类名统一 n13- 前缀（.r/.on 是全局的逐步出现）。 */
(function () {
  const V = window.VIZ, $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const rv = (root) => (k) => $$(root, '[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= k));
  const bgi = (s) => `background-image:url('${s}')`;
  const op = (k, t, label) => `<div class="n13op r" data-k="${k}"><small>${label || '操作注意'}</small><span>${t}</span></div>`;
  /* 彩色雪花（只生成一次） */
  let NZ = null;
  const noise = () => {
    if (NZ) return NZ;
    const c = document.createElement('canvas'); c.width = c.height = 120;
    const x = c.getContext('2d'), d = x.createImageData(120, 120);
    for (let i = 0; i < d.data.length; i += 4) { d.data[i] = Math.random() * 255; d.data[i + 1] = Math.random() * 255; d.data[i + 2] = Math.random() * 255; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); return (NZ = c.toDataURL());
  };

  /* 01 以前的动画：一个大视频循环放（素材没到就显示占位），下面三句一步步出 */
  V.xiyou13 = (el, o) => {
    const pl = o.pills.map((p, i) => (i ? `<i class="n13ar r" data-k="${i + 1}">→</i>` : '') + `<span class="n13pl r" data-k="${i + 1}">${p}</span>`).join('');
    el.innerHTML = `<div class="n13xy"><div class="n13scr"><video src="${o.src}" muted loop playsinline autoplay preload="auto"></video>
      <div class="n13ph"><b>▶</b><span>${o.ph}</span></div><i class="n13hint">点画面：开 / 关声音</i></div><div class="n13pls">${pl}</div></div>`;
    const v = $(el, 'video'), box = $(el, '.n13scr');
    v.addEventListener('error', () => box.classList.add('miss'));
    v.onclick = () => { v.muted = !v.muted; box.classList.toggle('snd', !v.muted); };
    return { steps: o.pills.length, show: rv(el), destroy() { v.pause(); } };
  };

  /* 02 什么是视频（上美动画版）：放大的一张 → 拆开 12 张 → 每两张一模一样 → 连着放；再问"一秒最多多少张"，最后算 1440 */
  V.fps13 = (el, o) => {
    const F = o.frames, FS = o.fsteps, nf = FS.length;
    el.innerHTML = `<div class="n13fp"><div class="n13fa"><div class="n13fv">
        <div class="n13g12">${F.map((s, i) => `<div class="n13f ${i % 2 ? 'b' : 'a'}" style="${bgi(s)}"><span>${i + 1}</span>${i % 2 ? '<em>同上</em>' : ''}</div>`).join('')}</div>
        <div class="n13pl2"><div class="n13pi" style="${bgi(F[0])}"></div><div class="n13pn2">第 1 张</div></div></div>
        <div class="n13fc"></div></div>
      <div class="n13fb"><div class="n13q">${o.q}</div>
        <div class="n13nums">${o.nums.map((n, i) => `<div class="n13nm r" data-k="${i + 1}"><b>${n[0]}</b><span>${n[1]}</span><small>${n[2]}</small></div>`).join('')}</div>
        <div class="n13calc r" data-k="${o.nums.length + 1}">${o.calc}</div></div></div>`;
    const root = $(el, '.n13fp'), pi = $(el, '.n13pi'), pn = $(el, '.n13pn2'), cap = $(el, '.n13fc'), fr = $$(el, '.n13f'), base = rv($(el, '.n13fb'));
    let t = null, idx = 0;
    const set = (i) => { idx = i; pi.style.backgroundImage = `url('${F[i]}')`; pn.textContent = `第 ${i + 1} 张`; fr.forEach((f, j) => f.classList.toggle('cur', j === i)); };
    const play = (on) => { clearInterval(t); t = null; if (on) t = setInterval(() => set((idx + 1) % F.length), 1000 / (o.fps || 8)); };
    return {
      steps: nf - 1 + o.nums.length + 1,
      show(k) {
        const st = FS[Math.min(k, nf - 1)];
        root.dataset.m = st.m; cap.innerHTML = st.cap; play(st.m === 'play'); if (st.m !== 'play') set(0);
        root.classList.toggle('b', k > nf - 1); base(k - (nf - 1));
        if (k > nf - 1) play(false);
      },
      destroy() { clearInterval(t); }
    };
  };

  /* 04 一条视频里有什么：三大元素（主体、一致性、镜头）+ 再补两个问题（声音、时长） */
  V.three13 = (el, o) => {
    const n = o.three.length;
    el.innerHTML = `<div class="n13t3"><div class="n13sq">${o.q}</div>
      <div class="n13big3">${o.three.map((t, i) => `<div class="n13e r" data-k="${i + 1}"><em>0${i + 1}</em><b>${t[0]}</b><span>${t[1]}</span></div>`).join('')}</div>
      <div class="n13more r" data-k="${n + 1}"><small>再补两个问题</small>${o.more.map(t => `<span><b>${t[0]}</b>${t[1]}</span>`).join('')}</div>
      ${op(n + 2, o.order, '每一样，都这么看')}</div>`;
    return { steps: n + 2, show: rv(el) };
  };

  /* 一致性 · 为什么会闪：2023 年的大脑 UNet，本来是"分块认东西"的（路况、脑部 CT），一小块一小块地看 */
  V.unet13 = (el, o) => {
    const ex = (x, k) => `<div class="n13ux r" data-k="${k}"><div class="n13uh">${x.t}</div><div class="n13up ${x.sq ? 'sq' : ''}"><img src="${x.in}"><i>→</i><img src="${x.out}"></div><p>${x.cap}</p></div>`;
    el.innerHTML = `<div class="n13un"><div class="n13urow">${ex(o.a, 1)}${ex(o.b, 2)}</div>
      <div class="n13uw r" data-k="3"><div class="n13grid sm" style="${bgi(o.img)}"><i class="n13mag"></i></div><div class="n13ut"><b>${o.weak[0]}</b><span>${o.weak[1]}</span></div></div></div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 04 一条视频里有什么：三大元素 → 拆成六样（胶片） → 每样都这么看 */
  V.six13 = (el, o) => {
    el.innerHTML = `<div class="n13six"><div class="n13sq">${o.q}</div>
      <div class="n13thr r" data-k="1"><small>${o.threeLabel}</small>${o.three.map(t => `<b>${t}</b>`).join('<i>·</i>')}</div>
      <div class="n13strip r" data-k="2">${o.six.map((s, i) => `<div class="n13fr"><em>0${i + 1}</em><b>${s.ic}</b><span>${s.t}</span><small class="${s.extra ? 'x' : ''}">${s.from}</small></div>`).join('')}</div>
      ${op(3, o.order, '每一样，都这么看')}</div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 07 怎么画成你要的：左"学的时候"（配文只有"好看" → 重写详细说明），右"用的时候"（每一小块去你那句话里找） */
  V.ask13 = (el, o) => {
    const P = [40, 108, 176, 244, 312], BX = 184, BY = 152;
    const lines = o.words.map((w, i) => `<line x1="${BX}" y1="${BY}" x2="430" y2="${P[i] + 26}" class="${i === o.hit ? 'hit' : ''}"/>`).join('');
    el.innerHTML = `<div class="n13ask">
      <div class="n13pn"><div class="n13hd">学的时候</div><div class="n13in">
        <div class="n13pic" style="${bgi(o.learnImg)}"></div>
        <div class="n13cap n13ca r" data-k="1"><small>网上的配文</small><b>"好看"</b><em class="no">✗ 学不到：哪句话对应哪个画面</em></div>
        <div class="n13cap n13cb r" data-k="2"><small>AI 重写的详细说明</small><p>${o.detail}</p><em class="ok">✓ 先重写说明，再拿来练</em></div></div></div>
      <div class="n13pn r" data-k="3"><div class="n13hd">用的时候</div><div class="n13in">
        <div class="n13bub">${o.bubble}</div>
        <div class="n13pic nz" style="${bgi(o.useImg)}"><i style="${bgi(noise())}"></i></div><b class="n13box"></b>
        <svg class="n13ln" viewBox="0 0 700 420">${lines}</svg>
        ${o.words.map((w, i) => `<span class="n13w ${i === o.hit ? 'hit' : ''}" style="top:${P[i]}px">${w}</span>`).join('')}</div></div>
      ${op(4, o.so)}</div>`;
    const root = $(el, '.n13ask'), base = rv(el);
    return { steps: 4, show(k) { base(k); root.classList.toggle('s2', k >= 2); } };
  };

  /* 10 DiT：旧大脑一块块看 → 新大脑每块都看到所有块 → 扩散 + Transformer = DiT → 大脑越大画得越好 */
  V.dit13 = (el, o) => {
    const N = 6, C = 240 / N, c = (i) => i * C + C / 2, from = [2, 1];
    const all = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) all.push(`<line x1="${c(from[0])}" y1="${c(from[1])}" x2="${c(x)}" y2="${c(y)}"/>`);
    el.innerHTML = `<div class="n13dit"><div class="n13dtop">
      <div class="n13cards">
        <div class="n13dc r" data-k="1"><div class="n13dh"><small>旧大脑 · UNet</small>拿着放大镜，一块块看</div>
          <div class="n13grid" style="${bgi(o.img)}"><i class="n13mag"></i>
            <svg viewBox="0 0 240 240"><line class="far" x1="${c(0)}" y1="${c(0)}" x2="${c(5)}" y2="${c(5)}"/></svg><b class="n13x">✗</b></div>
          <div class="n13dn">离得远的两块，联系不上</div></div>
        <div class="n13dc r" data-k="2"><div class="n13dh"><small>新大脑 · Transformer</small>每一块，都能看到所有块</div>
          <div class="n13grid" style="${bgi(o.img)}"><svg viewBox="0 0 240 240">${all.join('')}</svg><i class="n13me" style="left:${from[0] * C}px;top:${from[1] * C}px"></i></div>
          <div class="n13dn">这一秒的脸，和 10 秒后的脸，对得上</div></div></div>
      <div class="n13scale">${o.scale.map(s => `<div><div class="n13si" style="${bgi(s[1])}"></div><b>算力 ${s[0]}</b></div>`).join('<i>→</i>')}<p>${o.scaleCap}</p></div></div>
      <div class="n13eq r" data-k="3"><span><b>扩散</b><small>画法</small></span><i>+</i><span><b>Transformer</b><small>大脑</small></span><i>=</i><span class="y"><b>DiT</b></span><em>${o.year}</em></div></div>`;
    const root = $(el, '.n13dit'), base = rv(el);
    return { steps: 4, show(k) { base(k); root.classList.toggle('s4', k >= 4); } };
  };

  /* 11 它只被考过"像不像"：考核表 + 三个低级错误 */
  const ICON = {
    ball: `<svg viewBox="0 0 120 90"><path d="M60 6 V40" class="dash"/><line x1="8" y1="62" x2="112" y2="62" class="fl"/><clipPath id="n13c1"><rect x="0" y="0" width="120" height="62"/></clipPath><circle cx="60" cy="66" r="16" class="b"/><circle cx="60" cy="66" r="16" class="b2" clip-path="url(#n13c1)"/></svg>`,
    foot: `<svg viewBox="0 0 120 90"><line x1="8" y1="66" x2="112" y2="66" class="fl"/><ellipse cx="44" cy="58" rx="16" ry="7" class="b2"/><ellipse cx="82" cy="58" rx="16" ry="7" class="b2"/><path d="M14 50h18M10 56h18M16 62h14" class="mv"/></svg>`,
    glass: `<svg viewBox="0 0 120 90"><path d="M12 70l8-10 6 9zM28 72l10-8 3 9zM16 58l9 2-6 6z" class="b2"/><path d="M50 52h14" class="mv"/><path d="M60 46l6 6-6 6" class="mv"/><path d="M80 24h28l-4 46h-20z" class="b2"/></svg>`
  };
  V.exam13 = (el, o) => {
    el.innerHTML = `<div class="n13ex">
      <div class="n13card r" data-k="1"><div class="n13ct">${o.cardTitle}</div>
        ${o.rows.map(r => `<div class="n13row"><span>${r[0]}</span>${r[1] ? `<i class="n13bar"><i style="width:${r[1]}%"></i></i><b class="ok">✓ ${r[1]} 分</b>` : `<i class="n13nob">不考</i>`}</div>`).join('')}
        <div class="n13cf">${o.cardFoot}</div></div>
      <div class="n13eg r" data-k="2">${o.cases.map(x => `<div class="n13ei">${ICON[x[0]]}<span>${x[1]}</span></div>`).join('')}</div>
      ${op(3, o.so)}</div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 12 镜头：推拉摇移 → 文字说不清 → 告诉它相机路线（运镜插件） */
  V.cam13 = (el, o) => {
    el.innerHTML = `<div class="n13cam">
      <div class="n13mv">${o.moves.map(m => `<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')}</div>
      <div class="n13cr">
        <div class="n13pr r" data-k="1"><span class="n13pt">"${o.prompt}"</span><em class="no">✗ ${o.bad}</em></div>
        <div class="n13orb r" data-k="2">
          <svg viewBox="0 0 520 300"><path d="M40 160 a220 100 0 1 0 440 0 a220 100 0 1 0 -440 0" class="path" id="n13o"/>
            <circle cx="260" cy="132" r="34" class="tr"/><rect x="254" y="160" width="12" height="28" class="tk"/>
            <g class="cm"><rect x="-16" y="-11" width="26" height="22" rx="4"/><path d="M10 -6 L22 -12 L22 12 L10 6 Z"/>
              <animateMotion dur="7s" repeatCount="indefinite" rotate="auto"><mpath href="#n13o"/></animateMotion></g></svg>
          <div class="n13plug"><div class="n13big">大模型<small>原封不动</small></div><i>+</i><div class="n13sm">镜头插件</div><p>${o.plug}</p></div></div></div>
      ${op(3, o.so)}</div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 13 主角：分段拍慢慢变样 → 像记日记 → 定妆照 */
  V.role13 = (el, o) => {
    el.innerHTML = `<div class="n13role">
      <div class="n13seg r" data-k="1">${o.drift.map((s, i) => `<div class="${o.bad.includes(i) ? 'bad' : ''}"><i style="${bgi(s)}"></i><span>第 ${i + 1} 段</span></div>`).join('')}<p>${o.driftCap}</p></div>
      <div class="n13low">
        <div class="n13dia r" data-k="2"><div class="n13bk"><div><b>昨天</b>${'<i></i>'.repeat(7)}</div><div><b>上个月</b><i></i><i class="s"></i><small>（只记个大概）</small></div></div><p>${o.diaryCap}</p></div>
        <div class="n13fix r" data-k="3"><div class="n13pola"><i style="${bgi(o.face)}"></i><span>定妆照</span></div><b>→</b>
          <div class="n13ok">${o.fixed.map(s => `<div><i style="${bgi(s)}"></i><em>✓</em></div>`).join('')}</div><p>${o.fixCap}</p></div></div>
      ${op(4, o.so)}</div>`;
    return { steps: 4, show: rv(el) };
  };

  /* 14 声音：各干各的对不齐 → 放进同一个模型，一起修 */
  V.sound13 = (el, o) => {
    const W = 960, n = 12, cw = W / n, m1 = 3.5 * cw, m2 = 8.5 * cw, sh = 46;
    let d = 'M0 40';
    for (let x = 4; x <= W; x += 4) {
      const near = (m) => Math.max(0, 1 - Math.abs(x - m) / 26);
      const a = 4 + Math.sin(x * 0.37) * 3 + Math.random() * 3 + 30 * near(m1) + 34 * near(m2);
      d += ` L${x} ${40 + (x % 8 ? -a : a)}`;
    }
    el.innerHTML = `<div class="n13snd" style="--sh:${sh}px">
      <div class="n13mode"><span class="a">以前：画面模型、配音模型，<b>各干各的</b></span><span class="b">现在：放进<b>同一个模型</b>，一起修</span></div>
      <div class="n13tks">
        <div class="n13tk"><label>画面</label><div class="n13fs">${Array.from({ length: n }, (_, i) => `<i class="${i === 3 || i === 8 ? 'hot' : ''}">${i === 3 ? '张嘴' : i === 8 ? '杯子落地' : ''}</i>`).join('')}</div></div>
        <div class="n13tk"><label>声音</label><div class="n13wv"><svg viewBox="0 0 ${W} 80" preserveAspectRatio="none"><path d="${d}"/></svg></div></div>
        <i class="n13mk" style="left:${120 + m1}px"></i><i class="n13mk" style="left:${120 + m2}px"></i>
        <div class="n13nt r" data-k="1"><span style="left:${120 + m1}px">口型差一点</span><span style="left:${120 + m2}px">碎裂声慢半拍</span></div>
        <div class="n13nt n13nt2 r" data-k="2"><span style="left:${120 + m1}px">嘴一张，声音刚好出来</span><span style="left:${120 + m2}px">杯子落地，碎裂声刚好响</span></div></div>
      ${op(3, o.so)}</div>`;
    const root = $(el, '.n13snd'), base = rv(el);
    return { steps: 3, show(k) { base(k); root.classList.toggle('sync', k >= 2); } };
  };

  /* 15 时长：只能选 8 秒 / 10 秒 → 两两相看的次数 → 长 2 倍算 4 倍 → 拆镜头 */
  const graph = (n, R) => {
    const p = Array.from({ length: n }, (_, i) => [R + 8 + R * Math.cos(i / n * 6.283 - 1.57), R + 8 + R * Math.sin(i / n * 6.283 - 1.57)]);
    let s = '';
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) s += `<line x1="${p[i][0].toFixed(1)}" y1="${p[i][1].toFixed(1)}" x2="${p[j][0].toFixed(1)}" y2="${p[j][1].toFixed(1)}"/>`;
    return `<svg viewBox="0 0 ${2 * R + 16} ${2 * R + 16}">${s}${p.map(q => `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="4"/>`).join('')}</svg>`;
  };
  V.len13 = (el, o) => {
    el.innerHTML = `<div class="n13len">
      <div class="n13seg2"><label>视频时长</label>${o.opts.map((t, i) => `<span class="${i === o.opts.length - 1 ? 'no' : i === o.pick ? 'on' : ''}">${t}</span>`).join('')}<em>${o.ask}</em></div>
      <div class="n13mid">
        <div class="n13gr r" data-k="1">${o.graphs.map(g => `<div>${graph(g[0], 92)}<b>${g[1]}</b><small>${g[2]}</small></div>`).join('')}</div>
        <div class="n13bars r" data-k="2">${o.bars.map(b => `<div><span>${b[0]}</span><i><i style="width:${b[2]}%"></i></i><b>${b[1]}</b></div>`).join('')}<p>${o.barCap}</p></div></div>
      ${op(3, o.so)}</div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 16 谁的电脑在算：开源 vs 闭源 */
  V.oss13 = (el, o) => {
    el.innerHTML = `<div class="n13oss">
      <div class="n13oc r" data-k="1"><div class="n13hd">开源</div><p>${o.open[0]}</p>
        <div class="n13pc"><div class="n13mon"><i></i><b>模型</b></div><div class="n13base"></div><em class="no">${o.open[1]}</em></div></div>
      <div class="n13oc r" data-k="2"><div class="n13hd">闭源</div><p>${o.close[0]}</p>
        <div class="n13pc"><div class="n13rack">${'<div><i></i><i></i><i></i></div>'.repeat(4)}</div><b class="n13coin">¥</b><em class="ok">${o.close[1]}</em></div></div>
      <div class="n13two">${op(3, o.myth, '混淆点')}${op(3, o.so)}</div></div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 18 实操注意事项：九条，三步出完 */
  V.tips13 = (el, o) => {
    el.innerHTML = `<div class="n13tips"><div class="n13paper">${o.items.map((t, i) => `<div class="r" data-k="${t[2]}"><b>${i + 1}</b><span>${t[0]}</span><small>${t[1]}</small></div>`).join('')}</div></div>`;
    return { steps: Math.max.apply(null, o.items.map(t => t[2])), show: rv(el) };
  };
})();
