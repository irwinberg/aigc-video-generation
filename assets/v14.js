/* v14（2026-12-03）：图片能直接复制粘贴；案例 2 / 3 的「下载」和「照着做」一屏放下，不用往下滚 */
(() => {
  const V = window.VIZ = window.VIZ || {};
  const $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const url = (p) => encodeURI(p).replace(/#/g, '%23');
  const isImg = (s) => /\.(jpe?g|png|webp|gif)$/i.test(String(s || ''));
  const copyText = (t) => (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : Promise.reject())
    .catch(() => { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); });

  /* ---------- 复制图片：点一下，到 LibTV 里 ⌘V / Ctrl+V 就能贴 ---------- */
  const DATA = {}, WAIT = {};
  window.__CI = (src, d) => { DATA[src] = d; (WAIT[src] || []).forEach(f => f(d)); delete WAIT[src]; };
  const dataURL = (src) => new Promise((res, rej) => {
    if (location.protocol !== 'file:') return res(src);                 // 网页版：同源图片，直接用
    if (DATA[src]) return res(DATA[src]);
    const f = (window.COPYIMG || {})[src]; if (!f) return rej(new Error('这张图还没有副本，双击「更新案例资料.command」'));
    (WAIT[src] = WAIT[src] || []).push(res);
    if (WAIT[src].length === 1) { const s = document.createElement('script'); s.src = f; s.onerror = () => rej(new Error('副本没找到')); document.head.appendChild(s); }
  });
  const pngBlob = (src) => dataURL(src).then(u => new Promise((res, rej) => {
    const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext('2d').drawImage(im, 0, 0); c.toBlob(b => b ? res(b) : rej(new Error('转换失败')), 'image/png'); };
    im.onerror = () => rej(new Error('图片打不开')); im.src = u;
  }));
  window.copyImage = (src, btn) => {
    const old = btn ? btn.textContent : '';
    const done = (ok, why) => { if (!btn) return; btn.textContent = ok ? '已复制 ✓' : '没复制上'; btn.classList.toggle('ok', ok); btn.title = why || ''; setTimeout(() => { btn.textContent = old; btn.classList.remove('ok'); }, 1800); };
    try {
      navigator.clipboard.write([new ClipboardItem({ 'image/png': pngBlob(src) })]).then(() => done(true), e => done(false, e && e.message));
    } catch (e) { done(false, e && e.message); }
  };
  const cpBtn = (src, cls) => `<button class="${cls || 'ci14'}" data-src="${esc(src)}" title="复制这张图，到 LibTV 里直接粘贴">复制</button>`;
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-src].ci14'); if (b) { e.preventDefault(); e.stopPropagation(); window.copyImage(b.dataset.src, b); } }, true);

  /* ---------- 看全文：弹出一层，Esc / 点外面关掉 ---------- */
  const modal = (title, text) => {
    const m = document.createElement('div'); m.className = 'ovl md14';
    m.innerHTML = `<div class="bx"><div class="hd"><b>${esc(title)}</b><span><button class="cp">复制</button><button class="x">✕</button></span></div><pre>${esc(text)}</pre></div>`;
    document.body.appendChild(m);
    const close = () => { m.remove(); removeEventListener('keydown', k, true); };
    const k = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    addEventListener('keydown', k, true);
    m.onclick = (e) => { if (e.target === m) close(); };
    $(m, '.x').onclick = close;
    const cp = $(m, '.cp'); cp.onclick = () => copyText(text).then(() => { cp.textContent = '已复制 ✓'; setTimeout(() => cp.textContent = '复制', 1600); });
  };

  /* ---------- 案例 1：图片下面加「复制」 ---------- */
  const cstep0 = V.cstep;
  if (cstep0) V.cstep = (el, o, p, ctx) => {
    const r = cstep0(el, o, p, ctx);
    const fc = $(el, '.md figcaption'), dl = fc && $(fc, '.dl');
    if (dl && o.img) { dl.textContent = '下载'; dl.insertAdjacentHTML('afterend', cpBtn(o.img)); }
    return r;
  };

  /* ---------- 案例 2 / 3 第 0 步：一屏放下（文件 · 照片 · 提示词），不滚动 ---------- */
  V.kit1 = (el, o) => {
    const c = (window.KITS || [])[o.only] || { desc: '', images: [], texts: [], files: [] };
    const ext = (n) => (String(n).split('.').pop() || '').toUpperCase().slice(0, 4);
    const short = (n) => String(n).replace(/\.[^.]+$/, '').replace(/（[^）]*）/g, '');
    const hint = (n) => { const m = String(n).match(/（([^）]*)）/); return m ? m[1] : ''; };
    el.innerHTML = `<div class="k14">${c.desc ? `<p class="k14-desc">${esc(c.desc)}</p>` : ''}
      <div class="k14-g">
        <section class="k14-im"><h3><i>1</i>照片<small>点「复制」直接贴进 LibTV，或者「下载」存下来</small></h3>
          <div class="k14-ims n${c.images.length}">${c.images.map(m => `<figure><a href="${url(m.src)}" target="_blank"><img src="${url(m.thumb || m.src)}" alt=""></a><figcaption><span title="${esc(m.name)}">${esc(short(m.name))}</span><a class="dl" href="${url(m.src)}" download="${esc(m.name)}">下载</a>${cpBtn(m.src)}</figcaption></figure>`).join('')}</div></section>
        <div class="k14-rt">
          <section class="k14-fl"><h3><i>2</i>文件<small>点「下载」</small></h3>${c.files.map(f => `<a class="k14-f" href="${url(f.src)}" download="${esc(f.name)}"><i>${esc(ext(f.name))}</i><span><b>${esc(short(f.name))}</b><small>${esc(hint(f.name) || f.size || '')}</small></span><em>下载</em></a>`).join('')}</section>
          <section class="k14-tx"><h3><i>3</i>提示词<small>下一页每一步都会再给一次</small></h3>${c.texts.map((t, j) => `<div class="k14-t"><span><b>${esc(short(t.name))}</b><small>${esc(t.text.replace(/\s+/g, ' ').slice(0, 40))}…</small></span><button class="v" data-j="${j}">看</button><button class="c" data-j="${j}">复制</button></div>`).join('')}</section>
        </div>
      </div></div>`;
    $$(el, '.k14-t .c').forEach(b => b.onclick = () => copyText(c.texts[+b.dataset.j].text).then(() => { b.textContent = '已复制 ✓'; b.classList.add('ok'); setTimeout(() => { b.textContent = '复制'; b.classList.remove('ok'); }, 1600); }));
    $$(el, '.k14-t .v').forEach(b => b.onclick = () => { const t = c.texts[+b.dataset.j]; modal(short(t.name), t.text); });
    return { steps: 0, show() {} };
  };

  /* ---------- 案例 2 / 3 照着做：有提示词的步骤，左边做什么、右边提示词，一屏放下 ---------- */
  const cflow0 = V.cflow;
  if (cflow0) V.cflow = (el, o, p, ctx) => {
    const r = cflow0(el, o, p, ctx);
    $$(el, '.cf14-card').forEach(cd => {
      $$(cd, '.cf14-dl a').forEach(a => { const s = decodeURI(a.getAttribute('href') || '').replace(/%23/g, '#'); if (isImg(s)) { const w = document.createElement('span'); w.className = 'cf14-pr'; a.replaceWith(w); w.appendChild(a); w.insertAdjacentHTML('beforeend', cpBtn(s, 'ci14 cf')); } });
      const cps = $$(cd, '.cf14-cp');
      if (!cps.length) return;
      const L = document.createElement('div'), R = document.createElement('div'); L.className = 'cf14-l'; R.className = 'cf14-r';
      Array.from(cd.children).forEach(ch => (ch.classList.contains('cf14-cp') ? R : L).appendChild(ch));
      cd.appendChild(L); cd.appendChild(R); cd.classList.add('two');
    });
    return r;
  };
})();

/* 17 镜头（v14 重做）：片场——大冰站在中间，摄影机沿轨道绕他一圈；右边三块监视器：正面 / 侧面 / 背面，人还是那个人 */
(() => {
  const V = window.VIZ;
  V.cam13 = (el, o) => {
    const M = o.mons || [];
    const ties = Array.from({ length: 36 }, (_, i) => { const a = i / 36 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      return `<line x1="${310 + 262 * c}" y1="${170 + 92 * s}" x2="${310 + 298 * c}" y2="${170 + 112 * s}"/>`; }).join('');
    el.innerHTML = `<div class="cm14">
      <div class="cm14-l">
        <div class="cm14-c old r" data-k="1"><small>以前 · 用文字说</small><q>${o.old[0]}</q><em>✗ ${o.old[1]}</em></div>
        <div class="cm14-c new r" data-k="2"><small>现在 · 直接给路线</small><b>${o.now[0]}</b><div class="cm14-bt">${o.now[1].map(x => `<span>${x}</span>`).join('')}</div></div>
      </div>
      <div class="cm14-st r" data-k="2">
        <svg viewBox="0 0 620 340" class="trk"><defs><radialGradient id="cm14g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="rgba(255,200,90,.28)"/><stop offset="1" stop-color="rgba(255,200,90,0)"/></radialGradient></defs>
          <ellipse cx="310" cy="170" rx="300" ry="125" fill="url(#cm14g)"/>
          <g class="ti">${ties}</g><ellipse cx="310" cy="170" rx="268" ry="96" class="rl"/><ellipse cx="310" cy="170" rx="292" ry="108" class="rl"/></svg>
        <i class="cone"></i><img class="man" src="${o.man}"><img class="cam" src="${o.cam}">
      </div>
      <div class="cm14-m r" data-k="3"><small>绕一圈，拍到的</small>${M.map(m => `<figure><div><img src="${m[1]}"><i>REC</i></div><figcaption>${m[0]}</figcaption></figure>`).join('')}</div>
      ${o.foot ? `<div class="c13ft r" data-k="3">${o.foot}</div>` : ''}
    </div>`;
    const st = el.querySelector('.cm14-st'), cam = el.querySelector('.cam');
    let raf = 0, t0 = performance.now();
    const tick = (now) => {
      const w = st.clientWidth, h = st.clientHeight;
      const a = ((now - t0) / 9000) * Math.PI * 2 + Math.PI / 2;   // 从正前方开始，9 秒一圈
      const sx = w / 620, sy = h / 340, x = (310 + 280 * Math.cos(a)) * sx, y = (170 + 102 * Math.sin(a)) * sy;
      const k = 0.62 + 0.38 * (Math.sin(a) + 1) / 2;                  // 远小近大
      const flip = Math.cos(a) < 0 ? -1 : 1;                           // 镜头始终朝着人
      cam.style.transform = `translate(${x}px,${y}px) translate(-50%,-78%) scale(${k * flip},${k})`;
      cam.style.zIndex = Math.sin(a) > 0 ? 4 : 1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const show = (s) => el.querySelectorAll('[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= s));
    return { steps: 3, show, destroy() { cancelAnimationFrame(raf); } };
  };
})();
