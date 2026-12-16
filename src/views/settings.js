// 「设置与备份」视图：主题外观、学习统计、iPad 添加主屏幕指引、进度导入导出。
import { esc, toast } from '../ui.js';

export function renderSettings(container, { data, store, applyTheme }) {
  const st = store.get();
  const totalChecks = data.docs.reduce((n, d) => n + d.checks.length, 0);
  const doneChecks = Object.keys(st.checks).length;
  const studiedCards = Object.keys(st.cards).length;
  const totalMins = st.pomodoro.totalMinutes || 0;

  container.innerHTML = `
    <section class="page settings-page">
      <h1>⚙️ 设置与进度备份</h1>

      <div class="stats-grid">
        <div class="stat-tile glass">
          <div class="stat-num">${doneChecks}<span>/${totalChecks}</span></div>
          <div class="muted small">已勾选知识点</div>
        </div>
        <div class="stat-tile glass">
          <div class="stat-num">${studiedCards}<span>/${data.cards.length}</span></div>
          <div class="muted small">已刷过复习卡</div>
        </div>
        <div class="stat-tile glass">
          <div class="stat-num">${totalMins}<span> 分钟</span></div>
          <div class="muted small">累计番茄专注</div>
        </div>
        <div class="stat-tile glass">
          <div class="stat-num">${st.tasks.length}<span> 项</span></div>
          <div class="muted small">日常自定义待办</div>
        </div>
      </div>

      <div class="card glass settings-card">
        <h2>🎨 外观与阅读体验</h2>
        <div class="setting-row">
          <div>
            <strong>界面主题</strong>
            <div class="muted small">深色模式适合夜间在 iPad 上护眼复习</div>
          </div>
          <div class="seg-group">
            ${[['auto', '跟随系统'], ['light', '晨光浅色'], ['dark', '深夜护眼']].map(([k, lbl]) => `
              <button class="chip ${st.prefs.theme === k ? 'accent' : ''}" data-theme="${k}">${lbl}</button>`).join('')}
          </div>
        </div>

        <div class="setting-row">
          <div>
            <strong>讲义字号</strong>
            <div class="muted small">阅读器内的文字大小</div>
          </div>
          <div class="seg-group">
            ${[['sm', '紧凑'], ['md', '舒适'], ['lg', '大字']].map(([k, lbl]) => `
              <button class="chip ${st.prefs.fontSize === k ? 'accent' : ''}" data-font="${k}">${lbl}</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="card glass settings-card">
        <h2>📱 在 iPad 上当 App 离线使用</h2>
        <ol class="ipad-steps">
          <li>在 iPad 的 <strong>Safari 浏览器</strong>里打开本网站网址。</li>
          <li>点击右上角地址栏旁的 <strong>分享按钮（方框加向上箭头）</strong>。</li>
          <li>往下滑，选择 <strong>「添加到主屏幕」</strong> → 点右上角「添加」。</li>
          <li>之后直接点桌面图标即可全屏复习，<strong>断网也能看全部 6 科讲义和刷词卡</strong>。</li>
        </ol>
      </div>

      <div class="card glass settings-card">
        <h2>💾 跨设备同步与备份</h2>
        <p class="muted small">你的勾选进度、复习卡记忆曲线和日常待办保存在当前设备本地。如果需要在电脑和 iPad 之间同步，导出备份文件再导入即可。</p>
        <div class="btn-row">
          <button class="btn primary" id="btn-export-file">⬇ 导出备份文件 (.json)</button>
          <button class="btn ghost" id="btn-copy-json">📋 复制备份内容</button>
          <label class="btn ghost file-btn">
            ⬆ 导入备份文件
            <input type="file" id="input-import-file" accept=".json,application/json" hidden />
          </label>
        </div>
        <details class="paste-import">
          <summary class="muted small">或直接粘贴备份文本导入（iPad 隔空复制很方便）</summary>
          <textarea id="paste-json" rows="4" placeholder="在这里粘贴导出的 JSON 文本..."></textarea>
          <button class="btn primary sm" id="btn-import-paste" style="margin-top:8px">导入粘贴的内容</button>
        </details>
      </div>

      <div class="card glass settings-card danger-zone">
        <h2>🧹 重置数据</h2>
        <div class="btn-row">
          <button class="btn ghost" id="btn-reset-cards">仅重置复习卡记忆</button>
          <button class="btn ghost danger" id="btn-reset-all">清空全部本地进度</button>
        </div>
        <div class="muted small" style="margin-top:12px">内容构建版本：${esc(data.version)} · 共 ${data.docs.length} 份讲义 / ${data.cards.length} 张卡片</div>
      </div>
    </section>
  `;

  container.querySelectorAll('[data-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setPref({ theme: btn.dataset.theme });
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

  container.querySelector('#btn-export-file')?.addEventListener('click', () => {
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `期末复习进度_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('已下载进度备份文件');
  });

  container.querySelector('#btn-copy-json')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(store.exportJSON());
      toast('已复制到剪贴板，去另一台设备粘贴导入即可');
    } catch {
      toast('复制失败，请使用「导出备份文件」');
    }
  });

  container.querySelector('#input-import-file')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      store.importJSON(await file.text());
      applyTheme();
      toast('🎉 进度导入成功！');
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
      toast('🎉 进度导入成功！');
      renderSettings(container, { data, store, applyTheme });
    } catch (err) {
      toast(`导入失败：${err.message}`);
    }
  });

  container.querySelector('#btn-reset-cards')?.addEventListener('click', () => {
    if (!confirm('确定要清空所有复习卡的记忆排期吗？（清单勾选和日常待办会保留）')) return;
    store.reset('cards');
    toast('已重置复习卡记忆');
    renderSettings(container, { data, store, applyTheme });
  });

  container.querySelector('#btn-reset-all')?.addEventListener('click', () => {
    if (!confirm('确定要清空全部本地勾选进度、卡片和日常待办吗？此操作无法撤销。')) return;
    store.reset('all');
    applyTheme();
    toast('已清空全部本地进度');
    renderSettings(container, { data, store, applyTheme });
  });
}
