#!/usr/bin/env python3
# ai_fix94: point the worker at the bot's new home on FadeHost.
import io, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker/src/worker.js")
s = io.open(P, encoding="utf-8").read()
OLD = 'const BOT_BASE = "http://node2.sillydev.co.uk:6429"'
NEW = 'const BOT_BASE = "https://promobot.fadehost.app"'
if NEW in s:
    print("already on fadehost")
elif OLD in s:
    s = s.replace(OLD, NEW, 1)
    io.open(P, "w", encoding="utf-8").write(s)
    print("BOT_BASE updated")
else:
    sys.exit("ai_fix94: BOT_BASE line not found")
if "sillydev" in s:
    sys.exit("ai_fix94: sillydev still referenced")
print("done")
