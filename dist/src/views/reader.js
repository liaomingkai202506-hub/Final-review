// 「讲义阅读器」视图：直接在网页上高效复习（聚焦模式、遮挡自测、实时勾选、目录、公式与流程图）。
import { docUrl, go } from '../router.js';
import { esc, subjectMap, checkProgress, sparkle, toast } from '../ui.js';
import { formatDuration } from '../dates.js';

const htmlCache = new Map();
let mermaidModPromise = null;
let clozeOn = false;

async function fetchDocHtml(docId) {
  if (htmlCache.has(docId)) return htmlCache.get(docId);
  const res = await fetch(`content/docs/${encodeURIComponent(docId)}.html`);
  if (!res.ok) throw new Error(`加载讲义失败 (${res.status})`);
  const text = await res.text();
  htmlCache.set(docId, text);
  return text;
}

async function renderMermaidBlocks(rootEl) {
  const blocks = [...rootEl.querySelectorAll('pre.mermaid')];
  if (!blocks.length) return;
  try {
    if (!mermaidModPromise) {
      mermaidModPromise = import('../../vendor/mermaid/mermaid.esm.min.mjs').then((m) => m.default || m);
    }
    const mermaid = await mermaidModPromise;
    const isDark = document.documentElement.dataset.theme === 'dark';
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
  } catch { /* offline without mermaid chunks: keep readable source */ }
}

function findHeadingForSlug(doc, slug) {
  if (!slug) return null;
  return doc.headings.find((h) => h.slug === slug) || null;
}

export async function renderReader(container, { data, store, docId, slug, query }) {
  const sMap = subjectMap(data.subjects);
  const doc = data.docs.find((d) => d.id === docId);
  if (!doc) {
    container.innerHTML = `<section class="page"><div class="card glass" style="padding:24px">找不到这份讲义。<a href="#/subjects">返回学科列表</a></div></section>`;
    return;
  }

  const sub = sMap[doc.subject];
  const siblingDocs = data.docs.filter((d) => d.subject === doc.subject);
  const session = query?.session ? data.plan.find((p) => p.id === query.session) : null;
  const targetHeading = findHeadingForSlug(doc, slug);
  // 从每日复习计划跳转且指定了具体章节时，默认开启「聚焦本节」减压阅读
  let focusOnly = !!(session && targetHeading);
  let tocOpen = false;
  const fontSize = store.get().prefs.fontSize || 'md';

  container.innerHTML = `
    <section class="page reader-page" style="--sub:${sub.color}">
      <div class="reader-topbar glass">
        <div class="reader-topbar-left">
          <button class="icon-btn" id="reader-back" aria-label="返回">←</button>
          <div class="reader-crumb">
            <span class="sub-dot" style="background:${sub.color}"></span>
            <strong>${sub.emoji} ${esc(sub.name)}</strong>
            <span class="muted">· ${esc(doc.title)}</span>
          </div>
        </div>
        <div class="reader-tools">
          <button class="chip ${clozeOn ? 'accent' : ''}" id="btn-cloze" title="模糊关键词，轻点逐个揭晓">🫣 遮挡自测</button>
          <button class="chip" id="btn-font" title="切换字号">A${fontSize === 'lg' ? '+' : fontSize === 'sm' ? '-' : ''}</button>
          <button class="chip" id="btn-toc">📑 目录</button>
        </div>
      </div>

      ${session ? renderSessionBanner(session, docId, slug, sub, store, focusOnly) : ''}

      <div class="doc-tabs">
        ${siblingDocs.map((d) => `
          <a class="doc-tab ${d.id === doc.id ? 'active' : ''}" href="${docUrl(d.id, null, session?.id)}">
            ${esc(d.title)}
          </a>`).join('')}
        <a class="doc-tab card-shortcut" href="#/cards/${sub.id}">🃏 刷本科词卡</a>
      </div>

      <div class="reader-shell">
        <article class="reader-article glass font-${fontSize} ${clozeOn ? 'cloze-on' : ''}" id="reader-article">
          <div class="reader-progress-bar" id="reader-prog"></div>
          <div class="prose" id="reader-prose"><div class="loading">正在加载讲义...</div></div>
        </article>

        <aside class="toc-drawer glass" id="toc-drawer">
          <div class="toc-head">
            <strong>📑 讲义目录</strong>
            <button class="icon-btn toc-close" id="toc-close" aria-label="关闭">✕</button>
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

  // 加载渲染好的讲义 HTML
  try {
    prose.innerHTML = await fetchDocHtml(doc.id);
  } catch (err) {
    prose.innerHTML = `<div class="alert alert-warning"><div class="alert-title">加载失败</div><p>${esc(err.message)}</p></div>`;
    return;
  }

  // 将所有复选框同步到 store 状态，并增强移动端触控点击
  const syncCheckboxes = () => {
    prose.querySelectorAll('input.chk[data-id]').forEach((cb) => {
      const id = cb.dataset.id;
      const checked = store.isChecked(id);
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
          <span>${focusOnly && targetHeading ? '本节清单进度' : '本文清单进度'}：<strong>${p.done} / ${p.total}</strong> (${p.pct}%)</span>
          ${clozeOn ? '<span class="cloze-hint">🫣 遮挡模式已开：轻点模糊词揭晓答案</span>' : ''}
        </div>
        <div class="rprog-track"><div class="rprog-fill" style="width:${p.pct}%;background:${sub.color}"></div></div>`;
    } else {
      progHost.innerHTML = clozeOn
        ? `<div class="rprog-row"><span class="cloze-hint">🫣 遮挡自测已开：轻点任意模糊的关键词或表格单元格揭晓答案</span></div>`
        : '';
    }
    renderToc();
  };

  const renderToc = () => {
    tocList.innerHTML = doc.headings.map((h) => {
      const p = checkProgress(h.checks, store);
      const isActive = slug === h.slug;
      return `
        <a class="toc-item lv-${h.level} ${isActive ? 'active' : ''}" data-toc-slug="${h.slug}" href="${docUrl(doc.id, h.slug, session?.id)}">
          <span class="toc-text">${esc(h.text)}</span>
          ${p.total ? `<span class="toc-cnt ${p.done === p.total ? 'all' : ''}">${p.done}/${p.total}</span>` : ''}
        </a>`;
    }).join('');
  };

  // 应用聚焦模式（仅展示目标 <section data-slug="...">）
  const applyFocusMode = () => {
    const allSecs = [...prose.querySelectorAll('section.sec')];
    allSecs.forEach((s) => s.classList.remove('focus-hidden', 'focus-target', 'focus-ancestor'));
    if (focusOnly && targetHeading) {
      const target = prose.querySelector(`section.sec[data-slug="${CSS.escape(targetHeading.slug)}"]`);
      if (target) {
        allSecs.forEach((s) => s.classList.add('focus-hidden'));
        target.classList.remove('focus-hidden');
        target.classList.add('focus-target');
        // 保留目标内部的全部子 section
        target.querySelectorAll('section.sec').forEach((child) => child.classList.remove('focus-hidden'));
        // 保留父级 section 容器但不显示其无关兄弟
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

  syncCheckboxes();
  applyFocusMode();

  // 滚动到目标章节
  if (slug && !focusOnly) {
    const el = prose.querySelector(`[id="${CSS.escape(slug)}"]`);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }

  // 懒加载 Mermaid 流程图
  renderMermaidBlocks(prose);

  // 监听勾选事件
  prose.addEventListener('change', (e) => {
    const cb = e.target.closest('input.chk[data-id]');
    if (!cb) return;
    const id = cb.dataset.id;
    const checked = store.toggleCheck(id, cb.checked);
    cb.closest('li')?.classList.toggle('task-done', checked);
    if (checked) {
      const rect = cb.getBoundingClientRect();
      sparkle(rect.left + 10, rect.top + 10, sub.color);
    }
    updateProgressUI();
  });

  // 遮挡自测：轻点任意模糊的 strong / code / td 单独揭晓或重新遮挡
  prose.addEventListener('click', (e) => {
    if (!clozeOn) return;
    if (e.target.closest('input.chk, a, button')) return;
    const target = e.target.closest('strong, code, td:not(:first-child)');
    if (target && prose.contains(target)) {
      target.classList.toggle('revealed');
    }
  });

  // 顶部工具栏事件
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
    toast(clozeOn ? '🫣 已开启遮挡自测：轻点模糊词即可揭晓' : '已关闭遮挡自测');
  });

  container.querySelector('#btn-font')?.addEventListener('click', (e) => {
    const order = ['sm', 'md', 'lg'];
    const cur = store.get().prefs.fontSize || 'md';
    const next = order[(order.indexOf(cur) + 1) % order.length];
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
    const a = e.target.closest('[data-toc-slug]');
    if (!a) return;
    setToc(false);
    if (focusOnly) {
      focusOnly = false;
      applyFocusMode();
    }
  });

  container.querySelector('#btn-focus-toggle')?.addEventListener('click', () => {
    focusOnly = !focusOnly;
    applyFocusMode();
    if (!focusOnly && slug) {
      const el = prose.querySelector(`[id="${CSS.escape(slug)}"]`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  container.querySelector('#btn-session-done')?.addEventListener('click', (e) => {
    if (!session) return;
    const done = store.toggleSession(session.id);
    e.currentTarget.classList.toggle('checked', done);
    e.currentTarget.textContent = done ? '✓ 本节已打卡' : '标记本节完成';
    if (done) {
      const rect = e.currentTarget.getBoundingClientRect();
      sparkle(rect.left + rect.width / 2, rect.top + rect.height / 2, sub.color);
      toast('🎉 这一节冲刺任务已打卡！');
    }
  });
}

function renderSessionBanner(session, curDocId, curSlug, sub, store, focusOnly) {
  const done = store.isSessionDone(session.id);
  return `
    <div class="session-banner glass" style="--sub:${sub.color}">
      <div class="sb-top">
        <div>
          <span class="pill-soft">🎯 冲刺任务 · ${formatDuration(session.minutes)}</span>
          <h2>${esc(session.title)}</h2>
          ${session.tip ? `<p class="muted small">💡 ${esc(session.tip)}</p>` : ''}
        </div>
        <div class="sb-actions">
          ${curSlug ? `<button class="chip" id="btn-focus-toggle">${focusOnly ? '展开完整讲义' : '仅看本节重点'}</button>` : ''}
          <button class="btn primary sm ${done ? 'checked' : ''}" style="--btn-bg:${sub.color}" id="btn-session-done">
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
