// 本地状态管理（localStorage），向后兼容 v1 数据，损坏时自动回退默认值。
import { dateKey } from './dates.js';

export const STORAGE_KEY = 'final-review-state-v1';

const VALID_THEMES = new Set(['paper', 'matcha', 'blush', 'graphite']);

function normalizeTheme(t) {
  if (VALID_THEMES.has(t)) return t;
  if (t === 'dark') return 'graphite';
  return 'paper';
}

export function defaultState() {
  return {
    v: 2,
    checks: {},     // checkId -> true
    sessions: {},   // sessionId -> true
    cards: {},      // cardId -> serialized FSRS Card
    wrongs: {},     // cardId -> { count, lastAt }
    stars: {},      // key -> { key, subject, docId, slug, title, kind, createdAt }
    notes: {},      // key -> { key, subject, docId, slug, title, text, updatedAt }
    habits: [
      { id: 'h_review', title: '每日复盘 10 分钟', freq: 'daily', logs: {} },
      { id: 'h_cards', title: '刷 15 张记忆卡', freq: 'daily', logs: {} },
    ],
    cleared: {},    // subjectId -> ISO timestamp（通关印章）
    activity: {},   // 'YYYY-MM-DD' -> score（热力图）
    tasks: [],      // { id, date, title, time, tag, priority, done }
    pomodoro: {
      totalMinutes: 0,
      byDate: {},
    },
    prefs: {
      theme: 'paper', // 'paper' | 'matcha' | 'blush' | 'graphite'
      fontSize: 'md', // 'sm' | 'md' | 'lg'
      focusMin: 25,
      breakMin: 5,
    },
  };
}

function mergeSafe(raw) {
  const def = defaultState();
  if (!raw || typeof raw !== 'object') return def;
  const prefs = { ...def.prefs, ...(raw.prefs && typeof raw.prefs === 'object' ? raw.prefs : {}) };
  prefs.theme = normalizeTheme(prefs.theme);
  return {
    v: 2,
    checks: raw.checks && typeof raw.checks === 'object' ? { ...raw.checks } : {},
    sessions: raw.sessions && typeof raw.sessions === 'object' ? { ...raw.sessions } : {},
    cards: raw.cards && typeof raw.cards === 'object' ? { ...raw.cards } : {},
    wrongs: raw.wrongs && typeof raw.wrongs === 'object' ? { ...raw.wrongs } : {},
    stars: raw.stars && typeof raw.stars === 'object' ? { ...raw.stars } : {},
    notes: raw.notes && typeof raw.notes === 'object' ? { ...raw.notes } : {},
    habits: Array.isArray(raw.habits)
      ? raw.habits.filter((h) => h && h.id && h.title).map((h) => ({ ...h, logs: h.logs && typeof h.logs === 'object' ? { ...h.logs } : {} }))
      : def.habits,
    cleared: raw.cleared && typeof raw.cleared === 'object' ? { ...raw.cleared } : {},
    activity: raw.activity && typeof raw.activity === 'object' ? { ...raw.activity } : {},
    tasks: Array.isArray(raw.tasks)
      ? raw.tasks.filter((t) => t && t.id && t.title).map((t) => ({ priority: 'med', ...t }))
      : [],
    pomodoro: {
      totalMinutes: Number(raw.pomodoro?.totalMinutes) || 0,
      byDate: raw.pomodoro?.byDate && typeof raw.pomodoro.byDate === 'object' ? { ...raw.pomodoro.byDate } : {},
    },
    prefs,
  };
}

export function createStore(storage = globalThis.localStorage) {
  let state = defaultState();
  try {
    const str = storage?.getItem(STORAGE_KEY);
    if (str) state = mergeSafe(JSON.parse(str));
  } catch {
    state = defaultState();
  }

  const listeners = new Set();
  const persist = () => {
    try { storage?.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* quota */ }
    for (const fn of listeners) fn(state);
  };
  const bumpActivity = (pts = 1, day = dateKey()) => {
    state.activity[day] = (state.activity[day] || 0) + pts;
  };

  return {
    get: () => state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    // 清单勾选
    toggleCheck(id, forced) {
      const next = forced === undefined ? !state.checks[id] : !!forced;
      if (next) { state.checks[id] = true; bumpActivity(1); }
      else delete state.checks[id];
      persist();
      return next;
    },
    isChecked: (id) => !!state.checks[id],

    // 每日学习块打卡
    toggleSession(id) {
      if (state.sessions[id]) delete state.sessions[id];
      else { state.sessions[id] = true; bumpActivity(3); }
      persist();
      return !!state.sessions[id];
    },
    isSessionDone: (id) => !!state.sessions[id],

    // FSRS 卡片与错题本
    saveCard(id, cardData) {
      state.cards[id] = cardData;
      bumpActivity(1);
      persist();
    },
    recordWrong(cardId) {
      const cur = state.wrongs[cardId] || { count: 0 };
      state.wrongs[cardId] = { count: cur.count + 1, lastAt: new Date().toISOString() };
      bumpActivity(1);
      persist();
    },
    recordQuizRight(cardId, clearIfWrong = false) {
      if (clearIfWrong && state.wrongs[cardId]) {
        delete state.wrongs[cardId];
      }
      bumpActivity(1);
      persist();
    },
    clearWrong(cardId) {
      delete state.wrongs[cardId];
      persist();
    },
    isWrong: (cardId) => !!state.wrongs[cardId],

    // 讲义星标收藏与个人笔记
    toggleStar(item) {
      if (state.stars[item.key]) {
        delete state.stars[item.key];
        persist();
        return false;
      }
      state.stars[item.key] = { ...item, createdAt: new Date().toISOString() };
      persist();
      return true;
    },
    isStarred: (key) => !!state.stars[key],
    saveNote(item) {
      const text = String(item.text || '').trim();
      if (!text) delete state.notes[item.key];
      else state.notes[item.key] = { ...item, text, updatedAt: new Date().toISOString() };
      persist();
    },
    getNote: (key) => state.notes[key]?.text || '',

    // 重复习惯打卡
    addHabit({ title, freq = 'daily' }) {
      const clean = String(title || '').trim();
      if (!clean) return null;
      const habit = { id: 'h_' + Date.now().toString(36), title: clean, freq, logs: {} };
      state.habits = [...state.habits, habit];
      persist();
      return habit;
    },
    toggleHabit(id, day = dateKey()) {
      let checked = false;
      state.habits = state.habits.map((h) => {
        if (h.id !== id) return h;
        const logs = { ...h.logs };
        if (logs[day]) delete logs[day];
        else { logs[day] = true; checked = true; }
        return { ...h, logs };
      });
      if (checked) bumpActivity(1, day);
      persist();
      return checked;
    },
    deleteHabit(id) {
      state.habits = state.habits.filter((h) => h.id !== id);
      persist();
    },

    // 考完通关印章
    toggleCleared(subjectId) {
      if (state.cleared[subjectId]) delete state.cleared[subjectId];
      else state.cleared[subjectId] = new Date().toISOString();
      persist();
      return !!state.cleared[subjectId];
    },
    isCleared: (subjectId) => !!state.cleared[subjectId],

    // 日常待办（含优先级 + 一键顺延）
    addTask({ date, title, time = '', tag = '日常', priority = 'med' }) {
      const clean = String(title || '').trim();
      if (!clean) return null;
      const task = {
        id: 't_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        date, title: clean, time: String(time || '').trim(), tag, priority, done: false,
      };
      state.tasks = [task, ...state.tasks];
      persist();
      return task;
    },
    toggleTask(id) {
      let doneNow = false;
      state.tasks = state.tasks.map((t) => {
        if (t.id !== id) return t;
        doneNow = !t.done;
        return { ...t, done: doneNow };
      });
      if (doneNow) bumpActivity(1);
      persist();
    },
    deleteTask(id) {
      state.tasks = state.tasks.filter((t) => t.id !== id);
      persist();
    },
    tasksOn(date) {
      const rank = { high: 0, med: 1, low: 2 };
      return state.tasks
        .filter((t) => t.date === date)
        .sort((a, b) => Number(a.done) - Number(b.done) || (rank[a.priority] ?? 1) - (rank[b.priority] ?? 1));
    },
    overdueTasks(today = dateKey()) {
      return state.tasks.filter((t) => !t.done && t.date < today);
    },
    rolloverOverdue(today = dateKey()) {
      let moved = 0;
      state.tasks = state.tasks.map((t) => {
        if (!t.done && t.date < today) { moved++; return { ...t, date: today }; }
        return t;
      });
      if (moved) persist();
      return moved;
    },

    // 番茄钟专注记录
    addFocusMinutes(date, mins) {
      const m = Math.max(1, Math.round(mins));
      state.pomodoro.totalMinutes += m;
      state.pomodoro.byDate[date] = (state.pomodoro.byDate[date] || 0) + m;
      bumpActivity(Math.max(1, Math.round(m / 10)), date);
      persist();
    },

    // 外观与备份
    setPref(patch) {
      const next = { ...state.prefs, ...patch };
      if (patch.theme) next.theme = normalizeTheme(patch.theme);
      state.prefs = next;
      persist();
    },
    exportJSON() {
      return JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2);
    },
    importJSON(text) {
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object') throw new Error('无效的备份文件');
      state = mergeSafe(parsed);
      persist();
      return state;
    },
    reset(scope = 'all') {
      if (scope === 'cards') { state.cards = {}; state.wrongs = {}; }
      else if (scope === 'checks') { state.checks = {}; state.sessions = {}; }
      else state = defaultState();
      persist();
    },
  };
}
