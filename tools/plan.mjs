// 复习计划（用户 12/16 确认版）。refs.heading 为标题前缀；不写 heading 表示整份文档。
const S = (id, date, subject, title, minutes, refs, extra = {}) => ({ id, date, subject, title, minutes, refs, kind: 'study', ...extra });

export const plan = [
  S('bc1', '2026-12-25', 'bc', '3 道案例分析题：练到能默写结构', 150, [
    { doc: 'bc-checklist', heading: '第一优先级' },
    { doc: 'bc-focus', heading: '三、案例分析与应用' },
    { doc: 'bc-templates', heading: '二、3 道案例分析' },
  ], { tip: '案例题占 30 分，3 抽 2 必答。先看清单，再读精讲，最后对照英文模板默写一遍结构。' }),

  S('bc2', '2026-12-26', 'bc', '10 道简答题挑重点 + 背英文模板', 150, [
    { doc: 'bc-focus', heading: '3. 简答题核心评分红线' },
    { doc: 'bc-checklist', heading: '第二优先级' },
    { doc: 'bc-focus', heading: '二、简答题 10 大主题' },
    { doc: 'bc-templates', heading: '一、10 道简答题' },
  ], { tip: '先吃透 A 组 5 题（稳拿分），B 组每题准备自己的例子。别只列要点，要展开解释。' }),

  S('fin1', '2026-12-27', 'fin', '核心公式 + Ch05 DCF / Ch06 债券 / Ch07 股票 / Ch08 NPV', 150, [
    { doc: 'fin-checklist', heading: '一、全课程 10 章脉络' },
    { doc: 'fin-checklist', heading: 'Chapter 05' },
    { doc: 'fin-checklist', heading: 'Chapter 06' },
    { doc: 'fin-checklist', heading: 'Chapter 07' },
    { doc: 'fin-checklist', heading: 'Chapter 08' },
  ], { tip: 'S 级计算核心优先！注意标了 ★老师加页 的内容（久期/再投资风险、债券报价、70%免税、MIRR 三种方法）。' }),

  S('acc1', '2026-12-28', 'acc', 'Ch18–26 主线 + 必背分录', 150, [
    { doc: 'acc-checklist', heading: '一、全书知识主线' },
    { doc: 'acc-checklist', heading: '二、分章节勾选式复习清单' },
    { doc: 'acc-checklist', heading: 'A. 三大类核心会计分录' },
  ], { tip: '先看主线图，再按章勾选；Ch24、Ch25 标了 🔥 的是老师课堂重点。' }),

  S('micro1', '2026-12-29', 'micro', '期中后重点 Ch6–9、11 + 画图', 150, [
    { doc: 'micro-guide', heading: '1. 试卷结构与分值' },
    { doc: 'micro-guide', heading: '二、绝对重点章节深度精讲' },
    { doc: 'micro-formulas', heading: '第二部分' },
  ], { tip: '期末偏重期中后章节。每张图自己在纸上画一遍。' }),

  S('bc3', '2026-12-30', 'bc', '选择题通览 + 考前自测终检', 150, [
    { doc: 'bc-focus', heading: '一、试卷结构' },
    { doc: 'bc-checklist', heading: '第三优先级' },
    { doc: 'bc-checklist', heading: '阶段四' },
    { doc: 'bc-checklist', heading: '阶段零' },
  ], { tip: '明天就考，今晚早点睡。阶段零的考务红线进考场前再看一遍。' }),

  { id: 'exam-bc', date: '2026-12-31', subject: 'bc', kind: 'exam', title: '商业传意 期末考试', start: '10:00', end: '13:00' },
  S('psy1', '2026-12-31', 'psy', '全课程三层逻辑 + 15 个缩写', 120, [
    { doc: 'psy-checklist', heading: '一、全课程三层逻辑' },
    { doc: 'psy-checklist', heading: '三、15 个高频缩写' },
    { doc: 'psy-frameworks' },
  ], { when: '下午', tip: '考完先休息一下。今天只搭框架，不求细。' }),

  S('fin2', '2027-01-01', 'fin', 'Ch11 风险与 CAPM + Ch02/03 财报比率 + 10 大陷阱', 180, [
    { doc: 'fin-checklist', heading: 'Chapter 11' },
    { doc: 'fin-checklist', heading: 'Chapter 10' },
    { doc: 'fin-checklist', heading: 'Chapter 02' },
    { doc: 'fin-checklist', heading: 'Chapter 03' },
    { doc: 'fin-checklist', heading: '五、考场 10 大高频丢分陷阱' },
  ], { tip: 'Ch11 两资产组合方差、CML 与 CAPM/SML 是重点大题。做完对照 10 大丢分陷阱与课件勘误逐条自查。' }),

  S('law1', '2027-01-02', 'law', '分章重点 + 跨章对比表', 180, [
    { doc: 'law-checklist', heading: '复习优先级与总进度看板' },
    { doc: 'law-checklist', heading: '二、高频跨章对比速查表' },
    { doc: 'law-checklist', heading: '一、分章可勾选复习清单' },
  ], { tip: '内容最多的一门。先看优先级看板，跨章对比表是 Exam Goldmine，分章清单优先勾高优先级的。' }),

  S('micro2', '2027-01-03', 'micro', '长题答题套路 + 100 词卡', 150, [
    { doc: 'micro-guide', heading: '四、三大题型考场实战' },
    { doc: 'micro-vocab', heading: '一、S 级' },
  ], { tip: '长题 40 分。词卡用「复习卡」页刷，比干看快。' }),

  S('fin3', '2027-01-04', 'fin', '公式 + 计算器按键速查 + 课件勘误终检', 120, [
    { doc: 'fin-checklist', heading: '三、核心公式' },
    { doc: 'fin-checklist', heading: '四、课件原版勘误提醒' },
    { doc: 'fin-checklist', heading: '第三轮' },
  ], { when: '白天', tip: '晚上 7 点考试。下午别学太晚，过完公式表和 TI BA II+ 按键就休息。' }),
  { id: 'exam-fin', date: '2027-01-04', subject: 'fin', kind: 'exam', title: '财务学原理 期末考试', start: '19:00', end: '22:00' },

  S('micro3', '2027-01-05', 'micro', '公式与画图速查', 90, [
    { doc: 'micro-formulas', heading: '第一部分' },
    { doc: 'micro-formulas', heading: '第零部分' },
  ], { when: '上午', tip: '考前过一遍公式表和符号，不再学新东西。' }),
  { id: 'exam-micro', date: '2027-01-05', subject: 'micro', kind: 'exam', title: '微观经济学 期末考试', start: '15:00', end: '18:00' },
  S('psy2', '2027-01-05', 'psy', '易混概念辨析', 60, [
    { doc: 'psy-checklist', heading: '四、高危易混概念' },
    { doc: 'psy-checklist', heading: '二、分章打钩复习清单' },
  ], { when: '晚上', tip: '每组问自己：核心区别是什么？各举一个职场例子。' }),

  S('psy3', '2027-01-06', 'psy', '案例题答题检查表', 60, [
    { doc: 'psy-checklist', heading: '五、案例分析题答题检查表' },
    { doc: 'psy-frameworks', heading: 'Case-answer template' },
    { doc: 'psy-frameworks', heading: 'Common error checks' },
  ], { when: '上午' }),
  { id: 'exam-psy', date: '2027-01-06', subject: 'psy', kind: 'exam', title: '管理心理学 期末考试', start: '15:00', end: '18:00' },
  S('law2', '2027-01-06', 'law', '高频数字/期限速背 + 课件勘误', 90, [
    { doc: 'law-checklist', heading: '三、全课程高频数字' },
    { doc: 'law-checklist', heading: '五、课件勘误' },
  ], { when: '晚上', tip: '数字表也可以去「复习卡」页刷。' }),

  S('law3', '2027-01-07', 'law', '考前速背 30 分钟', 30, [
    { doc: 'law-checklist', heading: '三、全课程高频数字' },
    { doc: 'law-checklist', heading: '表 8：仲裁' },
  ], { when: '早上' }),
  { id: 'exam-law', date: '2027-01-07', subject: 'law', kind: 'exam', title: '企业法律环境 期末考试', start: '10:00', end: '13:00' },
  S('acc2', '2027-01-07', 'acc', '课堂例题 Ch24 / Ch25', 120, [
    { doc: 'acc-checklist', heading: '三、课堂实拍例题' },
    { doc: 'acc-exercises' },
  ], { when: '下午', tip: '老师课堂演示过的题最可能考，自己动笔算一遍。' }),

  S('acc3', '2027-01-08', 'acc', '分录速查 30 分钟', 30, [
    { doc: 'acc-checklist', heading: '四、考前 5 分钟速查' },
  ], { when: '早上' }),
  { id: 'exam-acc', date: '2027-01-08', subject: 'acc', kind: 'exam', title: '管理会计 期末考试', start: '10:00', end: '13:00' },
];
