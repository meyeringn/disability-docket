#!/usr/bin/env python3
"""Weekly check. Lists new Council items about disability, and committee activity on items already in the docket.
Prints Markdown for a person to review, or nothing. It never changes the site.

    python3 scripts/check_updates.py /tmp/council
"""
import json, re, sys, tomllib
from pathlib import Path

SRC, ROOT = Path(sys.argv[1]), Path(__file__).resolve().parent.parent
WORDS = re.compile(r"disabilit|disabled|special needs|accessib|wheelchair|paratransit|\bdeaf|hard of hearing|\bblind\b|sign language|autis|braille|curb ramp|service animal|\bADA\b|neurodiver|dyslex|cerebral palsy|down syndrome", re.I)
docket = json.loads((ROOT / "data/docket.json").read_text())
ours = {n: i for i in docket for n in i["files"]}
seen = set(ours) | {l.strip() for l in (ROOT / "data/reviewed.txt").read_text().splitlines() if l.strip() and not l.startswith("#")}
text = (ROOT / "js/items.js").read_text()
built = {n: e for e in json.loads(text[text.index("["):text.rindex("];") + 1]) for n in e["files"]}
new, moved = [], []


def clean(s):
    """Titles are other people's text: strip Markdown and @mentions before quoting them."""
    return re.sub(r"[\[\]<>`@*_|]", "", " ".join((s or "").split()))[:240]


for f in sorted((SRC / "bills").glob("202*/*.toml")):
    d = tomllib.loads(f.read_text())
    n = d["file_number"]
    if n in ours:
        e = built[n]
        known = {e["filed"], e["acted"], e["signed"], *e["taken_up"], *(h["date"] for h in e["hearings"])}
        later = sorted({a["date"] for a in d.get("actions", [])} - known)
        later = [x for x in later if x > max(k for k in known if k)]
        if later:
            moved.append(f"- `{n}` new activity on {', '.join(later)}, now {clean(d.get('status'))} ({d['url']})")
    elif n not in seen and d.get("work_kind") not in ("ceremonial", "communication") and WORDS.search(d.get("title") or ""):
        new.append(f"- `{n}` {clean(d['title'])} ({d['url']})")
if moved:
    print("## Docket items that moved\n\n" + "\n".join(moved) + "\n")
if new:
    print("## New items to review\n\nAdd the ones that belong to `data/docket.json`, or list the number in `data/reviewed.txt`.\n\n" + "\n".join(new[:60]))
