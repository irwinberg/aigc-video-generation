/* 自己的案例：展示 / 拆解 / 制作步骤（cshow / cbreak / cstep），三个案例共用 */
(() => {
  const V = window.VIZ = window.VIZ || {};
  const $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rv = (root) => (k) => $$(root, '[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= k));
  const copy = (t) => (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : Promise.reject())
    .catch(() => { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); });
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  /* ① 案例展示：左边大屏放成片（有声音），右边按镜头列出来，点一下跳过去 */
  V.cshow = (el, o) => {
    el.innerHTML = `<div class="cs13${o.vertical ? ' vt' : ''}${o.shots.length > 5 ? ' many' : ''}"><div class="scr"><video src="${encodeURI(o.video)}" playsinline preload="auto" poster="${encodeURI(o.poster || '')}"></video>
        <button class="pl" title="播放 / 暂停"><i></i></button><div class="bar"><i></i></div></div>
      <div class="side"><div class="meta">${(o.meta || []).map(m => `<div><b>${esc(m[0])}</b><span>${esc(m[1])}</span></div>`).join('')}</div>
        <div class="shots">${o.shots.map((s, i) => `<button class="sh" data-t="${s.t}"><img src="${encodeURI(s.img)}"><span><b>${String(i + 1).padStart(2, '0')} · ${esc(s.name)}</b><em>${esc(s.line || '')}</em></span><i>${fmt(s.t)}</i></button>`).join('')}</div></div></div>`;
    const v = $(el, 'video'), bt = $(el, '.pl'), bar = $(el, '.bar i'), sh = $$(el, '.sh');
    const sync = () => {
      el.firstChild.classList.toggle('playing', !v.paused);
      bar.style.width = (v.duration ? v.currentTime / v.duration * 100 : 0) + '%';
      let cur = 0; sh.forEach((b, i) => { if (v.currentTime + 0.05 >= +b.dataset.t) cur = i; }); sh.forEach((b, i) => b.classList.toggle('cur', i === cur));
    };
    const toggle = () => { if (v.paused) v.play().catch(() => {}); else v.pause(); };
    bt.onclick = toggle; v.onclick = toggle;
    $(el, '.bar').onclick = (e) => { const r = e.currentTarget.getBoundingClientRect(); if (v.duration) v.currentTime = (e.clientX - r.left) / r.width * v.duration; };
    sh.forEach(b => b.onclick = () => { v.currentTime = +b.dataset.t; v.play().catch(() => {}); });
    ['timeupdate', 'play', 'pause', 'ended', 'seeked'].forEach(ev => v.addEventListener(ev, sync));
    return { steps: 1, show(k) { if (k >= 1) { v.play().catch(() => {}); } else { v.pause(); } sync(); }, destroy() { v.pause(); } };
  };

  /* ② 案例拆解：几张卡片，每张一个截图 + 一句做法，按 → 一张一张出来 */
  V.cbreak = (el, o) => {
    el.innerHTML = `<div class="cb13 n${o.items.length}">${o.items.map((it, i) => `<div class="cd r" data-k="${i + 1}"><div class="im"><img src="${encodeURI(it.img)}" style="object-position:${it.pos || 'center'}"><b>${i + 1}</b></div>
      <div class="tx"><div class="t">${it.t}</div><div class="d">${esc(it.d)}</div></div></div>`).join('')}</div>`;
    return { steps: o.items.length, show: rv(el) };
  };

  /* ③ 制作步骤：顶上一排步骤；左边是这一步的图 / 视频，右边是提示词（分块显示，一键复制）
     ask: 倒推页，右边是"看图回答"的问题，按 → 一条一条出来 */
  const blocks = (txt) => String(txt).trim().split(/\n+/).map(l => { const m = l.match(/^【(.+?)】\s*(.*)$/); return m ? [m[1], m[2]] : ['', l]; });
  V.cstep = (el, o) => {
    const nav = `<div class="nv13">${o.nav.map((s, i) => `<div class="${i + 1 === o.n ? 'cur' : i + 1 < o.n ? 'past' : ''}"><b>${i + 1}</b>${esc(s)}</div>`).join('')}</div>`;
    const media = o.video
      ? `<video src="${encodeURI(o.video)}" playsinline loop preload="auto" poster="${encodeURI(o.img || '')}"></video><button class="pl" title="播放 / 暂停（有声音）"><i></i></button>`
      : `<img src="${encodeURI(o.img)}">`;
    const dl = o.img && !o.video ? `<a class="dl" href="${encodeURI(o.img)}" download>下载这张图</a>` : '';
    let right;
    if (o.ask) right = `<div class="pc ask"><div class="hd13"><b>${esc(o.askTitle || '看图，回答这几个问题')}</b></div>
        <div class="qs">${o.ask.map((q, i) => `<div class="q r" data-k="${i + 1}"><i>${esc(q[0])}</i><span>${esc(q[1])}</span></div>`).join('')}</div></div>`;
    else right = `<div class="pc"><div class="hd13"><b>${esc(o.label || '提示词')}</b><button class="cp">复制提示词</button></div>
        <div class="bl">${blocks(o.prompt).map(b => `<div class="ln">${b[0] ? `<i>${esc(b[0])}</i>` : ''}<span>${esc(b[1])}</span></div>`).join('')}</div></div>`;
    el.innerHTML = `<div class="ct13">${nav}<div class="bd"><figure class="md ${o.video ? 'vid' : ''}">${media}<figcaption>${esc(o.cap || '')}${dl}</figcaption></figure>${right}</div></div>`;
    const cp = $(el, '.cp'); if (cp) cp.onclick = () => copy(String(o.prompt).trim()).then(() => { cp.textContent = '已复制 ✓'; cp.classList.add('ok'); setTimeout(() => { cp.textContent = '复制提示词'; cp.classList.remove('ok'); }, 1600); });
    const bl = $(el, '.bl, .qs'); if (bl) bl.addEventListener('wheel', (e) => { if (bl.scrollHeight > bl.clientHeight + 2) e.stopPropagation(); }, { passive: true });
    const v = $(el, 'video');
    if (v) { const b = $(el, '.md .pl'); const t = () => { if (v.paused) v.play().catch(() => {}); else v.pause(); }; b.onclick = t; v.onclick = t;
      ['play', 'pause'].forEach(ev => v.addEventListener(ev, () => $(el, '.md').classList.toggle('playing', !v.paused))); }
    const steps = o.ask ? o.ask.length : 0, base = rv(el);
    return { steps, show(k) { base(k); }, destroy() { if (v) v.pause(); } };
  };
})();
