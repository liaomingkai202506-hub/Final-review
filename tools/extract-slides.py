# 从本地 5 门课的课件中提取精简页码要点摘要，输出到 tools/slides-cache/<subject>.json
# 仅保留每页标题 + 精简要点（去掉版权声明与样板页脚），供前端「点击页码弹出课件摘要抽屉」使用。
import glob
import json
import os
import re
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "tools" / "slides-cache"
OUT.mkdir(parents=True, exist_ok=True)

BOILERPLATE = re.compile(
    r"(©|copyright|all rights reserved|pearson education|mcgraw[- ]?hill|no reproduction|"
    r"authorized only|wild and shaw|fundamental accounting principles|instructors:|"
    r"cheang ka io|estrela|academic year|macau university|wanghuan@|dr wang huan|"
    r"business psychology and organizational behaviour|fourteenth edition|global edition|"
    r"slide\s*\d+[-–]\d+|^\d+$|^\d+\s*/\s*\d+$)",
    re.I,
)


def clean_lines(raw_lines, max_points=6, max_chars=420):
    seen = set()
    cleaned = []
    total = 0
    for line in raw_lines:
        s = re.sub(r"\s+", " ", str(line)).strip(" •·▪◦-*–—\t")
        if not s or len(s) < 2:
            continue
        if BOILERPLATE.search(s):
            continue
        key = s.lower()
        if key in seen:
            continue
        seen.add(key)
        if len(s) > 160:
            s = s[:157] + "…"
        if total + len(s) > max_chars and cleaned:
            break
        cleaned.append(s)
        total += len(s)
        if len(cleaned) >= max_points:
            break
    return cleaned


def pack_page(title, points):
    t = re.sub(r"\s+", " ", str(title or "")).strip()
    if BOILERPLATE.search(t):
        t = ""
    pts = clean_lines(points)
    if not t and pts:
        t = pts.pop(0)
    return {"t": t[:90], "p": pts}


def extract_bc():
    src_dir = Path(r"D:\codex学习\bcom009-reextract-2026-12-16\output\extracted\slides")
    decks = {}
    for fp in sorted(src_dir.glob("*.md")):
        name = fp.stem
        m = re.search(r"(?:CH|Chapter\s*)(\d+)", name, re.I)
        if not m:
            continue
        num = m.group(1)
        deck_id = "CH56" if num == "56" else f"CH{int(num)}"
        text = fp.read_text(encoding="utf-8", errors="ignore")
        parts = re.split(r"^## Slide (\d+)\b[^\n]*$", text, flags=re.M)
        pages = {}
        deck_title = deck_id
        for i in range(1, len(parts), 2):
            pno = parts[i]
            body = parts[i + 1]
            tm = re.search(r"\*\*页面标题\*\*[：:]\s*(.+)", body)
            title = tm.group(1).strip() if tm else ""
            bm = re.search(r"### 正文与要点\s*\n([\s\S]*?)(?:\n### |\n---|\Z)", body)
            pts = []
            if bm:
                for ln in bm.group(1).splitlines():
                    ln = ln.strip()
                    if ln.startswith("- "):
                        pts.append(ln[2:])
            page = pack_page(title, pts)
            if pno == "1" and page["p"]:
                deck_title = f"{deck_id} · {page['p'][-1]}"
            pages[pno] = page
        decks[deck_id] = {"title": deck_title, "count": len(pages), "pages": pages}
    return decks


def extract_fin():
    pat = r"C:\Users\KAI L\.gemini\antigravity\brain\584f79c6-6d69-4061-803f-dc8ef30cd403\.user_uploaded\*.pptx"
    decks = {}
    for fp in sorted(glob.glob(pat)):
        with zipfile.ZipFile(fp) as z:
            slides = sorted(
                [n for n in z.namelist() if re.match(r"^ppt/slides/slide\d+\.xml$", n)],
                key=lambda x: int(re.search(r"(\d+)\.xml$", x).group(1)),
            )
            pages = {}
            ch_num = None
            ch_title = ""
            for idx, sname in enumerate(slides, 1):
                root = ET.fromstring(z.read(sname))
                paras = []
                for p in root.iter():
                    if p.tag.endswith("}p"):
                        txt = "".join(e.text for e in p.iter() if e.tag.endswith("}t") and e.text).strip()
                        if txt:
                            paras.append(txt)
                if idx == 1:
                    joined = " | ".join(paras)
                    cm = re.search(r"Chapter\s+0?(\d+)", joined, re.I)
                    if cm:
                        ch_num = int(cm.group(1))
                    for p in paras:
                        if not re.match(r"Chapter\s+\d+", p, re.I) and not BOILERPLATE.search(p):
                            ch_title = p
                            break
                title = paras[0] if paras else ""
                pages[str(idx)] = pack_page(title, paras[1:])
            if ch_num is not None:
                deck_id = f"CH{ch_num}"
                decks[deck_id] = {
                    "title": f"Ch.{ch_num:02d} · {ch_title}" if ch_title else f"Ch.{ch_num:02d}",
                    "count": len(pages),
                    "pages": pages,
                }
    return decks


def extract_psy():
    src_dir = Path(r"D:\Antigravity学习\管理心理学\课程资料与课件提取\课件提取文字_MPsy_extracted")
    decks = {}
    for fp in sorted(src_dir.glob("*.md")):
        m = re.search(r"Ch(\d+)", fp.stem, re.I)
        if not m:
            continue
        ch_num = int(m.group(1))
        deck_id = f"CH{ch_num}"
        text = fp.read_text(encoding="utf-8", errors="ignore")
        parts = re.split(r"<!--\s*Slide number:\s*(\d+)\s*-->", text)
        pages = {}
        deck_title = f"Ch.{ch_num}"
        for i in range(1, len(parts), 2):
            pno = parts[i]
            body = parts[i + 1]
            lines = []
            title = ""
            for ln in body.splitlines():
                ln = ln.strip()
                if not ln or ln.startswith("!["):
                    continue
                if ln.startswith("#") and not title:
                    title = ln.lstrip("# ").strip()
                else:
                    lines.append(ln.lstrip("#-•* ").strip())
            page = pack_page(title, lines)
            if pno == "1" and page["t"]:
                deck_title = f"Ch.{ch_num} · {page['t']}"
            pages[pno] = page
        decks[deck_id] = {"title": deck_title, "count": len(pages), "pages": pages}
    return decks


def extract_law():
    pat = r"C:\Users\KAI L\.gemini\antigravity\brain\7ef337b0-0735-49bc-9079-b9f36f917484\.user_uploaded\*.pdf"
    decks = {}
    for fp in sorted(glob.glob(pat)):
        reader = PdfReader(fp)
        first = " ".join((reader.pages[0].extract_text() or "").split())
        m = re.search(r"CHAPTER\s+(\d+)\s+(.+?)(?:INSTRUCTORS|$)", first, re.I)
        if not m:
            continue
        ch_num = int(m.group(1))
        ch_title = m.group(2).strip().title()
        deck_id = f"CH{ch_num}"
        pages = {}
        for idx, page in enumerate(reader.pages, 1):
            raw_text = page.extract_text() or ""
            # 修复 PDF 断词连字符与单字折行，合并成自然要点
            raw_text = re.sub(r"-\s*\n\s*", "", raw_text)
            lines = []
            buf = ""
            for ln in raw_text.splitlines():
                s = re.sub(r"\s+", " ", ln).strip()
                if not s or BOILERPLATE.search(s):
                    continue
                if s.startswith(("•", "▪", "-", "–", "1.", "2.", "3.", "4.", "5.", "Art.", "第")):
                    if buf:
                        lines.append(buf)
                    buf = s
                elif buf and len(buf) < 90 and not buf.endswith((".", "。", ":", "：", "?", "？", ";", "；")):
                    buf = f"{buf} {s}"
                else:
                    if buf:
                        lines.append(buf)
                    buf = s
            if buf:
                lines.append(buf)
            title = lines[0] if lines else f"Ch.{ch_num} p.{idx}"
            pages[str(idx)] = pack_page(title, lines[1:])
        decks[deck_id] = {"title": f"Ch.{ch_num} · {ch_title}", "count": len(pages), "pages": pages}
    return decks


def extract_acc():
    src_dir = Path(r"C:\Users\KAI L\.gemini\antigravity\brain\34e91eec-f1ae-47db-a08c-58eeba3890aa\scratch")
    decks = {}
    for fp in sorted(src_dir.glob("ch*_text.txt")):
        m = re.search(r"ch(\d+)_text", fp.stem, re.I)
        if not m:
            continue
        ch_num = int(m.group(1))
        deck_id = f"CH{ch_num}"
        text = fp.read_text(encoding="utf-8", errors="ignore")
        parts = re.split(r"^---\s*Slide\s+(\d+)\s*---$", text, flags=re.M)
        pages = {}
        deck_title = f"Ch.{ch_num}"
        for i in range(1, len(parts), 2):
            pno = parts[i]
            lines = [ln.strip() for ln in parts[i + 1].splitlines() if ln.strip()]
            title = lines[0] if lines else ""
            page = pack_page(title, lines[1:])
            if pno == "1" and page["t"]:
                deck_title = f"Ch.{ch_num} · {page['t']}"
            pages[pno] = page
        decks[deck_id] = {"title": deck_title, "count": len(pages), "pages": pages}
    return decks


def main():
    jobs = [("bc", extract_bc), ("fin", extract_fin), ("psy", extract_psy), ("law", extract_law), ("acc", extract_acc)]
    for sub, fn in jobs:
        data = fn()
        target = OUT / f"{sub}.json"
        raw = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
        target.write_text(raw, encoding="utf-8")
        total_pages = sum(d["count"] for d in data.values())
        print(f"{sub:6s} {len(data):2d} decks  {total_pages:4d} pages  {len(raw)/1024:6.1f} KB")


if __name__ == "__main__":
    main()
