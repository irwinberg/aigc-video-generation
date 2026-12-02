(function () {
  const PAGES = window.PAGES, PARTS = window.PARTS, VIZ = window.VIZ;
  const app = document.getElementById('app'), main = document.getElementById('main');
  const stage = document.getElementById('stage'), toc = document.getElementById('toc');
  let cur = 0, step = 0, inst = null, lock = false;
  const OFF = PAGES[0] && PAGES[0].cover ? 0 : 1;   // 有封面时，封面算第 00 页
  const no = (part) => String(PARTS.indexOf(part)).padStart(2, '0');
  const STAR = '<svg viewBox="0 0 46 46"><path fill="currentColor" d="M23 0C24.6 13.8 32.2 21.4 46 23C32.2 24.6 24.6 32.2 23 46C21.4 32.2 13.8 24.6 0 23C13.8 21.4 21.4 13.8 23 0Z"/></svg>';
  function fit() {
    const s = Math.min(main.clientWidth / 1600, main.clientHeight / 900);
    stage.style.transform = `translate(-50%,-50%) scale(${s})`;
  }
  function buildTOC() {
    let h = `<a class="toc-logo" title="回到第一幕"><img src="assets/img/logo-qm.png" alt="且曼学院"><i>×</i><img class="dbx" src="assets/img/logo-dbxw.png" alt="大冰的小屋"></a><div class="toc-kick">AIGC 视频生成</div>`;
    PARTS.forEach(part => {
      const first = PAGES.findIndex(p => p.part === part.id);
      h += `<div class="toc-part" data-go="${first}" data-part="${part.id}"><span class="no">${no(part)}</span>${part.name}</div>`;
      const secs = [];
      PAGES.forEach((p, i) => { if (p.part === part.id && !secs.find(s => s.name === p.sec)) secs.push({ name: p.sec, i }); });
      secs.forEach(s => { h += `<div class="toc-sec" data-go="${s.i}" data-p="${part.id}" data-sec="${part.id}|${s.name}">${s.name}</div>`; });
    });
    toc.innerHTML = h;
    toc.querySelector('.toc-logo').onclick = () => { location.hash = '#p1'; location.reload(); };
    toc.querySelectorAll('[data-go]').forEach(el => el.onclick = () => render(+el.dataset.go, 0));
  }
  function markTOC() {
    const p = PAGES[cur];
    toc.querySelectorAll('.toc-part').forEach(el => el.classList.toggle('cur', el.dataset.part === p.part));
    toc.querySelectorAll('.toc-sec').forEach(el => {
      el.classList.toggle('open', el.dataset.p === p.part);
      el.classList.toggle('cur', el.dataset.sec === p.part + '|' + p.sec);
    });
  }
  const mask = (t) => `<span class="mask"><span>${t}</span></span>`;
  function railHTML(r) {
    if (!r) return '';
    const S = window[r[0]];
    return `<div class="rail">${S.map((s, i) => (i ? '<em></em>' : '') + `<span class="${i === r[1] ? 'cur' : i < r[1] ? 'past' : ''}">${s.ch}</span>`).join('')}</div>`;
  }
  function render(i, s) {
    if (i < 0 || i >= PAGES.length) return;
    if (inst && inst.destroy) inst.destroy();
    /* 离开这一页：停掉这一页所有视频的下载和播放，下一页的视频才能马上加载 */
    stage.querySelectorAll('video,audio').forEach(v => { try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {} });
    cur = i;
    const p = PAGES[i], part = PARTS.find(x => x.id === p.part);
    app.classList.toggle('full', !!p.full);
    fit();
    const bot = `<div class="bot"><div class="foot">${p.foot ? `<b>专业叫法</b><span>${p.foot}</span>` : ''}</div>
      <div class="dots"></div><div class="pno">${String(i + OFF).padStart(2, '0')} / ${PAGES.length - 1 + OFF}</div>
      <button class="arr" data-a="prev">←</button><button class="arr" data-a="next">→</button></div>`;
    if (p.full) stage.innerHTML = `<div class="page bare"><div class="viz"></div></div>`;
    else if (p.bare) stage.innerHTML = `<div class="page bare"><div class="viz"></div>${bot}</div>`;
    else stage.innerHTML = `<div class="page">
        <div class="top"><div class="kicker"><b>${no(part)}</b>${part.name}<i>/</i>${p.sec}</div>${railHTML(p.rail)}</div>
        <h1>${mask(p.title)}</h1>${p.sub ? `<p class="sub">${mask(p.sub)}</p>` : ''}
        <div class="viz"></div>${bot}</div>`;
    const a1 = stage.querySelector('[data-a=prev]'), a2 = stage.querySelector('[data-a=next]');
    if (a1) { a1.onclick = prev; a2.onclick = next; }
    const fn = VIZ[p.viz] || VIZ.none;
    inst = fn(stage.querySelector('.viz'), p.opts || {}, p, { next, prev }) || { steps: 0, show() {} };
    step = s === 'end' ? (inst.steps || 0) : (s || 0);
    inst.show(step, true);
    dots(); markTOC();
    document.getElementById('notes-body').textContent = p.notes || '（这页没有备注）';
    history.replaceState(null, '', '#p' + (i + 1));
  }
  function dots() {
    const d = stage.querySelector('.dots'); if (!d) return;
    const n = inst.steps || 0;
    d.innerHTML = n ? Array.from({ length: n }, (_, k) => `<i class="${k < step ? 'on' : ''}"></i>`).join('') : '';
  }
  function next() { if (step < (inst.steps || 0)) { step++; inst.show(step); dots(); } else render(cur + 1, 0); }
  function prev() { if (step > 0) { step--; inst.show(step); dots(); } else render(cur - 1, 'end'); }
  function throttle(fn) { if (lock) return; lock = true; fn(); setTimeout(() => lock = false, 350); }
  /* Cmd/Ctrl + 加号：收起左边目录，右边课件变大；Cmd/Ctrl + 减号 或 0：目录回来。不再放大整个网页 */
  const zoomToc = (big) => { app.classList.toggle('hide-toc', big); fit(); };
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && ['=', '+', '-', '_', '0'].includes(e.key)) { e.preventDefault(); zoomToc(e.key === '=' || e.key === '+'); return; }
    if (e.target.tagName === 'INPUT' || document.querySelector('.ovl')) return;
    const k = e.key;
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') { e.preventDefault(); prev(); }
    /* 逐字稿开关改成 P，在 notes13.js 里 */
    else if (k === 't' || k === 'T') { app.classList.toggle('hide-toc'); fit(); }
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
    else if (k === 'Home') render(0, 0); else if (k === 'End') render(PAGES.length - 1, 0);
  });
  /* 滚轮 / 触控板：往下滚（或往左划）= 下一步。一次手势只走一步，停 0.26 秒再算下一次 */
  let wAcc = 0, wLock = false, wTimer = 0;
  main.addEventListener('wheel', e => {
    if (document.querySelector('.ovl')) return;
    e.preventDefault();
    if (e.ctrlKey) { if (Math.abs(e.deltaY) > 2) zoomToc(e.deltaY < 0); return; }   // 触控板捏合
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (inst && inst.wheel) { inst.wheel(d); return; }
    clearTimeout(wTimer); wTimer = setTimeout(() => { wLock = false; wAcc = 0; }, 260);
    if (wLock) return;
    wAcc += d;
    if (wAcc > 40) { wLock = true; next(); } else if (wAcc < -40) { wLock = true; prev(); }
  }, { passive: false });
  window.addEventListener('resize', fit);
  buildTOC();
  const m = location.hash.match(/#p(\d+)/);
  render(m ? Math.min(PAGES.length, +m[1]) - 1 : 0, 0);
  window.DECK = { render, next, prev, get cur() { return cur; } };
})();
