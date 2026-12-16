import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateQuiz, habitStreak, heatmapDays } from '../src/quiz.js';

const sampleCards = [
  { id: 'a1', subject: 'fin', front: 'NPV', back: '净现值公式' },
  { id: 'a2', subject: 'fin', front: 'IRR', back: '内部收益率' },
  { id: 'a3', subject: 'fin', front: 'EAR', back: '有效年利率' },
  { id: 'a4', subject: 'fin', front: 'CAPM', back: '资本资产定价模型' },
  { id: 'b1', subject: 'law', front: '5 年', back: '账簿保存期' },
];

test('generateQuiz builds 4 distinct options preferring same subject', () => {
  const finPool = sampleCards.filter((c) => c.subject === 'fin');
  const qs = generateQuiz(finPool, sampleCards, { count: 3 });
  assert.equal(qs.length, 3);
  for (const q of qs) {
    assert.equal(q.options.length, 4);
    assert.equal(q.options.filter((o) => o.correct).length, 1);
    const uniq = new Set(q.options.map((o) => o.html));
    assert.equal(uniq.size, 4);
    // All 4 options come from fin since fin has 4 cards
    assert.ok(q.options.every((o) => o.id.startsWith('a')));
  }
});

test('habitStreak counts consecutive days and skips weekends for weekday habits', () => {
  const h1 = { freq: 'daily', logs: { '2026-12-14': true, '2026-12-15': true, '2026-12-16': true } };
  assert.equal(habitStreak(h1, '2026-12-16'), 3);
  // 2026-12-14 is Mon, 2026-12-11 is Fri (weekend Sat 12 / Sun 13 skipped)
  const h2 = { freq: 'weekday', logs: { '2026-12-11': true, '2026-12-14': true } };
  assert.equal(habitStreak(h2, '2026-12-14'), 2);
});

test('heatmapDays maps activity scores to 0..4 intensity levels', () => {
  const cells = heatmapDays({ '2026-12-16': 20, '2026-12-15': 5 }, '2026-12-16', 7);
  assert.equal(cells.length, 7);
  assert.equal(cells[6].level, 4);
  assert.equal(cells[5].level, 2);
  assert.equal(cells[0].level, 0);
});
