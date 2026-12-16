import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore, STORAGE_KEY } from '../src/store.js';

function fakeStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
  };
}

test('store recovers gracefully from corrupt localStorage', () => {
  const s = createStore(fakeStorage({ [STORAGE_KEY]: '{broken json' }));
  assert.deepEqual(s.get().checks, {});
  assert.deepEqual(s.get().tasks, []);
});

test('store toggles checks, manages custom tasks, and roundtrips JSON backup', () => {
  const backing = fakeStorage();
  const s = createStore(backing);
  assert.equal(s.toggleCheck('fin:abc'), true);
  assert.equal(s.isChecked('fin:abc'), true);

  const task = s.addTask({ date: '2026-12-25', title: '买咖啡', time: '09:00', tag: '日常' });
  assert.equal(s.tasksOn('2026-12-25').length, 1);
  s.toggleTask(task.id);
  assert.equal(s.tasksOn('2026-12-25')[0].done, true);

  const exported = s.exportJSON();
  const s2 = createStore(fakeStorage());
  s2.importJSON(exported);
  assert.equal(s2.isChecked('fin:abc'), true);
  assert.equal(s2.tasksOn('2026-12-25')[0].title, '买咖啡');

  s2.deleteTask(task.id);
  assert.equal(s2.tasksOn('2026-12-25').length, 0);
});
