#!/usr/bin/env python3
# ai_fix85.py — مهلة ٣ ثواني على نداءات البوت + رجوع آمن، بدل تعليق الصفحات ٥ ثواني.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "botFetch" in s:
    print("already patched")
    sys.exit(0)

HELPER = '''// botFetch — نداء البوت بمهلة قصيرة؛ لا نعلّق الصفحة على بوت بطيء
async function botFetch(url, init, ms) {
  const ctl = new AbortController();
  const t = setTimeout(() => { try { ctl.abort(); } catch (_) {} }, Math.max(500, Number(ms) || 3000));
  try {
    return await fetch(url, Object.assign({}, init || {}, { signal: ctl.signal }));
  } finally {
    clearTimeout(t);
  }
}

'''

# 1) helper before handleProfileFull
A = "async function handleProfileFull(request, env, headers) {"
if s.count(A) != 1:
    raise SystemExit("profile anchor %d" % s.count(A))
s = s.replace(A, HELPER + A, 1)

# 2) profile: bot call with timeout + D1 fallback
OLD_P = '''  let r;
  try { r = await fetch(url, { headers: { "x-promobot-key": key }, cache: "no-store" }); }
  catch (_) { return json({ error: "backend_unreachable" }, 502, headers); }
  const txt = await r.text();
  return new Response(txt, { status: r.status, headers: Object.assign({}, headers, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }) });'''
NEW_P = '''  let r = null;
  try { r = await botFetch(url, { headers: { "x-promobot-key": key }, cache: "no-store" }, 3000); }
  catch (_) { r = null; }
  if (!r) {
    // رجوع آمن: قيم الموقع المحفوظة بدل تعليق الصفحة
    let row = null, list = [];
    try { await profileEnsure(env, id); row = await profileRow(env, id); } catch (_) {}
    try { list = await badgeListFor(env, id); } catch (_) {}
    const bal = await readBalance(env, id);
    return json({
      id: id,
      name: "", username: "", avatar_url: "",
      premium: await profileIsPremium(env, id).catch(function () { return false; }),
      color: row ? row.color : null,
      color_used: row ? row.color : null,
      bio: row ? row.bio : "",
      background: { has: !!(row && row.hasBg) },
      badges_visible: list.filter(function (b) { return b.visible; }).map(function (b) { return b.id; }),
      badges_owned: list,
      diamonds: bal === null ? 0 : bal,
      degraded: true,
      source: "site-fallback",
    }, 200, headers);
  }
  const txt = await r.text();
  return new Response(txt, { status: r.status, headers: Object.assign({}, headers, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }) });'''
if s.count(OLD_P) != 1:
    raise SystemExit("profile fetch anchor %d" % s.count(OLD_P))
s = s.replace(OLD_P, NEW_P, 1)

# 3) activity settings + card png + balance read: same timeout
OLD_A = '''  let r;
  try { r = await fetch(base + "/api/activity/settings?guild_id=" + gid, init); }
  catch (_) { return json({ error: "backend_unreachable" }, 502, headers); }'''
NEW_A = '''  let r;
  try { r = await botFetch(base + "/api/activity/settings?guild_id=" + gid, init, 3000); }
  catch (_) { return json({ error: "bot_timeout" }, 504, headers); }'''
if s.count(OLD_A) == 1:
    s = s.replace(OLD_A, NEW_A, 1)
else:
    print("activity anchor missing")

OLD_B = '''    r = await fetch(cardUrl, { headers: { "x-promobot-key": key } });
  } catch (_) { return json({ error: "backend_unreachable" }, 502, headers); }'''
NEW_B = '''    r = await botFetch(cardUrl, { headers: { "x-promobot-key": key } }, 4000);
  } catch (_) { return json({ error: "bot_timeout" }, 504, headers); }'''
if s.count(OLD_B) == 1:
    s = s.replace(OLD_B, NEW_B, 1)
else:
    print("card png anchor missing")

OLD_R = '''    const r = await fetch(base + "/api/balance/" + encodeURIComponent(id), { headers: { "x-promobot-key": key }, cache: "no-store" });'''
NEW_R = '''    const r = await botFetch(base + "/api/balance/" + encodeURIComponent(id), { headers: { "x-promobot-key": key }, cache: "no-store" }, 3000);'''
if s.count(OLD_R) >= 1:
    s = s.replace(OLD_R, NEW_R)

io.open(P, "w", encoding="utf-8").write(s)
print("patched botFetch timeouts")
