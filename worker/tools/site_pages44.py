#!/usr/bin/env python3
# site_pages44: let HTML be revalidated instead of never cached.
import io, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "_headers")
s = io.open(P, encoding="utf-8").read()
NEW = "Cache-Control: public, max-age=0, must-revalidate"
if NEW in s:
    print("already revalidating")
else:
    s = s.replace("Cache-Control: no-cache, no-store, must-revalidate", NEW)
    s = s.replace("Cache-Control: no-cache, must-revalidate", NEW)
    io.open(P, "w", encoding="utf-8").write(s)
    print("headers updated")
print("done")
