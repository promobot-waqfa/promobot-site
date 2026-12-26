#!/usr/bin/env python3
"""PromoBot AI: channel list for the assistant page picker."""
PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()
n = 0
FN = '''async function handleAiChannels(request, env, headers) {
  const a = await aiAuth(request, env, headers);
  if (a.err) return a.err;
  const u = new URL(request.url);
  const gid = aiGid(u.searchParams.get("guild_id"));
  if (!gid) return json({ error: "bad_guild" }, 400, headers);
  if (a.via === "session") {
    const ok = await canManageGuildDiag(env, a.session, gid);
    if (!ok.ok) return json({ error: "forbidden" }, 403, headers);
  }
  const channels = await guildChannels(env, gid);
  return json({ guild_id: gid, channels: channels.filter(function (c) { return c.type === 0 || c.type === 5; }) }, 200, headers);
}

'''
if "function handleAiChannels" not in src:
    src = src.replace("async function handleAiTiers(request, env, headers) {", FN + "async function handleAiTiers(request, env, headers) {", 1)
    n += 1
OLD = '    if (p === "/api/ai/tiers") return handleAiTiers(request, env, headers);'
if "/api/ai/channels" not in src and OLD in src:
    src = src.replace(OLD, OLD + '\n    if (p === "/api/ai/channels") return handleAiChannels(request, env, headers);', 1)
    n += 1
open(PATH, "w", encoding="utf-8").write(src)
print("edits", n, "bytes", len(src))
