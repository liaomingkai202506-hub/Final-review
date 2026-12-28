// 「每日食谱与采购」视图：今日四餐打卡 + 饮水追踪 + 一周总览 + 横琴/澳门分区采购清单 + 控腹备菜技巧。
import {
  dateKey, shiftDate, formatDateCN, shortDate, weekdayCN,
} from '../dates.js';
import {
  DIET_PROFILE, DIET_START_DATE, SHOPPING_PREP_DATE, MEAL_SLOTS,
  WEEK_MEALS, SHOPPING_ITEMS, KITCHEN_RULES, dayTotals,
  dietPlanForDate, currentCycleStartDate,
} from '../diet-data.js';
import { esc, progressRing, sparkle, toast } from '../ui.js';
import { icon } from '../icons.js';

let activeDate = null;
let shopZoneFilter = 'all'; // 'all' | 'hengqin' | 'macau'
let shopOnlyUnchecked = false;
let editingNoteKey = null;

function allShoppingItems(store) {
  const custom = (store.get().shopping?.custom || []).map((x) => ({ ...x, isCustom: true }));
  return [...SHOPPING_ITEMS, ...custom];
}

export function renderDiet(container, { store, subTab = 'today', dateParam = null }) {
  const today = dateKey();
  if (dateParam && /^\d{4}-\d{2}-\d{2}$/.test(dateParam)) activeDate = dateParam;
  if (!activeDate) activeDate = today;

  const validTabs = new Set(['today', 'week', 'shop', 'tips']);
  const tab = validTabs.has(subTab) ? subTab : 'today';

  const itemsAll = allShoppingItems(store);
  const uncheckedCount = itemsAll.filter((it) => !store.isShopChecked(it.id)).length;

  let bodyHtml = '';
  if (tab === 'today') bodyHtml = renderTodayDiet(store, activeDate, today);
  else if (tab === 'week') bodyHtml = renderWeekOverview(today);
  else if (tab === 'shop') bodyHtml = renderShoppingList(store, itemsAll);
  else bodyHtml = renderKitchenTips();

  container.innerHTML = `
    <section class="page diet-page">
      <div class="page-head">
        <div>
          <div class="page-kicker">DIET &amp; GROCERY · ${DIET_PROFILE.heightCm}cm · ${DIET_PROFILE.startWeightKg}kg</div>
          <h1>每日食谱与采购</h1>
        </div>
        <div class="seg diet-seg" role="tablist" aria-label="饮食视图切换">
          <button class="${tab === 'today' ? 'active' : ''}" data-diet-tab="today">${icon('utensils', { size: 14 })} <span>今日<em class="hide-mob">食谱</em></span></button>
          <button class="${tab === 'week' ? 'active' : ''}" data-diet-tab="week">${icon('calendar', { size: 14 })} <span>一周<em class="hide-mob">总览</em></span></button>
          <button class="${tab === 'shop' ? 'active' : ''}" data-diet-tab="shop">${icon('cart', { size: 14 })} <span>采购<em class="hide-mob">清单</em></span> <span class="tab-badge num">${uncheckedCount}</span></button>
          <button class="${tab === 'tips' ? 'active' : ''}" data-diet-tab="tips">${icon('spark', { size: 14 })} <span><em class="hide-mob">控腹与</em>备菜</span></button>
        </div>
      </div>

      ${bodyHtml}
    </section>
  `;

  // 子标签切换
  container.querySelectorAll('[data-diet-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.dietTab;
      location.hash = next === 'today' ? '#/diet' : `#/diet/${next}`;
    });
  });

  bindDietEvents(container, { store, tab, today });
}

function renderTodayDiet(store, day, today) {
  const info = dietPlanForDate(day);
  const isToday = day === today;
  const cups = store.getWater(day);
  const waterMl = cups * DIET_PROFILE.cupMl;
  const waterGoalMl = DIET_PROFILE.waterCupsGoal * DIET_PROFILE.cupMl;

  const waterCardHtml = `
      <div class="card water-card">
        <div class="side-card-head">
          <h3>${icon('droplet', { size: 16 })} ${isToday ? '今日饮水' : '当日饮水'}</h3>
          <strong class="num">${waterMl} <span class="muted small">/ ${waterGoalMl} ml</span></strong>
        </div>
        <div class="water-cups" aria-label="饮水杯数打卡">
          ${Array.from({ length: DIET_PROFILE.waterCupsGoal }, (_, i) => `
            <button class="water-cup ${i < cups ? 'filled' : ''}" data-set-water="${i + 1 === cups ? i : i + 1}" title="第 ${i + 1} 杯（${(i + 1) * DIET_PROFILE.cupMl} ml）" aria-label="饮水 ${i + 1} 杯">
              ${icon('droplet', { size: 15, fill: i < cups ? 'currentColor' : 'none' })}
            </button>`).join('')}
        </div>
        <div class="water-actions">
          <button class="btn ghost sm" data-add-water="-1">−1 杯</button>
          <button class="btn primary sm" style="flex:1" data-add-water="1">${icon('plus', { size: 14 })} 喝了 1 杯（250ml）</button>
        </div>
        <div class="muted small">已喝 <strong class="num">${cups}</strong> 杯 · 戒掉含糖饮料与奶茶</div>
      </div>`;

  // 尚未到达 12/30 正式开跑日（12/28 预告 / 12/29 横琴采购备菜日）
  if (!info.started) {
    const itemsAll = allShoppingItems(store);
    const doneShop = itemsAll.filter((it) => store.isShopChecked(it.id)).length;
    const remainShop = itemsAll.length - doneShop;
    const shopPct = itemsAll.length ? Math.round((doneShop / itemsAll.length) * 100) : 0;
    const day1 = WEEK_MEALS[1];
    const day1Totals = dayTotals(1);

    return `
      <div class="diet-banner-row">
        <div class="date-nav-group">
          <button class="chip" data-diet-day="${shiftDate(day, -1)}">${icon('arrowLeft', { size: 14 })} 前一天</button>
          <span class="date-nav-cur">${formatDateCN(day)}${isToday ? ' · 今天' : ''}</span>
          <button class="chip" data-diet-day="${shiftDate(day, 1)}">后一天 ${icon('arrowRight', { size: 14 })}</button>
          <button class="chip accent" data-diet-day="${DIET_START_DATE}">预览 12/30 首日</button>
        </div>
        <span class="pill-soft">${esc(DIET_PROFILE.allergyNote)}</span>
      </div>

      <div class="diet-summary-grid">
        <div class="card prep-banner-card">
          <div class="prep-badge-row">
            <span class="pill-soft">${info.isShopDay ? '采购备菜日 · 12/29 周二' : `距开跑还有 ${info.daysUntilStart} 天`}</span>
            <span class="muted small num">开跑日：${shortDate(DIET_START_DATE)} 周三</span>
          </div>
          <h2>${info.isShopDay ? '今天去横琴 & 澳门采购，明天正式开吃' : '明天（12/29）去横琴采购，后天（12/30）食谱开跑'}</h2>
          <p class="muted small" style="margin:0;line-height:1.6">
            ${info.isShopDay
              ? '横琴超市买干货、主食和低卡调味；回澳门本地超市买肉、蛋、奶和新鲜蔬菜。晚上顺手把前 3 天的鸡胸/瘦牛肉/猪里脊切块腌好分袋，明天 15 分钟就能开饭。'
              : '现在可以先点进采购清单，把家里已经有的调料或主食提前划掉，明天去横琴逛超市按清单逐项勾选就行。饮水打卡今天就可以先开始！'}
          </p>
          <div class="mini-prog">
            <div class="mini-prog-bar"><div style="width:${shopPct}%;background:var(--good)"></div></div>
            <span class="num">采购进度 ${doneShop}/${itemsAll.length}</span>
          </div>
          <div class="btn-row">
            <a class="btn primary sm" href="#/diet/shop">${icon('cart', { size: 14 })} ${remainShop ? `打开采购清单（待买 ${remainShop} 项）` : '已全部买齐 · 查看清单'}</a>
            <button class="btn ghost sm" data-diet-day="${DIET_START_DATE}">预览 ${shortDate(DIET_START_DATE)} 第 1 天食谱 →</button>
          </div>
        </div>

        ${waterCardHtml}
      </div>

      <div class="card prep-preview-card">
        <div class="sec-head" style="margin-bottom:10px">
          <h3>${icon('utensils', { size: 15 })} 首日食谱抢先看 · ${formatDateCN(DIET_START_DATE)}（第 1 天 · ${esc(day1.theme)}）</h3>
          <span class="muted small num">${day1Totals.kcal} kcal · 蛋白 ${day1Totals.protein}g</span>
        </div>
        <div class="week-meal-list">
          ${MEAL_SLOTS.map((slot) => {
            const m = day1.meals[slot.id];
            return `
              <div class="week-meal-row">
                <span class="week-meal-lbl">${slot.label.replace('下午', '')}</span>
                <span class="week-meal-txt">${esc(m.title)}</span>
                <span class="muted small num">${m.kcal} kcal · ${m.protein}g</span>
              </div>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  const dayPlan = info.plan;
  const totals = info.totals;

  let eatenKcal = 0;
  let eatenProtein = 0;
  let eatenCarbs = 0;
  let eatenFat = 0;
  let checkedMeals = 0;

  for (const slot of MEAL_SLOTS) {
    if (store.isMealDone(day, slot.id)) {
      const m = dayPlan.meals[slot.id];
      if (m) {
        checkedMeals++;
        eatenKcal += m.kcal;
        eatenProtein += m.protein;
        eatenCarbs += m.carbs;
        eatenFat += m.fat;
      }
    }
  }

  const mealPct = Math.round((checkedMeals / MEAL_SLOTS.length) * 100);

  const macroRow = (label, cur, goal, unit, color) => {
    const pct = Math.min(100, Math.round((cur / Math.max(1, goal)) * 100));
    return `
      <div class="macro-row">
        <div class="macro-head">
          <span>${label}</span>
          <strong class="num">${cur}<span> / ${goal}${unit}</span></strong>
        </div>
        <div class="macro-bar"><div style="width:${pct}%;background:${color}"></div></div>
      </div>`;
  };

  const mealsHtml = MEAL_SLOTS.map((slot) => {
    const m = dayPlan.meals[slot.id];
    const done = store.isMealDone(day, slot.id);
    const note = store.getMealNote(day, slot.id);
    const noteKey = `${day}:${slot.id}`;
    const isEditing = editingNoteKey === noteKey;

    return `
      <article class="card meal-card ${done ? 'is-done' : ''}">
        <div class="meal-card-top">
          <div class="meal-meta">
            <span class="meal-slot-badge">${slot.label}</span>
            <span class="time-pill num">${icon('clock', { size: 12 })} ${slot.time}</span>
            <span class="macro-pill num">${m.kcal} kcal</span>
            <span class="macro-pill protein num">蛋白 ${m.protein}g</span>
          </div>
          <button class="done-toggle ${done ? 'checked' : ''}" data-toggle-meal="${slot.id}">
            <span class="check-box">${done ? '✓' : ''}</span>
            <span>${done ? '已吃' : '打卡'}</span>
          </button>
        </div>

        <h3 class="meal-title">${esc(m.title)}</h3>
        <ul class="meal-items">
          ${m.items.map((line) => `<li>${esc(line)}</li>`).join('')}
        </ul>
        <div class="meal-prep">${icon('spark', { size: 13 })} <span>${esc(m.prep)}</span></div>

        <div class="meal-foot">
          <span class="muted small num">碳水 ${m.carbs}g · 脂肪 ${m.fat}g</span>
          <button class="chip sm-chip" data-edit-meal-note="${slot.id}">
            ${icon('pen', { size: 12 })} ${note ? '修改记录' : '换菜 / 备注'}
          </button>
        </div>

        ${note && !isEditing ? `<div class="meal-user-note">记录：${esc(note)}</div>` : ''}
        ${isEditing ? `
          <form class="meal-note-form" data-save-meal-note="${slot.id}">
            <input type="text" name="note" value="${esc(note)}" placeholder="例如：今晚换去皮鸡腿 / 食堂少油版…" autocomplete="off" />
            <button type="submit" class="btn primary sm">保存</button>
            <button type="button" class="btn ghost sm" data-cancel-meal-note>取消</button>
          </form>` : ''}
      </article>`;
  }).join('');

  return `
    <div class="diet-banner-row">
      <div class="date-nav-group">
        <button class="chip" data-diet-day="${shiftDate(day, -1)}">${icon('arrowLeft', { size: 14 })} 前一天</button>
        <span class="date-nav-cur">${formatDateCN(day)}${isToday ? ' · 今天' : ''}</span>
        <button class="chip" data-diet-day="${shiftDate(day, 1)}">后一天 ${icon('arrowRight', { size: 14 })}</button>
        ${!isToday ? `<button class="chip accent" data-diet-day="${today}">回到今天</button>` : ''}
      </div>
      <span class="pill-soft">${esc(DIET_PROFILE.allergyNote)}</span>
    </div>

    <div class="diet-summary-grid">
      <div class="card nutrition-card">
        <div class="nutrition-left">
          ${progressRing(mealPct, { size: 66, stroke: 6, color: 'var(--good)', label: `${checkedMeals}/4` })}
          <div>
            <div class="page-kicker">第 ${info.weekIndex} 轮 · 第 ${info.cycleDay} 天（${weekdayCN(day)}）</div>
            <h3>${esc(dayPlan.theme)}</h3>
            <div class="muted small">当日满额约 <strong class="num">${totals.kcal} kcal</strong> · 蛋白 <strong class="num">${totals.protein}g</strong></div>
          </div>
        </div>
        <div class="macro-list">
          ${macroRow('热量', eatenKcal, totals.kcal, ' kcal', 'var(--accent)')}
          ${macroRow('蛋白质', eatenProtein, totals.protein, 'g', 'var(--good)')}
          ${macroRow('碳水', eatenCarbs, totals.carbs, 'g', '#D97706')}
          ${macroRow('脂肪', eatenFat, totals.fat, 'g', '#7C3AED')}
        </div>
      </div>

      ${waterCardHtml}
    </div>

    <div class="meals-grid">
      ${mealsHtml}
    </div>
  `;
}

function renderWeekOverview(today) {
  const cycleStart = currentCycleStartDate(today);

  const cards = [1, 2, 3, 4, 5, 6, 7].map((cycleDay) => {
    const plan = WEEK_MEALS[cycleDay];
    const totals = dayTotals(cycleDay);
    const dKey = shiftDate(cycleStart, cycleDay - 1);
    const isTod = dKey === today;
    const isLaunch = dKey === DIET_START_DATE;

    return `
      <article class="card week-day-card ${isTod ? 'is-today' : ''}">
        <div class="week-day-head">
          <div>
            <span class="week-day-name">第 ${cycleDay} 天 · ${weekdayCN(dKey)} <small class="muted num">${shortDate(dKey)}</small></span>
            ${isTod ? '<span class="pill-soft" style="margin-left:6px">今天</span>' : isLaunch ? '<span class="pill-soft" style="margin-left:6px">首日</span>' : ''}
            <div class="muted small">${esc(plan.theme)}</div>
          </div>
          <div class="week-day-kcal num">
            <strong>${totals.kcal}</strong><span>kcal · 蛋白 ${totals.protein}g</span>
          </div>
        </div>
        <div class="week-meal-list">
          ${MEAL_SLOTS.map((slot) => {
            const m = plan.meals[slot.id];
            return `
              <div class="week-meal-row">
                <span class="week-meal-lbl">${slot.label.replace('下午', '')}</span>
                <span class="week-meal-txt">${esc(m.title)}</span>
                <span class="muted small num">${m.protein}g</span>
              </div>`;
          }).join('')}
        </div>
        <div class="week-day-foot">
          <button class="btn ghost sm full" data-open-diet-day="${dKey}">查看 ${shortDate(dKey)} 详细份量与做法 →</button>
        </div>
      </article>`;
  }).join('');

  return `
    <div class="card info-strip" style="margin-bottom:16px">
      <div>
        <strong>排期节奏：${shortDate(SHOPPING_PREP_DATE)} 周二横琴采购 → ${shortDate(DIET_START_DATE)} 周三开跑第 1 天</strong>
        <div class="muted small">每轮 7 天（周三～下周二）：前 3 天先吃绿叶菜，后 4 天吃耐放菜，采购完分袋腌肉几乎零浪费。</div>
      </div>
      <a class="btn primary sm" href="#/diet/shop">${icon('cart', { size: 14 })} 去采购清单</a>
    </div>
    <div class="week-grid">${cards}</div>
  `;
}

function renderShoppingList(store, itemsAll) {
  const totalCount = itemsAll.length;
  const doneCount = itemsAll.filter((it) => store.isShopChecked(it.id)).length;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  const zones = [
    {
      id: 'hengqin',
      title: '横琴超市采购',
      sub: '干货 / 主食 / 低卡调味（耐放、过关安全、选择多）',
      badge: '横琴',
    },
    {
      id: 'macau',
      title: '澳门本地超市采购',
      sub: '来来 / 新苗 / 百佳 / 泰丰 · 生鲜肉蛋奶菜（避免过关查扣风险）',
      badge: '澳门',
    },
  ];

  const renderZone = (z) => {
    if (shopZoneFilter !== 'all' && shopZoneFilter !== z.id) return '';
    let list = itemsAll.filter((it) => it.zone === z.id);
    const zTotal = list.length;
    const zDone = list.filter((it) => store.isShopChecked(it.id)).length;
    if (shopOnlyUnchecked) list = list.filter((it) => !store.isShopChecked(it.id));

    // 按类别分组
    const groups = new Map();
    for (const it of list) {
      if (!groups.has(it.cat)) groups.set(it.cat, []);
      groups.get(it.cat).push(it);
    }

    const groupsHtml = groups.size
      ? [...groups.entries()].map(([cat, arr]) => `
        <div class="shop-cat">
          <div class="shop-cat-title">${esc(cat)}</div>
          <div class="shop-items">
            ${arr.map((it) => {
              const checked = store.isShopChecked(it.id);
              return `
                <div class="shop-row ${checked ? 'checked' : ''}">
                  <button class="todo-check shop-check" data-shop-toggle="${it.id}" aria-label="勾选 ${esc(it.name)}">${checked ? '✓' : ''}</button>
                  <div class="shop-main" data-shop-toggle="${it.id}">
                    <div class="shop-line">
                      <span class="shop-name">${esc(it.name)}</span>
                      ${it.qty ? `<span class="shop-qty num">${esc(it.qty)}</span>` : ''}
                    </div>
                    ${it.note ? `<div class="shop-note">${esc(it.note)}</div>` : ''}
                  </div>
                  ${it.isCustom ? `<button class="icon-btn del" data-shop-del="${it.id}" aria-label="删除">${icon('x', { size: 14 })}</button>` : ''}
                </div>`;
            }).join('')}
          </div>
        </div>`).join('')
      : `<div class="todo-empty">${zDone === zTotal ? '这一区已全部买齐！' : '当前筛选下没有待买项'}</div>`;

    return `
      <div class="card shop-zone-card">
        <div class="shop-zone-head">
          <div>
            <div class="shop-zone-title">
              <span class="zone-pill ${z.id}">${z.badge}</span>
              <h2>${z.title}</h2>
            </div>
            <div class="muted small">${z.sub}</div>
          </div>
          <span class="pill-soft num">${zDone} / ${zTotal}</span>
        </div>
        ${groupsHtml}
      </div>`;
  };

  return `
    <div class="customs-alert">
      ${icon('alert', { size: 17 })}
      <div>
        <strong>横琴过关提醒：</strong>普通旅客<strong>严禁无证携带生肉、熟肉（含真空即食鸡胸）、新鲜带壳鸡蛋、鲜叶菜</strong>入境澳门，单日自用食品总重勿超 5kg。下方已帮你自动分好「横琴买」和「澳门本地买」。
      </div>
    </div>

    <div class="card shop-toolbar">
      <div class="shop-toolbar-top">
        <div class="date-nav-group">
          <button class="chip ${shopZoneFilter === 'all' ? 'active' : ''}" data-shop-zone="all">全部 (${totalCount})</button>
          <button class="chip ${shopZoneFilter === 'hengqin' ? 'active' : ''}" data-shop-zone="hengqin">横琴超市</button>
          <button class="chip ${shopZoneFilter === 'macau' ? 'active' : ''}" data-shop-zone="macau">澳门超市</button>
          <button class="chip ${shopOnlyUnchecked ? 'active' : ''}" id="btn-shop-unchecked">仅看未买</button>
        </div>
        <div class="date-nav-group">
          <button class="btn ghost sm" id="btn-copy-shop">${icon('copy', { size: 14 })} 复制未买清单</button>
          <button class="btn subtle sm" id="btn-reset-shop">${icon('refresh', { size: 14 })} 新一轮采购</button>
        </div>
      </div>
      <div class="mini-prog">
        <div class="mini-prog-bar"><div style="width:${pct}%;background:var(--good)"></div></div>
        <span class="num">采购进度 ${doneCount}/${totalCount} (${pct}%)</span>
      </div>

      <form class="todo-form shop-add-form" id="shop-add-form">
        <input type="text" name="name" placeholder="临时补货（如：黑咖啡、香蕉、洗洁精）…" autocomplete="off" required />
        <input type="text" name="qty" placeholder="份量（如 1 盒）" class="shop-qty-input" autocomplete="off" />
        <select name="zone" aria-label="采购区域">
          <option value="macau">澳门超市</option>
          <option value="hengqin">横琴超市</option>
        </select>
        <button type="submit" class="btn primary sm">加入清单</button>
      </form>
    </div>

    <div class="shop-zones-grid">
      ${zones.map(renderZone).join('')}
    </div>
  `;
}

function renderKitchenTips() {
  return `
    <div class="card target-card">
      <div class="sec-head" style="margin-bottom:10px">
        <h2>${icon('activity', { size: 16 })} 个人每日营养基准（175cm · 75kg · 泡芙型塑形）</h2>
        <span class="pill-soft">${esc(DIET_PROFILE.goalLabel)}</span>
      </div>
      <div class="stats-grid">
        <div class="stat-tile">
          <div class="stat-num num">${DIET_PROFILE.kcalTarget[0]}–${DIET_PROFILE.kcalTarget[1]}</div>
          <div class="muted small">每日热量 (kcal)</div>
        </div>
        <div class="stat-tile">
          <div class="stat-num num">130–145<span>g</span></div>
          <div class="muted small">蛋白质（保肌核心）</div>
        </div>
        <div class="stat-tile">
          <div class="stat-num num">170–190<span>g</span></div>
          <div class="muted small">优质复合碳水</div>
        </div>
        <div class="stat-tile">
          <div class="stat-num num">45–55<span>g</span></div>
          <div class="muted small">优质脂肪（控油不戒油）</div>
        </div>
      </div>
      <p class="muted small" style="margin:12px 0 0">忌口设置：${esc(DIET_PROFILE.allergyNote)}。如对所有水产鱼类也不耐受，将食谱中的巴沙鱼柳等量替换为去皮鸡腿肉或猪里脊即可。</p>
    </div>

    <div class="tips-grid">
      ${KITCHEN_RULES.map((r, i) => `
        <article class="card tip-card">
          <div class="tip-num num">0${i + 1}</div>
          <h3>${esc(r.title)}</h3>
          <p>${esc(r.body)}</p>
        </article>`).join('')}
    </div>
  `;
}

function bindDietEvents(container, { store, tab, today }) {
  const rerender = () => renderDiet(container, { store, subTab: tab });

  container.querySelectorAll('[data-diet-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDate = btn.dataset.dietDay;
      editingNoteKey = null;
      rerender();
    });
  });

  container.querySelectorAll('[data-open-diet-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDate = btn.dataset.openDietDay;
      location.hash = '#/diet';
    });
  });

  container.querySelectorAll('[data-toggle-meal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const done = store.toggleMeal(activeDate, btn.dataset.toggleMeal);
      if (done) {
        const r = btn.getBoundingClientRect();
        sparkle(r.left + r.width / 2, r.top + r.height / 2, '#15803D', 10);
        toast('本餐已打卡');
      }
      rerender();
    });
  });

  container.querySelectorAll('[data-add-water]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = store.addWater(activeDate, Number(btn.dataset.addWater));
      if (next === DIET_PROFILE.waterCupsGoal) {
        const r = btn.getBoundingClientRect();
        sparkle(r.left + r.width / 2, r.top, '#2563EB', 12);
        toast('今日饮水已达标！');
      }
      rerender();
    });
  });

  container.querySelectorAll('[data-set-water]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.setWater);
      const cur = store.getWater(activeDate);
      store.addWater(activeDate, target - cur);
      rerender();
    });
  });

  container.querySelectorAll('[data-edit-meal-note]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = `${activeDate}:${btn.dataset.editMealNote}`;
      editingNoteKey = editingNoteKey === key ? null : key;
      rerender();
    });
  });

  container.querySelector('[data-cancel-meal-note]')?.addEventListener('click', () => {
    editingNoteKey = null;
    rerender();
  });

  container.querySelectorAll('[data-save-meal-note]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      store.saveMealNote(activeDate, form.dataset.saveMealNote, fd.get('note'));
      editingNoteKey = null;
      toast('已保存餐食备注');
      rerender();
    });
  });

  // 采购清单事件
  container.querySelectorAll('[data-shop-zone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      shopZoneFilter = btn.dataset.shopZone;
      rerender();
    });
  });

  container.querySelector('#btn-shop-unchecked')?.addEventListener('click', () => {
    shopOnlyUnchecked = !shopOnlyUnchecked;
    rerender();
  });

  container.querySelectorAll('[data-shop-toggle]').forEach((el) => {
    el.addEventListener('click', () => {
      store.toggleShopItem(el.dataset.shopToggle);
      rerender();
    });
  });

  container.querySelectorAll('[data-shop-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteShopItem(btn.dataset.shopDel);
      toast('已删除自定义采购项');
      rerender();
    });
  });

  container.querySelector('#shop-add-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (store.addShopItem({ name: fd.get('name'), qty: fd.get('qty'), zone: fd.get('zone') })) {
      toast('已加入采购清单');
      rerender();
    }
  });

  container.querySelector('#btn-reset-shop')?.addEventListener('click', () => {
    if (!confirm('要清空所有采购勾选，开始新一轮采购吗？')) return;
    store.resetShopChecked();
    toast('已重置采购勾选');
    rerender();
  });

  container.querySelector('#btn-copy-shop')?.addEventListener('click', async () => {
    const items = allShoppingItems(store).filter((it) => !store.isShopChecked(it.id));
    if (!items.length) { toast('所有清单项都已买齐啦'); return; }
    const hq = items.filter((x) => x.zone === 'hengqin');
    const mo = items.filter((x) => x.zone === 'macau');
    const lines = [`【本周采购清单 · ${today}】`];
    if (hq.length) {
      lines.push('', '▶ 横琴超市（干货/主食/调料）：');
      hq.forEach((x) => lines.push(`- ${x.name}${x.qty ? ' × ' + x.qty : ''}`));
    }
    if (mo.length) {
      lines.push('', '▶ 澳门超市（生鲜肉蛋奶菜）：');
      mo.forEach((x) => lines.push(`- ${x.name}${x.qty ? ' × ' + x.qty : ''}`));
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      toast(`已复制 ${items.length} 项未买清单`);
    } catch {
      toast('剪贴板不可用，请手动查看勾选');
    }
  });
}
