# 期末复习网站 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** 做一个能直接在上面复习的静态 PWA：今日计划、日历、讲义阅读器、FSRS 复习卡。

**Architecture:** `tools/build-content.mjs` 读取 13 份源 md，输出 `content/docs/*.md`、`content/manifest.json`（文档、标题锚点、勾选项 ID）、`content/cards.json`、`content/plan.json`（已解析锚点的计划）。前端是 hash 路由的原生 ES modules，状态存在 localStorage，`sw.js` 负责离线缓存。

**Tech Stack:** Node 26（构建/测试，`node --test`）、marked、KaTeX、mermaid、ts-fsrs（复制到 `vendor/`）。

**Spec:** `docs/superpowers/specs/2026-12-16-final-review-site-design.md`

## Global Constraints
- 不用打包器；所有运行时文件都是静态的，相对路径（GitHub Pages 子路径也能用）。
- 中文界面；时区 Asia/Shanghai（按设备本地时间）。
- 勾选项 ID = `docId:` + 规范化文本 + 同文本出现序号 的哈希，重新构建后保持稳定。
- iPad Safari 15+ 能用。

## Review Focus
- 12/25 之前打开：今天页面显示倒计时 + 第一个任务预告，不能是空白页。
- 考试结束后的日期（1/9 起）：显示"全部考完"状态。
- 同一个标题文本在一份文档里出现两次：锚点要唯一（加 -2 后缀）。
- 讲义里的 `$...$` 公式、mermaid、GitHub alert（`> [!NOTE]`）都要正常渲染。
- localStorage 数据损坏或版本变化：回退到默认状态，不能白屏。

---

### Task 1: 内容构建脚本
**Files:** Create `tools/sources.mjs`、`tools/lib.mjs`、`tools/build-content.mjs`、`tests/lib.test.mjs`
**Produces:**
- `slugify(text, used:Set) -> string`（唯一锚点）
- `parseHeadings(md) -> [{level, text, slug, line}]`
- `checkboxIds(docId, md) -> [{id, text, line}]`
- `extractCards(docId, md, sectionMatchers) -> [{id, docId, front, back}]`（表格行与 `**A**（B）：C` / `` `A`（B） `` 列表项）
- `resolvePlan(plan, manifest) -> plan`（找不到标题就抛错）
- [ ] 先写测试：slug 去重、勾选项 ID 稳定、表格行抽卡、列表项抽卡、计划解析失败时抛错
- [ ] 实现，跑 `node --test` 全部通过
- [ ] 跑 `node tools/build-content.mjs`，检查每门课的卡片数量 > 0（商业传意除外）

### Task 2: 复习计划数据
**Files:** Create `tools/plan.mjs`（16 天的计划 + 6 场考试，每个任务带 `refs: [{doc, heading}]`）
- [ ] 构建通过，所有引用都能解析

### Task 3: 前端外壳 + 状态 + 路由
**Files:** `index.html`、`styles/app.css`、`src/main.js`、`src/store.js`、`src/router.js`、`src/dates.js`、`tests/dates.test.mjs`
**Produces:** `store.get()/set(patch)/toggleCheck(id)`、`dates.sessionsOn(date)`、`dates.nextExam(now)`
- [ ] 测试：`sessionsOn('2026-12-25')`、`nextExam` 在 12/20、1/4 20:00、1/9 这几个时间点的结果

### Task 4: 视图
`src/views/today.js`、`calendar.js`、`subjects.js`、`reader.js`、`cards.js`、`settings.js`，`src/components/pomodoro.js`
- [ ] 阅读器：marked + KaTeX + mermaid（懒加载），勾选项可点击且会保存，遮挡模式，目录
- [ ] 复习卡：ts-fsrs，四个评分按钮，突击模式

### Task 5: PWA
`manifest.webmanifest`、`sw.js`、图标
- [ ] 预缓存外壳 + 内容；版本号更新时缓存失效

### Task 6: 浏览器验证
- [ ] 用 iPad 横屏/竖屏视口检查每个页面，修好发现的问题
