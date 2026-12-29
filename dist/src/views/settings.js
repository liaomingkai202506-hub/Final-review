// 「统计与设置」视图：56 天学习热力图 + 4 套纸感主题皮肤 + 习惯管理 + iPad 离线与备份。
import { esc, toast, THEMES } from '../ui.js';
import { dateKey } from '../dates.js';
import { heatmapDays, habitStreak } from '../quiz.js';
import { icon } from '../icons.js';
import { TOKEN_CREATE_URL } from '../sync.js';

function formatSyncTime(iso) {
  if (!iso) return '尚未同步';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '刚刚';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  const day = `${d.getMonth() + 1}/${d.getDate()}`;
  return `${day} ${hh}:${mm}:${ss}`;
}

export function renderSettings(container, { data, store, applyTheme, sync = null }) {
  const st = store.get();
  const today = dateKey();
  const syncSt = sync ? sync.getStatus() : { configured: false, status: 'off' };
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

      <div class="card settings-card sync-card" id="sync-live-status">
        <div class="sec-head" style="margin:0">
          <h2>${icon('cloud', { size: 16 })} 多设备自动云同步（GitHub 私密 Gist）</h2>
          <span class="pill-soft sync-pill-${syncSt.configured ? (syncSt.status === 'error' ? 'error' : 'ok') : 'off'}">
            ${syncSt.configured ? (syncSt.status === 'syncing' ? '同步中…' : syncSt.status === 'error' ? '离线 / 需重试' : `已连接 @${esc(syncSt.owner || 'GitHub')}`) : '未开启'}
          </span>
        </div>

        ${syncSt.configured ? `
          <div class="sync-status-box">
            <div class="sync-status-row">
              <span><strong>自动双向同步已开启</strong>（任意修改 2.5 秒后自动上传，切换设备打开即自动拉取）</span>
            </div>
            <div class="muted small num">
              上次同步：${formatSyncTime(syncSt.lastSyncedAt)}
              ${syncSt.dirty ? ' · 有本地改动待上传' : ''}
            </div>
            ${syncSt.error ? `<div class="sync-err">${icon('alert', { size: 14 })} <span>${esc(syncSt.error)}</span></div>` : ''}
          </div>
          <div class="btn-row">
            <button type="button" class="btn primary sm" id="btn-sync-now" ${syncSt.status === 'syncing' ? 'disabled' : ''}>
              ${icon('refresh', { size: 14 })} ${syncSt.status === 'syncing' ? '同步中…' : '立即同步'}
            </button>
            <button type="button" class="btn ghost sm" id="btn-copy-pair">
              ${icon('key', { size: 14 })} 复制配对口令（给手机/iPad）
            </button>
            <a class="btn subtle sm" href="https://gist.github.com/${encodeURIComponent(syncSt.gistId)}" target="_blank" rel="noopener noreferrer">
              ${icon('external', { size: 13 })} 查看私密 Gist
            </a>
            <button type="button" class="btn ghost sm danger" id="btn-sync-disconnect">断开同步</button>
          </div>
          <p class="muted small" style="margin:0">在手机或 iPad 上打开本网站 → 进入「设置」→ 粘贴刚复制的「配对口令」（或同一个 GitHub Token）即可一键自动同步，Token 仅存在你的设备本地。</p>
        ` : `
          <p class="muted small" style="margin:0;line-height:1.6">
            用你现有的 GitHub 账号免费开启 <strong>电脑 / iPad / 手机 自动云同步</strong>：数据存放在你账号下仅自己可见的<strong>私密 Gist</strong>，勾选采购清单、打卡食谱、复习进度和体重记录都会自动同步；断网照常本地记，联网后自动合并补传。
          </p>
          <ol class="sync-steps">
            <li>点下方按钮前往 GitHub（已预填名称并勾选 <code>gist</code> 权限），拉到页面底部点绿色 <strong>Generate token</strong> 并复制。</li>
            <li>粘贴到下方输入框点「连接并开启同步」——首次会自动建私密 Gist；第 2、3 台设备粘贴同一个 Token 或「配对口令」即可自动关联。</li>
          </ol>
          <div class="btn-row">
            <a class="btn ghost sm" href="${TOKEN_CREATE_URL}" target="_blank" rel="noopener noreferrer">
              ${icon('external', { size: 14 })} 1. 去 GitHub 生成 Token（已预选 gist）
            </a>
          </div>
          <form class="sync-form" id="sync-connect-form">
            <input type="password" name="cred" placeholder="2. 粘贴 GitHub Token（ghp_...）或设备配对口令（FRSYNC1:...）" autocomplete="off" required />
            <button type="submit" class="btn primary sm" id="btn-sync-connect">${icon('cloud', { size: 14 })} 连接并开启同步</button>
          </form>
          ${syncSt.error ? `<div class="sync-err">${icon('alert', { size: 14 })} <span>${esc(syncSt.error)}</span></div>` : ''}
        `}
      </div>

      <div class="card settings-card">
        <h2>手动导出与进度备份</h2>
        <p class="muted small" style="margin:0">即使不开云同步，也可以随时导出 JSON 文件留档（备份不含你的 GitHub Token，可放心保存）。</p>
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

  container.querySelector('#sync-connect-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!sync) return;
    const fd = new FormData(e.target);
    const cred = String(fd.get('cred') || '').trim();
    const btn = container.querySelector('#btn-sync-connect');
    if (btn) { btn.disabled = true; btn.textContent = '连接中…'; }
    try {
      const res = await sync.connect(cred);
      applyTheme();
      const msg = res.action === 'created'
        ? '已创建私密 Gist 并上传本机进度！'
        : res.action === 'pulled'
          ? '已连接并拉取云端最新进度！'
          : '已连接并合并云端与本机进度！';
      toast(msg);
      renderSettings(container, { data, store, applyTheme, sync });
    } catch (err) {
      toast(err.message || '连接失败');
      renderSettings(container, { data, store, applyTheme, sync });
    }
  });

  container.querySelector('#btn-sync-now')?.addEventListener('click', async () => {
    if (!sync) return;
    const res = await sync.syncNow();
    if (res.action === 'error') toast(res.error || '同步失败');
    else if (res.action === 'pulled') toast('已拉取云端最新进度');
    else if (res.action === 'merged') toast('已合并双端进度并上传');
    else if (res.action === 'pushed') toast('已上传最新进度到云端');
    else toast('云端已是最新，无需同步');
    renderSettings(container, { data, store, applyTheme, sync });
  });

  container.querySelector('#btn-copy-pair')?.addEventListener('click', async () => {
    if (!sync) return;
    const code = sync.getPairCode();
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      toast('已复制配对口令，去手机或 iPad 设置页粘贴即可');
    } catch {
      prompt('请手动复制以下配对口令到另一台设备：', code);
    }
  });

  container.querySelector('#btn-sync-disconnect')?.addEventListener('click', () => {
    if (!sync) return;
    if (!confirm('确定要断开本机的云同步连接吗？（本机进度和云端私密 Gist 都会保留，随时可重连）')) return;
    sync.disconnect();
    toast('已断开本机云同步');
    renderSettings(container, { data, store, applyTheme, sync });
  });

  container.querySelectorAll('[data-pick-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setPref({ theme: btn.dataset.pickTheme });
      applyTheme();
      renderSettings(container, { data, store, applyTheme, sync });
    });
  });

  container.querySelectorAll('[data-font]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setPref({ fontSize: btn.dataset.font });
      renderSettings(container, { data, store, applyTheme, sync });
      toast('已更新默认阅读字号');
    });
  });

  container.querySelectorAll('[data-del-habit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteHabit(btn.dataset.delHabit);
      toast('已删除该习惯');
      renderSettings(container, { data, store, applyTheme, sync });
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
      renderSettings(container, { data, store, applyTheme, sync });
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
      renderSettings(container, { data, store, applyTheme, sync });
    } catch (err) {
      toast(`导入失败：${err.message}`);
    }
  });

  container.querySelector('#btn-reset-cards')?.addEventListener('click', () => {
    if (!confirm('确定要清空复习卡排期与错题本吗？（讲义勾选、笔记和日常待办会保留）')) return;
    store.reset('cards');
    toast('已重置翻卡与错题本');
    renderSettings(container, { data, store, applyTheme, sync });
  });

  container.querySelector('#btn-reset-all')?.addEventListener('click', () => {
    if (!confirm('确定要清空全部本地进度、笔记、习惯和日常待办吗？此操作无法撤销。')) return;
    store.reset('all');
    applyTheme();
    toast('已清空全部本地数据');
    renderSettings(container, { data, store, applyTheme, sync });
  });
}
