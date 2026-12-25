// 「讲义阅读器」视图：聚焦单节 + 遮挡自测 + 章节星标收藏 + 随手记笔记 + 目录跳转。
import { docUrl, go } from '../router.js';
import { esc, subjectMap, checkProgress, sparkle, toast } from '../ui.js';
import { formatDuration } from '../dates.js';
import { icon } from '../icons.js';

const htmlCache = new Map();
let mermaidModPromise = null;
let clozeOn = false;

export async function fetchHtml(url) {
  if (htmlCache.has(url)) return htmlCache.get(url);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`加载内容失败 (${res.status})`);
  const text = await res.text();
  htmlCache.set(url, text);
  return text;
}

export async function renderMermaidBlocks(rootEl) {
  const blocks = [...rootEl.querySelectorAll('pre.mermaid')];
  if (!blocks.length) return;
  try {
    if (!mermaidModPromise) {
      mermaidModPromise = import('../../vendor/mermaid/mermaid.esm.min.mjs').then((m) => m.default || m);
    }
    const mermaid = await mermaidModPromise;
    const isDark = document.documentElement.dataset.theme === 'graphite';
    mermaid.initialize({
      startOnLoad: false,
      theme: isDark ? 'dark' : 'neutral',
      securityLevel: 'loose',
      fontFamily: '-apple-system, "PingFang SC", sans-serif',
    });
    for (let i = 0; i < blocks.length; i++) {
      const pre = blocks[i];
      const src = pre.textContent;
      try {
        const { svg } = await mermaid.render(`mmd_${Date.now()}_${i}`, src);
        const wrap = document.createElement('div');
        wrap.className = 'mermaid-wrap';
        wrap.innerHTML = svg;
        pre.replaceWith(wrap);
      } catch {
        pre.classList.add('code');
      }
    }
  } catch { /* keep readable source */ }
}

export async function renderReader(container, { data, store, docId, slug, query }) {
  const sMap = subjectMap(data.subjects);
  const doc = data.docs.find((d) => d.id === docId);
  if (!doc) {
    container.innerHTML = `<section class="page"><div class="card" style="padding:24px">找不到这份讲义。<a class="link-soft" href="#/subjects">返回学科列表</a></div></section>`;
    return;
  }

  const sub = sMap[doc.subject];
  const siblingDocs = data.docs.filter((d) => d.subject === doc.subject);
  const session = query?.session ? data.plan.find((p) => p.id === query.session) : null;
  const targetHeading = slug ? doc.headings.find((h) => h.slug === slug) || null : null;
  let focusOnly = !!(session && targetHeading);
  let tocOpen = false;
  const fontSize = store.get().prefs.fontSize || 'md';

  container.innerHTML = `
    <section class="page reader-page" style="--sub:${sub.color}">
      <div class="reader-topbar">
        <div class="reader-topbar-left">
          <button class="icon-btn sm" id="reader-back" aria-label="返回">${icon('arrowLeft', { size: 16 })}</button>
          <div class="reader-crumb">
            <span class="sub-dot" style="background:${sub.color}"></span>
            <strong>${esc(sub.name)}</strong>
            <span class="muted">· ${esc(doc.title)}</span>
          </div>
        </div>
        <div class="reader-tools">
          <button class="chip ${clozeOn ? 'accent' : ''}" id="btn-cloze">${icon('eyeOff', { size: 14 })} 遮挡自测</button>
          <button class="chip" id="btn-font" title="切换字号">A${fontSize === 'lg' ? '+' : fontSize === 'sm' ? '-' : ''}</button>
          <button class="chip" id="btn-toc">${icon('list', { size: 14 })} 目录</button>
        </div>
      </div>

      ${session ? renderSessionBanner(session, docId, slug, sub, store, focusOnly) : ''}

      <div class="doc-tabs">
        ${siblingDocs.map((d) => `
          <a class="doc-tab ${d.id === doc.id ? 'active' : ''}" href="${docUrl(d.id, null, session?.id)}">${esc(d.title)}</a>`).join('')}
        <a class="doc-tab" href="#/cram/${sub.id}">${icon('zap', { size: 13 })} 考前急救</a>
        <a class="doc-tab card-shortcut" href="#/cards/${sub.id}">${icon('cards', { size: 13 })} 刷本科卡</a>
      </div>

      <div class="reader-shell">
        <article class="reader-article font-${fontSize} ${clozeOn ? 'cloze-on' : ''}" id="reader-article">
          <div class="reader-progress-bar" id="reader-prog"></div>
          <div class="prose" id="reader-prose"><div class="muted" style="padding:20px 0">正在载入讲义…</div></div>
        </article>

        <aside class="toc-drawer" id="toc-drawer">
          <div class="toc-head">
            <strong>讲义目录</strong>
            <button class="icon-btn sm toc-close" id="toc-close" aria-label="关闭">${icon('x', { size: 15 })}</button>
          </div>
          <nav class="toc-list" id="toc-list"></nav>
        </aside>
        <div class="toc-backdrop" id="toc-backdrop"></div>
      </div>
    </section>
  `;

  const article = container.querySelector('#reader-article');
  const prose = container.querySelector('#reader-prose');
  const tocDrawer = container.querySelector('#toc-drawer');
  const tocBackdrop = container.querySelector('#toc-backdrop');
  const tocList = container.querySelector('#toc-list');
  const progHost = container.querySelector('#reader-prog');

  try {
    prose.innerHTML = await fetchHtml(`content/docs/${encodeURIComponent(doc.id)}.html`);
  } catch (err) {
    prose.innerHTML = `<div class="alert alert-warning"><div class="alert-title">加载失败</div><p>${esc(err.message)}</p></div>`;
    return;
  }

  // 给每个 h2/h3 挂载星标与随手笔记按钮，给每个勾选项挂载轻量星标
  const enhanceAnnotations = () => {
    prose.querySelectorAll('h2[id], h3[id]').forEach((hEl) => {
      const hSlug = hEl.id;
      const hMeta = doc.headings.find((x) => x.slug === hSlug);
      const hTitle = hMeta?.text || hEl.textContent.trim();
      const key = `${doc.id}#${hSlug}`;
      const starred = store.isStarred(key);
      const note = store.getNote(key);

      const tools = document.createElement('span');
      tools.className = 'h-tools';
      tools.innerHTML = `
        <button class="h-btn ${starred ? 'on' : ''}" data-star-sec="${key}" data-slug="${hSlug}" data-title="${esc(hTitle)}" title="标星加入考前救命纸">
          ${icon('star', { size: 14, fill: starred ? 'currentColor' : 'none' })}
        </button>
        <button class="h-btn ${note ? 'has-note' : ''}" data-note-sec="${key}" data-slug="${hSlug}" data-title="${esc(hTitle)}" title="写一条自己的笔记">
          ${icon('pen', { size: 13 })}
        </button>`;
      hEl.appendChild(tools);

      if (note) {
        const preview = document.createElement('div');
        preview.className = 'sec-note-preview';
        preview.dataset.notePreview = key;
        preview.innerHTML = `<span><strong>笔记：</strong>${esc(note)}</span><span class="muted small">点击编辑</span>`;
        preview.addEventListener('click', () => openNoteEditor(hEl, key, hSlug, hTitle));
        hEl.insertAdjacentElement('afterend', preview);
      }
    });

    prose.querySelectorAll('input.chk[data-id]').forEach((cb) => {
      const li = cb.closest('li');
      if (!li || li.querySelector('.chk-star')) return;
      const key = `chk:${cb.dataset.id}`;
      const text = li.textContent.trim().slice(0, 140);
      const starred = store.isStarred(key);
      const btn = document.createElement('button');
      btn.className = `chk-star ${starred ? 'on' : ''}`;
      btn.title = '收藏到考前救命纸';
      btn.innerHTML = icon('star', { size: 13, fill: starred ? 'currentColor' : 'none' });
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const secSlug = li.closest('section.sec')?.dataset.slug || null;
        const on = store.toggleStar({ key, subject: doc.subject, docId: doc.id, slug: secSlug, title: text, kind: 'check' });
        btn.classList.toggle('on', on);
        btn.innerHTML = icon('star', { size: 13, fill: on ? 'currentColor' : 'none' });
        toast(on ? '已收藏到「考前救命纸」' : '已取消收藏');
      });
      li.appendChild(btn);
    });
  };

  const openNoteEditor = (hEl, key, hSlug, hTitle) => {
    const existingBox = hEl.parentElement.querySelector(`.sec-note-box[data-for="${CSS.escape(key)}"]`);
    if (existingBox) { existingBox.remove(); return; }
    hEl.parentElement.querySelector(`.sec-note-preview[data-note-preview="${CSS.escape(key)}"]`)?.remove();

    const box = document.createElement('div');
    box.className = 'sec-note-box';
    box.dataset.for = key;
    box.innerHTML = `
      <textarea placeholder="写下你的口诀、易错提醒或老师原话（自动汇入考前救命纸）…">${esc(store.getNote(key))}</textarea>
      <div class="sec-note-foot">
        <button class="btn ghost sm" data-note-cancel>取消</button>
        <button class="btn primary sm" data-note-save>保存笔记</button>
      </div>`;
    hEl.insertAdjacentElement('afterend', box);
    const ta = box.querySelector('textarea');
    ta.focus();

    const finish = (savedText) => {
      box.remove();
      const penBtn = hEl.querySelector(`[data-note-sec="${CSS.escape(key)}"]`);
      penBtn?.classList.toggle('has-note', !!savedText);
      if (savedText) {
        const preview = document.createElement('div');
        preview.className = 'sec-note-preview';
        preview.dataset.notePreview = key;
        preview.innerHTML = `<span><strong>笔记：</strong>${esc(savedText)}</span><span class="muted small">点击编辑</span>`;
        preview.addEventListener('click', () => openNoteEditor(hEl, key, hSlug, hTitle));
        hEl.insertAdjacentElement('afterend', preview);
      }
    };

    box.querySelector('[data-note-cancel]').addEventListener('click', () => finish(store.getNote(key)));
    box.querySelector('[data-note-save]').addEventListener('click', () => {
      const txt = ta.value.trim();
      store.saveNote({ key, subject: doc.subject, docId: doc.id, slug: hSlug, title: hTitle, text: txt });
      toast(txt ? '笔记已保存，可在「考前救命纸」集中查看' : '已清除该条笔记');
      finish(txt);
    });
  };

  const syncCheckboxes = () => {
    prose.querySelectorAll('input.chk[data-id]').forEach((cb) => {
      const checked = store.isChecked(cb.dataset.id);
      cb.checked = checked;
      cb.closest('li')?.classList.toggle('task-done', checked);
    });
    updateProgressUI();
  };

  const updateProgressUI = () => {
    const scopeIds = focusOnly && targetHeading?.checks?.length ? targetHeading.checks : doc.checks;
    const p = checkProgress(scopeIds, store);
    if (p.total) {
      progHost.innerHTML = `
        <div class="rprog-row">
          <span>${focusOnly && targetHeading ? '本节清单进度' : '本文清单进度'}：<strong class="num">${p.done} / ${p.total}</strong> (${p.pct}%)</span>
          ${clozeOn ? '<span class="cloze-hint">遮挡自测已开：轻点模糊词揭晓</span>' : ''}
        </div>
        <div class="rprog-track"><div class="rprog-fill" style="width:${p.pct}%;background:${sub.color}"></div></div>`;
    } else {
      progHost.innerHTML = clozeOn
        ? `<div class="rprog-row"><span class="cloze-hint">遮挡自测已开：轻点任意模糊词或表格单元格揭晓答案</span></div>`
        : '';
    }
    tocList.innerHTML = doc.headings.map((h) => {
      const hp = checkProgress(h.checks, store);
      return `
        <a class="toc-item lv-${h.level} ${slug === h.slug ? 'active' : ''}" data-toc-slug="${h.slug}" href="${docUrl(doc.id, h.slug, session?.id)}">
          <span class="toc-text">${esc(h.text)}</span>
          ${hp.total ? `<span class="toc-cnt ${hp.done === hp.total ? 'all' : ''}">${hp.done}/${hp.total}</span>` : ''}
        </a>`;
    }).join('');
  };

  const applyFocusMode = () => {
    const allSecs = [...prose.querySelectorAll('section.sec')];
    allSecs.forEach((s) => s.classList.remove('focus-hidden', 'focus-target', 'focus-ancestor'));
    if (focusOnly && targetHeading) {
      const target = prose.querySelector(`section.sec[data-slug="${CSS.escape(targetHeading.slug)}"]`);
      if (target) {
        allSecs.forEach((s) => s.classList.add('focus-hidden'));
        target.classList.remove('focus-hidden');
        target.classList.add('focus-target');
        target.querySelectorAll('section.sec').forEach((child) => child.classList.remove('focus-hidden'));
        let parent = target.parentElement?.closest('section.sec');
        while (parent) {
          parent.classList.remove('focus-hidden');
          parent.classList.add('focus-ancestor');
          parent = parent.parentElement?.closest('section.sec');
        }
      }
    }
    const toggleBtn = container.querySelector('#btn-focus-toggle');
    if (toggleBtn) toggleBtn.textContent = focusOnly ? '展开完整讲义' : '仅看本节重点';
    updateProgressUI();
  };

  enhanceAnnotations();
  syncCheckboxes();
  applyFocusMode();

  if (slug && !focusOnly) {
    const el = prose.querySelector(`[id="${CSS.escape(slug)}"]`);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }
  renderMermaidBlocks(prose);

  // 复选框事件
  prose.addEventListener('change', (e) => {
    const cb = e.target.closest('input.chk[data-id]');
    if (!cb) return;
    const checked = store.toggleCheck(cb.dataset.id, cb.checked);
    cb.closest('li')?.classList.toggle('task-done', checked);
    if (checked) {
      const r = cb.getBoundingClientRect();
      sparkle(r.left + 10, r.top + 10, sub.color, 8);
    }
    updateProgressUI();
  });

  // 标题星标/笔记 + 遮挡揭晓
  prose.addEventListener('click', (e) => {
    const starBtn = e.target.closest('[data-star-sec]');
    if (starBtn) {
      const on = store.toggleStar({
        key: starBtn.dataset.starSec, subject: doc.subject, docId: doc.id,
        slug: starBtn.dataset.slug, title: starBtn.dataset.title, kind: 'heading',
      });
      starBtn.classList.toggle('on', on);
      starBtn.innerHTML = icon('star', { size: 14, fill: on ? 'currentColor' : 'none' });
      toast(on ? '已标星到「考前救命纸」' : '已取消星标');
      return;
    }
    const noteBtn = e.target.closest('[data-note-sec]');
    if (noteBtn) {
      const hEl = noteBtn.closest('h2, h3');
      if (hEl) openNoteEditor(hEl, noteBtn.dataset.noteSec, noteBtn.dataset.slug, noteBtn.dataset.title);
      return;
    }
    if (!clozeOn || e.target.closest('input.chk, a, button, textarea, summary, .sec-note-box')) return;
    const target = e.target.closest('strong, code, td:not(:first-child)');
    if (target && prose.contains(target)) target.classList.toggle('revealed');
  });

  container.querySelector('#reader-back')?.addEventListener('click', () => {
    if (session) go(`today/${session.date}`);
    else go('subjects');
  });

  container.querySelector('#btn-cloze')?.addEventListener('click', (e) => {
    clozeOn = !clozeOn;
    e.currentTarget.classList.toggle('accent', clozeOn);
    article.classList.toggle('cloze-on', clozeOn);
    if (!clozeOn) prose.querySelectorAll('.revealed').forEach((el) => el.classList.remove('revealed'));
    updateProgressUI();
    toast(clozeOn ? '已开启遮挡自测，轻点模糊词即可揭晓' : '已关闭遮挡自测');
  });

  container.querySelector('#btn-font')?.addEventListener('click', (e) => {
    const order = ['sm', 'md', 'lg'];
    const next = order[(order.indexOf(store.get().prefs.fontSize || 'md') + 1) % order.length];
    store.setPref({ fontSize: next });
    article.classList.remove('font-sm', 'font-md', 'font-lg');
    article.classList.add(`font-${next}`);
    e.currentTarget.textContent = `A${next === 'lg' ? '+' : next === 'sm' ? '-' : ''}`;
  });

  const setToc = (open) => {
    tocOpen = open;
    tocDrawer.classList.toggle('open', open);
    tocBackdrop.classList.toggle('open', open);
  };
  container.querySelector('#btn-toc')?.addEventListener('click', () => setToc(!tocOpen));
  container.querySelector('#toc-close')?.addEventListener('click', () => setToc(false));
  tocBackdrop?.addEventListener('click', () => setToc(false));
  tocList.addEventListener('click', (e) => {
    if (!e.target.closest('[data-toc-slug]')) return;
    setToc(false);
    if (focusOnly) { focusOnly = false; applyFocusMode(); }
  });

  container.querySelector('#btn-focus-toggle')?.addEventListener('click', () => {
    focusOnly = !focusOnly;
    applyFocusMode();
    if (!focusOnly && slug) prose.querySelector(`[id="${CSS.escape(slug)}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  container.querySelector('#btn-session-done')?.addEventListener('click', (e) => {
    if (!session) return;
    const done = store.toggleSession(session.id);
    e.currentTarget.textContent = done ? '✓ 本节已打卡' : '标记本节完成';
    if (done) {
      const r = e.currentTarget.getBoundingClientRect();
      sparkle(r.left + r.width / 2, r.top + r.height / 2, sub.color);
      toast('这一节冲刺任务已打卡');
    }
  });
}

function renderSessionBanner(session, curDocId, curSlug, sub, store, focusOnly) {
  const done = store.isSessionDone(session.id);
  return `
    <div class="session-banner" style="--sub:${sub.color}">
      <div class="sb-top">
        <div>
          <span class="pill-soft">冲刺任务 · ${formatDuration(session.minutes)}</span>
          <h2>${esc(session.title)}</h2>
          ${session.tip ? `<p class="muted small">${esc(session.tip)}</p>` : ''}
        </div>
        <div class="sb-actions">
          ${curSlug ? `<button class="chip" id="btn-focus-toggle">${focusOnly ? '展开完整讲义' : '仅看本节重点'}</button>` : ''}
          <button class="btn primary sm" style="--btn-bg:${sub.color}" id="btn-session-done">
            ${done ? '✓ 本节已打卡' : '标记本节完成'}
          </button>
        </div>
      </div>
      <div class="sb-steps">
        ${(session.refs || []).map((r, idx) => {
          const active = r.doc === curDocId && (r.slug || null) === (curSlug || null);
          return `
            <a class="sb-step ${active ? 'active' : ''}" href="${docUrl(r.doc, r.slug, session.id)}">
              <span class="sb-num">${idx + 1}</span>
              <span>${esc(r.title)}</span>
            </a>`;
        }).join('')}
      </div>
    </div>`;
}
