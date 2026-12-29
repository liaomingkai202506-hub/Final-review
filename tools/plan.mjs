// 复习计划（优先直达「白话精讲与范文」，再配勾选清单巩固）
const S = (id, date, subject, title, minutes, refs, extra = {}) => ({ id, date, subject, title, minutes, refs, kind: 'study', ...extra });

export const plan = [
  S('bc1', '2026-12-25', 'bc', '3 道案例分析题：吃透精讲并背熟英文模板', 150, [
    { doc: 'bc-focus', heading: '三、案例分析与应用' },
    { doc: 'bc-templates', heading: '二、3 道案例分析' },
    { doc: 'bc-checklist', heading: '第一优先级' },
  ], { tip: '案例题占 30 分，3 抽 2 必答。先读白话精讲搞懂怎么写，再直接背英文模板，最后勾清单检查。' }),

  S('bc2', '2026-12-26', 'bc', '10 道简答题挑重点 + 背英文模板', 150, [
    { doc: 'bc-focus', heading: '3. 简答题核心评分红线' },
    { doc: 'bc-focus', heading: '二、简答题 10 大主题' },
    { doc: 'bc-templates', heading: '一、10 道简答题' },
    { doc: 'bc-checklist', heading: '第二优先级' },
  ], { tip: '先吃透 A 组 5 题（稳拿分），绝不只列 PPT 要点，要写成自己的解释与例子。' }),

  S('fin1', '2026-12-27', 'fin', '白话吃透 Ch05–08（年金 / 债券 / 股票 / NPV）', 150, [
    { doc: 'fin-guide', heading: '二、S 级抢分主战场' },
    { doc: 'fin-checklist', heading: 'Chapter 05' },
    { doc: 'fin-checklist', heading: 'Chapter 06' },
    { doc: 'fin-checklist', heading: 'Chapter 07' },
    { doc: 'fin-checklist', heading: 'Chapter 08' },
  ], { tip: '先读白话精讲把 4 章算题套路搞明白，点蓝色页码可随时弹出对应 PPT 原文要点。' }),

  S('acc1', '2026-12-28', 'acc', 'Ch18–23 成本核算主线 + 必背分录', 150, [
    { doc: 'acc-guide', heading: '二、核心概念与基础核算' },
    { doc: 'acc-guide', heading: '三、本量利、预算与差异分析' },
    { doc: 'acc-checklist', heading: 'A. 三大类核心会计分录' },
  ], { tip: '先看白话精讲搞懂分批/分步/CVP/差异口诀，再熟记三大类必背会计分录。' }),

  S('micro1', '2026-12-29', 'micro', '官方新范围 100 词雷达 + 期中后 54 词与 4 大必考模型', 150, [
    { doc: 'micro-vocab', heading: '一、命题重心雷达' },
    { doc: 'micro-vocab', heading: '二、S 级期中后核心 54 词' },
    { doc: 'micro-guide', heading: '二、绝对重点章节深度精讲' },
    { doc: 'micro-formulas', heading: '第二部分' },
  ], { tip: '老师已把 615 词砍到官方 100 词（期中后 54 词）！优先吃透 4 大模型：Ch.6–7 竞争/停产/限价 DWL、Ch.8 垄断与价格歧视（独占 4 词）、Ch.9 博弈矩阵与承诺、Ch.11 外部性与科斯定理。' }),

  S('bc3', '2026-12-30', 'bc', '选择题通览 + 考前自测终检', 150, [
    { doc: 'bc-focus', heading: '一、试卷结构' },
    { doc: 'bc-checklist', heading: '第三优先级' },
    { doc: 'bc-checklist', heading: '阶段四' },
    { doc: 'bc-checklist', heading: '阶段零' },
  ], { tip: '明天就考，今晚早点睡。阶段零的考务红线进考场前再过一遍。' }),

  { id: 'exam-bc', date: '2026-12-31', subject: 'bc', kind: 'exam', title: '商业传意 期末考试', start: '10:00', end: '13:00' },
  S('psy1', '2026-12-31', 'psy', '三层逻辑白话精讲 + 15 个高频缩写', 120, [
    { doc: 'psy-guide', heading: '一、全课程三层逻辑全景' },
    { doc: 'psy-guide', heading: '二、第一层：个体认知' },
    { doc: 'psy-checklist', heading: '三、15 个高频缩写' },
  ], { when: '下午', tip: '考完先休息一下。今天先看白话精讲把个体→群体→组织框架搭起来。' }),

  S('fin2', '2027-01-01', 'fin', 'Ch11 CAPM/CML + Ch02/03 现金流比率 + 10 大陷阱', 180, [
    { doc: 'fin-guide', heading: 'Chapter 11' },
    { doc: 'fin-guide', heading: '三、A 级保分板块' },
    { doc: 'fin-checklist', heading: '五、考场 10 大高频丢分陷阱' },
  ], { tip: 'Ch11 组合方差、CML 与 CAPM 是重点大题，刷完对照 10 大丢分陷阱逐条排雷。' }),

  S('law1', '2027-01-02', 'law', '多法域白话精讲 + 跨章对比速查表', 180, [
    { doc: 'law-guide', heading: '二、企业组织形式与澳门' },
    { doc: 'law-guide', heading: '三、合同法与国际货物买卖' },
    { doc: 'law-guide', heading: '四、侵权法' },
    { doc: 'law-checklist', heading: '二、高频跨章对比速查表' },
  ], { tip: '先读白话精讲理顺澳门法/中国法/美国法/CISG 区别，再刷跨章对比表（高频必背宝库）。' }),

  S('micro2', '2027-01-03', 'micro', '4 大长题实战 + 官方 100 词三轮速刷', 150, [
    { doc: 'micro-guide', heading: '四、三大题型考场实战' },
    { doc: 'micro-vocab', heading: '二、S 级期中后核心 54 词' },
    { doc: 'micro-vocab', heading: '三、A 级期中前基础 46 词' },
    { doc: 'micro-vocab', heading: '四、配合老师新空白表的高效三轮自测路径' },
  ], { tip: '长题 40 分，紧扣新 100 词锁定的 4 大主干模型。全部官方 100 词已同步进「翻卡与速测」，按三轮路径 40 分钟刷完。' }),

  S('fin3', '2027-01-04', 'fin', '公式 + 计算器按键速查 + 课件勘误终检', 120, [
    { doc: 'fin-checklist', heading: '三、核心公式' },
    { doc: 'fin-checklist', heading: '四、课件原版勘误提醒' },
    { doc: 'fin-checklist', heading: '第三轮' },
  ], { when: '白天', tip: '晚上 7 点考试。下午别学太晚，过完公式表和 TI BA II+ 按键就休息。' }),
  { id: 'exam-fin', date: '2027-01-04', subject: 'fin', kind: 'exam', title: '财务学原理 期末考试', start: '19:00', end: '22:00' },

  S('micro3', '2027-01-05', 'micro', '考前终检：公式画图 + 28 组符号 + 100 词防混清单', 90, [
    { doc: 'micro-formulas', heading: '第一部分' },
    { doc: 'micro-formulas', heading: '第零部分' },
    { doc: 'micro-vocab', heading: '四、配合老师新空白表的高效三轮自测路径' },
  ], { when: '上午', tip: '考前过一遍 28 组符号、核心公式与成对易混词（1 vs 13、9 vs 88、33 vs 15、66 vs 94），不再学新东西。' }),
  { id: 'exam-micro', date: '2027-01-05', subject: 'micro', kind: 'exam', title: '微观经济学 期末考试', start: '15:00', end: '18:00' },
  S('psy2', '2027-01-05', 'psy', '群体动力 & 组织发展 + 易混概念辨析', 60, [
    { doc: 'psy-guide', heading: '三、第二层：群体动力' },
    { doc: 'psy-guide', heading: '四、第三层：组织发展' },
    { doc: 'psy-checklist', heading: '四、高危易混概念' },
  ], { when: '晚上', tip: '每组易混概念问自己：核心区别是什么？各举一个职场例子。' }),

  S('psy3', '2027-01-06', 'psy', '案例分析 4 步套路 + 答题检查表', 60, [
    { doc: 'psy-guide', heading: '五、案例分析题' },
    { doc: 'psy-checklist', heading: '五、案例分析题答题检查表' },
    { doc: 'psy-frameworks', heading: '案例分析答题模板' },
  ], { when: '上午' }),
  { id: 'exam-psy', date: '2027-01-06', subject: 'psy', kind: 'exam', title: '管理心理学 期末考试', start: '15:00', end: '18:00' },
  S('law2', '2027-01-06', 'law', '高频数字/期限速背 + 课件勘误', 90, [
    { doc: 'law-checklist', heading: '三、全课程高频数字' },
    { doc: 'law-checklist', heading: '五、课件勘误' },
  ], { when: '晚上', tip: '数字期限表也可以去「翻卡与速测」页刷选择题。' }),

  S('law3', '2027-01-07', 'law', '考前速背 30 分钟', 30, [
    { doc: 'law-checklist', heading: '三、全课程高频数字' },
    { doc: 'law-checklist', heading: '表 8：仲裁' },
  ], { when: '早上' }),
  { id: 'exam-law', date: '2027-01-07', subject: 'law', kind: 'exam', title: '企业法律环境 期末考试', start: '10:00', end: '13:00' },
  S('acc2', '2027-01-07', 'acc', 'Ch24/25 责任会计与 8 大短期决策精讲 + 课堂例题', 120, [
    { doc: 'acc-guide', heading: '四、🔥 绝对高能重点' },
    { doc: 'acc-exercises' },
    { doc: 'acc-checklist', heading: '三、课堂实拍例题' },
  ], { when: '下午', tip: '老师课堂演示过的 Ch24/25 例题最可能考，先看白话规则再自己动笔算一遍。' }),

  S('acc3', '2027-01-08', 'acc', '分录与核心指标速查 30 分钟', 30, [
    { doc: 'acc-checklist', heading: '四、考前 5 分钟速查' },
  ], { when: '早上' }),
  { id: 'exam-acc', date: '2027-01-08', subject: 'acc', kind: 'exam', title: '管理会计 期末考试', start: '10:00', end: '13:00' },
];
