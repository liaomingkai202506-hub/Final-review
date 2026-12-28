// 纯日期工具：不依赖 DOM，按本地时区计算 YYYY-MM-DD。

export function pad2(n) {
  return String(n).padStart(2, '0');
}

export function dateKey(d = new Date()) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function parseDateKey(key) {
  const [y, m, d] = String(key).split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function shiftDate(key, deltaDays) {
  const d = parseDateKey(key);
  d.setDate(d.getDate() + deltaDays);
  return dateKey(d);
}

export function daysBetween(fromKey, toKey) {
  const a = parseDateKey(fromKey);
  const b = parseDateKey(toKey);
  return Math.round((b - a) / 86400000);
}

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

export function formatDateCN(key) {
  const d = parseDateKey(key);
  return `${d.getMonth() + 1}月${d.getDate()}日 周${WEEKDAYS[d.getDay()]}`;
}

export function shortDate(key) {
  const d = parseDateKey(key);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export function weekdayCN(key) {
  return `周${WEEKDAYS[parseDateKey(key).getDay()]}`;
}

/** ISO 星期：周一=1 .. 周日=7 */
export function isoWeekday(key) {
  const d = parseDateKey(key).getDay();
  return d === 0 ? 7 : d;
}

/** 解析形如 '2026-12-31T10:00' 的本地时间字符串 */
export function parseLocalDateTime(iso) {
  const [datePart, timePart = '00:00'] = String(iso).split('T');
  const [y, m, d] = datePart.split('-').map(Number);
  const [hh, mm] = timePart.split(':').map(Number);
  return new Date(y, m - 1, d, hh, mm, 0, 0);
}

/** 找出下一场尚未结束（或尚未开始）的考试。全部考完返回 null。 */
export function nextExam(subjects, now = new Date()) {
  const list = subjects
    .map((s) => ({
      subject: s,
      start: parseLocalDateTime(s.exam.start),
      end: parseLocalDateTime(s.exam.end),
      date: s.exam.start.slice(0, 10),
    }))
    .sort((a, b) => a.start - b.start);

  for (const item of list) {
    if (now < item.end) {
      const ongoing = now >= item.start;
      const diffMs = item.start - now;
      const days = daysBetween(dateKey(now), item.date);
      const hours = Math.max(0, Math.floor(diffMs / 3600000));
      return { ...item, ongoing, days, hours };
    }
  }
  return null;
}

export function examStatus(subject, now = new Date()) {
  const start = parseLocalDateTime(subject.exam.start);
  const end = parseLocalDateTime(subject.exam.end);
  const date = subject.exam.start.slice(0, 10);
  if (now >= end) return { state: 'done', label: '已考完', days: daysBetween(dateKey(now), date) };
  if (now >= start) return { state: 'ongoing', label: '考试中', days: 0 };
  const days = daysBetween(dateKey(now), date);
  if (days === 0) return { state: 'today', label: '今天考试', days: 0 };
  if (days === 1) return { state: 'soon', label: '明天考', days: 1 };
  return { state: 'upcoming', label: `还有 ${days} 天`, days };
}

export function sessionsOn(plan, key) {
  return plan.filter((s) => s.date === key);
}

/** 找出 >= key 的第一个有复习计划的日期，没有则返回 null */
export function nextPlannedDate(plan, key) {
  const dates = [...new Set(plan.map((s) => s.date))].sort();
  return dates.find((d) => d >= key) || null;
}

/** 生成某月日历网格（周一为每周第一天，6 行 42 格或 5 行 35 格） */
export function monthGrid(year, monthIndex) {
  const first = new Date(year, monthIndex, 1);
  const startOffset = (first.getDay() + 6) % 7; // Mon=0..Sun=6
  const start = new Date(year, monthIndex, 1 - startOffset);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const totalCells = startOffset + daysInMonth > 35 ? 42 : 35;
  const cells = [];
  for (let i = 0; i < totalCells; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    cells.push({
      key: dateKey(d),
      day: d.getDate(),
      inMonth: d.getMonth() === monthIndex,
    });
  }
  return cells;
}

export function formatDuration(mins) {
  if (!mins) return '';
  if (mins < 60) return `${mins} 分钟`;
  const h = mins / 60;
  return Number.isInteger(h) ? `${h} 小时` : `${h.toFixed(1)} 小时`;
}

export function greetingCN(now = new Date()) {
  const h = now.getHours();
  if (h < 6) return '夜深了，注意休息';
  if (h < 11) return '早安，开启高效复习';
  if (h < 14) return '中午好，节奏刚刚好';
  if (h < 18) return '下午好，稳扎稳打';
  if (h < 22) return '晚上好，专注这 2 小时';
  return '晚安前复盘一下就好';
}
