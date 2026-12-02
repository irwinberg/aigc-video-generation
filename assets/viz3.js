/* v5 组件：进化视频、三步、带图卡片、行业时间线、自己的作品、数据墙、对抗、3D 切块、接龙 */
(function () {
  const V = window.VIZ, $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const rv = (root) => (k) => $$(root, '[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= k));
  const subt = (el) => { const d = document.createElement('div'); d.className = 'subt'; el.appendChild(d); return (i, t) => { d.innerHTML = t ? `<b>${i}</b><span>${t}</span>` : ''; }; };
  const pix = (cv, img, n) => { const c = cv.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, cv.width, cv.height); if (!img.complete || !img.naturalWidth || !n) return;
    const ar = cv.width / cv.height, iw = img.naturalWidth, ih = img.naturalHeight; let sw = iw, sh = iw / ar; if (sh > ih) { sh = ih; sw = ih * ar; }
    const w = Math.max(2, Math.round(n)), h = Math.max(2, Math.round(n / ar)), s = document.createElement('canvas'); s.width = w; s.height = h;
    s.getContext('2d').drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, w, h); c.imageSmoothingEnabled = false; c.drawImage(s, 0, 0, cv.width, cv.height); };
  const tween = (a, b, ms, cb) => { const t0 = performance.now(); let id; const f = (t) => { const p = Math.min(1, (t - t0) / ms); cb(a + (b - a) * p); if (p < 1) id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); return () => cancelAnimationFrame(id); };

  /* 进化视频：左边整条视频，右边每个阶段一格，点一下跳过去 */
  V.evo = (el, o) => {
    el.innerHTML = `<div class="evo"><video src="${o.src}" controls playsinline preload="metadata"></video>
      <div class="evg">${o.marks.map((m, i) => `<div class="evt" data-t="${m[0]}"><img src="assets/img/evo/${i + 1}.jpg"><div class="d">${m[1]}</div><div class="m">${m[2]}</div></div>`).join('')}
      <div class="evt q"><b>${o.last[0]}</b><span>${o.last[1]}</span></div></div></div>`;
    const v = $(el, 'video'), ts = $$(el, '.evt[data-t]');
    const mark = () => { let k = -1; ts.forEach((t, i) => { if (v.currentTime >= +t.dataset.t - .3) k = i; }); ts.forEach((t, i) => t.classList.toggle('on', i === k)); };
    v.addEventListener('timeupdate', mark); ts.forEach(t => t.onclick = () => { v.currentTime = +t.dataset.t; v.play().catch(() => {}); });
    return { steps: 1, show(k) { if (k >= 1) v.play().catch(() => {}); else { v.pause(); ts.forEach(t => t.classList.remove('on')); } }, destroy() { v.pause(); } };
  };

  /* 三步：打字 → 出图 → 动起来 */
  V.steps3 = (el, o) => {
    el.innerHTML = `<div class="s3"><div><div class="s3m"><div class="pm"><span class="ty"></span><i></i><div class="ph0">在这里打一句话</div><div class="send">↑</div></div></div><div class="s3n"><b>01</b><span>说一句话</span></div></div>
      <div class="s3a r" data-k="1">→</div><div class="r" data-k="1"><div class="s3m"><img src="${o.img}"></div><div class="s3n"><b>02</b><span>出一张图</span></div></div>
      <div class="s3a r" data-k="2">→</div><div class="r" data-k="2"><div class="s3m"><video src="${o.video}" muted loop playsinline></video></div><div class="s3n"><b>03</b><span>让它动起来</span></div></div></div>`;
    const ty = $(el, '.ty'), v = $(el, 'video'); let timer, n = 0;
    timer = setInterval(() => { n++; ty.textContent = o.prompt.slice(0, n); if (n >= o.prompt.length) clearInterval(timer); }, 90);
    const base = rv(el);
    return { steps: 2, show(k, instant) { base(k); if (instant || k >= 1) { clearInterval(timer); ty.textContent = o.prompt; } if (k >= 2) v.play().catch(() => {}); else v.pause(); }, destroy() { clearInterval(timer); v.pause(); } };
  };

  /* 带图的卡片：图为主，下面一行字。sheet: [文件, 列, 行] 表示从 2×2 的拼图里取一格 */
  V.previews = (el, o) => {
    const bg = (it) => it.sheet ? `background-image:url('${it.sheet[0]}');background-size:200% 200%;background-position:${it.sheet[1] * 100}% ${it.sheet[2] * 100}%` : `background-image:url('${it.img}')${it.pos ? ';background-position:' + it.pos : ''}`;
    el.innerHTML = `<div class="pv ${o.rows ? 'rows' : ''}" style="${o.rows ? '' : `grid-template-columns:repeat(${o.items.length},1fr)`}">${o.items.map((it, i) => `<div class="pvi r" data-k="${o.all ? 0 : i + 1}">
      <div class="pvm" style="${bg(it)}"></div><div class="pvx">${it.n ? `<div class="pvn">${it.n}</div>` : ''}<div class="pvt">${it.t}</div>${it.d ? `<div class="pvd">${it.d}</div>` : ''}${it.k ? `<div class="pvk">${it.k}</div>` : ''}</div></div>`).join('')}</div>`;
    return { steps: o.all ? 0 : o.items.length, show: rv(el) };
  };

  /* 行业时间线：上面一条线，下面当时的真实画面 + 当时的水平 */
  V.timeline2 = (el, o) => {
    const L = o.items, RES = ['—', '256p', '512p', '720p', '1080p', '4K'];
    el.innerHTML = `<div class="t2"><div class="t2k">${L.map((m, i) => `<div class="t2n" data-i="${i}">${m.y}</div>`).join('')}</div>
      <div class="t2b"><div class="t2m"><div class="tag"></div></div>
      <div class="t2i"><div class="t2y"></div><div class="t2s"></div>
        <div class="mt"><div class="k">一次能拍</div><div class="tr"><i data-m="sec"></i></div><div class="v" data-v="sec"></div></div>
        <div class="mt"><div class="k">清晰度</div><div class="tr"><i data-m="res"></i></div><div class="v" data-v="res"></div></div>
        <div class="mt"><div class="k">声音</div><div class="tr"><i data-m="snd"></i></div><div class="v" data-v="snd"></div></div>
        <div class="t2x"></div></div></div></div>`;
    const box = $(el, '.t2m'); let cur = -1;
    const set = (i) => { if (i === cur) return; cur = i; const m = L[i];
      $$(el, '.t2n').forEach((n, j) => { n.classList.toggle('cur', j === i); n.classList.toggle('past', j < i); });
      $$(box, 'video,img').forEach(x => x.remove());
      box.insertAdjacentHTML('afterbegin', m.vid ? `<video src="${m.vid}" autoplay muted loop playsinline></video>` : `<img src="${m.img}">`);
      $(box, '.tag').textContent = m.m; $(el, '.t2y').textContent = m.y; $(el, '.t2s').textContent = m.say; $(el, '.t2x').textContent = m.note || '';
      $(el, '[data-m=sec]').style.width = (m.sec / 30 * 100) + '%'; $(el, '[data-v=sec]').textContent = m.sec ? `约 ${m.sec} 秒` : '还不会动';
      $(el, '[data-m=res]').style.width = (m.res / 5 * 100) + '%'; $(el, '[data-v=res]').textContent = RES[m.res];
      $(el, '[data-m=snd]').style.width = m.snd ? '100%' : '0'; $(el, '[data-v=snd]').textContent = m.snd ? '有' : '没有'; };
    return { steps: L.length - 1, show(k) { set(k); }, destroy() { $$(box, 'video').forEach(v => v.pause()); } };
  };

  /* 我们自己做的 */
  V.own = (el, o) => {
    el.innerHTML = `<div class="own">${o.items.map((it, i) => `<div class="owi r" data-k="${i + 1}">${it.video ? `<div class="owm"><video src="${it.video}" poster="${it.poster}" controls playsinline preload="none"></video></div>` : `<div class="owg">${it.imgs.map(s => `<img src="${s}">`).join('')}</div>`}
      <div class="owt">${it.t}</div><div class="owd">${it.d}</div></div>`).join('')}</div>`;
    const base = rv(el);
    return { steps: o.items.length, show(k) { base(k); $$(el, 'video').forEach((v, i) => { if (i === k - 1) v.play().catch(() => {}); else v.pause(); }); }, destroy() { $$(el, 'video').forEach(v => v.pause()); } };
  };

  /* 数据量：一对 → 几十对 → 上千对 → 50 亿对（每个点 100 万） */
  V.datawall = (el, o) => {
    const S = o.imgs, P = o.steps;
    el.innerHTML = `<div class="dw"><div class="dwl"><div class="dw1"><img src="${S[0]}"><div class="p">+</div><div class="q">${o.cap}</div></div></div>
      <div class="dwl"><div class="dwg">${Array.from({ length: 24 }, (_, i) => `<div style="background-image:url('${S[i % S.length]}')"></div>`).join('')}</div></div>
      <div class="dwl"><canvas width="1456" height="560" class="c2"></canvas></div><div class="dwl"><canvas width="1456" height="560" class="c3"></canvas></div>
      <div class="dwc"><div class="n"></div><div class="u">${o.unit}</div><div class="x"></div></div></div>`;
    const Ls = $$(el, '.dwl'), n = $(el, '.n'), x = $(el, '.x'); let stop = null, val = 1;
    const imgs = S.map(s => { const im = new Image(); im.src = s; return im; });
    const drawThumbs = () => { const c = $(el, '.c2').getContext('2d'), cw = 26, ch = 26; c.fillStyle = '#080604'; c.fillRect(0, 0, 1456, 560); for (let y = 0; y < 21; y++) for (let xx = 0; xx < 56; xx++) { const im = imgs[(xx * 7 + y * 13) % imgs.length]; if (im.complete && im.naturalWidth) c.drawImage(im, xx * cw + 1, y * ch + 1, cw - 2, ch - 2); } };
    const drawDots = () => { const c = $(el, '.c3').getContext('2d'); c.fillStyle = '#080604'; c.fillRect(0, 0, 1456, 560); for (let y = 0; y < 50; y++) for (let xx = 0; xx < 100; xx++) { c.fillStyle = (xx * 31 + y * 17) % 11 === 0 ? '#FFC200' : 'rgba(243,234,216,.55)'; c.fillRect(8 + xx * 14.4, 6 + y * 8.6, 6, 4.4); } };
    Promise.all(imgs.map(im => new Promise(r => { if (im.complete) r(); else { im.onload = r; im.onerror = r; } }))).then(drawThumbs); drawDots();
    const fmt = (v) => Math.round(v).toLocaleString('en-US');
    return { steps: P.length - 1, show(k, instant) { Ls.forEach((l, i) => { l.classList.toggle('on', i === k); l.classList.toggle('out', i < k); });
        stop && stop(); const to = P[k].n; x.textContent = P[k].x || '';
        if (instant) { val = to; n.textContent = fmt(to); } else stop = tween(0, 1, 1400, p => { const e = 1 - Math.pow(1 - p, 3); val = P[Math.max(0, k - 1)].n + (to - P[Math.max(0, k - 1)].n) * e; n.textContent = fmt(p >= 1 ? to : val); }); },
      destroy() { stop && stop(); } };
  };

  /* 对抗：画手 vs 鉴定师，每一步都有一句解说 */
  V.duel2 = (el, o) => {
    el.innerHTML = `<div class="d2"><div class="d2c g"><div class="d2h"><div class="d2a" style="background-image:url('${o.sheet}');background-position:0 0"></div><div><div class="t">画手</div><div class="s">专业叫法：生成器</div><div class="j">只管画，想骗过鉴定师</div></div></div>
        <div class="d2l">画手画的</div><div class="d2w"><canvas width="560" height="330"></canvas></div></div>
      <div class="d2m"><div class="d2n"></div><div class="d2x">交给鉴定师看 →</div><div class="stamp"></div></div>
      <div class="d2c j"><div class="d2h"><div class="d2a" style="background-image:url('${o.sheet}');background-position:100% 0"></div><div><div class="t">鉴定师</div><div class="s">专业叫法：判别器</div><div class="j">只管挑错，不想被骗</div></div></div>
        <div class="d2l">它见过的真照片</div><div class="d2r">${o.reals.map(s => `<img src="${s}">`).join('')}</div></div></div>`;
    const say = subt(el), cv = $(el, 'canvas'), img = new Image(), st = $(el, '.stamp'); let stop = null, cur = 0, px = 3;
    const S = o.steps; img.onload = () => pix(cv, img, S[cur].px); img.src = o.img;
    return { steps: S.length - 1, show(k, instant) { cur = k; const s = S[k]; say(k + 1, s.say); $(el, '.d2n').textContent = s.r || '';
        st.className = 'stamp ' + (s.st ? s.st[0] : ''); st.textContent = s.st ? s.st[1] : '';
        $(el, '.d2c.g').classList.toggle('hl', !!s.solo); $(el, '.d2c.j').classList.toggle('dim', !!s.solo);
        stop && stop(); if (instant || !s.px) { px = s.px || 3; pix(cv, img, s.px); } else stop = tween(px, s.px, 900, v => { px = v; pix(cv, img, v); }); },
      destroy() { stop && stop(); } };
  };

  /* 切块：真的 3D。一排照片 → 摞成一块 → 切开 → 同一位置连成一串 → 合上。可以拖着转 */
  V.block3d = (el, o) => {
    const F = o.srcs.length, C = 3, R = 4, W = 66, H = 88;
    el.innerHTML = `<div class="b3"><div class="b3h">可以用鼠标拖着转</div><div class="b3w">${o.srcs.map((s, f) => Array.from({ length: C * R }, (_, i) => `<div class="b3t" data-f="${f}" data-c="${i % C}" data-r="${Math.floor(i / C)}" style="background-image:url('${s}');background-position:-${(i % C) * W}px -${Math.floor(i / C) * H}px"></div>`).join('')).join('')}</div></div>`;
    const say = subt(el), w = $(el, '.b3w'), ts = $$(el, '.b3t'), box = $(el, '.b3'); let rx = 0, ry = 0, mode = 'row', drag = null;
    const rot = () => { w.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; };
    const lay = (m) => { mode = m; ts.forEach(t => { const f = +t.dataset.f, c = +t.dataset.c, r = +t.dataset.r; let x, y, z = 0, op = 1, hl = false;
        if (m === 'row') { x = (f - (F - 1) / 2) * 232 - 99 + c * W; y = r * H - 176; }
        else { const g = m === 'stack' || m === 'join' ? 0 : 16, gz = m === 'stack' ? 44 : m === 'join' ? 20 : 78; x = (c - 1) * (W + g) - W / 2; y = (r - 1.5) * (H + g) - H / 2; z = -(f - (F - 1) / 2) * gz;
          if (m === 'hl') { hl = c === 1 && r === 1; op = hl ? 1 : .22; } }
        t.style.transform = `translate3d(${x}px,${y}px,${z}px)`; t.style.opacity = op; t.classList.toggle('hl', hl); });
      if (m === 'row') { rx = 0; ry = 0; } else { rx = -18; ry = -38; } rot(); };
    box.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, rx, ry }; w.style.transition = 'none'; });
    const mv = e => { if (!drag || mode === 'row') return; ry = drag.ry + (e.clientX - drag.x) * .4; rx = Math.max(-60, Math.min(30, drag.rx - (e.clientY - drag.y) * .3)); rot(); };
    const up = () => { drag = null; w.style.transition = ''; }; addEventListener('pointermove', mv); addEventListener('pointerup', up);
    const S = o.steps;
    return { steps: S.length - 1, show(k) { lay(S[k].m); say(k + 1, S[k].say); }, destroy() { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); } };
  };

  /* 接龙：先看 ChatGPT 怎么猜下一个词，再看画画怎么猜下一块 */
  V.tokens2 = (el, o) => {
    const n = 8, sz = 504 / n, half = o.half || 27;
    el.innerHTML = `<div class="tk2"><div class="tk2l"><div class="chat"><div class="h">CHATGPT 说话</div><div class="words">${o.words.map(w => `<span>${w}</span>`).join('')}</div>
        <div class="cands"></div></div><div class="bens r" data-k="3">${o.bens.map(b => `<div class="ben"><b>${b[0]}</b>${b[1]}</div>`).join('')}</div></div>
      <div class="tiles" style="grid-template-columns:repeat(${n},1fr)">${Array.from({ length: n * n }, (_, i) => `<div class="tile" style="background-image:url('${o.img}');background-position:-${(i % n) * sz}px -${Math.floor(i / n) * sz}px"></div>`).join('')}</div></div>`;
    const say = subt(el), ws = $$(el, '.words span'), ts = $$(el, '.tile'), cd = $(el, '.cands'); let timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const cands = (win) => { cd.innerHTML = `下一个词，猜哪个？` + o.cands.map((c, i) => `<span class="cand ${win && i === 0 ? 'win' : ''}">${c[0]}<small>${c[1]}</small></span>`).join(''); };
    const base = rv(el);
    return { steps: 3, show(k, instant) { clear(); base(k); say(Math.max(1, k), o.says[Math.max(0, k - 1)]);
        const last = ws.length - 1;
        ws.forEach((w, i) => { const on = k >= 1; if (on && !instant && k === 1) { w.classList.remove('on'); timers.push(setTimeout(() => w.classList.add('on'), i < last ? i * 260 : last * 260 + 1500)); } else w.classList.toggle('on', on); });
        cd.innerHTML = ''; if (k >= 1) { if (!instant && k === 1) { timers.push(setTimeout(() => cands(false), (last - 1) * 260 + 300)); timers.push(setTimeout(() => cands(true), last * 260 + 1400)); } else cands(true); }
        ts.forEach((t, i) => { const lim = k >= 3 ? n * n : k === 2 ? half : 0; t.classList.toggle('next', k === 2 && i === half);
          if (!instant && k === 2 && i < lim) { t.classList.remove('on'); timers.push(setTimeout(() => t.classList.add('on'), i * 70)); } else if (!instant && k === 3 && i >= half) { timers.push(setTimeout(() => t.classList.add('on'), (i - half) * 40)); } else t.classList.toggle('on', i < lim); }); },
      destroy: clear };
  };
})();
