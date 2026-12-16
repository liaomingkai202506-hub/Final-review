// 内容来源与学科配置。改这里即可增删文档。
const BC = 'D:/codex学习/bcom009-reextract-2026-12-16/output/';
const AG = 'D:/Antigravity学习/';
const SK = 'D:/Antigravity学习/.agents/skills/';
const BRAIN = 'C:/Users/KAI L/.gemini/antigravity/brain/';
const GUIDES = 'd:/Antigravity/final-review/guides/';

export const subjects = [
  { id: 'bc', name: '商业传意', en: 'Business Communication', code: 'BCOM009', short: '商传', color: '#D64958',
    exam: { start: '2026-12-31T10:00', end: '2026-12-31T13:00' } },
  { id: 'fin', name: '财务学原理', en: 'Principles of Finance', code: 'FIN', short: '财务', color: '#C87612',
    exam: { start: '2027-01-04T19:00', end: '2027-01-04T22:00' } },
  { id: 'micro', name: '微观经济学', en: 'Microeconomics', code: 'ECON', short: '微观', color: '#0F8578',
    exam: { start: '2027-01-05T15:00', end: '2027-01-05T18:00' } },
  { id: 'psy', name: '管理心理学', en: 'Managerial Psychology', code: 'BCOM108', short: '管理心理', color: '#6E56CF',
    exam: { start: '2027-01-06T15:00', end: '2027-01-06T18:00' } },
  { id: 'law', name: '企业法律环境', en: 'Legal Environment of Business', code: 'BCOM010', short: '企业法律', color: '#2563EB',
    exam: { start: '2027-01-07T10:00', end: '2027-01-07T13:00' } },
  { id: 'acc', name: '管理会计', en: 'Managerial Accounting', code: 'ACCT', short: '管会', color: '#2B8A56',
    exam: { start: '2027-01-08T10:00', end: '2027-01-08T13:00' } },
];

// 每门课「考前 5 分钟急救页」：只抽取最浓缩的抢分弹药
export const cramSheets = {
  bc: {
    subtitle: '考务红线 · 时间分配 · 简答不丢分铁律',
    sections: [
      { doc: 'bc-checklist', heading: '阶段零' },
      { doc: 'bc-focus', heading: '3. 简答题核心评分红线' },
      { doc: 'bc-checklist', heading: '第一优先级' },
    ],
  },
  fin: {
    subtitle: '核心公式 + 计算器按键 · 课件勘误 · 10 大丢分陷阱',
    sections: [
      { doc: 'fin-checklist', heading: '三、核心公式' },
      { doc: 'fin-checklist', heading: '四、课件原版勘误提醒' },
      { doc: 'fin-checklist', heading: '五、考场 10 大高频丢分陷阱' },
    ],
  },
  micro: {
    subtitle: '28 组官方符号 · 核心公式判定条件 · 选择题十大避坑',
    sections: [
      { doc: 'micro-formulas', heading: '第零部分' },
      { doc: 'micro-formulas', heading: '第一部分' },
      { doc: 'micro-guide', heading: '1. 选择题' },
    ],
  },
  psy: {
    subtitle: '15 个高频缩写 · 高危易混概念辨析 · 案例题检查表',
    sections: [
      { doc: 'psy-checklist', heading: '三、15 个高频缩写' },
      { doc: 'psy-checklist', heading: '四、高危易混概念' },
      { doc: 'psy-checklist', heading: '五、案例分析题答题检查表' },
    ],
  },
  law: {
    subtitle: '高频数字与期限速背 · 仲裁调解诉讼终极对比 · 课件勘误',
    sections: [
      { doc: 'law-checklist', heading: '三、全课程高频数字' },
      { doc: 'law-checklist', heading: '表 8：仲裁' },
      { doc: 'law-checklist', heading: '五、课件勘误' },
    ],
  },
  acc: {
    subtitle: '三大类必背会计分录 · 6 组最容易背串的核心指标',
    sections: [
      { doc: 'acc-checklist', heading: '四、考前 5 分钟速查' },
    ],
  },
};

// cards: 从哪些标题（前缀匹配）下面抽复习卡；每科第 1 份为最适合直接阅读的白话精讲
export const docs = [
  { id: 'bc-focus', subject: 'bc', title: '逐题白话精讲', src: BC + 'final-review-focus-zh.md' },
  { id: 'bc-templates', subject: 'bc', title: '高分英文范文模板', src: BC + 'answer-templates.md' },
  { id: 'bc-checklist', subject: 'bc', title: '冲刺勾选清单', src: BC + 'study-checklist.md',
    cards: ['第二优先级'] },

  { id: 'fin-guide', subject: 'fin', title: '白话考点精讲与手算', src: GUIDES + 'fin-guide.md' },
  { id: 'fin-checklist', subject: 'fin', title: '逐章勾选清单（课件对齐）', src: AG + '财务学原理/财务学原理_期末复习清单.md',
    cards: ['三、核心公式', '五、考场 10 大高频丢分陷阱'] },

  { id: 'micro-guide', subject: 'micro', title: '高频考点精讲手册', src: AG + '微观经济学/期末复习/微观经济学_期末高频考点复习手册.md',
    cards: ['1. 选择题'] },
  { id: 'micro-formulas', subject: 'micro', title: '公式与画图速查表', src: AG + '微观经济学/期末复习/微观经济学_公式与画图速查表.md',
    cards: ['第零部分', '第一部分'] },
  { id: 'micro-vocab', subject: 'micro', title: '核心词卡 100 词', src: AG + '微观经济学/期末复习/微观经济学_期末核心词卡_100词精选.md',
    cards: ['一、S 级', '二、A 级'] },

  { id: 'psy-guide', subject: 'psy', title: '白话精讲与案例套路', src: GUIDES + 'psy-guide.md' },
  { id: 'psy-checklist', subject: 'psy', title: '分章勾选清单', src: AG + '管理心理学/期末复习/BCOM108_管理心理学_期末复习清单.md',
    cards: ['三、15 个高频缩写'] },
  { id: 'psy-frameworks', subject: 'psy', title: '英文理论框架', src: SK + 'managerial-psychology-course/references/frameworks.md' },
  { id: 'psy-terms', subject: 'psy', title: '核心术语详释', src: SK + 'managerial-psychology-course/references/terminology.md' },

  { id: 'law-guide', subject: 'law', title: '白话精讲与多法域对比', src: GUIDES + 'law-guide.md' },
  { id: 'law-checklist', subject: 'law', title: '分章清单与 107 关键词', src: AG + '企业法律环境/BCOM010_企业法律环境_期末复习清单.md',
    cards: ['三、全课程高频数字', '四、官方课件 107 个'] },

  { id: 'acc-guide', subject: 'acc', title: '白话精讲与算题步骤', src: GUIDES + 'acc-guide.md' },
  { id: 'acc-checklist', subject: 'acc', title: '分章勾选清单', src: BRAIN + '34e91eec-f1ae-47db-a08c-58eeba3890aa/managerial_accounting_review_checklist.md',
    cards: ['四、考前 5 分钟速查'] },
  { id: 'acc-exercises', subject: 'acc', title: '课堂例题详解 Ch24–25', src: SK + 'managerial-accounting-course/references/classroom-exercises-ch24-25.md' },
  { id: 'acc-formulas', subject: 'acc', title: '公式与分录大全', src: SK + 'managerial-accounting-course/references/formulas-and-journal-entries.md' },
  { id: 'acc-terms', subject: 'acc', title: '核心术语与易混辨析', src: SK + 'managerial-accounting-course/references/terminology-and-distinctions.md' },
];
