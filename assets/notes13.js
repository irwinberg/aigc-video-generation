/* 逐字稿：按 P 展开 / 收起（左下角还有个很淡的小按钮）。点「改」或双击文字就能改，⌘S / Ctrl+S 保存，Esc 取消。
   保存时写进 data/notes-edit.js（第一次会让你选「04 课件」文件夹，之后不再问），同时存一份在浏览器里。
   只在本地（file://）打开时出现；部署时 tools/deploy_strip_notes.py 会把逐字稿和 notes-edit.js 一起清空 */
(function () {
  const q = new URLSearchParams(location.search);
  if (window.NO_NOTES || (location.protocol !== 'file:' && !q.has('notes'))) { document.documentElement.classList.add('no-notes'); return; }
  const app = document.getElementById('app'), aside = document.getElementById('notes'), body = document.getElementById('notes-body');
  if (!app || !aside || !body || !window.PAGES) return;

  /* ---------- 每一页一个固定的名字（不随页码变），改动按这个名字存 ---------- */
  const plain = (s) => String(s || '').replace(/<[^>]+>/g, '');
  const seen = {};
  const KEYS = PAGES.map(p => { const k = [p.part, p.sec, plain(p.title)].join('|'); seen[k] = (seen[k] || 0) + 1; return k + '|' + seen[k]; });
  const LS = 'notesEdit.v1';
  let local = {}; try { local = JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) {}
  const file = window.NOTES_EDIT || {};
  const pick = (k) => { const a = file[k], b = local[k]; if (a && b) return (b.ts || 0) > (a.ts || 0) ? b : a; return a || b; };
  KEYS.forEach((k, i) => { const e = pick(k); if (e && typeof e.t === 'string') PAGES[i].notes = e.t; });

  /* ---------- 面板头：页码 + 改 + 收起；底部状态 ---------- */
  const head = aside.querySelector('.nt-h');
  head.innerHTML = '<span class="nt-ti">逐字稿 <i></i></span><span class="nt-bs"><button class="nt-ed" title="改这一页（也可以双击文字）">改</button><button class="nt-sv">保存</button><button class="nt-cc">取消</button><button class="nt-x" title="收起（P）">✕</button></span>';
  const ta = document.createElement('textarea'); ta.id = 'nt-ta'; ta.spellcheck = false; aside.appendChild(ta);
  const msg = document.createElement('div'); msg.id = 'nt-msg'; aside.appendChild(msg);
  const btn = document.createElement('button'); btn.id = 'nt-btn'; btn.title = '逐字稿（P）'; btn.textContent = '稿'; document.body.appendChild(btn);

  const cur = () => (window.DECK ? DECK.cur : 0);
  const setOpen = (on) => { if (!on && editing) cancel(); app.classList.toggle('show-notes', on); try { localStorage.setItem('notesOpen', on ? '1' : '0'); } catch (e) {} dispatchEvent(new Event('resize')); };
  const toggle = () => setOpen(!app.classList.contains('show-notes'));
  btn.onclick = () => setOpen(true);
  head.querySelector('.nt-x').onclick = () => setOpen(false);

  /* ---------- 显示：【话术】【过渡】【操作】上色 ---------- */
  const esc = (s) => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const tag = (t) => /话术/.test(t) ? 'say' : /过渡/.test(t) ? 'go' : /操作/.test(t) ? 'do' : 'src';
  const fmt = () => {
    const raw = body.textContent;
    body.innerHTML = raw.split('\n').map(l => {
      const h = esc(l).replace(/【([^】]+)】/g, (m, t) => `<em class="nt-t ${tag(t)}">${t}</em>`).replace(/原话：/g, '<em class="nt-t say">原话</em>');
      return `<p>${h || '&nbsp;'}</p>`;
    }).join('');
    const i = head.querySelector('.nt-ti i'); if (i) i.textContent = '第 ' + String(cur()).padStart(2, '0') + ' 页';
  };
  new MutationObserver(() => { const f = body.firstElementChild; if (f && f.tagName === 'P') return; if (editing) save(); fmt(); }).observe(body, { childList: true, characterData: true, subtree: true });
  body.textContent = (PAGES[cur()] && PAGES[cur()].notes) || '（这页没有备注）';
  fmt();

  /* ---------- 编辑 ---------- */
  let editing = false, edIdx = -1, msgT = 0;
  const say = (t, ok) => { msg.textContent = t; msg.className = ok ? 'ok' : 'warn'; clearTimeout(msgT); msgT = setTimeout(() => { msg.textContent = ''; }, 4000); };
  const edit = () => {
    if (editing) return; editing = true; edIdx = cur();
    ta.value = PAGES[edIdx].notes || '';
    aside.classList.add('editing'); ta.focus(); ta.setSelectionRange(0, 0); ta.scrollTop = 0;
  };
  function cancel() { editing = false; aside.classList.remove('editing'); }
  const save = async () => {
    if (!editing) return;
    const t = ta.value.replace(/\s+$/, ''), k = KEYS[edIdx], ts = Date.now();
    PAGES[edIdx].notes = t; local[k] = { t, ts }; file[k] = { t, ts };
    try { localStorage.setItem(LS, JSON.stringify(local)); } catch (e) {}
    editing = false; aside.classList.remove('editing');
    if (edIdx === cur()) body.textContent = t || '（这页没有备注）';
    const ok = await writeFile();
    say(ok === true ? '已保存（写进了 data/notes-edit.js）' : ok === 'no-api' ? '已保存在这个浏览器里（这个浏览器不能写文件，换 Chrome 打开可以写进课件文件夹）' : '已保存在这个浏览器里；写文件没成功：' + ok, ok === true);
  };
  head.querySelector('.nt-ed').onclick = edit;
  head.querySelector('.nt-sv').onclick = save;
  head.querySelector('.nt-cc').onclick = cancel;
  body.addEventListener('dblclick', edit);
  ta.addEventListener('keydown', e => {
    e.stopPropagation();
    if ((e.metaKey || e.ctrlKey) && (e.key === 's' || e.key === 'S')) { e.preventDefault(); save(); }
    else if (e.key === 'Escape') { e.preventDefault(); cancel(); }
  });

  /* ---------- 写文件：File System Access（Chrome / Edge / ego 都支持），文件夹授权存在 IndexedDB ---------- */
  const idb = (mode, fn) => new Promise((res, rej) => {
    const r = indexedDB.open('notes-edit', 1); r.onupgradeneeded = () => r.result.createObjectStore('h');
    r.onsuccess = () => { const tx = r.result.transaction('h', mode); const st = tx.objectStore('h'); const out = fn(st); tx.oncomplete = () => res(out && out.result); tx.onerror = () => rej(tx.error); };
    r.onerror = () => rej(r.error);
  });
  async function getDir() {
    let d = null; try { d = await idb('readonly', st => st.get('dir')); } catch (e) {}
    if (d) { const p = await d.queryPermission({ mode: 'readwrite' }); if (p === 'granted' || (await d.requestPermission({ mode: 'readwrite' })) === 'granted') return d; }
    alert('第一次保存：请在弹出的窗口里选「04 课件」这个文件夹（里面有 index.html 的那个），以后就不用再选了。');
    d = await showDirectoryPicker({ id: 'kejian', mode: 'readwrite' });
    try { await d.getFileHandle('index.html'); } catch (e) { throw new Error('选的不是「04 课件」文件夹'); }
    try { await idb('readwrite', st => st.put(d, 'dir')); } catch (e) {}
    return d;
  }
  async function writeFile() {
    if (!window.showDirectoryPicker) return 'no-api';
    try {
      const d = await getDir(), dd = await d.getDirectoryHandle('data');
      const fh = await dd.getFileHandle('notes-edit.js', { create: true }), w = await fh.createWritable();
      const sorted = {}; KEYS.forEach(k => { if (file[k]) sorted[k] = file[k]; }); Object.keys(file).forEach(k => { if (!sorted[k]) sorted[k] = file[k]; });
      await w.write('/* 逐字稿改动：课件里按 P 打开逐字稿，点「改」改完保存，就写到这里。键 = 模块|小节|标题|第几个；t = 文字；ts = 保存时间。部署时会被清空 */\nwindow.NOTES_EDIT = ' + JSON.stringify(sorted, null, 1) + ';\n');
      await w.close(); return true;
    } catch (e) { return (e && e.name === 'AbortError') ? '没有选文件夹' : (e && e.message) || String(e); }
  }

  /* ---------- 快捷键 P（输入框里不算） ---------- */
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (e.key === 'p' || e.key === 'P') { e.preventDefault(); toggle(); }
  }, true);

  let open = false; try { open = localStorage.getItem('notesOpen') === '1'; } catch (e) {}
  if (open) setOpen(true);
})();
