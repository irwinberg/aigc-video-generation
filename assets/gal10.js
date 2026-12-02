/* 画廊 v10：看案例转场（curtain2）
   只有一个效果：黑底上写"看案例"，往下滚 / 按 →，整屏从黑色淡到画廊的墙色，然后自动进画廊。
   - 滚轮：跟着手指走（scrub），一松手就自己走完；在最开头往上滚 = 回上一页
   - → / 空格 / PageDown / Enter：直接播完整个淡入；播放中再按一次 = 立刻进画廊
   - 盖层挂在 #main 上（不在 1600×900 舞台里），所以整个窗口一起变色，不会留黑边 */
(function () {
  const V = window.VIZ;
  const WALL = '#17130f'; /* 和 gallery.js 的 WALL 保持一致 */
  V.curtain2 = (el, o, p, ctx) => {
    const n = (window.GAL || []).length;
    const host = document.getElementById('main') || el;
    const root = document.createElement('div'); root.className = 'cu10';
    root.innerHTML = `<div class="wash" style="background:${WALL}"></div>
      <div class="tx"><div class="k"><b>05</b><span>${o.kicker || '最后一部分'}</span></div>
        <h1>${o.title || '看案例'}</h1><p>${o.sub || (n ? n + ' 件 AI 作品，挂在一条走廊里' : '')}</p></div>
      <div class="hint">${o.hint || '向下滚动，走进画廊'}</div>`;
    host.appendChild(root);
    let pr = 0, raf = 0, playing = false, gone = false, dead = false, g = null, gT = 0, lastDir = 0;
    const apply = () => root.style.setProperty('--p', pr.toFixed(4));
    /* 翻页以后，这一次滚动剩下的惯性事件全部吃掉（停 0.3 秒才放开），免得上一页再被多翻一页、或者画廊一进来就自己走 */
    const swallow = () => {
      let t = 0; const off = () => removeEventListener('wheel', f, true);
      const f = (e) => { e.preventDefault(); e.stopImmediatePropagation(); clearTimeout(t); t = setTimeout(off, 300); };
      addEventListener('wheel', f, { capture: true, passive: false }); t = setTimeout(off, 300);
    };
    const finish = () => { if (gone || dead) return; gone = true; pr = 1; apply(); setTimeout(() => { if (!dead) { swallow(); ctx.next(); } }, 90); };
    const animTo = (t, msPerUnit) => {
      cancelAnimationFrame(raf); playing = t >= 1;
      const a = pr, t0 = performance.now(), dur = Math.max(1, Math.abs(t - a) * msPerUnit);
      const f = (now) => {
        const k = Math.min(1, (now - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        pr = a + (t - a) * e; apply();
        if (k < 1) raf = requestAnimationFrame(f); else { playing = false; if (t >= 1) finish(); }
      };
      raf = requestAnimationFrame(f);
    };
    const play = () => animTo(1, 1150);
    /* 一次手势（中间停顿不超过 0.24 秒）算一次 */
    const endGesture = () => {
      if (g && g.kind === 'scrub' && !gone && !dead) { if (lastDir > 0 && pr > .03) play(); else if (pr > 0) animTo(0, 600); }
      g = null;
    };
    const wheel = (d) => {
      if (gone || dead) return;
      clearTimeout(gT); gT = setTimeout(endGesture, 240);
      if (!g) g = { kind: d < 0 && pr <= 0 ? 'back' : 'scrub', acc: 0, fired: false };
      if (g.kind === 'back') { if (!g.fired) { g.acc += d; if (g.acc < -40) { g.fired = true; swallow(); ctx.prev(); } } return; }
      cancelAnimationFrame(raf); playing = false;
      pr = Math.max(0, Math.min(1, pr + d / 1000)); lastDir = d > 0 ? 1 : d < 0 ? -1 : lastDir; apply();
      if (pr >= 1) finish();
    };
    const key = (e) => {
      if (gone || dead || (e.target && e.target.tagName === 'INPUT') || document.querySelector('.ovl')) return;
      const k = e.key;
      if (k !== 'ArrowRight' && k !== ' ' && k !== 'PageDown' && k !== 'Enter') return;
      e.preventDefault(); e.stopImmediatePropagation();
      if (e.repeat) return;
      if (playing || pr >= 1) { cancelAnimationFrame(raf); finish(); } else play();
    };
    window.addEventListener('keydown', key, true);
    apply();
    return {
      steps: 0,
      show() { if (!gone) { cancelAnimationFrame(raf); playing = false; pr = 0; apply(); } },
      wheel,
      /* 测试用：直接把进度放到某个位置（0～1），不会自动翻页 */
      seek(v) { cancelAnimationFrame(raf); playing = false; pr = Math.max(0, Math.min(1, v)); apply(); },
      destroy() { dead = true; cancelAnimationFrame(raf); clearTimeout(gT); window.removeEventListener('keydown', key, true); root.remove(); }
    };
  };
})();
