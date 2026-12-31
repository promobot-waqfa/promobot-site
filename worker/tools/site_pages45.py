#!/usr/bin/env python3
# site_pages45: never paint a cached number unless it is under 10 minutes old and the API failed.
import io, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
B = os.path.join(ROOT, "assets/bundle-site4.js")
s = io.open(B, encoding="utf-8").read()
if "__pbStaleGuard" in s:
    print("already guarded")
else:
    old1 = "var next = { guilds: g, members: m, cmds: prev.cmds || null };"
    new1 = "var next = { guilds: g, members: m, cmds: prev.cmds || null, at: Date.now() };"
    old2 = "var next = { guilds: prev.guilds || null, members: prev.members || null, cmds: n };"
    new2 = "var next = { guilds: prev.guilds || null, members: prev.members || null, cmds: n, at: prev.at || Date.now() };"
    old3 = "  setInterval(fromCache, 700);\n  fromCache();\n"
    new3 = ("  /* __pbStaleGuard: cached numbers only after the API fails, and only if younger than 10 minutes */\n"
            "  setTimeout(function () { try { var c = cached(); if (c && (Date.now() - (c.at || 0)) < 600000) paint(c); } catch (e) {} }, 3000);\n")
    for old, new in ((old1, new1), (old2, new2), (old3, new3)):
        if old not in s:
            sys.exit("site_pages45: anchor missing: " + old[:40])
        s = s.replace(old, new, 1)
    io.open(B, "w", encoding="utf-8").write(s)
    print("bundle patched")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    t2 = t.replace('/assets/bundle-site4.js?v=1', '/assets/bundle-site4.js?v=2')
    if t2 != t:
        io.open(p, "w", encoding="utf-8").write(t2)
        print("bumped", rel)
print("done")
