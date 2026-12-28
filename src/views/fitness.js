// 「运动健身」预留模块视图：周一至周日可编辑训练槽位 + 快速打卡 + 体重/腰围变化追踪。
import { dateKey, shiftDate, shortDate, formatDateCN, isoWeekday } from '../dates.js';
import { DIET_PROFILE, WEEKDAY_NAMES, DEFAULT_FITNESS_SLOTS } from '../diet-data.js';
import { esc, sparkle, toast } from '../ui.js';
import { icon } from '../icons.js';

let editingWeekday = null;

const TYPE_META = {
  reserved: { label: '预留位', cls: 'reserved' },
  strength: { label: '力量训练', cls: 'strength' },
  cardio: { label: '有氧活动', cls: 'cardio' },
  rest: { label: '恢复休息', cls: 'rest' },
};

export function getFitnessSlot(store, weekday) {
  const custom = store.get().fitness?.slots?.[String(weekday)];
  return custom || DEFAULT_FITNESS_SLOTS[weekday] || DEFAULT_FITNESS_SLOTS[1];
}

function weekWorkoutCount(store, today) {
  const wd = isoWeekday(today);
  const mon = shiftDate(today, -(wd - 1));
  let count = 0;
  for (let i = 0; i < 7; i++) {
    if (store.isWorkoutDone(shiftDate(mon, i))) count++;
  }
  return count;
}

function renderTrendSparkline(logs) {
  const pts = [...logs].filter((x) => x.weight != null).reverse().slice(-12);
  if (pts.length < 2) return '';
  const vals = pts.map((p) => p.weight);
  const min = Math.min(...vals) - 0.5;
  const max = Math.max(...vals) + 0.5;
  const span = Math.max(0.5, max - min);
  const w = 260;
  const h = 58;
  const coords = pts.map((p, i) => {
    const x = 10 + (i / (pts.length - 1)) * (w - 20);
    const y = h - 10 - ((p.weight - min) / span) * (h - 20);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return `
    <div class="trend-spark">
      <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-label="体重变化趋势">
        <polyline fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${coords.join(' ')}" />
        ${coords.map((c) => {
          const [cx, cy] = c.split(',');
          return `<circle cx="${cx}" cy="${cy}" r="3" fill="var(--surface)" stroke="var(--accent)" stroke-width="2" />`;
        }).join('')}
      </svg>
      <div class="muted small num" style="display:flex;justify-content:space-between">
        <span>${shortDate(pts[0].date)} · ${pts[0].weight}kg</span>
        <span>${shortDate(pts[pts.length - 1].date)} · ${pts[pts.length - 1].weight}kg</span>
      </div>
    </div>`;
}

export function renderFitness(container, { store }) {
  const today = dateKey();
  const todayWd = isoWeekday(today);
  const st = store.get();
  const bodyLogs = st.fitness?.bodyLogs || [];
  const latestBody = bodyLogs[0] || null;
  const earliestBody = bodyLogs[bodyLogs.length - 1] || null;

  const hasCustomPlan = Object.values(st.fitness?.slots || {}).some((s) => s.type === 'strength' || s.type === 'cardio');
  const thisWeekCount = weekWorkoutCount(store, today);
  const todaySlot = getFitnessSlot(store, todayWd);
  const todayDone = store.isWorkoutDone(today);
  const todayLog = store.getWorkoutLog(today);

  const curWeight = latestBody?.weight != null ? `${latestBody.weight} kg` : `${DIET_PROFILE.startWeightKg}.0 kg`;
  const weightDelta = latestBody?.weight != null
    ? Math.round((latestBody.weight - DIET_PROFILE.startWeightKg) * 10) / 10
    : null;
  const curWaist = latestBody?.waist != null ? `${latestBody.waist} cm` : '待测量';
  const waistDelta = latestBody?.waist != null && earliestBody?.waist != null && bodyLogs.length > 1
    ? Math.round((latestBody.waist - earliestBody.waist) * 10) / 10
    : null;

  const slotsHtml = [1, 2, 3, 4, 5, 6, 7].map((wd) => {
    const slot = getFitnessSlot(store, wd);
    const meta = TYPE_META[slot.type] || TYPE_META.reserved;
    const isToday = wd === todayWd;
    const isEditing = editingWeekday === wd;

    return `
      <article class="card fit-slot-card type-${meta.cls} ${isToday ? 'is-today' : ''}">
        <div class="fit-slot-top">
          <div class="fit-slot-day">
            <strong>${WEEKDAY_NAMES[wd]}</strong>
            ${isToday ? '<span class="pill-soft">今天</span>' : ''}
            <span class="fit-type-badge type-${meta.cls}">${meta.label}</span>
          </div>
          <button class="chip sm-chip" data-edit-slot="${wd}">${icon('pen', { size: 12 })} ${isEditing ? '收起' : '编辑'}</button>
        </div>

        ${isEditing ? `
          <form class="fit-edit-form" data-save-slot="${wd}">
            <input type="text" name="title" value="${esc(slot.title)}" placeholder="训练名称（如：哑铃上肢推拉）" required />
            <div class="fit-edit-row">
              <select name="type">
                <option value="reserved" ${slot.type === 'reserved' ? 'selected' : ''}>预留位</option>
                <option value="strength" ${slot.type === 'strength' ? 'selected' : ''}>力量训练</option>
                <option value="cardio" ${slot.type === 'cardio' ? 'selected' : ''}>有氧活动</option>
                <option value="rest" ${slot.type === 'rest' ? 'selected' : ''}>恢复休息</option>
              </select>
              <input type="text" name="duration" value="${esc(slot.duration || '')}" placeholder="时长（如 35 min）" />
            </div>
            <textarea name="note" rows="2" placeholder="动作安排或备注（如：俯卧撑 4×12、划船 4×12…）">${esc(slot.note || '')}</textarea>
            <div class="btn-row">
              <button type="submit" class="btn primary sm">保存槽位</button>
              <button type="button" class="btn ghost sm" data-cancel-slot>取消</button>
            </div>
          </form>` : `
          <h3 class="fit-slot-title">${esc(slot.title)}</h3>
          ${slot.duration ? `<div class="muted small num">${icon('clock', { size: 12 })} 预计 ${esc(slot.duration)}</div>` : ''}
          ${slot.note ? `<p class="fit-slot-note">${esc(slot.note)}</p>` : ''}
        `}
      </article>`;
  }).join('');

  container.innerHTML = `
    <section class="page fitness-page">
      <div class="page-head">
        <div>
          <div class="page-kicker">FITNESS · BODY RECOMPOSITION</div>
          <h1>运动健身</h1>
        </div>
        <span class="pill-soft">${hasCustomPlan ? '训练课表已启用' : '预留模块 · 先稳饮食，随时可填课表'}</span>
      </div>

      <div class="stats-grid fit-stats">
        <div class="stat-tile">
          <div class="stat-num num">${thisWeekCount}<span> / 3 次</span></div>
          <div class="muted small">本周运动打卡</div>
        </div>
        <div class="stat-tile">
          <div class="stat-num num">${curWeight}</div>
          <div class="muted small">最新体重${weightDelta !== null ? ` (${weightDelta > 0 ? '+' : ''}${weightDelta}kg)` : ''}</div>
        </div>
        <div class="stat-tile">
          <div class="stat-num num">${curWaist}</div>
          <div class="muted small">肚脐腰围${waistDelta !== null ? ` (${waistDelta > 0 ? '+' : ''}${waistDelta}cm)` : '（减腹核心指标）'}</div>
        </div>
        <div class="stat-tile">
          <div class="stat-num">${hasCustomPlan ? '已激活' : '待开启'}</div>
          <div class="muted small">训练计划状态</div>
        </div>
      </div>

      <div class="card fit-today-card ${todayDone ? 'is-done' : ''}">
        <div class="fit-today-main">
          <div>
            <div class="page-kicker">${formatDateCN(today)} · 今日运动位</div>
            <h2>${esc(todaySlot.title)}</h2>
            <p class="muted small" style="margin:4px 0 0">${todayDone && todayLog?.note ? `今日记录：${esc(todayLog.note)}` : esc(todaySlot.note || '散步、拉伸、居家自重或健身房训练均可在此打卡')}</p>
          </div>
          <button class="done-toggle ${todayDone ? 'checked' : ''}" id="btn-toggle-today-workout">
            <span class="check-box">${todayDone ? '✓' : ''}</span>
            <span>${todayDone ? '今日已运动' : '打卡今日运动'}</span>
          </button>
        </div>
        <form class="todo-form" id="fit-quick-log-form" style="margin:12px 0 0">
          <input type="text" name="note" value="${esc(todayLog?.note || '')}" placeholder="可选备注：如 晚饭后快走 30 分钟 / 俯卧撑 3 组…" autocomplete="off" />
          <button type="submit" class="btn ghost sm">${todayDone ? '更新打卡备注' : '带备注打卡'}</button>
        </form>
      </div>

      <div class="fit-layout">
        <div class="fit-schedule-col">
          <div class="sec-head">
            <h2>${icon('dumbbell', { size: 16 })} 每周训练槽位（周一 ~ 周日）</h2>
            ${Object.keys(st.fitness?.slots || {}).length ? `<button class="chip" id="btn-reset-slots">${icon('refresh', { size: 13 })} 恢复预留模板</button>` : ''}
          </div>
          <div class="fit-reserved-hint">
            ${icon('spark', { size: 15 })}
            <span>已为你预留 <strong>周一 / 周三 / 周五</strong> 三个 35 分钟力量训练位（最适合泡芙型身材增肌塑形）。现在可以专心先把饮食和期末考试稳住，之后随时点任意一天「编辑」填入具体动作，或让我帮你生成完整居家/健身房课表。</span>
          </div>
          <div class="fit-slots-grid">${slotsHtml}</div>
        </div>

        <aside class="fit-body-col stack">
          <div class="card settings-card">
            <div class="sec-head" style="margin:0">
              <h2>${icon('activity', { size: 16 })} 体重与腰围追踪</h2>
              <span class="muted small">每周测 1–2 次</span>
            </div>
            <p class="muted small" style="margin:0">减脂塑形别只盯体重秤——早起空腹量<strong>肚脐平齐处的腰围</strong>，更能反映腹部软脂肪有没有在往下掉。</p>

            <form class="body-log-form" id="body-log-form">
              <div class="body-log-inputs">
                <label>
                  <span>日期</span>
                  <input type="date" name="date" value="${today}" required />
                </label>
                <label>
                  <span>体重 (kg)</span>
                  <input type="number" name="weight" step="0.1" min="35" max="180" placeholder="${DIET_PROFILE.startWeightKg}.0" />
                </label>
                <label>
                  <span>腰围 (cm)</span>
                  <input type="number" name="waist" step="0.1" min="45" max="150" placeholder="86.5" />
                </label>
              </div>
              <div class="body-log-foot">
                <input type="text" name="note" placeholder="备注（如：早起空腹）" autocomplete="off" />
                <button type="submit" class="btn primary sm">保存记录</button>
              </div>
            </form>

            ${renderTrendSparkline(bodyLogs)}

            <div class="body-log-list">
              ${bodyLogs.length ? bodyLogs.slice(0, 10).map((b) => `
                <div class="body-log-row">
                  <div>
                    <strong class="num">${shortDate(b.date)}</strong>
                    <span class="body-log-vals num">
                      ${b.weight != null ? `${b.weight} kg` : ''}
                      ${b.weight != null && b.waist != null ? ' · ' : ''}
                      ${b.waist != null ? `腰围 ${b.waist} cm` : ''}
                    </span>
                    ${b.note ? `<div class="muted small">${esc(b.note)}</div>` : ''}
                  </div>
                  <button class="icon-btn del" data-del-body="${b.id}" aria-label="删除记录">${icon('x', { size: 14 })}</button>
                </div>`).join('') : '<div class="todo-empty">还没有体测记录，明早空腹量一次体重和腰围作为起点吧</div>'}
            </div>
          </div>
        </aside>
      </div>
    </section>
  `;

  // 事件绑定
  container.querySelector('#btn-toggle-today-workout')?.addEventListener('click', (e) => {
    const on = store.toggleWorkout(today, { title: todaySlot.title });
    if (on) {
      const r = e.currentTarget.getBoundingClientRect();
      sparkle(r.left + r.width / 2, r.top + r.height / 2, '#15803D', 12);
      toast('今日运动已打卡！');
    }
    renderFitness(container, { store });
  });

  container.querySelector('#fit-quick-log-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const note = String(fd.get('note') || '').trim();
    if (todayDone) {
      // 已打卡时更新备注
      store.toggleWorkout(today);
    }
    store.toggleWorkout(today, { title: todaySlot.title, note });
    toast('已保存今日运动打卡');
    renderFitness(container, { store });
  });

  container.querySelectorAll('[data-edit-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const wd = Number(btn.dataset.editSlot);
      editingWeekday = editingWeekday === wd ? null : wd;
      renderFitness(container, { store });
    });
  });

  container.querySelector('[data-cancel-slot]')?.addEventListener('click', () => {
    editingWeekday = null;
    renderFitness(container, { store });
  });

  container.querySelectorAll('[data-save-slot]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      store.saveFitnessSlot(Number(form.dataset.saveSlot), {
        title: fd.get('title'),
        type: fd.get('type'),
        duration: fd.get('duration'),
        note: fd.get('note'),
      });
      editingWeekday = null;
      toast('已更新该日训练槽位');
      renderFitness(container, { store });
    });
  });

  container.querySelector('#btn-reset-slots')?.addEventListener('click', () => {
    if (!confirm('要将每周训练槽位恢复为默认预留模板吗？')) return;
    store.resetFitnessSlots();
    editingWeekday = null;
    toast('已恢复默认预留布局');
    renderFitness(container, { store });
  });

  container.querySelector('#body-log-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const saved = store.addBodyLog({
      date: fd.get('date'),
      weight: fd.get('weight'),
      waist: fd.get('waist'),
      note: fd.get('note'),
    });
    if (!saved) {
      toast('请至少填写体重或腰围之一');
      return;
    }
    toast('体测记录已保存');
    renderFitness(container, { store });
  });

  container.querySelectorAll('[data-del-body]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteBodyLog(btn.dataset.delBody);
      renderFitness(container, { store });
    });
  });
}
