#!/usr/bin/env python3
# site_pages26.py — إلغاء الرجوع: نحذف landing16 من الصفحات الثلاث ونرجّع جسم viewLandingV2 من تاريخ git.
import io, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ASSET = os.path.join(ROOT, "assets", "app4s.js")

def git(*args):
    return subprocess.run(["git"] + list(args), cwd=ROOT, capture_output=True, text=True)

s = io.open(ASSET, encoding="utf-8").read()
if "__pbV2Off" in s:
    log = git("log", "--format=%H", "--", "assets/app4s.js")
    commits = [c for c in (log.stdout or "").split() if c]
    restored = False
    for c in commits:
        show = git("show", c + ":assets/app4s.js")
        body = show.stdout or ""
        if not body or "__pbV2Off" in body:
            continue
        io.open(ASSET, "w", encoding="utf-8").write(body)
        print("restored app4s.js from", c[:8])
        restored = True
        break
    if not restored:
        sys.exit("site_pages26: could not find a pre-revert app4s.js in git history")
else:
    print("app4s.js has no revert stub")

for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    before = t
    t = re.sub(r'\n?\s*<script src="/assets/landing16\.js[^"]*"></script>', "", t)
    if t != before:
        io.open(p, "w", encoding="utf-8").write(t)
        print("landing16 removed from", rel)
    else:
        print("no landing16 in", rel)
