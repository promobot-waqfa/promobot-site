"""Bump the streak asset version after the mode/channels split."""
import sys
OLD = "?v=20261227d"
NEW = "?v=20261227e"
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    if NEW in t:
        print(page + ": already bumped"); continue
    if OLD not in t:
        print(page + ": FAIL no version tag"); sys.exit(1)
    open(page, "w", encoding="utf-8").write(t.replace(OLD, NEW))
    print(page + ": bumped")
