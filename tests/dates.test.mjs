import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  dateKey, shiftDate, daysBetween, nextExam, examStatus,
  sessionsOn, nextPlannedDate, monthGrid, formatDuration,
} from '../src/dates.js';
import { subjects } from '../tools/sources.mjs';
import { plan } from '../tools/plan.mjs';

test('sessionsOn finds Dec 25 and Jan 5 multi-item days', () => {
  assert.equal(sessionsOn(plan, '2026-12-25').length, 1);
  assert.equal(sessionsOn(plan, '2026-12-25')[0].subject, 'bc');
  assert.equal(sessionsOn(plan, '2027-01-05').length, 3);
  assert.equal(sessionsOn(plan, '2026-12-16').length, 0);
});

test('nextPlannedDate finds Dec 25 before start and null after Jan 8', () => {
  assert.equal(nextPlannedDate(plan, '2026-12-16'), '2026-12-25');
  assert.equal(nextPlannedDate(plan, '2027-01-08'), '2027-01-08');
  assert.equal(nextPlannedDate(plan, '2027-01-09'), null);
});

test('nextExam handles Dec 20, ongoing Jan 4 20:00, and finished Jan 9', () => {
  const before = nextExam(subjects, new Date(2026, 11, 20, 12, 0));
  assert.equal(before.subject.id, 'bc');
  assert.equal(before.ongoing, false);
  assert.equal(before.days, 11);

  const duringFin = nextExam(subjects, new Date(2027, 0, 4, 20, 0));
  assert.equal(duringFin.subject.id, 'fin');
  assert.equal(duringFin.ongoing, true);

  const afterFin = nextExam(subjects, new Date(2027, 0, 4, 22, 5));
  assert.equal(afterFin.subject.id, 'micro');
  assert.equal(afterFin.days, 1);

  const allDone = nextExam(subjects, new Date(2027, 0, 9, 9, 0));
  assert.equal(allDone, null);
});

test('examStatus reflects done/ongoing/today/upcoming', () => {
  const bc = subjects[0];
  assert.equal(examStatus(bc, new Date(2026, 11, 31, 9, 0)).state, 'today');
  assert.equal(examStatus(bc, new Date(2026, 11, 31, 11, 0)).state, 'ongoing');
  assert.equal(examStatus(bc, new Date(2026, 11, 31, 13, 1)).state, 'done');
});

test('monthGrid and date helpers work across year boundary', () => {
  assert.equal(shiftDate('2026-12-31', 1), '2027-01-01');
  assert.equal(daysBetween('2026-12-25', '2027-01-08'), 14);
  const dec = monthGrid(2026, 11);
  assert.ok(dec.length === 35 || dec.length === 42);
  assert.equal(dec.filter((c) => c.inMonth).length, 31);
  assert.equal(dateKey(new Date(2027, 0, 5)), '2027-01-05');
  assert.equal(formatDuration(150), '2.5 小时');
  assert.equal(formatDuration(30), '30 分钟');
});
