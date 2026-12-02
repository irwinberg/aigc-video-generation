/* 开场：字符拼成的机器眼。睁眼 → 张望 → 眨眼 → 推近 → 瞳孔变星 → 星光 → 碎成像素，露出封面 */
(function () {
  const root = document.documentElement, done = (stat) => { root.classList.add('eye-loaded'); if (stat) root.classList.add('eye-static'); };
  const h = location.hash, skipAll = (h && h !== '#p1') || /noloader/.test(location.search) || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (skipAll) { done(true); return; }
  const BG = '#0c0907', AC = [255, 194, 0], CR = [243, 234, 216], B = [12, 9, 7];
  const st = document.createElement('style'); st.textContent = 'html::after{content:"";position:fixed;inset:0;background:#0c0907;z-index:2147483646;pointer-events:none}';
  document.head.appendChild(st);
  const RAMP = " .`-':,_^=;><+!rc*/z?sLTv)J7(|Fi{C}fI31tlu[neoZ5Yxjya]2ESwqkP6h9d4VpOGbUAKXHm8RD#$Bg0MNWQ%&@", NC = RAMP.length;
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const ramp = (stops) => Array.from({ length: 16 }, (_, i) => { const p = i / 15 * (stops.length - 1), k = Math.min(stops.length - 2, Math.floor(p)); return mix(stops[k], stops[k + 1], p - k); });
  const deep = mix(AC, B, .8), W = [255, 255, 255];
  const COL = ramp([deep, mix(AC, [0, 0, 0], .38), AC, mix(AC, W, .5), W]).concat(ramp([deep, mix(CR, B, .62), CR, W]));
  const CW = 8, CH = 12, T_EYE = 6.235, T_DIS = 1.3;
  let cv, cx, atlas, dpr, cols, rows, W0, H0, cells, sparks, raf, t = 0, last = 0, fired = false, started = false;
  const ease = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x), seg = (a, b) => ease((t - a) / (b - a));
  function build() {
    dpr = Math.min(1.5, devicePixelRatio || 1); W0 = innerWidth; H0 = innerHeight;
    cv.width = W0 * dpr; cv.height = H0 * dpr; cols = Math.ceil(W0 / CW); rows = Math.ceil(H0 / CH);
    atlas = document.createElement('canvas'); atlas.width = NC * CW * dpr; atlas.height = 32 * CH * dpr;
    const a = atlas.getContext('2d'); a.scale(dpr, dpr); a.font = '600 11px ui-monospace,Menlo,Consolas,monospace'; a.textAlign = 'center'; a.textBaseline = 'middle';
    for (let r = 0; r < 32; r++) { a.fillStyle = `rgb(${COL[r]})`; for (let c = 1; c < NC; c++) a.fillText(RAMP[c], c * CW + CW / 2, r * CH + CH / 2 + .5); }
    cells = new Float32Array(cols * rows * 4);
    for (let i = 0; i < cols * rows; i++) { const row = Math.floor(i / cols); cells[i * 4] = Math.random() * .33 + row / rows * .12; cells[i * 4 + 1] = Math.random() < .55 ? .03 + Math.random() * .1 : 0; cells[i * 4 + 2] = Math.random(); }
    sparks = Array.from({ length: 13 }, (_, i) => { const an = i * 2.4 + 1, rd = .18 + ((i * 37) % 10) / 10 * .3; return { x: W0 * (.5 + Math.cos(an) * rd * 1.25), y: H0 * (.5 + Math.sin(an) * rd), s: 16 + ((i * 53) % 30), b: 5.2 + i * .06, cream: i % 3 === 0 }; });
    sparks.push({ x: W0 / 2, y: H0 / 2, s: 0, b: 0 });
    const md = Math.hypot(W0, H0) * .32;
    for (let i = 0; i < cols * rows; i++) { const x = (i % cols) * CW, y = Math.floor(i / cols) * CH; let d = 1e9; for (const s of sparks) d = Math.min(d, Math.hypot(x - s.x, y - s.y)); cells[i * 4 + 3] = Math.min(1, d / md) * .72 + cells[i * 4 + 2] * .22; }
  }
  function shade(x, y, s) { // 返回 [色带 0 橙 1 米, 亮度]
    const d = Math.hypot(x, y);
    if (d > 1.08) { if (Math.abs(d - 1.24) < .013 && ((Math.atan2(y, x) * 14) % 2 + 2) % 2 < 1.2) return [1, .3]; return null; }
    if (d > 1) return [1, .78];
    const ra = .66;
    if (d > ra + .13) return [1, .5 - y * .14 + (Math.abs(d - .9) < .012 ? .25 : 0)];
    if (d > ra + .05) return [0, .72];
    if (d > ra) return [1, .1];
    const lim = s.open * ra;
    if (Math.abs(y) > lim) { const e = Math.abs(y) - lim; if (e < .028) return [1, .95]; if (Math.abs(Math.abs(y) - .5) < .03) return [0, .62]; return [1, .44 - y * .1]; }
    const ix = x - s.gx * .2, iy = y - s.gy * .13, di = Math.hypot(ix, iy);
    if (s.m > 0) { const q = Math.pow(Math.pow(Math.abs(ix), .58) + Math.pow(Math.abs(iy), .58), 1 / .58); if (q < .2 + .36 * s.m) return [0, .62 + .38 * (1 - q / (.56)) * s.m + .1]; }
    if (s.m < 1) {
      const k = 1 - s.m;
      if (Math.hypot(ix + .06, iy + .06) < .035) return [1, k];
      if (di < .14) return [1, .03];
      if (di < .36) return [0, (.5 + .38 * Math.abs(Math.sin(Math.atan2(iy, ix) * 12)) * (1 - (di - .14) / .5)) * k];
      if (di < .395) return [0, .95 * k];
    }
    return [1, .07 + (Math.abs(d - .6) < .02 ? .1 : 0)];
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!started) { started = true; last = now; st.remove(); }
    t += Math.min(.25, (now - last) / 1000); last = now;
    const s = { open: seg(.6, 1.5) * (1 - (seg(3.5, 3.66) - seg(3.7, 3.9))), m: seg(4.5, 5.3) };
    s.gx = -seg(1.6, 2.1) + 2 * seg(2.3, 2.9) - seg(3.0, 3.4); s.gy = .5 * seg(1.6, 2.1) - .9 * seg(2.3, 2.9) + .4 * seg(3.0, 3.4);
    const z = 1 + 5.5 * Math.pow(seg(4.0, 5.4), 2), R = Math.min(W0, H0) * .42 * z, td = t - T_EYE, dis = td > 0;
    const fk = Math.floor(t * 12);
    cx.setTransform(1, 0, 0, 1, 0, 0);
    if (dis) cx.clearRect(0, 0, cv.width, cv.height); else { cx.fillStyle = BG; cx.fillRect(0, 0, cv.width, cv.height); }
    let alive = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = r * cols + c, o = i * 4;
      let fall = 0, al = 1;
      if (dis) { const e = td - cells[o + 3] * T_DIS * .78; if (e > .3) continue; alive++; if (e > 0) { fall = e * e * 420; al = 1 - e / .3; } else { cx.globalAlpha = 1; cx.fillStyle = BG; cx.fillRect(c * CW * dpr, r * CH * dpr, CW * dpr + 1, CH * dpr + 1); } }
      const sh = shade((c * CW + 4 - W0 / 2) / R, (r * CH + 6 - H0 / 2) / R, s);
      let rampId, b;
      if (sh) { rampId = sh[0]; b = sh[1]; } else if (cells[o + 1]) { rampId = 1; b = cells[o + 1]; } else continue;
      b += (((i * 2654435761 + fk * 40503) >>> 0) % 1000 / 1000 - .5) * .16; if (r & 1) b *= .84;
      b = b < 0 ? 0 : b > 1 ? 1 : b;
      const ci = Math.round(b * (NC - 1)); if (!ci) continue;
      const fa = Math.min(1, Math.max(0, (t - cells[o]) / .15));
      cx.globalAlpha = fa * (.3 + .7 * b) * al;
      cx.drawImage(atlas, ci * CW * dpr, (rampId * 16 + Math.min(15, Math.round(b * 15))) * CH * dpr, CW * dpr, CH * dpr, c * CW * dpr, (r * CH + fall) * dpr, CW * dpr, CH * dpr);
    }
    if (t > 5.2 && td < .5) { cx.textAlign = 'center'; cx.textBaseline = 'middle';
      for (const k of sparks) { if (!k.s || t < k.b) continue; const g = ease((t - k.b) / .35), tw = .65 + .35 * Math.sin(t * 9 + k.x); cx.globalAlpha = g * tw * (dis ? Math.max(0, 1 - td / .5) : 1); cx.fillStyle = k.cream ? '#f3ead8' : '#FFD24D'; cx.font = `${k.s * g * dpr}px system-ui,"Segoe UI Symbol",sans-serif`; cx.fillText('✦', k.x * dpr, k.y * dpr); } }
    cx.globalAlpha = 1;
    if (tv && t < T_ZEND) tv.render(); else swap();
    if (dis && !fired && td > T_DIS * .25) { fired = true; done(false); }
    if (dis && td > T_DIS && !alive) end();
  }

  /* ---- 3D 电视机：眼睛在屏幕里，镜头推进到屏幕铺满，停住，再进入封面 ---- */
  const T_ZIN = 3.7, T_ZEND = 5.9; let tv = null, swapped = false;
  function buildTV() {
    const T = window.THREE; if (!T) return null;
    const gl = document.createElement('canvas'); gl.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483647;display:block';
    let rd; try { rd = new T.WebGLRenderer({ canvas: gl, antialias: true }); } catch (e) { return null; }
    root.appendChild(gl); rd.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); rd.setSize(W0, H0, false); rd.outputColorSpace = T.SRGBColorSpace;
    const sc = new T.Scene(); sc.background = new T.Color(0x0c0907); sc.fog = new T.Fog(0x0c0907, 14, 34);
    const fov = 40, cam = new T.PerspectiveCamera(fov, W0 / H0, .05, 100);
    const Hs = 2, Ws = Hs * W0 / H0, bz = .3, pn = .8, dp = 1.5;
    const rr = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
    const std = (c, ro) => new T.MeshStandardMaterial({ color: c, roughness: ro == null ? .55 : ro, metalness: .05 });
    const g = new T.Group(); sc.add(g);
    const bw = Ws + bz * 2 + pn, bh = Hs + bz * 2, bx = pn / 2;
    const body = new T.Mesh(new T.ExtrudeGeometry(rr(bw, bh, .3), { depth: dp, bevelEnabled: true, bevelSize: .07, bevelThickness: .07, bevelSegments: 5, curveSegments: 16 }), std(0xFFC200, .5));
    body.position.set(bx, 0, -dp - .07); g.add(body);
    const bez = new T.Mesh(new T.ShapeGeometry(rr(Ws + .22, Hs + .22, .14), 16), std(0x14100c, .8)); bez.position.z = .012; g.add(bez);
    const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.minFilter = T.LinearFilter; tex.generateMipmaps = false;
    const scr = new T.Mesh(new T.PlaneGeometry(Ws, Hs), new T.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.position.z = .03; g.add(scr);
    const px = Ws / 2 + bz + pn / 2 - .08;
    [[.52, .2], [.02, .15]].forEach(k => { const m = new T.Mesh(new T.CylinderGeometry(k[1], k[1], .14, 40), std(0xf3ead8, .4)); m.rotation.x = Math.PI / 2; m.position.set(px, k[0], .07); g.add(m); const d = new T.Mesh(new T.BoxGeometry(.03, k[1] * .9, .02), std(0x14100c)); d.position.set(px, k[0] + k[1] * .35, .15); g.add(d); });
    for (let i = 0; i < 6; i++) { const m = new T.Mesh(new T.BoxGeometry(.42, .035, .03), std(0x14100c, .9)); m.position.set(px, -.42 - i * .09, .01); g.add(m); }
    [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(k => { const m = new T.Mesh(new T.CylinderGeometry(.06, .035, .55, 16), std(0x5a4326, .7)); m.position.set(bx + k[0] * (bw / 2 - .5), -bh / 2 - .3, -dp / 2 + k[1] * (dp / 2 - .25)); m.rotation.z = k[0] * -.22; m.rotation.x = k[1] * .18; g.add(m); });
    [-1, 1].forEach(k => { const a = new T.Mesh(new T.CylinderGeometry(.014, .014, 1.5, 8), std(0xf3ead8, .3)); a.position.set(bx + k * .45, bh / 2 + .68, -dp / 2); a.rotation.z = k * -.55; g.add(a); const b = new T.Mesh(new T.SphereGeometry(.05, 16, 12), std(0xf3ead8, .3)); b.position.set(bx + k * .85, bh / 2 + 1.32, -dp / 2); g.add(b); });
    const base = new T.Mesh(new T.CylinderGeometry(.12, .16, .12, 24), std(0x14100c)); base.position.set(bx, bh / 2 + .05, -dp / 2); g.add(base);
    const fl = new T.Mesh(new T.PlaneGeometry(80, 80), std(0x120e0a, 1)); fl.rotation.x = -Math.PI / 2; fl.position.y = -bh / 2 - .58; sc.add(fl);
    const gc = document.createElement('canvas'); gc.width = gc.height = 256; const gx = gc.getContext('2d'), gr = gx.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(255,194,0,.22)'); gr.addColorStop(1, 'rgba(255,194,0,0)'); gx.fillStyle = gr; gx.fillRect(0, 0, 256, 256);
    const glow = new T.Mesh(new T.PlaneGeometry(14, 9), new T.MeshBasicMaterial({ map: new T.CanvasTexture(gc), transparent: true, depthWrite: false })); glow.rotation.x = -Math.PI / 2; glow.position.set(bx, -bh / 2 - .57, 1.2); sc.add(glow);
    sc.add(new T.AmbientLight(0xffffff, .75)); const dl = new T.DirectionalLight(0xfff2d6, 2.1); dl.position.set(5, 7, 9); sc.add(dl); const d2 = new T.DirectionalLight(0xffd27a, .7); d2.position.set(-7, 2, 4); sc.add(d2);
    const endZ = .03 + (Hs / 2) / Math.tan(fov * Math.PI / 360);
    const P = (th, rad, y) => new T.Vector3(bx + rad * Math.sin(th), y, rad * Math.cos(th));
    const c0 = new T.Vector3(bx, .1, -.4), cEnd = new T.Vector3(0, 0, .03), pEnd = new T.Vector3(0, 0, endZ);
    return { render() {
        tex.needsUpdate = true;
        const a = Math.min(1, t / T_ZIN), th = (30 - 16 * ease(a)) * Math.PI / 180, p1 = P(th, 8.6 - 1.2 * ease(a), 1.5 - .4 * ease(a));
        let k = (t - T_ZIN) / (T_ZEND - T_ZIN); k = k < 0 ? 0 : k > 1 ? 1 : k; k = k * k * k * (k * (k * 6 - 15) + 10);
        cam.position.lerpVectors(p1, pEnd, k); cam.lookAt(new T.Vector3().lerpVectors(c0, cEnd, k)); rd.render(sc, cam);
      }, dispose() { rd.dispose(); gl.remove(); } };
  }
  function swap() { if (swapped) return; swapped = true; if (tv) { tv.dispose(); tv = null; } cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483647;display:block'; root.appendChild(cv); }
  function skip(e) { if (e) { e.stopPropagation(); e.preventDefault(); } if (t < T_EYE) t = T_EYE; swap(); }
  function end() { cancelAnimationFrame(raf); cv.remove(); removeEventListener('keydown', skip, true); removeEventListener('pointerdown', skip, true); if (!fired) done(false); document.dispatchEvent(new CustomEvent('eyeloader:done')); }
  function start() { cv = document.createElement('canvas'); cx = cv.getContext('2d'); build(); tv = buildTV(); if (!tv) swap(); addEventListener('keydown', skip, true); addEventListener('pointerdown', skip, true); raf = requestAnimationFrame(frame); }
  window.EyeLoader = { skip, _seek(x) { t = x; last = performance.now(); } };
  let go = false; const once = () => { if (!go) { go = true; start(); } };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(once); setTimeout(once, 300);
})();
