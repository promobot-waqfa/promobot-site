#!/usr/bin/env python3
# site_pages46: the activity save must send { guild_id, settings: {...} } (the bot ignores flat fields).
import io, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
B = os.path.join(ROOT, "assets/bundle-site4.js")
s = io.open(B, encoding="utf-8").read()
OLD = "      boostMode: f.boostMode\n    };\n    return out;"
NEW = "      boostMode: f.boostMode\n    };\n    return { guild_id: out.guild_id, settings: out };"
if NEW in s:
    print("already wrapped")
elif OLD in s:
    s = s.replace(OLD, NEW, 1)
    io.open(B, "w", encoding="utf-8").write(s)
    print("payload wrapped")
else:
    sys.exit("site_pages46: payload anchor not found")
for rel in ["index.html", "ar/index.html", "en/index.html"]:
    p = os.path.join(ROOT, rel)
    t = io.open(p, encoding="utf-8").read()
    t2 = t.replace('/assets/bundle-site4.js?v=2', '/assets/bundle-site4.js?v=3')
    if t2 != t:
        io.open(p, "w", encoding="utf-8").write(t2)
        print("bumped", rel)
print("done")
