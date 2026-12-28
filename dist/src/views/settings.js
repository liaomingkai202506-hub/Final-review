// 「统计与设置」视图：56 天学习热力图 + 4 套纸感主题皮肤 + 习惯管理 + iPad 离线与备份。
import { esc, toast, THEMES } from '../ui.js';
import { dateKey } from '../dates.js';
import { heatmapDays, habitStreak } from '../quiz.js';
import { icon } from '../icons.js';

export function renderSettings(container, { data, store, applyTheme }) {
  const st = store.get();
  const today = dateKey();
  const totalChecks = data.docs.reduce((n, d) => n + d.checks.length, 0);
  const doneChecks = Object.keys(st.checks).length;
  const studiedCards = Object.keys(st.cards).length;
  const totalMins = st.pomodoro.totalMinutes || 0;
  const heat = heatmapDays(st.activity, today, 56);
  const activeDays = heat.filter((c) => c.score > 0).length;

  container.innerHTML = `
    <section class="page settings-page">
      <div class="page-head">
        <div>
          <div class="page-kicker">STATS &amp; PREFERENCES</div>
          <h1>学习统计与设置</h1>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-tile">
          <div class="stat-num">${doneChecks}<span>/${totalChecks}</span></div>
          <div class="muted small">已勾知识点</div>
        </div>
        <div class="stat-tile">
          <div class="stat-num">${studiedCards}<span>/${data.cards.length}</span></div>
          <div class="muted small">已刷复习卡</div>
        </div>
        <div class="stat-tile">
          <div class="stat-num">${totalMins}<span>m</span></div>
          <div class="muted small">累计专注</div>
        </div>
        <div class="stat-tile">
          <div class="stat-num">${activeDays}<span> 天</span></div>
          <div class="muted small">近 8 周活跃</div>
        </div>
      </div>

      <div class="card settings-card">
        <div class="sec-head" style="margin:0">
          <h2>${icon('flame', { size: 16 })} 近 8 周学习热力图</h2>
          <span class="muted small">勾选清单、刷卡、速测、专注均会点亮格子</span>
        </div>
        <div class="heatmap-grid">
          ${heat.map((c) => `<span class="heat-cell lv-${c.level}" title="${c.date} · 活跃分 ${c.score}"></span>`).join('')}
        </div>
        <div class="heatmap-legend">
          <span>少</span>
          <i style="background:var(--heat-0)"></i>
          <i style="background:var(--heat-1)"></i>
          <i style="background:var(--heat-2)"></i>
          <i style="background:var(--heat-3)"></i>
          <i style="background:var(--heat-4)"></i>
          <span>多</span>
        </div>
      </div>

      <div class="card settings-card">
        <h2>主题纸张与阅读字号</h2>
        <div class="theme-grid">
          ${THEMES.map((t) => `
            <button class="theme-tile ${st.prefs.theme === t.id ? 'active' : ''}" data-pick-theme="${t.id}">
              <div class="theme-swatch" style="background:${t.bg}"><i style="background:${t.accent}"></i></div>
              <strong>${t.name}</strong>
              <span>${t.desc}</span>
            </button>`).join('')}
        </div>

        <div class="setting-row" style="padding-top:6px;border-top:1px solid var(--border)">
          <div>
            <strong>讲义字号</strong>
            <div class="muted small">阅读器与考前急救页的默认文字大小</div>
          </div>
          <div class="seg">
            ${[['sm', '紧凑'], ['md', '舒适'], ['lg', '大字']].map(([k, lbl]) => `
              <button class="${st.prefs.fontSize === k ? 'active' : ''}" data-font="${k}">${lbl}</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="card settings-card">
        <h2>日常习惯管理</h2>
        <div class="todo-list">
          ${(st.habits || []).length ? st.habits.map((h) => `
            <div class="todo-row">
              <div class="todo-main">
                <span class="todo-title">${esc(h.title)}</span>
                <div class="todo-sub">
                  <span>${h.freq === 'weekday' ? '工作日重复' : '每天重复'}</span>
                  <span>连续 ${habitStreak(h, today)} 天</span>
                </div>
              </div>
              <button class="icon-btn del" data-del-habit="${h.id}" aria-label="删除习惯">${icon('x', { size: 14 })}</button>
            </div>`).join('') : '<div class="todo-empty">暂无习惯，可在「今天」页随时添加</div>'}
        </div>
      </div>

      <div class="card settings-card">
        <h2>跨设备同步与进度备份</h2>
        <p class="muted small" style="margin:0">所有复习进度、错题本、笔记、每日食谱打卡、采购清单、运动槽位与体测记录均保存在设备本地。换电脑或 iPad 同步时，复制/导入一份 JSON 即可。</p>
        <div class="btn-row">
          <button class="btn primary sm" id="btn-export-file">${icon('download', { size: 14 })} 导出备份 (.json)</button>
          <button class="btn ghost sm" id="btn-copy-json">${icon('copy', { size: 14 })} 复制备份文本</button>
          <label class="btn ghost sm file-btn">
            ${icon('upload', { size: 14 })} 导入文件
            <input type="file" id="input-import-file" accept=".json,application/json" hidden />
          </label>
        </div>
        <details class="paste-import">
          <summary class="muted small" style="cursor:pointer">或直接粘贴备份文本导入（iPad 隔空复制更顺手）</summary>
          <textarea id="paste-json" rows="4" placeholder="在这里粘贴导出的 JSON…"></textarea>
          <button class="btn primary sm" id="btn-import-paste" style="margin-top:8px">导入粘贴的内容</button>
        </details>
      </div>

      <div class="card settings-card">
        <h2>在 iPad 上当离线 App 使用</h2>
        <ol class="ipad-steps">
          <li>在 iPad 的 <strong>Safari</strong> 打开本网址。</li>
          <li>点右上角 <strong>分享图标 →「添加到主屏幕」→「添加」</strong>。</li>
          <li>打开一次后，全部 ${data.docs.length} 份讲义、6 份考前急救页、352 张卡片与每日食谱采购清单都会离线缓存在本地，断网也能完整使用。</li>
        </ol>
      </div>

      <div class="card settings-card">
        <h2>数据管理</h2>
        <div class="btn-row">
          <button class="btn ghost sm" id="btn-reset-cards">仅重置翻卡与错题本</button>
          <button class="btn ghost sm danger" id="btn-reset-all">清空全部本地数据</button>
        </div>
        <div class="muted small">内容版本 ${esc(data.version)} · ${data.docs.length} 份讲义 · ${data.cards.length} 张卡片</div>
      </div>
    </section>
  `;

  container.querySelectorAll('[data-pick-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setPref({ theme: btn.dataset.pickTheme });
      applyTheme();
      renderSettings(container, { data, store, applyTheme });
    });
  });

  container.querySelectorAll('[data-font]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setPref({ fontSize: btn.dataset.font });
      renderSettings(container, { data, store, applyTheme });
      toast('已更新默认阅读字号');
    });
  });

  container.querySelectorAll('[data-del-habit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteHabit(btn.dataset.delHabit);
      toast('已删除该习惯');
      renderSettings(container, { data, store, applyTheme });
    });
  });

  container.querySelector('#btn-export-file')?.addEventListener('click', () => {
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `手账计划备份_${today}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('已下载进度备份文件');
  });

  container.querySelector('#btn-copy-json')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(store.exportJSON());
      toast('已复制到剪贴板');
    } catch {
      toast('复制失败，请使用「导出备份」');
    }
  });

  container.querySelector('#input-import-file')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      store.importJSON(await file.text());
      applyTheme();
      toast('进度导入成功');
      renderSettings(container, { data, store, applyTheme });
    } catch (err) {
      toast(`导入失败：${err.message}`);
    }
  });

  container.querySelector('#btn-import-paste')?.addEventListener('click', () => {
    const text = container.querySelector('#paste-json')?.value?.trim();
    if (!text) return;
    try {
      store.importJSON(text);
      applyTheme();
      toast('进度导入成功');
      renderSettings(container, { data, store, applyTheme });
    } catch (err) {
      toast(`导入失败：${err.message}`);
    }
  });

  container.querySelector('#btn-reset-cards')?.addEventListener('click', () => {
    if (!confirm('确定要清空复习卡排期与错题本吗？（讲义勾选、笔记和日常待办会保留）')) return;
    store.reset('cards');
    toast('已重置翻卡与错题本');
    renderSettings(container, { data, store, applyTheme });
  });

  container.querySelector('#btn-reset-all')?.addEventListener('click', () => {
    if (!confirm('确定要清空全部本地进度、笔记、习惯和日常待办吗？此操作无法撤销。')) return;
    store.reset('all');
    applyTheme();
    toast('已清空全部本地数据');
    renderSettings(container, { data, store, applyTheme });
  });
}
