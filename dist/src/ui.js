// UI 辅助函数：转义、环形进度条、轻提示、完成彩纸动效。

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function progressRing(pct, { size = 48, stroke = 4.5, color = 'var(--accent)', label = '' } = {}) {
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

/** 轻轻撒几颗彩色星星，勾选完任务时有小小成就感 */
export function sparkle(x, y, color = '#ff7a85') {
  const colors = [color, '#f5a524', '#14b8a6', '#8b5cf6', '#3b82f6'];
  const count = 12;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    dot.className = 'spark';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 26 + Math.random() * 34;
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.background = colors[i % colors.length];
    dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    dot.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 650);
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
