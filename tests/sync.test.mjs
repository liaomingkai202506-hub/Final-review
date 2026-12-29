import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../src/store.js';
import {
  createGistSync, encodePairCode, parseCredentialInput, mergeStates, SYNC_FILENAME,
} from '../src/sync.js';

function fakeStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
}

/** 内存模拟 GitHub Gists API */
function fakeGitHubAPI({ validToken = 'ghp_test_token', login = 'kai-demo' } = {}) {
  const gists = new Map();
  let seq = 1;

  const fetchImpl = async (url, opts = {}) => {
    const auth = opts.headers?.Authorization || '';
    if (auth !== `Bearer ${validToken}`) {
      return { ok: false, status: 401, json: async () => ({ message: 'Bad credentials' }) };
    }
    const method = (opts.method || 'GET').toUpperCase();
    const u = new URL(url);

    if (method === 'GET' && u.pathname === '/user') {
      return { ok: true, status: 200, json: async () => ({ login }) };
    }
    if (method === 'GET' && u.pathname === '/gists') {
      return { ok: true, status: 200, json: async () => [...gists.values()] };
    }
    if (method === 'POST' && u.pathname === '/gists') {
      const body = JSON.parse(opts.body);
      const id = `gist_${seq++}`;
      const record = {
        id,
        public: body.public,
        description: body.description,
        owner: { login },
        files: Object.fromEntries(
          Object.entries(body.files).map(([name, f]) => [name, { filename: name, content: f.content, truncated: false }])
        ),
      };
      gists.set(id, record);
      return { ok: true, status: 201, json: async () => record };
    }
    if (u.pathname.startsWith('/gists/')) {
      const id = decodeURIComponent(u.pathname.slice('/gists/'.length));
      const existing = gists.get(id);
      if (!existing) return { ok: false, status: 404, json: async () => ({ message: 'Not Found' }) };
      if (method === 'GET') {
        return { ok: true, status: 200, json: async () => structuredClone(existing) };
      }
      if (method === 'PATCH') {
        const body = JSON.parse(opts.body);
        for (const [name, f] of Object.entries(body.files || {})) {
          existing.files[name] = { filename: name, content: f.content, truncated: false };
        }
        return { ok: true, status: 200, json: async () => structuredClone(existing) };
      }
    }
    return { ok: false, status: 404, json: async () => ({ message: 'Unknown route' }) };
  };

  return { fetchImpl, gists };
}

test('pairing code encodes and parses cleanly alongside bare tokens', () => {
  const code = encodePairCode({ token: 'ghp_abc123', gistId: 'g999' });
  assert.ok(code.startsWith('FRSYNC1:'));
  assert.deepEqual(parseCredentialInput(code), { token: 'ghp_abc123', gistId: 'g999' });
  assert.deepEqual(parseCredentialInput('ghp_bare'), { token: 'ghp_bare', gistId: '' });
  assert.throws(() => parseCredentialInput('FRSYNC1:not-valid-base64!!!'));
});

test('multi-device sync creates private gist, auto-discovers on device 2, and propagates unchecks', async () => {
  const api = fakeGitHubAPI();

  // 设备 1（电脑）：打勾采购项与食谱，然后开启云同步
  const st1 = fakeStorage();
  const store1 = createStore(st1);
  store1.toggleShopItem('mo_eggs');
  store1.toggleMeal('2026-12-30', 'breakfast');
  const sync1 = createGistSync(store1, { storage: st1, fetchImpl: api.fetchImpl, debounceMs: 50000 });

  const c1 = await sync1.connect('ghp_test_token');
  assert.equal(c1.action, 'created');
  assert.equal(api.gists.size, 1);
  const createdGist = [...api.gists.values()][0];
  assert.equal(createdGist.public, false, 'sync gist must be private');
  assert.ok(createdGist.files[SYNC_FILENAME]);

  // 设备 2（手机）：空状态仅粘贴同一个 Token，自动发现云端 Gist 并拉取
  const st2 = fakeStorage();
  const store2 = createStore(st2);
  let remoteAppliedCount = 0;
  const sync2 = createGistSync(store2, {
    storage: st2,
    fetchImpl: api.fetchImpl,
    debounceMs: 50000,
    onRemoteApplied: () => { remoteAppliedCount++; },
  });

  const c2 = await sync2.connect('ghp_test_token');
  assert.equal(c2.action, 'pulled');
  assert.equal(remoteAppliedCount, 1);
  assert.equal(store2.isShopChecked('mo_eggs'), true);
  assert.equal(store2.isMealDone('2026-12-30', 'breakfast'), true);

  // 设备 2 在超市取消勾选鸡蛋、改勾选鸡胸肉并同步
  store2.toggleShopItem('mo_eggs'); // uncheck
  store2.toggleShopItem('mo_chicken_b'); // check
  const push2 = await sync2.syncNow();
  assert.equal(push2.action, 'pushed');

  // 设备 1 拉取更新：鸡蛋取消勾选也应准确同步过来
  const pull1 = await sync1.syncNow();
  assert.equal(pull1.action, 'pulled');
  assert.equal(store1.isShopChecked('mo_eggs'), false);
  assert.equal(store1.isShopChecked('mo_chicken_b'), true);

  sync1.destroy();
  sync2.destroy();
});

test('concurrent offline edits on two devices merge without data loss', async () => {
  const api = fakeGitHubAPI();
  const st1 = fakeStorage();
  const store1 = createStore(st1);
  const sync1 = createGistSync(store1, { storage: st1, fetchImpl: api.fetchImpl, debounceMs: 50000 });
  await sync1.connect('ghp_test_token');

  const st2 = fakeStorage();
  const store2 = createStore(st2);
  const sync2 = createGistSync(store2, { storage: st2, fetchImpl: api.fetchImpl, debounceMs: 50000 });
  try {
    await sync2.connect(sync1.getPairCode());

    // 双方同时离线改动：设备 1 记录饮水 + 勾学习项；设备 2 记录体测 + 勾午餐
    store1.addWater('2026-12-30', 5);
    store1.toggleCheck('bc:item1');
    store2.toggleMeal('2026-12-30', 'lunch');
    store2.addBodyLog({ date: '2026-12-30', weight: '74.5', waist: '87.0' });

    // 设备 1 先推上去
    assert.equal((await sync1.syncNow()).action, 'pushed');
    // 设备 2 再同步：检测到远端也变了 -> 智能合并并回写
    const res2 = await sync2.syncNow();
    assert.equal(res2.action, 'merged');
    assert.equal(store2.getWater('2026-12-30'), 5);
    assert.equal(store2.isChecked('bc:item1'), true);
    assert.equal(store2.isMealDone('2026-12-30', 'lunch'), true);
    assert.equal(store2.get().fitness.bodyLogs[0].weight, 74.5);

    // 设备 1 拉回合并结果，双端完全一致
    assert.equal((await sync1.syncNow()).action, 'pulled');
    assert.equal(store1.isMealDone('2026-12-30', 'lunch'), true);
    assert.equal(store1.get().fitness.bodyLogs[0].waist, 87);
  } finally {
    sync1.destroy();
    sync2.destroy();
  }
});

test('invalid token and offline network fail gracefully with Chinese guidance', async () => {
  const api = fakeGitHubAPI();
  const st = fakeStorage();
  const store = createStore(st);
  const sync = createGistSync(store, { storage: st, fetchImpl: api.fetchImpl, debounceMs: 50000 });

  await assert.rejects(() => sync.connect('ghp_wrong'), /Token 无效或已过期/);

  const offlineSync = createGistSync(store, {
    storage: fakeStorage(),
    fetchImpl: async () => { throw new TypeError('Failed to fetch'); },
  });
  await assert.rejects(() => offlineSync.connect('ghp_test_token'), /暂时连不上 GitHub/);

  const m = mergeStates(
    { updatedAt: '2026-12-30T01:00:00Z', diet: { water: { '2026-12-30': 6 } } },
    { updatedAt: '2026-12-30T02:00:00Z', diet: { water: { '2026-12-30': 3 } } }
  );
  assert.equal(m.diet.water['2026-12-30'], 6);

  sync.destroy();
  offlineSync.destroy();
});
