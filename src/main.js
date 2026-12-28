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
const moreSheetEl = document.getElementById('more-sheet-root');
const moreBtnEl = document.getElementById('btn-mobile-more');
const MORE_TABS = new Set(['calendar', 'cards', 'cram', 'settings']);
let data = null;
let pomo = null;
let moreOpen = false;
let currentTab = 'today';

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
  if (moreOpen) renderMoreSheet();
}

function updateNavActive(tab) {
  const mapped = tab === 'doc' ? 'subjects' : tab;
  currentTab = mapped;
  document.querySelectorAll('[data-nav]').forEach((el) => {
    const isMatch = el.dataset.nav === mapped || (el.dataset.nav === 'more' && MORE_TABS.has(mapped));
    el.classList.toggle('active', isMatch);
  });
}

function closeMoreSheet() {
  if (!moreOpen) return;
  moreOpen = false;
  if (moreSheetEl) moreSheetEl.innerHTML = '';
  moreBtnEl?.setAttribute('aria-expanded', 'false');
}

function renderMoreSheet() {
  if (!moreSheetEl) return;
  const curTheme = store.get().prefs.theme || 'paper';
  const up = data ? nextExam(data.subjects, new Date()) : null;
  const examLine = up
    ? `<span class="sheet-exam"><i class="sub-dot" style="background:${up.subject.color}"></i>${up.subject.name} · ${up.ongoing ? '考试中' : up.days === 0 ? '今天' : `剩 ${up.days} 天`}</span>`
    : `<span class="sheet-exam">6 门期末已全部收官</span>`;

  const links = [
    { tab: 'calendar', href: '#/calendar', ico: 'calendar', title: '复习日历', sub: '月历排期与日常安排' },
    { tab: 'cards', href: '#/cards', ico: 'cards', title: '翻卡与速测', sub: 'FSRS 记忆卡与错题本' },
    { tab: 'cram', href: '#/cram', ico: 'zap', title: '考前急救', sub: '6 科核心救命纸' },
    { tab: 'settings', href: '#/settings', ico: 'sliders', title: '统计与设置', sub: '热力图、备份与离线' },
  ];

  moreSheetEl.innerHTML = `
    <div class="sheet-backdrop" id="more-backdrop"></div>
    <div class="more-sheet" role="dialog" aria-label="更多功能">
      <div class="sheet-handle" aria-hidden="true"></div>
      <div class="more-sheet-head">
        <div>
          <strong>更多功能</strong>
          <div>${examLine}</div>
        </div>
        <button type="button" class="icon-btn sm" id="more-close" aria-label="关闭">${icon('x', { size: 16 })}</button>
      </div>
      <div class="more-grid">
        ${links.map((it) => `
          <a class="more-tile ${currentTab === it.tab ? 'active' : ''}" href="${it.href}">
            <span class="more-tile-ico">${icon(it.ico, { size: 19 })}</span>
            <strong>${it.title}</strong>
            <span>${it.sub}</span>
          </a>`).join('')}
      </div>
      <div class="more-tools">
        <button type="button" class="btn ghost sm" id="more-open-pomo">${icon('clock', { size: 15 })} 打开专注计时</button>
        <div class="theme-dots-row" aria-label="切换纸张主题">
          ${THEMES.map((t) => `
            <button type="button" class="theme-dot ${curTheme === t.id ? 'active' : ''}" data-sheet-theme="${t.id}"
              title="${t.name}" aria-label="${t.name}"
              style="background:${t.bg};border-color:${t.accent}"></button>`).join('')}
        </div>
      </div>
    </div>
  `;

  moreSheetEl.querySelector('#more-backdrop')?.addEventListener('click', closeMoreSheet);
  moreSheetEl.querySelector('#more-close')?.addEventListener('click', closeMoreSheet);
  moreSheetEl.querySelectorAll('.more-tile').forEach((a) => a.addEventListener('click', closeMoreSheet));
  moreSheetEl.querySelector('#more-open-pomo')?.addEventListener('click', () => {
    closeMoreSheet();
    pomo?.open();
  });
  moreSheetEl.querySelectorAll('[data-sheet-theme]').forEach((b) => {
    b.addEventListener('click', () => {
      store.setPref({ theme: b.dataset.sheetTheme });
      applyTheme();
    });
  });
}

function toggleMoreSheet() {
  if (moreOpen) closeMoreSheet();
  else {
    moreOpen = true;
    moreBtnEl?.setAttribute('aria-expanded', 'true');
    renderMoreSheet();
  }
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
  closeMoreSheet();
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
  moreBtnEl?.addEventListener('click', toggleMoreSheet);
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMoreSheet(); });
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
