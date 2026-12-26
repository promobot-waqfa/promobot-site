"""The worker owns the shield increment again, and only once.

ai51 removed the increment on the assumption the bot would own it. The bot has
no streak code at all yet (confirmed by the build agent), so the purchase
deducted diamonds and added no shield: balance 60 -> 10, shields stayed 2.

Ownership now: the worker adds the shield, in one place, and the bot owns
nothing until its half exists. When the bot's half ships, ownership moves there
in one change and this handler is removed then, not now.

The duplicate increment that started this (0 -> 2 on one purchase) was the
read-then-write claim in finalizeSpend, already fixed in ai51 by the atomic
conditional UPDATE. This patch restores the increment on top of that fix, so it
runs exactly once per confirmed spend.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()

ANCHOR = 'var SPEND_GRANTS = {\n'
HANDLER = '''var SPEND_GRANTS = {
  streak_shield: async function (env, uid, meta) {
    const gid = String((meta && meta.guild_id) || "");
    if (!gid) return;
    await env.DB.prepare("INSERT INTO streak_state (guild_id, discord_id, current, longest, last_day, shields, updated_at) VALUES (?, ?, 0, 0, 0, 1, ?) ON CONFLICT(guild_id, discord_id) DO UPDATE SET shields = shields + 1, updated_at = excluded.updated_at").bind(gid, String(uid), Date.now()).run();
    try { await env.DB.prepare("INSERT INTO streak_events (guild_id, discord_id, kind, meta, created_at) VALUES (?, ?, 'shield_bought', ?, ?)").bind(gid, String(uid), JSON.stringify({ price: Number(meta && meta.price) || 0 }), Date.now()).run(); } catch (_) {}
  },
'''

if src.count(ANCHOR) != 1:
    print("FAIL anchor %d" % src.count(ANCHOR))
    sys.exit(1)
src = src.replace(ANCHOR, HANDLER, 1)

# a free shield (price 0) never reaches the bot, so call the same handler for it:
# one implementation of the increment, whichever path gets there
FREE_OLD = "  try {\n    const bs = pay && pay.result ? Number(pay.result.shields) : NaN;"
FREE_NEW = "  if (!price) { try { await SPEND_GRANTS.streak_shield(env, uid, { guild_id: gid, price: 0 }); } catch (_) {} }\n" + FREE_OLD
if src.count(FREE_OLD) != 1:
    print("FAIL free anchor %d" % src.count(FREE_OLD))
    sys.exit(1)
src = src.replace(FREE_OLD, FREE_NEW, 1)
open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix52 applied: worker owns the shield increment, once")
