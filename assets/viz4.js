/* v6 组件：放映厅道具 + 四件事 + 行业四阶段 + 学法演示统一版式（左演示、右步骤）+ 模型总览。全部用代码画，不用插画 */
(function () {
  const V = window.VIZ, $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const rv = (root) => (k) => $$(root, '[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= k));
  const bgi = (s, pos, size) => `background-image:url('${s}')${pos ? ';background-position:' + pos : ''}${size ? ';background-size:' + size : ''}`;
  const tween = (a, b, ms, cb) => { const t0 = performance.now(); let id; const f = (t) => { const p = Math.min(1, (t - t0) / ms); cb(a + (b - a) * p); if (p < 1) id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); return () => cancelAnimationFrame(id); };
  const pix = (cv, img, n) => { const c = cv.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, cv.width, cv.height); if (!img.complete || !img.naturalWidth || !n) return;
    const ar = cv.width / cv.height, iw = img.naturalWidth, ih = img.naturalHeight; let sw = iw, sh = iw / ar; if (sh > ih) { sh = ih; sw = ih * ar; }
    const w = Math.max(2, Math.round(n)), h = Math.max(2, Math.round(n / ar)), s = document.createElement('canvas'); s.width = w; s.height = h;
    s.getContext('2d').drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, w, h); c.imageSmoothingEnabled = false; c.drawImage(s, 0, 0, cv.width, cv.height); };
  const noiseFill = (cv, w, h) => { cv.width = w || 160; cv.height = h || 200; const x = cv.getContext('2d'), d = x.createImageData(cv.width, cv.height);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = v; d.data[i + 1] = v * (.9 + Math.random() * .2); d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); };

  /* 小图标（代码画） */
  const SVG = {
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="#15110a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1L19 8l-3-3L5 16l-1 4z"/><path d="M14 7l3 3"/></svg>',
    mag: '<svg viewBox="0 0 24 24" fill="none" stroke="#15110a" stroke-width="2.4" stroke-linecap="round"><circle cx="10" cy="10" r="6"/><path d="M15 15l5 5"/></svg>',
    pencil: '<svg viewBox="0 0 120 20"><path d="M0 10 L14 4 L14 16 Z" fill="#e8c9a0"/><path d="M0 10 L5 8 L5 12 Z" fill="#2b2620"/><rect x="14" y="4" width="84" height="12" fill="#FFC200"/><rect x="14" y="4" width="84" height="4" fill="#ffd862"/><rect x="98" y="4" width="8" height="12" fill="#b9b9b9"/><rect x="106" y="4" width="12" height="12" rx="3" fill="#e88a8a"/></svg>',
    arrow: (d, c) => `<svg class="arr" viewBox="0 0 120 80"><path d="${d || 'M8 52 C40 10 80 10 108 36'}" fill="none" stroke="${c || '#FFC200'}" stroke-width="4" stroke-linecap="round"/><path d="M96 24 L110 38 L92 44" fill="none" stroke="${c || '#FFC200'}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  /* 铅笔素描滤镜（不读像素，双击打开也能用） */
  function ensureDefs() {
    if (document.getElementById('v6defs')) return;
    const d = document.createElement('div'); d.id = 'v6defs'; d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = `<svg width="0" height="0"><defs><filter id="sketch" color-interpolation-filters="sRGB">
      <feColorMatrix type="saturate" values="0" result="g"/>
      <feComponentTransfer in="g" result="inv"><feFuncR type="table" tableValues="1 0"/><feFuncG type="table" tableValues="1 0"/><feFuncB type="table" tableValues="1 0"/></feComponentTransfer>
      <feGaussianBlur in="inv" stdDeviation="3.5" result="bl"/>
      <feBlend in="bl" in2="g" mode="color-dodge" result="d"/>
      <feComponentTransfer in="d"><feFuncR type="gamma" exponent="2.6"/><feFuncG type="gamma" exponent="2.6"/><feFuncB type="gamma" exponent="2.6"/></feComponentTransfer>
      <feColorMatrix type="matrix" values=".72 0 0 0 .225  0 .71 0 0 .2  0 0 .68 0 .17  0 0 0 1 0"/></filter></defs></svg>`;
    document.body.appendChild(d);
  }

  /* ---------- 道具 ---------- */
  const P = V._props = {
    film(frames, o = {}) {
      return `<div class="fs ${o.v ? 'v' : ''} ${o.cls || ''}" style="${o.style || ''}"><div class="fs-in">${frames.map(f => `<div class="fw" ${f.attr || ''}>${f.ep ? `<span class="ep">${f.ep}</span>` : ''}<div class="fx" style="${f.img ? bgi(f.img, f.pos) : ''}">${f.vid ? `<video src="${f.vid}" muted loop playsinline autoplay preload="auto"></video>` : ''}${f.html || ''}</div></div>`).join('')}</div></div>`;
    },
    can(o = {}) { return `<div class="can" style="${o.style || ''}"><i class="cp l"></i><div class="bd"><b>${o.a || 'QIEMAN'}</b><span>${o.b || '2026'}</span><small>${o.c || '36 EXP · AIGC'}</small></div><i class="cp r"></i></div>`; },
    pola(o) { return `<div class="pola ${o.cls || ''}" style="--rot:${o.rot || 0}deg;${o.style || ''}">${o.pin ? `<i class="pin" style="--pr:${o.pr || 4}deg"></i>` : ''}${o.tape ? `<i class="tape" style="${o.tape}"></i>` : ''}<div class="ph" style="${o.img && !o.html ? bgi(o.img, o.pos) : ''}">${o.html || ''}</div>${o.cap != null ? `<div class="cp">${o.cap}</div>` : ''}</div>`; },
    clap(o = {}) { return `<div class="clap ${o.snap ? 'snap' : ''}" style="${o.style || ''}"><div class="stk up"></div><div class="stk"></div><div class="bdy"><div class="r1"><b>PROD.</b><span class="lab">${o.prod || 'AI 视频课'}</span></div><div class="r2"><div><b>ROLL</b><i>${o.roll || '04'}</i></div><div><b>SCENE</b><i>${o.scene || '1 → 7'}</i></div><div><b>TAKE</b><i>${o.take || '1'}</i></div></div>${o.note ? `<div class="r3">${o.note}</div>` : ''}</div></div>`; },
    cine(o = {}) {
      const rows = o.rows || [7, 9, 9], lit = o.lit || [];
      return `<div class="cine" style="${o.style || ''}"><i class="val"></i><i class="ct lf"></i><i class="ct rt"></i><div class="scr">${o.vid ? `<video src="${o.vid}" muted loop playsinline autoplay></video>` : `<div style="${bgi(o.img)}"></div>`}</div><i class="beam"></i>
        <div class="seats">${rows.map((n, r) => `<div class="sr">${Array.from({ length: n }, (_, i) => `<i class="st ${lit.includes(r * 10 + i) ? 'y' : ''}"></i>`).join('')}</div>`).join('')}</div></div>`;
    },
    /* 组合好的几个大道具（四件事页、分隔页共用） */
    reel(o) { return `<div class="p4reel">${P.film(o.imgs.map((s, i) => ({ img: s, ep: (o.eps || [])[i] })), { v: true })}${P.can({ a: 'QIEMAN', b: o.b || '2022 → 2026', c: o.c || '36 EXP · 行业发展' })}</div>`; },
    develop(o) { return P.pola({ cls: 'p4pola', rot: -4, pin: true, html: `<img src="${o.img}"><canvas class="nzc"></canvas>`, cap: o.cap || '从雪花里，擦出一张画' }); },
    clapper(o) { return P.clap({ snap: true, scene: '7 步', roll: '04', take: '1', note: o.note || '写故事 → 定角色 → 分镜 → 出图 → 动起来 → 声音 → 剪辑' }); },
    cinema(o) { return P.cine({ img: o.img, vid: o.vid, rows: [6, 8, 9, 9], lit: [12, 13, 25, 26, 27, 34] }); }
  };
  const PROP = { reel: P.reel, pola: P.develop, clap: P.clapper, cine: P.cinema };
  const wake = (el) => { $$(el, 'canvas.nzc').forEach(c => noiseFill(c, 200, 200)); $$(el, 'video').forEach(v => v.play().catch(() => {})); };

  /* ---------- 今天讲四件事 ---------- */
  V.props4 = (el, o) => {
    el.innerHTML = `<div class="p4">${o.items.map((it, i) => `<div class="p4c r" data-k="${i + 1}"><div class="p4s">${PROP[it.prop](it)}</div><div class="p4n">${it.n}</div><div class="p4t">${it.t}</div><div class="p4d">${it.d}</div></div>`).join('')}</div>`;
    wake(el);
    return { steps: o.items.length, show: rv(el), destroy() { $$(el, 'video').forEach(v => v.pause()); } };
  };

  /* ---------- 模块分隔页：右上角放一个道具 ---------- */
  V.divider = (el, o) => {
    el.innerHTML = `<div class="dv"><div><div class="no">${o.no}</div><div class="ti">${o.title}</div><div class="say">${o.say}</div></div>
      <div>${o.prop ? `<div class="dvp">${PROP[o.prop.k](o.prop)}</div>` : ''}<div class="lh">这一部分讲什么</div><ol>${o.items.map((x, i) => `<li class="r" data-k="${i + 1}"><span>${i + 1}</span>${x}</li>`).join('')}</ol></div></div>`;
    wake(el);
    return { steps: o.items.length, show: rv(el), destroy() { $$(el, 'video').forEach(v => v.pause()); } };
  };

  /* ---------- 一句话：跑马灯招牌 ---------- */
  V.state = (el, o) => {
    el.innerHTML = `<div class="mq"><div class="mq-in"><div class="k">${o.k || '这一部分，记住一句话'}</div>${o.lines.map(l => `<div class="ln">${l}</div>`).join('')}</div></div>`;
    return { steps: 0, show() {} };
  };

  /* ---------- 行业：一卷胶片分成四段 ---------- */
  const mesh = () => `<svg class="fmesh" viewBox="0 0 100 100" preserveAspectRatio="none"><rect x="30" y="16" width="40" height="34" fill="none" stroke="#FFC200" stroke-width="1"/>${[[42, 30], [58, 30], [50, 37], [44, 43], [56, 43], [50, 45], [36, 34], [64, 34], [50, 22]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1" fill="#FFC200"/>`).join('')}</svg>`;
  V.reel4 = (el, o) => {
    const S = window.IND, F = o.frames;
    el.innerHTML = `<div class="rl">
      <div class="rl-h">${S.map((s, i) => `<div class="rl-c" data-i="${i}" style="flex:${F[i].length}"><div class="ch">${s.ch}</div><div><div class="nm">${s.name}</div><div class="yr">${s.years}</div></div></div>`).join('')}</div>
      <div class="fs rl-f"><div class="fs-in">${S.map((s, i) => `<div class="rl-seg" data-i="${i}" style="flex:${F[i].length}">${F[i].map(f => `<div class="fw"><span class="ep">${f.ep}</span><div class="fx" style="${bgi(f.img, f.pos)}">${f.face ? mesh() : ''}</div></div>`).join('')}</div>`).join('<i class="splice"></i>')}</div></div>
      <div class="rl-b">${S.map((s, i) => `<div class="rl-c" data-i="${i}" style="flex:${F[i].length}"><div class="df">${s.def}</div><div class="mk hand">↑ ${s.mark}</div></div>`).join('')}</div></div>`;
    return { steps: S.length, show(k) { $$(el, '[data-i]').forEach(e => e.classList.toggle('on', +e.dataset.i < k)); } };
  };

  /* ---------- 行业：每个阶段一页。上面一条真实比例的时间轴，左边当时的画面，右边当时的水平和大事 ---------- */
  const Y0 = 2017, Y1 = 2027, yp = (y) => (parseFloat(String(y).replace(/\.(\d+)/, (m, d) => '.' + String((+d - 1) / 12).slice(2))) - Y0) / (Y1 - Y0) * 100;
  const faceBox = (src, fx, fy, z, W, H) => { const iw = W * z, ih = iw * 1.5; return `background-image:url('${src}');background-size:${iw}px ${ih}px;background-position:${W / 2 - fx * iw}px ${H / 2 - fy * ih}px`; };
  function eraMedia(n, W, H) {
    if (n.swap) { const w = (W - 6) / 2, z = 2.3, cl = (v, lo) => Math.min(0, Math.max(lo, v));
      const geo = (p) => { const iw = w * z, ih = iw * 1.5, l = cl(w / 2 - p.fx * iw, w - iw), t = cl(H / 2 - p.fy * ih, H - ih); return { iw, ih, l, t, x: l + p.fx * iw, y: t + p.fy * ih }; };
      const a = n.swap[0], b = n.swap[1], ga = geo(a), gb = geo(b), fa = { iw: ga.iw, ih: ga.ih, l: gb.x - a.fx * ga.iw, t: gb.y - a.fy * ga.ih };
      const bgp = (s, g) => `background-image:url('${s}');background-size:${g.iw}px ${g.ih}px;background-position:${g.l}px ${g.t}px`;
      const msk = `radial-gradient(ellipse 50px 62px at ${gb.x}px ${gb.y}px,#000 55%,#0000 100%)`;
      const mark = (g) => `<div class="fbox" style="left:${g.x - 52}px;top:${g.y - 60}px"><svg viewBox="0 0 104 120"><rect x="1" y="1" width="102" height="118" fill="none" stroke="#FFC200" stroke-width="1.5"/>${[[34, 48], [70, 48], [52, 68], [38, 88], [66, 88]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="2.6" fill="#FFC200"/>`).join('')}</svg></div>`;
      return `<div class="swp"><div class="p" style="${bgp(a.src, ga)}">${mark(ga)}<div class="lbl">A</div></div><div class="p" style="${bgp(b.src, gb)}"><div class="fc" style="${bgp(a.src, fa)};-webkit-mask:${msk};mask:${msk}"></div>${mark(gb)}<div class="lbl">B 的身体，换上 A 的脸</div></div><i class="scan"></i></div>`; }
    if (n.tri) return `<div class="tri8"><img src="${n.tri}"><span style="left:16.7%">A</span><span style="left:50%">B</span><span class="y" style="left:83.3%">B 的身体 + A 的脸</span></div>`;
    if (n.restore) return `<div class="rst" style="background-image:url('${n.restore}')"><div class="old"></div><i class="bar"></i><span class="lb" style="left:14px">修复前</span><span class="lb" style="right:14px">AI 修复后</span></div>`;
    if (n.vid) return `<video src="${n.vid}" autoplay muted loop playsinline></video>`;
    return `<img src="${n.img}">`;
  }
  V.era = (el, o) => {
    const S = window.IND, s = S[o.i], N = s.nodes, RES = ['—', '256p', '512p', '720p', '1080p', '4K'];
    const ticks = Array.from({ length: Y1 - Y0 }, (_, i) => `<i class="tk" style="left:${(i + .5) / (Y1 - Y0) * 100}%"><span>${Y0 + i}</span></i>`).join('');
    const spans = S.map((x, i) => `<div class="sp ${i === o.i ? 'cur' : ''}" style="left:${(x.y0 - Y0) / (Y1 - Y0) * 100}%;width:${(x.y1 - x.y0 + 1) / (Y1 - Y0) * 100}%"><b>${x.name}</b></div>`).join('');
    const dots = N.map((n, j) => `<i class="nd" data-j="${j}" style="left:${Math.min(99, yp(n.y) + (String(n.y).includes('.') ? 0 : 100 / (Y1 - Y0) / 2))}%"></i>`).join('');
    el.innerHTML = `<div class="er"><div class="er-ax"><i class="ln"></i>${ticks}${spans}${dots}</div>
      <div class="er-m"><div class="er-l"><div class="er-scr"><div class="md"></div><span class="tag"></span></div>
          <div class="er-nodes">${N.map((n, j) => `<button data-j="${j}">${n.y}<small>${n.m}</small></button>`).join('')}</div></div>
        <div class="er-r"><div class="er-say"></div>
          <div><div class="mt"><div class="k">一次能拍</div><div class="tr"><i data-m="sec"></i></div><div class="v" data-v="sec"></div></div>
          <div class="mt"><div class="k">清晰度</div><div class="tr"><i data-m="res"></i></div><div class="v" data-v="res"></div></div>
          <div class="mt"><div class="k">声音</div><div class="tr"><i data-m="snd"></i></div><div class="v" data-v="snd"></div></div></div>
          <div class="er-ev r" data-k="${N.length}"><div class="er-h">这几年发生了什么</div>${s.events.map(e => `<div class="e"><b>${e[0]}</b><span>${e[1]}</span></div>`).join('')}</div>
          <div class="er-fc r" data-k="${N.length + 1}">${s.rows.map(r => `<div><b>${r[0]}</b>${r[1]}</div>`).join('')}</div>
          <div class="er-keep r" data-k="${N.length}"><i class="tape"></i>${s.keep}</div></div></div></div>`;
    const md = $(el, '.md'), base = rv(el); let cur = -1, gt = null;
    const set = (j) => { if (j === cur) return; cur = j; const n = N[j]; clearTimeout(gt);
      $$(md, 'video').forEach(v => v.pause()); md.innerHTML = eraMedia(n, 660, md.clientHeight || 400);
      const sw = $(md, '.swp,.rst'); if (sw) gt = setTimeout(() => sw.classList.add('go'), 300);
      $(el, '.tag').innerHTML = `${n.y}<small>${n.m}</small>`; $(el, '.er-say').textContent = n.say;
      $$(el, '.er-nodes button').forEach((b, i) => { b.classList.toggle('cur', i === j); b.classList.toggle('on', i < j); });
      $$(el, '.er-ax .nd').forEach((d, i) => { d.classList.toggle('cur', i === j); d.classList.toggle('on', i < j); });
      $(el, '[data-m=sec]').style.width = (n.sec / 30 * 100) + '%'; $(el, '[data-v=sec]').textContent = n.sec ? `约 ${n.sec} 秒` : '还不会拍';
      $(el, '[data-m=res]').style.width = (n.res / 5 * 100) + '%'; $(el, '[data-v=res]').textContent = RES[n.res];
      $(el, '[data-m=snd]').style.width = n.snd ? '100%' : '0'; $(el, '[data-v=snd]').textContent = n.snd ? '有' : '没有'; };
    $$(el, '.er-nodes button').forEach(b => b.onclick = () => set(+b.dataset.j));
    return { steps: N.length, show(k) { base(k); set(Math.min(k, N.length - 1)); }, destroy() { clearTimeout(gt); $$(md, 'video').forEach(v => v.pause()); } };
  };

  /* ---------- 拿来做什么：一根绳上夹着的拍立得 ---------- */
  V.uses = (el, o) => {
    const n = o.items.length, rot = [-4, 3, -2, 4, -3, 2];
    const yAt = (t) => 40 + 320 * t * (1 - t);
    el.innerHTML = `<div class="us"><svg class="us-s" viewBox="0 0 1456 220" preserveAspectRatio="none"><path d="M0 40 Q728 200 1456 40"/></svg>
      ${o.items.map((it, i) => { const x = (i + .5) / n; return `<div class="us-i r" data-k="${i + 1}" style="left:${x * 100}%;top:${yAt(x) + 34}px">${P.pola({ img: it.img, pos: it.pos, cap: it.t, pin: true, rot: rot[i], pr: -rot[i] })}<div class="us-d">${it.d}</div></div>`; }).join('')}</div>`;
    return { steps: n, show: rv(el) };
  };

  /* ---------- 人是怎么学会画画的：四页素描本 ---------- */
  const PANEL = {
    look: (it) => `<div class="sk-fan">${it.imgs.map((s, i) => P.pola({ img: s, cap: '', rot: [-12, 8, -5, 11, -2][i], style: `left:${[2, 46, 10, 50, 26][i]}%;top:${[2, 6, 38, 44, 22][i]}%` })).join('')}</div>`,
    trace: (it) => `<div class="sk"><div class="cl"><img src="${it.img}"></div><i class="pencil">${SVG.pencil}</i></div><div class="sk-ref" style="${bgi(it.img)}"><i class="tape"></i></div>`,
    rules: (it) => `<div class="sk"><img src="${it.img}"></div><svg class="sk-gd" viewBox="0 0 100 130" preserveAspectRatio="none">
        <path class="g" d="M50 8 V122"/><path class="g" d="M14 ${it.ey || 52} H86"/><path class="g" d="M22 ${it.ny || 70} H78"/><path class="g" d="M28 ${it.my || 84} H72"/>
        <path d="M12 12 L30 30" stroke="#d23a2f" stroke-width="1.6" fill="none"/><path d="M24 30 L30 30 L30 24" stroke="#d23a2f" stroke-width="1.6" fill="none"/></svg>
      <div class="sk-note" style="left:4%;top:3%">☀ 光从这边来</div><div class="sk-note" style="right:3%;top:${(it.ey || 52) / 1.3 - 8}%">眼睛</div><div class="sk-note" style="right:3%;top:${(it.ny || 70) / 1.3 - 8}%">鼻子</div><div class="sk-note" style="right:3%;top:${(it.my || 84) / 1.3 - 8}%">嘴</div>`,
    draw: (it) => `<div class="sk"><div class="cl"><img src="${it.img}"></div><i class="pencil">${SVG.pencil}</i></div><div class="sk-note" style="left:6%;bottom:4%;font-size:22px">不看原图，凭记忆画</div>`
  };
  V.learn4 = (el, o) => {
    ensureDefs();
    el.innerHTML = `<div class="ln4">${o.items.map((it, i) => `<div class="ln4c r" data-k="${i + 1}"><div class="skb"><div class="pg">${PANEL[it.k](it)}</div></div><div class="ln4n"><b>0${i + 1}</b>${it.t}</div>${it.d ? `<div class="ln4d">${it.d}</div>` : ''}</div>`).join('')}</div>`;
    const base = rv(el), cs = $$(el, '.ln4c');
    return { steps: o.items.length, show(k) { base(k); cs.forEach((c, i) => c.classList.toggle('go', i < k)); } };
  };

  /* ---------- 学法统一版式：左边演示，右边编号步骤（全部列出，当前这一步亮） ---------- */
  function mlay(el, steps, o = {}) {
    if (o.compact) {   /* v13d：精简版——演示居中，下面只一句当前步骤 */
      el.innerHTML = `<div class="ml cmp"><div class="mld">${o.badge ? `<div class="badge6">${o.badge}</div>` : ''}</div><div class="mlcap"></div>${o.so ? `<div class="mlx"><small>${o.soLabel || '所以'}</small>${o.so}</div>` : ''}</div>`;
      const cap = $(el, '.mlcap'), x = $(el, '.mlx'), d = $(el, '.mld');
      return { d, set(k) { cap.textContent = steps[k] || ''; if (x) x.classList.toggle('on', k >= steps.length - 1); } };
    }
    el.innerHTML = `<div class="ml"><div class="mld">${o.badge ? `<div class="badge6">${o.badge}</div>` : ''}</div><div class="mls"><div class="mlh">${o.head || '一步一步看'}</div>
      <ol>${steps.map((s, i) => `<li><b>${i + 1}</b><span>${s}</span></li>`).join('')}</ol>${o.so ? `<div class="mlx"><small>${o.soLabel || '所以'}</small>${o.so}</div>` : ''}</div></div>`;
    const lis = $$(el, '.mls li'), x = $(el, '.mlx'), d = $(el, '.mld');
    return { d, set(k) { lis.forEach((li, i) => li.className = i < k ? 'past' : i === k ? 'cur' : ''); if (x) x.classList.toggle('on', k >= steps.length - 1); } };
  }
  V._mlay = mlay;

  /* ① 对抗 */
  V.duel3 = (el, o) => {
    const S = o.steps, ml = mlay(el, S.map(s => s.say), o);
    ml.d.insertAdjacentHTML('beforeend', `<div class="du"><div class="du-c g"><div class="du-h"><div class="du-a">${SVG.pen}</div><div><div class="t">画手</div><div class="s">只管画，想骗过鉴定师</div></div></div><div class="du-w"><canvas width="420" height="420"></canvas></div></div>
      <div class="du-m"><div class="du-n"></div><div class="stamp"></div><div class="du-x">画好了 →<br>交给鉴定师</div></div>
      <div class="du-c j"><div class="du-h"><div class="du-a j">${SVG.mag}</div><div><div class="t">鉴定师</div><div class="s">只管挑错，不想被骗</div></div></div><div class="du-r">${o.reals.map((s, i) => P.pola({ img: s, cap: '真照片', rot: [-6, 5, -2][i], style: `left:${[0, 42, 18][i]}%;top:${[0, 8, 40][i]}%` })).join('')}</div></div></div>`);
    const cv = $(el, 'canvas'), img = new Image(), st = $(el, '.stamp'); let stop = null, cur = 0, px = 3;
    img.onload = () => pix(cv, img, S[cur].px); img.src = o.img;
    return { steps: S.length - 1, show(k, instant) { cur = k; const s = S[k]; ml.set(k); $(el, '.du-n').innerHTML = s.r || '';
        st.className = 'stamp ' + (s.st ? s.st[0] : ''); st.textContent = s.st ? s.st[1] : '';
        $(el, '.du-c.g').classList.toggle('hl', !!s.solo); $(el, '.du-c.j').classList.toggle('dim', !!s.solo);
        stop && stop(); if (instant || !s.px) { px = s.px || 3; pix(cv, img, s.px); } else stop = tween(px, s.px, 900, v => { px = v; pix(cv, img, v); }); },
      destroy() { stop && stop(); } };
  };

  /* 毛病：你说 → 它画 */
  V.askgot2 = (el, o) => {
    const ml = mlay(el, o.steps, o);
    ml.d.insertAdjacentHTML('beforeend', `<div class="ag2"><div class="say r" data-k="0"><small>你说</small>"${o.ask}"</div><div class="r" data-k="1">${SVG.arrow()}</div>
      <div class="r" data-k="1" style="position:relative">${P.pola({ img: o.img, cap: '它画的：' + o.got, rot: 3, pin: true })}<div class="x r" data-k="2">✕</div></div></div>`);
    const base = rv(el);
    return { steps: o.steps.length - 1, show(k) { ml.set(k); base(k); } };
  };

  /* ② 扩散：学的时候（撒雪花 / 擦回来） */
  V.noise2 = (el, o) => {
    const S = o.steps, T = [0, .25, .5, .75, 1], ml = mlay(el, S.map(s => s.say), o);
    ml.d.insertAdjacentHTML('beforeend', `<div class="nz6"><div class="big"><img src="${o.img}"><canvas></canvas></div>
      <div class="side"><div class="rg">清楚 <input type="range" min="0" max="100" value="0"> 全是雪花</div>
        <div class="ths">${T.map((t, i) => (i ? '<span class="ta">→</span>' : '') + `<div style="flex:1"><div class="th"><img src="${o.img}"><canvas></canvas></div></div>`).join('')}</div>
        <div class="dir"></div></div></div>`);
    $$(el, 'canvas').forEach(c => noiseFill(c));
    const bi = $(el, '.big img'), bc = $(el, '.big canvas'), range = $(el, 'input'), dir = $(el, '.dir');
    $$(el, '.th').forEach((th, i) => { $(th, 'canvas').style.opacity = T[i]; $(th, 'img').style.filter = `blur(${6 * T[i]}px)`; });
    let t = 0, stop = null;
    const set = (v) => { t = v; bc.style.opacity = v; bi.style.filter = `blur(${12 * v}px) saturate(${1 - v * .5})`; range.value = Math.round(v * 100); };
    range.oninput = () => { stop && stop(); set(range.value / 100); };
    set(0);
    /* 有 sub 的一步拆成好几下：每按一次 →，雪花多撒一点（老师可以一下一下讲） */
    const PH = []; let pt = 0; S.forEach((s, i) => { if (s.sub) for (let j = 1; j <= s.sub; j++) PH.push({ i, t: pt + (s.t - pt) * j / s.sub, ms: s.ms }); else PH.push({ i, t: s.t, ms: s.ms }); pt = s.t; });
    const ths = $$(el, '.th');
    return { steps: PH.length - 1, show(k, instant) { const ph = PH[k], s = S[ph.i]; ml.set(ph.i); stop && stop(); dir.textContent = s.dir || '';
        $$(el, '.ta').forEach(a => a.textContent = s.back ? '←' : '→');
        ths.forEach((th, j) => th.classList.toggle('on', ph.t >= T[j] - .001));
        if (instant) set(ph.t); else stop = tween(t, ph.t, ph.ms || 2200, set); }, destroy() { stop && stop(); } };
  };

  /* ② 扩散：画的时候（从纯雪花擦出新图） */
  V.denoise2 = (el, o) => {
    const S = o.steps, ml = mlay(el, S.map(s => s.say), o);
    ml.d.insertAdjacentHTML('beforeend', `<div class="nz6"><div class="big"><img src="${o.img}"><canvas></canvas></div>
      <div class="side"><div class="pr">你说：${o.prompt}</div><div class="ths">${S.map((s, i) => (i ? '<span class="ta">→</span>' : '') + `<div style="flex:1"><div class="th"><img src="${o.img}"><canvas></canvas></div><div class="tl">${s.short}</div></div>`).join('')}</div></div></div>`);
    $$(el, 'canvas').forEach(c => noiseFill(c));
    const bi = $(el, '.big img'), bc = $(el, '.big canvas'), ths = $$(el, '.th');
    ths.forEach((th, i) => { $(th, 'canvas').style.opacity = S[i].noise; $(th, 'img').style.filter = `blur(${S[i].blur * .5}px)`; });
    let cur = { noise: 1, blur: 30 }, stop = null;
    const apply = (c) => { cur = c; bc.style.opacity = c.noise; bi.style.filter = `blur(${c.blur}px)`; };
    apply(cur);
    return { steps: S.length - 1, show(k, instant) { ml.set(k); stop && stop(); const st = S[k]; ths.forEach((th, i) => th.classList.toggle('cur', i === k));
        if (instant) return apply(st); const a = Object.assign({}, cur);
        stop = tween(0, 1, 1400, p => apply({ noise: a.noise + (st.noise - a.noise) * p, blur: a.blur + (st.blur - a.blur) * p })); }, destroy() { stop && stop(); } };
  };

  /* ② 扩散的毛病：一张张单独画，人会变脸 */
  V.flicker = (el, o) => {
    const ml = mlay(el, o.steps, o), bad = o.bad || [];
    ml.d.insertAdjacentHTML('beforeend', `<div class="fk"><div class="fk-p"><img><span>第 1 张</span></div><div><div class="fk-g">${o.srcs.map((s, i) => `<div class="fk-f ${bad.includes(i) ? 'b' : ''}" style="${bgi(s)}"><span>${i + 1}</span><i>脸变了</i></div>`).join('')}</div><div class="fk-c"></div></div></div>`);
    const pimg = $(el, '.fk-p img'), pn = $(el, '.fk-p span'), fs = $$(el, '.fk-f'); let timer = null, idx = 0;
    const setI = (i) => { idx = i; pimg.src = o.srcs[i]; pn.textContent = `第 ${i + 1} 张`; fs.forEach((f, j) => f.classList.toggle('cur', j === i)); };
    setI(0);
    return { steps: o.steps.length - 1, show(k) { ml.set(k); $(el, '.fk').classList.toggle('bad', k >= 1); $(el, '.fk-c').textContent = (o.caps || [])[k] || '';
        clearInterval(timer); timer = null; if (k >= 2) timer = setInterval(() => setI((idx + 1) % o.srcs.length), 1000 / (o.fps || 5)); else setI(0); },
      destroy() { clearInterval(timer); } };
  };

  /* ③ 切块：真的 3D，可以拖着转（缩小后放在左边） */
  V.block3d2 = (el, o) => {
    const S = o.steps, ml = mlay(el, S.map(s => s.say), o), F = o.srcs.length, C = 3, R = 4, W = o.tw || 50, H = o.th || 68, GAP = 162;
    ml.d.insertAdjacentHTML('beforeend', `<div class="b3"><div class="b3h">可以用鼠标拖着转</div><div class="b3w">${o.srcs.map((s, f) => Array.from({ length: C * R }, (_, i) => `<div class="b3t" data-f="${f}" data-c="${i % C}" data-r="${Math.floor(i / C)}" style="width:${W}px;height:${H}px;background-image:url('${s}');background-size:${C * W}px ${R * H}px;background-position:-${(i % C) * W}px -${Math.floor(i / C) * H}px"></div>`).join('')).join('')}</div></div>`);
    const w = $(el, '.b3w'), ts = $$(el, '.b3t'), box = $(el, '.b3'); let rx = 0, ry = 0, mode = 'row', drag = null;
    const rot = () => { w.style.transform = `scale(${mode === 'row' ? 1 : 1.6}) rotateX(${rx}deg) rotateY(${ry}deg)`; };
    const lay = (m) => { mode = m; ts.forEach(t => { const f = +t.dataset.f, c = +t.dataset.c, r = +t.dataset.r; let x, y, z = 0, op = 1, hl = false;
        if (m === 'row') { x = (f - (F - 1) / 2) * GAP - (C * W) / 2 + c * W; y = r * H - (R * H) / 2; }
        else { const g = m === 'stack' || m === 'join' ? 0 : 12, gz = m === 'stack' ? 34 : m === 'join' ? 16 : 60; x = (c - 1) * (W + g) - W / 2; y = (r - 1.5) * (H + g) - H / 2; z = -(f - (F - 1) / 2) * gz;
          if (m === 'hl') { hl = c === 1 && r === 1; op = hl ? 1 : .2; } }
        t.style.transform = `translate3d(${x}px,${y}px,${z}px)`; t.style.opacity = op; t.classList.toggle('hl', hl); });
      if (m === 'row') { rx = 0; ry = 0; } else { rx = -18; ry = -38; } rot(); };
    box.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, rx, ry }; w.style.transition = 'none'; });
    const mv = e => { if (!drag || mode === 'row') return; ry = drag.ry + (e.clientX - drag.x) * .4; rx = Math.max(-60, Math.min(30, drag.rx - (e.clientY - drag.y) * .3)); rot(); };
    const up = () => { drag = null; w.style.transition = ''; }; addEventListener('pointermove', mv); addEventListener('pointerup', up);
    return { steps: S.length - 1, show(k) { ml.set(k); lay(S[k].m); }, destroy() { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); } };
  };

  /* ③ 切块的毛病：四张代码画的小图 */
  const FL = {
    ant: `<svg viewBox="0 0 400 190"><g stroke="#efe7d6" stroke-width="3" fill="none" stroke-linecap="round"><path d="M128 92 Q108 50 82 40"/><path d="M134 88 Q128 44 108 28"/>
        <path d="M188 104 L168 140 L150 168"/><path d="M204 106 L204 146 L194 174"/><path d="M220 104 L244 138 L262 162"/><path d="M208 84 L232 56 L254 44"/></g>
      <g stroke="#e0483f" stroke-width="2.5" stroke-dasharray="6 6" fill="none"><path d="M196 82 L184 50 L170 34"/><path d="M226 100 L262 116 L286 128"/></g>
      <ellipse cx="140" cy="100" rx="22" ry="18" fill="#efe7d6"/><ellipse cx="200" cy="96" rx="30" ry="17" fill="#efe7d6"/><ellipse cx="282" cy="98" rx="50" ry="32" fill="#efe7d6"/>
      <g font-family="Hannotate SC,Kaiti SC,sans-serif" font-size="20" fill="#FFC200"><text x="140" y="178">1</text><text x="210" y="186">2</text><text x="266" y="176">3</text><text x="258" y="40">4</text></g>
      <text x="300" y="40" font-family="Hannotate SC,Kaiti SC,sans-serif" font-size="22" fill="#e0483f">少了两条？</text></svg>`,
    cup: `<svg viewBox="0 0 400 190"><path d="M150 50 L250 50 L238 168 L162 168 Z" fill="#efe7d6"/><path d="M250 74 Q292 80 286 112 Q280 140 244 140" stroke="#efe7d6" stroke-width="10" fill="none"/>
      <g class="hand6"><rect x="-150" y="96" width="150" height="34" rx="17" fill="#d9a77a"/><rect x="-14" y="84" width="40" height="18" rx="9" fill="#d9a77a"/><rect x="-10" y="104" width="44" height="16" rx="8" fill="#d9a77a"/><rect x="-14" y="122" width="38" height="14" rx="7" fill="#d9a77a"/></g>
      <text x="200" y="36" text-anchor="middle" font-family="Hannotate SC,Kaiti SC,sans-serif" font-size="22" fill="#e0483f">手直接穿过去了</text></svg>`,
    len: `<svg viewBox="0 0 400 190"><text class="tc" x="200" y="106" text-anchor="middle" data-tc>00:00</text><rect x="70" y="128" width="260" height="10" rx="5" fill="rgba(239,231,214,.15)"/><rect class="lenbar" x="70" y="128" width="0" height="10" rx="5" fill="#FFC200"/>
      <text class="endtx" x="200" y="172" text-anchor="middle" font-family="Hannotate SC,Kaiti SC,sans-serif" font-size="24" fill="#e0483f" opacity="0">到这儿就没了</text></svg>`,
    mute: `<svg viewBox="0 0 400 190"><path d="M120 76 L150 76 L184 46 L184 144 L150 114 L120 114 Z" fill="#efe7d6"/><path d="M206 72 L254 120 M254 72 L206 120" stroke="#e0483f" stroke-width="8" stroke-linecap="round"/>
      <path d="M40 160 H360" stroke="rgba(239,231,214,.35)" stroke-width="3"/><text x="300" y="80" font-family="Hannotate SC,Kaiti SC,sans-serif" font-size="22" fill="#e0483f">静音</text></svg>`
  };
  V.flaws4 = (el, o) => {
    const ml = mlay(el, o.items.map(it => it.t), o);
    ml.d.insertAdjacentHTML('beforeend', `<div class="fl4">${o.items.map((it, i) => `<div class="c r" data-k="${i}">${FL[it.k]}<div class="t">${it.t}</div><div class="d">${it.d}</div></div>`).join('')}</div>`);
    const base = rv(el), hand = $(el, '.hand6'), tc = $(el, '[data-tc]'), lb = $(el, '.lenbar'), et = $(el, '.endtx'); let raf = 0, t0 = performance.now();
    const loop = (t) => { raf = requestAnimationFrame(loop); const s = ((t - t0) / 1000);
      if (hand) { const p = (s % 3.2) / 3.2; hand.setAttribute('transform', `translate(${60 + p * 340} 0)`); }
      if (tc) { const sec = Math.min(5, (s % 7)); tc.textContent = '00:0' + Math.floor(sec); lb.setAttribute('width', sec / 5 * 260); et.setAttribute('opacity', sec >= 5 ? 1 : 0); } };
    raf = requestAnimationFrame(loop);
    return { steps: o.items.length - 1, show(k) { ml.set(k); base(k); }, destroy() { cancelAnimationFrame(raf); } };
  };

  /* ④ 接龙 */
  V.tokens3 = (el, o) => {
    const n = 8, sz = 316 / n, half = o.half || 27, ml = mlay(el, o.says, o);
    ml.d.insertAdjacentHTML('beforeend', `<div class="tk3"><div class="chat"><div class="h">CHATGPT 说话：每次只猜下一个词</div><div class="words">${o.words.map(w => `<span>${w}</span>`).join('')}</div><div class="cands"></div></div>
      <div class="tk3b"><div class="tiles" style="grid-template-columns:repeat(${n},1fr)">${Array.from({ length: n * n }, (_, i) => `<div class="tile" style="background-image:url('${o.img}');background-position:-${(i % n) * sz}px -${Math.floor(i / n) * sz}px"></div>`).join('')}</div>
      <div class="bens r" data-k="2">${o.bens.map(b => `<div class="ben"><b>${b[0]}</b>${b[1]}</div>`).join('')}</div></div></div>`);
    const ws = $$(el, '.words span'), ts = $$(el, '.tile'), cd = $(el, '.cands'), base = rv(el); let timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const cands = (win) => { cd.innerHTML = `下一个词，猜哪个？` + o.cands.map((c, i) => `<span class="cand ${win && i === 0 ? 'win' : ''}">${c[0]}<small>${c[1]}</small></span>`).join(''); };
    return { steps: 2, show(k, instant) { clear(); ml.set(k); base(k); const last = ws.length - 1;
        ws.forEach((w, i) => { if (!instant && k === 0) { w.classList.remove('on'); timers.push(setTimeout(() => w.classList.add('on'), i < last ? 300 + i * 260 : 300 + last * 260 + 1500)); } else w.classList.add('on'); });
        cd.innerHTML = ''; if (!instant && k === 0) { timers.push(setTimeout(() => cands(false), 300 + (last - 1) * 260 + 300)); timers.push(setTimeout(() => cands(true), 300 + last * 260 + 1400)); } else cands(true);
        ts.forEach((t, i) => { const lim = k >= 2 ? n * n : k === 1 ? half : 0; t.classList.toggle('next', k === 1 && i === half);
          if (!instant && k === 1 && i < lim) { t.classList.remove('on'); timers.push(setTimeout(() => t.classList.add('on'), i * 70)); } else if (!instant && k === 2 && i >= half) { timers.push(setTimeout(() => t.classList.add('on'), (i - half) * 40)); } else t.classList.toggle('on', i < lim); }); },
      destroy: clear };
  };

  /* ④ 接龙的毛病：一步错，步步错 */
  V.drift2 = (el, o) => {
    const n = 8, bad = (o.bad || 41) - 1, sz = 466 / n, ml = mlay(el, o.steps, o), br = Math.floor(bad / n), bc = bad % n;
    const ty = 6 + br * (466 / n + 2) + sz / 2;
    ml.d.insertAdjacentHTML('beforeend', `<div class="dr"><div class="notes"><div class="n bad" data-n="1" style="top:${ty - 44}px">第 ${bad + 1} 块<br>画错了一点</div><div class="n bad" data-n="2" style="top:${ty + 90}px">后面每一块都"接着"它画<br>越歪越多</div>
        <svg viewBox="0 0 400 480" preserveAspectRatio="none"><path data-n="1" d="M300 ${ty - 6} C360 ${ty - 10} 400 ${ty - 4} ${430 + bc * sz} ${ty}" stroke="#e0483f"/><path data-n="2" d="M300 ${ty + 120} C360 ${ty + 130} 420 ${ty + 110} 460 ${ty + 70}" stroke="#e0483f"/></svg></div>
      <div class="tiles" style="grid-template-columns:repeat(${n},1fr)">${Array.from({ length: n * n }, (_, i) => `<div class="tile" style="background-image:url('${o.img}');background-position:-${(i % n) * sz}px -${Math.floor(i / n) * sz}px"></div>`).join('')}</div></div>`);
    const ts = $$(el, '.tile'); let timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    return { steps: 2, show(k, instant) { clear(); ml.set(k); $$(el, '[data-n]').forEach(e => e.classList.toggle('on', +e.dataset.n <= k));
        ts.forEach((t, i) => { const wrong = k >= 2 && i > bad;
          const f = () => { t.classList.toggle('on', i < bad || k >= 1 && i === bad || k >= 2); t.classList.toggle('err', k >= 1 && i === bad);
            t.style.filter = wrong ? `hue-rotate(${40 + (i - bad) * 6}deg) blur(${Math.min(3, (i - bad) * .15)}px)` : ''; t.style.transform = wrong ? `translate(${(i - bad) * .4}px,${(i - bad) * .3}px)` : ''; };
          if (instant) f(); else if (k === 0 && i < bad) { t.classList.remove('on'); timers.push(setTimeout(f, i * 40)); } else if (k === 2 && i > bad) timers.push(setTimeout(f, (i - bad) * 70)); else f(); }); },
      destroy: clear };
  };

  /* ---------- 四种学法：一卷四格的胶片，每格一个会动的小演示 ---------- */
  const MINI = [
    (o) => `<div class="mn mn-duel"><canvas width="330" height="250"></canvas><i class="ic pen">${SVG.pen}</i><i class="ic mag">${SVG.mag}</i><b class="stp"></b></div>`,
    (o) => `<div class="mn mn-diff"><img src="${o.img}"><canvas class="nzc"></canvas></div>`,
    (o) => `<div class="mn mn-blk"><div class="blk">${o.srcs.slice(0, 5).map((s, i) => `<i style="${bgi(s)};--z:${i}"></i>`).join('')}</div></div>`,
    (o) => `<div class="mn mn-tok">${Array.from({ length: 64 }, (_, i) => `<i style="background-image:url('${o.img}');background-position:${(i % 8) / 7 * 100}% ${Math.floor(i / 8) / 7 * 100}%;animation-delay:${(i * .06).toFixed(2)}s"></i>`).join('')}</div>`
  ];
  V.methods4 = (el, o) => {
    const M = window.MOD, cmp = !!o.compare;
    el.innerHTML = `<div class="m4">${P.film(M.map((m, i) => ({ html: MINI[i](o), attr: `data-i="${i}"` })), { cls: 'm4f' })}
      <div class="m4t">${M.map((m, i) => `<div class="m4c ${cmp ? '' : 'r'}" data-k="${i + 1}"><div class="h"><b>${m.ch}</b><span>${m.year}</span></div><div class="nm">${m.name}</div><div class="tc">专业叫法：${m.tech}</div>
        ${cmp ? `<div class="gd r" data-k="1">✓ ${o.good[i]}</div><div class="bd r" data-k="2">✕ ${o.bad[i]}</div>` : ''}</div>`).join('')}</div>${o.note ? `<div class="m4n r" data-k="${cmp ? 3 : 5}">${o.note}</div>` : ''}</div>`;
    $$(el, 'canvas.nzc').forEach(c => noiseFill(c, 220, 160));
    const cv = $(el, '.mn-duel canvas'), img = new Image(); img.src = o.img; let di = 0;
    const DS = [[5, 'no', '假的！'], [10, 'no', '假的！'], [22, 'q', '有点像…'], [60, 'q', '有点像…'], [600, 'ok', '分不出！']];
    const tick = () => { const s = DS[di]; pix(cv, img, s[0]); const b = $(el, '.mn-duel .stp'); b.className = 'stp ' + s[1]; b.textContent = s[1] ? s[2] : ''; di = (di + 1) % DS.length; };
    img.onload = tick; const iv = setInterval(tick, 1100);
    const fws = $$(el, '.m4f .fw'), base = rv(el);
    return { steps: cmp ? (o.note ? 3 : 2) : M.length + (o.note ? 1 : 0), show(k) { base(k); fws.forEach((f, i) => f.classList.toggle('on', cmp || i < k)); }, destroy() { clearInterval(iv); } };
  };

  /* ---------- 三件怪事 ---------- */
  const W3 = {
    draw: (it) => `<div class="hn">同一句话：${it.prompt}</div>${it.imgs.map((s, i) => P.pola({ img: s, cap: `第 ${i + 1} 次`, rot: [-8, 2, 9][i], style: `left:${[2, 30, 58][i]}%;top:${[46, 30, 50][i]}px` })).join('')}`,
    face: (it) => `<div class="w3f"><i style="${bgi(it.imgs[0])}"></i><i class="b" style="${bgi(it.imgs[1])}"></i><b>脸变了</b></div>`,
    len: (it) => `<div class="w3l">${P.film(it.imgs.concat(it.imgs).map(s => ({ img: s })))}<i class="cut"></i><div class="tc" data-tc2>00:00</div></div>`,
    text: (it) => `<div class="w3t">${it.img ? `<div class="w3img" style="background-image:url('${it.img}')"></div>` : `<div class="w3sg">${it.bad}</div>`}${it.cap ? `<small>${it.cap}</small>` : ''}</div>`,
    mute: () => `<div class="w3m"><div class="mb"><svg viewBox="0 0 120 120"><defs><linearGradient id="w3mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf6ec"/><stop offset="1" stop-color="#d8cbb4"/></linearGradient></defs><path d="M79 47 Q86 60 79 73" stroke="#efe7d6" stroke-opacity=".3" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M89 38 Q101 60 89 82" stroke="#efe7d6" stroke-opacity=".18" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M24 50 Q24 45 29 45 H41 L60 28 Q67 23 67 31 V89 Q67 97 60 92 L41 75 H29 Q24 75 24 70 Z" fill="url(#w3mg)"/><path d="M27 25 L95 93" stroke="#1d1712" stroke-width="16" stroke-linecap="round"/><path d="M27 25 L95 93" stroke="#e5534b" stroke-width="7.5" stroke-linecap="round"/></svg></div><div class="trk"><b>声音</b><i></i><em>静音</em></div></div>`
  };
  V.weird3 = (el, o) => {
    el.innerHTML = `<div class="w3 ${o.ask ? 'ask' : ''}">${o.items.map((it, i) => `<div class="w3c r" data-k="${i + 1}"><div class="w3v">${W3[it.k](it)}</div><div class="t">${it.t}</div>${o.ask ? '<div class="why">为什么？</div>' : `<div class="why">原因：${it.why}</div><div class="fix"><i class="ft">办法</i><span>${it.fix}</span></div>`}</div>`).join('')}</div>`;
    const tc = $(el, '[data-tc2]'), t0 = performance.now(); let raf = 0;
    const loop = (t) => { raf = requestAnimationFrame(loop); if (tc) { const s = Math.min(30, ((t - t0) / 1000 * 6) % 40); tc.textContent = '00:' + String(Math.floor(s)).padStart(2, '0'); tc.style.color = s >= 30 ? '#e0483f' : ''; } };
    raf = requestAnimationFrame(loop);
    return { steps: o.items.length, show: rv(el), destroy() { cancelAnimationFrame(raf); } };
  };

  /* ---------- 全部模型：影院座位图（左国内，右国外；黄色 = 下一页要记的） ---------- */
  V.seats = (el, o) => {
    const keep = o.keep || [], per = 6;
    const seat = (m) => `<div class="seat6 ${keep.includes(m[0] + '|' + m[2]) ? 'k' : ''} ${m[3] ? 'off' : ''}">${m[0]}</div>`;
    let row = 0;
    const sec = (label, list, k) => {
      const cn = list.filter(m => m[1]), fo = list.filter(m => !m[1]), rows = Math.max(Math.ceil(cn.length / per), Math.ceil(fo.length / per));
      return Array.from({ length: rows }, (_, r) => { const L = String.fromCharCode(65 + row++);
        return `<div class="sr r" data-k="${k}" style="transition-delay:${r * .12}s"><div class="lb">${r === 0 ? label : ''}</div><div class="sb l">${cn.slice(r * per, r * per + per).map(seat).join('')}</div><div class="rn">${L}</div><div class="sb">${fo.slice(r * per, r * per + per).map(seat).join('')}</div><div class="rn">${L}</div></div>`; }).join('');
    };
    const vids = o.video.map(m => [m[0], m[1], 'v', m[2]]), imgs = o.image.map(m => [m[0], m[1], 'i', m[2]]);
    el.innerHTML = `<div class="sm6"><div class="screen">${o.screen}</div><i class="glow"></i><div class="hd"><span></span><span>国 内 · ${vids.filter(m => m[1]).length + imgs.filter(m => m[1]).length} 个</span><span></span><span>国 外 · ${vids.filter(m => !m[1]).length + imgs.filter(m => !m[1]).length} 个</span><span></span></div>
      <div class="sec">${sec('出视频', vids, 1)}</div><div class="gap"></div><div class="sec">${sec('出图', imgs, 2)}</div><div class="nt">${o.note || ''}</div></div>`;
    const base = rv(el), sm = $(el, '.sm6');
    return { steps: 3, show(k) { base(k); sm.classList.toggle('hl', k >= 3); } };
  };

  /* ---------- 记住这几个名字：两叠电影票 ---------- */
  V.tickets = (el, o) => {
    el.innerHTML = `<div class="tk6">${o.groups.map((g, gi) => `<div class="tg r" data-k="${gi + 1}"><div class="tgh">${g.t}</div><div class="tgl">${g.items.map(m => `<div class="tkt ${gi ? 'c' : ''}"><div class="a"><small>ADMIT ONE · ${g.t}</small><b>${m[0]}${m[1] ? `<span>${m[1]}</span>` : ''}</b></div><div class="b">${m[2]}</div></div>`).join('')}</div></div>`).join('')}${o.link ? `<a class="tklk" href="${o.link.href}" target="_blank" rel="noopener">${o.link.label}<i>→</i></a>` : ''}</div>`;
    return { steps: o.groups.length, show: rv(el) };
  };
})();
