// 全局悬浮番茄钟：极简线性图标 + 温和提示音，切换页面不断时。
import { dateKey } from '../dates.js';
import { toast, sparkle } from '../ui.js';
import { icon } from '../icons.js';

function chime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + idx * 0.16 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.5);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.16);
      osc.stop(ctx.currentTime + idx * 0.16 + 0.55);
    });
  } catch { /* audio blocked */ }
}

export function mountPomodoro(rootEl, store) {
  let mode = 'focus';
  let durationSec = (store.get().prefs.focusMin || 25) * 60;
  let remaining = durationSec;
  let running = false;
  let open = false;
  let endAt = 0;
  let timerId = null;

  const fmt = (sec) => {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  };

  const stopTick = () => {
    if (timerId) clearInterval(timerId);
    timerId = null;
    running = false;
  };

  const finish = () => {
    stopTick();
    chime();
    if (mode === 'focus') {
      const mins = Math.round(durationSec / 60);
      store.addFocusMinutes(dateKey(), mins);
      toast(`完成 ${mins} 分钟专注，休息一下`);
      sparkle(window.innerWidth - 60, window.innerHeight - 90, '#2D6A4F', 14);
      setMode('break', store.get().prefs.breakMin || 5);
    } else {
      toast('休息结束，可以开启下一轮专注');
      setMode('focus', store.get().prefs.focusMin || 25);
    }
    render();
  };

  const tick = () => {
    remaining = Math.max(0, (endAt - Date.now()) / 1000);
    if (remaining <= 0) { finish(); return; }
    updateDigits();
  };

  const toggleRun = () => {
    if (running) {
      remaining = Math.max(0, (endAt - Date.now()) / 1000);
      stopTick();
    } else {
      if (remaining <= 0) remaining = durationSec;
      endAt = Date.now() + remaining * 1000;
      running = true;
      timerId = setInterval(tick, 250);
    }
    render();
  };

  const setMode = (nextMode, mins) => {
    stopTick();
    mode = nextMode;
    durationSec = mins * 60;
    remaining = durationSec;
    render();
  };

  const updateDigits = () => {
    const t = fmt(remaining);
    rootEl.querySelectorAll('[data-pomo-time]').forEach((el) => { el.textContent = t; });
    const pct = durationSec ? ((durationSec - remaining) / durationSec) * 100 : 0;
    const bar = rootEl.querySelector('.pomo-bar-fill');
    if (bar) bar.style.width = `${pct.toFixed(1)}%`;
  };

  const render = () => {
    const todayMins = store.get().pomodoro.byDate[dateKey()] || 0;
    const pct = durationSec ? ((durationSec - remaining) / durationSec) * 100 : 0;
    rootEl.innerHTML = `
      <div class="pomo-wrap ${open ? 'open' : ''} ${running ? 'running' : ''}">
        <div class="pomo-panel surface">
          <div class="pomo-head">
            <span class="pomo-badge ${mode}">${icon('clock', { size: 15 })} ${mode === 'focus' ? '专注计时' : '短暂休息'}</span>
            <button class="icon-btn sm" data-act="close" aria-label="收起">${icon('x', { size: 15 })}</button>
          </div>
          <div class="pomo-clock" data-pomo-time>${fmt(remaining)}</div>
          <div class="pomo-bar"><div class="pomo-bar-fill" style="width:${pct.toFixed(1)}%"></div></div>
          <div class="pomo-presets">
            <button class="chip ${mode === 'focus' && durationSec === 1500 ? 'active' : ''}" data-preset="focus:25">25m</button>
            <button class="chip ${mode === 'focus' && durationSec === 2700 ? 'active' : ''}" data-preset="focus:45">45m</button>
            <button class="chip ${mode === 'focus' && durationSec === 900 ? 'active' : ''}" data-preset="focus:15">15m</button>
            <button class="chip ${mode === 'break' && durationSec === 300 ? 'active' : ''}" data-preset="break:5">休5m</button>
          </div>
          <div class="pomo-actions">
            <button class="btn primary" data-act="toggle">${running ? '暂停' : '开始专注'}</button>
            <button class="btn ghost" data-act="reset">重置</button>
          </div>
          <div class="pomo-foot">今日已专注 <strong>${todayMins}</strong> 分钟</div>
        </div>
        <button class="pomo-fab surface" data-act="open" aria-label="专注计时器">
          <span class="pomo-dot"></span>
          ${icon('clock', { size: 16 })}
          <span class="pomo-fab-time" data-pomo-time>${running ? fmt(remaining) : '计时'}</span>
        </button>
      </div>
    `;
  };

  rootEl.addEventListener('click', (e) => {
    const presetBtn = e.target.closest('[data-preset]');
    if (presetBtn) {
      const [m, mins] = presetBtn.dataset.preset.split(':');
      setMode(m, Number(mins));
      return;
    }
    const actBtn = e.target.closest('[data-act]');
    if (!actBtn) return;
    const act = actBtn.dataset.act;
    if (act === 'open') { open = !open; render(); }
    else if (act === 'close') { open = false; render(); }
    else if (act === 'toggle') toggleRun();
    else if (act === 'reset') setMode(mode, Math.round(durationSec / 60));
  });

  render();
  return { open: () => { open = true; render(); } };
}
