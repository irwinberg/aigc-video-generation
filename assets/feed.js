/* 看案例：在课件右侧一条一条看（像刷抖音）。往下滚一下 / 按 → = 下一条，自动从头播放、带声音；右边列表可以直接点。
   数据 = window.GAL（assets/gallery-data.js），视频文件在 视频/06_参考片/AIGC视频案例/。 */
(function () {
  const V = window.VIZ, $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const url = (p) => encodeURI(p || '').replace(/#/g, '%23');
  const pad = (i) => String(i).padStart(2, '0');

  V.feed = (el, o, p, ctx) => {
    const G = window.GAL || [], n = G.length;
    if (!n) { el.innerHTML = '<div class="fd12"><div class="none">还没有案例视频</div></div>'; return { steps: 0, show() {} }; }
    el.innerHTML = `<div class="fd12">
      <div class="stage">${G.map((g, i) => `<div class="it" data-i="${i}"><video src="${url(g.video)}" poster="${url(g.file)}" controls playsinline preload="none"></video></div>`).join('')}
        <button class="snd" hidden>点一下，打开声音</button></div>
      <aside class="info"><div class="no"><b></b><i>/</i>${pad(n)}</div><h2></h2><div class="au"></div>
        <ol class="ls">${G.map((g, i) => `<li data-i="${i}"><i style="background-image:url('${url(g.file)}')"></i><span>${esc(g.title)}</span></li>`).join('')}</ol>
        <div class="tip">往下滚一下，换下一条</div></aside></div>`;
    const its = $$(el, '.it'), vs = $$(el, '.it video'), lis = $$(el, '.ls li'), snd = $(el, '.snd');
    let cur = -1, step = 0;
    const play = (v) => {
      v.muted = false; snd.hidden = true;
      const pr = v.play();
      if (pr) pr.catch((e) => {   // 只有浏览器不让带声音自动播时，才先静音播、出「打开声音」按钮；被切走打断的不管
        if (e && e.name === 'NotAllowedError' && vs[cur] === v) { v.muted = true; v.play().catch(() => {}); snd.hidden = false; } });
    };
    snd.onclick = () => { const v = vs[cur]; if (v) { v.muted = false; v.play().catch(() => {}); } snd.hidden = true; };
    const set = (k) => {
      step = k; if (k === cur) return; cur = k;
      its.forEach((it, i) => { it.classList.toggle('on', i === k); it.classList.toggle('up', i < k); });
      lis.forEach((li, i) => li.classList.toggle('on', i === k));
      vs.forEach((v, i) => { if (i !== k) v.pause(); if ((i === k || i === k + 1) && v.preload !== 'auto') { v.preload = 'auto'; v.load(); } });
      const g = G[k];
      $(el, '.no b').textContent = pad(k + 1); $(el, 'h2').textContent = g.title;
      $(el, '.au').innerHTML = `${esc(g.author)}${g.cat ? `<em>${esc(g.cat)}</em>` : ''}`;
      $(el, '.tip').textContent = k < n - 1 ? '往下滚一下，换下一条' : '最后一条了，再滚一下进入下一页';
      const v = vs[k]; v.currentTime = 0; play(v);
      const li = lis[k]; if (li && li.scrollIntoView) li.scrollIntoView({ block: 'nearest' });
    };
    /* 点右边列表：直接跳到那一条（跟 → 一样走课件的步数） */
    lis.forEach(li => li.onclick = () => { let d = +li.dataset.i - step; while (d > 0) { ctx.next(); d--; } while (d < 0) { ctx.prev(); d++; } });
    return { steps: n - 1, show(k) { set(Math.min(k, n - 1)); }, destroy() { vs.forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); }); } };
  };
})();
