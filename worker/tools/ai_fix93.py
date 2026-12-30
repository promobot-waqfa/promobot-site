#!/usr/bin/env python3
# ai_fix93: السماح لأصل promobot-site.pages.dev بالنداء (كان يُرفض فيظهر «—» بدل الأرقام).
import io, sys

P = "worker/src/worker.js"
src = io.open(P, encoding="utf-8").read()
old = 'const EXTRA_SITE_ORIGINS = [\n  "https://promobot.bot.cd",'
new = 'const EXTRA_SITE_ORIGINS = [\n  "https://promobot-site.pages.dev",\n  "https://promobot.bot.cd",'
if '"https://promobot-site.pages.dev"' in src:
    print("ai_fix93: already allowed")
    sys.exit(0)
if src.count(old) != 1:
    sys.exit("ai_fix93: anchor not found exactly once")
io.open(P, "w", encoding="utf-8").write(src.replace(old, new, 1))
print("ai_fix93 applied")
