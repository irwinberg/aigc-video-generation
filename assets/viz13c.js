/* v13c（2026-12-03）：按老师的 PPT 原型（23 页 + 逐页话术）重排理论部分。类名前缀 c13-；同名组件覆盖 viz13.js 里的旧版 */
(function () {
  const V = window.VIZ, $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const rv = (root) => (k) => $$(root, '[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= k));
  const bgi = (s) => `background-image:url('${s}')`;
  const op = (k, t, label) => `<div class="n13op r" data-k="${k}"><small>${label || '操作注意'}</small><span>${t}</span></div>`;
  const ft = (t, k) => t ? `<div class="c13ft${k != null ? ' r' : ''}"${k != null ? ` data-k="${k}"` : ''}>${t}</div>` : '';
  let NZ = null;
  const noise = () => {
    if (NZ) return NZ;
    const c = document.createElement('canvas'); c.width = c.height = 140;
    const x = c.getContext('2d'), d = x.createImageData(140, 140);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = v * (.7 + Math.random() * .6); d.data[i + 1] = v * (.7 + Math.random() * .6); d.data[i + 2] = v * (.7 + Math.random() * .6); d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); return (NZ = c.toDataURL());
  };
  /* 视频格子：文件不在就显示占位说明 */
  const slot = (src, ph) => `<div class="c13slot"><video src="${src}" muted loop playsinline autoplay preload="metadata"></video><div class="c13ph"><b>▶</b><span>${ph}</span></div></div>`;
  const arm = (el) => $$(el, '.c13slot video').forEach(v => { v.addEventListener('error', () => v.parentNode.classList.add('miss')); v.onclick = () => { v.muted = !v.muted; }; });
  const stop = (el) => () => $$(el, 'video').forEach(v => v.pause());

  /* 原型 2：先看一段动画片（左：视频；右：边看边找） */
  V.xiyou13 = (el, o) => {
    el.innerHTML = `<div class="c13xy"><div class="n13scr"><video src="${o.src}" muted loop playsinline autoplay preload="auto"></video><div class="n13ph"><b>▶</b><span>${o.ph}</span></div><i class="n13hint">点画面：开 / 关声音</i></div>
      <div class="c13look"><small>${o.lookT}</small><p>${o.lookSub}</p><ol>${o.qs.map((q, i) => `<li class="r" data-k="${i + 1}"><b>${i + 1}</b>${q}</li>`).join('')}</ol></div></div>`;
    const v = $(el, 'video'), box = $(el, '.n13scr');
    v.addEventListener('error', () => box.classList.add('miss'));
    v.onclick = () => { v.muted = !v.muted; };
    return { steps: o.qs.length, show: rv(el), destroy() { v.pause(); } };
  };

  /* 原型 3：视频 = 很多张图，快速播放（连环画、皮影戏、课本角上的小人 → 1 帧 / 24 帧） */
  const PROP = {
    book: `<svg viewBox="0 0 160 110"><rect x="18" y="14" width="60" height="82" rx="4" class="pg"/><rect x="82" y="14" width="60" height="82" rx="4" class="pg"/><rect x="26" y="22" width="44" height="30" class="pn"/><rect x="26" y="58" width="44" height="30" class="pn"/><rect x="90" y="22" width="44" height="30" class="pn"/><rect x="90" y="58" width="44" height="30" class="pn"/><circle cx="48" cy="37" r="7" class="ink"/><circle cx="112" cy="73" r="7" class="ink"/></svg>`,
    shadow: `<svg viewBox="0 0 160 110"><rect x="20" y="8" width="120" height="90" rx="8" class="scr"/><g class="pup"><circle cx="80" cy="34" r="10"/><path d="M68 46h24l6 30H62z"/><path d="M92 50l22 -14" class="stk"/><path d="M68 50l-20 16" class="stk"/></g></svg>`,
    flip: `<svg viewBox="0 0 160 110"><path d="M40 98 L120 98 L132 18 L52 18 Z" class="pg"/><path d="M44 102 L124 102 L136 22" class="pg2"/><g class="fl a"><circle cx="92" cy="40" r="7"/><path d="M92 47v22M92 69l-9 16M92 69l9 16M92 54l-12 -8M92 54l12 8"/></g><g class="fl b"><circle cx="92" cy="40" r="7"/><path d="M92 47v22M92 69l-4 17M92 69l12 13M92 54l-13 6M92 54l11 -11"/></g></svg>`
  };
  V.flip13 = (el, o) => {
    el.innerHTML = `<div class="c13fl"><div class="c13fc3">${o.items.map((it, i) => `<div class="c13pc r" data-k="${i + 1}">${PROP[it.k]}<b>${it.t}</b><span>${it.d}</span></div>`).join('')}</div>
      <div class="c13defs r" data-k="${o.items.length + 1}">${o.defs.map(d => `<div><b>${d[0]}</b><span>${d[1]}</span></div>`).join('')}</div></div>`;
    return { steps: o.items.length + 1, show: rv(el) };
  };

  /* 原型 3 展开：拆开老动画（上美动画 12 帧，每两张一模一样）。不带 nums 时只有帧这一段 */
  V.fps13 = (el, o) => {
    const F = o.frames, FS = o.fsteps, nf = FS.length;
    el.innerHTML = `<div class="n13fp"><div class="n13fa"><div class="n13fv">
        <div class="n13g12">${F.map((s, i) => `<div class="n13f ${i % 2 ? 'b' : 'a'}" style="${bgi(s)}"><span>${i + 1}</span>${i % 2 ? '<em>同上</em>' : ''}</div>`).join('')}</div>
        <div class="n13pl2"><div class="n13pi" style="${bgi(F[0])}"></div><div class="n13pn2">第 1 张</div></div></div>
        <div class="n13fc"></div></div></div>`;
    const root = $(el, '.n13fp'), pi = $(el, '.n13pi'), pn = $(el, '.n13pn2'), cap = $(el, '.n13fc'), fr = $$(el, '.n13f');
    let t = null, idx = 0;
    const set = (i) => { idx = i; pi.style.backgroundImage = `url('${F[i]}')`; pn.textContent = `第 ${i + 1} 张`; fr.forEach((f, j) => f.classList.toggle('cur', j === i)); };
    const play = (on) => { clearInterval(t); t = null; if (on) t = setInterval(() => set((idx + 1) % F.length), 1000 / (o.fps || 8)); };
    return {
      steps: nf - 1,
      show(k) { const st = FS[Math.min(k, nf - 1)]; root.dataset.m = st.m; cap.innerHTML = st.cap; play(st.m === 'play'); if (st.m !== 'play') set(0); },
      destroy() { clearInterval(t); }
    };
  };

  /* 原型 4：考考你，现在 1 秒最多多少帧 */
  V.nums13 = (el, o) => {
    const n = o.nums.length;
    el.innerHTML = `<div class="c13nu"><div class="c13nq">${o.q}</div><div class="c13nr">${o.nums.map((x, i) => `<div class="c13nc r" data-k="${i + 1}"><b>${x[0]}</b><span>帧 / 秒</span><small>${x[1]}</small></div>`).join('')}
      <div class="c13nph"><em>【截图占位】</em>${o.ph}</div></div>${ft(o.foot, n + 1)}</div>`;
    return { steps: n + 1, show: rv(el) };
  };

  /* 原型 6：一个视频离不开哪三样东西（互动：三张问号卡，按一下翻开一个提示） */
  V.ask3q13 = (el, o) => {
    el.innerHTML = `<div class="c13aq"><div class="c13nq">${o.q}</div><div class="c13qs">${o.hints.map((h, i) => `<div class="c13q"><em>第${'一二三'[i]}</em><b class="c13qm">？</b><span class="r" data-k="${i + 1}">${h}</span></div>`).join('')}</div></div>`;
    const qs = $$(el, '.c13q'), base = rv(el);
    return { steps: o.hints.length, show(k) { base(k); qs.forEach((q, i) => q.classList.toggle('open', i < k)); } };
  };

  /* 原型 7：视频三要素（三张卡：是什么 + 以前靠什么） */
  V.three13 = (el, o) => {
    const n = o.three.length;
    el.innerHTML = `<div class="n13t3">${o.q ? `<div class="n13sq">${o.q}</div>` : ''}
      <div class="n13big3">${o.three.map((t, i) => `<div class="n13e c13e r" data-k="${i + 1}"><em>要素${'一二三'[i]}</em><b>${t[0]}</b><span>${t[1]}</span>${t[2] ? `<small>以前靠：${t[2]}</small>` : ''}</div>`).join('')}</div>
      ${o.more ? `<div class="n13more r" data-k="${n + 1}"><small>再补两个问题</small>${o.more.map(t => `<span><b>${t[0]}</b>${t[1]}</span>`).join('')}</div>` : ''}
      ${o.foot ? ft(o.foot, n + 1) : op(n + 2, o.order, '每一样，都这么看')}</div>`;
    return { steps: o.foot ? n + 1 : n + 2, show: rv(el) };
  };

  /* 原型 8：三件事，AI 各用什么来做（一张表，一行一行出） */
  V.table13 = (el, o) => {
    const n = o.rows.length;
    el.innerHTML = `<div class="c13tb"><table><thead><tr>${o.head.map((h, j) => `<th class="${j === o.hl ? 'hl' : ''}">${h}</th>`).join('')}</tr></thead>
      <tbody>${o.rows.map((r, i) => `<tr class="r" data-k="${i + 1}">${r.map((c, j) => `<td class="${j === 0 ? 'k' : j === o.hl ? 'hl' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>${ft(o.foot, n + 1)}</div>`;
    return { steps: n + 1, show: rv(el) };
  };

  /* 原型 10：小游戏，你来当一回 AI（同一张图，雪花一层层少下去） */
  V.guess13 = (el, o) => {
    el.innerHTML = `<div class="c13gs"><div class="c13gr">${o.levels.map((L, i) => `<div class="c13gt r" data-k="${i + 1}"><div class="c13gi"><i class="im" style="${bgi(o.img)};filter:blur(${L.b}px)"></i><i class="nz" style="${bgi(noise())};opacity:${L.n}"></i></div><b>第 ${i + 1} 张</b><span>${L.cap}</span></div>`).join('')}</div>${ft(o.foot, o.levels.length + 1)}</div>`;
    return { steps: o.levels.length + 1, show: rv(el) };
  };

  /* 原型 11：第一代画师 UNet（老本行：分块认东西 → 被请来擦雪花：一次只看一小块） */
  V.unet13 = (el, o) => {
    const ex = (x, k) => `<div class="n13ux r" data-k="${k}"><div class="n13uh">${x.t}</div><div class="n13up ${x.sq ? 'sq' : ''}"><img src="${x.in}"><i>→</i><img src="${x.out}"></div><p>${x.cap}</p></div>`;
    el.innerHTML = `<div class="n13un"><div class="c13lab">${o.lab}</div><div class="n13urow">${ex(o.a, 1)}${ex(o.b, 2)}</div>${o.note ? `<div class="c13note r" data-k="2">${o.note}</div>` : ''}
      <div class="n13uw r" data-k="3"><div class="n13grid sm" style="${bgi(o.img)}"><i class="n13mag"></i></div><div class="n13ut"><small class="c13sl">${o.weakLab}</small><b>${o.weak[0]}</b><span>${o.weak[1]}</span></div></div></div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 原型 12：第二代画师 Transformer（先打个比方 → 搬到视频上 → 结果 → DiT 等式） */
  V.tf13 = (el, o) => {
    const W = o.words, n = W.length, cx = (i) => 30 + i * (380 / (n - 1));
    let arcs = '';
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = cx(i), b = cx(j), h = 14 + (j - i) * 13; arcs += `<path d="M${a} 78 C${a} ${78 - h},${b} ${78 - h},${b} 78"/>`; }
    const N = 6, C = 200 / N, c = (i) => i * C + C / 2, from = [1, 2];
    let lines = '';
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) lines += `<line x1="${c(from[0])}" y1="${c(from[1])}" x2="${c(x)}" y2="${c(y)}"/>`;
    const col = (k, lab, h, body, ps) => `<div class="c13col r" data-k="${k}"><small class="c13sl">${lab}</small><b class="c13h">${h}</b><div class="c13vis">${body}</div>${ps.map(p => `<p>${p}</p>`).join('')}</div>`;
    el.innerHTML = `<div class="c13tf"><div class="c13cols">
      ${col(1, o.c1[0], o.c1[1], `<svg viewBox="0 0 440 100" class="c13arc">${arcs}</svg><div class="c13ws">${W.map((w, i) => `<span style="left:${cx(i) / 440 * 100}%">${w}</span>`).join('')}</div>`, o.c1[2])}
      ${col(2, o.c2[0], o.c2[1], `<div class="n13grid c13g" style="${bgi(o.img)}"><svg viewBox="0 0 200 200">${lines}</svg><i class="n13me" style="left:${from[0] * C}px;top:${from[1] * C}px;width:${C}px;height:${C}px"></i></div>`, o.c2[2])}
      ${col(3, o.c3[0], o.c3[1], `<div class="c13strip">${o.frames.map(s => `<i style="${bgi(s)}"></i>`).join('')}</div>`, o.c3[2])}</div>
      <div class="n13eq r" data-k="4"><span><b>Diffusion</b><small>画法</small></span><i>+</i><span><b>Transformer</b><small>画师</small></span><i>=</i><span class="y"><b>DiT</b></span></div></div>`;
    return { steps: 4, show: rv(el) };
  };

  /* 原型 13：同一句话生成两次，是同一个人吗（三段视频，课前在 LibTV 生成） */
  V.same13 = (el, o) => {
    el.innerHTML = `<div class="c13sm"><div class="c13sr">${o.items.map((it, i) => `<div class="c13si ${i === 2 ? 'r' : ''}"${i === 2 ? ' data-k="1"' : ''}><div class="c13st ${it.ok ? 'ok' : ''}">${it.t}</div>${slot(it.src, it.ph)}<p>${it.cap}</p></div>`).join('')}</div>${op(2, o.so, '实操口诀')}</div>`;
    arm(el);
    return { steps: 2, show: rv(el), destroy: stop(el) };
  };

  /* 原型 14：镜头（以前：文字描述 → 现在：把镜头路线直接给它；相机绕人物转一圈） */
  V.cam13 = (el, o) => {
    el.innerHTML = `<div class="c13cm"><div class="c13cc">${o.cards.map((c, i) => `<div class="c13ca r ${i ? 'now' : ''}" data-k="${i + 1}"><small class="c13sl">${c[0]}</small><b>${c[1]}</b><span>${c[2]}</span></div>`).join('')}</div>
      <div class="n13orb c13orb r" data-k="2"><svg viewBox="0 0 560 320"><path d="M40 170 a240 110 0 1 0 480 0 a240 110 0 1 0 -480 0" class="path" id="c13o"/>
        <g class="man"><circle cx="280" cy="122" r="20"/><path d="M256 150 h48 l8 64 h-64 z"/><path d="M262 214 l-4 40 M298 214 l4 40" class="lg"/></g>
        <g class="cm"><rect x="-18" y="-12" width="28" height="24" rx="4"/><path d="M10 -7 L24 -13 L24 13 L10 7 Z"/><animateMotion dur="8s" repeatCount="indefinite" rotate="auto"><mpath href="#c13o"/></animateMotion></g></svg>
        <p>${o.cap}</p></div>${ft(o.foot, 3)}</div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 原型 15：AI 怎么听懂你的话（原理 → 写得少 → 写得清楚 → 写清五样） */
  V.listen13 = (el, o) => {
    const clear = o.clear.map(s => s[1] ? `<em data-t="${s[1]}">${s[0]}</em>` : s[0]).join('');
    el.innerHTML = `<div class="c13ls">
      <div class="c13lp r" data-k="1"><div class="c13lpic"><i class="im" style="${bgi(o.img)}"></i><i class="nz" style="${bgi(noise())}"></i><b class="n13box"></b></div>
        <div><small class="c13sl">原理</small><b class="c13h">${o.how[0]}</b><ul>${o.how.slice(1).map(x => `<li>${x}</li>`).join('')}</ul></div></div>
      <div class="c13lr">
        <div class="c13lc bad r" data-k="2"><small class="c13sl">写得少</small><p class="c13pr">"${o.few}"</p><div class="c13miss">${o.missing.map(m => `<span>${m}？</span>`).join('')}</div><em class="no">✗ 查不到，AI 就只能自己猜</em></div>
        <div class="c13lc good r" data-k="3"><small class="c13sl">写得清楚</small><p class="c13pr">"${clear}"</p><em class="ok">✓ 每一块都查得到答案</em></div></div>
      ${op(4, o.five.map(f => `<b>${f}</b>`).join('、'), '写清五样')}</div>`;
    return { steps: 4, show: rv(el) };
  };

  /* 原型 16：回顾，三要素，两代画师（三个年份） */
  V.recap13 = (el, o) => {
    el.innerHTML = `<div class="c13rc"><div class="c13rr">${o.items.map((it, i) => `<div class="c13ri r" data-k="${i + 1}"><b class="y">${it.y}</b><div class="c13rimg" style="${bgi(it.img)}"></div><b class="f">${it.f}</b><span>${it.a}</span><small>${it.b}</small></div>`).join('<i class="c13ra">→</i>')}</div>${ft(o.foot, o.items.length + 1)}</div>`;
    return { steps: o.items.length + 1, show: rv(el) };
  };

  /* 原型 17：为什么只能选 8 秒、10 秒（MV 课的问题 → 一镜到底 → 老办法：一段一段接） */
  V.why13 = (el, o) => {
    el.innerHTML = `<div class="c13wy"><div class="c13cols">${o.cols.map((c, i) => `<div class="c13col c13wc r" data-k="${i + 1}"><small class="c13sl">${c.lab}</small><b class="c13h">${c.h}</b>${c.chips ? `<div class="c13chips">${c.chips.map(x => `<span>${x}</span>`).join('')}</div>` : ''}${c.ps.map(p => `<p>${p}</p>`).join('')}${c.big ? `<div class="c13big">${c.big}</div>` : ''}${c.chain ? `<div class="c13chain">${Array.from({ length: c.chain }, (_, j) => `<i>${j + 1}</i>`).join('<em>→</em>')}</div>` : ''}</div>`).join('')}</div>${ft(o.foot, o.cols.length + 1)}</div>`;
    return { steps: o.cols.length + 1, show: rv(el) };
  };

  /* 原型 18：算一笔账（1440 张 → 握手 45 / 190 次 → 长 2 倍算 4 倍） */
  const graph = (n, R) => {
    const p = Array.from({ length: n }, (_, i) => [R + 8 + R * Math.cos(i / n * 6.283 - 1.57), R + 8 + R * Math.sin(i / n * 6.283 - 1.57)]);
    let s = '';
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) s += `<line x1="${p[i][0].toFixed(1)}" y1="${p[i][1].toFixed(1)}" x2="${p[j][0].toFixed(1)}" y2="${p[j][1].toFixed(1)}"/>`;
    return `<svg viewBox="0 0 ${2 * R + 16} ${2 * R + 16}">${s}${p.map(q => `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="4"/>`).join('')}</svg>`;
  };
  V.len13 = (el, o) => {
    el.innerHTML = `<div class="n13len"><div class="c13tot"><b>${o.total[0]}</b><span>${o.total[1]}</span></div>
      <div class="n13mid">
        <div class="n13gr r" data-k="1">${o.graphs.map(g => `<div>${graph(g[0], 88)}<b>${g[1]}</b><small>${g[2]}</small></div>`).join('')}</div>
        <div class="n13bars r" data-k="2">${o.bars.map(b => `<div><span>${b[0]}</span><i><i style="width:${b[2]}%"></i></i><b>${b[1]}</b></div>`).join('')}<p>${o.barCap}</p></div></div>
      ${ft(o.foot, 3)}</div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 原型 19：谁的电脑在算（开源 vs 闭源，带例子和代价） */
  V.oss13 = (el, o) => {
    const card = (c, k, cls, pic) => `<div class="n13oc c13oc r" data-k="${k}"><div class="n13hd">${c.t}</div><p>${c.d}</p>${pic}<div class="c13ex"><small>例</small>${c.ex}</div><div class="c13cost ${cls}"><small>代价</small>${c.cost}</div></div>`;
    el.innerHTML = `<div class="n13oss c13os">
      ${card(o.open, 1, 'no', `<div class="n13pc"><div class="n13mon"><i></i><b>模型</b></div><div class="n13base"></div></div>`)}
      ${card(o.close, 2, 'ok', `<div class="n13pc"><div class="n13rack">${'<div><i></i><i></i><i></i></div>'.repeat(3)}</div><b class="n13coin">¥</b></div>`)}
      <div class="n13two">${ft(o.foot, 3)}</div></div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 原型 20：主流闭源模型都是谁家的（一张表，带图标） */
  V.models13 = (el, o) => {
    const mx = Math.max.apply(null, o.rows.map(r => r.k));
    el.innerHTML = `<div class="c13tb c13md"><table><thead><tr><th></th>${o.head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${o.rows.map(r => `<tr class="r ${r.off ? 'off' : ''}" data-k="${r.k}"><td class="lg">${r.logo ? `<img src="${r.logo}">` : `<i>${r.c[0][0]}</i>`}</td>${r.c.map((c, j) => `<td class="${j === 0 ? 'k' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>${ft(o.foot, mx + 1)}</div>`;
    return { steps: mx + 1, show: rv(el) };
  };

  /* 原型 21：今天的工具 LibTV（左：三条；右：画布截图） */
  V.libtv13 = (el, o) => {
    el.innerHTML = `<div class="c13lt"><div class="c13lb">${o.items.map((it, i) => `<div class="c13li r ${it.cls || ''}" data-k="${i + 1}"><small class="c13sl">${it.lab}</small><b>${it.h}</b>${it.ps.map(p => `<span>${p}</span>`).join('')}</div>`).join('')}</div>
      <div class="c13shot"><img src="${o.img}"><small>${o.cap}</small></div></div>`;
    return { steps: o.items.length, show: rv(el) };
  };

  /* 原型 22：注册 LibTV，进入画布（三步 + 二维码占位） */
  V.signup13 = (el, o) => {
    el.innerHTML = `<div class="c13su"><div class="c13time">${o.time}</div><div class="c13sr2"><div class="c13steps">${o.steps.map((s, i) => `<div><b>${i + 1}</b><span>${s}</span></div>`).join('')}</div>
      <div class="c13qr"><img src="${o.qr}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="c13qph"><em>【二维码占位】</em>${o.qrph}</div></div></div>${ft(o.foot)}</div>`;
    return { steps: 0, show() {} };
  };
})();
