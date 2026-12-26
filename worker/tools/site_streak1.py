"""Ship the streak page: a route, the asset, and the three page includes.

- assets/streak1.js is the page (added in this same commit).
- assets/app4s.js gets a /streak branch next to the /ai one, so the SPA router
  renders it.
- index.html, ar/index.html, en/index.html load the asset after ai4.js.

Nothing else is touched. The page reads /api/streak/settings, /overview,
/remaining and saves through /api/streak/save (read-modify-write on the
worker), so no page ever rebuilds a settings body from defaults.
"""
import sys

ROUTE = '''  if(hash.indexOf("/streak")===0){ try{ currentRoute="streak"; try{ markNav("streak"); }catch(_){} if(window.__pbStreakRender){ window.__pbStreakRender(); } else { view.innerHTML = '<div class="card pad" style="text-align:center;padding:40px 20px"><p style="color:var(--muted);font-size:13px;margin:0">جارٍ التحميل…</p></div>'; } return; }catch(_){} }
'''

ANCHOR = '  if(hash.indexOf("/ai")===0){'
p = "assets/app4s.js"
src = open(p, encoding="utf-8").read()
if 'hash.indexOf("/streak")' in src:
    print("app4s: already routed")
else:
    i = src.index(ANCHOR)
    j = src.index("\n", src.index("}catch(_){} }", i)) + 1
    src = src[:j] + ROUTE + src[j:]
    open(p, "w", encoding="utf-8").write(src)
    print("app4s: /streak route added")

TAG = '<script src="/assets/ai4.js"></script>'
NEW = TAG + '\n<script src="/assets/streak1.js"></script>'
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    if "/assets/streak1.js" in t:
        print(page + ": already included")
        continue
    if t.count(TAG) != 1:
        print(page + ": FAIL anchor %d" % t.count(TAG))
        sys.exit(1)
    open(page, "w", encoding="utf-8").write(t.replace(TAG, NEW, 1))
    print(page + ": include added")

# نسخة على وسم السكربت: بدونه المتصفح يحتفظ بنسخة قديمة من الراوتر فلا يظهر المسار الجديد
VER = "?v=20261227a"
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    for asset in ["app4s.js", "streak1.js"]:
        old = '<script src="/assets/' + asset + '"></script>'
        new = '<script src="/assets/' + asset + VER + '"></script>'
        if old in t:
            t = t.replace(old, new, 1)
            print(page + ": versioned " + asset)
    open(page, "w", encoding="utf-8").write(t)
