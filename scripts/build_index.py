#!/usr/bin/env python3
"""Build index.json from stories/*.md (standard library only).

Run from anywhere:  python3 scripts/build_index.py
Use --check to exit 1 if index.json is out of date (for CI).
"""
import json
import re
import sys
import subprocess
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
        "published_at": "",
        "words": len(text.split()),
        "path": "stories/" + path.name,
    }


def build():
    previous = {}
    if OUT.exists():
        try:
            previous = {
                item["slug"]: item.get("published_at", "")
                for item in json.loads(OUT.read_text(encoding="utf-8")).get("stories", [])
            }
        except (ValueError, KeyError, TypeError):
            pass

    stories = [parse(p) for p in sorted(STORIES.glob("*.md"))]
    for story in stories:
        # An explicit published_at in index.json wins (manual chronology);
        # otherwise use the original add-to-repository commit, not later edits.
        try:
            result = subprocess.run(
                ["git", "log", "--diff-filter=A", "--format=%aI", "--", story["path"]],
                cwd=ROOT, capture_output=True, text=True, check=False,
            )
            git_timestamp = next(
                (line.strip() for line in result.stdout.splitlines() if line.strip()), ""
            )
        except OSError:
            git_timestamp = ""
        story["published_at"] = previous.get(story["slug"], "") or git_timestamp

    # Newest publication first. Keep undated entries at the bottom.
    stories.sort(
        key=lambda s: (bool(s["published_at"]), s["published_at"] or s["date"], s["title"].lower()),
        reverse=True,
    )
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
