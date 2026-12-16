// 内容来源与学科配置。改这里即可增删文档。
const BC = 'D:/codex学习/bcom009-reextract-2026-12-16/output/';
const AG = 'D:/Antigravity学习/';
const SK = 'D:/Antigravity学习/.agents/skills/';
const BRAIN = 'C:/Users/KAI L/.gemini/antigravity/brain/';

export const subjects = [
  { id: 'bc', name: '商业传意', en: 'Business Communication', code: 'BCOM009', emoji: '💬', color: '#ff7a85',
    exam: { start: '2026-12-31T10:00', end: '2026-12-31T13:00' } },
  { id: 'fin', name: '财务学原理', en: 'Principles of Finance', code: 'FIN', emoji: '💰', color: '#e08600',
    exam: { start: '2027-01-04T19:00', end: '2027-01-04T22:00' } },
  { id: 'micro', name: '微观经济学', en: 'Microeconomics', code: 'ECON', emoji: '📈', color: '#14b8a6',
    exam: { start: '2027-01-05T15:00', end: '2027-01-05T18:00' } },
  { id: 'psy', name: '管理心理学', en: 'Managerial Psychology', code: 'BCOM108', emoji: '🧠', color: '#8b5cf6',
    exam: { start: '2027-01-06T15:00', end: '2027-01-06T18:00' } },
  { id: 'law', name: '企业法律环境', en: 'Legal Environment of Business', code: 'BCOM010', emoji: '⚖️', color: '#3b82f6',
    exam: { start: '2027-01-07T10:00', end: '2027-01-07T13:00' } },
  { id: 'acc', name: '管理会计', en: 'Managerial Accounting', code: 'ACCT', emoji: '📊', color: '#22c55e',
    exam: { start: '2027-01-08T10:00', end: '2027-01-08T13:00' } },
];

// cards: 从哪些标题（前缀匹配）下面抽复习卡
export const docs = [
  { id: 'bc-checklist', subject: 'bc', title: '冲刺勾选清单', src: BC + 'study-checklist.md',
    cards: ['第二优先级'] },
  { id: 'bc-focus', subject: 'bc', title: '重点精讲', src: BC + 'final-review-focus-zh.md' },
  { id: 'bc-templates', subject: 'bc', title: '英文答题模板', src: BC + 'answer-templates.md' },

  { id: 'fin-checklist', subject: 'fin', title: '期末复习清单（课件精确版）', src: AG + '财务学原理/财务学原理_期末复习清单.md',
    cards: ['三、核心公式', '五、考场 10 大高频丢分陷阱'] },

  { id: 'micro-guide', subject: 'micro', title: '高频考点复习手册', src: AG + '微观经济学/期末复习/微观经济学_期末高频考点复习手册.md',
    cards: ['1. 选择题'] },
  { id: 'micro-formulas', subject: 'micro', title: '公式与画图速查表', src: AG + '微观经济学/期末复习/微观经济学_公式与画图速查表.md',
    cards: ['第零部分', '第一部分'] },
  { id: 'micro-vocab', subject: 'micro', title: '核心词卡 100 词', src: AG + '微观经济学/期末复习/微观经济学_期末核心词卡_100词精选.md',
    cards: ['一、S 级', '二、A 级'] },

  { id: 'psy-checklist', subject: 'psy', title: '期末复习清单', src: AG + '管理心理学/期末复习/BCOM108_管理心理学_期末复习清单.md',
    cards: ['三、15 个高频缩写'] },
  { id: 'psy-frameworks', subject: 'psy', title: '理论框架速览', src: SK + 'managerial-psychology-course/references/frameworks.md' },

  { id: 'law-checklist', subject: 'law', title: '期末复习清单', src: AG + '企业法律环境/BCOM010_企业法律环境_期末复习清单.md',
    cards: ['三、全课程高频数字', '四、官方课件 107 个'] },

  { id: 'acc-checklist', subject: 'acc', title: '期末复习清单', src: BRAIN + '34e91eec-f1ae-47db-a08c-58eeba3890aa/managerial_accounting_review_checklist.md',
    cards: ['四、考前 5 分钟速查'] },
  { id: 'acc-formulas', subject: 'acc', title: '公式与分录大全', src: SK + 'managerial-accounting-course/references/formulas-and-journal-entries.md' },
  { id: 'acc-exercises', subject: 'acc', title: '课堂例题 Ch24–25', src: SK + 'managerial-accounting-course/references/classroom-exercises-ch24-25.md' },
  { id: 'acc-terms', subject: 'acc', title: '核心术语与易混辨析', src: SK + 'managerial-accounting-course/references/terminology-and-distinctions.md' },
];
