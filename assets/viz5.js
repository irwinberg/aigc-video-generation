/* v7 组件：AI×视频、什么是 AI、行业摄影机、案例墙、大视频、小猫素描本、数据墙 2、学法时间线、造假师/鉴定师、
   流程+第一步合并、唱片架工具页、LibTV 收费、成片流程、幕布转场、逼真场记板。全部代码画，图只用小猫照片和你的作品 */
(function () {
  const V = window.VIZ, $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const rv = (root) => (k) => $$(root, '[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= k));
  const bgi = (s, pos) => `background-image:url('${s}')${pos ? ';background-position:' + pos : ''}`;
  const P = V._props, mlay = V._mlay;
  const noiseFill = (cv, w, h) => { cv.width = w || 160; cv.height = h || 200; const x = cv.getContext('2d'), d = x.createImageData(cv.width, cv.height);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = v; d.data[i + 1] = v * (.9 + Math.random() * .2); d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); };
  const vids = (el, on) => $$(el, 'video').forEach(v => on ? v.play().catch(() => {}) : v.pause());

  /* ---------- 逼真一点的场记板（SVG）：黑色板身、粉笔字、黑白斜纹拍板、金属合页 ---------- */
  P.clap = (o = {}) => {
    const st = (y) => Array.from({ length: 9 }, (_, i) => `<path d="M${-20 + i * 52} ${y + 46} L${12 + i * 52} ${y} L${38 + i * 52} ${y} L${6 + i * 52} ${y + 46} Z" fill="#f4f2ec"/>`).join('');
    return `<div class="clap7 ${o.snap ? 'snap' : ''}" style="${o.style || ''}"><svg viewBox="0 0 420 330">
      <defs><linearGradient id="cbB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2b2d"/><stop offset="1" stop-color="#111113"/></linearGradient>
        <linearGradient id="cbS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1d1f"/><stop offset=".5" stop-color="#09090a"/><stop offset="1" stop-color="#1a1a1c"/></linearGradient>
        <linearGradient id="cbG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <linearGradient id="cbM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e9ea"/><stop offset=".5" stop-color="#8d8f94"/><stop offset="1" stop-color="#d3d4d7"/></linearGradient>
        <clipPath id="cbC1"><rect x="10" y="74" width="400" height="44" rx="3"/></clipPath><clipPath id="cbC2"><rect x="10" y="20" width="400" height="44" rx="3"/></clipPath>
        <filter id="cbSh" x="-10%" y="-10%" width="130%" height="140%"><feDropShadow dx="0" dy="14" stdDeviation="12" flood-opacity=".55"/></filter></defs>
      <g filter="url(#cbSh)">
        <rect x="10" y="118" width="400" height="200" rx="10" fill="url(#cbB)"/>
        <g stroke="#e9e6dc" stroke-opacity=".85" stroke-width="2.2" fill="none"><path d="M24 172 H396"/><path d="M24 236 H396"/><path d="M150 172 V236"/><path d="M286 172 V236"/></g>
        <g font-family="Anton,Impact,sans-serif" fill="#e9e6dc" font-size="15" letter-spacing="1.5"><text x="26" y="146">PROD.</text><text x="30" y="190">ROLL</text><text x="164" y="190">SCENE</text><text x="300" y="190">TAKE</text><text x="26" y="258">DIRECTOR</text><text x="250" y="258">DATE</text></g>
        <g font-family="Hannotate SC,Kaiti SC,sans-serif" fill="#fffdf4" fill-opacity=".92"><text x="96" y="150" font-size="26">${o.prod || 'AI 视频课'}</text><text x="40" y="226" font-size="34">${o.roll || '04'}</text>
          <text x="174" y="226" font-size="34">${o.scene || '7 步'}</text><text x="312" y="226" font-size="34">${o.take || '1'}</text><text x="30" y="296" font-size="24">${o.dir || '你自己'}</text><text x="252" y="296" font-size="24">${o.date || '2026.12'}</text></g>
        <rect x="10" y="118" width="400" height="200" rx="10" fill="url(#cbG)"/>
        <g clip-path="url(#cbC1)"><rect x="10" y="74" width="400" height="44" fill="url(#cbS)"/>${st(74)}</g><rect x="10" y="74" width="400" height="44" rx="3" fill="url(#cbG)"/>
        <g class="cbup"><g clip-path="url(#cbC2)"><rect x="10" y="20" width="400" height="44" fill="url(#cbS)"/>${st(20)}</g><rect x="10" y="20" width="400" height="44" rx="3" fill="url(#cbG)"/></g>
        <rect x="6" y="56" width="26" height="30" rx="4" fill="url(#cbM)"/><circle cx="19" cy="71" r="5" fill="#5b5d62"/><circle cx="19" cy="71" r="2" fill="#d9dadc"/>
        ${[[36, 96], [384, 96]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="url(#cbM)"/>`).join('')}
      </g></svg>${o.note ? `<div class="cl7n">${o.note}</div>` : ''}</div>`;
  };

  /* ---------- AI × 视频 ---------- */
  V.axv = (el, o) => {
    el.innerHTML = `<div class="axv"><div class="eq"><b class="ai">AI</b><i>×</i><b class="vd">视频</b></div>
      <div class="qs">${o.items.map((q, i) => `<div class="q r" data-k="${i + 1}"><span>0${i + 1}</span>${q}</div>`).join('')}</div></div>`;
    return { steps: o.items.length, show: rv(el) };
  };

  /* ---------- 什么是 AI：写规则 vs 看例子 ---------- */
  V.whatai = (el, o) => {
    const grid = o.cats.slice(0, 12).map((s, i) => `<i style="${bgi(s)};--d:${i * .06}s"></i>`).join('');
    el.innerHTML = `<div class="wai">
      <div class="side old r" data-k="1"><div class="h">以前的电脑：<b>人把规则写死</b></div>
        <div class="rules"><div>有毛吗？ <s>✓</s></div><div>尖耳朵？ <s>✓</s></div><div>有胡须？ <s>✓</s></div><div class="rs">→ 是猫</div></div>
        <div class="test r" data-k="2"><div class="ph" style="${bgi(o.odd)}"></div><div class="v"><div>有毛吗？ <s class="no">✗</s></div><div class="rs bad">→ "不是猫" ✗</div><small>规则写不全，一遇到例外就错</small></div></div></div>
      <div class="side ai r" data-k="3"><div class="h">AI：<b>给它看一大堆猫，自己找规律</b></div>
        <div class="flow"><div class="g">${grid}</div><div class="ar">→</div><div class="brain"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="none" stroke="#FFC200" stroke-width="3"/>${[[18, 22], [42, 20], [30, 34], [16, 42], [44, 42]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#FFC200"/>`).join('')}<path d="M18 22 L30 34 L42 20 M16 42 L30 34 L44 42" stroke="#FFC200" stroke-width="2" fill="none"/></svg><span>自己总结规律</span></div></div>
        <div class="test r" data-k="4"><div class="ph" style="${bgi(o.odd)}"></div><div class="v"><div class="rs good">→ "是猫" ✓</div><small>没毛也认得出来</small></div></div></div>
      <div class="def r" data-k="4">AI ＝ 看大量例子，<b>自己学会规律</b>的程序</div></div>`;
    return { steps: 4, show: rv(el) };
  };

  /* ---------- 行业：右边一台摄影机，胶片往左拉出来，四段四个时期（越近越大） ---------- */
  const camSVG = `<svg class="cam" viewBox="0 0 360 340"><defs>
      <linearGradient id="cmB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4d54"/><stop offset="1" stop-color="#1c1d21"/></linearGradient>
      <radialGradient id="cmL" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#6d7a8c"/><stop offset=".45" stop-color="#1a1d24"/><stop offset="1" stop-color="#050507"/></radialGradient></defs>
    ${[[108, 86], [250, 86]].map(p => `<g transform="translate(${p[0]} ${p[1]})"><circle r="70" fill="#2a2b30" stroke="#55585f" stroke-width="5"/><g class="spin">${Array.from({ length: 5 }, (_, i) => `<circle cx="${Math.cos(i * 1.2566) * 38}" cy="${Math.sin(i * 1.2566) * 38}" r="15" fill="#0b0b0d"/>`).join('')}</g><circle r="12" fill="#77797f"/><circle r="4" fill="#1a1a1d"/></g>`).join('')}
    <rect x="44" y="150" width="272" height="140" rx="16" fill="url(#cmB)"/><rect x="44" y="246" width="272" height="10" fill="#FFC200"/>
    <rect x="18" y="196" width="40" height="66" rx="6" fill="#0d0d10"/>
    <circle cx="214" cy="210" r="44" fill="#111216" stroke="#5e6168" stroke-width="6"/><circle cx="214" cy="210" r="30" fill="url(#cmL)"/><circle cx="202" cy="198" r="7" fill="#fff" fill-opacity=".5"/>
    <text x="64" y="182" font-family="DM Mono,monospace" font-size="13" fill="#c9c9cc" letter-spacing="3">QIEMAN · 2026</text>
    <path d="M120 290 L90 336 M240 290 L270 336 M180 290 L180 336" stroke="#2c2d31" stroke-width="9" stroke-linecap="round"/></svg>`;
  V.camera = (el, o) => {
    const S = o.stages;
    el.innerHTML = `<div class="cm7"><div class="strip">${S.map((s, i) => `<div class="seg" data-i="${i}" style="--h:${s.h}px">
        <div class="lab"><b>${s.name}</b><span>${s.years}</span></div>
        <div class="fs">${'<div class="fs-in">' + s.frames.map(f => `<div class="fw"><div class="fx" style="${f.img ? bgi(f.img, f.pos) : ''}">${f.vid ? `<video src="${f.vid}" muted loop playsinline autoplay preload="auto"></video>` : ''}</div></div>`).join('') + '</div>'}</div>
        <div class="mk">${s.mark}</div></div>`).join('')}</div>${camSVG}</div>`;
    vids(el, true);
    const segs = $$(el, '.seg');
    return { steps: S.length, show(k) { el.firstChild.classList.toggle('focus', k > 0); segs.forEach((s, i) => s.classList.toggle('on', i === k - 1)); }, destroy() { vids(el, false); } };
  };

  /* ---------- AI 视频能做什么：左边分类，右边一墙真实案例 ---------- */
  V.cases = (el, o) => {
    const C = o.cats, fmt = (n) => n >= 1e4 ? (n / 1e4).toFixed(n >= 1e6 ? 0 : 1) + '万' : n;
    el.innerHTML = `<div class="cs7"><div class="nav">${C.map((c, i) => `<div class="ci" data-i="${i}"><b>${c.name}</b><span>${c.items.length} 条</span></div>`).join('')}</div><div class="wall"></div></div>`;
    const wall = $(el, '.wall'), nav = $$(el, '.ci');
    const set = (i) => { const c = C[i]; nav.forEach((n, j) => n.classList.toggle('cur', j === i)); vids(wall, false);
      wall.innerHTML = `<div class="wh"><div class="t">${c.name}</div><div class="d">${c.say}</div>${c.subs ? `<div class="subs">${c.subs.map(s => `<span>${s}</span>`).join('')}</div>` : ''}</div>
        <div class="grid" style="grid-template-columns:1.5fr repeat(${Math.max(2, Math.ceil((Math.min(c.items.length, 9) - 1) / 2))},1fr)">${c.items.slice(0, 9).map((it, j) => `<div class="cv ${j === 0 ? 'big' : ''}"><div class="m" style="${bgi(it.cover)}">${it.clip && j < 2 ? `<video src="${it.clip}" muted loop playsinline autoplay></video>` : ''}</div>
          <div class="tt">${it.title}</div><div class="mt"><span>♥ ${it.likes_text || fmt(it.likes)}</span><span>${it.author || ''}</span></div>${it.sub ? `<i class="sb">${it.sub}</i>` : ''}</div>`).join('')}</div>`;
      vids(wall, true); };
    nav.forEach(n => n.onclick = () => set(+n.dataset.i));
    return { steps: C.length - 1, show(k) { set(k); }, destroy() { vids(el, false); } };
  };

  /* ---------- 一个震撼的视频，占满整页 ---------- */
  V.bigvideo = (el, o) => {
    el.innerHTML = `<div class="bv7">${o.src ? `<video src="${o.src}" controls playsinline preload="metadata"></video>` : `<div class="ph7">${o.ph}</div>`}${o.cap ? `<div class="cap7">${o.cap}</div>` : ''}</div>`;
    const v = $(el, 'video');
    return { steps: v ? 1 : 0, show(k) { if (v) { if (k >= 1) v.play().catch(() => {}); else v.pause(); } }, destroy() { v && v.pause(); } };
  };

  /* ---------- 人是怎么学会画画的：小猫版素描本 ---------- */
  V.learn5 = (el, o) => {
    const pane = (it) => it.k === 'many'
      ? `<div class="mny">${it.imgs.map((s, i) => P.pola({ img: s, cap: '', rot: ((i * 37) % 21) - 10, style: `left:${(i * 29) % 66}%;top:${(i * 17) % 62}%` })).join('')}</div>`
      : `<div class="pd ${it.draw ? 'draw' : ''}"><div class="cl" style="${bgi(it.img)}"></div>${it.draw ? `<i class="pencil"><svg viewBox="0 0 120 20"><path d="M0 10 L14 4 L14 16 Z" fill="#e8c9a0"/><path d="M0 10 L5 8 L5 12 Z" fill="#2b2620"/><rect x="14" y="4" width="84" height="12" fill="#FFC200"/><rect x="98" y="4" width="8" height="12" fill="#b9b9b9"/><rect x="106" y="4" width="12" height="12" rx="3" fill="#e88a8a"/></svg></i>` : ''}${it.ref ? `<div class="sk-ref" style="${bgi(it.ref)}"><i class="tape"></i></div>` : ''}</div>`;
    el.innerHTML = `<div class="ln4">${o.items.map((it, i) => `<div class="ln4c r" data-k="${i + 1}">${it.k === 'many' ? `<div class="ln4m">${it.imgs.map(src => `<i style="background-image:url('${src}')"></i>`).join('')}</div>` : `<div class="skb"><div class="pg">${pane(it)}</div></div>`}<div class="ln4n"><b>0${i + 1}</b>${it.t}</div>${it.d ? `<div class="ln4d">${it.d}</div>` : ''}</div>`).join('')}</div>`;
    const base = rv(el), cs = $$(el, '.ln4c');
    return { steps: o.items.length, show(k) { base(k); cs.forEach((c, i) => c.classList.toggle('go', i < k)); } };
  };

  /* ---------- 数据墙 2：一张图配一段说明 → 几十 → 上千 → 50 亿 → 那它怎么看完的 ---------- */
  V.datawall2 = (el, o) => {
    const S = o.imgs, ST = o.steps;
    el.innerHTML = `<div class="dw"><div class="dwl"><div class="dw7a"><img src="${S[0]}"><div class="p">+</div><div class="cap"><small>一段文字说明</small>${o.cap}</div></div></div>
      <div class="dwl"><div class="dwg">${Array.from({ length: 24 }, (_, i) => `<div style="background-image:url('${S[i % S.length]}')"></div>`).join('')}</div></div>
      <div class="dwl"><canvas width="1456" height="560" class="c2"></canvas></div><div class="dwl"><canvas width="1456" height="560" class="c3"></canvas></div>
      <div class="dwl"><div class="gpu"><div class="chips">${Array.from({ length: 256 }, (_, i) => `<i style="--d:${(i % 16) * .05 + ((i / 16) | 0) * .03}s"></i>`).join('')}</div><div class="gx"><b>256</b><span>块显卡，一起看</span><em>每秒几百张</em></div></div></div>
      <div class="dwc"><div class="n"></div><div class="u"></div><div class="x"></div></div></div>`;
    const Ls = $$(el, '.dwl'), n = $(el, '.n'), u = $(el, '.u'), x = $(el, '.x');
    const imgs = S.map(s => { const im = new Image(); im.src = s; return im; });
    const drawThumbs = () => { const c = $(el, '.c2').getContext('2d'), cw = 26, ch = 26; c.fillStyle = '#080604'; c.fillRect(0, 0, 1456, 560); for (let y = 0; y < 21; y++) for (let xx = 0; xx < 56; xx++) { const im = imgs[(xx * 7 + y * 13) % imgs.length]; if (im.complete && im.naturalWidth) { const s = Math.min(im.naturalWidth, im.naturalHeight); c.drawImage(im, (im.naturalWidth - s) / 2, (im.naturalHeight - s) / 2, s, s, xx * cw + 1, y * ch + 1, cw - 2, ch - 2); } } };
    const drawDots = () => { const c = $(el, '.c3').getContext('2d'); c.fillStyle = '#080604'; c.fillRect(0, 0, 1456, 560); for (let y = 0; y < 50; y++) for (let xx = 0; xx < 100; xx++) { c.fillStyle = (xx * 31 + y * 17) % 11 === 0 ? '#FFC200' : 'rgba(243,234,216,.55)'; c.fillRect(8 + xx * 14.4, 6 + y * 8.6, 6, 4.4); } };
    Promise.all(imgs.map(im => new Promise(r => { if (im.complete) r(); else { im.onload = r; im.onerror = r; } }))).then(drawThumbs); drawDots();
    let raf = 0;
    const count = (from, to) => { cancelAnimationFrame(raf); const t0 = performance.now(); const f = (t) => { const p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3); n.textContent = Math.round(from + (to - from) * e).toLocaleString('en-US'); if (p < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
    return { steps: ST.length - 1, show(k, instant) { Ls.forEach((l, i) => { l.classList.toggle('on', i === k); l.classList.toggle('out', i < k); });
        const s = ST[k]; x.innerHTML = s.x || ''; u.textContent = s.u || o.unit || '';
        if (s.big) { cancelAnimationFrame(raf); n.textContent = s.big; } else if (instant) n.textContent = s.n.toLocaleString('en-US'); else count(ST[Math.max(0, k - 1)].n || 0, s.n); },
      destroy() { cancelAnimationFrame(raf); } };
  };

  /* ---------- 四种学法：一条时间线，四张胶片外形的卡 ---------- */
  const MINI = {
    duel: (o) => `<div class="mn mn7d">${o.gan.map((s, i) => `<i style="${bgi(s)};--i:${i}"></i>`).join('')}<b class="ok">✓</b><b class="no">✗</b></div>`,
    diff: (o) => `<div class="mn mn-diff"><img src="${o.cat}"><canvas class="nzc"></canvas></div>`,
    blk: (o) => `<div class="mn mn-blk"><div class="blk">${o.frames.slice(0, 5).map((s, i) => `<i style="${bgi(s)};--z:${i}"></i>`).join('')}</div></div>`,
    tok: (o) => `<div class="mn mn-tok">${Array.from({ length: 64 }, (_, i) => `<i style="background-image:url('${o.sq}');background-position:${(i % 8) / 7 * 100}% ${Math.floor(i / 8) / 7 * 100}%;animation-delay:${(i * .06).toFixed(2)}s"></i>`).join('')}</div>`
  };
  V.mtl = (el, o) => {
    const M = window.MOD, keys = ['duel', 'diff', 'blk', 'tok'], cmp = !!o.compare;
    el.innerHTML = `<div class="mt7 ${cmp ? 'cmp' : ''}" style="grid-template-columns:repeat(${M.length},1fr)"><i class="line"></i>${M.map((m, i) => `<div class="nd ${cmp ? 'on' : ''}" data-i="${i}">
        <div class="card"><i class="sp t"></i><div class="win">${MINI[m.k || keys[i]](o)}</div><i class="sp b"></i></div>
        <div class="yr">${m.year}</div><div class="nm"><b>${m.ch}</b>${m.name}</div><div class="tc">专业叫法：${m.tech}</div>
        ${cmp ? `<div class="gd r" data-k="1">✓ ${o.good[i]}</div><div class="bd r" data-k="2">✗ ${o.bad[i]}</div>` : ''}
        ${o.push && i < M.length - 1 ? `<div class="push">${o.push}</div>` : ''}</div>`).join('')}${o.note ? `<div class="m4n r" data-k="${cmp ? 3 : M.length + 1}">${o.note}</div>` : ''}</div>`;
    $$(el, 'canvas.nzc').forEach(c => noiseFill(c, 220, 160));
    const nds = $$(el, '.nd'), base = rv(el);
    return { steps: cmp ? (o.note ? 3 : 2) : M.length + (o.note ? 1 : 0), show(k) { base(k); if (!cmp) nds.forEach((n, i) => n.classList.toggle('on', i < k)); } };
  };

  /* ---------- 对抗：造假师画假猫，鉴定师给每张照片打 ✓ 或 ✗ ---------- */
  V.duel4 = (el, o) => {
    const S = o.steps, ml = mlay(el, S.map(s => s.say), o);
    /* 每一回合分两步：先画好、交给鉴定师；再按一下 → 才判 ✓ / ✗ */
    const PH = []; S.forEach((s, i) => { if (s.img && !s.terms) { PH.push({ i, v: 0 }); PH.push({ i, v: 1 }); } else PH.push({ i, v: s.img ? 1 : 0 }); });
    ml.d.insertAdjacentHTML('beforeend', `<div class="du7">
      <div class="fg"><div class="who"><div class="av">${'<svg viewBox="0 0 24 24" fill="none" stroke="#15110a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1L19 8l-3-3L5 16l-1 4z"/><path d="M14 7l3 3"/></svg>'}</div><div><b>造假师</b><em class="term">专业叫法：生成器</em></div></div>
        <div class="fake"><div class="m"></div><div class="rd"></div></div></div>
      <div class="arr"><svg viewBox="0 0 90 30"><path d="M4 15 H80 M66 4 L84 15 L66 26" stroke="#FFC200" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div class="jg"><div class="who"><div class="av j">${'<svg viewBox="0 0 24 24" fill="none" stroke="#15110a" stroke-width="2.4" stroke-linecap="round"><circle cx="10" cy="10" r="6"/><path d="M15 15l5 5"/></svg>'}</div><div><b>鉴定师</b><em class="term">专业叫法：判别器</em></div></div>
        <div class="tray">${[0, 1, 2].map(i => `<div class="pc ${i === 1 ? 'fake7' : ''}"><div class="m" style="${i === 1 ? '' : bgi(o.reals[i ? 1 : 0])}"></div><b class="mark"></b><small>${i === 1 ? '造假师画的' : '真照片'}</small></div>`).join('')}</div></div></div>`);
    const box = $(el, '.du7'), fm = $(el, '.fake .m'), rd = $(el, '.fake .rd'), pc = $(el, '.pc.fake7'), pf = $(el, '.pc.fake7 .m'), mk = $$(el, '.pc .mark');
    let last = -1, tm = 0;
    return { steps: PH.length - 1, show(k, instant) { const ph = PH[k], s = S[ph.i]; ml.set(ph.i); clearTimeout(tm);
        fm.style.backgroundImage = s.img ? `url('${s.img}')` : 'none'; pf.style.backgroundImage = s.img ? `url('${s.img}')` : 'none'; rd.textContent = s.r || '';
        if (!s.img) pc.classList.remove('in');
        else if (ph.i !== last && !s.terms && !ph.v && !instant) { pc.classList.remove('in'); tm = setTimeout(() => pc.classList.add('in'), 700); }
        else pc.classList.add('in');
        last = ph.i;
        mk.forEach((m, i) => { const v = ph.v && s.img ? (i === 1 ? s.v : 'ok') : ''; m.className = 'mark ' + v; m.textContent = v === 'ok' ? '✓' : v === 'no' ? '✗' : ''; });
        box.classList.toggle('terms', !!s.terms); box.classList.toggle('fooled', !!ph.v && s.v === 'ok'); },
      destroy() { clearTimeout(tm); } };
  };

  /* ---------- 七步总流程 + 第 1 步，合成一页 ---------- */
  V.pipe1 = (el, o) => {
    let sub = null, mode = '';
    const mount = (m) => { if (m === mode) return; mode = m; sub && sub.destroy && sub.destroy(); el.innerHTML = '';
      if (m === 'pipe') sub = V.pipeline(el, {}); else { sub = V.stepdetail(el, { n: 1, img: o.img }); el.insertAdjacentHTML('afterbegin', `<div class="p1h"><b>第 1 步：写故事</b><span>${o.say}</span></div>`); } };
    const n = window.PIPE.length + 1;
    return { steps: n + 2, show(k, inst) { if (k <= n) { mount('pipe'); sub.show(k, inst); } else { mount('step'); sub.show(k - n, inst); } }, destroy() { sub && sub.destroy && sub.destroy(); } };
  };

  /* ---------- 工具怎么选：唱片架（参考 Shopify Editions），每个工具一张代码画的封套 ---------- */
  const SLEEVE = {
    libtv: '<div class="sv libtv"><b>LibTV</b><svg viewBox="0 0 100 60"><g stroke="#15110a" stroke-width="2.4" fill="none"><path d="M14 44 L40 18 L66 40 L88 14"/></g>' + [[14, 44], [40, 18], [66, 40], [88, 14]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#15110a"/>`).join('') + '</svg><small>一站式画布</small></div>',
    gemini: '<div class="sv gem"><svg viewBox="0 0 46 46"><path fill="#fff" d="M23 0C24.6 13.8 32.2 21.4 46 23C32.2 24.6 24.6 32.2 23 46C21.4 32.2 13.8 24.6 0 23C13.8 21.4 21.4 13.8 23 0Z"/></svg><b>Gemini</b></div>',
    grok: '<div class="sv grk"><b>Grok</b><i></i></div>',
    doubao: '<div class="sv dbo"><i></i><b>豆包</b></div>',
    jimeng: '<div class="sv jm"><i></i><i></i><i></i><b>即梦</b></div>',
    kling: '<div class="sv kl"><b>可灵</b><svg viewBox="0 0 60 60"><path d="M30 30 m0 -4 a4 4 0 1 1 -4 4 a8 8 0 1 1 8 8 a12 12 0 1 1 -12 -12 a16 16 0 1 1 16 16" fill="none" stroke="#fff" stroke-width="3"/></svg></div>',
    suno: '<div class="sv suno"><div class="wv">' + Array.from({ length: 14 }, (_, i) => `<i style="height:${18 + ((i * 37) % 60)}%"></i>`).join('') + '</div><b>Suno</b></div>',
    jianying: '<div class="sv jy"><i></i><b>剪映</b></div>',
    codex: '<div class="sv cdx"><b>&gt;_ codex</b><small>$ build a tool</small></div>'
  };
  V.shelf = (el, o) => {
    const rows = o.rows;
    el.innerHTML = `<div class="sh7"><div class="wall">${rows.map((r) => `<div class="row">${r.map(t => `<div class="rec ${t.main ? 'main' : ''}" data-g="${t.g}"><i class="vinyl"></i>${SLEEVE[t.k]}${t.main ? `<div class="tag7"><b>主力</b>${t.tag}</div>` : ''}<div class="say">${t.d}</div></div>`).join('')}</div><i class="board"></i>`).join('')}</div>
      <div class="idx">${o.groups.map((g, i) => `<div class="ix" data-g="${i + 1}"><b>${g.t}</b><span>${g.d}</span></div>`).join('')}</div></div>`;
    const recs = $$(el, '.rec'), ixs = $$(el, '.ix');
    return { steps: o.groups.length, show(k) { el.firstChild.classList.toggle('focus', k > 0); recs.forEach(r => r.classList.toggle('on', +r.dataset.g === k)); ixs.forEach(x => { x.classList.toggle('on', +x.dataset.g === k); x.classList.toggle('past', +x.dataset.g < k); }); } };
  };

  /* ---------- LibTV 怎么收费：几张价签 ---------- */
  V.price = (el, o) => {
    el.innerHTML = `<div class="pr7">${o.plans.map((p, i) => `<div class="pl r ${p.hot ? 'hot' : ''}" data-k="${i + 1}">${p.hot ? '<i class="hb">推荐</i>' : ''}<div class="nm">${p.name}</div><div class="pc"><b>${p.price}</b><span>${p.per || ''}</span></div>
      <div class="cr">${p.credits}</div><ul>${(p.points || []).map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
      ${o.cost ? `<div class="cost r" data-k="${o.plans.length + 1}"><b>积分大概能换：</b>${o.cost.map(c => `<span>${c}</span>`).join('')}</div>` : ''}${o.src ? `<div class="srcn">${o.src}</div>` : ''}`;
    return { steps: o.plans.length + (o.cost ? 1 : 0), show: rv(el) };
  };

  /* ---------- 看一条成片：只讲流程，不列工具 ---------- */
  V.film2 = (el, o) => {
    el.innerHTML = `<div class="fm7"><div class="vd"><video src="${o.video}" controls playsinline preload="metadata"></video></div>
      <div class="fl">${o.steps.map((s, i) => `<div class="st r" data-k="${i + 2}"><b>${i + 1}</b><div><div class="t">${s[0]}</div><div class="d">${s[1]}</div></div></div>`).join('')}</div></div>`;
    const v = $(el, 'video'), base = rv(el);
    return { steps: o.steps.length + 1, show(k) { base(k); if (k === 1) v.play().catch(() => {}); }, destroy() { v.pause(); } };
  };

  /* ---------- 幕布转场：跟着滚动拉开幕布，走进放映厅（画廊） ---------- */
  V.curtain = (el, o, p, ctx) => {
    el.innerHTML = `<div class="ct7"><div class="hall"><div class="glow"></div><div class="scr"><span>${o.screen || '看案例'}</span></div></div>
      <i class="cu lf"></i><i class="cu rt"></i><i class="val7"></i><div class="mq7"><small>NOW SHOWING</small><b>${o.title}</b><span>${o.hint || '向下滚动，拉开幕布'}</span></div></div>`;
    const root = el.firstChild; let pr = 0, raf = 0, auto = false, gone = false;
    const apply = () => { root.style.setProperty('--p', pr); if (pr >= 1 && !gone) { gone = true; setTimeout(() => ctx.next(), 120); } };
    const anim = () => { cancelAnimationFrame(raf); const f = () => { pr = Math.min(1, pr + .012); apply(); if (pr < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
    apply();
    return { steps: 1, show(k) { if (k >= 1 && !auto) { auto = true; anim(); } }, wheel(d) { if (gone) return; pr = Math.max(0, Math.min(1, pr + d / 1400)); apply(); }, destroy() { cancelAnimationFrame(raf); } };
  };
})();
/* 一句话页：跑马灯招牌，big = 字更大 */
window.VIZ.state = (el, o) => {
  el.innerHTML = `<div class="mq ${o.big ? 'big' : ''}"><div class="mq-in"><div class="k">${o.k || '这一部分，记住一句话'}</div>${o.lines.map(l => `<div class="ln">${l}</div>`).join('')}</div></div>`;
  return { steps: 0, show() {} };
};
