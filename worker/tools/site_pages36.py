#!/usr/bin/env python3
# site_pages36: drop the old tabs feature block and load the hero-pinned features wrapper.
import io, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
L = os.path.join(ROOT, "assets/landing16.js")
s = io.open(L, encoding="utf-8").read()
if "fxSection" in s:
    i = s.find("function fxSection(")
    if i < 0:
        sys.exit("site_pages36: fxSection not found")
    j = s.index("{", i)
    depth = 0
    end = -1
    for p in range(j, len(s)):
        c = s[p]
        if c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                end = p + 1
                break
    if end < 0:
        sys.exit("site_pages36: unbalanced fxSection")
    s = s[:i] + s[end:]
    s = s.replace("+ fxSection()", "", 1)
    s = s.replace("fxSection()", "", 1)
    io.open(L, "w", encoding="utf-8").write(s)
    print("old tabs block removed")
else:
    print("old tabs block already gone")
TAG = '<script src="/assets/feat6.js?v=1"></script>'
anchor = '<script src="/assets/feat5.js?v=1"></script>'
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    if "feat6.js" in t:
        print("already", rel); continue
    if anchor not in t:
        raise SystemExit("site_pages36: feat5 tag missing in " + rel)
    io.open(p, "w", encoding="utf-8").write(t.replace(anchor, anchor + "\n" + TAG, 1))
    print("wired", rel)
print("done")
