// 「今天」视图：每日复习时间轴 + 习惯打卡 + 优先级待办 + 一键顺延 + 14 天热力条。
import {
  dateKey, shiftDate, formatDateCN, shortDate, nextExam, examStatus,
  sessionsOn, nextPlannedDate, formatDuration, greetingCN, isoWeekday,
} from '../dates.js';
import { docUrl, go } from '../router.js';
import { esc, progressRing, sparkle, subjectMap, checkProgress, subPill, toast } from '../ui.js';
import { cardStats } from '../fsrs.js';
import { habitStreak, heatmapDays } from '../quiz.js';
import { icon } from '../icons.js';
import {
  DIET_PROFILE, DIET_START_DATE, SHOPPING_PREP_DATE,
  MEAL_SLOTS, SHOPPING_ITEMS, dietPlanForDate,
} from '../diet-data.js';
import { getFitnessSlot } from './fitness.js';

let showAddHabit = false;

export function renderToday(container, { data, store, date, pomo }) {
  const today = dateKey();
  const activeDate = date || today;
  const isToday = activeDate === today;
  const sMap = subjectMap(data.subjects);
  const now = new Date();
  const st = store.get();

  const upcoming = nextExam(data.subjects, now);
  const items = sessionsOn(data.plan, activeDate);
  const studySessions = items.filter((x) => x.kind === 'study');
  const exams = items.filter((x) => x.kind === 'exam');
  const customTasks = store.tasksOn(activeDate);
  const overdue = isToday ? store.overdueTasks(today) : [];

  const totalDayUnits = studySessions.length + customTasks.length;
  const doneDayUnits =
    studySessions.filter((s) => store.isSessionDone(s.id)).length +
    customTasks.filter((t) => t.done).length;
  const dayPct = totalDayUnits ? Math.round((doneDayUnits / totalDayUnits) * 100) : 0;
  const totalMinutes = studySessions.reduce((sum, s) => sum + (s.minutes || 0), 0);
  const focusToday = st.pomodoro.byDate[today] || 0;
  const cStats = cardStats(data.cards, st.cards, now);
  const wrongCount = Object.keys(st.wrongs || {}).length;
  const miniHeat = heatmapDays(st.activity, today, 14);

  // 当日食谱与运动预留状态（12/29 为采购日，12/30 正式开跑第 1 天）
  const wd = isoWeekday(activeDate);
  const dietInfo = dietPlanForDate(activeDate);
  const dayMealsPlan = dietInfo.plan;
  const dayMealTotals = dietInfo.totals;
  let mealsDoneCount = 0;
  let eatenKcal = 0;
  let eatenProtein = 0;
  if (dietInfo.started) {
    for (const slot of MEAL_SLOTS) {
      if (store.isMealDone(activeDate, slot.id)) {
        mealsDoneCount++;
        eatenKcal += dayMealsPlan.meals[slot.id]?.kcal || 0;
        eatenProtein += dayMealsPlan.meals[slot.id]?.protein || 0;
      }
    }
  }
  const allShopCount = SHOPPING_ITEMS.length + (st.shopping?.custom?.length || 0);
  const doneShopCount = [
    ...SHOPPING_ITEMS,
    ...(st.shopping?.custom || []),
  ].filter((x) => store.isShopChecked(x.id)).length;
  const remainShopCount = Math.max(0, allShopCount - doneShopCount);
  const shopPct = allShopCount ? Math.round((doneShopCount / allShopCount) * 100) : 0;

  const waterCups = store.getWater(activeDate);
  const fitSlot = getFitnessSlot(store, wd);
  const fitDone = store.isWorkoutDone(activeDate);

  // 倒计时条
  let countdownHtml = '';
  if (upcoming) {
    const sub = upcoming.subject;
    const text = upcoming.ongoing
      ? `${esc(sub.name)} 正在考试中`
      : upcoming.days === 0
        ? `今日 ${sub.exam.start.slice(11)} · ${esc(sub.name)}`
        : `距 ${esc(sub.name)} 还有 <strong class="num">${upcoming.days}</strong> 天`;
    countdownHtml = `<span class="hero-countdown"><i class="sub-dot" style="background:${sub.color}"></i>${text}</span>`;
  } else {
    countdownHtml = `<span class="hero-countdown">${icon('award', { size: 14 })} 6 门期末已全部收官</span>`;
  }

  const jumpPlanBtn = activeDate < '2026-12-25'
    ? `<button class="chip accent" data-jump="2026-12-25">预览 12/25 首日</button>`
    : (!isToday ? `<button class="chip" data-jump="${today}">回到今天</button>` : '');

  // 未完成任务顺延提示
  const rolloverHtml = overdue.length ? `
    <div class="rollover-bar">
      <span>过去还有 <strong>${overdue.length}</strong> 项未完成的日常待办</span>
      <button class="btn sm ghost" id="btn-rollover">一键顺延到今天</button>
    </div>` : '';

  // 每日复习主列表
  let agendaHtml = '';
  for (const ex of exams) {
    const sub = sMap[ex.subject];
    agendaHtml += `
      <div class="card exam-banner" style="--sub:${sub.color}">
        <div>
          <span class="exam-tag">今日考试 · ${esc(ex.start)}–${esc(ex.end)}</span>
          <h3>${esc(ex.title)}</h3>
          <div class="muted small">保持节奏，把确定会拿的分稳稳写完</div>
        </div>
        <a class="btn sm primary" style="--btn-bg:${sub.color}" href="#/cram/${sub.id}">${icon('zap', { size: 14 })} 考前 5 分钟急救</a>
      </div>`;
  }

  for (const s of studySessions) {
    const sub = sMap[s.subject];
    const done = store.isSessionDone(s.id);
    const allCheckIds = [...new Set((s.refs || []).flatMap((r) => r.checks || []))];
    const prog = checkProgress(allCheckIds, store);
    const firstRef = s.refs?.[0];
    const startHref = firstRef ? docUrl(firstRef.doc, firstRef.slug, s.id) : '#/subjects';

    agendaHtml += `
      <article class="card session-card ${done ? 'is-done' : ''}" style="--sub:${sub.color}">
        <div class="session-stripe"></div>
        <div class="session-body">
          <div class="session-top">
            <div class="session-meta">
              ${subPill(sub)}
              ${s.when ? `<span class="time-pill">${esc(s.when)}</span>` : ''}
              <span class="time-pill">${icon('clock', { size: 12 })} ${formatDuration(s.minutes)}</span>
            </div>
            <button class="done-toggle ${done ? 'checked' : ''}" data-toggle-session="${s.id}">
              <span class="check-box">${done ? '✓' : ''}</span>
              <span>${done ? '已完成' : '打卡'}</span>
            </button>
          </div>
          <h3 class="session-title">${esc(s.title)}</h3>
          ${s.tip ? `<p class="session-tip">${esc(s.tip)}</p>` : ''}
          ${prog.total ? `
            <div class="mini-prog">
              <div class="mini-prog-bar"><div style="width:${prog.pct}%;background:${sub.color}"></div></div>
              <span>清单 ${prog.done}/${prog.total}</span>
            </div>` : ''}
          <div class="ref-chips">
            ${(s.refs || []).map((r) => `
              <a class="ref-chip" href="${docUrl(r.doc, r.slug, s.id)}">
                ${icon('book', { size: 13 })}
                <span>${esc(r.title)}</span>
              </a>`).join('')}
          </div>
          <div class="session-foot">
            <a class="btn primary sm" style="--btn-bg:${sub.color}" href="${startHref}">开始复习这一节 ${icon('arrowRight', { size: 14 })}</a>
            <a class="btn ghost sm" href="#/cards/${sub.id}">刷本科词卡</a>
            <a class="btn subtle sm" href="#/cram/${sub.id}">${icon('zap', { size: 13 })} 考前急救</a>
          </div>
        </div>
      </article>`;
  }

  // 12/29 采购日主提醒卡片（直接呈现在当天日程流里）
  if (activeDate === SHOPPING_PREP_DATE) {
    agendaHtml += `
      <article class="card today-shop-card">
        <div class="session-top">
          <div class="session-meta">
            <span class="zone-pill hengqin">横琴 &amp; 澳门采购日</span>
            <span class="time-pill num">已购 ${doneShopCount}/${allShopCount} 项</span>
          </div>
          <a class="btn primary sm" href="#/diet/shop">${icon('cart', { size: 14 })} 打开采购清单</a>
        </div>
        <h3 class="session-title" style="margin:6px 0 4px">去横琴买干货调料 + 澳门超市补生鲜肉蛋奶菜</h3>
        <p class="session-tip">明天（${shortDate(DIET_START_DATE)} 周三）食谱正式开跑第 1 天。提醒：生熟肉、鲜蛋、鲜叶菜勿从横琴带过关，回澳门超市买更稳妥；晚上把前 3 天的肉切块腌好分袋。</p>
        <div class="mini-prog">
          <div class="mini-prog-bar"><div style="width:${shopPct}%;background:var(--good)"></div></div>
          <span class="num">${shopPct}%</span>
        </div>
      </article>`;
  }

  if (!studySessions.length && !exams.length && activeDate !== SHOPPING_PREP_DATE) {
    if (activeDate < '2026-12-25') {
      const firstS = data.plan.find((x) => x.kind === 'study');
      const firstSub = firstS ? sMap[firstS.subject] : null;
      const firstHref = firstS?.refs?.[0] ? docUrl(firstS.refs[0].doc, firstS.refs[0].slug, firstS.id) : '#/subjects';
      agendaHtml += `
        <div class="card empty-plan">
          <div class="empty-head">
            <span class="pill-soft">考前蓄力期</span>
            <h3>期末冲刺排期从 12 月 25 日正式开始</h3>
            <p class="muted">现在可以先用来记录日常安排和习惯打卡；如果想提前抢跑，点下方即可直接开读第一天重点。</p>
          </div>
          ${firstS ? `
            <div class="preview-box" style="--sub:${firstSub.color}">
              <div class="preview-label">第一站 · 12/25 周五 · ${formatDuration(firstS.minutes)}</div>
              <div class="preview-title">${esc(firstSub.name)}：${esc(firstS.title)}</div>
              <div class="preview-actions">
                <a class="btn primary sm" style="--btn-bg:${firstSub.color}" href="${firstHref}">提前开始复习 ${icon('arrowRight', { size: 14 })}</a>
                <button class="btn ghost sm" data-jump="2026-12-25">查看 12/25 排期</button>
              </div>
            </div>` : ''}
        </div>`;
    } else if (activeDate > '2027-01-08') {
      agendaHtml += `
        <div class="card empty-plan">
          <div class="empty-head">
            <span class="pill-soft">全部收官</span>
            <h3>6 门期末考试已全部结束</h3>
            <p class="muted">现在可以直接使用下方的习惯打卡、日常待办和月历，把它当作长期日常计划本。</p>
          </div>
        </div>`;
    } else {
      agendaHtml += `<div class="card empty-plan"><div class="empty-head"><h3>这一天没有排定冲刺任务</h3><p class="muted">可以适当休息，或自由翻看学科讲义、刷几组速测题。</p></div></div>`;
    }
  }

  // 习惯打卡
  const habitsHtml = (st.habits || []).map((h) => {
    const checked = !!h.logs?.[activeDate];
    const streak = habitStreak(h, activeDate);
    return `
      <button class="habit-pill ${checked ? 'done' : ''}" data-habit="${h.id}">
        ${icon(checked ? 'check' : 'repeat', { size: 14 })}
        <span>${esc(h.title)}</span>
        ${streak ? `<span class="habit-streak num">${icon('flame', { size: 12 })} ${streak}</span>` : ''}
      </button>`;
  }).join('');

  // 日常待办
  const prioLabel = { high: '高', med: '中', low: '低' };
  const tasksHtml = customTasks.length
    ? customTasks.map((t) => `
      <div class="todo-row prio-${t.priority || 'med'} ${t.done ? 'done' : ''}">
        <button class="todo-check" data-toggle-task="${t.id}" aria-label="完成待办">${t.done ? '✓' : ''}</button>
        <div class="todo-main">
          <span class="todo-title">${esc(t.title)}</span>
          <div class="todo-sub">
            ${t.priority === 'high' ? `<span class="prio-tag high">高优先</span>` : ''}
            ${t.time ? `<span class="num">${esc(t.time)}</span>` : ''}
            <span class="todo-tag">${esc(t.tag)}</span>
          </div>
        </div>
        <button class="icon-btn del" data-del-task="${t.id}" aria-label="删除">${icon('x', { size: 14 })}</button>
      </div>`).join('')
    : `<div class="todo-empty">今天还没有自定义安排，随时写下待办或加练计划</div>`;

  // 6 科考试倒计时条
  const examStripHtml = data.subjects.map((sub) => {
    const status = examStatus(sub, now);
    const cleared = store.isCleared(sub.id);
    return `
      <a class="exam-mini ${cleared || status.state === 'done' ? 'done' : ''}" style="--sub:${sub.color}" href="#/today/${sub.exam.start.slice(0, 10)}">
        <div class="exam-mini-top">
          <span>${esc(sub.name)}</span>
          <span class="exam-mini-badge">${cleared ? '已通关' : esc(status.label)}</span>
        </div>
        <div class="exam-mini-time">${shortDate(sub.exam.start.slice(0, 10))} · ${sub.exam.start.slice(11)}–${sub.exam.end.slice(11)}</div>
      </a>`;
  }).join('');

  container.innerHTML = `
    <section class="page today-page">
      <header class="card hero-bar">
        <div class="hero-left">
          <div class="page-kicker">${formatDateCN(activeDate)}${isToday ? ' · TODAY' : ''}</div>
          <h1 class="hero-title">${isToday ? greetingCN(now) : `${shortDate(activeDate)} 安排`}</h1>
          <div class="hero-subrow">${countdownHtml}</div>
        </div>
        <div class="hero-right">
          ${progressRing(dayPct, { size: 58, stroke: 5, color: 'var(--accent)', label: totalDayUnits ? `${doneDayUnits}/${totalDayUnits}` : '空闲' })}
          <div class="hero-kpis">
            <div class="hero-kpi"><span>复习时长</span><strong>${totalMinutes ? formatDuration(totalMinutes) : '自由安排'}</strong></div>
            <div class="hero-kpi"><span>今日专注</span><strong>${focusToday}m</strong></div>
          </div>
        </div>
      </header>

      <div class="date-nav">
        <div class="date-nav-group">
          <button class="chip" data-jump="${shiftDate(activeDate, -1)}">${icon('arrowLeft', { size: 14 })} 前一天</button>
          <span class="date-nav-cur">${formatDateCN(activeDate)}</span>
          <button class="chip" data-jump="${shiftDate(activeDate, 1)}">后一天 ${icon('arrowRight', { size: 14 })}</button>
        </div>
        <div class="date-nav-group">
          ${jumpPlanBtn}
          <button class="chip" data-open-pomo>${icon('clock', { size: 14 })} 专注计时</button>
        </div>
      </div>

      ${rolloverHtml}

      <div class="today-grid">
        <div class="today-main">
          <div class="sec-head">
            <h2>${icon('book', { size: 16 })} ${isToday ? '今日复习任务' : '当日复习任务'}</h2>
            ${activeDate < '2026-12-25' ? `<a class="link-soft" href="#/calendar">完整 15 天排期 →</a>` : ''}
          </div>
          <div class="stack">${agendaHtml}</div>

          <div class="sec-head" style="margin-top:22px">
            <h2>${icon('repeat', { size: 16 })} 习惯打卡</h2>
            <button class="chip" id="btn-toggle-add-habit">${icon('plus', { size: 13 })} 新习惯</button>
          </div>
          <div class="card habits-card">
            <div class="habits-row">${habitsHtml || '<span class="muted small">点右上角添加每天想坚持的小习惯</span>'}</div>
            ${showAddHabit ? `
              <form class="habit-add-row" id="habit-form">
                <input type="text" name="title" placeholder="例如：背 20 个术语、早起喝水、运动 20 分钟" required />
                <select name="freq">
                  <option value="daily">每天</option>
                  <option value="weekday">工作日</option>
                </select>
                <button type="submit" class="btn primary sm">添加</button>
              </form>` : ''}
          </div>

          <div class="sec-head" style="margin-top:22px">
            <h2>${icon('check', { size: 16 })} 日常安排</h2>
            <span class="muted small num">${customTasks.filter((t) => t.done).length}/${customTasks.length}</span>
          </div>
          <div class="card todo-card">
            <form class="todo-form" id="today-todo-form">
              <input type="text" name="title" placeholder="添加日常安排（支持按优先级排序）…" autocomplete="off" required />
              <select name="priority" aria-label="优先级">
                <option value="med">中优</option>
                <option value="high">高优</option>
                <option value="low">低优</option>
              </select>
              <input type="time" name="time" class="time-input" aria-label="时间" />
              <select name="tag" aria-label="分类">
                <option value="日常">日常</option>
                <option value="学习">学习</option>
                <option value="饮食">饮食</option>
                <option value="健身">健身</option>
                <option value="生活">生活</option>
              </select>
              <button type="submit" class="btn primary sm">添加</button>
            </form>
            <div class="todo-list">${tasksHtml}</div>
          </div>
        </div>

        <aside class="today-side stack">
          <div class="card side-card today-diet-card">
            <div class="side-card-head">
              <h3>${icon('utensils', { size: 15 })} ${dietInfo.started ? `${isToday ? '今日食谱' : '当日食谱'} · 第${dietInfo.cycleDay}天` : dietInfo.isShopDay ? '今日采购备菜' : '食谱即将开跑'}</h3>
              <a class="link-soft small" href="${dietInfo.started ? `#/diet?date=${activeDate}` : '#/diet/shop'}">${dietInfo.started ? '详情与采购 →' : '采购清单 →'}</a>
            </div>
            ${dietInfo.started ? `
              <div class="today-meal-list">
                ${MEAL_SLOTS.map((slot) => {
                  const m = dayMealsPlan.meals[slot.id];
                  const done = store.isMealDone(activeDate, slot.id);
                  return `
                    <button class="today-meal-row ${done ? 'done' : ''}" data-today-meal="${slot.id}">
                      <span class="mini-chk">${done ? '✓' : ''}</span>
                      <span class="today-meal-lbl">${slot.label.replace('下午', '')}</span>
                      <span class="today-meal-title">${esc(m.title)}</span>
                      <span class="muted small num">${m.protein}g</span>
                    </button>`;
                }).join('')}
              </div>` : `
              <div class="today-diet-prep">
                <div class="today-diet-prep-title">${dietInfo.isShopDay ? '明天 12/30（周三）正式开吃第 1 天' : `后天 12/30（周三）开跑 · 明天 12/29 去横琴采购`}</div>
                <div class="muted small num">${remainShopCount ? `采购清单待买 ${remainShopCount} / ${allShopCount} 项` : '采购清单已全部买齐！'}</div>
                <div class="btn-row" style="margin-top:6px">
                  <a class="btn primary sm" style="flex:1" href="#/diet/shop">${icon('cart', { size: 13 })} 采购清单</a>
                  <a class="btn ghost sm" style="flex:1" href="#/diet?date=${DIET_START_DATE}">预览首日</a>
                </div>
              </div>`}
            <div class="today-diet-foot">
              ${dietInfo.started ? `<div class="muted small num">已吃 <strong>${eatenKcal}</strong>/${dayMealTotals.kcal} kcal · 蛋白 <strong>${eatenProtein}g</strong></div>` : ''}
              <div class="today-water-bar">
                <span class="muted small num">${icon('droplet', { size: 13 })} 饮水 ${waterCups}/${DIET_PROFILE.waterCupsGoal} 杯</span>
                <button class="chip sm-chip" id="btn-today-water">+1杯</button>
              </div>
            </div>
          </div>

          <div class="card side-card today-fit-card ${fitDone ? 'is-done' : ''}">
            <div class="side-card-head">
              <h3>${icon('dumbbell', { size: 15 })} 运动健身位</h3>
              <a class="link-soft small" href="#/fitness">查看课表 →</a>
            </div>
            <div class="today-fit-body">
              <div>
                <div class="today-fit-title">${esc(fitSlot.title)}</div>
                <div class="muted small">${fitSlot.type === 'reserved' ? '预留力量位 · 可自由打卡散步/自重' : esc(fitSlot.duration || '轻恢复')}</div>
              </div>
              <button class="done-toggle ${fitDone ? 'checked' : ''}" id="btn-today-fit">
                <span class="check-box">${fitDone ? '✓' : ''}</span>
                <span>${fitDone ? '已练' : '打卡'}</span>
              </button>
            </div>
          </div>

          <div class="card side-card">
            <div class="side-card-head">
              <h3>${icon('cards', { size: 15 })} 翻卡与速测</h3>
              <span class="pill-soft">${cStats.actionable} 待刷</span>
            </div>
            <div class="card-stat-row">
              <div><strong>${cStats.due}</strong><span>待复习</span></div>
              <div><strong>${cStats.fresh}</strong><span>新卡片</span></div>
              <div><strong style="color:${wrongCount ? 'var(--danger)' : 'inherit'}">${wrongCount}</strong><span>错题本</span></div>
            </div>
            <div class="btn-row">
              <a class="btn primary sm" style="flex:1" href="#/cards">翻卡复习</a>
              <a class="btn ghost sm" style="flex:1" href="#/cards/all?mode=quiz">${icon('quiz', { size: 14 })} 速测 10 题</a>
            </div>
          </div>

          <div class="card side-card">
            <div class="side-card-head">
              <h3>${icon('flame', { size: 15 })} 近 14 天节奏</h3>
              <a class="link-soft small" href="#/settings">完整热力图</a>
            </div>
            <div class="mini-heat">
              ${miniHeat.map((c) => `<span class="heat-cell lv-${c.level}" title="${c.date} · 活跃度 ${c.score}"></span>`).join('')}
            </div>
          </div>

          <div>
            <div class="sec-head">
              <h3>${icon('calendar', { size: 15 })} 考试倒计时</h3>
              <a class="link-soft small" href="#/cram">考前急救</a>
            </div>
            <div class="exam-strip">${examStripHtml}</div>
          </div>
        </aside>
      </div>
    </section>
  `;

  container.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => go(`today/${b.dataset.jump}`)));
  container.querySelector('[data-open-pomo]')?.addEventListener('click', () => pomo?.open());

  container.querySelector('#btn-rollover')?.addEventListener('click', () => {
    const n = store.rolloverOverdue(today);
    toast(`已将 ${n} 项未完成待办顺延到今天`);
    renderToday(container, { data, store, date: activeDate, pomo });
  });

  container.querySelectorAll('[data-toggle-session]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const done = store.toggleSession(btn.dataset.toggleSession);
      if (done) {
        const r = btn.getBoundingClientRect();
        sparkle(r.left + r.width / 2, r.top + r.height / 2);
        toast('本节复习已打卡');
      }
      renderToday(container, { data, store, date: activeDate, pomo });
    });
  });

  container.querySelectorAll('[data-habit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const on = store.toggleHabit(btn.dataset.habit, activeDate);
      if (on) {
        const r = btn.getBoundingClientRect();
        sparkle(r.left + r.width / 2, r.top, '#2D6A4F', 8);
      }
      renderToday(container, { data, store, date: activeDate, pomo });
    });
  });

  container.querySelector('#btn-toggle-add-habit')?.addEventListener('click', () => {
    showAddHabit = !showAddHabit;
    renderToday(container, { data, store, date: activeDate, pomo });
  });

  container.querySelector('#habit-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (store.addHabit({ title: fd.get('title'), freq: fd.get('freq') })) {
      showAddHabit = false;
      toast('已添加每日习惯');
      renderToday(container, { data, store, date: activeDate, pomo });
    }
  });

  container.querySelector('#today-todo-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (store.addTask({ date: activeDate, title: fd.get('title'), time: fd.get('time'), tag: fd.get('tag'), priority: fd.get('priority') })) {
      toast(`已加入 ${shortDate(activeDate)} 安排（${prioLabel[fd.get('priority')] || '中'}优）`);
      renderToday(container, { data, store, date: activeDate, pomo });
    }
  });

  container.querySelectorAll('[data-toggle-task]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.toggleTask(btn.dataset.toggleTask);
      renderToday(container, { data, store, date: activeDate, pomo });
    });
  });

  container.querySelectorAll('[data-del-task]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteTask(btn.dataset.delTask);
      renderToday(container, { data, store, date: activeDate, pomo });
    });
  });

  container.querySelectorAll('[data-today-meal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const done = store.toggleMeal(activeDate, btn.dataset.todayMeal);
      if (done) {
        const r = btn.getBoundingClientRect();
        sparkle(r.left + r.width / 2, r.top, '#15803D', 8);
      }
      renderToday(container, { data, store, date: activeDate, pomo });
    });
  });

  container.querySelector('#btn-today-water')?.addEventListener('click', (e) => {
    const next = store.addWater(activeDate, 1);
    if (next === DIET_PROFILE.waterCupsGoal) {
      const r = e.currentTarget.getBoundingClientRect();
      sparkle(r.left + r.width / 2, r.top, '#2563EB', 10);
      toast('今日饮水已达标！');
    }
    renderToday(container, { data, store, date: activeDate, pomo });
  });

  container.querySelector('#btn-today-fit')?.addEventListener('click', (e) => {
    const on = store.toggleWorkout(activeDate, { title: fitSlot.title });
    if (on) {
      const r = e.currentTarget.getBoundingClientRect();
      sparkle(r.left + r.width / 2, r.top, '#15803D', 10);
      toast('运动已打卡');
    }
    renderToday(container, { data, store, date: activeDate, pomo });
  });
}
