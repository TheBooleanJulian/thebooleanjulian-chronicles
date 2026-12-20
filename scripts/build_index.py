#!/usr/bin/env python3
"""Build index.json from stories/*.md (standard library only).

Run from anywhere:  python3 scripts/build_index.py
Use --check to exit 1 if index.json is out of date (for CI).
"""
import json
import re
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STORIES = ROOT / "stories"
OUT = ROOT / "index.json"


def parse(path):
    text = path.read_text(encoding="utf-8")
    title, summary, seen_title = path.stem.replace("-", " "), "", False
    for line in text.splitlines():
        line = line.strip()
        if not seen_title:
            m = re.match(r"^#\s+(.*)$", line)
            if m:
                title, seen_title = m.group(1), True
            continue
        if line:  # first non-empty line after the title is the optional italic subtitle
            if line.startswith("*") and line.endswith("*") and not line.startswith("**"):
                summary = line[1:-1].strip()
            break
    date = ""
    m = re.search(r"^\*?Date:\s*(\d{1,2} \w+ \d{4})\*?\s*$", text, re.MULTILINE)
    if m:
        try:
            date = datetime.strptime(m.group(1), "%d %B %Y").date().isoformat()
        except ValueError:
            pass
    return {
        "slug": path.stem,
        "title": title,
        "summary": summary,
        "date": date,
        "words": len(text.split()),
        "path": "stories/" + path.name,
    }


def build():
    stories = [parse(p) for p in sorted(STORIES.glob("*.md"))]
    # newest first; undated stories last, then by title
    stories.sort(key=lambda s: s["title"].lower())
    stories.sort(key=lambda s: s["date"], reverse=True)
    return json.dumps({"stories": stories}, indent=2, ensure_ascii=False) + "\n"


if __name__ == "__main__":
    new = build()
    if "--check" in sys.argv:
        old = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
        if old != new:
            print("index.json is out of date: run python3 scripts/build_index.py")
            sys.exit(1)
        print("index.json is up to date")
    else:
        OUT.write_text(new, encoding="utf-8")
        print("wrote %s (%d stories)" % (OUT.name, len(json.loads(new)["stories"])))
