// 用法：node tools/build-content.mjs  → 生成 content/ 和 vendor/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { subjects, docs, cramSheets } from './sources.mjs';
import { plan } from './plan.mjs';
import { renderDoc, extractCards, renderCards, resolvePlan, buildCramHtml, hash } from './lib.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// 在 Cloudflare 等云端构建环境没有本地 D 盘源讲义时，直接复用已提交的 dist/
if (!fs.existsSync(docs[0].src) && fs.existsSync(path.join(root, 'dist', 'index.html'))) {
  console.log('检测到云端环境，直接使用已打包的 dist/ 目录。');
  process.exit(0);
}
const out = path.join(root, 'content');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'docs'), { recursive: true });
fs.mkdirSync(path.join(out, 'cram'), { recursive: true });
fs.mkdirSync(path.join(out, 'slides'), { recursive: true });

// 读取预提取的 5 科课件页码摘要，并复制到 content/slides/
const slidesCacheDir = path.join(root, 'tools', 'slides-cache');
const slidesBySub = {};
if (fs.existsSync(slidesCacheDir)) {
  for (const f of fs.readdirSync(slidesCacheDir)) {
    if (!f.endsWith('.json')) continue;
    const subId = f.replace(/\.json$/, '');
    const raw = fs.readFileSync(path.join(slidesCacheDir, f), 'utf8');
    slidesBySub[subId] = JSON.parse(raw);
    fs.writeFileSync(path.join(out, 'slides', f), raw);
  }
}

const linkMap = {
  ...Object.fromEntries(docs.map((d) => [path.basename(d.src), d.id])),
  'final-review-focus-zh.md': 'bc-focus',
  'answer-templates.md': 'bc-templates',
  'study-checklist.md': 'bc-checklist',
};
const manifestDocs = [];
const htmlByDocId = {};
let cards = [];
let fingerprint = '';
let slideBtnCount = 0;

for (const d of docs) {
  const md = fs.readFileSync(d.src, 'utf8').replace(/\r\n/g, '\n');
  const { html, headings, checks } = renderDoc(d.id, md, { linkMap, subjectId: d.subject, slideIndex: slidesBySub[d.subject] });
  slideBtnCount += (html.match(/class="slide-ref"/g) || []).length;
  htmlByDocId[d.id] = html;
  fs.writeFileSync(path.join(out, 'docs', `${d.id}.html`), html);
  fingerprint += hash(html);
  manifestDocs.push({
    id: d.id, subject: d.subject, title: d.title,
    headings: headings.map(({ level, text, slug, checks: c }) => ({ level, text, slug, checks: c })),
    checks: checks.map((c) => c.id),
  });
  if (d.cards) {
    const c = extractCards(d.id, md, d.cards);
    if (!c.length) console.warn(`⚠ ${d.id} 没抽到卡片`);
    cards = cards.concat(renderCards(c).map((x) => ({ ...x, subject: d.subject })));
  }
  console.log(`${d.id.padEnd(15)} ${String(headings.length).padStart(3)} 标题  ${String(checks.length).padStart(4)} 勾选项  ${d.cards ? cards.filter((x) => x.docId === d.id).length + ' 卡' : ''}`);
}

const manifest = { docs: manifestDocs };
const resolved = resolvePlan(plan, manifest);
const cramMeta = {};
for (const [subId, cfg] of Object.entries(cramSheets)) {
  const cramHtml = buildCramHtml(subId, cfg, manifest, htmlByDocId);
  fs.writeFileSync(path.join(out, 'cram', `${subId}.html`), cramHtml);
  fingerprint += hash(cramHtml);
  cramMeta[subId] = { subtitle: cfg.subtitle, count: cfg.sections.length };
}
const uiFiles = [...walk(path.join(root, 'styles')), ...walk(path.join(root, 'src'))].sort();
const uiHash = uiFiles.map((f) => hash(fs.readFileSync(path.join(root, f), 'utf8'))).join('');
const version = hash(fingerprint + JSON.stringify(resolved) + JSON.stringify(cards) + uiHash);
const data = { version, builtAt: new Date().toISOString(), subjects, docs: manifestDocs, plan: resolved, cards, cram: cramMeta, slideDecks: Object.fromEntries(Object.entries(slidesBySub).map(([k, v]) => [k, Object.keys(v)])) };
fs.writeFileSync(path.join(out, 'data.json'), JSON.stringify(data));
console.log(`\n共 ${cards.length} 张卡，${resolved.length} 个计划条目，6 份考前急救页，${slideBtnCount} 个可点击课件页码，版本 ${version}`);

// vendor
const nm = path.join(root, 'node_modules');
const vendor = path.join(root, 'vendor');
fs.rmSync(vendor, { recursive: true, force: true });
const cp = (from, to) => fs.cpSync(path.join(nm, from), path.join(vendor, to), { recursive: true });
cp('katex/dist/katex.min.css', 'katex/katex.min.css');
cp('katex/dist/fonts', 'katex/fonts');
cp('ts-fsrs/dist/index.umd.js', 'ts-fsrs.umd.js');
cp('mermaid/dist/mermaid.esm.min.mjs', 'mermaid/mermaid.esm.min.mjs');
fs.cpSync(path.join(nm, 'mermaid/dist/chunks/mermaid.esm.min'), path.join(vendor, 'mermaid/chunks/mermaid.esm.min'), {
  recursive: true,
  filter: (src) => !src.endsWith('.map'),
});

// 给 service worker 写入版本号与预缓存列表
const swTpl = path.join(root, 'sw.template.js');
if (fs.existsSync(swTpl)) {
  const shell = ['./', 'index.html', 'manifest.webmanifest', 'content/data.json',
    ...walk(path.join(root, 'styles')), ...walk(path.join(root, 'src')), ...walk(path.join(root, 'icons')),
    ...walk(path.join(out, 'docs')), ...walk(path.join(out, 'cram')), ...walk(path.join(out, 'slides')),
    'vendor/ts-fsrs.umd.js', 'vendor/katex/katex.min.css',
    ...walk(path.join(vendor, 'katex', 'fonts')).filter((f) => f.endsWith('.woff2'))];
  const sw = fs.readFileSync(swTpl, 'utf8').replace('__VERSION__', version).replace('__PRECACHE__', JSON.stringify(shell, null, 1));
  fs.writeFileSync(path.join(root, 'sw.js'), sw);
}

// 打包纯静态发布目录 dist/（供 Cloudflare Pages / Netlify / GitHub Pages 直接部署）
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
for (const item of ['index.html', 'manifest.webmanifest', 'sw.js', 'styles', 'src', 'icons', 'content', 'vendor']) {
  const srcPath = path.join(root, item);
  if (fs.existsSync(srcPath)) fs.cpSync(srcPath, path.join(dist, item), { recursive: true });
}
fs.writeFileSync(path.join(dist, '.nojekyll'), '');

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [path.relative(root, p).split(path.sep).join('/')];
  });
}
