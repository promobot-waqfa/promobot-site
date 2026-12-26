"""Bump the asset version to 20261227c after the leaderboard name change."""
import sys
OLD = "?v=20261227b"
NEW = "?v=20261227c"
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    if NEW in t:
        print(page + ": already bumped"); continue
    if OLD not in t:
        print(page + ": FAIL no version tag"); sys.exit(1)
    open(page, "w", encoding="utf-8").write(t.replace(OLD, NEW))
    print(page + ": bumped")
