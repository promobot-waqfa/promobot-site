"""Bump the asset version so the chart fix reaches browsers that cached it.

index.html / ar / en load /assets/streak1.js?v=20261227a. The file changed, so
the version goes to 20261227b; without that, a browser holding the old copy
keeps it until the cache expires.
"""
import sys

OLD = "?v=20261227a"
NEW = "?v=20261227b"

for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    if NEW in t:
        print(page + ": already bumped")
        continue
    if OLD not in t:
        print(page + ": FAIL no version tag")
        sys.exit(1)
    open(page, "w", encoding="utf-8").write(t.replace(OLD, NEW))
    print(page + ": bumped")
