/* v13d（2026-12-03）：精简文字 + 加强画面。前缀 d13-；同名组件覆盖 viz13c.js */
(function () {
  const V = window.VIZ, $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const rv = (root) => (k) => $$(root, '[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= k));
  const bgi = (s) => `background-image:url('${s}')`;
  const ft = (t, k) => t ? `<div class="c13ft${k != null ? ' r' : ''}"${k != null ? ` data-k="${k}"` : ''}>${t}</div>` : '';
  const op = (k, t, label) => `<div class="n13op r" data-k="${k}"><small>${label}</small><span>${t}</span></div>`;

  /* 02 视频 = 很多张图：一条在走的胶片（上美动画的帧），框出 1 帧，再框出 24 帧 = 1 秒 */
  V.strip13 = (el, o) => {
    const F = o.frames.concat(o.frames, o.frames, o.frames);
    el.innerHTML = `<div class="d13st"><div class="d13ex r" data-k="1">${o.examples.map(x => `<span>${x}</span>`).join('<i>·</i>')}<em>${o.exLine}</em></div>
      <div class="d13film"><div class="d13trk">${F.map(s => `<i style="${bgi(s)}"></i>`).join('')}</div><b class="d13one r" data-k="2"></b><b class="d13sec r" data-k="3"></b></div>
      <div class="d13defs"><div class="r" data-k="2"><b>1 帧</b><span>= 1 张图</span></div><div class="r" data-k="3"><b>24 帧</b><span>= 1 秒</span></div></div></div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 04 1 秒钟能放多少张：同样长的 1 秒，刻度越来越密 */
  V.density13 = (el, o) => {
    const W = 860;
    el.innerHTML = `<div class="d13dn"><div class="d13ruler"><span>0</span><span>1 秒</span></div>${o.rows.map((r, i) => `<div class="d13row r" data-k="${i + 1}"><label>${r[1]}</label>
      <div class="d13bar" style="background-image:repeating-linear-gradient(90deg,var(--acc) 0 ${r[0] >= 500 ? .6 : 2}px,transparent ${r[0] >= 500 ? .6 : 2}px ${(W / r[0]).toFixed(3)}px)"></div><b>${r[0]}</b><span>张</span></div>`).join('')}
      ${ft(o.foot, o.rows.length + 1)}</div>`;
    return { steps: o.rows.length + 1, show: rv(el) };
  };

  /* 06 离不开哪三样：问号卡，按一下翻开一个提示（字少） */
  V.ask3q13 = (el, o) => {
    el.innerHTML = `<div class="c13aq"><div class="c13qs">${o.hints.map((h, i) => `<div class="c13q"><em>第${'一二三'[i]}</em><b class="c13qm">？</b><span class="r" data-k="${i + 1}">${h}</span></div>`).join('')}</div></div>`;
    const qs = $$(el, '.c13q'), base = rv(el);
    return { steps: o.hints.length, show(k) { base(k); qs.forEach((q, i) => q.classList.toggle('open', i < k)); } };
  };

  /* 07 视频三要素：三件道具（拍立得 = 主体，胶片 = 一致性，摄影机 = 镜头） */
  V.props13 = (el, o) => {
    const pic = (p) => p.k === 'cut' ? `<div class="d13cut"><i class="sp"></i><img src="${p.img}"><i class="fl"></i>${p.cap ? `<span>${p.cap}</span>` : ''}</div>` : p.k === 'pola' ? `<div class="d13pola"><i style="${bgi(p.img)}"></i><span>${p.cap}</span></div>`
      : p.k === 'film' ? `<div class="d13fs">${[0, 1, 2].map(() => `<i style="${bgi(p.img)}"></i>`).join('')}</div>`
      : `<img class="d13cam" src="${p.img}">`;
    el.innerHTML = `<div class="d13pr"><div class="d13pcs">${o.items.map((it, i) => `<div class="d13pc r" data-k="${i + 1}"><div class="d13pv">${pic(it.p)}</div><b>${it.t}</b><span>${it.d}</span></div>`).join('')}</div>${ft(o.foot, o.items.length + 1)}</div>`;
    return { steps: o.items.length + 1, show: rv(el) };
  };

  /* 12 UNet：不要多余的小标签 */
  V.unet13 = (el, o) => {
    const ex = (x, k) => `<div class="n13ux r" data-k="${k}"><div class="n13uh">${x.t}</div><div class="n13up ${x.sq ? 'sq' : ''}"><img src="${x.in}"><i>→</i><img src="${x.out}"></div><p>${x.cap}</p></div>`;
    el.innerHTML = `<div class="n13un"><div class="n13urow">${ex(o.a, 1)}${ex(o.b, 2)}</div>
      <div class="n13uw r" data-k="3"><div class="n13grid sm" style="${bgi(o.img)}"><i class="n13mag"></i></div><div class="n13ut"><b>${o.weak[0]}</b><span>${o.weak[1]}</span></div></div></div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 14 Transformer：三块画面 + 一句话，不要"先打个比方"这类小标题 */
  V.tf13 = (el, o) => {
    const W = o.words, n = W.length, cx = (i) => 40 + i * (440 / (n - 1));
    let arcs = '';
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = cx(i), b = cx(j), h = 18 + (j - i) * 16; arcs += `<path d="M${a} 104 C${a} ${104 - h},${b} ${104 - h},${b} 104"/>`; }
    const N = 6, C = 240 / N, c = (i) => i * C + C / 2, from = [1, 2];
    let lines = '';
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) lines += `<line x1="${c(from[0])}" y1="${c(from[1])}" x2="${c(x)}" y2="${c(y)}"/>`;
    const col = (k, body, h, tag) => `<div class="d13tc r" data-k="${k}"><div class="d13tv">${body}</div><b>${h}</b>${tag ? `<em>${tag}</em>` : ''}</div>`;
    el.innerHTML = `<div class="c13tf"><div class="d13tcs">
      ${col(1, `<svg viewBox="0 0 520 130" class="c13arc d13arc">${arcs}</svg><div class="c13ws d13ws">${W.map((w, i) => `<span style="left:${cx(i) / 520 * 100}%">${w}</span>`).join('')}</div>`, o.h[0])}
      <i class="d13ar r" data-k="2">→</i>
      ${col(2, `<div class="n13grid d13g" style="${bgi(o.img)}"><svg viewBox="0 0 240 240">${lines}</svg><i class="n13me" style="left:${from[0] * C}px;top:${from[1] * C}px;width:${C}px;height:${C}px"></i></div>`, o.h[1])}
      <i class="d13ar r" data-k="3">→</i>
      ${col(3, `<div class="d13same">${o.frames.map(s => `<i style="${bgi(s)}"></i>`).join('')}</div>`, o.h[2], o.tag)}</div>
      <div class="n13eq r" data-k="4"><span><b>Diffusion</b><small>画法</small></span><i>+</i><span><b>Transformer</b><small>画师</small></span><i>=</i><span class="y"><b>DiT</b></span></div></div>`;
    return { steps: 4, show: rv(el) };
  };

  /* 17 镜头：左边两句（以前 ✗ / 现在 ✓），右边大的环绕示意 */
  V.cam13 = (el, o) => {
    el.innerHTML = `<div class="d13cm"><div class="d13cl">${o.cards.map((c, i) => `<div class="d13cp ${i ? 'ok' : 'no'} r" data-k="${i + 1}"><small>${c[0]}</small><b>${c[1]}</b></div>`).join('')}</div>
      <div class="d13orb r" data-k="2"><svg viewBox="0 0 700 380"><path d="M40 200 a310 130 0 1 0 620 0 a310 130 0 1 0 -620 0" class="path" id="d13o"/>
        <ellipse cx="350" cy="292" rx="70" ry="12" class="sh"/>
        <g class="man"><circle cx="350" cy="150" r="26"/><path d="M318 186 h64 l10 84 h-84 z"/><path d="M328 270 l-6 46 M372 270 l6 46" class="lg"/></g>
        <g class="cm"><rect x="-22" y="-15" width="34" height="30" rx="5"/><path d="M12 -9 L30 -17 L30 17 L12 9 Z"/><circle cx="-12" cy="-22" r="8"/><circle cx="4" cy="-22" r="8"/><animateMotion dur="8s" repeatCount="indefinite" rotate="auto"><mpath href="#d13o"/></animateMotion></g></svg></div>
      ${ft(o.foot, 3)}</div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 19 听懂你的话：写得少 vs 写得清楚，底下五样 */
  V.listen13 = (el, o) => {
    const clear = o.clear.map(s => s[1] ? `<em data-t="${s[1]}">${s[0]}</em>` : s[0]).join('');
    el.innerHTML = `<div class="d13ls"><div class="d13lr">
        <div class="d13lc bad r" data-k="1"><small>写得少</small><p>“${o.few}”</p><div class="c13miss">${o.missing.map(m => `<span>${m}？</span>`).join('')}</div><em class="no">✗ 查不到，只能自己猜</em></div>
        <div class="d13lc good r" data-k="2"><small>写得清楚</small><p>“${clear}”</p><em class="ok">✓ 每一块都查得到</em></div></div>
      <div class="d13five r" data-k="3"><small>写清五样</small>${o.five.map(f => `<b>${f}</b>`).join('')}</div></div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 23 开源 vs 闭源：自己的电脑（发烫） vs 公司的机房（按次付费） */
  V.oss13 = (el, o) => {
    const card = (c, k, pic, cls) => `<div class="d13oc r" data-k="${k}"><div class="n13hd">${c.t}</div><div class="d13opic">${pic}</div><b>${c.d}</b><span class="${cls}">${c.cost}</span><small>${c.ex}</small></div>`;
    el.innerHTML = `<div class="d13os"><div class="d13ocs">
      ${card(o.open, 1, `<div class="d13lap"><div class="scr"><i class="fan"></i><em>模型</em></div><div class="kb"></div><b class="heat">烫</b></div>`, 'no')}
      <i class="d13vs">vs</i>
      ${card(o.close, 2, `<div class="d13dc">${[0, 1, 2].map(() => `<div class="rk">${'<div><i></i><i></i><i></i></div>'.repeat(5)}</div>`).join('')}<b class="n13coin">¥</b></div>`, 'ok')}</div>
      ${ft(o.foot, 3)}</div>`;
    return { steps: 3, show: rv(el) };
  };

  /* 24 主流闭源模型 + 打开「模型能力地图」（全部模型汇总页） */
  V.models13 = (el, o) => {
    const mx = Math.max.apply(null, o.rows.map(r => r.k));
    el.innerHTML = `<div class="c13tb c13md"><table><thead><tr><th></th>${o.head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${o.rows.map(r => `<tr class="r ${r.off ? 'off' : ''}" data-k="${r.k}"><td class="lg">${r.logo ? `<img src="${r.logo}">` : `<i>${r.c[0][0]}</i>`}</td>${r.c.map((c, j) => `<td class="${j === 0 ? 'k' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <div class="d13mrow">${ft(o.foot)}<button class="d13map">${o.mapLabel}<i>→</i></button></div></div>`;
    const btn = $(el, '.d13map');
    let ov = null;
    const close = () => { if (ov) { ov.remove(); ov = null; removeEventListener('keydown', esc, true); } };
    const esc = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
    btn.onclick = () => {
      ov = document.createElement('div'); ov.className = 'ovl d13ovl';
      ov.innerHTML = `<div class="d13ovh"><b>${o.mapTitle}</b><button>关闭 ✕</button></div><iframe src="${o.map}"></iframe>`;
      document.body.appendChild(ov); $(ov, 'button').onclick = close; addEventListener('keydown', esc, true);
    };
    return { steps: mx, show: rv(el), destroy: close };
  };

  /* 25 LibTV：大截图 + 三句 */
  V.libtv13 = (el, o) => {
    el.innerHTML = `<div class="d13lt"><div class="d13shot"><img src="${o.img}"></div><div class="d13lp">${o.items.map((it, i) => `<span class="r ${it[1] || ''}" data-k="${i + 1}">${it[0]}</span>`).join('')}</div></div>`;
    return { steps: o.items.length, show: rv(el) };
  };

  /* 27 动手前记住四条（落到实操） */
  V.rules13 = (el, o) => {
    el.innerHTML = `<div class="d13ru"><div class="d13rcs">${o.items.map((it, i) => `<div class="d13rc r" data-k="${i + 1}"><em>0${i + 1}</em><i>${it.ic}</i><b>${it.t}</b><span>${it.d}</span><small>${it.tag}</small></div>`).join('')}</div></div>`;
    return { steps: o.items.length, show: rv(el) };
  };

  /* 28 注册：三步 + 网址（不放二维码） */
  V.signup13 = (el, o) => {
    el.innerHTML = `<div class="c13su"><div class="c13time">${o.time}</div><div class="c13sr2"><div class="c13steps">${o.steps.map((s, i) => `<div><b>${i + 1}</b><span>${s}</span></div>`).join('')}</div>
      <a class="d13url" href="${o.href}" target="_blank" rel="noopener"><small>浏览器里打开</small><b>${o.url}</b><span>点这里打开 →</span></a></div>${ft(o.foot)}</div>`;
    return { steps: 0, show() {} };
  };
})();
