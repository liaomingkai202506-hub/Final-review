// 本地状态管理（localStorage），损坏时自动回退默认值，不白屏。

export const STORAGE_KEY = 'final-review-state-v1';

export function defaultState() {
  return {
    v: 1,
    checks: {},       // checkId -> true
    sessions: {},     // sessionId -> true (手动完成)
    cards: {},        // cardId -> serialized FSRS Card
    tasks: [],        // 自定义日常待办: { id, date, title, time, tag, done }
    pomodoro: {       // 番茄钟记录: { totalMinutes, byDate: { 'YYYY-MM-DD': mins } }
      totalMinutes: 0,
      byDate: {},
    },
    prefs: {
      theme: 'auto',  // 'auto' | 'light' | 'dark'
      fontSize: 'md', // 'sm' | 'md' | 'lg'
      focusMin: 25,
      breakMin: 5,
    },
  };
}

function mergeSafe(raw) {
  const def = defaultState();
  if (!raw || typeof raw !== 'object') return def;
  return {
    v: 1,
    checks: raw.checks && typeof raw.checks === 'object' ? { ...raw.checks } : {},
    sessions: raw.sessions && typeof raw.sessions === 'object' ? { ...raw.sessions } : {},
    cards: raw.cards && typeof raw.cards === 'object' ? { ...raw.cards } : {},
    tasks: Array.isArray(raw.tasks) ? raw.tasks.filter((t) => t && t.id && t.title) : [],
    pomodoro: {
      totalMinutes: Number(raw.pomodoro?.totalMinutes) || 0,
      byDate: raw.pomodoro?.byDate && typeof raw.pomodoro.byDate === 'object' ? { ...raw.pomodoro.byDate } : {},
    },
    prefs: { ...def.prefs, ...(raw.prefs && typeof raw.prefs === 'object' ? raw.prefs : {}) },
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

  return {
    get: () => state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    toggleCheck(id, forced) {
      const next = forced === undefined ? !state.checks[id] : !!forced;
      if (next) state.checks[id] = true;
      else delete state.checks[id];
      persist();
      return next;
    },
    isChecked: (id) => !!state.checks[id],
    toggleSession(id) {
      if (state.sessions[id]) delete state.sessions[id];
      else state.sessions[id] = true;
      persist();
      return !!state.sessions[id];
    },
    isSessionDone: (id) => !!state.sessions[id],
    saveCard(id, cardData) {
      state.cards[id] = cardData;
      persist();
    },
    addTask({ date, title, time = '', tag = '日常' }) {
      const clean = String(title || '').trim();
      if (!clean) return null;
      const task = {
        id: 't_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        date, title: clean, time: String(time || '').trim(), tag, done: false,
      };
      state.tasks = [task, ...state.tasks];
      persist();
      return task;
    },
    toggleTask(id) {
      state.tasks = state.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
      persist();
    },
    deleteTask(id) {
      state.tasks = state.tasks.filter((t) => t.id !== id);
      persist();
    },
    tasksOn(date) {
      return state.tasks.filter((t) => t.date === date);
    },
    addFocusMinutes(date, mins) {
      const m = Math.max(1, Math.round(mins));
      state.pomodoro.totalMinutes += m;
      state.pomodoro.byDate[date] = (state.pomodoro.byDate[date] || 0) + m;
      persist();
    },
    setPref(patch) {
      state.prefs = { ...state.prefs, ...patch };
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
      if (scope === 'cards') state.cards = {};
      else if (scope === 'checks') { state.checks = {}; state.sessions = {}; }
      else state = defaultState();
      persist();
    },
  };
}
