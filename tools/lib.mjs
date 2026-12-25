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
export function cleanStudyMarkdown(markdown) {
  return markdown
    // 把 "- [ ] 核对核心课件：..." 这种不能直接学的伪勾选项改为紧凑课件参考行
    .replace(/^[ \t]*[-*]\s+\[[ xX]\]\s*核对核心课件[：:]\s*(.+)$/gm, '> **相关课件要点**：$1')
    // 清理无用的本地录音时间戳、Excel 编号、本地聊天提示等元噪音
    .replace(/[（(]\s*(?:录音|注[：:]\s*录音)[^）)\n]*[）)]/g, '')
    .replace(/[（(]\s*来源[：:][^）)\n]*audio[^）)\n]*[）)]/gi, '')
    .replace(/[（(]\s*(?:对齐\s*(?:Excel|文件\s*1)|配合你的两个\s*Excel)[^）)\n]*[）)]/gi, '')
    .replace(/[（(]\s*见\s*`?audio[^）)\n]*[）)]/gi, '')
    .replace(/[（(]\s*直接在这个聊天里告诉我[^）)\n]*[）)]/g, '')
    .replace(/｜\s*注[：:]\s*录音未收录/g, '')
    .replace(/\s+([，。；])/g, '$1');
}

function fixCjkBoldSegment(seg) {
  if (!seg.includes('**')) return seg;
  // 先保护行内代码与行内公式，避免误伤其中的 **
  const stash = [];
  const masked = seg.replace(/`[^`\n]+`|\$(?![\s$])(?:\\\$|[^$\n])+?(?<![\s\\])\$(?![0-9])/g, (m) => {
    const idx = stash.length;
    stash.push(m);
    return `\uE000${idx}\uE001`;
  });
  // 按从左到右严格配对每个独立的 **...**（避免闭合 ** 跨文本误配下一个开启 **）
  const positions = [];
  for (let i = 0; i < masked.length - 1; i++) {
    if (masked[i] === '\\') { i++; continue; }
    if (masked[i] === '*' && masked[i + 1] === '*') {
      if (masked[i + 2] === '*') { while (masked[i + 1] === '*') i++; continue; }
      positions.push(i);
      i++;
    }
  }
  if (positions.length < 2) return seg;
  const openPunct = /^[（(【《「‘“"']/;
  const closePunct = /[）)】》」’”！？。：；%'"\uE001]$/;
  const wordChar = /[\u4e00-\u9fffA-Za-z0-9]/;
  let out = '';
  let last = 0;
  for (let p = 0; p + 1 < positions.length; p += 2) {
    const s = positions[p];
    const e = positions[p + 1];
    const inner = masked.slice(s + 2, e);
    const before = s > 0 ? masked[s - 1] : '';
    const after = e + 2 < masked.length ? masked[e + 2] : '';
    const needsFix = (closePunct.test(inner) && wordChar.test(after)) || (openPunct.test(inner) && wordChar.test(before));
    if (needsFix && inner.trim()) {
      out += masked.slice(last, s) + `<strong>${inner}</strong>`;
      last = e + 2;
    }
  }
  out += masked.slice(last);
  return out.replace(/\uE000(\d+)\uE001/g, (_, idx) => stash[Number(idx)]);
}

function fixCjkBold(markdown) {
  let inFence = false;
  return markdown.split('\n').map((line) => {
    if (/^\s*```/.test(line)) { inFence = !inFence; return line; }
    if (inFence || !line.includes('**')) return line;
    if (line.startsWith('|')) {
      return line.split('|').map((cell) => fixCjkBoldSegment(cell)).join('|');
    }
    return fixCjkBoldSegment(line);
  }).join('\n');
}

function escapeTableMathPipes(line) {
  // 先保护行内代码 `...`，避免 `$3,620` | `$3,630` 被当成数学公式跨列误改
  const stash = [];
  const masked = line.replace(/`[^`\n]+`/g, (m) => {
    const idx = stash.length;
    stash.push(m);
    return `\uE002${idx}\uE003`;
  });
  // 只匹配真正的未转义行内公式 $...$（绝不匹配转义货币 \$535,000），且不跨“ | ”列分隔符
  const fixed = masked.replace(/(?<!\\)\$(?![\s$])((?:\\\$|[^$\n])+?)(?<![\s\\])\$(?![0-9])/g, (full, tex) => {
    if (!tex.includes('|') || /\s\|\s/.test(tex)) return full;
    return `$${tex.replace(/(?<!\\)\|/g, '\\vert ')}$`;
  });
  return fixed.replace(/\uE002(\d+)\uE003/g, (_, idx) => stash[Number(idx)]);
}

function preprocessMd(markdown) {
  const cleaned = cleanStudyMarkdown(markdown)
    // 表格行内 $...$ 里的绝对值 | 改写为 \vert，避免被 GFM 表格错切为分列符
    .replace(/^(\|.+)$/gm, (line) => escapeTableMathPipes(line));
  return fixCjkBold(cleaned);
}

function makeSlideBtn(sub, deck, pages, label) {
  return `<button type="button" class="slide-ref" data-slide-sub="${sub}" data-slide-deck="${deck}" data-slide-pages="${pages}">${label}</button>`;
}

function normalizeDeck(numStr) {
  if (numStr === '56') return 'CH56';
  return `CH${parseInt(numStr, 10)}`;
}

function deckExists(slideIndex, deck, pagesStr) {
  const d = slideIndex?.[deck];
  if (!d) return false;
  if (!pagesStr || pagesStr === '1') return d.count > 0;
  const first = String(pagesStr).split(/[–\-]/)[0];
  return Boolean(d.pages?.[first]);
}

/**
 * 把已渲染 HTML 中的课件页码引用（如 CH11 - STUDENT.pptx, p.18-19 / Ch.05 S11 / Ch.4 p.30 / S5-S15）
 * 转换成可点击的 <button class="slide-ref">，只在对应课件索引里确实存在该页时才生成按钮。
 */
export function linkSlideRefs(html, subjectId, slideIndex) {
  if (!slideIndex || !Object.keys(slideIndex).length) return html;

  // 逐段处理，记住当前所在章节上下文（例如 Chapter 06 -> CH6）
  let curDeck = null;
  // 按 HTML 标签拆开，只替换非链接/非按钮/非数学块文本及特定 <code>...</code>
  const out = [];
  let i = 0;
  const reTag = /<h[1-4]\b[^>]*>[\s\S]*?<\/h[1-4]>|<code>[^<]*<\/code>|<span class="katex">[\s\S]*?<\/span><\/span>|<a\b[^>]*>[\s\S]*?<\/a>|<button\b[^>]*>[\s\S]*?<\/button>|<[^>]+>/gi;

  const replaceInline = (seg) => {
    const allowS = Boolean(curDeck && (subjectId === 'fin' || subjectId === 'acc'));
    const allowP = Boolean(curDeck && slideIndex[curDeck]);
    // 单次扫描匹配，彻底杜绝已生成的 <button>Ch.XX p.YY</button> 被后续规则二次嵌套替换
    const re = /\bCh\.?\s*0?(\d{1,2})\s*(?:p\.?\s*|S)(\d{1,3})(?:\s*[–\-]\s*S?(\d{1,3}))?|\bS(\d{1,3})(?:\s*[–\-]\s*S?(\d{1,3}))?\b|\bp\.(\d{1,3})(?:\s*[–\-]\s*(\d{1,3}))?\b/gi;
    return seg.replace(re, (m, ch, cp1, cp2, sp1, sp2, pp1, pp2) => {
      if (ch) {
        const deck = normalizeDeck(ch);
        const pages = cp2 ? `${cp1}-${cp2}` : cp1;
        if (!deckExists(slideIndex, deck, pages)) return m;
        return makeSlideBtn(subjectId, deck, pages, cp2 ? `Ch.${ch} p.${cp1}–${cp2}` : `Ch.${ch} p.${cp1}`);
      }
      if (sp1) {
        if (!allowS || m[0] !== 'S') return m;
        const pages = sp2 ? `${sp1}-${sp2}` : sp1;
        if (!deckExists(slideIndex, curDeck, pages)) return m;
        return makeSlideBtn(subjectId, curDeck, pages, sp2 ? `${curDeck} p.${sp1}–${sp2}` : `${curDeck} p.${sp1}`);
      }
      if (pp1) {
        if (!allowP) return m;
        const pages = pp2 ? `${pp1}-${pp2}` : pp1;
        if (!deckExists(slideIndex, curDeck, pages)) return m;
        return makeSlideBtn(subjectId, curDeck, pages, pp2 ? `${curDeck} p.${pp1}–${pp2}` : `${curDeck} p.${pp1}`);
      }
      return m;
    });
  };

  let m;
  while ((m = reTag.exec(html))) {
    if (m.index > i) out.push(replaceInline(html.slice(i, m.index)));
    const tok = m[0];
    if (/^<h[1-4]\b/i.test(tok)) {
      const chM = /(?:Chapter|Ch\.?)\s*0?(\d{1,2})\b/i.exec(tok);
      if (chM) curDeck = normalizeDeck(chM[1]);
      // 标题里的 `Ch.05 S1–S88` / `Ch.4 p.30` / `Ch.24` 同样转为可点击课件按钮
      const linkedHeading = tok.replace(/<code>([^<]+)<\/code>/gi, (full, inner) => {
        const cm = /^Ch\.?\s*0?(\d{1,2})(?:\s+(?:p\.?|S)(\d{1,3})(?:\s*[–\-]\s*S?(\d{1,3}))?)?$/i.exec(inner.trim());
        if (!cm) return full;
        const deck = normalizeDeck(cm[1]);
        curDeck = deck;
        const pages = cm[2] ? (cm[3] ? `${cm[2]}-${cm[3]}` : cm[2]) : '1';
        if (!deckExists(slideIndex, deck, pages)) return full;
        const lbl = cm[2] ? `课件 ${deck} p.${cm[3] ? `${cm[2]}–${cm[3]}` : cm[2]}` : `课件 ${deck}`;
        return makeSlideBtn(subjectId, deck, pages, lbl);
      });
      out.push(linkedHeading);
    } else if (/^<code>/i.test(tok)) {
      const inner = tok.slice(6, -7);
      // A) 商业传意整段代码引用：CH11 - STUDENT.pptx, p.18–19, p.26–27
      const pptM = /^(?:CH|Chapter\s*)(\d{1,2})(?:\s*-\s*STUDENT)?\.pptx(?:,\s*(.+))?$/i.exec(inner.trim());
      if (pptM) {
        const deck = normalizeDeck(pptM[1]);
        curDeck = deck;
        const rest = pptM[2] || '';
        const ranges = [...rest.matchAll(/p\.?\s*(\d{1,3})(?:\s*[–\-]\s*(\d{1,3}))?/gi)];
        if (ranges.length && slideIndex[deck]) {
          const btns = ranges
            .map((r) => {
              const pages = r[2] ? `${r[1]}-${r[2]}` : r[1];
              if (!deckExists(slideIndex, deck, pages)) return null;
              return makeSlideBtn(subjectId, deck, pages, `${deck} p.${r[2] ? `${r[1]}–${r[2]}` : r[1]}`);
            })
            .filter(Boolean);
          out.push(btns.length ? btns.join(' ') : tok);
        } else if (slideIndex[deck]) {
          out.push(makeSlideBtn(subjectId, deck, '1', `课件 ${deck}`));
        } else {
          out.push(tok);
        }
      } else if (/^p\.?\s*\d/i.test(inner.trim()) && curDeck && slideIndex[curDeck]) {
        // B) 如 `p.17, p.20–25`
        const ranges = [...inner.matchAll(/p\.?\s*(\d{1,3})(?:\s*[–\-]\s*(\d{1,3}))?/gi)];
        const btns = ranges
          .map((r) => {
            const pages = r[2] ? `${r[1]}-${r[2]}` : r[1];
            return deckExists(slideIndex, curDeck, pages)
              ? makeSlideBtn(subjectId, curDeck, pages, `${curDeck} p.${r[2] ? `${r[1]}–${r[2]}` : r[1]}`)
              : null;
          })
          .filter(Boolean);
        out.push(btns.length ? btns.join(' ') : tok);
      } else if (/^Ch\.?\s*0?(\d{1,2})(?:\s+(?:p\.?|S)(\d{1,3})(?:\s*[–\-]\s*S?(\d{1,3}))?)?$/i.test(inner.trim())) {
        // C) 如 `Ch.05 S1–S88` / `Ch.4 p.30` / `Ch.24` / `Ch.4`
        const cm = /^Ch\.?\s*0?(\d{1,2})(?:\s+(?:p\.?|S)(\d{1,3})(?:\s*[–\-]\s*S?(\d{1,3}))?)?$/i.exec(inner.trim());
        const deck = normalizeDeck(cm[1]);
        curDeck = deck;
        const pages = cm[2] ? (cm[3] ? `${cm[2]}-${cm[3]}` : cm[2]) : '1';
        if (deckExists(slideIndex, deck, pages)) {
          const lbl = cm[2] ? `课件 ${deck} p.${cm[3] ? `${cm[2]}–${cm[3]}` : cm[2]}` : `课件 ${deck}`;
          out.push(makeSlideBtn(subjectId, deck, pages, lbl));
        } else {
          out.push(tok);
        }
      } else {
        out.push(tok);
      }
    } else {
      out.push(tok);
    }
    i = reTag.lastIndex;
  }
  if (i < html.length) out.push(replaceInline(html.slice(i)));
  return out.join('');
}

/**
 * 把正文中的纯英文括号注释（如 `（Multiple Choice）`、`（Paper A）`）包成轻量的 `<span class="en-note">`，
 * 视觉上突出中文主阅读层，英文原词退居柔和注释层；自动跳过 pre/code/button/a/summary 及标签内部。
 */
export function styleEnglishNotes(html) {
  const skipTag = /<pre\b[^>]*>[\s\S]*?<\/pre>|<code\b[^>]*>[\s\S]*?<\/code>|<button\b[^>]*>[\s\S]*?<\/button>|<a\b[^>]*>[\s\S]*?<\/a>|<summary\b[^>]*>[\s\S]*?<\/summary>|<[^>]+>/gi;
  const enParen = /（([A-Za-z0-9\s.,:;!?'’"“”/\-–—+&%#→←↔=×·()]+)）/g;
  const wrapNotes = (seg) => seg.replace(enParen, (full, inner) => (
    /[A-Za-z]{2}/.test(inner) ? `<span class="en-note">${full}</span>` : full
  ));
  const out = [];
  let i = 0;
  let m;
  while ((m = skipTag.exec(html))) {
    if (m.index > i) out.push(wrapNotes(html.slice(i, m.index)));
    out.push(m[0]);
    i = skipTag.lastIndex;
  }
  if (i < html.length) out.push(wrapNotes(html.slice(i)));
  return out.join('');
}

export function renderDoc(docId, markdown, { linkMap = {}, subjectId = null, slideIndex = null } = {}) {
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
  if (subjectId && slideIndex) html = linkSlideRefs(html, subjectId, slideIndex);
  html = styleEnglishNotes(html);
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
  return cards.map((c) => ({
    ...c,
    front: styleEnglishNotes(md.parseInline(c.front)),
    back: styleEnglishNotes(md.parseInline(c.back)),
  }));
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
