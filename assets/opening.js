/* 开场：一台灰色老电视（照参考图做），屏幕是一面会滚动的字墙，字之间夹着我们自己做的画面。
   先停一会儿 → 镜头推进到屏幕铺满 → 停一下 → 碎成小块，露出封面。任意键或点一下跳过。
   EyeLoader 这个名字保留，测试脚本用：EyeLoader.skip()、EyeLoader._seek(秒) */
(function () {
  const root = document.documentElement;
  const done = (stat) => { root.classList.add('eye-loaded'); if (stat) root.classList.add('eye-static'); };
  const h = location.hash, skipAll = (h && h !== '#p1') || /noloader/.test(location.search) || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (skipAll) { done(true); return; }
  const BG = '#08080a';
  const st = document.createElement('style');
  st.textContent = `html::after{content:"";position:fixed;inset:0;background:${BG};z-index:2147483646;pointer-events:none}
  .op-bg{position:fixed;inset:0;z-index:2147483644;background:radial-gradient(60% 55% at 50% 46%,#17171d 0%,#0a0a0d 62%,#050506 100%)}
  .op-ui{position:fixed;inset:0;z-index:2147483647;pointer-events:none;color:#dcd8cf;opacity:0;transition:opacity .8s}
  .op-ui .op-tp{position:absolute;left:0;right:0;text-align:center;font:500 11px/1 "DM Mono",ui-monospace,Menlo,monospace;letter-spacing:.3em;color:rgba(232,228,218,.62)}
  .op-ui .op-cp{position:absolute;left:0;right:0;text-align:center;font-family:"PingFang SC",system-ui,sans-serif}
  .op-ui .op-cp b{display:block;font-weight:500;font-size:15px;letter-spacing:.14em;color:#ece8de}
  .op-ui .op-cp span{display:block;margin-top:7px;font:11px "DM Mono",ui-monospace,monospace;letter-spacing:.26em;color:rgba(232,228,218,.42)}
  .op-ui .op-bc{position:absolute;left:50%;bottom:5.5%;width:58px;height:18px;margin-left:-29px;opacity:.7;background:repeating-linear-gradient(90deg,#dcd8cf 0 1px,transparent 1px 3px,#dcd8cf 3px 5px,transparent 5px 6px,#dcd8cf 6px 7px,transparent 7px 10px)}
  .op-ui .op-sk{position:absolute;right:26px;bottom:22px;font:10px "DM Mono",ui-monospace,monospace;letter-spacing:.22em;color:rgba(232,228,218,.3)}`;
  document.head.appendChild(st);

  /* ---- 屏幕内容：且曼黄底 + 一行行滚动的词 + 夹着的小画面 ---- */
  const SW = 1024, SH = 768, ROWS = 9, RH = SH / ROWS, FONT = '600 66px "PingFang SC","Hiragino Sans GB",sans-serif', GAP = 26, TW = 112, TH = 70;
  const WORDS = ['AI 视频', '提示词', '分镜', '运镜', '生图', '角色', '剧本', '配音', '剪辑', '扩散', '接龙', '对抗', '切块', '镜头', '光影', '构图', '特写', '定妆照', '三视图', '抽卡', '帧率', '画布', '漫剧', 'MV', '宣传片', '国风', '奇观', '故事', '声音', '唱歌', '情绪', 'LibTV', '一句话', '动起来', '成片', '且曼'];
  const sc = document.createElement('canvas'); sc.width = SW; sc.height = SH; const sx = sc.getContext('2d');
  let rowsDef = [], thumbs = [];
  function buildRows() {
    sx.font = FONT;
    rowsDef = Array.from({ length: ROWS }, (_, r) => {
      const items = []; let w = 0;
      for (let n = 0; n < 10; n++) {
        const t = WORDS[(r * 5 + n * 7) % WORDS.length], tw = sx.measureText(t).width; items.push({ t, w: tw }); w += tw + GAP;
        if ((n + r) % 3 === 1 && thumbs.length) { items.push({ im: thumbs[(r * 3 + n) % thumbs.length], w: TW }); w += TW + GAP; }
      }
      return { items, w, dir: r % 2 ? 1 : -1, sp: 26 + (r * 13) % 22, ph: (r * 211) % 600 };
    });
  }
  function thumb(im, x, y) {
    if (!im.complete || !im.naturalWidth) return;
    const iw = im.naturalWidth, ih = im.naturalHeight, ar = TW / TH; let sw = iw, sh = iw / ar; if (sh > ih) { sh = ih; sw = ih * ar; }
    sx.save(); sx.beginPath(); if (sx.roundRect) sx.roundRect(x, y - TH / 2, TW, TH, 6); else sx.rect(x, y - TH / 2, TW, TH); sx.clip();
    sx.drawImage(im, (iw - sw) / 2, (ih - sh) / 2, sw, sh, x, y - TH / 2, TW, TH); sx.restore();
  }
  function drawScreen(t) {
    const g = sx.createRadialGradient(SW / 2, SH / 2, 40, SW / 2, SH / 2, SW * .72); g.addColorStop(0, '#ffd23c'); g.addColorStop(1, '#efab00');
    sx.fillStyle = g; sx.fillRect(0, 0, SW, SH);
    sx.font = FONT; sx.textBaseline = 'middle'; sx.fillStyle = '#17120a';
    rowsDef.forEach((R, r) => {
      const y = r * RH + RH / 2 + 3; let x = -((((R.ph + t * R.sp * R.dir) % R.w) + R.w) % R.w);
      while (x < SW) { for (const it of R.items) { if (x + it.w > 0 && x < SW) { if (it.t) sx.fillText(it.t, x, y); else thumb(it.im, x, y); } x += it.w + GAP; } }
    });
    sx.fillStyle = 'rgba(40,20,0,.08)'; for (let y = 0; y < SH; y += 4) sx.fillRect(0, y, SW, 1.6);
    const by = ((t * 140) % (SH + 260)) - 130, gb = sx.createLinearGradient(0, by - 70, 0, by + 70);
    gb.addColorStop(0, 'rgba(255,255,255,0)'); gb.addColorStop(.5, 'rgba(255,255,255,.12)'); gb.addColorStop(1, 'rgba(255,255,255,0)'); sx.fillStyle = gb; sx.fillRect(0, by - 70, SW, 140);
    const v = sx.createRadialGradient(SW / 2, SH / 2, SW * .28, SW / 2, SH / 2, SW * .74); v.addColorStop(0, 'rgba(70,35,0,0)'); v.addColorStop(1, 'rgba(70,35,0,.5)'); sx.fillStyle = v; sx.fillRect(0, 0, SW, SH);
  }

  /* ---- 时间线（秒） ---- */
  const T_DOLLY = 2.8, T_FILL = 4.7, T_SWAP = 5.3, T_DIS = 1.25;
  const ease = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x), smoother = (k) => { k = k < 0 ? 0 : k > 1 ? 1 : k; return k * k * k * (k * (k * 6 - 15) + 10); };
  let frozen = false, W0, H0, t = 0, last = 0, raf = 0, started = false, tv = null, ui = null, bg = null, cv = null, cx = null, cells = null, snap = null, swapped = false, fired = false;

  function buildTV() {
    const T = window.THREE; if (!T) return null;
    const gl = document.createElement('canvas'); gl.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483645;display:block';
    let rd; try { rd = new T.WebGLRenderer({ canvas: gl, antialias: true, alpha: true }); } catch (e) { return null; }
    root.appendChild(gl); rd.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); rd.setSize(W0, H0, false);
    rd.outputColorSpace = T.SRGBColorSpace; rd.toneMapping = T.ACESFilmicToneMapping; rd.toneMappingExposure = 1.0; rd.setClearColor(0x000000, 0);
    const scn = new T.Scene();
    /* 反光用的小房间：上面一块大柔光，左右两条灯，下面一条黄光（像屏幕照出来的） */
    const pm = new T.PMREMGenerator(rd), es = new T.Scene(); es.background = new T.Color(0x16161a);
    const lamp = (w, h, d, c, x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: c })); m.position.set(x, y, z); es.add(m); };
    lamp(9, .3, 5, 0xffffff, 0, 6, 1); lamp(.3, 5, 3, 0xcfd6e6, -7, 1.5, 3); lamp(.3, 4, 3, 0x8c93a3, 7, .5, 3); lamp(6, 1.2, .3, 0xffc200, 0, -1.5, 7);
    scn.environment = pm.fromScene(es, .03).texture;

    const rr = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
    const mat = (c, m, r) => new T.MeshStandardMaterial({ color: c, metalness: m, roughness: r });
    const add = (geo, m, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); g.add(o); return o; };
    const ext = (shape, d, bev) => new T.ExtrudeGeometry(shape, { depth: d, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 5, curveSegments: 18 });
    const g = new T.Group(); scn.add(g);
    const BW = 3.5, BH = 3.2, BD = 1.55, SWd = 2.52, SHd = 1.89, sy = BH / 2 - .3 - SHd / 2;
    const metal = mat(0x7d828b, .55, .34), dark = mat(0x2e3136, .45, .48), light = mat(0xc4c8ce, .7, .28);
    add(ext(rr(BW - .24, BH - .24, .32), BD, .12), metal, 0, 0, -BD - .12);
    /* 屏幕外圈：凸起的一圈金属 + 深色凹槽 */
    const lip = rr(SWd + .42, SHd + .42, .36); lip.holes.push(rr(SWd + .16, SHd + .16, .27));
    add(ext(lip, .03, .035), mat(0x6c7078, .7, .3), 0, sy, -.02);
    add(new T.ShapeGeometry(rr(SWd + .18, SHd + .18, .28), 18), dark, 0, sy, -.015);
    /* 鼓起来的 CRT 玻璃 */
    const sg = new T.PlaneGeometry(SWd, SHd, 40, 30), pa = sg.attributes.position;
    for (let i = 0; i < pa.count; i++) { const nx = pa.getX(i) / (SWd / 2), ny = pa.getY(i) / (SHd / 2); pa.setZ(i, .085 * (1 - .5 * nx * nx - .5 * ny * ny)); }
    sg.computeVertexNormals();
    const mk = document.createElement('canvas'); mk.width = 512; mk.height = 384; const mx = mk.getContext('2d'); mx.fillStyle = '#000'; mx.fillRect(0, 0, 512, 384); mx.fillStyle = '#fff'; mx.beginPath(); if (mx.roundRect) mx.roundRect(0, 0, 512, 384, 52); else mx.rect(0, 0, 512, 384); mx.fill();
    const mask = new T.CanvasTexture(mk);
    const tex = new T.CanvasTexture(sc); tex.colorSpace = T.SRGBColorSpace; tex.minFilter = T.LinearFilter; tex.generateMipmaps = false; tex.anisotropy = rd.capabilities.getMaxAnisotropy();
    add(sg, new T.MeshBasicMaterial({ map: tex, alphaMap: mask, transparent: true, toneMapped: false }), 0, sy, 0);
    const sh = document.createElement('canvas'); sh.width = 256; sh.height = 192; const shx = sh.getContext('2d'), sgr = shx.createLinearGradient(0, 0, 256, 192);
    sgr.addColorStop(0, 'rgba(255,255,255,.34)'); sgr.addColorStop(.32, 'rgba(255,255,255,.06)'); sgr.addColorStop(.5, 'rgba(255,255,255,0)'); shx.fillStyle = sgr; shx.fillRect(0, 0, 256, 192);
    add(sg.clone(), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sh), alphaMap: mask, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }), 0, sy, .006);
    /* 下面的控制条 */
    const py = sy - SHd / 2 - .42;
    add(ext(rr(BW - .5, .34, .1), .03, .02), dark, 0, py, 0);
    add(ext(rr(.34, .13, .06), .04, .015), light, -1.28, py, .05);
    add(ext(rr(.24, .11, .04), .03, .012), mat(0x3a3d43, .5, .4), -.72, py, .05);
    add(ext(rr(.84, .22, .05), .03, .012), mat(0x18191c, .4, .5), -.05, py, .05);
    [-.33, -.05, .23].forEach(x => add(ext(rr(.17, .08, .03), .02, .008), light, x, py, .09));
    add(ext(rr(.24, .11, .04), .03, .012), mat(0x3a3d43, .5, .4), .62, py, .05);
    const knob = (r, x, y, m, ring) => { const k = add(new T.CylinderGeometry(r, r * 1.04, .14, 48), m, x, y, .1); k.rotation.x = Math.PI / 2;
      const rg = add(new T.TorusGeometry(r * .62, r * .07, 10, 40), ring, x, y, .175); return k; };
    knob(.15, 1.02, py, mat(0xd6d9de, .9, .22), mat(0x9a9ea6, .9, .3));
    knob(.165, 1.42, py, new T.MeshPhysicalMaterial({ color: 0xFFC200, metalness: .1, roughness: .18, clearcoat: 1, clearcoatRoughness: .1, emissive: 0x3a2700 }), new T.MeshStandardMaterial({ color: 0xd99f00, roughness: .3 }));
    knob(.1, -1.3, py - .4, mat(0xc9ccd2, .9, .25), mat(0x8e929a, .9, .3));
    for (let i = 0; i < 4; i++) add(new T.BoxGeometry(2.35, .04, .02), mat(0x17181b, .3, .6), .28, py - .3 - i * .085, .005);
    [[-1.3, -.25], [1.3, -.25], [-1.3, -1.3], [1.3, -1.3]].forEach(p => add(new T.CylinderGeometry(.1, .12, .1, 24), mat(0x121214, .2, .8), p[0], -BH / 2 - .05, p[1]));
    /* 地上一圈影子 */
    const shd = document.createElement('canvas'); shd.width = shd.height = 128; const shc = shd.getContext('2d'), rg2 = shc.createRadialGradient(64, 64, 0, 64, 64, 64); rg2.addColorStop(0, 'rgba(0,0,0,.6)'); rg2.addColorStop(1, 'rgba(0,0,0,0)'); shc.fillStyle = rg2; shc.fillRect(0, 0, 128, 128);
    const so = new T.Mesh(new T.PlaneGeometry(5.6, 2.4), new T.MeshBasicMaterial({ map: new T.CanvasTexture(shd), transparent: true, depthWrite: false })); so.rotation.x = -Math.PI / 2; so.position.set(0, -BH / 2 - .1, -.8); scn.add(so);
    /* 灯 */
    scn.add(new T.AmbientLight(0xffffff, .45));
    const k1 = new T.DirectionalLight(0xffffff, 2.8); k1.position.set(-4, 6, 8); scn.add(k1);
    const k2 = new T.DirectionalLight(0xbfcbe6, 1.1); k2.position.set(6, 3, -5); scn.add(k2);
    const k3 = new T.PointLight(0xffc200, 2.2, 5, 1.6); k3.position.set(0, sy - .6, 1.2); scn.add(k3);

    const fov = 28, cam = new T.PerspectiveCamera(fov, W0 / H0, .05, 100), tn = Math.tan(fov * Math.PI / 360);
    const fitD = (hgt) => hgt / (2 * tn);
    const dStart = fitD(3.5 / .46), aspect = W0 / H0;
    const dFill = Math.min(SWd / (2 * tn * aspect), SHd / (2 * tn)) / 1.07 + .085;
    const P0 = new T.Vector3(1.6, 1.05, dStart + 1.2), P1 = new T.Vector3(0, .25, dStart), P2 = new T.Vector3(0, sy, dFill);
    const L0 = new T.Vector3(0, -.05, 0), L2 = new T.Vector3(0, sy, 0), tmp = new T.Vector3(), tl = new T.Vector3();
    const proj = (x, y) => { tmp.set(x, y, 0).project(cam); return [(tmp.x + 1) / 2 * W0, (1 - tmp.y) / 2 * H0]; };
    return {
      fill: { w: W0 * 1.07 },
      render() {
        drawScreen(t); tex.needsUpdate = true;
        const a = smoother(t / T_DOLLY), k = smoother((t - T_DOLLY) / (T_FILL - T_DOLLY));
        tmp.lerpVectors(P0, P1, a); cam.position.lerpVectors(tmp, P2, k); tl.lerpVectors(L0, L2, k); cam.lookAt(tl);
        g.rotation.y = .05 * Math.sin(t * .8) * (1 - k);
        rd.render(scn, cam);
        if (ui) { const top = proj(0, BH / 2 + .02), bot = proj(0, -BH / 2 - .12); ui.tp.style.top = (top[1] - 44) + 'px'; ui.cp.style.top = (bot[1] + 26) + 'px'; ui.el.style.opacity = t < .3 ? 0 : 1 - ease((t - T_DOLLY) / .5); }
      },
      dispose() { rd.dispose(); gl.remove(); }
    };
  }

  /* ---- 碎开：把铺满的屏幕切成小块，一块块往下掉 ---- */
  function swap() {
    if (swapped) return; swapped = true;
    drawScreen(t);
    const sw = W0 * 1.07, shh = sw * SH / SW;
    snap = document.createElement('canvas'); snap.width = W0; snap.height = H0; const s = snap.getContext('2d');
    s.fillStyle = '#efab00'; s.fillRect(0, 0, W0, H0); s.drawImage(sc, (W0 - sw) / 2, (H0 - shh) / 2, sw, shh);
    if (tv) { tv.dispose(); tv = null; }
    if (bg) { bg.remove(); bg = null; }
    if (ui) { ui.el.remove(); ui = null; }
    cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483647;display:block'; root.appendChild(cv);
    const dpr = Math.min(1.5, devicePixelRatio || 1); cv.width = W0 * dpr; cv.height = H0 * dpr; cx = cv.getContext('2d'); cx.scale(dpr, dpr);
    const C = 30, cols = Math.ceil(W0 / C), rows = Math.ceil(H0 / C), md = Math.hypot(W0, H0) / 2; cells = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = c * C, y = r * C, d = Math.hypot(x + C / 2 - W0 / 2, y + C / 2 - H0 / 2) / md;
      cells.push({ x, y, C, dl: d * .55 + Math.random() * .3, vx: (x - W0 / 2) / W0 * 120, rot: (Math.random() - .5) * 1.2 }); }
    swapAt = t; done(false); fired = true;
  }
  let swapAt = 0;
  function drawCells() {
    const e0 = t - swapAt; cx.clearRect(0, 0, W0, H0); let alive = 0;
    for (const c of cells) { const e = e0 - c.dl * T_DIS * .7; if (e > .45) continue; alive++;
      if (e <= 0) { cx.drawImage(snap, c.x, c.y, c.C, c.C, c.x, c.y, c.C, c.C); continue; }
      const p = e / .45; cx.save(); cx.globalAlpha = 1 - p; cx.translate(c.x + c.C / 2 + c.vx * p, c.y + c.C / 2 + p * p * 260); cx.rotate(c.rot * p); cx.scale(1 - p * .4, 1 - p * .4);
      cx.drawImage(snap, c.x, c.y, c.C, c.C, -c.C / 2, -c.C / 2, c.C, c.C); cx.restore(); }
    return alive;
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!started) { started = true; last = now; st.textContent = st.textContent.replace(/html::after\{[^}]*\}/, ''); }
    if (!frozen) t += Math.min(.1, (now - last) / 1000); last = now;
    if (!swapped && t < T_SWAP && tv) tv.render(); else swap();
    if (swapped) { const alive = drawCells(); if (t - swapAt > T_DIS && !alive) end(); }
  }
  function skip(e) { if (e) { e.stopPropagation(); e.preventDefault(); } if (!swapped) { t = Math.max(t, T_SWAP); swap(); } }
  function end() { cancelAnimationFrame(raf); if (cv) cv.remove(); removeEventListener('keydown', skip, true); removeEventListener('pointerdown', skip, true); if (!fired) done(false); document.dispatchEvent(new CustomEvent('eyeloader:done')); }
  function start() {
    W0 = innerWidth; H0 = innerHeight;
    (window.OPEN_IMGS || []).forEach(s => { const im = new Image(); im.src = s; thumbs.push(im); });
    buildRows();
    bg = document.createElement('div'); bg.className = 'op-bg'; root.appendChild(bg);
    tv = buildTV();
    if (!tv) { bg.remove(); done(true); st.remove(); return; }
    const el = document.createElement('div'); el.className = 'op-ui';
    el.innerHTML = '<div class="op-tp">QIEMAN ACADEMY · AIGC 视频课</div><div class="op-cp"><b>AI 是怎么学会拍视频的</b><span>LESSON 01 · 第一讲</span></div><i class="op-bc"></i><div class="op-sk">按任意键跳过</div>';
    root.appendChild(el); ui = { el, tp: el.querySelector('.op-tp'), cp: el.querySelector('.op-cp') };
    addEventListener('keydown', skip, true); addEventListener('pointerdown', skip, true);
    raf = requestAnimationFrame(frame);
  }
  window.EyeLoader = { skip, _seek(x, hold) { t = x; frozen = !!hold; last = performance.now(); } };
  let go = false; const once = () => { if (!go) { go = true; start(); } };
  const ready = () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(once);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
  setTimeout(once, 600);
})();
