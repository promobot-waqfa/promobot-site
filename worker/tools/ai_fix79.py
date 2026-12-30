#!/usr/bin/env python3
# ai_fix79.py — حفظ بطاقة البروفايل يمرّ للبوت: POST /api/profile/save (اللون/الوصف/الشارات).
# D1 يبقى لتجهيزات الموقع فقط (سيارة/إطار/خلفية/تأثير). أي فشل من البوت يرجع كما هو، بلا نجاح كاذب.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "botProfileSave" in s:
    print("already patched")
    sys.exit(0)

HELPER = '''async function botProfileSave(env, id, body) {
  const key = env.BACKEND_KEY || "";
  const base = backendBase(env);
  if (!key || !base) return { status: 503, data: { error: "no_backend" } };
  const out = { discord_id: id };
  if (body && typeof body.color === "string" && body.color.trim()) out.color = String(body.color).trim();
  if (body && typeof body.bio === "string") out.bio = String(body.bio);
  let badges = null;
  if (body && Array.isArray(body.badges)) badges = body.badges.map(String);
  else if (body && body.badges && typeof body.badges === "object") badges = Object.keys(body.badges).filter((k) => !!body.badges[k]);
  if (badges) out.badges = badges.slice(0, MAX_VISIBLE_BADGES);
  let r;
  try {
    r = await fetch(base + "/api/profile/save", {
      method: "POST",
      headers: { "x-promobot-key": key, "content-type": "application/json" },
      body: JSON.stringify(out),
      cache: "no-store",
    });
  } catch (_) { return { status: 502, data: { error: "backend_unreachable" } }; }
  const txt = await r.text();
  let data = null;
  try { data = JSON.parse(txt); } catch (_) {}
  if (r.status === 404) return { status: 502, data: { error: "bot_route_missing", upstream: 404 } };
  if (!r.ok) return { status: r.status, data: data || { error: "bot_error", upstream: r.status } };
  return { status: 200, data: data || { ok: true } };
}

'''

NEW = '''async function handleCardSave(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const gate = await requireSession(request, env, headers);
  if (gate.err) return gate.err;
  const id = gate.session.discord_id;
  let body;
  try { body = await request.json(); } catch (_) { return json({ error: "bad_json" }, 400, headers); }

  const hasColor = !!(body && typeof body.color === "string" && body.color.trim());
  const hasBio = !!(body && typeof body.bio === "string");
  const hasBadges = !!(body && (Array.isArray(body.badges) || (body.badges && typeof body.badges === "object")));
  const hasEquip = !!(body && body.equipped && typeof body.equipped === "object");
  if (!hasColor && !hasBio && !hasBadges && !hasEquip) return json({ error: "nothing_to_save" }, 400, headers);

  // اللون والوصف والشارات تُحفظ عند البوت — هو مصدر البطاقة الحقيقي
  let saved = null;
  if (hasColor || hasBio || hasBadges) {
    const bot = await botProfileSave(env, id, body);
    if (bot.status !== 200) return json(bot.data || { error: "bot_error" }, bot.status, headers);
    saved = bot.data || {};
  }

  // تجهيزات الموقع (سيارة/إطار/خلفية/تأثير) تبقى في D1
  if (hasEquip) {
    await profileEnsure(env, id);
    try { await shopReady(env); } catch (_) {}
    const stmts = [];
    const owned = await env.DB.prepare("SELECT item_id FROM profile_items WHERE discord_id = ?").bind(id).all();
    const have = {};
    for (const r of (owned.results || [])) have[r.item_id] = 1;
    for (const slot of ["car", "frame", "bg", "fx"]) {
      if (!Object.prototype.hasOwnProperty.call(body.equipped, slot)) continue;
      const raw = body.equipped[slot];
      if (raw === null || raw === "") {
        stmts.push(env.DB.prepare("DELETE FROM profile_equip WHERE discord_id = ? AND slot = ?").bind(id, slot));
        continue;
      }
      const it = PROFILE_ITEMS.find((x) => x.id === String(raw));
      if (!it || it.cat !== slot) return json({ error: "bad_item", slot: slot }, 400, headers);
      if (!have[it.id]) return json({ error: "not_owned", item: it.id }, 403, headers);
      stmts.push(env.DB.prepare("INSERT INTO profile_equip (discord_id, slot, item_id) VALUES (?,?,?) ON CONFLICT(discord_id, slot) DO UPDATE SET item_id=excluded.item_id").bind(id, slot, it.id));
    }
    if (stmts.length) await env.DB.batch(stmts);
  }

  return json({
    ok: true,
    source: "bot",
    color: saved ? saved.color : null,
    bio: saved ? saved.bio : null,
    badges_visible: saved ? saved.badges_visible : null,
    badges_owned: saved ? saved.badges_owned : null,
    premium_active: saved ? !!saved.premium_active : null,
    applied_on_card: saved ? saved.applied_on_card !== false : null,
    changed: saved ? saved.changed : null,
    saved_at: saved ? saved.saved_at : null,
    equipped: hasEquip,
  }, 200, headers);
}

'''

a = "async function handleCardSave(request, env, headers) {"
b = "async function handleMyProfile(request, env, headers) {"
i = s.find(a); j = s.find(b)
if i < 0 or j < 0 or j < i:
    raise SystemExit("card save anchors not found (i=%d j=%d)" % (i, j))
s = s[:i] + HELPER + NEW + s[j:]

OLD_VIS = '''  try { await shopReady(env); } catch (_) {}
  await env.DB.prepare("INSERT INTO profile_badges (discord_id, badge_id, at, by_id, hidden) VALUES (?, ?, ?, ?, ?) ON CONFLICT(discord_id, badge_id) DO UPDATE SET hidden = excluded.hidden")
    .bind(id, bid, Date.now(), "", visible ? 0 : 1).run();
  const after = await badgeListFor(env, id);
  return json({ ok: true, max: MAX_VISIBLE_BADGES, badges: after, badgesVisible: after.filter((x) => x.visible).map((x) => x.id) }, 200, headers);'''

NEW_VIS = '''  const nextVisible = list.filter((x) => x.visible).map((x) => x.id);
  const at = nextVisible.indexOf(bid);
  if (visible && at < 0) nextVisible.push(bid);
  if (!visible && at >= 0) nextVisible.splice(at, 1);
  const bot = await botProfileSave(env, id, { badges: nextVisible });
  if (bot.status !== 200) return json(bot.data || { error: "bot_error" }, bot.status, headers);
  try { await shopReady(env); } catch (_) {}
  await env.DB.prepare("INSERT INTO profile_badges (discord_id, badge_id, at, by_id, hidden) VALUES (?, ?, ?, ?, ?) ON CONFLICT(discord_id, badge_id) DO UPDATE SET hidden = excluded.hidden")
    .bind(id, bid, Date.now(), "", visible ? 0 : 1).run();
  const after = await badgeListFor(env, id);
  return json({
    ok: true,
    max: MAX_VISIBLE_BADGES,
    badges: after,
    badgesVisible: (bot.data && bot.data.badges_visible) || nextVisible,
    applied_on_card: bot.data ? bot.data.applied_on_card !== false : true,
    premium_active: bot.data ? !!bot.data.premium_active : null,
  }, 200, headers);'''

if s.count(OLD_VIS) != 1:
    raise SystemExit("visibility anchor count %d" % s.count(OLD_VIS))
s = s.replace(OLD_VIS, NEW_VIS, 1)

io.open(P, "w", encoding="utf-8").write(s)
print("patched card/save + badges/visibility to the bot")
