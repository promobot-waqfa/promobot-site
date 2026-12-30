#!/usr/bin/env python3
# site_pages29: only the approved landing; real numbers from /api/public.
import io, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def read(rel):
    return io.open(os.path.join(ROOT, rel), encoding="utf-8").read()
def write(rel, txt):
    io.open(os.path.join(ROOT, rel), "w", encoding="utf-8").write(txt)
def cut_function(src, header, repl):
    """"""
    i = src.find(header)
    if i < 0:
        return src, False
    j = src.index("{", i)
    depth = 0
    end = -1
    for p in range(j, len(src)):
        c = src[p]
        if c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                end = p + 1
                break
    if end < 0:
        sys.exit("site_pages29: unbalanced braces for " + header)
    return src[:i] + repl + src[end:], True
ASSET16 = "assets/landing16.js"
s = read(ASSET16)
if '/api/public"' in s:
    print("landing16 wired")
else:
    anchor = "    state.loaded = true;"
    if s.count(anchor) != 1:
        sys.exit("site_pages29: anchor count=%d" % s.count(anchor))
    block = (
        '    try {\n'
        '      var r3 = await fetch(API + "/api/public", { cache: "no-store" });\n'
        '      var j3 = await r3.json();\n'
        '      if (j3 && j3.stats) { state.stats = { guilds: j3.stats.guilds, members: j3.stats.members, cmds: state.cmds }; }\n'
        '    } catch (e) {}\n'
    )
    s = s.replace(anchor, block + anchor, 1)
    write(ASSET16, s)
    print("landing16 stats")
APP = "assets/app4s.js"
a = read(APP)
a2, ok = cut_function(a, "function viewLandingV2(", "")
if ok:
    print("v2 fn removed")
old_route = "view.innerHTML = S.pub ? viewLandingV2() : '<div class=\"list\">'+'<div class=\"skel\" style=\"height:240px\"></div>'+'</div>';"
new_route = "view.innerHTML = '<div class=\"list\">'+'<div class=\"skel\" style=\"height:240px\"></div>'+'</div>';"
if old_route in a2:
    a2 = a2.replace(old_route, new_route, 1)
    print("route clean")
if "viewLandingV2" in a2:
    sys.exit("site_pages29: viewLandingV2 still referenced in app4s")
write(APP, a2)
BUNDLE = "assets/app.81d8f2cf-1z.js"
b = read(BUNDLE)
b2, ok = cut_function(b, "function viewLanding(", "function viewLanding(){return '<div class=\"list\"><div class=\"skel\" style=\"height:240px\"></div></div>';}")
if ok:
    write(BUNDLE, b2)
    print("bundle clean")
P29 = "assets/patch29.js"
p = read(P29)
p2, ok1 = cut_function(p, "function wrapLanding(", "")
p3, ok2 = cut_function(p2, "function installLanding(", "")
p3 = p3.replace("    wrapLanding();\n", "").replace("    installLanding();\n", "")
p3 = p3.replace("wrapLanding();", "").replace("installLanding();", "")
p3 = p3.replace("viewLandingV2 / viewPricingPage", "viewPricingPage")
if "viewLandingV2" in p3:
    sys.exit("site_pages29: viewLandingV2 still referenced in patch29")
write(P29, p3)
print("patch29 clean",ok1,ok2)
TAGS = [
    ("/assets/app.81d8f2cf-1z.js?v=13", "/assets/app.81d8f2cf-1z.js?v=14"),
    ("/assets/app4s.js?v=20261227h", "/assets/app4s.js?v=20261230a"),
    ("/assets/patch29.js?v=17", "/assets/patch29.js?v=18"),
    ("/assets/landing16.js?v=20", "/assets/landing16.js?v=21"),
]
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    t = read(rel)
    t = re.sub(r'\s*<script[^>]*src="/assets/landing30\.js[^"]*"[^>]*></script>', "", t)
    for old, new in TAGS:
        t = t.replace(old, new)
    write(rel, t)
    print("html",rel)
p30 = os.path.join(ROOT, "assets", "landing30.js")
if os.path.exists(p30):
    os.remove(p30)
    print("landing30 deleted")
print("done")
