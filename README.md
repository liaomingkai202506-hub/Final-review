# 期末冲刺 · 学习与日常计划网站

把 6 门期末课程的复习清单、精讲手册、英文模板、公式表、词卡和 12/25–1/8 抢分计划做成一个可以直接在上面学习的离线 PWA 网站，电脑和 iPad 都能用，考完也能直接当日常计划本继续用。

## 包含内容
- **6 门学科 / 14 份讲义**：商业传意、财务学原理、微观经济学、管理心理学、企业法律环境、管理会计
- **560 条可勾选清单项**（实时进度条 + 目录小节统计）
- **351 张复习卡**（基于 GitHub 开源 `ts-fsrs` FSRS-6 算法，含智能间隔 + 考前突击模式）
- **讲义阅读器**：聚焦今日单节模式、🫣 遮挡自测（点模糊词逐个揭晓）、KaTeX 公式、Mermaid 流程图、目录跳转
- **日常计划 + 日历 + 浮动番茄钟 + 深色模式 + JSON 进度导入导出**

## 怎么在电脑和 iPad 上用

### 方式一：家里同一 Wi-Fi 下直接打开（最快、完全私密）
1. 在本目录运行：
   ```bash
   npm start
   ```
2. 电脑浏览器打开 `http://localhost:4173`。
3. iPad 连同一 Wi-Fi，用 Safari 打开终端里打印的局域网地址（例如 `http://192.168.x.x:4173`）。
4. 在 iPad Safari 点右上角 **分享 → 添加到主屏幕**，以后点图标就像原生 App 一样打开。

### 方式二：Cloudflare Pages + 私有 GitHub 仓库（出门随时用 + 笔记不公开 + 自动更新）
1. 在 GitHub 新建一个 **Private（私有）** 仓库（不要勾选 README / .gitignore）。
2. 把本目录推到该私有仓库的 `main` 分支。
3. 打开 [Cloudflare Dashboard](https://dash.cloudflare.com/) → 左侧 **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，授权并选中刚才那个私有仓库。
4. 构建设置填两项即可：
   - **Build command（构建命令）**：留空
   - **Build output directory（输出目录）**：`dist`
5. 点 **Save and Deploy**，约 20 秒拿到永久 HTTPS 网址 `https://xxx.pages.dev`。
6. 用 iPad Safari 打开这个网址 → **分享 → 添加到主屏幕**。首次打开后 Service Worker 会把全部讲义、公式字体和复习卡缓存到 iPad 本地，断网也能用。

> **以后更新笔记**：本地跑 `npm run build` 更新 `dist/`，再 `git push`，Cloudflare 会在 20 秒内自动上线最新版。

## 后续更新讲义或计划
- 如果之后把《财务学原理》真实课件补进来并更新了复习清单，只需运行：
  ```bash
  npm run build
  ```
  就会重新生成讲义、复习卡与离线缓存版本号，刷新网页即可生效。
- 常用命令：
  - `npm run build`：从源 Markdown 重新构建网站内容与离线缓存
  - `npm test`：运行单元测试
  - `npm start`：启动本地/局域网访问服务
