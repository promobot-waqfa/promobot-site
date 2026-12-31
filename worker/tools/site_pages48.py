#!/usr/bin/env python3
# site_pages48: hero bundle first, everything else after load; never wipe the rendered hero.
import io, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MARK = re.compile(r'/\* ---- ([^ ]+\.js) ---- \*/\n')
CRIT = ["app.81d8f2cf-1z.js", "app4s.js", "landing16.js", "feat-all.js"]

parts = []
for name in ["bundle-site3.js", "bundle-site4.js"]:
    p = os.path.join(ROOT, "assets", name)
    if not os.path.exists(p):
        continue
    s = io.open(p, encoding="utf-8").read()
    ms = list(MARK.finditer(s))
    for i, m in enumerate(ms):
        end = ms[i + 1].start() if i + 1 < len(ms) else len(s)
        parts.append([m.group(1), s[m.end():end]])
if not parts:
    sys.exit("site_pages48: no parts")
by_name = {}
for i, (n, body) in enumerate(parts):
    by_name.setdefault(n, i)

hero, rest = [], []
for n, body in parts:
    (hero if n in CRIT else rest).append((n, body))
if len(hero) < 3:
    sys.exit("site_pages48: hero parts missing: %s" % [n for n, _ in hero])

hero_js = "\n".join("/* ---- %s ---- */\n" % n + b for n, b in hero)
OLD_ROUTE = "view.innerHTML = '<div class=\"list\">'+'<div class=\"skel\" style=\"height:240px\"></div>'+'</div>';"
NEW_ROUTE = "if(!document.getElementById(\"pbLd2Hero\")) view.innerHTML = '<div class=\"list\">'+'<div class=\"skel\" style=\"height:240px\"></div>'+'</div>';"
if OLD_ROUTE in hero_js:
    hero_js = hero_js.replace(OLD_ROUTE, NEW_ROUTE, 1)
    print("route guarded")
elif NEW_ROUTE not in hero_js:
    print("WARN: landing route line not found")
io.open(os.path.join(ROOT, "assets/hero-site.js"), "w", encoding="utf-8").write(hero_js)
io.open(os.path.join(ROOT, "assets/rest-site.js"), "w", encoding="utf-8").write(
    "\n".join("/* ---- %s ---- */\n" % n + b for n, b in rest))
print("hero", len(hero), "rest", len(rest))

LOADER = ('<script>(function(){function go(){if(window.__pbRest)return;window.__pbRest=1;'
          'var s=document.createElement("script");s.src="/assets/rest-site.js?v=1";'
          's.onload=function(){try{window.dispatchEvent(new Event("resize"));}catch(e){}};'
          'document.body.appendChild(s);}'
          'if(document.readyState==="complete")setTimeout(go,0);else window.addEventListener("load",go);'
          'setTimeout(go,5000);})();</script>')
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    if "hero-site.js" in t:
        print("already", rel); continue
    t2 = re.sub(r'[ \t]*<script[^>]*src="/assets/bundle-site\d+\.js[^"]*"[^>]*></script>', "", t)
    if t2 == t:
        sys.exit("site_pages48: no bundle tags in " + rel)
    first = t.find("</body>")
    if first < 0:
        sys.exit("site_pages48: no body end in " + rel)
    inject = '<script src="/assets/hero-site.js?v=1"></script>\n' + LOADER + "\n"
    t2 = t2.replace("</body>", inject + "</body>", 1)
    io.open(p, "w", encoding="utf-8").write(t2)
    print("split", rel)
print("done")
