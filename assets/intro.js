/* 00 讲师介绍：左边照片，右边名字 + 经历 + 头衔 + 自媒体账号，右侧二维码（还没给就显示占位框） */
(function () {
  const V = window.VIZ;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const QRI = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h7v7H3zM5 5v3h3V5zM14 3h7v7h-7zM16 5v3h3V5zM3 14h7v7H3zM5 16v3h3v-3z"/><path d="M14 14h3v3h-3zM18 14h3v2h-3zM14 18h2v3h-2zM17 17h2v2h-2zM19 19h2v2h-2zM17 20h1v1h-1z"/></svg>';
  V.intro = (el, o) => {
    let d = 0; const st = () => `style="--d:${(d++) * .09}s"`;
    el.innerHTML = `<div class="in12">
      <div class="ph" style="background-image:url('${encodeURI(o.photo)}')"></div>
      <div class="tx">
        <h1 class="a" ${st()}>${esc(o.name)}</h1>
        ${o.badge ? `<div class="bd a" ${st()}>${esc(o.badge)}</div>` : ''}
        <div class="past a" ${st()}><span class="lb">曾任</span>${o.past.map(p => `<div><b>${esc(p[0])}</b>${esc(p[1])}</div>`).join('')}</div>
        <div class="now">${o.now.map(t => `<div class="a" ${st()}>${esc(t)}</div>`).join('')}</div>
        <div class="so a" ${st()}>${o.social.map(s => `<span><img src="assets/img/logos/${s[0]}.png" alt=""><small>${esc(s[1])}</small>${esc(s[2])}</span>`).join('')}
          <span class="qb" title="鼠标移上来，显示二维码"><i class="qi">${QRI}</i>${esc(o.qrText || '扫码加我')}
            <div class="qp"><img src="${encodeURI(o.qr)}" alt="" onerror="this.outerHTML='<div class=&quot;q0&quot;>二维码<br>待放</div>'"><div class="t">${esc(o.qrText || '扫码加我')}</div></div></span></div>
      </div>
    </div>`;
    const qb = el.querySelector('.qb'); if (qb) qb.onclick = () => qb.classList.toggle('on');
    return { steps: 0, show() {} };
  };
})();
