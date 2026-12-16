// 纯逻辑模块：四选一速测出题器 + 习惯连续打卡天数计算 + 热力图分级。
import { shiftDate, parseDateKey } from './dates.js';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const stripHtml = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * 基于复习卡池生成四选一速测题。
 * 干扰项优先从同一学科抽取，确保题目有区分度且无重复答案。
 */
export function generateQuiz(pool, allCards, { count = 10 } = {}) {
  const targets = shuffle(pool).slice(0, Math.min(count, pool.length));
  return targets.map((card) => {
    const correctKey = stripHtml(card.back);
    const sameSub = shuffle(pool.filter((c) => c.id !== card.id));
    const others = shuffle(allCards.filter((c) => c.subject !== card.subject));
    const distractors = [];
    const used = new Set([correctKey]);

    for (const cand of [...sameSub, ...others]) {
      if (distractors.length >= 3) break;
      const k = stripHtml(cand.back);
      if (!k || used.has(k)) continue;
      used.add(k);
      distractors.push(cand);
    }

    const options = shuffle([
      { id: card.id, html: card.back, correct: true },
      ...distractors.map((d) => ({ id: d.id, html: d.back, correct: false })),
    ]);
    return { card, options };
  });
}

/** 计算习惯的连续打卡天数（若今天尚未打，从昨天往前算以保留连击） */
export function habitStreak(habit, todayKey) {
  const logs = habit?.logs || {};
  let cursor = logs[todayKey] ? todayKey : shiftDate(todayKey, -1);
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const dow = parseDateKey(cursor).getDay();
    if (habit.freq === 'weekday' && (dow === 0 || dow === 6)) {
      cursor = shiftDate(cursor, -1);
      continue;
    }
    if (logs[cursor]) {
      streak++;
      cursor = shiftDate(cursor, -1);
    } else {
      break;
    }
  }
  return streak;
}

/** 生成最近 N 天的热力图格子（level: 0–4） */
export function heatmapDays(activityMap, todayKey, days = 56) {
  const cells = [];
  for (let i = days - 1; i >= 0; i--) {
    const k = shiftDate(todayKey, -i);
    const score = Number(activityMap?.[k]) || 0;
    const level = score === 0 ? 0 : score <= 3 ? 1 : score <= 8 ? 2 : score <= 16 ? 3 : 4;
    cells.push({ date: k, score, level });
  }
  return cells;
}
