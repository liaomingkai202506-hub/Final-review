// UI 辅助函数：转义、环形进度条、轻提示、克制庆祝动效、学科标签。

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function progressRing(pct, { size = 50, stroke = 4, color = 'var(--accent)', label = '' } = {}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, pct));
  const offset = c * (1 - clamped / 100);
  return `
    <div class="ring" style="width:${size}px;height:${size}px">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle class="ring-track" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" />
        <circle class="ring-fill" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"
          stroke="${color}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" />
      </svg>
      <span class="ring-label">${esc(label || `${Math.round(clamped)}%`)}</span>
    </div>
  `;
}

export function subPill(sub, extra = '') {
  return `<span class="sub-badge" style="--sub:${sub.color}"><i class="sub-dot" style="background:${sub.color}"></i>${esc(sub.name)}${extra ? ' ' + esc(extra) : ''}</span>`;
}

let toastTimer = null;
export function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

/** 轻量纸屑动效（打卡完成 / 考完通关盖章） */
export function sparkle(x, y, color = '#2563EB', burst = 10) {
  const colors = [color, '#D64958', '#C87612', '#0F8578', '#2563EB', '#2B8A56'];
  for (let i = 0; i < burst; i++) {
    const dot = document.createElement('span');
    dot.className = 'spark';
    const angle = (Math.PI * 2 * i) / burst + (Math.random() - 0.5) * 0.45;
    const dist = (burst > 14 ? 50 : 24) + Math.random() * (burst > 14 ? 90 : 30);
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.background = colors[i % colors.length];
    dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    dot.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 700);
  }
}

export function subjectMap(subjects) {
  return Object.fromEntries(subjects.map((s) => [s.id, s]));
}

export function checkProgress(ids, store) {
  if (!ids || !ids.length) return { done: 0, total: 0, pct: 0 };
  let done = 0;
  for (const id of ids) if (store.isChecked(id)) done++;
  return { done, total: ids.length, pct: Math.round((done / ids.length) * 100) };
}

export const THEMES = [
  { id: 'paper', name: '晨纸白', desc: '温和米白纸面，Things 3 质感', bg: '#F5F4F0', accent: '#2563EB', meta: '#F5F4F0' },
  { id: 'matcha', name: '抹茶书房', desc: '浅米绿宣纸配墨绿，久看不累', bg: '#F2F5F0', accent: '#2D6A4F', meta: '#F2F5F0' },
  { id: 'blush', name: '奶油樱纸', desc: '淡奶杏与豆沙玫瑰，柔和治愈', bg: '#FAF4F2', accent: '#C04B62', meta: '#FAF4F2' },
  { id: 'graphite', name: '深夜墨石', desc: '暖炭黑石墨表面，夜间护眼', bg: '#131312', accent: '#60A5FA', meta: '#131312' },
];
