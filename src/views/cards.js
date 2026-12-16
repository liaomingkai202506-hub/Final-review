// 「复习卡」视图：基于 GitHub ts-fsrs 的间隔重复翻卡 + 考前突击乱序模式。
import { previewRatings, serializeCard, cardStats, buildDueQueue } from '../fsrs.js';
import { docUrl } from '../router.js';
import { esc, subjectMap, sparkle, toast } from '../ui.js';

let activeSubject = 'all';
let mode = 'fsrs'; // 'fsrs' | 'cram'
let cramQueue = [];
let flipped = false;
let reviewedCount = 0;
let keyHandler = null;

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function cleanupCards() {
  if (keyHandler) {
    window.removeEventListener('keydown', keyHandler);
    keyHandler = null;
  }
}

export function renderCards(container, { data, store, subjectId }) {
  cleanupCards();
  if (subjectId && (subjectId === 'all' || data.subjects.some((s) => s.id === subjectId))) {
    if (activeSubject !== subjectId) {
      activeSubject = subjectId;
      cramQueue = [];
      flipped = false;
    }
  }

  const sMap = subjectMap(data.subjects);
  const now = new Date();
  const saved = store.get().cards;
  const pool = activeSubject === 'all' ? data.cards : data.cards.filter((c) => c.subject === activeSubject);
  const stats = cardStats(pool, saved, now);

  let queue;
  if (mode === 'cram') {
    if (!cramQueue.length) cramQueue = shuffle(pool);
    queue = cramQueue;
  } else {
    queue = buildDueQueue(pool, saved, now);
  }

  const current = queue[0] || null;
  const curSub = current ? sMap[current.subject] : null;
  const ratings = current && mode === 'fsrs' ? previewRatings(saved[current.id], now) : [];

  // 学科筛选条
  const allStats = cardStats(data.cards, saved, now);
  const filtersHtml = [
    `<button class="filter-pill ${activeSubject === 'all' ? 'active' : ''}" data-sub="all">全部 <span>${allStats.actionable}</span></button>`,
    ...data.subjects.map((s) => {
      const sc = data.cards.filter((c) => c.subject === s.id);
      const st = cardStats(sc, saved, now);
      return `<button class="filter-pill ${activeSubject === s.id ? 'active' : ''}" style="--sub:${s.color}" data-sub="${s.id}">${s.emoji} ${esc(s.name)} <span>${st.actionable}</span></button>`;
    }),
  ].join('');

  // 卡片主体
  let stageHtml = '';
  if (!current) {
    stageHtml = `
      <div class="card glass empty-cards">
        <div class="empty-cards-icon">🌟</div>
        <h2>这一组的待复习卡片已经全部清完！</h2>
        <p class="muted">FSRS 算法已根据你的记忆曲线安排好下次出现的时间。想考前再强化一遍，可以切到「考前突击」模式随机刷。</p>
        <div class="preview-actions" style="justify-content:center">
          <button class="btn primary" id="switch-cram">🔥 开启考前突击模式</button>
          <button class="btn ghost" data-sub="all">查看全部学科</button>
        </div>
      </div>`;
  } else {
    stageHtml = `
      <div class="flash-stage">
        <div class="flash-meta">
          <span class="sub-badge" style="--sub:${curSub.color}">${curSub.emoji} ${esc(curSub.name)}</span>
          <span class="muted small">${esc(current.source || '')}</span>
          <a class="link-soft small" href="${docUrl(current.docId)}">查看讲义 ↗</a>
        </div>

        <div class="flashcard-scene ${flipped ? 'is-flipped' : ''}" id="flashcard" tabindex="0" role="button" aria-label="轻点翻卡">
          <div class="flashcard-inner">
            <div class="flashcard-face front glass" style="--sub:${curSub.color}">
              <div class="face-tag">正面 · 尝试回忆</div>
              <div class="face-content front-content">${current.front}</div>
              <div class="face-hint">轻点卡片或按空格键翻面</div>
            </div>
            <div class="flashcard-face back glass" style="--sub:${curSub.color}">
              <div class="face-tag">背面 · 核对答案</div>
              <div class="face-front-echo">${current.front}</div>
              <div class="face-content back-content">${current.back}</div>
            </div>
          </div>
        </div>

        <div class="flash-controls">
          ${!flipped ? `
            <button class="btn primary lg" id="btn-flip">显示答案（空格）</button>
          ` : mode === 'fsrs' ? `
            <div class="rate-grid">
              ${ratings.map((r) => `
                <button class="rate-btn ${r.color}" data-rate="${r.rating}">
                  <strong>${r.label}</strong>
                  <span>${r.intervalText}</span>
                </button>`).join('')}
            </div>
          ` : `
            <div class="cram-grid">
              <button class="rate-btn danger" data-cram="again"><strong>再记一次</strong><span>放回后面继续抽</span></button>
              <button class="rate-btn good" data-cram="pass"><strong>记住了 ✓</strong><span>移出本轮突击</span></button>
            </div>
          `}
        </div>
      </div>`;
  }

  container.innerHTML = `
    <section class="page cards-page">
      <div class="sec-head">
        <div>
          <h1>🃏 智能复习卡</h1>
          <p class="muted small">基于 GitHub 开源 FSRS 算法排期 · 本次已刷 <strong>${reviewedCount}</strong> 张</p>
        </div>
        <div class="mode-switch glass">
          <button class="${mode === 'fsrs' ? 'active' : ''}" data-mode="fsrs">🧠 智能间隔</button>
          <button class="${mode === 'cram' ? 'active' : ''}" data-mode="cram">🔥 考前突击</button>
        </div>
      </div>

      <div class="filter-bar">${filtersHtml}</div>

      <div class="cards-summary glass">
        <div><strong>${stats.due}</strong><span>待复习</span></div>
        <div><strong>${stats.fresh}</strong><span>新卡片</span></div>
        <div><strong>${stats.mastered}</strong><span>已巩固</span></div>
        <div><strong>${stats.total}</strong><span>总计</span></div>
      </div>

      ${stageHtml}
    </section>
  `;

  const doFlip = () => {
    if (!current || flipped) return;
    flipped = true;
    renderCards(container, { data, store });
  };

  const doRate = (ratingNum, btnEl) => {
    const picked = ratings.find((r) => r.rating === Number(ratingNum));
    if (!picked || !current) return;
    store.saveCard(current.id, serializeCard(picked.next));
    reviewedCount++;
    flipped = false;
    if (picked.key === 'good' || picked.key === 'easy') {
      const rect = btnEl?.getBoundingClientRect();
      if (rect) sparkle(rect.left + rect.width / 2, rect.top, curSub.color);
    }
    renderCards(container, { data, store });
  };

  const doCram = (action) => {
    if (!cramQueue.length) return;
    const top = cramQueue.shift();
    if (action === 'again') {
      const pos = Math.min(3, cramQueue.length);
      cramQueue.splice(pos, 0, top);
    }
    reviewedCount++;
    flipped = false;
    if (!cramQueue.length) toast('🔥 本轮突击全部刷完！');
    renderCards(container, { data, store });
  };

  container.querySelectorAll('[data-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSubject = btn.dataset.sub;
      cramQueue = [];
      flipped = false;
      renderCards(container, { data, store });
    });
  });

  container.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.mode;
      cramQueue = [];
      flipped = false;
      renderCards(container, { data, store });
    });
  });

  container.querySelector('#switch-cram')?.addEventListener('click', () => {
    mode = 'cram';
    cramQueue = shuffle(pool);
    flipped = false;
    renderCards(container, { data, store });
  });

  container.querySelector('#flashcard')?.addEventListener('click', () => {
    if (!current) return;
    flipped = !flipped;
    renderCards(container, { data, store });
  });
  container.querySelector('#btn-flip')?.addEventListener('click', doFlip);

  container.querySelectorAll('[data-rate]').forEach((btn) => {
    btn.addEventListener('click', () => doRate(btn.dataset.rate, btn));
  });

  container.querySelectorAll('[data-cram]').forEach((btn) => {
    btn.addEventListener('click', () => doCram(btn.dataset.cram));
  });

  // 键盘快捷键（外接键盘的 iPad / 电脑超顺手）
  keyHandler = (e) => {
    if (e.target.closest('input, textarea, select')) return;
    if (e.code === 'Space') {
      e.preventDefault();
      if (!flipped) doFlip();
    } else if (flipped && mode === 'fsrs' && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
      const idx = Number(e.code.slice(-1)) - 1;
      if (ratings[idx]) doRate(ratings[idx].rating, null);
    } else if (flipped && mode === 'cram' && (e.code === 'Digit1' || e.code === 'Digit2')) {
      doCram(e.code === 'Digit1' ? 'again' : 'pass');
    }
  };
  window.addEventListener('keydown', keyHandler);
}
