#!/usr/bin/env python3
# ai_fix84.py — الموقع هو المصدر: POST /api/profile/card/save يكتب اللون/الوصف/الشارات في D1،
# ويقبل نداء البوت بمفتاح x-promobot-key (مع discord_id في الجسم) بدل الجلسة.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "cardSaveWriteD1" in s:
    print("already patched")
    sys.exit(0)

NEW = '''// cardSaveWriteD1 — كتابة واحدة في D1 (نفس ما يقرأه card/full عبر البوت)، من الجلسة أو من البوت بالمفتاح
async function handleCardSave(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  let body;
  try { body = await request.json(); } catch (_) { return json({ error: "bad_json" }, 400, headers); }
  const key = env.BACKEND_KEY || "";
  const hdr = request.headers.get("x-promobot-key") || "";
  let id = "";
  if (key && hdr === key) {
    id = String((body && body.discord_id) || "").replace(/\\D/g, "");
    if (!/^\\d{5,25}$/.test(id)) return json({ error: "bad_id" }, 400, headers);
  } else {
    const gate = await requireSession(request, env, headers);
    if (gate.err) return gate.err;
    id = String(gate.session.discord_id);
    if (body && body.discord_id && String(body.discord_id).replace(/\\D/g, "") !== id) return json({ error: "forbidden" }, 403, headers);
  }
  const hasColor = !!(body && typeof body.color === "string" && body.color.trim());
  const hasBio = !!(body && typeof body.bio === "string");
  const hasBadges = !!(body && (Array.isArray(body.badges) || (body.badges && typeof body.badges === "object")));
  if (!hasColor && !hasBio && !hasBadges) return json({ error: "nothing_to_save" }, 400, headers);

  await profileEnsure(env, id);
  try { await shopReady(env); } catch (_) {}
  const now = Date.now();
  const stmts = [];

  const sets = [], vals = [];
  if (hasBio) {
    const bio = String(body.bio).trim();
    if (bio.length > PROFILE_MAX_BIO) return json({ error: "bio_long", max: PROFILE_MAX_BIO }, 400, headers);
    sets.push("bio = ?", "bio_set = 1"); vals.push(bio);
  }
  if (hasColor) {
    const color = profileNormHex(body.color);
    if (!color) return json({ error: "bad_color" }, 400, headers);
    if (profileTooDark(color)) return json({ error: "too_dark" }, 400, headers);
    sets.push("color = ?", "color_set = 1"); vals.push(color);
  }
  if (sets.length) {
    sets.push("updated_at = ?"); vals.push(now);
    stmts.push(env.DB.prepare("UPDATE profile_settings SET " + sets.join(", ") + " WHERE discord_id = ?").bind(...vals, id));
  }

  if (hasBadges) {
    const target = {};
    if (Array.isArray(body.badges)) {
      for (const b of body.badges.map(String)) target[b] = true;
    } else {
      for (const k of Object.keys(body.badges)) target[String(k)] = !!body.badges[k];
    }
    const list = await badgeListFor(env, id);
    const owned = {};
    for (const b of list) owned[b.id] = true;
    for (const k of Object.keys(target)) {
      if (!owned[k]) return json({ error: "not_owned", badge: k }, 403, headers);
    }
    let shown = 0;
    for (const k of Object.keys(target)) if (target[k]) shown++;
    if (shown > MAX_VISIBLE_BADGES) return json({ error: "max_badges", max: MAX_VISIBLE_BADGES }, 400, headers);
    for (const k of Object.keys(target)) {
      stmts.push(env.DB.prepare("INSERT INTO profile_badges (discord_id, badge_id, at, by_id, hidden) VALUES (?, ?, ?, ?, ?) ON CONFLICT(discord_id, badge_id) DO UPDATE SET hidden = excluded.hidden")
        .bind(id, k, now, "", target[k] ? 0 : 1));
    }
  }

  if (stmts.length) await env.DB.batch(stmts);
  const row = await profileRow(env, id);
  const after = await badgeListFor(env, id);
  return json({
    ok: true,
    discord_id: id,
    color: row ? row.color : null,
    bio: row ? row.bio : null,
    badges_visible: after.filter((b) => b.visible).map((b) => b.id),
    badges_owned: after,
    saved_at: now,
  }, 200, headers);
}

'''

a = "async function handleCardSave(request, env, headers) {"
b = "async function handleMyProfile(request, env, headers) {"
i = s.find(a); j = s.find(b)
if i < 0 or j < 0 or j < i:
    raise SystemExit("card save anchors not found (i=%d j=%d)" % (i, j))
s = s[:i] + NEW + s[j:]
io.open(P, "w", encoding="utf-8").write(s)
print("patched card/save: D1 write + bot key auth")
