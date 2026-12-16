// 封装 GitHub ts-fsrs (FSRS-6) 间隔复习调度，适配期末高保持率短期冲刺。

function getLib() {
  return globalThis.FSRS || null;
}

let cachedScheduler = null;
function scheduler() {
  if (cachedScheduler) return cachedScheduler;
  const F = getLib();
  if (!F) return null;
  cachedScheduler = F.fsrs(F.generatorParameters({
    request_retention: 0.92,
    maximum_interval: 21,
    enable_fuzz: false,
  }));
  return cachedScheduler;
}

export function hydrateCard(raw, now = new Date()) {
  const F = getLib();
  if (!raw) return F ? F.createEmptyCard(now) : { due: now, state: 0, reps: 0, lapses: 0 };
  return {
    ...raw,
    due: new Date(raw.due),
    ...(raw.last_review ? { last_review: new Date(raw.last_review) } : {}),
  };
}

export function serializeCard(card) {
  return {
    ...card,
    due: card.due instanceof Date ? card.due.toISOString() : card.due,
    ...(card.last_review ? { last_review: card.last_review instanceof Date ? card.last_review.toISOString() : card.last_review } : {}),
  };
}

export function previewRatings(rawCard, now = new Date()) {
  const F = getLib();
  const s = scheduler();
  if (!F || !s) return [];
  const card = hydrateCard(rawCard, now);
  const res = s.repeat(card, now);
  return [
    { key: 'again', rating: F.Rating.Again, label: '忘了', hint: '1', color: 'danger', next: res[F.Rating.Again].card },
    { key: 'hard', rating: F.Rating.Hard, label: '模糊', hint: '2', color: 'warn', next: res[F.Rating.Hard].card },
    { key: 'good', rating: F.Rating.Good, label: '记得', hint: '3', color: 'good', next: res[F.Rating.Good].card },
    { key: 'easy', rating: F.Rating.Easy, label: '秒杀', hint: '4', color: 'easy', next: res[F.Rating.Easy].card },
  ].map((r) => ({ ...r, intervalText: formatInterval(r.next.due - now) }));
}

export function formatInterval(ms) {
  const mins = Math.max(1, Math.round(ms / 60000));
  if (mins < 60) return `${mins} 分钟`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} 小时`;
  const days = Math.round(hours / 24);
  return `${days} 天`;
}

/** 统计卡片状态：due（已到期复习）、new（未学过）、mastered（已巩固且未到期） */
export function cardStats(cards, savedMap, now = new Date()) {
  let due = 0, fresh = 0, mastered = 0;
  for (const c of cards) {
    const raw = savedMap[c.id];
    if (!raw) { fresh++; continue; }
    if (new Date(raw.due) <= now) due++;
    else mastered++;
  }
  return { total: cards.length, due, fresh, mastered, actionable: due + fresh };
}

/** 生成本次复习队列：到期卡（按到期时间排序）优先，其次新卡。 */
export function buildDueQueue(cards, savedMap, now = new Date()) {
  const due = [];
  const fresh = [];
  for (const c of cards) {
    const raw = savedMap[c.id];
    if (!raw) fresh.push(c);
    else if (new Date(raw.due) <= now) due.push({ c, dueAt: new Date(raw.due).getTime() });
  }
  due.sort((a, b) => a.dueAt - b.dueAt);
  return [...due.map((x) => x.c), ...fresh];
}
