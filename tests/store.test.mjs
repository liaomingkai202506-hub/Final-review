import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore, STORAGE_KEY } from '../src/store.js';
import {
  WEEK_MEALS, SHOPPING_CATEGORIES, SHOPPING_ITEMS, MEAL_SLOTS, dayTotals,
  dietPlanForDate, currentCycleStartDate, DIET_START_DATE, SHOPPING_PREP_DATE,
} from '../src/diet-data.js';
import { isoWeekday } from '../src/dates.js';
import { parseHash } from '../src/router.js';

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

test('store handles wrongs, stars, notes, habits, rollover and theme migration', () => {
  const s = createStore(fakeStorage({ [STORAGE_KEY]: JSON.stringify({ prefs: { theme: 'dark' } }) }));
  assert.equal(s.get().prefs.theme, 'graphite');

  s.recordWrong('fin:1');
  assert.equal(s.isWrong('fin:1'), true);
  s.recordQuizRight('fin:1', true);
  assert.equal(s.isWrong('fin:1'), false);

  assert.equal(s.toggleStar({ key: 'fin-checklist#s1', subject: 'fin', docId: 'fin-checklist', slug: 's1', title: 'TVM', kind: 'heading' }), true);
  s.saveNote({ key: 'fin-checklist#s1', subject: 'fin', docId: 'fin-checklist', slug: 's1', title: 'TVM', text: '注意先付年金 BGN' });
  assert.equal(s.getNote('fin-checklist#s1'), '注意先付年金 BGN');

  s.addTask({ date: '2026-12-15', title: '旧待办', priority: 'high' });
  assert.equal(s.overdueTasks('2026-12-16').length, 1);
  assert.equal(s.rolloverOverdue('2026-12-16'), 1);
  assert.equal(s.tasksOn('2026-12-16')[0].priority, 'high');

  const h = s.addHabit({ title: '背 10 个术语', freq: 'daily' });
  assert.equal(s.toggleHabit(h.id, '2026-12-16'), true);
  assert.equal(s.toggleCleared('bc'), true);
});

test('store manages diet meals, water, shopping list, fitness slots and body logs', () => {
  const s = createStore(fakeStorage());

  // 饮食打卡与饮水
  assert.equal(s.toggleMeal('2026-12-28', 'breakfast'), true);
  assert.equal(s.isMealDone('2026-12-28', 'breakfast'), true);
  assert.equal(s.dayMealCount('2026-12-28'), 1);
  assert.equal(s.addWater('2026-12-28', 3), 3);
  assert.equal(s.addWater('2026-12-28', -10), 0);
  s.saveMealNote('2026-12-28', 'dinner', '换去皮鸡腿肉');
  assert.equal(s.getMealNote('2026-12-28', 'dinner'), '换去皮鸡腿肉');

  // 采购清单
  assert.equal(s.toggleShopItem('hq_oats'), true);
  const custom = s.addShopItem({ name: '黑咖啡', qty: '1 盒', zone: 'hengqin' });
  assert.equal(s.get().shopping.custom.length, 1);
  s.toggleShopItem(custom.id);
  s.resetShopChecked();
  assert.equal(s.isShopChecked('hq_oats'), false);
  s.deleteShopItem(custom.id);
  assert.equal(s.get().shopping.custom.length, 0);

  // 运动预留位与体重腰围记录
  s.saveFitnessSlot(1, { title: '哑铃推拉', type: 'strength', duration: '40 min', note: '卧推 4 组' });
  assert.equal(s.get().fitness.slots['1'].type, 'strength');
  assert.equal(s.toggleWorkout('2026-12-28', { title: '快走', note: '30 分钟' }), true);
  assert.equal(s.isWorkoutDone('2026-12-28'), true);

  const b1 = s.addBodyLog({ date: '2026-12-28', weight: '75.0', waist: '88.5', note: '初始' });
  assert.equal(b1.weight, 75);
  assert.equal(b1.waist, 88.5);
  // 同日覆写
  s.addBodyLog({ date: '2026-12-28', weight: '74.8', waist: '88.0' });
  assert.equal(s.get().fitness.bodyLogs.length, 1);
  assert.equal(s.get().fitness.bodyLogs[0].weight, 74.8);

  // 导入导出往返保留
  const snap = s.exportJSON();
  const s2 = createStore(fakeStorage());
  s2.importJSON(snap);
  assert.equal(s2.isMealDone('2026-12-28', 'breakfast'), true);
  assert.equal(s2.getMealNote('2026-12-28', 'dinner'), '换去皮鸡腿肉');
  assert.equal(s2.isWorkoutDone('2026-12-28'), true);
  assert.equal(s2.get().fitness.bodyLogs[0].waist, 88);
});

test('diet-data covers 7 days, is shrimp-free, and maps weekdays accurately', () => {
  const parsed = parseHash('#/diet?date=2026-12-28');
  assert.equal(parsed.tab, 'diet');
  assert.equal(parsed.query.date, '2026-12-28');
  assert.equal(isoWeekday('2026-12-28'), 1); // 周一
  assert.equal(isoWeekday('2027-01-03'), 7); // 周日
  for (let wd = 1; wd <= 7; wd++) {
    const day = WEEK_MEALS[wd];
    assert.ok(day, `missing weekday ${wd}`);
    for (const slot of MEAL_SLOTS) {
      const m = day.meals[slot.id];
      assert.ok(m && m.title && m.items.length > 0);
      assert.equal(m.title.includes('虾'), false, `shrimp found in weekday ${wd} ${slot.id}`);
      assert.equal(m.items.join(' ').includes('虾'), false, `shrimp item found in weekday ${wd} ${slot.id}`);
    }
    const tot = dayTotals(wd);
    assert.ok(tot.kcal >= 1650 && tot.kcal <= 1950, `weekday ${wd} kcal out of range: ${tot.kcal}`);
    assert.ok(tot.protein >= 118 && tot.protein <= 155, `weekday ${wd} protein out of range: ${tot.protein}`);
  }
  assert.equal(SHOPPING_CATEGORIES.length, 5);
  assert.ok(SHOPPING_ITEMS.every((x) => SHOPPING_CATEGORIES.includes(x.cat)));
  assert.equal(SHOPPING_ITEMS.some((x) => x.name.includes('虾')), false, 'shrimp item in shopping list');

  // 12/29 采购日，12/30 正式开跑第 1 天，每 7 天一轮
  assert.equal(SHOPPING_PREP_DATE, '2026-12-29');
  assert.equal(DIET_START_DATE, '2026-12-30');
  const d28 = dietPlanForDate('2026-12-28');
  assert.equal(d28.started, false);
  assert.equal(d28.isShopDay, false);
  assert.equal(d28.daysUntilStart, 2);
  const d29 = dietPlanForDate('2026-12-29');
  assert.equal(d29.started, false);
  assert.equal(d29.isShopDay, true);
  assert.equal(d29.daysUntilStart, 1);
  const d30 = dietPlanForDate('2026-12-30');
  assert.equal(d30.started, true);
  assert.equal(d30.cycleDay, 1);
  assert.equal(d30.weekIndex, 1);
  const d05 = dietPlanForDate('2027-01-05');
  assert.equal(d05.cycleDay, 7);
  assert.equal(d05.weekIndex, 1);
  const d06 = dietPlanForDate('2027-01-06');
  assert.equal(d06.cycleDay, 1);
  assert.equal(d06.weekIndex, 2);
  assert.equal(currentCycleStartDate('2026-12-28'), '2026-12-30');
  assert.equal(currentCycleStartDate('2027-01-03'), '2026-12-30');
  assert.equal(currentCycleStartDate('2027-01-06'), '2027-01-06');
});
