/* 案例 2 / 3：一步一步做（cflow）。左边是全部步骤，按 → 走到下一步；右边是这一步要做的事、要复制的话、要下载的文件 */
(() => {
  const V = window.VIZ = window.VIZ || {};
  const $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const url = (p) => encodeURI(p).replace(/#/g, '%23');
  const copy = (t) => (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : Promise.reject())
    .catch(() => { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.parentNode.removeChild(a); });

  V.cflow = (el, o, p, ctx) => {
    const S = o.steps || [];
    const rail = '<ol class="cf14-rail">' + S.map((s, i) => '<li data-i="' + i + '"><b>' + (i + 1) + '</b><span>' + esc(s.t) + '</span></li>').join('') + '</ol>';
    const card = (s, i) => {
      const cps = [].concat(s.copy || []).filter(c => c && c.text);
      const dls = [].concat(s.dl || []).filter(d => d && d.src);
      return '<div class="cf14-card" data-i="' + i + '">' +
        '<div class="cf14-h"><i>第 ' + (i + 1) + ' 步</i><h3>' + esc(s.t) + '</h3></div>' +
        '<ol class="cf14-do">' + (s.d || []).map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>' +
        (dls.length ? '<div class="cf14-dl">' + dls.map(d => '<a href="' + url(d.src) + '" download="' + esc(d.name) + '"><em>下载</em>' + esc(d.name) + '</a>').join('') + '</div>' : '') +
        cps.map((c, j) => '<div class="cf14-cp"><div class="hd"><b>' + esc(c.label || '复制这段') + '</b><button data-j="' + j + '">复制</button></div><pre>' + esc(c.text) + '</pre></div>').join('') +
        (s.tip ? '<div class="cf14-tip">' + esc(s.tip) + '</div>' : '') +
        '</div>';
    };
    el.innerHTML = '<div class="cf14">' + rail + '<div class="cf14-body">' + S.map(card).join('') + '</div></div>';
    $$(el, '.cf14-card').forEach((cd, i) => {
      const cps = [].concat(S[i].copy || []).filter(c => c && c.text);
      $$(cd, '.cf14-cp button').forEach(b => b.onclick = () => copy(cps[+b.dataset.j].text).then(() => {
        b.textContent = '已复制 ✓'; b.classList.add('ok'); setTimeout(() => { b.textContent = '复制'; b.classList.remove('ok'); }, 1600); }));
      $$(cd, 'pre').forEach(x => x.addEventListener('wheel', (e) => { if (x.scrollHeight > x.clientHeight + 2) e.stopPropagation(); }, { passive: true }));
      cd.addEventListener('wheel', (e) => {
        if (cd.scrollHeight <= cd.clientHeight + 2) return;
        const down = e.deltaY > 0;
        if ((down && cd.scrollTop + cd.clientHeight < cd.scrollHeight - 2) || (!down && cd.scrollTop > 0)) e.stopPropagation();
      }, { passive: true });
    });
    let cur = 0;
    const set = (k) => {
      cur = Math.max(0, Math.min(S.length - 1, k));
      $$(el, '.cf14-rail li').forEach((li, i) => { li.classList.toggle('cur', i === cur); li.classList.toggle('past', i < cur); });
      $$(el, '.cf14-card').forEach((cd, i) => cd.classList.toggle('on', i === cur));
    };
    /* 点左边的步骤：直接跳过去（走课件的步数，← → 还能接着用） */
    $$(el, '.cf14-rail li').forEach(li => li.onclick = () => { let d = +li.dataset.i - cur; while (d > 0) { ctx.next(); d--; } while (d < 0) { ctx.prev(); d++; } });
    return { steps: Math.max(0, S.length - 1), show(k) { set(k); } };
  };
})();
