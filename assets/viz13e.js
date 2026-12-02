/* v13e：三年演进页（左视频，右四个年份，播到哪年亮哪年，点一下跳过去） */
(function () {
  const V = window.VIZ, $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const bgi = (s) => `background-image:url('${s}')`;
  V.evo13 = (el, o) => {
    el.innerHTML = `<div class="e13"><video src="${o.src}" controls playsinline preload="metadata"></video>
      <div class="e13l">${o.years.map(y => `<div class="e13r" data-t="${y.t}"><i style="${bgi(y.img)}"></i><b>${y.y}</b><span>${y.d}</span></div>`).join('')}</div></div>`;
    const v = $(el, 'video'), rs = $$(el, '.e13r');
    const mark = () => { let k = -1; rs.forEach((r, i) => { if (v.currentTime >= +r.dataset.t - .2) k = i; }); rs.forEach((r, i) => r.classList.toggle('on', i === k)); };
    v.addEventListener('timeupdate', mark);
    rs.forEach(r => r.onclick = () => { v.currentTime = +r.dataset.t; v.play().catch(() => {}); });
    return { steps: 1, show(k) { if (k >= 1) v.play().catch(() => {}); else { v.pause(); rs.forEach(r => r.classList.remove('on')); } }, destroy() { v.pause(); } };
  };
})();
