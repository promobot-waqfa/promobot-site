# -*- coding: utf-8 -*-
"""شارات البروفايل: عمود hidden + إظهار/إخفاء من الموقع (حد 4 ظاهرة) + قراءة البوت."""
import io, sys

P = "worker/src/worker.js"
s = io.open(P, encoding="utf-8").read()
orig = s
changed = []


def rep(old, new, label):
    global s
    if new in s and old not in s:
        print("skip (already applied):", label)
        return
    if s.count(old) != 1:
        print("FAIL anchor %s count=%d" % (label, s.count(old)))
        sys.exit(1)
    s = s.replace(old, new)
    changed.append(label)


# 1) عمود hidden على جدول الشارات
rep(
    '  await env.DB.prepare("CREATE TABLE IF NOT EXISTS profile_badges (discord_id TEXT, badge_id TEXT, at INTEGER, by_id TEXT, PRIMARY KEY (discord_id, badge_id))").run();',
    '  await env.DB.prepare("CREATE TABLE IF NOT EXISTS profile_badges (discord_id TEXT, badge_id TEXT, at INTEGER, by_id TEXT, PRIMARY KEY (discord_id, badge_id))").run();\n'
    '  try { await env.DB.prepare("ALTER TABLE profile_badges ADD COLUMN hidden INTEGER DEFAULT 0").run(); } catch (_) {}',
    "hidden column",
)

# 2) المسار
rep(
    '  if (p === "/api/profile/me/save") return handleMyProfileSave(request, env, headers);',
    '  if (p === "/api/profile/me/save") return handleMyProfileSave(request, env, headers);\n'
    '  if (p === "/api/profile/badges/visibility") return handleBadgeVisibility(request, env, headers);',
    "route",
)

# 3) الدوال الجديدة
NEW_FN = '''const MAX_VISIBLE_BADGES = 4;
async function badgeListFor(env, id) {
  try { await shopReady(env); } catch (_) {}
  const rows = await env.DB.prepare("SELECT badge_id, hidden FROM profile_badges WHERE discord_id = ?").bind(id).all();
  const hid = {};
  for (const r of (rows.results || [])) hid[r.badge_id] = Number(r.hidden) || 0;
  const list = [];
  for (const b of SPECIAL_BADGES) {
    if (hid[b.id] !== undefined) list.push({ id: b.id, name: b.name, tier: b.tier, visible: !hid[b.id] });
  }
  let premium = false;
  try { premium = await profileIsPremium(env, id); } catch (_) {}
  if (premium) list.push({ id: "premium", name: "بريميوم", tier: "premium", visible: hid["premium"] === undefined ? true : !hid["premium"] });
  return list;
}
async function handleBadgeVisibility(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const gate = await requireSession(request, env, headers);
  if (gate.err) return gate.err;
  const id = gate.session.discord_id;
  let body;
  try { body = await request.json(); } catch (_) { return json({ error: "bad_json" }, 400, headers); }
  const bid = String((body && body.badgeId) || "");
  const visible = !!(body && body.visible);
  const def = SPECIAL_BADGES.find((x) => x.id === bid);
  if (!def && bid !== "premium") return json({ error: "bad_badge" }, 400, headers);
  const list = await badgeListFor(env, id);
  const target = list.find((x) => x.id === bid);
  if (!target) return json({ error: "not_owned" }, 403, headers);
  if (visible && !target.visible) {
    const shown = list.filter((x) => x.visible).length;
    if (shown >= MAX_VISIBLE_BADGES) return json({ error: "max_badges", max: MAX_VISIBLE_BADGES }, 400, headers);
  }
  try { await shopReady(env); } catch (_) {}
  await env.DB.prepare("INSERT INTO profile_badges (discord_id, badge_id, at, by_id, hidden) VALUES (?, ?, ?, ?, ?) ON CONFLICT(discord_id, badge_id) DO UPDATE SET hidden = excluded.hidden")
    .bind(id, bid, Date.now(), "", visible ? 0 : 1).run();
  const after = await badgeListFor(env, id);
  return json({ ok: true, max: MAX_VISIBLE_BADGES, badges: after, badgesVisible: after.filter((x) => x.visible).map((x) => x.id) }, 200, headers);
}
'''
rep("async function handleMyProfile(request, env, headers) {", NEW_FN + "async function handleMyProfile(request, env, headers) {", "handlers")

# 4) /api/profile/me يرجع الشارات مع الحالة
rep(
    '  return json({ profile: await profileRow(env, id), premium: await profileIsPremium(env, id), presets: PROFILE_PRESETS, maxBio: PROFILE_MAX_BIO }, 200, headers);',
    '  const premium = await profileIsPremium(env, id);\n'
    '  return json({ profile: await profileRow(env, id), premium, presets: PROFILE_PRESETS, maxBio: PROFILE_MAX_BIO, badges: await badgeListFor(env, id), maxBadges: MAX_VISIBLE_BADGES }, 200, headers);',
    "my profile",
)

# 5) /api/profile/pull يرجع الشارات الظاهرة
rep(
    '    bgUrl: p.hasBg ? ("/api/profile/bg/" + id + ".jpg") : null,\n  }, 200, headers);',
    '    bgUrl: p.hasBg ? ("/api/profile/bg/" + id + ".jpg") : null,\n'
    '    badgesVisible: (await badgeListFor(env, id)).filter((b) => b.visible).map((b) => b.id),\n  }, 200, headers);',
    "pull",
)

if s == orig:
    print("no change")
else:
    io.open(P, "w", encoding="utf-8").write(s)
    print("patched:", ", ".join(changed), "| bytes", len(s))
