#!/usr/bin/env python3
# site_pages41: one deferred script for the landing extras instead of eight blocking ones.
import io, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PARTS = ["feat1.js", "feat2.js", "feat3.js", "feat4.js", "feat5.js", "feat6.js", "feat7.js", "feat8.js"]
out = []
for name in PARTS:
    p = os.path.join(ROOT, "assets", name)
    if os.path.exists(p):
        out.append(io.open(p, encoding="utf-8").read())
if not out:
    sys.exit("site_pages41: no parts found")
bundle = "\n".join(out)
io.open(os.path.join(ROOT, "assets/feat-all.js"), "w", encoding="utf-8").write(bundle)
print("feat-all.js", len(bundle))
TAG = '<script src="/assets/feat-all.js?v=1" defer></script>'
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    if "feat-all.js" in t:
        print("already", rel); continue
    first = None
    for name in PARTS:
        m = re.search(r'[ \t]*<script[^>]*src="/assets/' + re.escape(name) + r'[^"]*"[^>]*></script>\s*', t)
        if m:
            if first is None:
                first = m.start()
            t = t[:m.start()] + t[m.end():]
    if first is None:
        raise SystemExit("site_pages41: no feat tags in " + rel)
    t = t[:first] + TAG + "\n" + t[first:]
    io.open(p, "w", encoding="utf-8").write(t)
    print("bundled", rel)
print("done")
