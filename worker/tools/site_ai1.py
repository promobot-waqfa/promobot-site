#!/usr/bin/env python3
"""PromoBot site: put assets/ai1.js in place and load it from all three shells."""
import os, re, subprocess

OLD = "assets/ai1 (2).js"
NEW = "assets/ai1.js"
if os.path.exists(OLD) and not os.path.exists(NEW):
    subprocess.run(["git", "mv", OLD, NEW], check=True)
    print("renamed", OLD, "->", NEW)
elif os.path.exists(OLD) and os.path.exists(NEW):
    subprocess.run(["git", "rm", "-q", OLD], check=True)
    print("removed duplicate", OLD)

TAG = '<script src="/assets/ai1.js?v=1"></script>'
for p in ["index.html", "ar/index.html", "en/index.html"]:
    if not os.path.exists(p):
        print("missing", p); continue
    s = open(p, encoding="utf-8").read()
    if "/assets/ai1.js" in s:
        print("already", p); continue
    m = re.search(r'<script[^>]*/assets/patch56\.js[^>]*></script>', s)
    if m:
        s = s[:m.end()] + "\n" + TAG + s[m.end():]
    else:
        s = s.replace("</body>", TAG + "\n</body>", 1)
    open(p, "w", encoding="utf-8").write(s)
    print("patched", p)
