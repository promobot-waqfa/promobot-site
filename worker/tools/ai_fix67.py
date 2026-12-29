#!/usr/bin/env python3
# ai_fix67.py — POST /api/profile/card/save: حفظ واحد (بايو + لون + تجهيز + شارات) في معاملة.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "handleCardSave" in s:
    print("already patched")
    sys.exit(0)

FUNC = '''async function handleCardSave(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const gate = await requireSession(request, env, headers);
  if (gate.err) return gate.err;
  const id = gate.session.discord_id;
  if (!(await profileIsPremium(env, id))) return json({ error: "premium_only" }, 403, headers);
  let body;
  try { body = await request.json(); } catch (_) { return json({ error: "bad_json" }, 400, headers); }
  await profileEnsure(env, id);
  try { await shopReady(env); } catch (_) {}
  const now = Date.now();
  const stmts = [];

  const sets = [], vals = [];
  if (body && typeof body.bio === "string") {
    const bio = body.bio.trim();
    if (bio.length > PROFILE_MAX_BIO) return json({ error: "bio_long", max: PROFILE_MAX_BIO }, 400, headers);
    sets.push("bio = ?", "bio_set = 1"); vals.push(bio);
  }
  if (body && typeof body.color === "string" && body.color.trim()) {
    const color = profileNormHex(body.color);
    if (!color) return json({ error: "bad_color" }, 400, headers);
    if (profileTooDark(color)) return json({ error: "too_dark" }, 400, headers);
    sets.push("color = ?", "color_set = 1"); vals.push(color);
  }
  if (sets.length) {
    sets.push("updated_at = ?"); vals.push(now);
    stmts.push(env.DB.prepare("UPDATE profile_settings SET " + sets.join(", ") + " WHERE discord_id = ?").bind(...vals, id));
  }

  const SLOTS = ["car", "frame", "bg", "fx"];
  if (body && body.equipped && typeof body.equipped === "object") {
    const owned = await env.DB.prepare("SELECT item_id FROM profile_items WHERE discord_id = ?").bind(id).all();
    const have = {};
    for (const r of (owned.results || [])) have[r.item_id] = 1;
    for (const slot of SLOTS) {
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
  }

  if (body && body.badges && typeof body.badges === "object") {
    const list = await badgeListFor(env, id);
    const cur = {}, target = {};
    for (const b of list) { cur[b.id] = !!b.visible; target[b.id] = !!b.visible; }
    for (const k of Object.keys(body.badges)) {
      if (cur[k] === undefined) return json({ error: "not_owned", badge: k }, 403, headers);
      target[k] = !!body.badges[k];
    }
    let shown = 0;
    for (const k of Object.keys(target)) if (target[k]) shown++;
    if (shown > MAX_VISIBLE_BADGES) return json({ error: "max_badges", max: MAX_VISIBLE_BADGES }, 400, headers);
    for (const k of Object.keys(target)) {
      if (target[k] === cur[k]) continue;
      stmts.push(env.DB.prepare("INSERT INTO profile_badges (discord_id, badge_id, at, by_id, hidden) VALUES (?, ?, ?, ?, ?) ON CONFLICT(discord_id, badge_id) DO UPDATE SET hidden = excluded.hidden").bind(id, k, now, "", target[k] ? 0 : 1));
    }
  }

  if (stmts.length) await env.DB.batch(stmts);
  return json({ ok: true, profile: await profileRow(env, id), badges: await badgeListFor(env, id), maxBadges: MAX_VISIBLE_BADGES }, 200, headers);
}

'''
a1 = "async function handleMyProfile(request, env, headers) {"
if s.count(a1) != 1:
    raise SystemExit("anchor1 count %d" % s.count(a1))
s = s.replace(a1, FUNC + a1, 1)

a2 = '  if (p === "/api/profile/badges/visibility") return handleBadgeVisibility(request, env, headers);'
if s.count(a2) != 1:
    raise SystemExit("anchor2 count %d" % s.count(a2))
s = s.replace(a2, a2 + '\n  if (p === "/api/profile/card/save") return handleCardSave(request, env, headers);', 1)

io.open(P, "w", encoding="utf-8").write(s)
print("patched card/save")
