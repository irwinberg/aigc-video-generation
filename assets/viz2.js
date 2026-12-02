/* 新组件：封面、模块分隔页、阶段总图、阶段页、工具墙、结论页、柱状图、表格、对照图、模型名单、画廊 */
(function () {
  const V = window.VIZ, $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const rv = (root) => (k) => $$(root, '[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= k));
  const STAR = 'M23 0C24.6 13.8 32.2 21.4 46 23C32.2 24.6 24.6 32.2 23 46C21.4 32.2 13.8 24.6 0 23C13.8 21.4 21.4 13.8 23 0Z';

  V._frame = (url) => {
    const o = document.createElement('div'); o.className = 'ovl';
    o.innerHTML = `<button>关闭 ✕</button><iframe src="${url}"></iframe>`;
    const close = () => { o.remove(); document.removeEventListener('keydown', esc, true); };
    const esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    $(o, 'button').onclick = close; document.addEventListener('keydown', esc, true);
    document.body.appendChild(o);
  };

  /* 封面：巨大字标 + 三张斜放的封面 */
  V.hero = (el, o, p, ctx) => {
    el.innerHTML = `<div class="hero"><svg class="hlogo" viewBox="0 0 46 46"><path d="${STAR}"/></svg>
      <div class="hname">${o.name}</div><div class="hnav">${o.nav}</div>
      <h1 class="word">${[...o.word].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</h1>
      ${o.covers.map((c, i) => `<div class="cover" style="left:${c.x - c.w / 2}px;top:${c.y}px;width:${c.w}px;--tilt:${c.tilt}deg;--dl:${0.45 + i * 0.12}s;z-index:${c.z};background-image:url('${c.img}')">
        <div class="ct">${c.t}</div><div class="cs">${c.s}</div><div class="cl">${c.l}</div></div>`).join('')}</div>`;
    $(el, '.hnav').onclick = () => ctx.next();
    const w = $(el, '.word');
    const fitWord = () => {
      const c = document.createElement('canvas').getContext('2d'); c.font = '100px Anton';
      const m = c.measureText('H'), capR = m.actualBoundingBoxAscent / 100;
      const asc = (m.fontBoundingBoxAscent || 118) / 100, desc = (m.fontBoundingBoxDescent || 33) / 100;
      const fs = 404 / capR; w.style.fontSize = fs + 'px'; w.style.transform = 'none';
      const half = (fs - (asc + desc) * fs) / 2, capTop = half + asc * fs - capR * fs;
      w.style.top = (92 - capTop) + 'px';
      w.style.transform = `scaleX(${1500 / w.scrollWidth})`;
    };
    fitWord(); if (document.fonts) document.fonts.load('100px Anton').then(fitWord);
    return { steps: 0, show() {} };
  };

  V.divider = (el, o) => {
    el.innerHTML = `<div class="dv"><div><div class="no">${o.no}</div><div class="ti">${o.title}</div><div class="say">${o.say}</div></div>
      <div>${o.art ? `<div class="art" style="background-image:url('${o.art[0]}');background-position:${o.art[1] * 100}% ${o.art[2] * 100}%"></div>` : ''}<div class="lh">这一部分讲什么</div><ol>${o.items.map((x, i) => `<li class="r" data-k="${i + 1}"><span>${i + 1}</span>${x}</li>`).join('')}</ol></div></div>`;
    return { steps: o.items.length, show: rv(el) };
  };

  V.stages = (el, o) => {
    const S = window[o.set];
    el.innerHTML = `<div class="sg">${S.map((s, i) => `<div class="sgc r ${i === S.length - 1 ? 'last' : ''}" data-k="${i + 1}">
      <div class="n">阶段 0${i + 1}</div><div class="ch">${s.ch}</div><div class="nm">${s.name}</div><div class="yr">${s.years}</div>
      <div class="df">${s.def}</div><div class="mk"><b>${o.markLabel || '标志'}</b>${s.mark}</div></div>`).join('')}</div>`;
    return { steps: S.length, show: rv(el) };
  };

  V.stage = (el, o) => {
    const s = window[o.set][o.i];
    el.innerHTML = `<div class="st"><div class="l"><div class="ch">${s.ch}</div><div class="yr">${s.years}</div><div class="df">${s.def}</div></div>
      <div class="rr"><div class="evs r" data-k="1">${s.events.map(e => `<div><div class="y">${e[0]}</div><div class="x">${e[1]}</div></div>`).join('')}</div>
      ${s.rows.map((r, i) => `<div class="fact r" data-k="${i + 2}"><div class="k">${r[0]}</div><div class="v">${r[1]}</div></div>`).join('')}
      <div class="keep r" data-k="${s.rows.length + 2}">${s.keep}</div></div></div>`;
    return { steps: s.rows.length + 2, show: rv(el) };
  };

  V.wall = (el, o) => {
    el.innerHTML = `<div class="wall">${o.cols.map((c, i) => `<div class="wc r" data-k="${i + 1}"><div class="n">0${i + 1}</div><div class="t">${c.t}</div>
      ${c.tools.map(t => `<span class="tl">${t[0]}<small>${t[1]}</small></span>`).join('')}</div>`).join('')}
      <div class="base r" data-k="${o.cols.length + 1}">${o.base}</div></div>`;
    return { steps: o.cols.length + 1, show: rv(el) };
  };

  V.state = (el, o) => {
    el.innerHTML = `<div class="state"><div class="k">${o.k || '这一部分，记住一句话'}</div>
      ${o.lines.map((l, i) => `<div class="ln r" data-k="${i + 1}">${l}</div>`).join('')}
      ${o.small ? `<div class="sm r" data-k="${o.lines.length + 1}">${o.small}</div>` : ''}</div>`;
    return { steps: o.lines.length + (o.small ? 1 : 0), show: rv(el) };
  };

  V.bars = (el, o) => {
    el.innerHTML = `<div class="bars">${o.items.map((b, i) => `<div class="bar r ${i === o.items.length - 1 ? 'now' : ''}" data-k="${i + 1}"><div class="y">${b.y}</div>
      <div class="tr"><div class="fl" data-w="${b.v / o.max * 100}"></div><div class="tx"><b>${b.n}</b>${b.l}</div></div></div>`).join('')}</div>`;
    const base = rv(el);
    return { steps: o.items.length, show(k) { base(k); $$(el, '.bar').forEach((b, i) => $(b, '.fl').style.width = (i < k ? $(b, '.fl').dataset.w : 0) + '%'); } };
  };

  V.table = (el, o) => {
    el.innerHTML = `<table class="tbl"><thead><tr>${o.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>
      ${o.rows.map((r, i) => `<tr class="r" data-k="${i + 1}">${r.map((c, j) => `<td class="${(o.cls || [])[j] || ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    return { steps: o.rows.length, show: rv(el) };
  };

  V.map = (el, o) => {
    const A = window.MOD, B = window.IND;
    el.innerHTML = `<div class="map"><div class="maph"><div>模型发展 · AI 用什么方法学</div><div></div><div>行业发展 · 普通人能做到什么</div></div>
      ${A.map((a, i) => `<div class="mrow r" data-k="${i + 1}"><div class="mside"><div class="c">${a.ch}</div><div><div class="t">${a.name}</div><div class="d">${a.tech}</div></div></div>
      <div class="ar">→</div><div class="mside up"><div class="c">${B[i].ch}</div><div><div class="t">${B[i].name}</div><div class="d">${B[i].short}</div></div></div></div>`).join('')}</div>`;
    return { steps: A.length, show: rv(el) };
  };

  V.models = (el, o) => {
    el.innerHTML = `<div class="mods">${o.groups.map((g, gi) => `<div class="mg r" data-k="${gi + 1}"><div class="gh">${g.t}</div>
      ${g.items.map(m => `<div class="mi"><div class="n">${m[0]}<small>${m[1]}</small></div><div class="d">${m[2]}</div></div>`).join('')}</div>`).join('')}</div>`;
    return { steps: o.groups.length, show: rv(el) };
  };

  V.gallery = (el, o, p, ctx) => {
    el.innerHTML = '';
    if (window.Gallery) window.Gallery.open(ctx, o.inline ? document.getElementById('main') : null);
    return { steps: 0, show() {}, destroy() { window.Gallery && window.Gallery.close(); } };
  };
})();
