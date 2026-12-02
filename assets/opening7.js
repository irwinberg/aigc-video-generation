/* 第一幕：一台灰色老电视，屏幕是一面会滚动的字墙。全程跟着鼠标滚动走（往回滚可以倒回去）：
   滚 → 镜头推进到屏幕铺满 → 屏幕碎成一颗颗小点 → 小点飞散、重新拼成一张由数字组成的画 → 再滚 → 数字散开，进入课件。
   键盘 ↓ / 空格也能往前，Esc 直接跳过。测试用：EyeLoader._seek(进度0~1, 冻结时间) */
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
  .op-hint{position:fixed;left:50%;bottom:9%;translate:-50% 0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;gap:10px;font:500 13px "PingFang SC",sans-serif;letter-spacing:.3em;color:rgba(255,236,190,.85);transition:opacity .6s;pointer-events:none}
  .op-hint i{width:24px;height:38px;border:2px solid rgba(255,236,190,.75);border-radius:13px;position:relative}
  .op-hint i b{position:absolute;left:50%;top:7px;width:4px;height:8px;margin-left:-2px;border-radius:2px;background:#FFC200;animation:opw 1.6s ease-in-out infinite}
  @keyframes opw{0%{transform:translateY(0);opacity:1}70%{transform:translateY(12px);opacity:0}100%{opacity:0}}
  .op-pc{position:fixed;inset:0;width:100%;height:100%;z-index:2147483646;display:none}
  .op-ui .op-cp,.op-ui .op-bc{display:none}`;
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
  /* 屏幕：先是满屏雪花，慢慢变清楚，出现"且曼学院 × 大冰的小屋" */
  const LQ = new Image(), LD = new Image(); LQ.src = window.OPEN_LOGO_QM || ''; LD.src = window.OPEN_LOGO_DB || '';
  const nzc = document.createElement('canvas'); nzc.width = 256; nzc.height = 192; const nzx = nzc.getContext('2d'), nzd = nzx.createImageData(256, 192);
  function snow() { const d = nzd.data; for (let i = 0; i < d.length; i += 4) { const v = Math.random() * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } nzx.putImageData(nzd, 0, 0); }
  function drawScreen(t) {
    const n = t < .6 ? 1 : Math.max(.06, 1 - Math.pow(Math.min(1, (t - .6) / 2.8), 1.3));   // 雪花浓度 1 → 0.06
    const g = sx.createRadialGradient(SW / 2, SH / 2, 40, SW / 2, SH / 2, SW * .72); g.addColorStop(0, '#2b2318'); g.addColorStop(1, '#0a0806');
    sx.fillStyle = g; sx.fillRect(0, 0, SW, SH);
    const a = Math.pow(1 - n, .7), jit = n > .25 ? (Math.random() - .5) * 70 * n : 0, cy = SH * .45;
    sx.save(); sx.globalAlpha = a; sx.translate(jit, 0);
    const gl = sx.createRadialGradient(SW / 2, cy, 20, SW / 2, cy, 430); gl.addColorStop(0, 'rgba(255,194,0,.22)'); gl.addColorStop(1, 'rgba(255,194,0,0)'); sx.fillStyle = gl; sx.fillRect(0, 0, SW, SH);
    const qw = 380, qh = LQ.naturalWidth ? qw * LQ.naturalHeight / LQ.naturalWidth : 245, dh = 330, dw = LD.naturalWidth ? dh * LD.naturalWidth / LD.naturalHeight : 350, gap = 84, x0 = (SW - qw - gap - dw) / 2;
    if (LQ.naturalWidth) sx.drawImage(LQ, x0, cy - qh / 2, qw, qh);
    sx.fillStyle = '#f3ead8'; sx.font = '200 96px "PingFang SC",sans-serif'; sx.textAlign = 'center'; sx.textBaseline = 'middle'; sx.fillText('×', x0 + qw + gap / 2, cy + 4);
    if (LD.naturalWidth) sx.drawImage(LD, x0 + qw + gap, cy - dh / 2, dw, dh);
    sx.fillStyle = 'rgba(243,234,216,.9)'; sx.font = '500 42px "PingFang SC",sans-serif'; sx.fillText('AIGC 视频课 · 第一讲', SW / 2, SH * .78);
    sx.restore(); sx.textAlign = 'left';
    snow(); sx.globalAlpha = Math.min(1, n * 1.05); sx.imageSmoothingEnabled = false; sx.drawImage(nzc, 0, 0, SW, SH); sx.imageSmoothingEnabled = true; sx.globalAlpha = 1;
    sx.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < SH; y += 4) sx.fillRect(0, y, SW, 1.6);
    const by = ((t * 140) % (SH + 260)) - 130, gb = sx.createLinearGradient(0, by - 70, 0, by + 70);
    gb.addColorStop(0, 'rgba(255,255,255,0)'); gb.addColorStop(.5, 'rgba(255,255,255,.07)'); gb.addColorStop(1, 'rgba(255,255,255,0)'); sx.fillStyle = gb; sx.fillRect(0, by - 70, SW, 140);
    const v = sx.createRadialGradient(SW / 2, SH / 2, SW * .28, SW / 2, SH / 2, SW * .74); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)'); sx.fillStyle = v; sx.fillRect(0, 0, SW, SH);
  }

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
    const dStart = fitD(3.5 / .46);
    const fillD = () => Math.min(SWd / (2 * tn * (W0 / H0)), SHd / (2 * tn)) / 1.07 + .085;
    const dFill = fillD();
    const P0 = new T.Vector3(1.6, 1.05, dStart + 1.2), P1 = new T.Vector3(0, .25, dStart), P2 = new T.Vector3(0, sy, dFill);
    const L0 = new T.Vector3(0, -.05, 0), L2 = new T.Vector3(0, sy, 0), tmp = new T.Vector3(), tl = new T.Vector3();
    const proj = (x, y) => { tmp.set(x, y, 0).project(cam); return [(tmp.x + 1) / 2 * W0, (1 - tmp.y) / 2 * H0]; };
    return {
      fill: { w: W0 * 1.07 },
      render() {
        drawScreen(t); tex.needsUpdate = true;
        const a = smoother(t / 2.4), k = smoother(P / P_FILL);
        tmp.lerpVectors(P0, P1, a); cam.position.lerpVectors(tmp, P2, k); tl.lerpVectors(L0, L2, k); cam.lookAt(tl);
        g.rotation.y = .05 * Math.sin(t * .8) * (1 - k);
        rd.render(scn, cam);
        if (ui) { const top = proj(0, BH / 2 + .02), bot = proj(0, -BH / 2 - .12); ui.tp.style.top = (top[1] - 44) + 'px'; ui.cp.style.top = (bot[1] + 26) + 'px'; ui.el.style.opacity = t < .3 ? 0 : 1 - ease(P / .08); }
      },
      show(v) { gl.style.display = v ? 'block' : 'none'; },
      resize() { rd.setSize(W0, H0, false); cam.aspect = W0 / H0; cam.updateProjectionMatrix(); P2.z = fillD(); },
      dispose() { rd.dispose(); gl.remove(); }
    };
  }

  /* ---- 进度：P 从 0 到 1，全部跟着滚动走 ---- */
  const P_FILL = .3, P_SWAP = .33, P_FORM = .7, P_HOLD = .84;
  const ease = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x), smoother = (k) => { k = k < 0 ? 0 : k > 1 ? 1 : k; return k * k * k * (k * (k * 6 - 15) + 10); };
  const clamp = (x) => x < 0 ? 0 : x > 1 ? 1 : x;
  let frozen = false, W0, H0, t = 0, last = 0, raf = 0, started = false, tv = null, ui = null, bg = null, fired = false, P = 0, PT = 0, hint = null;
  let pc = null, px = null, lay = null, lx = null, field = null, fx = null, snap = null, parts = null, atlas = null, pic = null, picReady = false, cols = 0, rows = 0;
  const CELL = 13, GLY = '1742359608';

  function push(d) { PT = clamp(PT + d); if (hint) hint.style.opacity = PT > .02 ? 0 : 1; }
  function onWheel(e) { e.preventDefault(); e.stopPropagation(); push((Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) / 1500); }
  function onKey(e) { const k = e.key; e.preventDefault(); e.stopPropagation();
    if (k === 'Escape') { PT = 1; P = Math.max(P, P_HOLD); }
    else if (k === 'ArrowUp' || k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') push(-.08); else push(.08); }
  function onDown(e) { e.preventDefault(); e.stopPropagation(); push(.08); }

  /* 粒子层：每个格子一颗粒子。起点 = 屏幕上的格子；中途飞散；终点 = 拼成画的某个格子（打乱对应） */
  function buildParts() {
    cols = Math.ceil(W0 / CELL); rows = Math.ceil(H0 / CELL);
    const n = cols * rows, tg = document.createElement('canvas'); tg.width = cols; tg.height = rows; const tx = tg.getContext('2d');
    // 画按"铺满"缩放取亮度（base64 图片，不会被浏览器拦）
    const iw = pic.naturalWidth, ih = pic.naturalHeight, s = Math.max(cols / iw, rows / ih);
    tx.drawImage(pic, (cols - iw * s) / 2, (rows - ih * s) / 2, iw * s, ih * s);
    const d = tx.getImageData(0, 0, cols, rows).data, lum = new Float32Array(n);
    for (let i = 0; i < n; i++) lum[i] = (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / 255;
    const so = Array.from(lum).sort((a, b) => a - b), lo = so[(n * .03) | 0], hi = so[(n * .985) | 0] || 1;   // 自动拉开明暗
    for (let i = 0; i < n; i++) lum[i] = Math.pow(Math.max(0, Math.min(1, (lum[i] - lo) / (hi - lo))), .75);
    const perm = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [perm[i], perm[j]] = [perm[j], perm[i]]; }
    parts = new Float32Array(n * 9);
    for (let i = 0; i < n; i++) {
      const sx = (i % cols) * CELL + CELL / 2, sy = ((i / cols) | 0) * CELL + CELL / 2, ti = perm[i], gx = (ti % cols) * CELL + CELL / 2, gy = ((ti / cols) | 0) * CELL + CELL / 2;
      const a = Math.atan2(sy - H0 / 2, sx - W0 / 2) + (Math.random() - .5) * 1.6, r = 140 + Math.random() * 520;
      const o = i * 9; parts[o] = sx; parts[o + 1] = sy; parts[o + 2] = sx + Math.cos(a) * r; parts[o + 3] = sy + Math.sin(a) * r * .7;
      parts[o + 4] = gx; parts[o + 5] = gy; parts[o + 6] = Math.pow(lum[ti], .9); parts[o + 7] = Math.random() * .28; parts[o + 8] = Math.random();
    }
    // 数字字模：白色，按"墨量"排好 10 个
    atlas = document.createElement('canvas'); atlas.width = CELL * 10; atlas.height = CELL; const ax = atlas.getContext('2d');
    ax.fillStyle = '#fff'; ax.font = `700 ${CELL}px "DM Mono",Menlo,monospace`; ax.textAlign = 'center'; ax.textBaseline = 'middle';
    for (let g = 0; g < 10; g++) ax.fillText(GLY[g], g * CELL + CELL / 2, CELL / 2 + 1);
  }
  function makeLayers() {
    pc = document.createElement('canvas'); pc.className = 'op-pc'; root.appendChild(pc);
    pc.width = W0; pc.height = H0; px = pc.getContext('2d');
    lay = document.createElement('canvas'); lay.width = W0; lay.height = H0; lx = lay.getContext('2d');
    field = document.createElement('canvas'); field.width = W0; field.height = H0; fx = field.getContext('2d');
    snap = document.createElement('canvas'); snap.width = W0; snap.height = H0;
  }
  function takeSnap() {
    drawScreen(t); const sw = W0 * 1.07, sh = sw * SH / SW, s = snap.getContext('2d');
    s.fillStyle = '#0a0806'; s.fillRect(0, 0, W0, H0); s.drawImage(sc, (W0 - sw) / 2, (H0 - sh) / 2, sw, sh);
  }
  const coverDraw = (c, im, a) => { const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, s = Math.max(W0 / iw, H0 / ih); c.globalAlpha = a; c.drawImage(im, (W0 - iw * s) / 2, (H0 - ih * s) / 2, iw * s, ih * s); c.globalAlpha = 1; };

  function drawParticles() {
    if (!parts) { px.clearRect(0, 0, W0, H0); px.drawImage(snap, 0, 0); return; }
    const e = clamp((P - P_SWAP) / (P_FORM - P_SWAP)), out = clamp((P - P_HOLD) / (1 - P_HOLD)), n = cols * rows, cx = W0 / 2, cy = H0 / 2;
    lx.clearRect(0, 0, W0, H0);
    for (let i = 0; i < n; i++) {
      const o = i * 9, l = clamp((e - parts[o + 7]) / .72); let x, y, a = 1, glyph = l > .55;
      if (l < .5) { const q = 1 - Math.pow(1 - l * 2, 3); x = parts[o] + (parts[o + 2] - parts[o]) * q; y = parts[o + 1] + (parts[o + 3] - parts[o + 1]) * q; }
      else { const q = smoother((l - .5) * 2); x = parts[o + 2] + (parts[o + 4] - parts[o + 2]) * q; y = parts[o + 3] + (parts[o + 5] - parts[o + 3]) * q; }
      const lum = parts[o + 6];
      if (glyph) a = lum < .12 ? lum * 1.2 : .12 + .88 * lum; else a = 1 - (1 - (.15 + .85 * lum)) * clamp((l - .3) / .25);
      if (out > 0) { const k = out * out; x += (x - cx) * k * 1.6; y += (y - cy) * k * 1.6 + k * 120 * parts[o + 8]; a *= 1 - out; }
      if (a < .03) continue;
      lx.globalAlpha = a;
      if (glyph) { let g = Math.min(9, (lum * 10) | 0); if (e >= 1 && parts[o + 8] < .015) g = (g + ((t * 6) | 0)) % 10; lx.drawImage(atlas, g * CELL, 0, CELL, CELL, x - CELL / 2, y - CELL / 2, CELL, CELL); }
      else { const sz = l < .5 ? CELL - 1 - l * 12 : 4 + (l - .5) * 8; lx.fillRect(x - sz / 2, y - sz / 2, sz, sz); }
    }
    lx.globalAlpha = 1;
    // 颜色：从屏幕（黄色字墙）慢慢换成那张画的颜色
    fx.globalCompositeOperation = 'source-over'; fx.clearRect(0, 0, W0, H0);
    const ce = smoother(clamp((e - .25) / .6));
    fx.drawImage(snap, 0, 0); if (picReady) { fx.filter = 'brightness(1.7) saturate(1.2)'; coverDraw(fx, pic, ce); fx.filter = 'none'; }
    fx.globalAlpha = .55 * (1 - ce); fx.fillStyle = '#fff4c8'; fx.fillRect(0, 0, W0, H0); fx.globalAlpha = 1;
    fx.globalCompositeOperation = 'destination-in'; fx.drawImage(lay, 0, 0); fx.globalCompositeOperation = 'source-over';
    px.clearRect(0, 0, W0, H0);
    const dev = clamp((P - (P_FORM + .03)) / .08) * (1 - out);       // 拼好之后，底下淡淡显出原图
    if (dev > 0 && picReady) coverDraw(px, pic, .32 * dev);
    px.drawImage(field, 0, 0);
    if (bg) bg.style.opacity = 1 - out;
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!started) { started = true; last = now; st.textContent = st.textContent.replace(/html::after\{[^}]*\}/, ''); }
    const dt = Math.min(.1, (now - last) / 1000); last = now; if (!frozen) t += dt;
    if (!frozen) P += (PT - P) * Math.min(1, dt * 5);
    if (hint) hint.style.opacity = P > .02 ? 0 : 1;
    if (P < P_SWAP) { if (tv) { tv.show(true); tv.render(); } if (pc) pc.style.display = 'none'; snapDone = false; }
    else {
      if (!snapDone) { takeSnap(); snapDone = true; }
      if (tv) tv.show(false); if (ui) ui.el.style.opacity = 0; pc.style.display = 'block'; drawParticles();
      if (!fired && P > P_HOLD + .03) { fired = true; done(false); }
      if (P > .992 && PT >= 1) end();
    }
  }
  let snapDone = false;
  function end() {
    cancelAnimationFrame(raf); if (tv) { tv.dispose(); tv = null; } [pc, bg, ui && ui.el, hint].forEach(x => x && x.remove());
    removeEventListener('wheel', onWheel, true); removeEventListener('keydown', onKey, true); removeEventListener('pointerdown', onDown, true); removeEventListener('resize', onResize);
    if (!fired) done(false); document.dispatchEvent(new CustomEvent('eyeloader:done'));
  }
  function skip() { PT = 1; P = 1; end(); }
  /* 窗口大小一变：电视的镜头比例、粒子画布都跟着重算，不会被拉扁 */
  function onResize() {
    W0 = innerWidth; H0 = innerHeight; if (tv && tv.resize) tv.resize();
    if (pc) [pc, lay, field, snap].forEach(c => { c.width = W0; c.height = H0; });
    if (picReady) buildParts(); snapDone = false;
  }
  function start() {
    W0 = innerWidth; H0 = innerHeight;
    (window.OPEN_IMGS || []).forEach(s => { const im = new Image(); im.src = s; thumbs.push(im); });
    buildRows();
    bg = document.createElement('div'); bg.className = 'op-bg'; root.appendChild(bg);
    tv = buildTV();
    if (!tv) { bg.remove(); done(true); st.remove(); return; }
    const el = document.createElement('div'); el.className = 'op-ui';
    el.innerHTML = '<div class="op-tp">QIEMAN ACADEMY × 大冰的小屋 · AIGC 视频课</div><div class="op-cp"><b>AI 是怎么学会拍视频的</b><span>LESSON 01 · 第一讲</span></div><i class="op-bc"></i>';
    root.appendChild(el); ui = { el, tp: el.querySelector('.op-tp'), cp: el.querySelector('.op-cp') };
    makeLayers();
    pic = new Image(); pic.onload = () => { picReady = true; buildParts(); }; pic.src = window.OPEN_PIC || (window.OPEN_IMGS || [])[0] || '';
    addEventListener('wheel', onWheel, { capture: true, passive: false }); addEventListener('keydown', onKey, true); addEventListener('pointerdown', onDown, true); addEventListener('resize', onResize);
    raf = requestAnimationFrame(frame);
  }
  window.EyeLoader = { skip, _seek(p, hold) { P = PT = p; frozen = !!hold; last = performance.now(); } };
  let go = false; const once = () => { if (!go) { go = true; start(); } };
  const ready = () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(once);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
  setTimeout(once, 600);
})();
