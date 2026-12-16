// 「日历」视图：月视图 + 考试日高亮 + 每日详情与自定义日程添加。
import {
  dateKey, parseDateKey, formatDateCN, shortDate, monthGrid,
  sessionsOn, examStatus, formatDuration,
} from '../dates.js';
import { docUrl } from '../router.js';
import { esc, subjectMap, sparkle, toast } from '../ui.js';

let viewYear = null;
let viewMonth = null;
let selectedDate = null;

export function renderCalendar(container, { data, store, param }) {
  const today = dateKey();
  const now = new Date();
  const sMap = subjectMap(data.subjects);

  if (param && /^\d{4}-\d{2}$/.test(param)) {
    const [y, m] = param.split('-').map(Number);
    viewYear = y;
    viewMonth = m - 1;
  }
  if (viewYear === null) {
    const d = parseDateKey(today);
    viewYear = d.getFullYear();
    viewMonth = d.getMonth();
  }
  if (!selectedDate) {
    selectedDate = today < '2026-12-25' ? '2026-12-25' : today;
  }

  const cells = monthGrid(viewYear, viewMonth);
  const weekLabels = ['一', '二', '三', '四', '五', '六', '日'];

  // 考试总览条
  const examsBar = data.subjects.map((sub) => {
    const d = sub.exam.start.slice(0, 10);
    const st = examStatus(sub, now);
    return `
      <button class="cal-exam-pill glass ${st.state}" style="--sub:${sub.color}" data-pick-exam="${d}">
        <span>${sub.emoji} ${esc(sub.name)}</span>
        <strong>${shortDate(d)}</strong>
        <small>${esc(st.label)}</small>
      </button>`;
  }).join('');

  // 日历格子
  const cellsHtml = cells.map((cell) => {
    const items = sessionsOn(data.plan, cell.key);
    const exams = items.filter((x) => x.kind === 'exam');
    const studies = items.filter((x) => x.kind === 'study');
    const tasks = store.tasksOn(cell.key);
    const isSel = cell.key === selectedDate;
    const isTod = cell.key === today;
    const allStudiesDone = studies.length > 0 && studies.every((s) => store.isSessionDone(s.id));

    return `
      <button class="cal-cell ${cell.inMonth ? '' : 'out'} ${isSel ? 'selected' : ''} ${isTod ? 'is-today' : ''} ${exams.length ? 'has-exam' : ''}" data-day="${cell.key}">
        <div class="cal-day-num">
          <span>${cell.day}</span>
          ${allStudiesDone ? '<span class="cal-check">✓</span>' : ''}
        </div>
        <div class="cal-badges">
          ${exams.map((ex) => {
            const sub = sMap[ex.subject];
            return `<span class="cal-exam-dot" style="background:${sub.color}">🎯 ${esc(sub.name.slice(0, 2))}</span>`;
          }).join('')}
          ${studies.map((st) => {
            const sub = sMap[st.subject];
            const done = store.isSessionDone(st.id);
            return `<span class="cal-study-pill ${done ? 'done' : ''}" style="--sub:${sub.color}">${sub.emoji} ${esc(sub.name.slice(0, 2))}</span>`;
          }).join('')}
        </div>
        ${tasks.length ? `<div class="cal-task-dots">${tasks.slice(0, 4).map((t) => `<i class="${t.done ? 'done' : ''}"></i>`).join('')}</div>` : ''}
      </button>`;
  }).join('');

  // 选中日期详情
  const selItems = sessionsOn(data.plan, selectedDate);
  const selExams = selItems.filter((x) => x.kind === 'exam');
  const selStudies = selItems.filter((x) => x.kind === 'study');
  const selTasks = store.tasksOn(selectedDate);

  const detailHtml = `
    <div class="cal-detail glass card">
      <div class="cal-detail-head">
        <div>
          <div class="muted small">${selectedDate === today ? '今天' : selectedDate}</div>
          <h2>${formatDateCN(selectedDate)}</h2>
        </div>
        <a class="chip" href="#/today/${selectedDate}">在「今天」打开 →</a>
      </div>

      ${selExams.map((ex) => {
        const sub = sMap[ex.subject];
        return `
          <div class="cal-item exam" style="--sub:${sub.color}">
            <div class="cal-item-title">🎯 ${sub.emoji} ${esc(ex.title)}</div>
            <div class="muted small">${esc(ex.start)} – ${esc(ex.end)}</div>
          </div>`;
      }).join('')}

      ${selStudies.map((s) => {
        const sub = sMap[s.subject];
        const done = store.isSessionDone(s.id);
        const firstRef = s.refs?.[0];
        const href = firstRef ? docUrl(firstRef.doc, firstRef.slug, s.id) : '#/subjects';
        return `
          <div class="cal-item study ${done ? 'done' : ''}" style="--sub:${sub.color}">
            <div class="cal-item-row">
              <span class="sub-badge" style="--sub:${sub.color}">${sub.emoji} ${esc(sub.name)}</span>
              <span class="muted small">${s.when ? esc(s.when) + ' · ' : ''}${formatDuration(s.minutes)}</span>
            </div>
            <div class="cal-item-title">${esc(s.title)}</div>
            <div class="cal-item-actions">
              <a class="btn primary sm" style="--btn-bg:${sub.color}" href="${href}">去复习 →</a>
              <button class="btn ghost sm" data-cal-toggle-session="${s.id}">${done ? '✓ 已打卡' : '标记完成'}</button>
            </div>
          </div>`;
      }).join('')}

      ${!selExams.length && !selStudies.length ? `<div class="muted small" style="padding:8px 0">当日无排定考试或冲刺复习</div>` : ''}

      <div class="cal-divider"></div>
      <div class="sec-head">
        <h3>✨ 当日日常安排</h3>
        <span class="muted small">${selTasks.length} 项</span>
      </div>
      <form class="todo-form compact" id="cal-todo-form">
        <input type="text" name="title" placeholder="为 ${shortDate(selectedDate)} 添加日程..." autocomplete="off" required />
        <input type="time" name="time" class="time-input" aria-label="时间" />
        <button type="submit" class="btn primary sm">添加</button>
      </form>
      <div class="todo-list">
        ${selTasks.length ? selTasks.map((t) => `
          <div class="todo-row ${t.done ? 'done' : ''}">
            <button class="todo-check" data-cal-toggle-task="${t.id}">${t.done ? '✓' : ''}</button>
            <div class="todo-main">
              <span class="todo-title">${esc(t.title)}</span>
              ${t.time ? `<span class="todo-time">🕒 ${esc(t.time)}</span>` : ''}
            </div>
            <button class="icon-btn del" data-cal-del-task="${t.id}">✕</button>
          </div>`).join('') : '<div class="todo-empty">暂无日常待办</div>'}
      </div>
    </div>`;

  container.innerHTML = `
    <section class="page calendar-page">
      <div class="sec-head">
        <h1>📅 复习日历与日程</h1>
        <div class="date-nav-group">
          <button class="chip" data-cal-jump="2026-12">2026年12月</button>
          <button class="chip" data-cal-jump="2027-01">2027年1月</button>
        </div>
      </div>

      <div class="cal-exams-bar">${examsBar}</div>

      <div class="cal-layout">
        <div class="cal-board glass card">
          <div class="cal-nav">
            <button class="icon-btn" data-cal-shift="-1" aria-label="上个月">‹</button>
            <h2>${viewYear} 年 ${viewMonth + 1} 月</h2>
            <button class="icon-btn" data-cal-shift="1" aria-label="下个月">›</button>
          </div>
          <div class="cal-weekdays">${weekLabels.map((w) => `<span>周${w}</span>`).join('')}</div>
          <div class="cal-grid">${cellsHtml}</div>
          <div class="cal-legend">
            <span><i class="leg exam"></i>考试日</span>
            <span><i class="leg study"></i>复习任务</span>
            <span><i class="leg todo"></i>日常待办</span>
          </div>
        </div>
        ${detailHtml}
      </div>
    </section>
  `;

  container.querySelectorAll('[data-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedDate = btn.dataset.day;
      const d = parseDateKey(selectedDate);
      viewYear = d.getFullYear();
      viewMonth = d.getMonth();
      renderCalendar(container, { data, store });
    });
  });

  container.querySelectorAll('[data-pick-exam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedDate = btn.dataset.pickExam;
      const d = parseDateKey(selectedDate);
      viewYear = d.getFullYear();
      viewMonth = d.getMonth();
      renderCalendar(container, { data, store });
    });
  });

  container.querySelectorAll('[data-cal-shift]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = new Date(viewYear, viewMonth + Number(btn.dataset.calShift), 1);
      viewYear = d.getFullYear();
      viewMonth = d.getMonth();
      renderCalendar(container, { data, store });
    });
  });

  container.querySelectorAll('[data-cal-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [y, m] = btn.dataset.calJump.split('-').map(Number);
      viewYear = y;
      viewMonth = m - 1;
      renderCalendar(container, { data, store });
    });
  });

  container.querySelectorAll('[data-cal-toggle-session]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const done = store.toggleSession(btn.dataset.calToggleSession);
      if (done) {
        const rect = btn.getBoundingClientRect();
        sparkle(rect.left + rect.width / 2, rect.top);
        toast('🎉 复习打卡完成！');
      }
      renderCalendar(container, { data, store });
    });
  });

  container.querySelector('#cal-todo-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const added = store.addTask({ date: selectedDate, title: fd.get('title'), time: fd.get('time'), tag: '日常' });
    if (added) {
      toast(`已添加到 ${shortDate(selectedDate)}`);
      renderCalendar(container, { data, store });
    }
  });

  container.querySelectorAll('[data-cal-toggle-task]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.toggleTask(btn.dataset.calToggleTask);
      renderCalendar(container, { data, store });
    });
  });

  container.querySelectorAll('[data-cal-del-task]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteTask(btn.dataset.calDelTask);
      renderCalendar(container, { data, store });
    });
  });
}
