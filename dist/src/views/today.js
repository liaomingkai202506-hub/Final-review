// 「今天」视图：每日计划时间轴 + 考试倒计时 + 日常待办（可无缝扩展为日常安排）。
import {
  dateKey, shiftDate, formatDateCN, shortDate, nextExam, examStatus,
  sessionsOn, nextPlannedDate, formatDuration, greetingCN,
} from '../dates.js';
import { docUrl, go } from '../router.js';
import { esc, progressRing, sparkle, subjectMap, checkProgress, toast } from '../ui.js';
import { cardStats } from '../fsrs.js';

export function renderToday(container, { data, store, date, pomo }) {
  const today = dateKey();
  const activeDate = date || today;
  const isToday = activeDate === today;
  const sMap = subjectMap(data.subjects);
  const now = new Date();
  const upcoming = nextExam(data.subjects, now);
  const items = sessionsOn(data.plan, activeDate);
  const studySessions = items.filter((x) => x.kind === 'study');
  const exams = items.filter((x) => x.kind === 'exam');
  const customTasks = store.tasksOn(activeDate);

  // 计算当日总任务完成度
  const totalDayUnits = studySessions.length + customTasks.length;
  const doneDayUnits =
    studySessions.filter((s) => store.isSessionDone(s.id)).length +
    customTasks.filter((t) => t.done).length;
  const dayPct = totalDayUnits ? Math.round((doneDayUnits / totalDayUnits) * 100) : 0;
  const totalMinutes = studySessions.reduce((sum, s) => sum + (s.minutes || 0), 0);
  const focusToday = store.get().pomodoro.byDate[today] || 0;
  const cStats = cardStats(data.cards, store.get().cards, now);

  // Hero 倒计时文案
  let countdownHtml = '';
  if (upcoming) {
    const sub = upcoming.subject;
    const badge = upcoming.ongoing
      ? '正在考试中，沉着应战！'
      : upcoming.days === 0
        ? `今天 ${sub.exam.start.slice(11)} 开考`
        : `距 ${sub.emoji} ${sub.name} 还有 <strong>${upcoming.days}</strong> 天`;
    countdownHtml = `
      <div class="hero-pill" style="--sub:${sub.color}">
        <span class="dot" style="background:${sub.color}"></span>
        <span>${badge}</span>
      </div>`;
  } else {
    countdownHtml = `<div class="hero-pill done">🎉 6 门期末已全部考完！好好享受假期吧</div>`;
  }

  // 日期导航条
  const firstPlanDate = nextPlannedDate(data.plan, today);
  const jumpPlanBtn = activeDate < '2026-12-25'
    ? `<button class="chip accent" data-jump="2026-12-25">🚀 预览 12/25 开冲</button>`
    : (!isToday ? `<button class="chip" data-jump="${today}">回到今天</button>` : '');

  // 主体内容
  let agendaHtml = '';

  // 1) 当日考试高亮卡
  for (const ex of exams) {
    const sub = sMap[ex.subject];
    agendaHtml += `
      <div class="card exam-banner glass" style="--sub:${sub.color}">
        <div class="exam-banner-left">
          <span class="exam-tag">🎯 今日考试</span>
          <h3>${sub.emoji} ${esc(ex.title)}</h3>
          <div class="muted">考试时间：${esc(ex.start)} – ${esc(ex.end)} · 放轻松，把会做的稳稳拿下</div>
        </div>
        <a class="btn subtle" href="#/subjects">看本科讲义</a>
      </div>`;
  }

  // 2) 当日复习任务时间轴
  for (const s of studySessions) {
    const sub = sMap[s.subject];
    const done = store.isSessionDone(s.id);
    const allCheckIds = [...new Set((s.refs || []).flatMap((r) => r.checks || []))];
    const prog = checkProgress(allCheckIds, store);
    const firstRef = s.refs?.[0];
    const startHref = firstRef ? docUrl(firstRef.doc, firstRef.slug, s.id) : '#/subjects';

    agendaHtml += `
      <article class="card session-card glass ${done ? 'is-done' : ''}" style="--sub:${sub.color}" data-session-card="${s.id}">
        <div class="session-stripe"></div>
        <div class="session-body">
          <div class="session-top">
            <div class="session-meta">
              <span class="sub-badge" style="--sub:${sub.color}">${sub.emoji} ${esc(sub.name)}</span>
              ${s.when ? `<span class="time-pill">${esc(s.when)}</span>` : ''}
              <span class="time-pill">⏱ ${formatDuration(s.minutes)}</span>
            </div>
            <button class="done-toggle ${done ? 'checked' : ''}" data-toggle-session="${s.id}" aria-label="标记完成">
              <span class="check-circle">${done ? '✓' : ''}</span>
              <span>${done ? '已完成' : '打卡'}</span>
            </button>
          </div>
          <h3 class="session-title">${esc(s.title)}</h3>
          ${s.tip ? `<p class="session-tip">💡 ${esc(s.tip)}</p>` : ''}
          ${prog.total ? `
            <div class="mini-prog">
              <div class="mini-prog-bar"><div style="width:${prog.pct}%;background:${sub.color}"></div></div>
              <span>本节清单 ${prog.done}/${prog.total}</span>
            </div>` : ''}
          <div class="ref-chips">
            ${(s.refs || []).map((r) => `
              <a class="ref-chip" href="${docUrl(r.doc, r.slug, s.id)}">
                <span>📖 ${esc(r.title)}</span>
              </a>`).join('')}
          </div>
          <div class="session-foot">
            <a class="btn primary" style="--btn-bg:${sub.color}" href="${startHref}">开始复习这一节 →</a>
            <a class="btn ghost" href="#/cards/${sub.id}">🃏 刷本科词卡</a>
          </div>
        </div>
      </article>`;
  }

  // 3) 空日程状态：12/25 前展示蓄力面板与首日预览；1/9 后展示完考面板
  if (!studySessions.length && !exams.length) {
    if (activeDate < '2026-12-25') {
      const firstS = data.plan.find((x) => x.kind === 'study');
      const firstSub = firstS ? sMap[firstS.subject] : null;
      const firstHref = firstS?.refs?.[0] ? docUrl(firstS.refs[0].doc, firstS.refs[0].slug, firstS.id) : '#/subjects';
      agendaHtml += `
        <div class="card empty-plan glass">
          <div class="empty-head">
            <span class="pill-soft">🌿 考前蓄力期</span>
            <h3>期末冲刺计划从 12 月 25 日正式开始</h3>
            <p class="muted">现在每天只需轻松安排自己的日常待办；如果想提前抢跑，也可以现在就点开第一天的重点讲义。</p>
          </div>
          ${firstS ? `
            <div class="preview-box" style="--sub:${firstSub.color}">
              <div class="preview-label">第一站预告 · 12/25（周五）· ${formatDuration(firstS.minutes)}</div>
              <div class="preview-title">${firstSub.emoji} ${esc(firstSub.name)}：${esc(firstS.title)}</div>
              <div class="preview-actions">
                <a class="btn primary" style="--btn-bg:${firstSub.color}" href="${firstHref}">提前开始复习 →</a>
                <button class="btn ghost" data-jump="2026-12-25">查看 12/25 当日安排</button>
              </div>
            </div>` : ''}
        </div>`;
    } else if (activeDate > '2027-01-08') {
      agendaHtml += `
        <div class="card empty-plan glass">
          <div class="empty-head">
            <span class="pill-soft">🎉 全部考完</span>
            <h3>期末季圆满收官！</h3>
            <p class="muted">所有 6 门考试都已结束。你现在可以直接用下面的日常待办和日历，把它当作日常计划本继续使用。</p>
          </div>
        </div>`;
    } else {
      agendaHtml += `
        <div class="card empty-plan glass">
          <div class="empty-head">
            <h3>这一天没有排定复习任务</h3>
            <p class="muted">可以适当休息，或者去「学科」页自由翻看讲义、去「复习卡」刷几组记忆卡。</p>
          </div>
        </div>`;
    }
  }

  // 4) 6 科考试倒计时横向小条
  const examStripHtml = data.subjects.map((sub) => {
    const st = examStatus(sub, now);
    return `
      <a class="exam-mini glass ${st.state}" style="--sub:${sub.color}" href="#/today/${sub.exam.start.slice(0, 10)}">
        <div class="exam-mini-top">
          <span>${sub.emoji} ${esc(sub.name)}</span>
          <span class="exam-mini-badge">${esc(st.label)}</span>
        </div>
        <div class="exam-mini-time">${shortDate(sub.exam.start.slice(0, 10))} · ${sub.exam.start.slice(11)}–${sub.exam.end.slice(11)}</div>
      </a>`;
  }).join('');

  // 5) 日常待办区域（让它同时就是一个好用的日常计划网站）
  const tasksHtml = customTasks.length
    ? customTasks.map((t) => `
      <div class="todo-row ${t.done ? 'done' : ''}">
        <button class="todo-check" data-toggle-task="${t.id}" aria-label="完成待办">${t.done ? '✓' : ''}</button>
        <div class="todo-main">
          <span class="todo-title">${esc(t.title)}</span>
          <div class="todo-sub">
            ${t.time ? `<span class="todo-time">🕒 ${esc(t.time)}</span>` : ''}
            <span class="todo-tag">${esc(t.tag)}</span>
          </div>
        </div>
        <button class="icon-btn del" data-del-task="${t.id}" aria-label="删除">✕</button>
      </div>`).join('')
    : `<div class="todo-empty">今天还没有自定义安排，随时记录日常琐事或加练任务 ✨</div>`;

  container.innerHTML = `
    <section class="page today-page">
      <header class="hero glass">
        <div class="hero-left">
          <div class="hero-kicker">${formatDateCN(activeDate)}${isToday ? ' · 今天' : ''}</div>
          <h1 class="hero-title">${isToday ? greetingCN(now) : `${shortDate(activeDate)} 复习安排`}</h1>
          ${countdownHtml}
        </div>
        <div class="hero-right">
          ${progressRing(dayPct, { size: 68, stroke: 6, color: 'var(--accent)', label: totalDayUnits ? `${doneDayUnits}/${totalDayUnits}` : '轻松' })}
          <div class="hero-stats">
            <div><span class="muted">计划时长</span><strong>${totalMinutes ? formatDuration(totalMinutes) : '自由安排'}</strong></div>
            <div><span class="muted">今日专注</span><strong>${focusToday} 分钟</strong></div>
          </div>
        </div>
      </header>

      <div class="date-nav">
        <div class="date-nav-group">
          <button class="chip" data-jump="${shiftDate(activeDate, -1)}">← 前一天</button>
          <span class="date-nav-cur">${formatDateCN(activeDate)}</span>
          <button class="chip" data-jump="${shiftDate(activeDate, 1)}">后一天 →</button>
        </div>
        <div class="date-nav-group">
          ${jumpPlanBtn}
          <button class="chip" data-open-pomo>🍅 开番茄钟</button>
        </div>
      </div>

      <div class="today-grid">
        <div class="today-main">
          <div class="sec-head">
            <h2>📌 ${isToday ? '今日复习任务' : '当日复习任务'}</h2>
            ${firstPlanDate && activeDate < firstPlanDate ? `<a class="link-soft" href="#/calendar">看完整 15 天排期 →</a>` : ''}
          </div>
          <div class="stack">${agendaHtml}</div>

          <div class="sec-head" style="margin-top:24px">
            <h2>✨ 日常安排 / 待办</h2>
            <span class="muted">${customTasks.filter((t) => t.done).length}/${customTasks.length}</span>
          </div>
          <div class="card glass todo-card">
            <form class="todo-form" id="today-todo-form">
              <input type="text" name="title" placeholder="添加日常安排（如：整理金融公式表、去图书馆、买咖啡...）" autocomplete="off" required />
              <input type="time" name="time" class="time-input" aria-label="时间" />
              <select name="tag" aria-label="分类">
                <option value="日常">日常</option>
                <option value="学习">学习</option>
                <option value="生活">生活</option>
                <option value="提醒">提醒</option>
              </select>
              <button type="submit" class="btn primary">添加</button>
            </form>
            <div class="todo-list">${tasksHtml}</div>
          </div>
        </div>

        <aside class="today-side">
          <div class="card glass side-card">
            <div class="side-card-head">
              <h3>🃏 记忆复习卡</h3>
              <span class="pill-soft">${cStats.actionable} 待刷</span>
            </div>
            <p class="muted small">已自动汇集 6 门课的词卡、公式、分录、数字期限与 107 法律关键词，采用 FSRS 算法智能排期。</p>
            <div class="card-stat-row">
              <div><strong>${cStats.due}</strong><span>待复习</span></div>
              <div><strong>${cStats.fresh}</strong><span>新卡片</span></div>
              <div><strong>${cStats.mastered}</strong><span>已巩固</span></div>
            </div>
            <a class="btn primary full" href="#/cards">去刷 5 分钟卡片 →</a>
          </div>

          <div class="sec-head" style="margin-top:18px">
            <h3>🗓 6 门考试倒计时</h3>
          </div>
          <div class="exam-strip">${examStripHtml}</div>
        </aside>
      </div>
    </section>
  `;

  // 事件绑定
  container.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => go(`today/${btn.dataset.jump}`));
  });
  container.querySelector('[data-open-pomo]')?.addEventListener('click', () => pomo?.open());

  container.querySelectorAll('[data-toggle-session]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const id = btn.dataset.toggleSession;
      const done = store.toggleSession(id);
      if (done) {
        const rect = btn.getBoundingClientRect();
        sparkle(rect.left + rect.width / 2, rect.top + rect.height / 2);
        toast('🎉 这一节复习打卡完成！');
      }
      renderToday(container, { data, store, date: activeDate, pomo });
    });
  });

  container.querySelector('#today-todo-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const added = store.addTask({
      date: activeDate,
      title: fd.get('title'),
      time: fd.get('time'),
      tag: fd.get('tag'),
    });
    if (added) {
      toast('已加入当日安排');
      renderToday(container, { data, store, date: activeDate, pomo });
    }
  });

  container.querySelectorAll('[data-toggle-task]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.toggleTask(btn.dataset.toggleTask);
      const rect = btn.getBoundingClientRect();
      sparkle(rect.left + 12, rect.top + 12, '#14b8a6');
      renderToday(container, { data, store, date: activeDate, pomo });
    });
  });

  container.querySelectorAll('[data-del-task]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteTask(btn.dataset.delTask);
      renderToday(container, { data, store, date: activeDate, pomo });
    });
  });
}
