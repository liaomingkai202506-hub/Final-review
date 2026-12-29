// GitHub 私密 Gist 自动云同步引擎：
// - Token 与 Gist ID 仅保存在本机独立 localStorage 键，不进入公开仓库也不混入普通备份
// - 支持单 Token 自动发现/创建私密 Gist，以及跨设备一键配对口令
// - 采用 Pull-Before-Push + 并发冲突智能合并，兼顾取消勾选/删除同步与离线防丢数据
import { mergeSafe } from './store.js';

export const SYNC_CFG_KEY = 'final-review-sync-cfg-v1';
export const SYNC_FILENAME = 'final-review-sync.json';
export const GIST_DESC = '手账计划 · 跨设备云同步数据（私密，请勿公开或删除）';
export const TOKEN_CREATE_URL = 'https://github.com/settings/tokens/new?description=Final-Review-Sync&scopes=gist';

const API_BASE = 'https://api.github.com';
const PAIR_PREFIX = 'FRSYNC1:';

function utf8ToBase64(str) {
  if (typeof Buffer !== 'undefined') return Buffer.from(str, 'utf8').toString('base64');
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function base64ToUtf8(b64) {
  if (typeof Buffer !== 'undefined') return Buffer.from(b64, 'base64').toString('utf8');
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function encodePairCode({ token, gistId }) {
  return PAIR_PREFIX + utf8ToBase64(JSON.stringify({ t: token, g: gistId || '' }));
}

export function parseCredentialInput(raw) {
  const clean = String(raw || '').trim();
  if (!clean) throw new Error('请输入 GitHub Token 或设备配对口令');
  if (clean.startsWith(PAIR_PREFIX)) {
    try {
      const obj = JSON.parse(base64ToUtf8(clean.slice(PAIR_PREFIX.length)));
      if (!obj?.t || typeof obj.t !== 'string') throw new Error('bad');
      return { token: obj.t.trim(), gistId: String(obj.g || '').trim() };
    } catch {
      throw new Error('配对口令格式不正确，请重新复制');
    }
  }
  return { token: clean, gistId: '' };
}

function isFreshLocalState(st) {
  if (st.updatedAt) return false;
  return (
    Object.keys(st.checks || {}).length === 0 &&
    Object.keys(st.sessions || {}).length === 0 &&
    Object.keys(st.cards || {}).length === 0 &&
    (st.tasks || []).length === 0 &&
    Object.keys(st.diet?.meals || {}).length === 0 &&
    Object.keys(st.shopping?.checked || {}).length === 0 &&
    Object.keys(st.fitness?.logs || {}).length === 0 &&
    (st.fitness?.bodyLogs || []).length === 0
  );
}

/** 仅在两端同时离线修改发生真正冲突时调用：尽量保留双方新增进度，避免丢数据 */
export function mergeStates(localRaw, remoteRaw) {
  const local = mergeSafe(localRaw);
  const remote = mergeSafe(remoteRaw);
  const localNewer = (local.updatedAt || '') >= (remote.updatedAt || '');
  const primary = localNewer ? local : remote;
  const secondary = localNewer ? remote : local;

  const mergeById = (a = [], b = []) => {
    const map = new Map();
    for (const item of b) if (item?.id) map.set(item.id, item);
    for (const item of a) if (item?.id) map.set(item.id, item);
    return [...map.values()];
  };

  // habits 合并每条习惯的 logs
  const habitMap = new Map();
  for (const h of [...secondary.habits, ...primary.habits]) {
    if (!h?.id) continue;
    const prev = habitMap.get(h.id);
    habitMap.set(h.id, {
      ...(prev || {}),
      ...h,
      logs: { ...(prev?.logs || {}), ...(h.logs || {}) },
    });
  }

  // diet.meals 按日期合并
  const meals = { ...secondary.diet.meals };
  for (const [d, m] of Object.entries(local.diet.meals)) {
    meals[d] = { ...(remote.diet.meals[d] || {}), ...m };
  }
  for (const [d, m] of Object.entries(remote.diet.meals)) {
    if (!local.diet.meals[d]) meals[d] = { ...m };
  }

  // diet.water / activity / pomodoro.byDate 按日期取较大值
  const maxMap = (a = {}, b = {}) => {
    const out = { ...b };
    for (const [k, v] of Object.entries(a)) out[k] = Math.max(Number(out[k]) || 0, Number(v) || 0);
    return out;
  };
  const pomoByDate = maxMap(local.pomodoro.byDate, remote.pomodoro.byDate);
  const pomoTotal = Math.max(
    local.pomodoro.totalMinutes || 0,
    remote.pomodoro.totalMinutes || 0,
    Object.values(pomoByDate).reduce((s, n) => s + (Number(n) || 0), 0)
  );

  // bodyLogs 按日期去重（优先较新端），按日期倒序
  const bodyByDate = new Map();
  for (const b of secondary.fitness.bodyLogs) bodyByDate.set(b.date, b);
  for (const b of primary.fitness.bodyLogs) bodyByDate.set(b.date, b);
  const bodyLogs = [...bodyByDate.values()].sort((a, b) => b.date.localeCompare(a.date));

  // cards 取 reps 更多或较新端的排期
  const cards = { ...secondary.cards };
  for (const [id, c] of Object.entries(primary.cards)) {
    const old = cards[id];
    if (!old || (Number(c?.reps) || 0) >= (Number(old?.reps) || 0)) cards[id] = c;
  }

  return mergeSafe({
    v: 2,
    updatedAt: new Date().toISOString(),
    checks: { ...remote.checks, ...local.checks },
    sessions: { ...remote.sessions, ...local.sessions },
    cards,
    wrongs: { ...secondary.wrongs, ...primary.wrongs },
    stars: { ...secondary.stars, ...primary.stars },
    notes: { ...secondary.notes, ...primary.notes },
    habits: [...habitMap.values()],
    cleared: { ...remote.cleared, ...local.cleared },
    activity: maxMap(local.activity, remote.activity),
    tasks: mergeById(primary.tasks, secondary.tasks),
    diet: {
      meals,
      water: maxMap(local.diet.water, remote.diet.water),
      mealNotes: { ...secondary.diet.mealNotes, ...primary.diet.mealNotes },
    },
    shopping: {
      checked: { ...secondary.shopping.checked, ...primary.shopping.checked },
      custom: mergeById(primary.shopping.custom, secondary.shopping.custom),
    },
    fitness: {
      slots: { ...secondary.fitness.slots, ...primary.fitness.slots },
      logs: { ...secondary.fitness.logs, ...primary.fitness.logs },
      bodyLogs,
    },
    pomodoro: {
      totalMinutes: pomoTotal,
      byDate: pomoByDate,
    },
    prefs: { ...secondary.prefs, ...primary.prefs },
  });
}

function makeSyncRev() {
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function defaultCfg() {
  return {
    token: '',
    gistId: '',
    owner: '',
    lastSyncedAt: '',
    lastSyncedRev: '',
    dirty: false,
  };
}

function friendlyError(err, status = 0) {
  if (status === 401) return 'Token 无效或已过期，请重新生成（记得勾选 gist 权限）';
  if (status === 403) return 'Token 缺少 gist 权限，或触发了 GitHub 请求频率限制';
  if (status === 404) return '找不到云端同步 Gist，可断开后重新连接自动重建';
  const msg = String(err?.message || err || '');
  if (/failed to fetch|network|load failed|abort/i.test(msg)) {
    return '暂时连不上 GitHub（离线或网络波动），本地已保存，联网后会自动同步';
  }
  return msg || '同步失败，请稍后重试';
}

export function createGistSync(store, {
  storage = globalThis.localStorage,
  fetchImpl = globalThis.fetch?.bind(globalThis),
  debounceMs = 2500,
  onRemoteApplied = () => {},
} = {}) {
  let cfg = defaultCfg();
  try {
    const raw = storage?.getItem(SYNC_CFG_KEY);
    if (raw) cfg = { ...defaultCfg(), ...JSON.parse(raw) };
  } catch {
    cfg = defaultCfg();
  }

  let status = cfg.token ? 'idle' : 'off'; // 'off' | 'idle' | 'syncing' | 'ok' | 'error'
  let lastError = '';
  let inFlight = null;
  let pushTimer = null;
  let lastAutoPullMs = 0;
  const listeners = new Set();

  const saveCfg = () => {
    try { storage?.setItem(SYNC_CFG_KEY, JSON.stringify(cfg)); } catch { /* quota */ }
  };

  const emit = () => {
    const snap = getStatus();
    for (const fn of listeners) fn(snap);
  };

  const getStatus = () => ({
    configured: Boolean(cfg.token && cfg.gistId),
    status,
    owner: cfg.owner,
    gistId: cfg.gistId,
    lastSyncedAt: cfg.lastSyncedAt,
    dirty: Boolean(cfg.dirty),
    error: lastError,
  });

  async function api(method, path, token, body = null) {
    if (!fetchImpl) throw new Error('当前环境不支持网络请求');
    const headers = {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
    };
    if (body) headers['Content-Type'] = 'application/json';
    let res;
    try {
      res = await fetchImpl(`${API_BASE}${path}`, {
        method,
        headers,
        cache: 'no-store',
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch (e) {
      const err = new Error(friendlyError(e, 0));
      err.isNetwork = true;
      throw err;
    }
    if (!res.ok) {
      const err = new Error(friendlyError(null, res.status));
      err.status = res.status;
      throw err;
    }
    return res.json();
  }

  async function readGistContent(gist, token) {
    const file = gist?.files?.[SYNC_FILENAME];
    if (!file) return null;
    let text = file.content;
    if (file.truncated && file.raw_url) {
      const r = await fetchImpl(file.raw_url, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (r.ok) text = await r.text();
    }
    if (!text) return null;
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  }

  async function patchGist(gistId, token, stateObj) {
    return api('PATCH', `/gists/${encodeURIComponent(gistId)}`, token, {
      description: GIST_DESC,
      files: {
        [SYNC_FILENAME]: {
          content: JSON.stringify(stateObj, null, 2),
        },
      },
    });
  }

  async function connect(rawInput) {
    const { token, gistId: givenGistId } = parseCredentialInput(rawInput);
    status = 'syncing';
    lastError = '';
    emit();

    try {
      // 1. 校验 Token 并读取用户名
      const user = await api('GET', '/user', token);
      let gist = null;

      // 2. 若提供了 gistId 先直接读取；否则自动查找当前账号已有的私密同步 Gist
      if (givenGistId) {
        gist = await api('GET', `/gists/${encodeURIComponent(givenGistId)}`, token);
      } else {
        const list = await api('GET', '/gists?per_page=100', token);
        const found = Array.isArray(list) ? list.find((g) => g?.files && Object.prototype.hasOwnProperty.call(g.files, SYNC_FILENAME)) : null;
        if (found?.id) {
          gist = await api('GET', `/gists/${encodeURIComponent(found.id)}`, token);
        }
      }

      const local = store.get();
      let action = 'created';

      if (!gist) {
        // 3a. 首次使用：自动创建仅自己可见的私密 Gist 并上传当前数据
        const payload = {
          ...local,
          updatedAt: local.updatedAt || new Date().toISOString(),
          syncRev: makeSyncRev(),
        };
        gist = await api('POST', '/gists', token, {
          description: GIST_DESC,
          public: false,
          files: {
            [SYNC_FILENAME]: {
              content: JSON.stringify(payload, null, 2),
            },
          },
        });
        store.applyRemoteState(payload);
        cfg = {
          token,
          gistId: gist.id,
          owner: user.login || '',
          lastSyncedAt: new Date().toISOString(),
          lastSyncedRev: payload.syncRev,
          dirty: false,
        };
      } else {
        // 3b. 已有云端 Gist：若本机为空则直接拉取，否则智能合并后回写云端
        const remote = await readGistContent(gist, token);
        let finalState;
        if (!remote) {
          finalState = {
            ...local,
            updatedAt: local.updatedAt || new Date().toISOString(),
            syncRev: makeSyncRev(),
          };
          await patchGist(gist.id, token, finalState);
          store.applyRemoteState(finalState);
          action = 'pushed';
        } else if (isFreshLocalState(local)) {
          finalState = mergeSafe(remote);
          store.applyRemoteState(finalState);
          action = 'pulled';
          onRemoteApplied(finalState);
        } else {
          finalState = { ...mergeStates(local, remote), syncRev: makeSyncRev() };
          await patchGist(gist.id, token, finalState);
          store.applyRemoteState(finalState);
          action = 'merged';
          onRemoteApplied(finalState);
        }
        cfg = {
          token,
          gistId: gist.id,
          owner: user.login || gist.owner?.login || '',
          lastSyncedAt: new Date().toISOString(),
          lastSyncedRev: finalState.syncRev || finalState.updatedAt || '',
          dirty: false,
        };
      }

      saveCfg();
      status = 'ok';
      lastError = '';
      emit();
      return { action, status: getStatus() };
    } catch (err) {
      status = cfg.token && cfg.gistId ? 'error' : 'off';
      lastError = err.message || '连接失败';
      emit();
      throw err;
    }
  }

  async function syncNow() {
    if (!cfg.token || !cfg.gistId) return { action: 'off', changed: false };
    if (inFlight) return inFlight;

    status = 'syncing';
    lastError = '';
    emit();

    inFlight = (async () => {
      try {
        const gist = await api('GET', `/gists/${encodeURIComponent(cfg.gistId)}`, cfg.token);
        const remote = await readGistContent(gist, cfg.token);
        const local = store.get();
        const remoteRev = remote?.syncRev || remote?.updatedAt || '';
        const remoteChanged = Boolean(remote && remoteRev && remoteRev !== cfg.lastSyncedRev);

        let action = 'noop';
        let changed = false;

        if (!remote) {
          const payload = {
            ...local,
            updatedAt: local.updatedAt || new Date().toISOString(),
            syncRev: makeSyncRev(),
          };
          await patchGist(cfg.gistId, cfg.token, payload);
          store.applyRemoteState(payload);
          cfg.lastSyncedRev = payload.syncRev;
          cfg.dirty = false;
          action = 'pushed';
        } else if (!cfg.dirty) {
          if (remoteChanged || (isFreshLocalState(local) && remoteRev)) {
            const next = mergeSafe(remote);
            store.applyRemoteState(next);
            cfg.lastSyncedRev = remoteRev;
            action = 'pulled';
            changed = true;
            onRemoteApplied(next);
          }
        } else if (!remoteChanged) {
          const payload = {
            ...local,
            updatedAt: local.updatedAt || new Date().toISOString(),
            syncRev: makeSyncRev(),
          };
          await patchGist(cfg.gistId, cfg.token, payload);
          store.applyRemoteState(payload);
          cfg.lastSyncedRev = payload.syncRev;
          cfg.dirty = false;
          action = 'pushed';
        } else {
          const merged = { ...mergeStates(local, remote), syncRev: makeSyncRev() };
          await patchGist(cfg.gistId, cfg.token, merged);
          store.applyRemoteState(merged);
          cfg.lastSyncedRev = merged.syncRev;
          cfg.dirty = false;
          action = 'merged';
          changed = true;
          onRemoteApplied(merged);
        }

        cfg.lastSyncedAt = new Date().toISOString();
        saveCfg();
        status = 'ok';
        lastError = '';
        emit();
        return { action, changed };
      } catch (err) {
        status = 'error';
        lastError = err.message || '同步失败';
        emit();
        return { action: 'error', changed: false, error: lastError };
      } finally {
        inFlight = null;
      }
    })();

    return inFlight;
  }

  function schedulePush() {
    if (!cfg.token || !cfg.gistId) return;
    cfg.dirty = true;
    saveCfg();
    emit();
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      syncNow().catch(() => {});
    }, debounceMs);
    pushTimer?.unref?.();
  }

  // 监听本机数据改动（忽略远端拉回触发的 persist，避免循环同步）
  const unsubStore = store.subscribe((_st, meta) => {
    if (meta?.origin === 'remote') return;
    schedulePush();
  });

  function autoPullIfDue(force = false) {
    if (!cfg.token || !cfg.gistId) return;
    const now = Date.now();
    if (!force && now - lastAutoPullMs < 15000) return;
    lastAutoPullMs = now;
    syncNow().catch(() => {});
  }

  function disconnect() {
    clearTimeout(pushTimer);
    cfg = defaultCfg();
    try { storage?.removeItem?.(SYNC_CFG_KEY); } catch { /* ignore */ }
    saveCfg();
    status = 'off';
    lastError = '';
    emit();
  }

  function getPairCode() {
    if (!cfg.token || !cfg.gistId) return '';
    return encodePairCode({ token: cfg.token, gistId: cfg.gistId });
  }

  return {
    getStatus,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    connect,
    syncNow,
    autoPullIfDue,
    disconnect,
    getPairCode,
    destroy() {
      clearTimeout(pushTimer);
      unsubStore();
    },
  };
}
