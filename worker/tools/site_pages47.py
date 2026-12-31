#!/usr/bin/env python3
# site_pages47: keep the activity panel mounted when the app re-renders the view.
import io, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
B = os.path.join(ROOT, "assets/bundle-site4.js")
s = io.open(B, encoding="utf-8").read()
if "__pbActKeep" in s:
    print("already guarded")
else:
    OLD = 'var old = document.getElementById("pbActPage"); if (old) old.remove(); soon(); });\n})();'
    NEW = ('var old = document.getElementById("pbActPage"); if (old) old.remove(); soon(); });\n'
           '  /* __pbActKeep: keep the activity panel mounted when the app re-renders the view */\n'
           '  setInterval(function () { try { if (gidFromHash() && S.form && !document.getElementById("pbActPage")) paint(); } catch (e) {} }, 700);\n'
           '})();')
    if OLD not in s:
        sys.exit("site_pages47: act1 anchor not found")
    s = s.replace(OLD, NEW, 1)
    io.open(B, "w", encoding="utf-8").write(s)
    print("watchdog added")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    t2 = t.replace('/assets/bundle-site4.js?v=3', '/assets/bundle-site4.js?v=4')
    if t2 != t:
        io.open(p, "w", encoding="utf-8").write(t2)
        print("bumped", rel)
print("done")
