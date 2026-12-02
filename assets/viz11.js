/* v11 组件：什么是 AI（AI = 人工 + 智能）、认猫（以前的电脑 vs AI，上下两行） */
(function () {
  const V = window.VIZ, $$ = (r, s) => Array.from(r.querySelectorAll(s));
  const rv = (root) => (k) => $$(root, '[data-k]').forEach(e => e.classList.toggle('on', +e.dataset.k <= k));
  const bgi = (s) => `background-image:url('${s}')`;

  /* 什么是 AI：和第 2 页"AI × 视频"同一种大字等式。按 → 资料像河一样流过来（人工），再按 → 流进机器人（智能） */
  V.whatai5 = (el, o) => {
    const tile = (d) => d.t ? `<i class="a12tx">${d.t}</i>` : `<i class="${d.v ? 'a12vd' : ''}" style="${bgi(d.img)}"></i>`;
    const half = Math.ceil(o.data.length / 2), rows = [o.data.slice(0, half), o.data.slice(half)];
    const row = (list, i) => `<div class="a12row a12row${i}"><div class="a12trk">${list.concat(list).map(tile).join('')}</div></div>`;
    el.innerHTML = `<div class="a12">
      <div class="a12eq"><b class="a12ai">AI</b><i>=</i><b class="a12w" data-w="1">人工</b><i>+</i><b class="a12w" data-w="2">智能</b></div>
      <div class="a12band"><div class="a12riv">${rows.map(row).join('')}</div><div class="a12bot"><i class="a12gl"></i><img src="${o.robot}"></div></div>
      <div class="a12qs"><div class="a12q r" data-k="1"><span>人工</span>人给它海量的数据</div><div class="a12q r" data-k="2"><span>智能</span>它从数据里自己学会本事</div></div></div>`;
    const root = el.querySelector('.a12'), ws = $$(el, '[data-w]'), base = rv(el);
    return { steps: 2, show(k) { base(k); ws.forEach(w => w.classList.toggle('on', +w.dataset.w === k)); root.classList.toggle('s1', k >= 1); root.classList.toggle('s2', k >= 2); } };
  };

  /* 认猫：中间一只没毛的猫（这是猫吗？），左边"以前的电脑"拿规则来判，右边"AI"看过海量照片来判 */
  V.whatai6 = (el, o) => {
    const half = Math.ceil(o.cats.length / 2), rows = [o.cats.slice(0, half), o.cats.slice(half)];
    el.innerHTML = `<div class="k13">
      <div class="k13sd"><div class="k13hd"><b class="k13old">以前的电脑</b></div>
        <div class="k13in r" data-k="1"><div class="k13nt"><div class="k13rt">人写的规则</div>${o.rules.map(x => `<div>✓ ${x}</div>`).join('')}<div class="k13rr">→ 是猫</div></div></div></div>
      <i class="k13ar k13al r" data-k="1"></i>
      <div class="k13md"><div class="k13cat" style="${bgi(o.odd)}"></div><div class="k13q">这是猫吗？</div>
        <b class="k13st k13no r" data-k="2">✗ 不是猫</b><b class="k13st k13ok r" data-k="4">✓ 是猫</b></div>
      <i class="k13ar k13ar2 r" data-k="3"></i>
      <div class="k13sd"><div class="k13hd"><b class="k13ai">AI</b></div>
        <div class="k13in r" data-k="3"><div class="k13riv">${rows.map((r, i) => `<div class="k13row k13row${i}"><div class="k13trk">${r.concat(r).map(c => `<i style="${bgi(c)}"></i>`).join('')}</div></div>`).join('')}</div></div></div></div>`;
    return { steps: 4, show: rv(el) };
  };

  /* 自回归：左边 ChatGPT 一个字一个字接，右边 AI 一块一块接，中间一个等号；最后三个好处 */
  V.tokens4 = (el, o) => {
    const n = 8, half = o.half || 27, N = n * n;
    el.innerHTML = `<div class="t12">
      <div class="t12lb t12c1">ChatGPT 说话</div><div class="t12lb t12c3 r" data-k="1">AI 画画</div>
      <div class="t12p t12c1"><div class="t12ws">${o.words.map(w => `<span>${w}</span>`).join('')}</div><div class="t12cd"></div></div>
      <div class="t12eq r" data-k="1">=</div>
      <div class="t12p t12c3 r" data-k="1"><div class="t12ts">${Array.from({ length: N }, (_, i) => `<i style="background-image:url('${o.img}');background-position:${((i % n) / (n - 1) * 100).toFixed(3)}% ${(Math.floor(i / n) / (n - 1) * 100).toFixed(3)}%"></i>`).join('')}</div></div>
      <div class="t12qs">${o.pills.map(x => `<div class="t12q r" data-k="2">${x}</div>`).join('')}</div></div>`;
    const ws = $$(el, '.t12ws span'), ts = $$(el, '.t12ts i'), cd = el.querySelector('.t12cd'), base = rv(el); let timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const cands = (win) => { cd.innerHTML = o.cands.map((c, i) => `<span class="${win && i === 0 ? 'win' : ''}">${c[0]}<small>${c[1]}</small></span>`).join(''); };
    return { steps: 2, show(k, instant) { clear(); base(k); const last = ws.length - 1;
        ws.forEach((w, i) => { if (!instant && k === 0) { w.classList.remove('on'); timers.push(setTimeout(() => w.classList.add('on'), i < last ? 300 + i * 260 : 300 + last * 260 + 1500)); } else w.classList.add('on'); });
        cd.innerHTML = ''; if (!instant && k === 0) { timers.push(setTimeout(() => cands(false), 300 + (last - 1) * 260 + 300)); timers.push(setTimeout(() => cands(true), 300 + last * 260 + 1400)); } else cands(true);
        ts.forEach((t, i) => { const lim = k >= 2 ? N : k === 1 ? half : 0; t.classList.toggle('nx', k === 1 && i === half);
          if (!instant && k === 1 && i < lim) { t.classList.remove('on'); timers.push(setTimeout(() => t.classList.add('on'), i * 60)); }
          else if (!instant && k === 2 && i >= half) timers.push(setTimeout(() => t.classList.add('on'), (i - half) * 35));
          else t.classList.toggle('on', i < lim); }); },
      destroy: clear };
  };
})();
