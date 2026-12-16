// 「翻卡与速测」视图：保留 FSRS 智能翻卡与考前突击，新增四选一速测刷题 + 错题本。
import { previewRatings, serializeCard, cardStats, buildDueQueue } from '../fsrs.js';
import { generateQuiz } from '../quiz.js';
import { docUrl } from '../router.js';
import { esc, subjectMap, subPill, sparkle, toast } from '../ui.js';
import { icon } from '../icons.js';

let activeSubject = 'all';
let mode = 'fsrs'; // 'fsrs' | 'cram' | 'quiz' | 'wrongs'
let cramQueue = [];
let flipped = false;
let reviewedCount = 0;
let quizState = null; // { questions, idx, picked, rightCount, wrongIds, fromWrongs }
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

export function renderCards(container, { data, store, subjectId, query }) {
  cleanupCards();

  if (query?.mode && ['fsrs', 'cram', 'quiz', 'wrongs'].includes(query.mode)) {
    if (mode !== query.mode) {
      mode = query.mode;
      quizState = null;
      flipped = false;
    }
  }
  if (subjectId && (subjectId === 'all' || data.subjects.some((s) => s.id === subjectId))) {
    if (activeSubject !== subjectId) {
      activeSubject = subjectId;
      cramQueue = [];
      quizState = null;
      flipped = false;
    }
  }

  const sMap = subjectMap(data.subjects);
  const now = new Date();
  const st = store.get();
  const saved = st.cards;
  const wrongMap = st.wrongs || {};
  const pool = activeSubject === 'all' ? data.cards : data.cards.filter((c) => c.subject === activeSubject);
  const stats = cardStats(pool, saved, now);
  const wrongPool = pool.filter((c) => wrongMap[c.id]);
  const totalWrongCount = Object.keys(wrongMap).length;

  // 学科筛选条
  const allStats = cardStats(data.cards, saved, now);
  const filtersHtml = [
    `<button class="filter-pill ${activeSubject === 'all' ? 'active' : ''}" data-sub="all">全部 <span>${allStats.actionable}</span></button>`,
    ...data.subjects.map((s) => {
      const sc = data.cards.filter((c) => c.subject === s.id);
      const cs = cardStats(sc, saved, now);
      return `<button class="filter-pill ${activeSubject === s.id ? 'active' : ''}" data-sub="${s.id}"><i class="sub-dot" style="background:${s.color}"></i>${esc(s.short || s.name)} <span>${cs.actionable}</span></button>`;
    }),
  ].join('');

  // 模式切换分段器
  const segHtml = `
    <div class="seg" role="tablist">
      <button class="${mode === 'fsrs' ? 'active' : ''}" data-mode="fsrs">${icon('cards', { size: 14 })} 智能翻卡</button>
      <button class="${mode === 'cram' ? 'active' : ''}" data-mode="cram">${icon('zap', { size: 14 })} 考前突击</button>
      <button class="${mode === 'quiz' ? 'active' : ''}" data-mode="quiz">${icon('quiz', { size: 14 })} 速测刷题</button>
      <button class="${mode === 'wrongs' ? 'active' : ''}" data-mode="wrongs">${icon('alert', { size: 14 })} 错题本 (${totalWrongCount})</button>
    </div>`;

  // 根据模式渲染主体
  let stageHtml = '';
  let current = null;
  let curSub = null;
  let ratings = [];

  if (mode === 'quiz') {
    if (!quizState) {
      quizState = {
        questions: generateQuiz(pool, data.cards, { count: Math.min(10, pool.length) }),
        idx: 0, picked: null, rightCount: 0, wrongIds: [], fromWrongs: false,
      };
    }
    stageHtml = renderQuizStage(quizState, sMap);
  } else if (mode === 'wrongs') {
    stageHtml = renderWrongsStage(wrongPool, wrongMap, sMap);
  } else {
    let queue;
    if (mode === 'cram') {
      if (!cramQueue.length) cramQueue = shuffle(pool);
      queue = cramQueue;
    } else {
      queue = buildDueQueue(pool, saved, now);
    }
    current = queue[0] || null;
    curSub = current ? sMap[current.subject] : null;
    ratings = current && mode === 'fsrs' ? previewRatings(saved[current.id], now) : [];
    stageHtml = renderFlashStage(current, curSub, ratings, mode, flipped);
  }

  container.innerHTML = `
    <section class="page cards-page">
      <div class="page-head">
        <div>
          <div class="page-kicker">ACTIVE RECALL · 本次已刷 ${reviewedCount} 题</div>
          <h1>翻卡与速测刷题</h1>
        </div>
        ${segHtml}
      </div>

      <div class="filter-bar">${filtersHtml}</div>

      <div class="cards-summary">
        <div><strong>${stats.due}</strong><span>待复习</span></div>
        <div><strong>${stats.fresh}</strong><span>新卡片</span></div>
        <div><strong>${stats.mastered}</strong><span>已巩固</span></div>
        <div><strong style="color:${wrongPool.length ? 'var(--danger)' : 'inherit'}">${wrongPool.length}</strong><span>错题本</span></div>
      </div>

      ${stageHtml}
    </section>
  `;

  // 公共切换事件
  container.querySelectorAll('[data-sub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSubject = btn.dataset.sub;
      cramQueue = [];
      quizState = null;
      flipped = false;
      renderCards(container, { data, store });
    });
  });

  container.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.mode;
      cramQueue = [];
      quizState = null;
      flipped = false;
      renderCards(container, { data, store });
    });
  });

  // 翻卡模式事件
  const doFlip = () => {
    if (!current || flipped) return;
    flipped = true;
    renderCards(container, { data, store });
  };

  const doRate = (ratingNum, btnEl) => {
    const picked = ratings.find((r) => r.rating === Number(ratingNum));
    if (!picked || !current) return;
    store.saveCard(current.id, serializeCard(picked.next));
    if (picked.key === 'again') store.recordWrong(current.id);
    reviewedCount++;
    flipped = false;
    if (picked.key === 'good' || picked.key === 'easy') {
      const r = btnEl?.getBoundingClientRect();
      if (r) sparkle(r.left + r.width / 2, r.top, curSub.color, 9);
    }
    renderCards(container, { data, store });
  };

  const doCram = (action) => {
    if (!cramQueue.length) return;
    const top = cramQueue.shift();
    if (action === 'again') {
      store.recordWrong(top.id);
      cramQueue.splice(Math.min(3, cramQueue.length), 0, top);
    }
    reviewedCount++;
    flipped = false;
    if (!cramQueue.length) toast('本轮考前突击全部刷完');
    renderCards(container, { data, store });
  };

  container.querySelector('#switch-cram')?.addEventListener('click', () => {
    mode = 'cram'; cramQueue = shuffle(pool); flipped = false;
    renderCards(container, { data, store });
  });
  container.querySelector('#flashcard')?.addEventListener('click', () => {
    if (!current) return;
    flipped = !flipped;
    renderCards(container, { data, store });
  });
  container.querySelector('#btn-flip')?.addEventListener('click', doFlip);
  container.querySelectorAll('[data-rate]').forEach((btn) => btn.addEventListener('click', () => doRate(btn.dataset.rate, btn)));
  container.querySelectorAll('[data-cram]').forEach((btn) => btn.addEventListener('click', () => doCram(btn.dataset.cram)));

  // 速测刷题事件
  const pickOption = (optIdx) => {
    if (!quizState || quizState.picked !== null) return;
    const q = quizState.questions[quizState.idx];
    if (!q) return;
    quizState.picked = optIdx;
    reviewedCount++;
    const chosen = q.options[optIdx];
    if (chosen?.correct) {
      quizState.rightCount++;
      store.recordQuizRight(q.card.id, quizState.fromWrongs);
    } else {
      quizState.wrongIds.push(q.card.id);
      store.recordWrong(q.card.id);
    }
    renderCards(container, { data, store });
  };

  const nextQuizQ = () => {
    if (!quizState) return;
    quizState.idx++;
    quizState.picked = null;
    renderCards(container, { data, store });
  };

  container.querySelectorAll('[data-quiz-opt]').forEach((btn) => {
    btn.addEventListener('click', () => pickOption(Number(btn.dataset.quizOpt)));
  });
  container.querySelector('#btn-quiz-next')?.addEventListener('click', nextQuizQ);
  container.querySelector('#btn-quiz-restart')?.addEventListener('click', () => {
    quizState = {
      questions: generateQuiz(pool, data.cards, { count: Math.min(10, pool.length) }),
      idx: 0, picked: null, rightCount: 0, wrongIds: [], fromWrongs: false,
    };
    renderCards(container, { data, store });
  });
  container.querySelector('#btn-quiz-wrongs')?.addEventListener('click', () => {
    const wp = pool.filter((c) => store.isWrong(c.id));
    if (!wp.length) { toast('错题本已清空'); return; }
    mode = 'quiz';
    quizState = {
      questions: generateQuiz(wp, data.cards, { count: Math.min(10, wp.length) }),
      idx: 0, picked: null, rightCount: 0, wrongIds: [], fromWrongs: true,
    };
    renderCards(container, { data, store });
  });

  // 错题本事件
  container.querySelector('#btn-drill-wrongs')?.addEventListener('click', () => {
    if (!wrongPool.length) return;
    mode = 'quiz';
    quizState = {
      questions: generateQuiz(wrongPool, data.cards, { count: Math.min(10, wrongPool.length) }),
      idx: 0, picked: null, rightCount: 0, wrongIds: [], fromWrongs: true,
    };
    renderCards(container, { data, store });
  });
  container.querySelectorAll('[data-clear-wrong]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.clearWrong(btn.dataset.clearWrong);
      toast('已从错题本移出');
      renderCards(container, { data, store });
    });
  });

  // 键盘快捷键
  keyHandler = (e) => {
    if (e.target.closest('input, textarea, select')) return;
    if (mode === 'quiz' && quizState) {
      if (quizState.picked === null && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
        pickOption(Number(e.code.slice(-1)) - 1);
      } else if (quizState.picked !== null && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        nextQuizQ();
      }
      return;
    }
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

function renderFlashStage(current, curSub, ratings, mode, flipped) {
  if (!current) {
    return `
      <div class="card empty-cards">
        <h3>这一组待复习卡片已全部清完</h3>
        <p class="muted small" style="margin:8px 0 16px">FSRS 已按记忆曲线排好下次复习时间。考前想再刷一遍可切到「考前突击」或「速测刷题」。</p>
        <div class="preview-actions" style="justify-content:center">
          <button class="btn primary sm" id="switch-cram">开启考前突击</button>
          <button class="btn ghost sm" data-mode="quiz">去速测 10 题</button>
        </div>
      </div>`;
  }
  return `
    <div class="flash-stage">
      <div class="flash-meta">
        ${subPill(curSub)}
        <span class="muted small">${esc(current.source || '')}</span>
        <a class="link-soft small" href="${docUrl(current.docId)}">查看讲义 ${icon('external', { size: 12 })}</a>
      </div>

      <div class="flashcard-scene ${flipped ? 'is-flipped' : ''}" id="flashcard" tabindex="0" role="button" aria-label="轻点翻卡">
        <div class="flashcard-inner">
          <div class="flashcard-face front" style="--sub:${curSub.color}">
            <div class="face-tag">正面 · 尝试回忆</div>
            <div class="face-content front-content">${current.front}</div>
            <div class="face-hint">轻点卡片或按空格键翻面</div>
          </div>
          <div class="flashcard-face back" style="--sub:${curSub.color}">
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
            <button class="rate-btn danger" data-cram="again"><strong>没记住</strong><span>记入错题并稍后重抽</span></button>
            <button class="rate-btn good" data-cram="pass"><strong>记住了</strong><span>移出本轮突击</span></button>
          </div>
        `}
      </div>
    </div>`;
}

function renderQuizStage(qs, sMap) {
  if (!qs.questions.length) {
    return `<div class="card empty-cards"><h3>当前筛选下暂无足够卡片出题</h3></div>`;
  }
  if (qs.idx >= qs.questions.length) {
    const pct = Math.round((qs.rightCount / qs.questions.length) * 100);
    return `
      <div class="card quiz-result flash-stage">
        <div class="page-kicker">${qs.fromWrongs ? '错题清剿完成' : '本轮速测成绩'}</div>
        <div class="quiz-score">${pct}%</div>
        <p class="muted">答对 <strong>${qs.rightCount}</strong> / ${qs.questions.length} 题${qs.wrongIds.length ? `，${qs.wrongIds.length} 道错题已自动收入错题本` : '，全对通关！'}</p>
        <div class="preview-actions" style="justify-content:center;margin-top:16px">
          <button class="btn primary" id="btn-quiz-restart">再来一组 10 题</button>
          ${qs.wrongIds.length ? `<button class="btn ghost" id="btn-quiz-wrongs">马上重刷错题</button>` : ''}
        </div>
      </div>`;
  }

  const q = qs.questions[qs.idx];
  const sub = sMap[q.card.subject];
  const letters = ['A', 'B', 'C', 'D'];
  const answered = qs.picked !== null;
  const pct = Math.round(((qs.idx + (answered ? 1 : 0)) / qs.questions.length) * 100);

  return `
    <div class="flash-stage">
      <div class="mini-prog">
        <div class="mini-prog-bar"><div style="width:${pct}%;background:${sub.color}"></div></div>
        <span class="num">${qs.idx + 1} / ${qs.questions.length}</span>
      </div>
      <div class="quiz-box">
        <div class="quiz-top">
          ${subPill(sub, qs.fromWrongs ? '· 错题重测' : '')}
          <span>${esc(q.card.source || '')}</span>
        </div>
        <div class="quiz-q">${q.card.front}</div>
        <div class="quiz-opts">
          ${q.options.map((opt, i) => {
            let cls = '';
            if (answered) {
              if (opt.correct) cls = 'is-correct';
              else if (i === qs.picked) cls = 'is-wrong';
            }
            return `
              <button class="quiz-opt ${cls}" data-quiz-opt="${i}" ${answered ? 'disabled' : ''}>
                <span class="quiz-opt-k">${letters[i]}</span>
                <div>${opt.html}</div>
              </button>`;
          }).join('')}
        </div>
        ${answered ? `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding-top:4px;flex-wrap:wrap">
            <span class="small" style="font-weight:600;color:${q.options[qs.picked]?.correct ? 'var(--good)' : 'var(--danger)'}">
              ${q.options[qs.picked]?.correct
                ? (qs.fromWrongs ? '答对了，已从错题本清除' : '回答正确')
                : '答错了，已自动加入错题本'}
            </span>
            <button class="btn primary sm" id="btn-quiz-next">
              ${qs.idx + 1 < qs.questions.length ? '下一题 (回车)' : '查看本轮成绩'} ${icon('arrowRight', { size: 14 })}
            </button>
          </div>` : ''}
      </div>
    </div>`;
}

function renderWrongsStage(wrongPool, wrongMap, sMap) {
  if (!wrongPool.length) {
    return `
      <div class="card empty-cards">
        <h3>当前没有错题</h3>
        <p class="muted small" style="margin:8px 0 16px">在「速测刷题」里答错，或在「智能翻卡」里点了「忘了」的卡片都会自动汇集到这里，考前专门清零。</p>
        <button class="btn primary sm" data-mode="quiz">去做一组 10 题速测</button>
      </div>`;
  }
  return `
    <div class="stack">
      <div class="sec-head">
        <h2>待攻克错题 (${wrongPool.length})</h2>
        <button class="btn primary sm" id="btn-drill-wrongs">${icon('quiz', { size: 14 })} 专刷这些错题</button>
      </div>
      ${wrongPool.map((c) => {
        const sub = sMap[c.subject];
        const meta = wrongMap[c.id];
        return `
          <div class="wrong-item">
            <div class="wrong-head">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                ${subPill(sub)}
                <span class="muted small">错 ${meta.count} 次 · ${esc(c.source || '')}</span>
              </div>
              <button class="btn ghost sm" data-clear-wrong="${c.id}">已掌握，移出</button>
            </div>
            <div style="font-weight:650;font-size:1rem">${c.front}</div>
            <details class="search-card-item" style="margin-top:2px">
              <summary class="small muted">点此展开核对答案</summary>
              <div class="search-card-back">${c.back}</div>
            </details>
          </div>`;
      }).join('')}
    </div>`;
}
