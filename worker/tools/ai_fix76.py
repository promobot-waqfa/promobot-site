#!/usr/bin/env python3
# ai_fix76.py — تمرير guild_id لصورة الكرت من البوت.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "cardGuild" in s:
    print("already patched")
    sys.exit(0)
old = '    r = await fetch(base + "/card/" + id + ".png", { headers: { "x-promobot-key": key } });'
new = ('    const cardGuild = String(u.searchParams.get("guild_id") || "").replace(/\\D/g, "");\n'
       '    const cardUrl = base + "/card/" + id + ".png" + (/^\\d{5,25}$/.test(cardGuild) ? "?guild_id=" + cardGuild : "");\n'
       '    r = await fetch(cardUrl, { headers: { "x-promobot-key": key } });')
if s.count(old) != 1:
    raise SystemExit("anchor count %d" % s.count(old))
s = s.replace(old, new, 1)
io.open(P, "w", encoding="utf-8").write(s)
print("patched card guild_id")
