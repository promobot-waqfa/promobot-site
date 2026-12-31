#!/usr/bin/env python3
# site_pages62: the six feature cards render on the features page.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TAGS = [
    '<script src="/assets/featcards1.js?v=1"></script>',
    '<script src="/assets/featcards2.js?v=1"></script>',
    '<script src="/assets/featmove1.js?v=1"></script>',
]
for name in ("featcards1.js", "featcards2.js", "featmove1.js"):
    if not os.path.exists(os.path.join(ROOT, "assets", name)):
        raise SystemExit("site_pages62: assets/" + name + " is missing")
fp = os.path.join(ROOT, "features.html")
t = io.open(fp, encoding="utf-8").read()
if "pbFeatMount" not in t:
    if '<div class="tools">' not in t:
        raise SystemExit("site_pages62: mount anchor missing")
    t = t.replace('<div class="tools">', '<section id="pbFeatMount"></section>\n<div class="tools">', 1)
missing = [x for x in TAGS if x not in t]
if missing:
    t = t.replace("</body>", "\n".join(missing) + "\n</body>", 1)
io.open(fp, "w", encoding="utf-8").write(t)
print("features wired", len(missing), "tags")
print("done")
