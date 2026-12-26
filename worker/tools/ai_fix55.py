"""Leaderboards show names, not raw Discord ids.

/api/streak/overview and /remaining returned only `discord_id`, so the page
printed 973176779336482846 at the owner. The worker already holds the bot
token, so it resolves the display name for the top rows of each list (nickname,
then global name, then username) and caches it per isolate for ten minutes.

Bounded on purpose: ten lookups per list, in parallel, each a single Discord
call. If a lookup fails the field is an empty string and the page falls back to
«عضو ٢٨٤٦» rather than showing the id.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()


def sub(old, new, label):
    global src
    n = src.count(old)
    if n != 1:
        print("FAIL %s: %d" % (label, n))
        sys.exit(1)
    src = src.replace(old, new, 1)


HELPER = '''var STREAK_NAMES = {};
async function streakMemberName(env, gid, uid) {
  const key = gid + ":" + uid;
  const hit = STREAK_NAMES[key];
  if (hit && Date.now() - hit.at < 600000) return hit.name;
  var name = "";
  try {
    const r = await fetch("https://discord.com/api/v10/guilds/" + gid + "/members/" + uid, { headers: { authorization: "Bot " + env.DISCORD_BOT_TOKEN } });
    if (r.ok) {
      const m = await r.json();
      name = String((m && (m.nick || (m.user && (m.user.global_name || m.user.username)))) || "").slice(0, 60);
    }
  } catch (_) {}
  STREAK_NAMES[key] = { at: Date.now(), name: name };
  return name;
}
async function streakFillNames(env, gid, rows, n) {
  const top = (rows || []).slice(0, n || 10);
  await Promise.all(top.map(async function (x) { x.name = await streakMemberName(env, gid, x.discord_id); }));
  for (var i = 0; i < (rows || []).length; i++) if (rows[i].name === undefined) rows[i].name = "";
  return rows;
}

async function handleStreakOverview(request, env, headers) {'''

sub('async function handleStreakOverview(request, env, headers) {', HELPER, "name helper")

sub(
    '''    board = (r.results || []).map(function (x) { return { discord_id: String(x.discord_id), current: Number(x.current) || 0, longest: Number(x.longest) || 0, shields: Number(x.shields) || 0, today: Number(x.last_day) === today }; });
  } catch (_) {}''',
    '''    board = (r.results || []).map(function (x) { return { discord_id: String(x.discord_id), current: Number(x.current) || 0, longest: Number(x.longest) || 0, shields: Number(x.shields) || 0, today: Number(x.last_day) === today }; });
  } catch (_) {}
  try { board = await streakFillNames(env, gid, board, 10); } catch (_) {}''',
    "overview names",
)

sub(
    '''    rows = (r.results || []).map(function (x) { return { discord_id: String(x.discord_id), current: Number(x.current) || 0, last_day: Number(x.last_day) || 0 }; });
  } catch (_) {}''',
    '''    rows = (r.results || []).map(function (x) { return { discord_id: String(x.discord_id), current: Number(x.current) || 0, last_day: Number(x.last_day) || 0 }; });
  } catch (_) {}
  try { rows = await streakFillNames(env, gid, rows, 10); } catch (_) {}''',
    "remaining names",
)

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix55 applied: names in streak lists")
