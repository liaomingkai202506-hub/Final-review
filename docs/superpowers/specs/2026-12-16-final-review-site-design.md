# 期末复习网站 设计

## 为什么做
6 门期末（12/31–1/8）。用户 12/25 才有空，每天只学 2–3 小时，偏临时抢分。手头只有课件，所以要**直接在网站上学**：网站里放复习内容本身，不只是打勾。主要在 iPad 上用，学的时候心情要好。以后想扩展成日常计划网站。

## 目标
- **今天**：按复习计划列出今天的任务，点开就进入对应的复习内容（渲染好的讲义片段 + 可勾选知识点）。
- **日历**：月视图，考试高亮，有倒计时，可以加自己的任务（为以后做日常计划留扩展）。
- **学科**：6 门课的全部讲义可以随时翻，有目录、勾选进度、"遮挡自测"（加粗的关键词先模糊，点一下才显示）。
- **复习卡**：从词卡、公式表、缩写、关键词、数字期限表里自动抽卡，用 FSRS 安排复习，另有"考前突击"随机刷。
- **番茄钟**、深色模式、导出/导入进度。
- iPad Safari 能"添加到主屏幕"，离线可用，横屏竖屏都适配。

## 不做
- 不做账号，不做云同步（进度存在各自设备的 localStorage 里，换设备用导出/导入）。
- 课件 PPT/PDF 原件不上网站（体积大、有版权问题），只放复习讲义。

## 方案
- A. Fork Super Productivity：清单、日历很强，但没有复习卡、没有讲义阅读，改造成本高。
- B. Fork Skola：只有卡片。
- **C（选这个）**：无构建步骤的静态站（原生 ES modules），直接引入 GitHub 上的成熟库：`ts-fsrs`（复习调度）、`marked`（Markdown）、`KaTeX`（公式）、`mermaid`（图）。用 Node 脚本把 13 份 md 源文件转换成网站内容。部署到 GitHub Pages。用户已同意。

## 内容来源（13 份）
| 学科 | docId | 来源 |
|---|---|---|
| 商业传意 | bc-checklist / bc-focus / bc-templates | `D:\codex学习\bcom009-reextract-2026-12-16\output\` study-checklist / final-review-focus-zh / answer-templates |
| 财务学原理 | fin-checklist | `D:\Antigravity学习\财务学原理\财务学原理_期末复习清单.md`（通用版，未对齐课件） |
| 微观经济学 | micro-guide / micro-formulas / micro-vocab | `D:\Antigravity学习\微观经济学\期末复习\` 3 份 |
| 管理心理学 | psy-checklist / psy-frameworks | 期末复习清单 + `.agents\skills\managerial-psychology-course\references\frameworks.md` |
| 企业法律环境 | law-checklist | `BCOM010_企业法律环境_期末复习清单.md` |
| 管理会计 | acc-checklist / acc-formulas / acc-exercises | brain 中的 managerial_accounting_review_checklist.md + skill references 两份 |

## 考试
商业传意 12/31 10–13；财务 1/4 19–22；微观 1/5 15–18；管理心理 1/6 15–18；企业法律 1/7 10–13；管理会计 1/8 10–13。

## 复习计划
即用户已确认的 12/25–1/8 表格。每个计划条目引用"文档 + 标题"，构建时解析成锚点，标题找不到就构建失败。

## 外观
柔和渐变背景 + 毛玻璃卡片；每门课一个主题色（商业传意珊瑚、财务琥珀、微观青绿、管理心理紫、企业法律蓝、管理会计绿）；系统字体（PingFang）；勾选有小动画；支持深色模式。iPad 横屏用侧边栏，竖屏用底部标签栏；触控区域 ≥ 44px。

## 留给实现者决定
动画细节、图标、具体配色数值、卡片抽取的边界情况处理。
