// 全局「课件页码摘要抽屉」：点击任意蓝色页码标签（如 CH11 p.18–19 / Ch.05 p.21）即滑出对应 PPT/PDF 要点，支持前后翻页。
import { esc } from '../ui.js';
import { icon } from '../icons.js';

const slideCache = new Map();

async function loadSubjectSlides(subId) {
  if (slideCache.has(subId)) return slideCache.get(subId);
  const res = await fetch(`content/slides/${encodeURIComponent(subId)}.json`);
  if (!res.ok) throw new Error(`课件摘要加载失败 (${res.status})`);
  const json = await res.json();
  slideCache.set(subId, json);
  return json;
}

function parsePageRange(pagesStr, maxPage) {
  const parts = String(pagesStr || '1').split(/[–\-]/).map((n) => parseInt(n, 10)).filter((n) => !Number.isNaN(n));
  const start = Math.max(1, Math.min(maxPage, parts[0] || 1));
  const end = parts[1] ? Math.max(start, Math.min(maxPage, parts[1])) : start;
  return { start, end };
}

export function mountSlideDrawer(rootEl, getData) {
  let open = false;
  let state = null; // { sub, deckId, deck, page, rangeStart, rangeEnd, showRange }

  const close = () => {
    open = false;
    render();
  };

  const render = () => {
    if (!open || !state) {
      rootEl.innerHTML = '';
      return;
    }
    const { sub, deckId, deck, page, rangeStart, rangeEnd, showRange } = state;
    const total = deck.count || Object.keys(deck.pages || {}).length;
    const pagesToRender = [];
    if (showRange && rangeEnd > rangeStart && rangeEnd - rangeStart <= 4) {
      for (let p = rangeStart; p <= rangeEnd; p++) pagesToRender.push(p);
    } else {
      pagesToRender.push(page);
    }

    const cardsHtml = pagesToRender.map((pno) => {
      const info = deck.pages?.[String(pno)] || { t: `第 ${pno} 页`, p: [] };
      return `
        <div class="slide-card">
          <div class="slide-card-head">
            <span class="slide-pno">第 ${pno} 页 / 共 ${total} 页</span>
          </div>
          <h3 class="slide-title">${esc(info.t || `第 ${pno} 页`)}</h3>
          ${info.p?.length
            ? `<ul class="slide-pts">${info.p.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>`
            : `<p class="muted small" style="margin:6px 0 0">这一页以图表/封面为主，文字较少，可翻看前后页补充理解。</p>`}
        </div>`;
    }).join('');

    const rangeNote = rangeEnd > rangeStart
      ? `<div class="slide-range-bar">
          <span class="muted small">引用区间：p.${rangeStart}–${rangeEnd}</span>
          ${rangeEnd - rangeStart <= 4 ? '' : `<span class="muted small">用下方按钮逐页翻看</span>`}
        </div>` : '';

    const pageOptions = [];
    for (let i = 1; i <= total; i++) {
      const t = deck.pages?.[String(i)]?.t || '';
      const shortT = t.length > 26 ? t.slice(0, 25) + '…' : t;
      pageOptions.push(`<option value="${i}" ${i === page ? 'selected' : ''}>p.${i}${shortT ? ' · ' + esc(shortT) : ''}</option>`);
    }

    rootEl.innerHTML = `
      <div class="slide-backdrop" data-slide-close></div>
      <aside class="slide-drawer" role="dialog" aria-label="课件页码要点">
        <div class="slide-drawer-head">
          <div class="slide-drawer-title">
            <span class="sub-badge" style="--sub:${sub?.color || 'var(--accent)'}">
              <i class="sub-dot" style="background:${sub?.color || 'var(--accent)'}"></i>${esc(sub?.name || '')}
            </span>
            <h2>${esc(deck.title || deckId)}</h2>
          </div>
          <button class="icon-btn sm" data-slide-close aria-label="关闭">${icon('x', { size: 15 })}</button>
        </div>

        ${rangeNote}

        <div class="slide-drawer-body">${cardsHtml}</div>

        <div class="slide-drawer-foot">
          <button class="btn ghost sm" data-slide-step="-1" ${page <= 1 ? 'disabled' : ''}>${icon('arrowLeft', { size: 14 })} 上一页</button>
          <select class="slide-jump" aria-label="跳转页码">${pageOptions.join('')}</select>
          <button class="btn ghost sm" data-slide-step="1" ${page >= total ? 'disabled' : ''}>下一页 ${icon('arrowRight', { size: 14 })}</button>
        </div>
      </aside>
    `;
  };

  rootEl.addEventListener('click', (e) => {
    if (e.target.closest('[data-slide-close]')) { close(); return; }
    const stepBtn = e.target.closest('[data-slide-step]');
    if (stepBtn && state) {
      const total = state.deck.count || 1;
      const next = Math.max(1, Math.min(total, state.page + Number(stepBtn.dataset.slideStep)));
      state = { ...state, page: next, showRange: false };
      render();
    }
  });

  rootEl.addEventListener('change', (e) => {
    const sel = e.target.closest('.slide-jump');
    if (sel && state) {
      state = { ...state, page: Number(sel.value), showRange: false };
      render();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft' && state && state.page > 1) {
      state = { ...state, page: state.page - 1, showRange: false };
      render();
    } else if (e.key === 'ArrowRight' && state && state.page < (state.deck.count || 1)) {
      state = { ...state, page: state.page + 1, showRange: false };
      render();
    }
  });

  // 全局拦截所有 <button class="slide-ref"> 点击
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('.slide-ref[data-slide-sub][data-slide-deck]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const subId = btn.dataset.slideSub;
    const deckId = btn.dataset.slideDeck;
    const pagesStr = btn.dataset.slidePages || '1';
    try {
      const decks = await loadSubjectSlides(subId);
      const deck = decks[deckId];
      if (!deck) return;
      const { start, end } = parsePageRange(pagesStr, deck.count || 1);
      const sub = getData()?.subjects?.find((s) => s.id === subId);
      state = { sub, deckId, deck, page: start, rangeStart: start, rangeEnd: end, showRange: end > start };
      open = true;
      render();
    } catch { /* ignore */ }
  });
}
