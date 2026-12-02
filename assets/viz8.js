/* v10 组件：封面、金属字、什么是 AI（一句话）、胶卷+摄影机 v3、一句话页（黑底胶片）、七步看图、唱片架（真 logo）、收费截图 */
(function () {
  const V = window.VIZ, $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const rv = (root) => (k) => $$(root, '[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= k));
  const bgi = (s) => `background-image:url('${s}')`;
  const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  /* 手绘箭头（参考图 7）：先拐一个弯，再一笔冲出去 */
  const HAND = '<svg class="hand" viewBox="0 190 640 450" fill="none" stroke="currentColor" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"><path d="M45 605 C 110 490 190 380 245 370 C 290 362 270 470 295 490 C 320 510 345 470 380 440 L 565 240"/><path d="M432 277 L 568 236 L 524 382"/></svg>';

  /* 00 封面：只有"AI 视频课程"几个字（金属字），一道光慢慢扫过，几粒浮尘 */
  V.cover = (el, o) => {
    const dust = Array.from({ length: 46 }, (_, i) => { const x = (i * 37.7 + 11) % 100, y = (i * 61.3 + 7) % 100, s = 1 + (i % 3) * .8, d = 9 + (i % 7) * 2.2, dl = -((i * 1.7) % 16);
      return `<i style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-duration:${d}s;animation-delay:${dl}s"></i>`; }).join('');
    el.innerHTML = `<div class="cv10"><div class="zm"><div class="im" style="${bgi(o.img)}"></div><div class="sw" style="--m:url('${o.img}')"></div></div><div class="dst">${dust}</div><div class="vg"></div></div>`;
    return { steps: 0, show() {} };
  };

  /* AI × 视频：金属字 + 三个问题 */
  V.axv2 = (el, o) => {
    el.innerHTML = `<div class="ax10"><div class="cr"><img class="m" src="${o.img}"><img class="rf" src="${o.img}"></div>
      <div class="qs">${o.items.map((q, i) => `<div class="q r" data-k="${i + 1}"><span>0${i + 1}</span>${q}</div>`).join('')}</div></div>`;
    return { steps: o.items.length, show: rv(el) };
  };

  /* 什么是 AI：一个机器人 + 一句话 */
  V.whatai2 = (el, o) => {
    el.innerHTML = `<div class="wa10"><div class="rbw"><i class="gl"></i><img src="${o.robot}"></div>
      <div class="tx"><div class="a r" data-k="1">${o.a}</div>${o.next ? `<div class="nx r" data-k="1">${o.next}</div>` : ''}</div></div>`;
    return { steps: 1, show: rv(el) };
  };

  /* 什么是 AI · 图解：以前的电脑（人写规则，没毛的猫认错）vs AI（看一大堆例子，没见过的也认得） */
  V.whatai3 = (el, o) => {
    const stamp = (ok) => `<b class="wst ${ok ? 'ok' : 'no'}">${ok ? '✓' : '✗'}</b>`;
    el.innerHTML = `<div class="wa11">
      <div class="wc old"><div class="wh"><span class="wg">以前的电脑</span><b>人把规则写好，它照着做</b></div>
        <div class="wr"><div class="wru r" data-k="1"><div class="rt">人写的规则</div>${o.rules.map(x => `<div>✓ ${x}</div>`).join('')}<div class="rs">→ 是猫</div></div>
          <i class="wa r" data-k="2">→</i>
          <figure class="wt r" data-k="2"><div class="wp" style="${bgi(o.odd)}"></div>${stamp(false)}<figcaption>没毛的猫：<em>"不是猫"</em></figcaption></figure></div>
        <div class="wb r" data-k="2">规则写不全，一遇到例外就错</div></div>
      <div class="wv">VS</div>
      <div class="wc ai"><div class="wh"><span class="wg">AI</span><b>给它看一大堆例子，自己找规律</b></div>
        <div class="wr"><div class="wl r" data-k="3">${o.cats.slice(0, 12).map((c, i) => `<i style="${bgi(c)};--d:${i * .05}s"></i>`).join('')}</div>
          <img class="wrb r" data-k="3" src="${o.robot}">
          <figure class="wt r" data-k="4"><div class="wp" style="${bgi(o.odd)}"></div>${stamp(true)}<figcaption>没见过的猫：<em>"是猫"</em></figcaption></figure></div>
        <div class="wb r" data-k="4">看得够多，没见过的也认得出</div></div></div>`;
    return { steps: 4, show: rv(el) };
  };

  /* 四个阶段 v3：胶卷从右边的摄影机里拉出来，往左走；时期名字跟着胶卷一起走，离开中间就变暗、再消失 */
  V.camera3 = (el, o) => {
    const S = o.stages, F = [], FW = 300, G = 16, CX = o.cx || 470;
    S.forEach((s, si) => s.frames.forEach(f => F.push(Object.assign({ si }, f))));
    const mid = (k) => { const a = F.findIndex(f => f.si === k), n = F.filter(f => f.si === k).length; return (a + n / 2) * (FW + G) - G / 2; };
    el.innerHTML = `<div class="cm10"><div class="belt"><div class="rail">${F.map(f => `<div class="f10" data-si="${f.si}">${f.vid ? `<video src="${f.vid}" muted loop playsinline preload="auto"></video>` : `<div class="kb" style="${bgi(f.img)}"></div>`}</div>`).join('')}
        ${S.map((s, i) => `<div class="lb" data-i="${i}" style="left:${mid(i)}px"><div class="nm"><b>${s.name}</b><span>${s.years}</span></div><div class="mk">${s.mark}</div></div>`).join('')}</div></div>
      <div class="sh"></div><img class="cam" src="${o.cam}"></div>`;
    const rail = $(el, '.rail'), fs = $$(el, '.f10'), lbs = $$(el, '.lb');
    const at = (k, instant) => {
      rail.style.transition = instant ? 'none' : ''; rail.style.transform = `translateX(${CX - mid(k)}px)`;
      fs.forEach(f => { const d = Math.abs(+f.dataset.si - k); f.className = 'f10 ' + (d === 0 ? 'on' : d === 1 ? 'nb' : 'far'); const v = $(f, 'video'); if (v) { if (d === 0) v.play().catch(() => {}); else v.pause(); } });
      lbs.forEach(l => { const d = Math.abs(+l.dataset.i - k); l.className = 'lb ' + (d === 0 ? 'on' : d === 1 ? 'nb' : 'far'); });
    };
    return { steps: S.length - 1, show(k, instant) { at(k, instant); }, destroy() { $$(el, 'video').forEach(v => v.pause()); } };
  };

  /* 一句话页 v10：黑底，上下各露一点胶片，中间宋体大字，手绘箭头 */
  V.state2 = (el, o) => {
    el.innerHTML = `<div class="st10 ${o.big ? 'big' : ''}"><div class="bt"><img src="assets/img/film_top.webp"></div><div class="bb"><img src="assets/img/film_top.webp"></div>
      <div class="tx"><div class="k">${o.k || '这一部分，记住一句话'}</div>${o.lines.map(l => `<div class="ln">${l.replace('→', HAND)}</div>`).join('')}</div></div>`;
    return { steps: 0, show() {} };
  };

  /* 七步：每一步只放"做出来的东西"，不写工具 */
  const ST = [['写', '写故事'], ['人', '定角色'], ['镜', '画分镜'], ['图', '出图'], ['动', '让图动起来'], ['声', '配声音'], ['剪', '剪成片']];
  V.steps7 = (el, o) => {
    const Y = window.YU || { dur: 131, peaks: [], subs: [] }, D = Y.dur;
    const nav = `<div class="nv7">${ST.map((s, i) => `<div class="${i + 1 === o.n ? 'cur' : i + 1 < o.n ? 'past' : ''}"><b>${s[0]}</b>${s[1]}</div>`).join('')}</div>`;
    const pct = (t) => (t / D * 100).toFixed(3) + '%';
    const cues = () => Y.subs.map(c => `<i style="left:${pct(c[0])};width:${pct(c[1] - c[0])}"></i>`).join('');
    const wav = () => Y.peaks.map(p => `<i style="height:${Math.max(6, p * 100).toFixed(1)}%"></i>`).join('');
    let body = '', steps = 0;
    if (o.k === 'script') body = `<div class="sc7"><div class="idx7"><div class="h">一句话故事</div><div class="t">${o.one}</div></div>
        <div class="doc"><div class="dt">${o.docTitle}<small>口播稿</small></div>${o.lines.map(l => `<p><b>${l[0]}</b>${l[1]}</p>`).join('')}</div></div>`;
    else if (o.k === 'char') body = `<div class="ch7"><figure class="f1"><img src="${o.front}"><figcaption>定妆照</figcaption></figure><figure class="f2"><img src="${o.three}"><figcaption>三视图：正面 · 侧面 · 背面</figcaption></figure></div>`;
    else if (o.k === 'board') body = `<div class="sb7"><div class="sheet"><div class="hd"><b>${o.docTitle} · 分镜</b><span>共 13 镜 · 每镜 10 秒</span></div><div class="grid">${o.shots.map((s, i) => `<div class="sbp"><div class="im" style="${bgi(s[0])}"></div><div class="tx"><b>镜 ${String(i + 1).padStart(2, '0')}</b><span>${s[1]}</span><em>${s[2]}</em></div></div>`).join('')}</div></div></div>`;
    else if (o.k === 'img') body = `<div class="im7">${o.imgs.map((s, i) => `<div class="t" style="--i:${i}"><img src="${s}"><i>${String(i + 1).padStart(2, '0')}</i></div>`).join('')}</div>`;
    else if (o.k === 'move') { steps = 1; body = `<div class="mv7"><figure><img src="${o.still}"><figcaption>一张图</figcaption></figure><div class="ar">${HAND}</div><figure class="r" data-k="1"><video src="${o.video}" muted loop playsinline preload="auto" poster="${o.still}"></video><figcaption>动起来</figcaption></figure></div>`; }
    else if (o.k === 'sound') { steps = 1; body = `<div class="sd7"><div class="cap7"><span>${Y.subs[0] ? Y.subs[0][2] : ''}</span></div>
        <div class="trk"><button class="pl" title="播放 / 暂停"><i></i></button><div class="lanes"><div class="lb"><b>旁白</b><b>旁白 + 配乐</b></div>
        <div class="area"><div class="lane cues">${cues()}</div><div class="lane wav">${wav()}</div><i class="phd"></i></div></div><div class="tm">0:00 / ${fmt(D)}</div></div>
        <audio src="${o.audio}" preload="auto"></audio></div>`; }
    else if (o.k === 'edit') { steps = 1;
      const th = Array.from({ length: Math.ceil(D / 5) }, (_, i) => `<i style="left:${pct(i * 5)};width:${pct(Math.min(5, D - i * 5))};${bgi(o.thumb(i * 5))}"></i>`).join('');
      const ru = Array.from({ length: Math.floor(D / 15) + 1 }, (_, i) => `<i style="left:${pct(i * 15)}"><span>${fmt(i * 15)}</span></i>`).join('');
      const sub = Y.subs.map(c => `<i style="left:${pct(c[0])};width:${pct(c[1] - c[0])}"><span>${c[2]}</span></i>`).join('');
      body = `<div class="ed7"><div class="mon"><video src="${o.video}" playsinline preload="auto" poster="${o.poster}"></video><button class="pl" title="播放 / 暂停"><i></i></button></div>
        <div class="tl"><div class="lanes"><div class="lb"><b></b><b>画面</b><b>旁白</b><b>声音</b><b>字幕</b></div>
        <div class="area"><div class="ru">${ru}</div><div class="lane th">${th}</div><div class="lane cues">${cues()}</div><div class="lane wav">${wav()}</div><div class="lane sub">${sub}</div><i class="phd"></i></div></div>
        <div class="tm">0:00 / ${fmt(D)}</div></div></div>`; }
    el.innerHTML = `<div class="st7">${nav}<div class="bd7">${body}</div></div>`;
    const base = rv(el);
    let media = $(el, '.sd7 audio, .ed7 video'), raf = 0;
    if (o.k === 'move') { const v = $(el, '.mv7 video');
      return { steps, show(k) { base(k); if (k >= 1) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause(); }, destroy() { v.pause(); } }; }
    if (!media) return { steps, show: base };
    /* 声音 / 剪辑：播放头、亮起的波形、当前这句字幕 */
    const area = $(el, '.area'), ph = $(el, '.phd'), tm = $(el, '.tm'), cap = $(el, '.cap7 span'), bars = $$(el, '.wav i'), cs = $$(el, '.cues i'), ss = $$(el, '.sub i'), btn = $(el, '.pl');
    let lastBar = -1, lastCue = -2;
    const paint = () => {
      const t = media.currentTime || 0, p = Math.min(1, t / D); ph.style.left = (p * 100) + '%'; tm.textContent = `${fmt(t)} / ${fmt(D)}`;
      const nb = Math.floor(p * bars.length); if (nb !== lastBar) { bars.forEach((b, i) => b.classList.toggle('on', i < nb)); lastBar = nb; }
      const ci = Y.subs.findIndex(c => t >= c[0] && t < c[1]);
      if (ci !== lastCue) { lastCue = ci; cs.forEach((c, i) => c.classList.toggle('on', i === ci)); ss.forEach((c, i) => c.classList.toggle('on', i === ci)); if (cap && ci >= 0) cap.textContent = Y.subs[ci][2]; }
    };
    const loop = () => { paint(); raf = requestAnimationFrame(loop); };
    const play = () => { media.play().catch(() => {}); }, pause = () => media.pause();
    media.addEventListener('play', () => { el.classList.add('playing'); cancelAnimationFrame(raf); loop(); });
    media.addEventListener('pause', () => { el.classList.remove('playing'); cancelAnimationFrame(raf); paint(); });
    btn.onclick = () => media.paused ? play() : pause();
    if (o.k === 'edit') $(el, '.mon video').onclick = btn.onclick;
    area.onclick = (e) => { const r = area.getBoundingClientRect(); media.currentTime = Math.max(0, Math.min(D - .1, (e.clientX - r.left) / r.width * D)); paint(); };
    paint();
    return { steps, show(k) { base(k); if (k >= 1) play(); else pause(); }, destroy() { pause(); cancelAnimationFrame(raf); } };
  };

  /* 工具怎么选 v10：胡桃木架子 + 官方 logo，按组一组组摆上去，名字刻在木板上 */
  V.shelf2 = (el, o) => {
    el.innerHTML = `<div class="sh10">${o.rows.map((row) => `<div class="row"><img class="plk" src="assets/img/shelf.webp"><div class="its">${row.map((it, i) => `<div class="it r ${it.main ? 'main' : ''}" data-k="${it.g}" style="--ry:${[-7, 5, -3, 6, -5][i % 5]}deg"><div class="ic"><img src="assets/img/logos/${it.k}.png"><i class="gl"></i></div><i class="cs"></i><div class="nm">${it.name}</div></div>`).join('')}</div></div>`).join('')}
      <div class="lg">${o.groups.map((g, i) => `<div class="r" data-k="${i + 1}"><b>${g.t}</b><span>${g.d}</span></div>`).join('')}</div></div>`;
    return { steps: o.groups.length, show: rv(el) };
  };

  /* LibTV 怎么收费：直接放官网会员页截图 */
  V.price2 = (el, o) => {
    if (!o.more) { el.innerHTML = `<div class="pr10"><img src="${o.img}"><div class="src">${o.src}</div></div>`; return { steps: 0, show() {} }; }
    /* 两张官网截图：按 → 从「每月会员」切到「加油包」 */
    el.innerHTML = `<div class="pr10 two"><div class="pt"><span>${o.label}</span><span>${o.more.label}</span></div><div class="ims"><img src="${o.img}"><img src="${o.more.img}"></div><div class="src">${o.src}</div></div>`;
    const sp = $$(el, '.pt span'), im = $$(el, '.ims img');
    return { steps: 1, show(k) { const j = Math.min(k, 1); sp.forEach((s, i) => s.classList.toggle('on', i === j)); im.forEach((m, i) => m.classList.toggle('on', i === j)); } };
  };

  /* 第 10 页四件事：胶卷改成匀速、无缝地往上走（原来一顿一顿的），其余照旧 */
  const P4 = V.props4;
  V.props4 = (el, o) => {
    const inst = P4(el, o), fi = $(el, '.p4reel .fs-in');
    if (fi && fi.firstElementChild) { const h = fi.firstElementChild.offsetHeight; fi.innerHTML += fi.innerHTML; fi.classList.add('loop10'); if (h) $$(fi, '.fw').forEach(w => w.style.height = h + 'px'); }
    return inst;
  };
})();
