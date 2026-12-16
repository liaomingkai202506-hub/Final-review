// 应用入口：加载数据、初始化状态/主题/番茄钟/离线缓存、响应路由切换。
import { createStore } from './store.js';
import { parseHash } from './router.js';
import { renderToday } from './views/today.js';
import { renderCalendar } from './views/calendar.js';
import { renderSubjects } from './views/subjects.js';
import { renderReader } from './views/reader.js';
import { renderCards, cleanupCards } from './views/cards.js';
import { renderSettings } from './views/settings.js';
import { mountPomodoro } from './components/pomodoro.js';
import { nextExam } from './dates.js';

const store = createStore();
const mainEl = document.getElementById('app-main');
const pomoEl = document.getElementById('pomo-root');
let data = null;
let pomo = null;

function applyTheme() {
  const pref = store.get().prefs.theme || 'auto';
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  const resolved = pref === 'auto' ? (prefersDark ? 'dark' : 'light') : pref;
  document.documentElement.dataset.theme = resolved;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = resolved === 'dark' ? '#0f1320' : '#f7f4ff';
  const btn = document.getElementById('quick-theme');
  if (btn) btn.textContent = resolved === 'dark' ? '☀️' : '🌙';
}

function updateNavActive(tab) {
  const mapped = tab === 'doc' ? 'subjects' : tab;
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === mapped);
  });
}

function updateSidebarCountdown() {
  const box = document.getElementById('sidebar-exam');
  if (!box || !data) return;
  const up = nextExam(data.subjects, new Date());
  if (!up) {
    box.innerHTML = `<div class="side-exam-lbl">🎉 期末状态</div><strong>全部考完啦！</strong>`;
    return;
  }
  const s = up.subject;
  box.style.setProperty('--sub', s.color);
  box.innerHTML = `
    <div class="side-exam-lbl">下一场考试</div>
    <div class="side-exam-name">${s.emoji} ${s.name}</div>
    <div class="side-exam-days">${up.ongoing ? '正在考试中' : up.days === 0 ? '就在今天！' : `还有 <strong>${up.days}</strong> 天`}</div>
  `;
}

async function route() {
  if (!data) return;
  cleanupCards();
  const { tab, segs, query } = parseHash();
  updateNavActive(tab);

  if (tab === 'today') {
    renderToday(mainEl, { data, store, date: segs[1] || null, pomo });
  } else if (tab === 'calendar') {
    renderCalendar(mainEl, { data, store, param: segs[1] || null });
  } else if (tab === 'subjects') {
    renderSubjects(mainEl, { data, store });
  } else if (tab === 'doc') {
    await renderReader(mainEl, { data, store, docId: segs[1], slug: segs[2] || null, query });
  } else if (tab === 'cards') {
    renderCards(mainEl, { data, store, subjectId: segs[1] || null });
  } else if (tab === 'settings') {
    renderSettings(mainEl, { data, store, applyTheme });
  } else {
    renderToday(mainEl, { data, store, date: null, pomo });
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

async function boot() {
  applyTheme();
  window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);

  document.getElementById('quick-theme')?.addEventListener('click', () => {
    const cur = document.documentElement.dataset.theme;
    store.setPref({ theme: cur === 'dark' ? 'light' : 'dark' });
    applyTheme();
  });

  pomo = mountPomodoro(pomoEl, store);

  try {
    const res = await fetch('content/data.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
    updateSidebarCountdown();
    window.addEventListener('hashchange', route);
    if (!location.hash) location.hash = '#/today';
    else await route();
  } catch (err) {
    mainEl.innerHTML = `<section class="page"><div class="card glass" style="padding:24px"><h2>数据加载失败</h2><p class="muted">${err.message}</p></div></section>`;
  }

  // 注册离线缓存 Service Worker（仅在 http/https 环境生效）
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

boot();
