/* 三个案例：给学员下载 / 复制的东西。
   数据在 data/kits.js，由 tools/build_kits.py 扫描 案例资料/ 生成（双击「更新案例资料.command」）。
   图片 = 能下载的图；.txt / .md = 带「复制」按钮的提示词；其他文件（skill、压缩包……）= 下载按钮。 */
(function () {
  const V = window.VIZ, $ = (r, s) => r.querySelector(s), $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const url = (p) => encodeURI(p).replace(/#/g, '%23');
  const copy = (t) => (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : Promise.reject())
    .catch(() => { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); });
  const head = (t) => { const m = String(t).match(/^(案例[一二三四五六七八九十\d]+)[\s·:：_-]*(.*)$/); return m ? [m[1], m[2]] : ['', t]; };

  const card = (c) => {
    const empty = !c.images.length && !c.texts.length && !c.files.length;
    return (c.desc ? `<p class="kt-desc">${esc(c.desc)}</p>` : '') +
      (empty ? `<div class="kt-none">素材整理中，课前补上<small>老师：把文件放进 案例资料/${esc(c.title)}/，再双击「更新案例资料.command」</small></div>` : '') +
      (c.images.length ? `<section><h3>图片<small>点「下载」，存到自己电脑</small></h3><div class="kt-imgs">${c.images.map(m => `<figure><a href="${url(m.src)}" target="_blank" title="点开看原图"><img src="${url(m.thumb || m.src)}" alt="" loading="lazy"></a><figcaption><span>${esc(m.name)}</span><a class="dl" href="${url(m.src)}" download="${esc(m.name)}">下载</a></figcaption></figure>`).join('')}</div></section>` : '') +
      (c.texts.length ? `<section><h3>提示词<small>点「复制」，再去 LibTV 里粘贴</small></h3>${c.texts.map((t, j) => `<div class="kt-txt"><div class="hd"><b>${esc(t.name)}</b><button class="cp" data-t="${j}">复制</button></div><pre>${esc(t.text)}</pre></div>`).join('')}</section>` : '') +
      (c.files.length ? `<section><h3>文件<small>点「下载」</small></h3>${c.files.map(f => `<div class="kt-file"><i>${esc((f.name.split('.').pop() || '').toUpperCase().slice(0, 5))}</i><span>${esc(f.name)}</span><small>${esc(f.size || '')}</small><a class="dl" href="${url(f.src)}" download="${esc(f.name)}">下载</a></div>`).join('')}</section>` : '');
  };
  const bindCopy = (body, c) => $$(body, '.cp').forEach(b => b.onclick = () => copy(c.texts[+b.dataset.t].text).then(() => {
    b.textContent = '已复制 ✓'; b.classList.add('ok'); setTimeout(() => { b.textContent = '复制'; b.classList.remove('ok'); }, 1600); }));
  /* 滚轮：内容长就先往下滚；滚到底了，下一次手势再翻页 */
  const wheeler = (body, go) => { let acc = 0, lock = false, tm = 0;
    return (d) => { clearTimeout(tm); tm = setTimeout(() => { lock = false; acc = 0; }, 260);
      const canDown = body.scrollTop + body.clientHeight < body.scrollHeight - 2, canUp = body.scrollTop > 0;
      if ((d > 0 && canDown) || (d < 0 && canUp)) { body.scrollTop += d; lock = true; acc = 0; return; }
      if (lock) return; acc += d; if (acc > 40) { lock = true; go(1); } else if (acc < -40) { lock = true; go(-1); } }; };

  /* 案例 1 / 2 / 3 各一页：o.only = 案例资料/ 下面第几个文件夹 */
  V.kit1 = (el, o, p, ctx) => {
    const c = (window.KITS || [])[o.only] || { title: '', desc: '', images: [], texts: [], files: [] };
    el.innerHTML = `<div class="kt12 one"><div class="kt-body">${card(c)}</div></div>`;
    const body = $(el, '.kt-body'); bindCopy(body, c);
    const w = wheeler(body, (d) => d > 0 ? ctx.next() : ctx.prev());
    return { steps: 0, show() {}, wheel: w };
  };

  V.kits = (el, o, p, ctx) => {
    const K = window.KITS || [], n = K.length;
    if (!n) {
      el.innerHTML = `<div class="kt12"><div class="kt-none">还没有案例资料<small>在 04 课件/案例资料/ 里建文件夹、放东西，再双击「更新案例资料.command」</small></div></div>`;
      return { steps: 0, show() {} };
    }
    el.innerHTML = `<div class="kt12"><div class="kt-tabs">${K.map((c, i) => { const [a, b] = head(c.title); return `<button data-i="${i}">${a ? `<b>${esc(a)}</b>` : ''}${esc(b)}</button>`; }).join('')}</div><div class="kt-body"></div></div>`;
    const body = $(el, '.kt-body'), tabs = $$(el, '.kt-tabs button');
    let cur = -1, step = 0;
    const set = (k) => {
      step = k; if (k === cur) return; cur = k;
      tabs.forEach((b, i) => b.classList.toggle('on', i === k));
      body.innerHTML = card(K[k]); body.scrollTop = 0;
      bindCopy(body, K[k]);
    };
    /* 点上面的标签：直接换到那个案例（跟 → 一样走课件的步数） */
    tabs.forEach(b => b.onclick = () => { const i = +b.dataset.i; let d = i - step; while (d > 0) { ctx.next(); d--; } while (d < 0) { ctx.prev(); d++; } });
    /* 滚轮：内容长就先往下滚；滚到底了，下一次手势再换下一个 */
    let acc = 0, lock = false, tm = 0;
    return {
      steps: n - 1,
      show(k) { set(Math.min(k, n - 1)); },
      wheel(d) {
        clearTimeout(tm); tm = setTimeout(() => { lock = false; acc = 0; }, 260);
        const canDown = body.scrollTop + body.clientHeight < body.scrollHeight - 2, canUp = body.scrollTop > 0;
        if ((d > 0 && canDown) || (d < 0 && canUp)) { body.scrollTop += d; lock = true; acc = 0; return; }
        if (lock) return; acc += d;
        if (acc > 40) { lock = true; ctx.next(); } else if (acc < -40) { lock = true; ctx.prev(); }
      }
    };
  };
})();
