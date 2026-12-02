/* 结尾画廊 v10（深色）：环形走廊（three.js），暖黑墙面，每幅画头顶一盏射灯，画下面只写案例名。
   走廊：滚轮 / 拖动 / ← → 往前走；点一幅画 → 打开这个案例。
   单个案例：滚轮 / ← → / 两侧箭头 = 上一个、下一个（首尾相接）；点图片 = 放大；Esc 或右上角 × = 回到走廊。
   点图片 = 放大播放这条视频（有声音、有进度条）；放大时 ← → 换上一个 / 下一个，空格暂停，Esc 或点画面外面关闭。 */
(function () {
  const WALL = '#17130f', FOG = 0x0c0a08, LIGHT = '255,219,170';
  let S = null;
  const pad = (i) => String(i).padStart(2, '0');
  function open(ctx, host) {   // host = 课件右侧区域（#main）；不给就全屏
    if (S) return;
    const G = window.GAL, T = window.THREE, N = G.length;
    const PG = window.PAGES || [], NP = PG[PG.findIndex(p => p.viz === 'gallery') + 1], NX = NP ? NP.sec : '';   // 画廊后面还有一页，就在右上角放个按钮过去
    const el = document.createElement('div'); el.id = 'gal'; el.className = 'g10' + (host ? ' emb' : '');
    el.style.background = WALL;
    el.innerHTML = `<canvas></canvas>
      <div class="g10ui">
        <div class="g10top"><div class="g10k"><b>05</b>看案例<i></i><span>${N} 件 AI 作品</span></div><div class="g10r2"><button class="g10back" data-a="deck">${host ? '← 上一页' : '← 回到课件'}</button>${NX ? `<button class="g10back g10nx" data-a="next">${NX} →</button>` : ''}</div></div>
        <div class="g10walk"><button class="g10arr" data-a="wb" title="往回走（←）">←</button><span>滚动或拖动，往前走<em></em>点一幅画，看视频</span><button class="g10arr" data-a="wf" title="往前走（→）">→</button></div>
      </div>
      <section class="g10v">
        <div class="g10top"><div class="g10k"><b>05</b>看案例</div><div class="g10n"></div><div class="g10r"><button class="g10x" data-a="close" title="回到画廊（Esc）">×</button></div></div>
        <figure class="g10fig"><div class="g10pic" data-a="zoom" title="点一下，播放视频"><img alt=""><i class="g10play"></i></div><figcaption><h2></h2><div class="au"></div></figcaption></figure>
        <button class="g10arr g10side lf" data-a="vp" title="上一个（←）">←</button><button class="g10arr g10side rt" data-a="vn" title="下一个（→）">→</button>
        <div class="g10tip">点图片播放<em></em>滚轮或 ← → 换一个<em></em>Esc 回到画廊</div>
      </section>
      <div class="g10lb" data-a="unzoom"><img alt=""><video controls playsinline preload="none"></video><div class="g10tip">空格暂停<em></em>← → 换一个<em></em>点画面外面或按 Esc 关闭</div></div>`;
    (host || document.body).appendChild(el);
    const box = () => host ? [host.clientWidth, host.clientHeight] : [innerWidth, innerHeight];
    const $ = (s) => el.querySelector(s), cv = $('canvas');

    /* ---------- 3D 走廊 ---------- */
    const R = 18, RIN = 12.2, H = 6.2, PW = 1.36, PH = PW * 565 / 420, PY = 1.95, NO = 32, NI = 22, STEP = 2 * Math.PI / NO;
    const rd = new T.WebGLRenderer({ canvas: cv, antialias: true }); rd.setPixelRatio(Math.min(devicePixelRatio, 2)); rd.outputColorSpace = T.SRGBColorSpace;
    const sc = new T.Scene(); sc.background = new T.Color(FOG); sc.fog = new T.Fog(FOG, 9, 40);
    const cam = new T.PerspectiveCamera(56, 1, .05, 100);
    const tx = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), c); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
    const vg = (st) => tx(4, 512, (g) => { const l = g.createLinearGradient(0, 0, 0, 512); st.forEach(s => l.addColorStop(s[0], s[1])); g.fillStyle = l; g.fillRect(0, 0, 4, 512); });
    const add = (geo, mat, f) => { const m = new T.Mesh(geo, new T.MeshBasicMaterial(mat)); f && f(m); sc.add(m); return m; };
    /* 墙：上暗下亮一点，贴地一条更暗的踢脚线 */
    const WALLG = [[0, '#090706'], [.2, '#120f0c'], [.5, '#1b1612'], [.8, '#1a1511'], [.948, '#15110e'], [.95, '#0b0908'], [1, '#0b0908']];
    add(new T.CylinderGeometry(R, R, H, 180, 1, true), { map: vg(WALLG), side: T.BackSide }, m => m.position.y = H / 2);
    add(new T.CylinderGeometry(RIN, RIN, H, 140, 1, true), { map: vg(WALLG) }, m => m.position.y = H / 2);
    add(new T.RingGeometry(RIN, R, 180, 1), { map: tx(1024, 1024, (g) => { const l = g.createRadialGradient(512, 512, 512 * RIN / R, 512, 512, 512); l.addColorStop(0, '#0b0907'); l.addColorStop(.5, '#14100d'); l.addColorStop(1, '#0b0907'); g.fillStyle = l; g.fillRect(0, 0, 1024, 1024); }) }, m => m.rotation.x = -Math.PI / 2);
    add(new T.RingGeometry(RIN, R, 180, 1), { color: 0x060504, side: T.BackSide }, m => { m.rotation.x = -Math.PI / 2; m.position.y = H; });
    /* 射灯打在墙上的光（从天花板往下散开）+ 地上的一小片光 */
    const WX = 5, WY0 = .02, WH = H - WY0, WY = WY0 + WH / 2, picV = 512 * (1 - (PY - WY0) / WH);
    /* 射灯在墙上打出的拱形光斑：上沿一条抛物线最亮，往下慢慢变暗；画的位置再多一团柔光。逐像素算，边缘全是软的 */
    const wash = tx(400, 512, (g) => {
      const W = 400, HH = 512, im = g.createImageData(W, HH), d = im.data, cx = 200, y0 = 30, k = .019, L = LIGHT.split(',').map(Number);
      for (let y = 0; y < HH; y++) for (let x = 0; x < W; x++) {
        const dx = x - cx, e = y - (y0 + k * dx * dx), dy = y - picV; let a = 0;
        if (e > -24) { const s = Math.min(1, (e + 24) / 48); a = .36 * s * s * (.3 + .7 * Math.exp(-Math.max(0, e) / 160)) * Math.exp(-dx * dx / 9025); }
        a += .2 * Math.exp(-dx * dx / 10000 - dy * dy / 22500);
        a *= Math.min(1, Math.max(0, (506 - y) / 60));
        const i = (y * W + x) * 4; d[i] = L[0]; d[i + 1] = L[1]; d[i + 2] = L[2]; d[i + 3] = Math.round(Math.min(1, a) * 255);
      }
      g.putImageData(im, 0, 0);
    });
    /* 光斑贴着弧形墙走（平面会插到外墙后面被切成硬边） */
    const washGeo = (r) => new T.CylinderGeometry(r, r, WH, 24, 1, true, -WX / r / 2, WX / r), geoO = washGeo(R - .012), geoI = washGeo(RIN + .012);
    const pool = tx(256, 256, (g) => { const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, `rgba(${LIGHT},.13)`); r.addColorStop(1, `rgba(${LIGHT},0)`); g.fillStyle = r; g.fillRect(0, 0, 256, 256); });
    const tex = G.map(g => { const t = new T.Texture(); const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; }; im.src = g.img || g.file; t.colorSpace = T.SRGBColorSpace; t.anisotropy = rd.capabilities.getMaxAnisotropy(); return t; });
    /* 画下面只写案例名 */
    const drawLabel = (g, c) => { c.clearRect(0, 0, 1024, 128); c.fillStyle = '#eee3cf'; c.font = '500 50px "PingFang SC","Hiragino Sans GB",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; try { c.letterSpacing = '3px'; } catch (e) {} c.fillText(g.title, 512, 66); };
    const labels = G.map(g => tx(1024, 128, (c) => drawLabel(g, c)));
    const prints = [], glow = { transparent: true, depthWrite: false, blending: T.AdditiveBlending };
    const mk = (ang, rad, outer, idx) => {
      const gp = new T.Group(); gp.position.set(rad * Math.cos(ang), 0, rad * Math.sin(ang)); gp.lookAt(outer ? new T.Vector3(0, 0, 0) : gp.position.clone().multiplyScalar(2));
      const pl = (w, h, mat, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial(mat)); m.position.set(x, y, z); gp.add(m); return m; };
      const hw = new T.Mesh(outer ? geoO : geoI, new T.MeshBasicMaterial({ map: wash, opacity: .55, side: outer ? T.BackSide : T.FrontSide, ...glow })); hw.position.y = WY; hw.rotation.y = Math.PI / 2 - ang; sc.add(hw);
      const fp = pl(3.6, 2.6, { map: pool, opacity: 1, ...glow }, 0, .012, .5); fp.rotation.x = -Math.PI / 2;
      const fr = new T.Mesh(new T.BoxGeometry(PW + .08, PH + .08, .05), new T.MeshBasicMaterial({ color: 0x0a0807 })); fr.position.set(0, PY, .03); gp.add(fr);
      const p = pl(PW, PH, { map: tex[idx] }, 0, PY, .056); p.userData = { ang, outer, idx, halo: hw.material };
      pl(2.4, 2.4 * 128 / 1024, { map: labels[idx], transparent: true, depthWrite: false }, 0, PY - PH / 2 - .25, .05);
      sc.add(gp); prints.push(p);
    };
    /* 外墙（右手边）按 01、02、03…… 往前排；内墙（左手边）错开着排 */
    for (let s = 0; s < NO; s++) mk(-s * STEP, R - .02, true, s % N);
    for (let k = 0; k < NI; k++) mk(STEP - (k + .5) * 2 * Math.PI / NI, RIN + .02, false, (k + Math.ceil(N / 2)) % N);

    /* ---------- 相机：走 / 看一幅画 ---------- */
    const WALK = { r: 15.6, yaw: -.30, y: 1.92, pitch: -.12 }, D = .14 + STEP, DI = .28;
    const pose = { th: D, ...WALK }, tgt = { th: D, ...WALK };
    let focus = null, mode = 'walk', lb = false, ci = 0, raf = 0, drag = null, moved = 0, hoverU = null;
    const mouse = new T.Vector2(), ray = new T.Raycaster();
    const size = () => { const [w, h] = box(); if (!w || !h) return; rd.setSize(w, h, false); el.style.setProperty('--u', Math.min(w / 1600, h / 900) + 'px'); cam.aspect = w / h; cam.fov = w >= h ? 56 : 70; cam.updateProjectionMatrix(); };
    const unfocus = () => { if (!focus) return; tgt.th = focus.ang + (focus.outer ? D : DI); Object.assign(tgt, WALK); focus = null; };
    const doFocus = (u) => { focus = u; let a = u.ang; while (a - pose.th > Math.PI) a -= 2 * Math.PI; while (a - pose.th < -Math.PI) a += 2 * Math.PI; u.ang = a;
      Object.assign(tgt, { th: a, r: u.outer ? R - 4.26 : RIN + 4.26, yaw: u.outer ? Math.PI / 2 : -Math.PI / 2, y: PY - .1, pitch: 0 }); };
    const pick = (e) => { const r = cv.getBoundingClientRect(); mouse.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(mouse, cam); const h = ray.intersectObjects(prints)[0]; return h && h.distance < 16 ? h.object.userData : null; };
    const walk = (d) => { unfocus(); tgt.th -= d * STEP; };
    const tick = () => {
      raf = requestAnimationFrame(tick);
      for (const k in pose) pose[k] += (tgt[k] - pose[k]) * .07;
      const c = Math.cos(pose.th), s = Math.sin(pose.th);
      cam.position.set(pose.r * c, pose.y, pose.r * s);
      const dx = Math.cos(pose.yaw) * s + Math.sin(pose.yaw) * c, dz = -Math.cos(pose.yaw) * c + Math.sin(pose.yaw) * s;
      cam.lookAt(cam.position.x + dx, pose.y + pose.pitch, cam.position.z + dz);
      for (const p of prints) { const u = p.userData, o = u === hoverU ? 1 : .55; u.halo.opacity += (o - u.halo.opacity) * .12; }
      rd.render(sc, cam);
    };

    /* ---------- 单个案例 ---------- */
    const fig = $('.g10fig');
    const fill = (dir) => {
      const g = G[ci];
      $('.g10pic img').src = g.img || g.file; $('.g10fig h2').textContent = g.title; $('.g10fig .au').textContent = g.author || '';
      $('.g10n').innerHTML = `<b>${pad(ci + 1)}</b><i>/</i>${pad(N)}`;
      if (lb) playVideo(g);
      if (dir) { fig.style.transition = 'none'; fig.style.opacity = 0; fig.style.transform = `translateX(${dir * 48}px)`; void fig.offsetWidth; fig.style.transition = ''; fig.style.opacity = ''; fig.style.transform = ''; }
    };
    /* 走廊里离相机最近的那一幅（外墙），切换案例时相机跟着挪过去 */
    const slotFor = (i) => { let best = null, bd = 1e9;
      for (const p of prints) { const u = p.userData; if (!u.outer || u.idx !== i) continue; let a = u.ang; while (a - pose.th > Math.PI) a -= 2 * Math.PI; while (a - pose.th < -Math.PI) a += 2 * Math.PI; if (Math.abs(a - pose.th) < bd) { bd = Math.abs(a - pose.th); best = u; } }
      return best; };
    const openCase = (u) => { ci = u.idx; doFocus({ ...u }); fill(0); mode = 'case'; hoverU = null; cv.style.cursor = ''; el.classList.add('case'); };
    const closeCase = () => { if (lb) unzoom(); mode = 'walk'; el.classList.remove('case'); unfocus(); };
    const nav = (d) => { ci = (ci + d + N) % N; fill(d); const u = slotFor(ci); if (u) doFocus({ ...u }); };
    /* 点图片：放大播放这条视频（没有视频的就只放大图） */
    const lbv = $('.g10lb video');
    const playVideo = (g) => { lb = true; el.classList.add('zoom');
      if (g.video) { el.classList.add('vid'); lbv.poster = g.file || ''; if (lbv.dataset.src !== g.video) { lbv.dataset.src = g.video; lbv.src = encodeURI(g.video); } lbv.currentTime = 0; lbv.play().catch(() => {}); }
      else { el.classList.remove('vid'); $('.g10lb img').src = g.img || g.file; } };
    const unzoom = () => { lb = false; el.classList.remove('zoom', 'vid'); lbv.pause(); };

    /* ---------- 操作 ---------- */
    const onClick = (e) => { if (e.target === lbv) return; const a = e.target.closest('[data-a]'); if (!a) return; const k = a.dataset.a;
      if (k === 'deck') ctx.prev(); else if (k === 'next') ctx.next(); else if (k === 'wf' || k === 'wb') walk(k === 'wf' ? 1 : -1);
      else if (k === 'close') closeCase(); else if (k === 'vp' || k === 'vn') nav(k === 'vn' ? 1 : -1);
      else if (k === 'zoom') playVideo(G[ci]); else if (k === 'unzoom') unzoom(); };
    const down = (e) => { if (mode !== 'walk') return; drag = { x: e.clientX, th: tgt.th }; moved = 0; cv.style.cursor = 'grabbing'; };
    const move = (e) => {
      if (drag) { moved += Math.abs(e.movementX); tgt.th = drag.th + (e.clientX - drag.x) * .0022; return; }
      if (mode !== 'walk' || e.target !== cv) { hoverU = null; return; }
      hoverU = pick(e); cv.style.cursor = hoverU ? 'pointer' : 'grab';
    };
    const up = (e) => { if (!drag) return; drag = null; cv.style.cursor = 'grab'; if (moved > 6) return; const u = pick(e); if (u) openCase(u); };
    /* 滚轮：走廊里 = 往前走；单个案例 / 放大时 = 一次手势换一个 */
    let wAcc = 0, wLock = false, wT = 0;
    const onWheel = (e) => {
      e.preventDefault(); e.stopPropagation();
      if (mode === 'walk') { tgt.th -= (e.deltaY + e.deltaX) * .0006; return; }
      if (lb && el.classList.contains('vid')) return;   // 看视频时滚轮不换案例，免得手一滑就切走
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      clearTimeout(wT); wT = setTimeout(() => { wLock = false; wAcc = 0; }, 260);
      if (wLock) return; wAcc += d; if (Math.abs(wAcc) > 40) { wLock = true; nav(wAcc > 0 ? 1 : -1); }
    };
    /* 键盘：先于课件引擎拿到（window 捕获阶段），用掉的键不再让课件翻页 */
    const key = (e) => {
      if (e.target && e.target.tagName === 'INPUT') return;
      const k = e.key, fwd = k === 'ArrowRight' || k === 'PageDown' || k === ' ', bwd = k === 'ArrowLeft' || k === 'PageUp';
      let used = true;
      if (lb) { if (k === ' ' && el.classList.contains('vid')) lbv.paused ? lbv.play().catch(() => {}) : lbv.pause(); else if (k === 'Escape' || k === 'Enter') unzoom(); else if (fwd || bwd) nav(fwd ? 1 : -1); else used = false; }
      else if (mode === 'case') { if (k === 'Escape' || k === 'Backspace') closeCase(); else if (k === 'Enter') playVideo(G[ci]); else if (fwd || bwd) nav(fwd ? 1 : -1); else used = false; }
      else { if (fwd || bwd) walk(fwd ? 1 : -1); else used = false; }
      if (used) { e.preventDefault(); e.stopImmediatePropagation(); }
    };
    el.addEventListener('click', onClick); el.addEventListener('wheel', onWheel, { passive: false }); cv.addEventListener('pointerdown', down);
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('resize', size); addEventListener('keydown', key, true);
    const ro = host && window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(host);   // 收起 / 打开左边目录时跟着变
    size(); tick();
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => labels.forEach((t, i) => { drawLabel(G[i], t.image.getContext('2d')); t.needsUpdate = true; }));
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
    S = {
      api: { openCase: (i) => openCase(slotFor(((i % N) + N) % N)), nav, zoom: () => playVideo(G[ci]), unzoom, close: closeCase, walk, pose: () => ({ ...pose, mode, ci }) }, /* 调试 / 截图用 */
      close() {
        cancelAnimationFrame(raf); clearTimeout(wT); if (ro) ro.disconnect();
        removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('resize', size); removeEventListener('keydown', key, true); lbv.pause(); lbv.removeAttribute('src'); lbv.load();
        rd.dispose(); try { rd.forceContextLoss(); } catch (e) {} el.remove();
      }
    };
  }
  window.Gallery = { open, close() { if (S) { S.close(); S = null; } }, get api() { return S && S.api; } };
})();
