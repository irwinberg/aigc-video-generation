/* 每种演示图一个函数：fn(容器, 参数, 页面) → { steps: 按几下, show(k): 显示到第 k 步, destroy() } */
(function () {
  const V = window.VIZ = {};
  const $ = (root, s) => root.querySelector(s);
  const $$ = (root, s) => Array.from(root.querySelectorAll(s));

  function media(o, cls) {
    o = o || {};
    const ph = String(o.ph || '待放素材').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    const c = `ph ${/shot|plain/.test(cls || '') ? '' : 'framed'} ${cls || ''} ${o.contain ? 'contain' : ''}`;
    if (!o.src) return `<div class="${c} empty" data-ph="${ph}"></div>`;
    if (/\.(mp4|mov|webm|m4v)$/i.test(o.src))
      return `<div class="${c}" data-ph="${ph}"><video src="${o.src}" controls preload="metadata" playsinline onerror="this.parentNode.classList.add('${o.opt ? 'gone' : 'empty'}');this.remove()"></video></div>`;
    return `<div class="${c}" data-ph="${ph}"><img src="${o.src}" onerror="this.parentNode.classList.add('${o.opt ? 'gone' : 'empty'}');this.remove()"></div>`;
  }
  V._media = media;
  function revealer(root, after) {
    return (k) => { $$(root, '[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= k)); after && after(k); };
  }
  function anim(from, to, ms, cb, done) {
    const t0 = performance.now(); let id;
    const tick = (t) => { const p = Math.min(1, (t - t0) / ms); cb(from + (to - from) * p); if (p < 1) id = requestAnimationFrame(tick); else done && done(); };
    id = requestAnimationFrame(tick); return () => cancelAnimationFrame(id);
  }

  V.none = () => ({ steps: 0, show() {} });

  /* 封面：走过一座 AI 画廊（CSS 3D，不读像素，双击打开也能跑） */
  V.cover = (el, o, p, ctx) => {
    const imgs = o.imgs || [];
    const N = 12, SP = 620;
    const m = (t) => `<span class="mask"><span>${t}</span></span>`;
    el.innerHTML = `<div class="gal"><div class="world"></div><div class="fog"></div></div>
      ${o.pill ? `<div class="hero-pill">${o.pill}</div>` : ''}
      <div class="hero-hint">${(o.hint || []).map(m).join('')}</div>
      <div class="hero-cap"><div class="kick">${m(o.kicker || '')}</div><h1>${(o.lines || []).map(m).join('')}</h1>
        <span class="go">${o.go || '开始 →'}</span></div>`;
    const world = $(el, '.world'), items = [];
    for (let i = 0; i < N; i++) for (const side of [-1, 1]) {
      const im = imgs[(i * 2 + (side > 0 ? 1 : 0)) % imgs.length];
      const d = document.createElement('div'); d.className = 'gp';
      d.innerHTML = `<div class="halo"></div><div class="frm"><img src="${im.src}"></div><div class="glbl"><div class="a">${im.a}</div><div class="tt">${im.t}</div><div class="m">${im.m}</div></div>`;
      world.appendChild(d); items.push({ d, side, base: i * SP + (side > 0 ? SP / 2 : 0) });
    }
    const L = N * SP; let off = 0, raf, last = performance.now();
    const tick = (t) => {
      const dt = Math.min(60, t - last); last = t; off = (off + dt * 0.08) % L;
      items.forEach(it => {
        const z = (it.base - off + L) % L, zz = z + 260;
        const bend = -zz * zz * 0.00005;
        const x = it.side * 470 + bend;
        const rot = (it.side > 0 ? -62 : 62) + bend * 0.006;
        const fade = Math.min(1, z / 300) * Math.max(0, 1 - z / (L * 0.8));
        it.d.style.transform = `translate3d(${x.toFixed(1)}px,0,${-zz.toFixed(1)}px) rotateY(${rot.toFixed(2)}deg)`;
        it.d.style.opacity = fade.toFixed(3);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    $(el, '.go').onclick = () => ctx && ctx.next();
    return { steps: 0, show() {}, destroy() { cancelAnimationFrame(raf); } };
  };

  /* 并排的视频 / 图片，按一下出一个 */
  V.videos = V.media = (el, o) => {
    const items = o.items || [];
    el.innerHTML = `<div class="row">${items.map((it, i) => `<div class="col r" data-k="${o.all ? 1 : i + 1}">
      ${it.label ? `<div class="lbl">${it.label}</div>` : ''}${media(it, 'contain')}${it.cap ? `<div class="cap">${it.cap}</div>` : ''}</div>`).join('')}</div>`;
    const n = o.all ? 1 : items.length;
    const rv = revealer(el);
    return {
      steps: n,
      show(k) { rv(k); if (o.autoplay) { const c = $$(el, '.col')[k - 1]; const v = c && $(c, 'video'); if (v) v.play().catch(() => {}); } },
      destroy() { $$(el, 'video').forEach(v => v.pause()); }
    };
  };

  /* 卡片：按一下翻一张；有 more 的卡片可以点开看细节 */
  V.cards = (el, o) => {
    const items = o.items || [];
    el.innerHTML = `<div class="cards" style="grid-template-columns:repeat(${o.cols || items.length},1fr)">${items.map((it, i) => `
      <div class="card r ${it.hl ? 'hl' : ''}" data-k="${o.all ? 1 : i + 1}">
        ${it.img ? media({ src: it.img, ph: it.ph }, '') : `<div class="ic">${it.ic || ''}</div>`}
        <div class="t">${it.t || ''}</div>${it.d ? `<div class="d">${it.d}</div>` : ''}
        ${it.more ? `<div class="more">${it.more}</div><div class="hint">点一下展开</div>` : ''}</div>`).join('')}</div>`;
    $$(el, '.card').forEach(c => c.onclick = () => c.classList.toggle('open'));
    return { steps: o.all ? 1 : items.length, show: revealer(el) };
  };

  /* 流程：一步一个框，中间箭头 */
  V.flow = (el, o) => {
    const ns = o.nodes || [];
    let h = '<div class="flow">';
    ns.forEach((n, i) => {
      if (i) h += `<div class="farrow r" data-k="${i + 1}">→</div>`;
      h += `<div class="fnode r ${o.hl === i ? 'hl' : ''}" data-k="${i + 1}"><div class="ic">${n.ic || ''}</div><div class="t">${n.t}</div>
        ${n.d ? `<div class="d">${n.d}</div>` : ''}${(n.src || n.ph) ? media(n, 'contain') : ''}</div>`;
    });
    el.innerHTML = h + '</div>';
    return {
      steps: ns.length, show(k) {
        revealer(el)(k);
        const v = $$(el, '.fnode')[k - 1]; const vid = v && $(v, 'video'); if (vid) vid.play().catch(() => {});
      }, destroy() { $$(el, 'video').forEach(v => v.pause()); }
    };
  };

  /* 视频拆成一张张照片 */
  V.frames = (el, o) => {
    const srcs = o.srcs || [];
    const W = 130, H = 231, G = 12;
    el.innerHTML = `<div class="frames">${srcs.map((s, i) => `<div class="fr" data-i="${i}"><img src="${s}"><span class="no">${i + 1}</span><div class="badlbl">${o.badText || '脸变了'}</div></div>`).join('')}
      <div class="player r" data-k="${o.playerAt || 99}"><img></div>
      <div class="ctl r" data-k="${o.playerAt || 99}"><button class="btn" data-a="play">▶ 连着放</button><input type="range" min="0" max="${srcs.length - 1}" value="0"><span class="fi">第 1 张</span></div>
      <div class="cap" style="position:absolute;left:0;top:${2 * H + G + 14}px;width:${6 * W + 5 * G}px;text-align:left;font-size:26px"></div></div>`;
    const frs = $$(el, '.fr'), pimg = $(el, '.player img'), range = $(el, 'input'), fi = $(el, '.fi'), cap = $(el, '.cap');
    let timer = null, idx = 0;
    const setIdx = (i) => { idx = i; pimg.src = srcs[i]; range.value = i; fi.textContent = `第 ${i + 1} 张`; frs.forEach((f, j) => f.style.outline = j === i ? '4px solid #FFC200' : ''); (o.bad || []).forEach(b => frs[b] && frs[b].classList.contains('bad') && (frs[b].style.outline = '')); };
    const play = (on) => { clearInterval(timer); timer = null; $(el, '[data-a=play]').classList.toggle('on', !!on); if (on) timer = setInterval(() => setIdx((idx + 1) % srcs.length), 1000 / (o.fps || 8)); };
    $(el, '[data-a=play]').onclick = () => play(!timer);
    range.oninput = () => { play(false); setIdx(+range.value); };
    const layout = (mode) => frs.forEach((f, i) => {
      if (mode === 'stack') { f.style.left = (60 + i * 7) + 'px'; f.style.top = (20 + i * 5) + 'px'; f.style.transform = 'rotate(' + (i % 2 ? 1.5 : -1.5) + 'deg)'; }
      else { f.style.left = (i % 6) * (W + G) + 'px'; f.style.top = Math.floor(i / 6) * (H + G) + 'px'; f.style.transform = 'none'; }
      f.style.width = W + 'px'; f.style.height = H + 'px';
    });
    setIdx(0);
    const steps = o.steps || [];
    return {
      steps: steps.length,
      show(k) {
        const st = Object.assign({ layout: 'grid', bad: false, play: false, cap: '' }, steps[k - 1] || o.start || {});
        layout(st.layout);
        frs.forEach((f, i) => f.classList.toggle('bad', st.bad && (o.bad || []).includes(i)));
        revealer(el)(k);
        cap.textContent = st.cap || '';
        play(st.play);
      },
      destroy() { clearInterval(timer); }
    };
  };

  /* 四个阶段总图（上：大家用上了什么，下：背后的学法） */
  V.timeline = (el, o) => {
    const S = window.STAGES;
    let h = `<div class="tl"><div class="lane up" style="grid-column:1;grid-row:1">大家<br>用上了什么</div>
      <div class="lane" style="grid-column:1;grid-row:2">年份</div><div class="lane down" style="grid-column:1;grid-row:3">背后的<br>学法</div>`;
    S.forEach((s, i) => {
      const k = o.focus != null ? 0 : i + 1;
      const cls = o.focus != null ? (o.focus === i ? 'cur' : 'dimmed') : '';
      h += `<div class="stage r ${cls}" data-k="${k}" style="grid-column:${i + 2};grid-row:1;display:flex"><div class="box up" style="flex:1">${s.up.map(x => `<div class="it">· ${x}</div>`).join('')}</div></div>
        <div class="stage r ${cls}" data-k="${k}" style="grid-column:${i + 2};grid-row:2;display:flex"><div class="yr" style="flex:1">${s.years}</div></div>
        <div class="stage r ${cls}" data-k="${k}" style="grid-column:${i + 2};grid-row:3;display:flex"><div class="box down" style="flex:1;align-items:center;text-align:center"><div class="ic">${s.ic}</div><div class="big">${s.method}</div><div class="it" style="color:rgba(243,234,216,.64);font-size:20px">${s.methodD}</div></div></div>`;
    });
    el.innerHTML = h + '</div>';
    return { steps: o.focus != null ? 0 : S.length, show: revealer(el) };
  };

  /* 单个阶段的里程碑时间轴 */
  V.stageline = (el, o) => {
    const S = window.STAGES, s = S[o.stage], ev = s.events, n = ev.length;
    el.innerHTML = `<div class="sl-mini">${S.map((x, i) => `<div class="${i === o.stage ? 'cur' : ''}">${x.name}　${x.years}</div>`).join('')}</div>
      <div class="legend"><span><i style="background:#F7D2D1"></i>大家用上了什么（应用）</span><span><i style="background:#FBE46D"></i>背后的学法（模型）</span></div>
      <div class="sl"><div class="ax"></div>${ev.map((e, i) => `<div class="ev ${e.lane} r" data-k="${i + 1}" style="left:${(i + 0.5) / n * 100}%;width:${Math.min(260, 1400 / n - 16)}px;margin-left:-${Math.min(260, 1400 / n - 16) / 2}px">
        <div class="dot"></div><div class="bx"><div class="y">${e.y}</div><div class="x">${e.x}</div></div></div>`).join('')}</div>`;
    return { steps: n, show: revealer(el) };
  };

  /* 图配文字：机器学画的"教材" */
  V.pairs = (el, o) => {
    const ps = o.pairs || [];
    el.innerHTML = `<div class="pairs">${ps.map((p, i) => `<div class="pair r" data-k="${i ? 2 : 1}">${media(p)}<div class="c">${p.cap}</div></div>`).join('')}
      <div class="mount r" data-k="3"><div class="pile">${'<i></i>'.repeat(112)}</div><div class="cnt">${o.count || '× 几十亿对'}</div><div style="font-size:26px;color:#cfc9bc">${o.countD || ''}</div></div></div>`;
    return { steps: 3, show: revealer(el) };
  };

  /* 第一种学法：画手 vs 鉴定师 */
  V.duel = (el, o) => {
    el.innerHTML = `<div class="duel"><div class="who"><div class="ic">画</div><div class="t">画手</div><div class="tt">生成器 Generator</div><div class="bubble b1">我画一张，你看像不像？</div></div>
      <div class="canvasbox"><canvas width="520" height="620"></canvas><div class="round"></div></div>
      <div class="who"><div class="ic">鉴</div><div class="t">鉴定师</div><div class="tt">判别器 Discriminator</div><div class="bubble b2">我来挑毛病</div></div></div>`;
    const cv = $(el, 'canvas'), ctx = cv.getContext('2d'), img = new Image();
    const draw = (n) => {
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height);
      if (!img.complete || !n) return;
      const ar = cv.width / cv.height, iw = img.naturalWidth, ih = img.naturalHeight;
      let sw = iw, sh = iw / ar; if (sh > ih) { sh = ih; sw = ih * ar; }
      const sx = (iw - sw) / 2, sy = (ih - sh) / 2;
      const w = Math.max(2, Math.round(n)), hgt = Math.max(2, Math.round(n / ar));
      const sm = document.createElement('canvas'); sm.width = w; sm.height = hgt;
      sm.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, w, hgt);
      ctx.imageSmoothingEnabled = false; ctx.drawImage(sm, 0, 0, cv.width, cv.height);
    };
    const S = o.rounds || [];
    let stop = null;
    img.onload = () => show(cur); img.src = o.img;
    let cur = 0;
    function show(k) {
      cur = k; stop && stop();
      const st = S[k - 1] || { px: 0, r: '', a: '我画一张，你看像不像？', b: '我来挑毛病' };
      $(el, '.round').textContent = st.r || '';
      $(el, '.b1').textContent = st.a; $(el, '.b2').textContent = st.b;
      const prevPx = (S[k - 2] || { px: 3 }).px || 3;
      if (st.px) stop = anim(prevPx, st.px, 900, draw); else draw(0);
    }
    return { steps: S.length, show, destroy() { stop && stop(); } };
  };

  /* 九张脸：哪张是 AI 画的（点一下看答案） */
  V.guess = (el, o) => {
    const n = 9;
    el.innerHTML = `<div class="guess">${Array.from({ length: n }, (_, i) => `<div class="gt">${media({ src: (o.srcs || [])[i], ph: '待放：人脸 ' + (i + 1) })}
      <div class="ans ${((o.ans || [])[i] || 'AI') === 'AI' ? 'ai' : 'real'}">${(o.ans || [])[i] || 'AI'}</div></div>`).join('')}</div>`;
    $$(el, '.gt').forEach(g => g.onclick = () => g.classList.toggle('show'));
    return { steps: 1, show(k) { $$(el, '.gt').forEach(g => g.classList.toggle('show', k >= 1)); } };
  };

  /* 你说的 vs 它画的 */
  V.askgot = (el, o) => {
    el.innerHTML = `<div class="ag"><div class="r" data-k="1" style="text-align:center"><div class="bubble" style="font-size:40px;padding:30px 40px">你说：${o.ask}</div></div>
      <div class="arrow r" data-k="2">→</div>
      <div class="r" data-k="2" style="height:100%;display:flex;flex-direction:column">${media({ src: o.img, ph: o.ph })}<div class="cap" style="font-size:28px">它画：${o.got}</div></div></div>`;
    return { steps: 2, show: revealer(el) };
  };

  /* 雪花：noise 画布（只生成，不读取图片像素，双击打开也能跑） */
  function noiseCanvas(w, h) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'), d = x.createImageData(w, h);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = v; d.data[i + 1] = v * (0.9 + Math.random() * 0.2); d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); return c;
  }
  function setNoise(img, cv, t, blurMax) {
    cv.style.opacity = t;
    img.style.filter = `blur(${(blurMax == null ? 10 : blurMax) * t}px) saturate(${1 - t * 0.5})`;
  }
  function noiseFrame(src, cls) {
    return `<div class="${cls}"><img src="${src}"><canvas></canvas></div>`;
  }
  function fillCanvases(root) {
    $$(root, 'canvas').forEach(c => { const n = noiseCanvas(160, 200); c.width = 160; c.height = 200; c.getContext('2d').drawImage(n, 0, 0); });
  }

  V.noise = (el, o) => {
    const T = [0, 0.25, 0.5, 0.75, 1];
    el.innerHTML = `<div class="nz">${noiseFrame(o.img, 'big')}
      <div class="side">${o.badge ? `<div class="badge">${o.badge}</div>` : ''}<div class="say"></div>
        <div style="display:flex;align-items:center;gap:16px;font-family:var(--mono);font-size:16px;letter-spacing:.08em">清楚 <input type="range" min="0" max="100" value="0" style="width:420px"> 全是雪花</div>
        <div class="thumbs">${T.map((t, i) => (i ? `<span class="tarr">→</span>` : '') + noiseFrame(o.img, 'thumb')).join('')}</div>
        <div class="dir" style="font-family:var(--mono);font-size:17px;letter-spacing:.1em;min-height:40px"></div></div></div>`;
    fillCanvases(el);
    const big = $(el, '.big'), bi = $(big, 'img'), bc = $(big, 'canvas'), range = $(el, 'input'), say = $(el, '.say'), dir = $(el, '.dir');
    $$(el, '.thumb').forEach((th, i) => setNoise($(th, 'img'), $(th, 'canvas'), T[i], 6));
    let t = 0, stop = null;
    const set = (v) => { t = v; setNoise(bi, bc, v, 12); range.value = Math.round(v * 100); };
    range.oninput = () => { stop && stop(); set(range.value / 100); };
    const S = o.steps || [];
    set(0);
    return {
      steps: S.length,
      show(k, instant) {
        stop && stop();
        const st = S[k - 1] || o.start || {};
        say.textContent = st.say || ''; dir.textContent = st.dir || '';
        const to = st.t == null ? 0 : st.t;
        if (instant) set(to); else stop = anim(t, to, st.ms || 2200, set);
        $$(el, '.tarr').forEach(a => a.textContent = st.back ? '←' : '→');
      },
      destroy() { stop && stop(); }
    };
  };

  /* 从一屏雪花里"擦"出画 */
  V.denoise = (el, o) => {
    const S = o.steps || [];
    el.innerHTML = `<div class="nz">${noiseFrame(o.img, 'big')}
      <div class="side">${o.badge ? `<div class="badge">${o.badge}</div>` : ''}<div class="bubble">你说：${o.prompt}</div><div class="say" style="font-family:var(--cond);font-size:40px;font-weight:600"></div>
      <div class="thumbs">${S.map((s, i) => (i ? `<span class="tarr">→</span>` : '') + `<div style="text-align:center">${noiseFrame(o.img, 'thumb')}<div style="font-family:var(--mono);font-size:14px;letter-spacing:.1em;margin-top:8px">${s.short || ''}</div></div>`).join('')}</div></div></div>`;
    fillCanvases(el);
    const bi = $(el, '.big img'), bc = $(el, '.big canvas'), say = $(el, '.say');
    $$(el, '.thumb').forEach((th, i) => { $(th, 'canvas').style.opacity = S[i].noise; $(th, 'img').style.filter = `blur(${S[i].blur * 0.5}px)`; });
    let cur = { noise: 1, blur: 30 }, stop = null;
    const apply = (c) => { cur = c; bc.style.opacity = c.noise; bi.style.filter = `blur(${c.blur}px)`; };
    apply({ noise: 1, blur: 30 });
    return {
      steps: S.length,
      show(k, instant) {
        stop && stop();
        const st = S[k - 1] || { noise: 1, blur: 30, say: '' };
        say.textContent = st.say || '';
        $$(el, '.thumb').forEach((th, i) => th.style.outline = i === k - 1 ? '4px solid #FFC200' : '');
        if (instant) return apply(st);
        const a = Object.assign({}, cur);
        stop = anim(0, 1, 1400, p => apply({ noise: a.noise + (st.noise - a.noise) * p, blur: a.blur + (st.blur - a.blur) * p }));
      },
      destroy() { stop && stop(); }
    };
  };

  /* 整段视频一起画：一排照片 → 摞起来 → 切小块 → 同一位置前后一起看 */
  V.cube = (el, o) => {
    const srcs = o.srcs || [];
    el.innerHTML = `<div class="cube">${srcs.map((s, i) => `<div class="cf" style="z-index:${10 - i}"><img src="${s}"><div class="gridov"></div><div class="colhl" style="left:${o.hx || 75}px;top:${o.hy || 146}px"></div></div>`).join('')}
      <div class="cap" style="position:absolute;left:0;right:0;bottom:0;font-size:30px"></div></div>`;
    const box = $(el, '.cube'), cfs = $$(el, '.cf'), cap = $(el, '.cap');
    const W = 200, H = 356;
    const lay = (mode) => cfs.forEach((f, i) => {
      f.style.width = W + 'px'; f.style.height = H + 'px';
      if (mode === 'row') { f.style.left = (60 + i * (W + 30)) + 'px'; f.style.top = '40px'; f.style.transform = 'none'; }
      else { f.style.left = (560 + i * 34) + 'px'; f.style.top = (20 + i * 22) + 'px'; f.style.transform = 'rotateY(-18deg)'; }
    });
    const S = o.steps || [];
    return {
      steps: S.length,
      show(k) {
        const st = Object.assign({ layout: 'row', cut: false, col: false, cap: '' }, S[k - 1] || o.start || {});
        lay(st.layout); box.classList.toggle('cut', st.cut); box.classList.toggle('col', st.col); cap.textContent = st.cap;
      }
    };
  };

  /* 接龙：先一个字一个字，再一块一块 */
  function tilesHTML(src, n) {
    const sz = 504 / n;
    return Array.from({ length: n * n }, (_, i) => `<div class="tile" style="background-image:url('${src}');background-position:-${(i % n) * sz}px -${Math.floor(i / n) * sz}px"></div>`).join('');
  }
  V.tokens = (el, o) => {
    const n = 8;
    el.innerHTML = `<div style="display:flex;gap:50px;height:100%"><div class="tk" style="flex:1">
      <div class="lbl" style="text-align:left">像说话：一个字接一个字</div><div class="words">${o.words.map(w => `<span>${w}</span>`).join('')}</div>
      <div class="lbl r" data-k="2" style="text-align:left;margin-top:20px">像画画：一块接一块</div>
      <div class="cap r" data-k="3" style="text-align:left;font-size:30px;line-height:1.6;margin-top:auto;color:#f3ead8;white-space:pre-line">${o.tail || ''}</div></div>
      <div class="tiles" style="grid-template-columns:repeat(${n},1fr)">${tilesHTML(o.img, n)}</div></div>`;
    const ws = $$(el, '.words span'), ts = $$(el, '.tile'); let timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    return {
      steps: 3,
      show(k, instant) {
        clear(); revealer(el)(k);
        ws.forEach((w, i) => { if (k >= 1 && !instant) timers.push(setTimeout(() => w.classList.add('on'), i * 280)); else w.classList.toggle('on', k >= 1); });
        ts.forEach((t, i) => { if (k >= 2 && !instant && k === 2) timers.push(setTimeout(() => t.classList.add('on'), i * 45)); else t.classList.toggle('on', k >= 2); });
      },
      destroy: clear
    };
  };
  V.drift = (el, o) => {
    const n = 8, bad = (o.bad || 41) - 1;
    el.innerHTML = `<div style="display:flex;gap:50px;height:100%;align-items:center"><div class="tiles" style="grid-template-columns:repeat(${n},1fr)">${tilesHTML(o.img, n)}</div>
      <div style="flex:1;display:flex;flex-direction:column;gap:26px"><div class="bubble r" data-k="1">一块接一块，前面都很顺</div><div class="bubble r" data-k="2" style="border:2px solid #ff5a4f">第 ${bad + 1} 块画错了一点……</div><div class="bubble r" data-k="2" style="border:2px solid #ff5a4f">后面每一块都"接着"它画，越歪越多</div></div></div>`;
    const ts = $$(el, '.tile'); let timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    return {
      steps: 2,
      show(k, instant) {
        clear(); revealer(el)(k);
        ts.forEach((t, i) => {
          const wrong = k >= 2 && i >= bad;
          const f = () => { t.classList.toggle('on', (k >= 1 && i < bad) || k >= 2); t.classList.toggle('err', k >= 2 && i === bad); t.style.filter = wrong ? `hue-rotate(${40 + (i - bad) * 6}deg) blur(${Math.min(3, (i - bad) * 0.15)}px)` : ''; t.style.transform = wrong ? `translate(${(i - bad) * 0.4}px,${(i - bad) * 0.3}px)` : ''; };
          if (instant) f(); else if (k === 1 && i < bad) timers.push(setTimeout(f, i * 40)); else if (k === 2 && i >= bad) timers.push(setTimeout(f, (i - bad) * 70)); else f();
        });
      },
      destroy: clear
    };
  };

  /* 竖排的几件事，按一下出一条 */
  V.vsteps = (el, o) => {
    el.innerHTML = `<div class="vsteps">${o.items.map((it, i) => `<div class="vs r ${it.q ? 'q' : ''}" data-k="${i + 1}"><div class="y">${it.y}</div><div class="x">${it.x}</div></div>`).join('')}</div>`;
    return { steps: o.items.length, show: revealer(el) };
  };

  /* 两条路合成一条 */
  V.merge = (el, o) => {
    el.innerHTML = `<div class="merge" style="height:100%"><svg viewBox="0 0 1440 560">
      <g class="r" data-k="1"><path d="M60 120 C500 120 700 280 900 280" stroke="#FFE38A" stroke-width="14" fill="none"/><path d="M60 440 C500 440 700 280 900 280" stroke="#f3ead8" stroke-width="14" fill="none"/>
      <text x="60" y="90" fill="#FFE38A" font-size="34" font-weight="800">${o.a}</text><text x="60" y="510" fill="#f3ead8" font-size="34" font-weight="800">${o.b}</text></g>
      <g class="r" data-k="2"><path d="M900 280 L1380 280" stroke="#FFC200" stroke-width="22"/><text x="1380" y="240" fill="#FFC200" font-size="36" font-weight="900" text-anchor="end">${o.c}</text>
      <text x="1380" y="340" fill="rgba(243,234,216,.64)" font-size="26" text-anchor="end">${o.cd || ''}</text></g></svg></div>`;
    return { steps: 2, show: revealer(el) };
  };

  /* 选需求 → 推荐模型 */
  V.picker = (el, o) => {
    const N = o.needs || [];
    el.innerHTML = `<div class="pick"><div class="needs">${N.map((x, i) => `<button class="btn" data-i="${i}">${x.k}</button>`).join('')}
      ${o.link ? `<a class="btn" style="margin-top:auto;text-align:center" data-map="${o.link}">打开完整「模型能力地图」→</a>` : ''}</div>
      <div class="res"></div></div>`;
    const res = $(el, '.res');
    const pick = (i) => {
      $$(el, '.needs .btn[data-i]').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
      const x = N[i];
      res.innerHTML = `<div class="k">想做</div><div class="v">${x.k}</div>
        <div class="k">出图用</div><div>${x.img.map(m => `<span class="chip">${m}</span>`).join('')}</div>
        <div class="k">出视频用</div><div>${x.vid.map(m => `<span class="chip">${m}</span>`).join('')}</div>
        <div class="w">${x.why}</div>`;
    };
    $$(el, '.needs .btn[data-i]').forEach(b => b.onclick = () => pick(+b.dataset.i));
    const mb = $(el, '[data-map]'); if (mb) { mb.classList.add('on'); mb.onclick = () => V._frame(mb.dataset.map); }
    pick(0);
    return { steps: 0, show() {} };
  };

  /* 七步大流程 */
  function pipeHTML(hl, mini) {
    const P = window.PIPE;
    return `<div class="pipe ${mini ? 'mini' : ''}">
      ${mini ? '' : `<div class="ptools r" data-k="${P.length + 1}">${P.map(p => `<div>${(p.ext || []).map(t => `<span class="tool">${t}</span>`).join('')}</div>`).join('')}</div>`}
      <div class="pnodes">${P.map((p, i) => `<div class="pn ${mini ? '' : 'r'} ${hl === i ? 'hl' : ''}" data-k="${i + 1}" style="${mini && hl !== i ? 'opacity:.5' : ''}"><div class="ic">${p.ic}</div><div class="t">${p.t}</div>${mini ? '' : `<div class="n">第 ${i + 1} 步</div>`}</div>`).join('')}</div>
      ${mini ? '' : `<div class="pbase r" data-k="${P.length + 1}">LibTV：这七步，大部分都能在里面做完</div><div class="pnote r" data-k="${P.length + 1}">上面的小标签，是 LibTV 外面可以搭配的工具</div>`}</div>`;
  }
  V.pipeline = (el, o) => {
    el.innerHTML = pipeHTML(o.hl, false);
    return { steps: window.PIPE.length + 1, show: revealer(el) };
  };

  /* 七步里的某一步 */
  V.stepdetail = (el, o) => {
    const P = window.PIPE[o.n - 1];
    el.innerHTML = `<div class="sd">${pipeHTML(o.n - 1, true)}<div class="body">${media({ src: o.img, ph: o.ph, contain: true }, 'shot')}
      <div class="boxes"><div class="sbox lib r" data-k="1"><div class="h">在 LibTV 里怎么做</div><ul>${P.lib.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div class="sbox ext r" data-k="2"><div class="h">什么时候用外面的工具</div><ul>${P.extD.map(x => `<li>${x}</li>`).join('')}</ul></div></div></div></div>`;
    return { steps: 2, show: revealer(el) };
  };

  /* 工具怎么选：中间 LibTV，外面一圈 */
  V.toolmap = (el, o) => {
    const T = o.tools || [];
    const pos = T.map((t, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / T.length; return [50 + 33 * Math.cos(a), 50 + 38 * Math.sin(a)]; });
    el.innerHTML = `<div class="tmap"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${pos.map((p, i) => `<line class="r" data-k="${i + 2}" x1="50" y1="50" x2="${p[0]}" y2="${p[1]}" stroke="rgba(243,234,216,.3)" stroke-width="0.25"/>`).join('')}</svg>
      <div class="hub r" data-k="1"><div class="t">LibTV</div><div class="d">${o.hub}</div></div>
      ${T.map((t, i) => `<div class="sat r" data-k="${i + 2}" style="left:${pos[i][0]}%;top:${pos[i][1]}%;margin:-60px 0 0 -150px"><div class="t">${t.t}</div><div class="d">${t.d}</div></div>`).join('')}</div>`;
    return { steps: T.length + 1, show: revealer(el) };
  };

  /* 一条完整片子 + 每一步用了什么 */
  V.film = (el, o) => {
    el.innerHTML = `<div class="row"><div class="col r" data-k="1" style="flex:1.5">${media(o.video, 'contain')}</div>
      <div class="col r" data-k="2" style="gap:12px;justify-content:center">${o.used.map(u => `<div class="vs" style="padding:10px 20px"><div class="y" style="width:150px;font-size:22px">${u.step}</div><div class="x" style="font-size:24px">${u.tool}</div></div>`).join('')}</div></div>`;
    return { steps: 2, show(k) { revealer(el)(k); const v = $(el, 'video'); if (k === 1 && v) v.play().catch(() => {}); }, destroy() { const v = $(el, 'video'); v && v.pause(); } };
  };
})();
