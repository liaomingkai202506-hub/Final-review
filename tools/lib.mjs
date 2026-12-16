// 构建期工具：Markdown → 带锚点/勾选 ID 的 HTML，抽复习卡，解析计划。
import { Marked } from 'marked';
import katex from 'katex';

export function hash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

export function stripMd(text) {
  return String(text)
    .replace(/<[^>]+>/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function slugify(text, used = new Set()) {
  let base = stripMd(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'section';
  let slug = base;
  let n = 2;
  while (used.has(slug)) slug = `${base}-${n++}`;
  used.add(slug);
  return slug;
}

const normCheck = (t) => stripMd(String(t).split('\n')[0]);

function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function renderMath(tex, displayMode) {
  try {
    return katex.renderToString(tex, { displayMode, throwOnError: false, strict: 'ignore', output: 'html' });
  } catch {
    return `<code>${escapeHtml(tex)}</code>`;
  }
}

const mathExtensions = [
  {
    name: 'blockMath', level: 'block',
    start(src) { const i = src.indexOf('$$'); return i < 0 ? undefined : i; },
    tokenizer(src) {
      const m = /^\$\$([\s\S]+?)\$\$[^\S\n]*(?:\n|$)/.exec(src);
      if (m) return { type: 'blockMath', raw: m[0], text: m[1].trim() };
    },
    renderer(t) { return `<div class="math-block">${renderMath(t.text, true)}</div>\n`; },
  },
  {
    name: 'inlineMath', level: 'inline',
    start(src) { const i = src.indexOf('$'); return i < 0 ? undefined : i; },
    tokenizer(src) {
      let m = /^\$\$([^$]+?)\$\$/.exec(src);
      if (m) return { type: 'inlineMath', raw: m[0], text: m[1].trim(), display: true };
      m = /^\$(?![\s$])((?:\\\$|[^$\n])+?)(?<![\s\\])\$(?![0-9])/.exec(src);
      if (m) return { type: 'inlineMath', raw: m[0], text: m[1], display: false };
    },
    renderer(t) { return renderMath(t.text, t.display); },
  },
];

const ALERTS = { NOTE: '提示', TIP: '小技巧', IMPORTANT: '重点', WARNING: '注意', CAUTION: '警告' };

/**
 * 创建一个 Marked 实例。linkMap: 源文件名 → docId，用来把 file:// 链接改成站内链接。
 */
export function createMarked({ linkMap = {}, checkQueue = null } = {}) {
  const md = new Marked({ gfm: true, breaks: false });
  md.use({ extensions: mathExtensions });
  md.use({
    renderer: {
      checkbox({ checked }) {
        const id = checkQueue ? checkQueue.shift() : '';
        return `<input type="checkbox" class="chk" data-id="${id}"${checked ? ' checked' : ''}>`;
      },
      code({ text, lang }) {
        if (lang === 'mermaid') return `<pre class="mermaid">${escapeHtml(text)}</pre>\n`;
        return `<pre class="code"><code>${escapeHtml(text)}</code></pre>\n`;
      },
      table(token) {
        const head = token.header.map((c) => `<th${c.align ? ` style="text-align:${c.align}"` : ''}>${this.parser.parseInline(c.tokens)}</th>`).join('');
        const rows = token.rows.map((r) => '<tr>' + r.map((c) => `<td${c.align ? ` style="text-align:${c.align}"` : ''}>${this.parser.parseInline(c.tokens)}</td>`).join('') + '</tr>').join('\n');
        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
      blockquote({ tokens }) {
        let body = this.parser.parse(tokens);
        const m = /^<p>\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(?:<br>)?\n?/.exec(body);
        if (m) {
          body = '<p>' + body.slice(m[0].length);
          body = body.replace(/^<p>\s*<\/p>\n?/, '');
          const k = m[1].toLowerCase();
          return `<div class="alert alert-${k}"><div class="alert-title">${ALERTS[m[1]]}</div>${body}</div>\n`;
        }
        return `<blockquote>${body}</blockquote>\n`;
      },
      link({ href, tokens }) {
        const text = this.parser.parseInline(tokens);
        if (/^file:/i.test(href)) {
          const base = decodeURIComponent(href.split(/[\\/]/).pop().split('#')[0]);
          const docId = linkMap[base];
          return docId ? `<a href="#/doc/${docId}">${text}</a>` : `<span class="file-ref">${text}</span>`;
        }
        if (/^https?:/i.test(href)) return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener">${text}</a>`;
        return text;
      },
      image() { return ''; },
    },
  });
  return md;
}

export function parseHeadings(markdown) {
  const md = createMarked();
  const tokens = md.lexer(markdown);
  const used = new Set();
  return tokens.filter((t) => t.type === 'heading').map((t) => ({ level: t.depth, text: stripMd(t.text), slug: slugify(t.text, used) }));
}

function collectTasks(md, tokens) {
  const tasks = [];
  md.walkTokens(tokens, (t) => { if (t.type === 'list_item' && t.task) tasks.push(t); });
  return tasks;
}

export function checkboxIds(docId, markdown) {
  const md = createMarked();
  const tokens = md.lexer(markdown);
  const seen = new Map();
  return collectTasks(md, tokens).map((t) => {
    const text = normCheck(t.text);
    const n = (seen.get(text) || 0) + 1;
    seen.set(text, n);
    return { id: `${docId}:${hash(text + '#' + n)}`, text };
  });
}

/**
 * 渲染整份文档。每个标题开启一个 <section data-slug>，直到遇到同级或更高级标题。
 * 返回 { html, headings:[{level,text,slug,checks:[id]}], checks:[{id,text}] }
 */
function preprocessMd(markdown) {
  return markdown
    // 表格行内 $...$ 里的绝对值 | 改写为 \vert，避免被 GFM 表格错切为分列符
    .replace(/^(\|.+)$/gm, (line) => line.replace(/\$([^$\n]+)\$/g, (_, tex) => `$${tex.replace(/(?<!\\)\|/g, '\\vert ')}$`))
    // 兼容 CommonMark 对中文标点紧贴 **加粗** 两侧不识别的边界
    .replace(/\*\*([^*\n]+?[）)】》」’”！？。：；%])\*\*(?=[\u4e00-\u9fffA-Za-z0-9])/g, '<strong>$1</strong>')
    .replace(/(?<=[\u4e00-\u9fffA-Za-z0-9])\*\*([（(【《「‘“][^*\n]+?)\*\*/g, '<strong>$1</strong>');
}

export function renderDoc(docId, markdown, { linkMap = {} } = {}) {
  const cleanMd = preprocessMd(markdown);
  const checks = checkboxIds(docId, cleanMd);
  const queue = checks.map((c) => c.id);
  const md = createMarked({ linkMap, checkQueue: queue });
  const tokens = md.lexer(cleanMd);
  const links = tokens.links;
  const used = new Set();
  const headings = [];
  const stack = []; // {level, heading}
  let html = '';
  let checkIdx = 0;
  const countTasks = (tok) => collectTasks(md, [tok]).length;

  for (const tok of tokens) {
    if (tok.type === 'heading') {
      while (stack.length && stack[stack.length - 1].level >= tok.depth) { stack.pop(); html += '</section>\n'; }
      const h = { level: tok.depth, text: stripMd(tok.text), slug: slugify(tok.text, used), checks: [] };
      headings.push(h);
      stack.push({ level: tok.depth, heading: h });
      const inner = md.parseInline(tok.text);
      html += `<section class="sec" data-slug="${h.slug}" data-level="${h.level}">\n<h${tok.depth} id="${h.slug}">${inner}</h${tok.depth}>\n`;
      continue;
    }
    const n = countTasks(tok);
    for (let i = 0; i < n; i++) {
      const id = checks[checkIdx++].id;
      for (const s of stack) s.heading.checks.push(id);
    }
    html += md.parser(Object.assign([tok], { links }));
  }
  while (stack.pop()) html += '</section>\n';
  return { html, headings, checks };
}

function sectionTokens(tokens, matcher) {
  const out = [];
  let level = 0;
  let on = false;
  for (const t of tokens) {
    if (t.type === 'heading') {
      if (on && t.depth <= level) on = false;
      if (!on && stripMd(t.text).startsWith(matcher)) { on = true; level = t.depth; continue; }
    }
    if (on) out.push(t);
  }
  return out;
}

const SKIP_HEADER = /^(状态|章节|No\.?|编号|序号|优先级)$/i;
const SKIP_CELL = /^(\[ ?[xX]? ?\]|[#\sNo.\d\-–—]*|Ch\.?\s*\d+(?:[–\-]\d+)?|Module\s*\d+)$/i;

function isSkipCol(header, text) {
  const h = stripMd(header || '');
  const t = stripMd(text || '');
  return !t || SKIP_HEADER.test(h) || SKIP_CELL.test(t);
}

function cardFromItem(text) {
  const lines = String(text).split('\n').map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return null;
  const first = lines[0];
  const rest = lines.slice(1).map((l) => l.replace(/^[-*]\s+/, '• ')).join('<br>');
  let m = /^\*\*(.+?)\*\*\s*[（(]([^）)]+)[）)]\s*[：:]\s*(.*)$/.exec(first);
  if (m) {
    const body = m[3] ? (rest ? `${m[3]}<br>${rest}` : m[3]) : rest;
    return body ? { front: `**${m[1]}**`, back: `<b class="lbl">${m[2]}</b><br>${body}` } : null;
  }
  m = /^(`[^`]+`(?:\s*\/\s*`[^`]+`)*)\s*[（(]([^）)]+)[）)](.*)$/.exec(first);
  if (m) return { front: m[1], back: m[3] ? `${m[2]} ${m[3].trim()}` : m[2] };
  m = /^\*\*(.+?)\*\*\s*[：:]\s*(.*)$/.exec(first);
  if (m) {
    const body = m[2] ? (rest ? `${m[2]}<br>${rest}` : m[2]) : rest;
    return body ? { front: `**${m[1]}**`, back: body } : null;
  }
  return null;
}

/** 从指定标题下的表格行和 “**术语**（中文）：定义” 列表项抽卡。 */
export function extractCards(docId, markdown, matchers = []) {
  const md = createMarked();
  const tokens = md.lexer(preprocessMd(markdown));
  const cards = [];
  const ids = new Set();
  const push = (front, back, source) => {
    if (!stripMd(front) || !stripMd(back)) return;
    const id = `${docId}:${hash(stripMd(front))}`;
    if (ids.has(id)) return;
    ids.add(id);
    cards.push({ id, docId, front, back, source });
  };
  for (const matcher of matchers) {
    const sec = sectionTokens(tokens, matcher);
    let current = matcher;
    for (const t of sec) {
      if (t.type === 'heading') { current = stripMd(t.text); continue; }
      if (t.type === 'table') {
        const headers = t.header.map((c) => stripMd(c.text));
        for (const row of t.rows) {
          const cols = row.map((c, i) => ({ i, text: c.text.trim() })).filter((c) => !isSkipCol(headers[c.i], c.text));
          if (cols.length < 2) continue;
          const [f, ...rest] = cols;
          const back = rest.map((c) => (headers[c.i] ? `<b class="lbl">${headers[c.i]}</b> ${c.text}` : c.text)).join('<br>');
          push(f.text, back, current);
        }
      }
      if (t.type === 'list') {
        for (const item of t.items) {
          const c = cardFromItem(item.text);
          if (c) push(c.front, c.back, current);
        }
      }
    }
  }
  return cards;
}

/** 把卡片正反面的 markdown 渲染成 HTML。 */
export function renderCards(cards) {
  const md = createMarked();
  return cards.map((c) => ({ ...c, front: md.parseInline(c.front), back: md.parseInline(c.back) }));
}

/** 从已渲染文档 HTML 中精确抽取单个 <section data-slug="..."> 片段（保留同一套复选框 ID）。 */
export function extractSectionHtml(docHtml, slug) {
  const marker = `<section class="sec" data-slug="${slug}"`;
  const start = docHtml.indexOf(marker);
  if (start < 0) return '';
  let depth = 0;
  const re = /<\/?section\b/g;
  re.lastIndex = start;
  let m;
  while ((m = re.exec(docHtml))) {
    if (m[0] === '<section') depth++;
    else depth--;
    if (depth === 0) {
      const end = docHtml.indexOf('>', m.index) + 1;
      return docHtml.slice(start, end);
    }
  }
  return '';
}

/** 生成每门课「考前 5 分钟急救页」HTML，引用缺失时抛错。 */
export function buildCramHtml(subjectId, cfg, manifest, htmlByDocId) {
  const byId = Object.fromEntries(manifest.docs.map((d) => [d.id, d]));
  const parts = [];
  for (const ref of cfg.sections) {
    const doc = byId[ref.doc];
    if (!doc) throw new Error(`急救页 ${subjectId} 引用了不存在的文档 ${ref.doc}`);
    const h = doc.headings.find((x) => x.text.startsWith(ref.heading));
    if (!h) throw new Error(`急救页 ${subjectId}：文档 ${ref.doc} 找不到标题 “${ref.heading}”`);
    const frag = extractSectionHtml(htmlByDocId[ref.doc] || '', h.slug);
    if (!frag) throw new Error(`急救页 ${subjectId}：提取 HTML 失败 ${ref.doc}#${h.slug}`);
    parts.push(`<div class="cram-block" data-doc="${ref.doc}" data-slug="${h.slug}">${frag}</div>`);
  }
  return parts.join('\n');
}

/** 计划里的 {doc, heading} 引用 → slug。找不到就抛错。 */
export function resolvePlan(plan, manifest) {
  const byId = Object.fromEntries(manifest.docs.map((d) => [d.id, d]));
  return plan.map((s) => ({
    ...s,
    refs: (s.refs || []).map((r) => {
      const doc = byId[r.doc];
      if (!doc) throw new Error(`计划 ${s.id} 引用了不存在的文档 ${r.doc}`);
      if (!r.heading) return { doc: r.doc, slug: null, title: doc.title, checks: doc.checks };
      const h = doc.headings.find((x) => x.text.startsWith(r.heading));
      if (!h) throw new Error(`计划 ${s.id}：文档 ${r.doc} 中找不到标题 “${r.heading}”`);
      return { doc: r.doc, slug: h.slug, title: h.text, checks: h.checks };
    }),
  }));
}
