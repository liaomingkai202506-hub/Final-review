// 应用入口：注入线性图标、加载 4 套主题皮肤、管理路由与离线缓存。
import { createStore } from './store.js';
import { parseHash } from './router.js';
import { renderToday } from './views/today.js';
import { renderCalendar } from './views/calendar.js';
import { renderSubjects } from './views/subjects.js';
import { renderReader } from './views/reader.js';
import { renderCards, cleanupCards } from './views/cards.js';
import { renderCram } from './views/cram.js';
import { renderDiet } from './views/diet.js';
import { renderFitness } from './views/fitness.js';
import { renderSettings } from './views/settings.js';
import { mountPomodoro } from './components/pomodoro.js';
import { mountSlideDrawer } from './components/slide-drawer.js';
import { nextExam } from './dates.js';
import { THEMES } from './ui.js';
import { icon } from './icons.js';

const store = createStore();
const mainEl = document.getElementById('app-main');
const pomoEl = document.getElementById('pomo-root');
let data = null;
let pomo = null;

function mountNavIcons() {
  document.querySelectorAll('[data-ico]').forEach((el) => {
    el.innerHTML = icon(el.dataset.ico, { size: 17 });
  });
}

function renderThemeDots() {
  const host = document.getElementById('sidebar-themes');
  if (!host) return;
  const cur = store.get().prefs.theme || 'paper';
  host.innerHTML = `
    <span class="theme-dots-label">纸张主题</span>
    <div class="theme-dots-row">
      ${THEMES.map((t) => `
        <button class="theme-dot ${cur === t.id ? 'active' : ''}" data-pick-theme="${t.id}"
          title="${t.name}" aria-label="${t.name}"
          style="background:${t.bg};border-color:${t.accent}"></button>`).join('')}
    </div>`;
  host.querySelectorAll('[data-pick-theme]').forEach((b) => {
    b.addEventListener('click', () => {
      store.setPref({ theme: b.dataset.pickTheme });
      applyTheme();
    });
  });
}

function applyTheme() {
  const id = store.get().prefs.theme || 'paper';
  const theme = THEMES.find((t) => t.id === id) || THEMES[0];
  document.documentElement.dataset.theme = theme.id;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme.meta;
  renderThemeDots();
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
    box.innerHTML = `<div class="side-exam-lbl">期末进度</div><strong>6 门已全部收官</strong>`;
    return;
  }
  const s = up.subject;
  box.style.setProperty('--sub', s.color);
  box.innerHTML = `
    <div class="side-exam-lbl">NEXT EXAM</div>
    <div class="side-exam-name"><i class="sub-dot" style="background:${s.color}"></i><span>${s.name}</span></div>
    <div class="side-exam-days">${up.ongoing ? '正在考试中' : up.days === 0 ? '就在今天' : `还有 <strong>${up.days}</strong> 天`}</div>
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
    renderCards(mainEl, { data, store, subjectId: segs[1] || null, query });
  } else if (tab === 'cram') {
    await renderCram(mainEl, { data, store, subjectId: segs[1] || null });
  } else if (tab === 'diet') {
    renderDiet(mainEl, { store, subTab: segs[1] || 'today', dateParam: query?.date || null });
  } else if (tab === 'fitness') {
    renderFitness(mainEl, { store });
  } else if (tab === 'settings') {
    renderSettings(mainEl, { data, store, applyTheme });
  } else {
    renderToday(mainEl, { data, store, date: null, pomo });
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

async function boot() {
  mountNavIcons();
  applyTheme();
  pomo = mountPomodoro(pomoEl, store);
  mountSlideDrawer(document.getElementById('slide-drawer-root'), () => data);

  try {
    const res = await fetch('content/data.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
    updateSidebarCountdown();
    window.addEventListener('hashchange', route);
    if (!location.hash) location.hash = '#/today';
    else await route();
  } catch (err) {
    mainEl.innerHTML = `<section class="page"><div class="card" style="padding:24px"><h2>数据加载失败</h2><p class="muted">${err.message}</p></div></section>`;
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

boot();
