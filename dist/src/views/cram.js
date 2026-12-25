// 「考前急救与救命纸」视图：6 科 5 分钟浓缩救命页 + 个人星标与笔记汇总。
import { docUrl, go } from '../router.js';
import { esc, subjectMap, subPill, sparkle, toast } from '../ui.js';
import { fetchHtml, renderMermaidBlocks } from './reader.js';
import { icon } from '../icons.js';

let cramCloze = false;

export async function renderCram(container, { data, store, subjectId }) {
  const sMap = subjectMap(data.subjects);
  const activeTab = subjectId === 'saved' || sMap[subjectId] ? subjectId : data.subjects[0].id;
  const st = store.get();
  const starsList = Object.values(st.stars || {});
  const notesList = Object.values(st.notes || {});
  const savedTotal = starsList.length + notesList.length;

  const tabsHtml = [
    ...data.subjects.map((s) => `
      <button class="filter-pill ${activeTab === s.id ? 'active' : ''}" data-cram-tab="${s.id}">
        <i class="sub-dot" style="background:${s.color}"></i>${esc(s.short || s.name)}
      </button>`),
    `<button class="filter-pill ${activeTab === 'saved' ? 'active' : ''}" data-cram-tab="saved">
      ${icon('star', { size: 13 })} 我的救命纸 <span>${savedTotal}</span>
    </button>`,
  ].join('');

  if (activeTab === 'saved') {
    container.innerHTML = `
      <section class="page cram-page">
        <div class="page-head">
          <div>
            <div class="page-kicker">PERSONAL CHEATSHEET</div>
            <h1>考前急救与我的救命纸</h1>
          </div>
        </div>
        <div class="filter-bar">${tabsHtml}</div>

        ${!savedTotal ? `
          <div class="card empty-cards">
            <h3>还没有收藏重点或写过笔记</h3>
            <p class="muted small" style="margin:8px 0 16px">在「学科讲义」阅读时，点任意章节标题旁的星标或铅笔图标，就能把最容易忘的考点收进这里，考前 5 分钟只刷这一页。</p>
            <a class="btn primary sm" href="#/subjects">去讲义里标星重点</a>
          </div>
        ` : `
          ${notesList.length ? `
            <div class="sec-head"><h2>${icon('pen', { size: 15 })} 我的随手笔记 (${notesList.length})</h2></div>
            <div class="stack" style="margin-bottom:22px">
              ${notesList.map((n) => {
                const sub = sMap[n.subject] || data.subjects[0];
                return `
                  <div class="saved-card" style="--sub:${sub.color}">
                    <div class="saved-card-head">
                      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                        ${subPill(sub)}
                        <a class="link-soft" href="${docUrl(n.docId, n.slug)}">${esc(n.title)}</a>
                      </div>
                      <button class="icon-btn sm" data-del-note="${esc(n.key)}" title="删除笔记">${icon('x', { size: 14 })}</button>
                    </div>
                    <div class="saved-note-text">${esc(n.text)}</div>
                  </div>`;
              }).join('')}
            </div>` : ''}

          ${starsList.length ? `
            <div class="sec-head"><h2>${icon('star', { size: 15 })} 标星重点条目 (${starsList.length})</h2></div>
            <div class="stack">
              ${starsList.map((s) => {
                const sub = sMap[s.subject] || data.subjects[0];
                return `
                  <div class="saved-card" style="--sub:${sub.color}">
                    <div class="saved-card-head">
                      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                        ${subPill(sub)}
                        <span class="muted small">${s.kind === 'heading' ? '重点章节' : '清单条目'}</span>
                      </div>
                      <div style="display:flex;gap:6px">
                        <a class="btn ghost sm" href="${docUrl(s.docId, s.slug)}">跳到原文</a>
                        <button class="icon-btn sm" data-del-star="${esc(s.key)}" title="取消收藏">${icon('x', { size: 14 })}</button>
                      </div>
                    </div>
                    <div style="font-weight:500">${esc(s.title)}</div>
                  </div>`;
              }).join('')}
            </div>` : ''}
        `}
      </section>
    `;

    container.querySelectorAll('[data-cram-tab]').forEach((b) => b.addEventListener('click', () => go(`cram/${b.dataset.cramTab}`)));
    container.querySelectorAll('[data-del-note]').forEach((b) => b.addEventListener('click', () => {
      store.saveNote({ key: b.dataset.delNote, text: '' });
      toast('已删除笔记');
      renderCram(container, { data, store, subjectId: 'saved' });
    }));
    container.querySelectorAll('[data-del-star]').forEach((b) => b.addEventListener('click', () => {
      store.toggleStar({ key: b.dataset.delStar });
      toast('已取消收藏');
      renderCram(container, { data, store, subjectId: 'saved' });
    }));
    return;
  }

  // 某门学科的考前 5 分钟急救页
  const sub = sMap[activeTab];
  const meta = data.cram?.[activeTab] || { subtitle: '考前高频速查' };
  const fontSize = st.prefs.fontSize || 'md';

  container.innerHTML = `
    <section class="page cram-page" style="--sub:${sub.color}">
      <div class="page-head">
        <div>
          <div class="page-kicker">5-MIN EMERGENCY SHEET · ${esc(sub.code)}</div>
          <h1>${esc(sub.name)} · 考前急救</h1>
          <div class="muted small" style="margin-top:3px">${esc(meta.subtitle)}</div>
        </div>
        <div class="date-nav-group">
          <button class="chip ${cramCloze ? 'accent' : ''}" id="btn-cram-cloze">${icon('eyeOff', { size: 14 })} 遮挡背诵</button>
          <a class="btn primary sm" style="--btn-bg:${sub.color}" href="#/cards/${sub.id}?mode=quiz">${icon('quiz', { size: 14 })} 速测本科</a>
        </div>
      </div>

      <div class="filter-bar">${tabsHtml}</div>

      <article class="reader-article font-${fontSize} ${cramCloze ? 'cloze-on' : ''}" id="cram-article">
        <div class="prose" id="cram-prose"><div class="muted">正在载入急救速查…</div></div>
      </article>
    </section>
  `;

  container.querySelectorAll('[data-cram-tab]').forEach((b) => b.addEventListener('click', () => go(`cram/${b.dataset.cramTab}`)));

  const article = container.querySelector('#cram-article');
  const prose = container.querySelector('#cram-prose');
  try {
    prose.innerHTML = await fetchHtml(`content/cram/${encodeURIComponent(activeTab)}.html`);
  } catch (err) {
    prose.innerHTML = `<div class="alert alert-warning"><div class="alert-title">加载失败</div><p>${esc(err.message)}</p></div>`;
    return;
  }

  prose.querySelectorAll('input.chk[data-id]').forEach((cb) => {
    const checked = store.isChecked(cb.dataset.id);
    cb.checked = checked;
    cb.closest('li')?.classList.toggle('task-done', checked);
  });
  renderMermaidBlocks(prose);

  prose.addEventListener('change', (e) => {
    const cb = e.target.closest('input.chk[data-id]');
    if (!cb) return;
    const checked = store.toggleCheck(cb.dataset.id, cb.checked);
    cb.closest('li')?.classList.toggle('task-done', checked);
    if (checked) {
      const r = cb.getBoundingClientRect();
      sparkle(r.left + 10, r.top + 10, sub.color, 8);
    }
  });

  prose.addEventListener('click', (e) => {
    if (!cramCloze || e.target.closest('input.chk, a, button, summary')) return;
    const t = e.target.closest('strong, code, td:not(:first-child)');
    if (t && prose.contains(t)) t.classList.toggle('revealed');
  });

  container.querySelector('#btn-cram-cloze')?.addEventListener('click', (e) => {
    cramCloze = !cramCloze;
    e.currentTarget.classList.toggle('accent', cramCloze);
    article.classList.toggle('cloze-on', cramCloze);
    if (!cramCloze) prose.querySelectorAll('.revealed').forEach((el) => el.classList.remove('revealed'));
    toast(cramCloze ? '遮挡背诵已开启，轻点模糊处揭晓' : '已关闭遮挡背诵');
  });
}
