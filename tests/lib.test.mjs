import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify, parseHeadings, checkboxIds, renderDoc, extractCards, resolvePlan, cleanStudyMarkdown, linkSlideRefs, styleEnglishNotes } from '../tools/lib.mjs';

test('slugify keeps CJK and dedupes', () => {
  const used = new Set();
  assert.equal(slugify('一、全课程 **TVM**', used), '一-全课程-tvm');
  assert.equal(slugify('一、全课程 TVM', used), '一-全课程-tvm-2');
  assert.equal(slugify('***', used), 'section');
});

test('parseHeadings ignores code fences', () => {
  const hs = parseHeadings('# A\n```\n# not\n```\n## B\n');
  assert.deepEqual(hs.map((h) => h.text), ['A', 'B']);
});

test('checkbox ids are stable and unique for duplicate text', () => {
  const md = '- [ ] 背公式\n- [ ] 背公式\n- [x] **做题**\n';
  const a = checkboxIds('d', md);
  const b = checkboxIds('d', '前言\n\n' + md);
  assert.equal(a.length, 3);
  assert.notEqual(a[0].id, a[1].id);
  assert.deepEqual(a.map((x) => x.id), b.map((x) => x.id));
  assert.equal(a[2].text, '做题');
});

test('renderDoc wraps sections and assigns checks to headings', () => {
  const md = '# T\n## S1\n- [ ] a\n### S1a\n- [ ] b\n## S2\n> - [ ] c\n';
  const r = renderDoc('d', md);
  const s1 = r.headings.find((h) => h.text === 'S1');
  const s2 = r.headings.find((h) => h.text === 'S2');
  assert.equal(s1.checks.length, 2);
  assert.equal(s2.checks.length, 1);
  assert.equal(r.headings[0].checks.length, 3);
  assert.equal((r.html.match(/<section/g) || []).length, 4);
  assert.equal((r.html.match(/<\/section>/g) || []).length, 4);
  for (const c of r.checks) assert.ok(r.html.includes(`data-id="${c.id}"`), c.id);
});

test('renderDoc renders math, alerts, mermaid and file links', () => {
  const md = '> [!NOTE]\n> 注意 $x^2$ 和 USD 500\n\n```mermaid\nflowchart LR\nA-->B\n```\n\n[精讲](file:///D:/x/final-review-focus-zh.md)\n\n$$\nNPV = \\sum CF\n$$\n';
  const r = renderDoc('d', md, { linkMap: { 'final-review-focus-zh.md': 'bc-focus' } });
  assert.match(r.html, /class="alert alert-note"/);
  assert.match(r.html, /class="katex"/);
  assert.match(r.html, /<pre class="mermaid">/);
  assert.match(r.html, /href="#\/doc\/bc-focus"/);
  assert.match(r.html, /math-block/);
  assert.ok(!r.html.includes('[!NOTE]'));
});

test('extractCards skips status/chapter columns and handles multi-line & dual-code items', () => {
  const md = [
    '## 词卡', '| 状态 | 章节 | No. | Term | 中文 | 定义 |', '| :-: | :-: | :-: | :-- | :-- | :-- |',
    '| [ ] | Ch. 1 | **380** | **Price taker** | 价格接受者 | 只能接受市场价格 |',
    '| [ ] | Ch. 1 | **482** | **Scarcity** | 稀缺 | 资源有限 |',
    '## 关键词', '- [ ] **Norm**（规范）：社会行为标准', '- [ ] `EI` / `EQ`（Emotional intelligence，Ch2）',
    '- [ ] **SQ5. Writing**（p.4）：\n  - 50% Plan / 25% Write / 25% Complete', '- [ ] 普通条目',
    '## 其他', '| A | B |', '|-|-|', '| x | y |',
  ].join('\n');
  const cards = extractCards('d', md, ['词卡', '关键词']);
  assert.equal(cards.length, 5);
  assert.equal(cards[0].front, '**Price taker**');
  assert.equal(cards[1].front, '**Scarcity**');
  assert.match(cards[0].back, /价格接受者/);
  assert.equal(cards[2].front, '**Norm**');
  assert.equal(cards[3].front, '`EI` / `EQ`');
  assert.equal(cards[4].front, '**SQ5. Writing**');
  assert.match(cards[4].back, /50% Plan/);
});

test('resolvePlan resolves heading prefixes and throws on missing', () => {
  const manifest = { docs: [{ id: 'd', title: 'D', checks: ['d:1'], headings: [{ text: '二、简答题 10 题', slug: 'x', checks: ['d:1'] }] }] };
  const p = resolvePlan([{ id: 's', refs: [{ doc: 'd', heading: '二、简答题' }, { doc: 'd' }] }], manifest);
  assert.equal(p[0].refs[0].slug, 'x');
  assert.equal(p[0].refs[1].slug, null);
  assert.throws(() => resolvePlan([{ id: 's', refs: [{ doc: 'd', heading: '不存在' }] }], manifest), /找不到标题/);
});

test('cleanStudyMarkdown removes fake slide checkboxes & recording noise', () => {
  const md = '- [ ] 核对核心课件：`CH11 - STUDENT.pptx, p.18–19`\n- [ ] 绝不缺考（录音 `00:00:00`–`00:01:35`）。\n';
  const out = cleanStudyMarkdown(md);
  assert.match(out, /^> \*\*相关课件要点\*\*/m);
  assert.ok(!out.includes('录音'));
  assert.equal(checkboxIds('bc', out).length, 1);
});

test('linkSlideRefs converts valid slide citations into clickable buttons without nesting', () => {
  const index = { CH5: { count: 40, pages: { 11: { t: 'A', p: [] }, 18: { t: 'B', p: [] } } }, CH11: { count: 40, pages: { 18: { t: 'AIDA', p: [] }, 26: { t: 'B', p: [] } } } };
  const html = '<h3>Chapter 05</h3><p>见 S11、p.18、Ch.11 p.18–19 和 <code>CH11 - STUDENT.pptx, p.26</code> 以及 Ch.99 p.5</p>';
  const linked = linkSlideRefs(html, 'fin', index);
  assert.match(linked, /data-slide-deck="CH5" data-slide-pages="11"/);
  assert.match(linked, /data-slide-deck="CH5" data-slide-pages="18"/);
  assert.match(linked, /data-slide-deck="CH11" data-slide-pages="18-19"/);
  assert.match(linked, /data-slide-deck="CH11" data-slide-pages="26"/);
  assert.ok(!linked.includes('data-slide-deck="CH99"'));
  assert.ok(!/<button[^>]*>[^<]*<button/.test(linked), 'must not produce nested buttons: ' + linked);
});

test('styleEnglishNotes wraps pure-English Chinese parentheticals and skips code/CJK', () => {
  const html = '<p><strong>选择题（Multiple Choice）</strong>（15 题，30 分）和 <code>code（Paper A）</code> 与正考 A 卷（Paper A）。</p>';
  const out = styleEnglishNotes(html);
  assert.ok(out.includes('选择题<span class="en-note">（Multiple Choice）</span>'));
  assert.ok(out.includes('正考 A 卷<span class="en-note">（Paper A）</span>'));
  assert.ok(out.includes('（15 题，30 分）'));
  assert.ok(out.includes('<code>code（Paper A）</code>'));
});

test('renderDoc handles multiple bold spans on same table row without leaking **', () => {
  const md = '| No. | Term | 中文 | 定义 |\n| :-: | :-- | :-- | :-- |\n| **173** | **Fixed cost (FC)** | 固定成本 | 为固定要素支付（短期）；**不影响短期最优产量** |\n\n- [ ] **净营运资本（NWC）**是关键，**流动性（Liquidity）**也很重要。\n';
  const r = renderDoc('t', md);
  assert.ok(!r.html.includes('**'), r.html);
  assert.ok(r.html.includes('<strong>Fixed cost (FC)</strong>'));
  assert.ok(r.html.includes('<strong>不影响短期最优产量</strong>'));
  assert.ok(r.html.includes('<strong>净营运资本<span class="en-note">（NWC）</span></strong>是关键'));
});

test('renderDoc preserves escaped currency and backtick dollars in tables while escaping math |CF_0|', () => {
  const md = [
    '| 项目 | A | B |',
    '| --- | ---: | ---: |',
    '| 工资 | \\$535,000 | \\$60,000 |',
    '| 勘误 | `$3,620` | `$3,630` |',
    '| 获利指数 | $\\text{PI}=\\frac{\\text{PV}}{|CF_0|}$ | OK |',
  ].join('\n');
  const r = renderDoc('t', md);
  assert.ok(!r.html.includes('\\vert'), r.html);
  assert.ok(r.html.includes('<td>$535,000</td>') || r.html.includes('>$535,000</td>'));
  assert.ok(r.html.includes('>$60,000</td>'));
  assert.ok(r.html.includes('<code>$3,620</code>'));
  assert.ok(r.html.includes('<code>$3,630</code>'));
  assert.ok(r.html.includes('class="katex"'));
  assert.ok(!r.html.includes('katex-error'));
});
