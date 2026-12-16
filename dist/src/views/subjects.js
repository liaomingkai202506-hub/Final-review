// 「学科」视图：6 门课资料库 + 全局速搜 + 考前急救直达 + 考完通关盖章仪式。
import { examStatus, shortDate } from '../dates.js';
import { docUrl } from '../router.js';
import { esc, progressRing, checkProgress, subjectMap, sparkle, toast } from '../ui.js';
import { cardStats } from '../fsrs.js';
import { icon } from '../icons.js';

export function renderSubjects(container, { data, store }) {
  const now = new Date();
  const sMap = subjectMap(data.subjects);
  const stState = store.get();
  const clearedCount = data.subjects.filter((s) => store.isCleared(s.id)).length;
  const savedCount = Object.keys(stState.stars || {}).length + Object.keys(stState.notes || {}).length;

  const cardsHtml = data.subjects.map((sub) => {
    const docs = data.docs.filter((d) => d.subject === sub.id);
    const allChecks = docs.flatMap((d) => d.checks || []);
    const prog = checkProgress(allChecks, store);
    const subCards = data.cards.filter((c) => c.subject === sub.id);
    const cStats = cardStats(subCards, stState.cards, now);
    const st = examStatus(sub, now);
    const examDate = sub.exam.start.slice(0, 10);
    const cleared = store.isCleared(sub.id);

    return `
      <article class="card subject-card" style="--sub:${sub.color}">
        <div class="subject-accent"></div>
        ${cleared ? '<div class="cleared-stamp">已通关 · CLEARED</div>' : ''}
        <div class="subject-head">
          <div>
            <div class="subject-kicker">${esc(sub.code)} · ${shortDate(examDate)} ${sub.exam.start.slice(11)}–${sub.exam.end.slice(11)}</div>
            <h2 class="subject-name"><i class="sub-dot" style="background:${sub.color}"></i>${esc(sub.name)}</h2>
            <span class="exam-pill ${cleared || st.state === 'done' ? 'done' : ''}">${cleared ? '考试已通关' : esc(st.label)}</span>
          </div>
          ${allChecks.length
            ? progressRing(prog.pct, { size: 54, stroke: 4.5, color: sub.color, label: `${prog.pct}%` })
            : progressRing(subCards.length ? Math.round((cStats.mastered / subCards.length) * 100) : 0, { size: 54, stroke: 4.5, color: sub.color, label: `${cStats.mastered}卡` })}
        </div>

        <div class="subject-meta num">
          <span>${allChecks.length ? `清单 ${prog.done}/${prog.total}` : `${docs.length} 份讲义`}</span>
          <span>词卡 ${subCards.length} 张（待刷 ${cStats.actionable}）</span>
        </div>

        <div class="doc-list">
          ${docs.map((d) => {
            const dp = checkProgress(d.checks, store);
            return `
              <a class="doc-row" href="${docUrl(d.id)}">
                <span>${esc(d.title)}</span>
                <span class="doc-row-meta">${dp.total ? `${dp.done}/${dp.total}` : `${d.headings.length} 节`} ›</span>
              </a>`;
          }).join('')}
        </div>

        <div class="subject-foot">
          <a class="btn primary sm" style="--btn-bg:${sub.color}" href="${docUrl(docs[0].id)}">开始阅读</a>
          <a class="btn ghost sm" href="#/cram/${sub.id}">${icon('zap', { size: 13 })} 急救页</a>
          <button class="btn subtle sm" data-clear-sub="${sub.id}" title="考完盖章">${icon('award', { size: 13 })} ${cleared ? '撤销' : '考完盖章'}</button>
        </div>
      </article>`;
  }).join('');

  container.innerHTML = `
    <section class="page subjects-page">
      <div class="page-head">
        <div>
          <div class="page-kicker">LIBRARY · ${clearedCount}/6 已通关</div>
          <h1>学科讲义与清单</h1>
        </div>
        <a class="btn ghost sm" href="#/cram/saved">${icon('star', { size: 14 })} 我的救命纸 (${savedCount})</a>
      </div>

      <div class="search-box">
        ${icon('search', { size: 16 })}
        <input type="search" id="global-search" placeholder="搜全 6 科考点、章节、术语或公式（如：AIDA、CAPM、垄断、仲裁…）" autocomplete="off" />
      </div>
      <div id="search-results" class="search-results"></div>

      <div class="subjects-grid">${cardsHtml}</div>
    </section>
  `;

  container.querySelectorAll('[data-clear-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const subId = btn.dataset.clearSub;
      const sub = sMap[subId];
      const nowCleared = store.toggleCleared(subId);
      if (nowCleared) {
        const r = btn.getBoundingClientRect();
        sparkle(r.left + r.width / 2, r.top, sub.color, 22);
        toast(`恭喜！${sub.name} 已盖上通关印章`);
      } else {
        toast(`已撤销 ${sub.name} 通关印章`);
      }
      renderSubjects(container, { data, store });
    });
  });

  const input = container.querySelector('#global-search');
  const out = container.querySelector('#search-results');
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { out.innerHTML = ''; return; }
    const hits = [];
    for (const d of data.docs) {
      const sub = sMap[d.subject];
      for (const h of d.headings) {
        if (h.text.toLowerCase().includes(q)) {
          hits.push({ sub, title: h.text, meta: `${sub.name} · ${d.title}`, href: docUrl(d.id, h.slug) });
        }
      }
    }
    const cardHits = [];
    for (const c of data.cards) {
      const plain = (c.front + ' ' + c.back).replace(/<[^>]+>/g, '').toLowerCase();
      if (plain.includes(q)) cardHits.push({ sub: sMap[c.subject], card: c });
    }
    if (!hits.length && !cardHits.length) {
      out.innerHTML = `<div class="card muted small" style="padding:14px 16px;margin-bottom:14px">未找到与 “${esc(input.value)}” 相关的章节或卡片</div>`;
      return;
    }
    out.innerHTML = `
      <div class="card search-panel">
        ${hits.length ? `
          <div class="search-sec-label">匹配章节 (${hits.length})</div>
          <div class="search-list">
            ${hits.slice(0, 12).map((h) => `
              <a class="search-hit" href="${h.href}">
                <span class="sub-dot" style="background:${h.sub.color}"></span>
                <span class="search-hit-title">${esc(h.title)}</span>
                <span class="muted small">${esc(h.meta)}</span>
              </a>`).join('')}
          </div>` : ''}
        ${cardHits.length ? `
          <div class="search-sec-label">匹配词卡与公式 (${cardHits.length})</div>
          <div>
            ${cardHits.slice(0, 10).map(({ sub, card }) => `
              <details class="search-card-item">
                <summary>
                  <span class="sub-dot" style="background:${sub.color}"></span>
                  <span>${card.front}</span>
                  <span class="muted small">${esc(sub.name)}</span>
                </summary>
                <div class="search-card-back">${card.back}</div>
              </details>`).join('')}
          </div>` : ''}
      </div>`;
  });
}
