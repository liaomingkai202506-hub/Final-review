// 「学科」视图：6 门课进度看板 + 全部 14 份讲义直达 + 全局知识点速搜。
import { examStatus, shortDate } from '../dates.js';
import { docUrl } from '../router.js';
import { esc, progressRing, checkProgress, subjectMap } from '../ui.js';
import { cardStats } from '../fsrs.js';

export function renderSubjects(container, { data, store }) {
  const now = new Date();
  const sMap = subjectMap(data.subjects);

  const cardsHtml = data.subjects.map((sub) => {
    const docs = data.docs.filter((d) => d.subject === sub.id);
    const allChecks = docs.flatMap((d) => d.checks || []);
    const prog = checkProgress(allChecks, store);
    const subCards = data.cards.filter((c) => c.subject === sub.id);
    const cStats = cardStats(subCards, store.get().cards, now);
    const st = examStatus(sub, now);
    const examDate = sub.exam.start.slice(0, 10);

    return `
      <article class="card subject-card glass" style="--sub:${sub.color}">
        <div class="subject-accent"></div>
        <div class="subject-head">
          <div>
            <div class="subject-kicker">${esc(sub.code)} · ${shortDate(examDate)} ${sub.exam.start.slice(11)}–${sub.exam.end.slice(11)}</div>
            <h2 class="subject-name">${sub.emoji} ${esc(sub.name)}</h2>
            <span class="exam-pill ${st.state}">${esc(st.label)}</span>
          </div>
          ${allChecks.length
            ? progressRing(prog.pct, { size: 58, stroke: 5, color: sub.color, label: `${prog.pct}%` })
            : progressRing(subCards.length ? Math.round((cStats.mastered / subCards.length) * 100) : 0, { size: 58, stroke: 5, color: sub.color, label: `${cStats.mastered}卡` })}
        </div>

        <div class="subject-meta muted small">
          ${allChecks.length ? `<span>☑️ 清单 ${prog.done}/${prog.total}</span>` : `<span>📚 精讲与词卡</span>`}
          <span>🃏 复习卡 ${subCards.length} 张（待刷 ${cStats.actionable}）</span>
        </div>

        <div class="doc-list">
          ${docs.map((d) => {
            const dp = checkProgress(d.checks, store);
            return `
              <a class="doc-row" href="${docUrl(d.id)}">
                <span class="doc-row-title">📖 ${esc(d.title)}</span>
                <span class="doc-row-meta">${dp.total ? `${dp.done}/${dp.total}` : `${d.headings.length} 节`} ›</span>
              </a>`;
          }).join('')}
        </div>

        <div class="subject-foot">
          <a class="btn primary sm" style="--btn-bg:${sub.color}" href="${docUrl(docs[0].id)}">直接开始复习</a>
          <a class="btn ghost sm" href="#/cards/${sub.id}">🃏 刷本科词卡</a>
        </div>
      </article>`;
  }).join('');

  container.innerHTML = `
    <section class="page subjects-page">
      <div class="sec-head">
        <div>
          <h1>📚 6 门学科讲义与清单</h1>
          <p class="muted small">点任意讲义即可直接在网页里阅读、打勾打卡、开启「遮挡自测」背诵重点</p>
        </div>
      </div>

      <div class="search-box glass">
        <span class="search-ico">🔍</span>
        <input type="search" id="global-search" placeholder="搜全 6 科考点 / 章节 / 术语 / 公式（如：AIDA、WACC、CAPM、垄断、仲裁...）" autocomplete="off" />
      </div>
      <div id="search-results" class="search-results"></div>

      <div class="subjects-grid">${cardsHtml}</div>
    </section>
  `;

  const input = container.querySelector('#global-search');
  const out = container.querySelector('#search-results');

  const runSearch = () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { out.innerHTML = ''; return; }

    const hits = [];
    for (const d of data.docs) {
      const sub = sMap[d.subject];
      for (const h of d.headings) {
        if (h.text.toLowerCase().includes(q)) {
          hits.push({ type: 'heading', sub, title: h.text, meta: `${sub.name} · ${d.title}`, href: docUrl(d.id, h.slug) });
        }
      }
    }
    const cardHits = [];
    for (const c of data.cards) {
      const plain = (c.front + ' ' + c.back).replace(/<[^>]+>/g, '').toLowerCase();
      if (plain.includes(q)) {
        cardHits.push({ sub: sMap[c.subject], card: c });
      }
    }

    if (!hits.length && !cardHits.length) {
      out.innerHTML = `<div class="card glass muted small" style="padding:14px 16px">没有找到和 “${esc(input.value)}” 相关的章节或卡片</div>`;
      return;
    }

    out.innerHTML = `
      <div class="card glass search-panel">
        ${hits.length ? `
          <div class="search-sec-label">📖 匹配章节 (${hits.length})</div>
          <div class="search-list">
            ${hits.slice(0, 12).map((h) => `
              <a class="search-hit" href="${h.href}">
                <span class="sub-dot" style="background:${h.sub.color}"></span>
                <span class="search-hit-title">${esc(h.title)}</span>
                <span class="muted small">${esc(h.meta)}</span>
              </a>`).join('')}
          </div>` : ''}
        ${cardHits.length ? `
          <div class="search-sec-label">🃏 匹配词卡 / 公式 (${cardHits.length})</div>
          <div class="search-cards">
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
  };

  input.addEventListener('input', runSearch);
}
