"""Move diamond changes onto the bot ledger, widen the audit list, add Arabic messages.

Three defects found while testing the new admin route:

1. `balances` is a mirror. The bot periodically pushes a full snapshot that
   deletes and reinserts the whole table from its own numbers, so a grant
   written straight into the mirror is wiped within seconds (measured: 70 back
   to 10 in under 30s). Every diamond change now goes through the bot's job
   queue — the same path the daily claim uses — and the mirror follows.
2. `streak/shield/buy` deducted from the mirror too, so a shield could be
   bought with diamonds that the next sync would put back. It now spends
   through the bot and increments shields on the bot's confirmation, which is
   also what makes a retry idempotent.
3. `/api/admin/jobs` listed the audit rows without `payload`, so the actor and
   the reason were stored but invisible. The list now returns them.

Also adds an Arabic `message` next to the error codes on the admin route so a
page can show the sentence instead of the code.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()


def sub(old, new, label):
    global src
    n = src.count(old)
    if n != 1:
        print("FAIL %s: %d matches" % (label, n))
        sys.exit(1)
    src = src.replace(old, new, 1)


# ---- 1. admin diamonds: go through the bot ledger, add messages, keep audit
OLD_ADMIN = src[src.index('async function handleAdminDiamonds(request, env, headers) {'):]
OLD_ADMIN = OLD_ADMIN[:OLD_ADMIN.index('\nasync function handleAdminJob(request, env, headers) {')]

NEW_ADMIN = '''async function adminAuditDiamonds(env, actor, payload, status, error) {
  let id = null;
  try {
    const r = await env.DB.prepare("INSERT INTO admin_jobs (kind, payload, status, actor_id, created_at, result, error) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .bind(payload.kind, JSON.stringify(payload), status, actor, Date.now(), JSON.stringify({ before: payload.before, after: payload.after === undefined ? null : payload.after }), error ? String(error).slice(0, 120) : null)
      .run();
    id = (r.meta && r.meta.last_row_id) ? r.meta.last_row_id : null;
  } catch (_) {}
  return id;
}

async function handleAdminDiamonds(request, env, headers) {
  if (request.method !== "POST") return json({ error: "method" }, 405, headers);
  const gate = await requireAdmin(request, env, headers);
  if (gate.err) return gate.err;
  let body = null;
  try { body = await request.json(); } catch (_) { return json({ error: "bad_json", message: "الطلب غير صالح" }, 400, headers); }
  if (!body || typeof body !== "object") return json({ error: "bad_json", message: "الطلب غير صالح" }, 400, headers);
  const uid = String(body.discord_id || "").replace(/\\D/g, "").slice(0, 32);
  if (!uid) return json({ error: "bad_user", message: "رقم العضو غير صحيح" }, 400, headers);
  const gid = String(body.guild_id || "").replace(/\\D/g, "").slice(0, 32);
  const reason = String(body.reason || "").replace(/\\s+/g, " ").trim().slice(0, 200);
  if (reason.length < 3) return json({ error: "reason_required", message: "اكتب سبب المنح" }, 400, headers);
  const delta = Math.trunc(Number(body.delta));
  if (!Number.isFinite(delta) || delta === 0) return json({ error: "bad_delta", message: "المبلغ لازم يكون رقماً غير صفر" }, 400, headers);
  const cap = 1000;
  if (Math.abs(delta) > cap) return json({ error: "delta_too_large", message: "المبلغ أكبر من الحد المسموح في المرة", cap: cap }, 400, headers);
  await ensureAiTables(env);
  const actor = String((gate.session && gate.session.discord_id) || "");
  let before = 0;
  try {
    const info = await readBalanceInfo(env, uid);
    before = Number(info && info.diamonds) || 0;
  } catch (_) {}
  if (delta < 0 && before + delta < 0) return json({ code: "poor", error: "poor", message: "رصيد العضو ما يكفي للخصم", balance: before, need: Math.abs(delta) }, 402, headers);
  const ref = "admin_dia:" + uid + ":" + Date.now() + ":" + Math.floor(Math.random() * 1000000);
  const payload = { kind: delta > 0 ? "diamonds_grant" : "diamonds_deduct", guild_id: gid, discord_id: uid, delta: delta, reason: reason, before: before, ref: ref };
  let res = null;
  if (delta > 0) res = await botCredit(env, uid, delta, ref, "admin_grant", { admin: actor, reason: reason, guild_id: gid });
  else res = await botSpend(env, uid, -delta, ref, "admin_deduct", { admin: actor, reason: reason, guild_id: gid }, 9000);
  if (res && res.pending) {
    const id = await adminAuditDiamonds(env, actor, payload, "pending", null);
    return json({ ok: false, pending: true, ref: ref, before: before, delta: delta, audit_id: id, message: "الطلب وصل البوت وينتظر التنفيذ" }, 202, headers);
  }
  if (!res || !res.ok) {
    const why = String((res && res.error) || "bot_failed").slice(0, 60);
    const id = await adminAuditDiamonds(env, actor, payload, "failed", why);
    return json({ error: "bot_failed", message: "ما قدرنا ننفّذ التعديل عند البوت", why: why, before: before, audit_id: id }, 502, headers);
  }
  let after = before + delta;
  try {
    const r = res && res.result ? Number(res.result.balanceAfter) : NaN;
    if (Number.isFinite(r)) after = r;
    else {
      const info = await readBalanceInfo(env, uid);
      if (info && Number.isFinite(Number(info.diamonds))) after = Number(info.diamonds);
    }
  } catch (_) {}
  payload.after = after;
  const id = await adminAuditDiamonds(env, actor, payload, "done", null);
  return json({ ok: true, discord_id: uid, guild_id: gid, delta: delta, before: before, after: after, reason: reason, actor: actor, ref: ref, audit_id: id }, 200, headers);
}
'''

sub(OLD_ADMIN, NEW_ADMIN, "admin diamonds via bot ledger")

# ---- 2. audit list returns payload
sub(
    '? await env.DB.prepare("SELECT id, kind, status, error, result, created_at FROM admin_jobs ORDER BY id DESC LIMIT 20").all()',
    '? await env.DB.prepare("SELECT id, kind, payload, status, error, result, created_at FROM admin_jobs ORDER BY id DESC LIMIT 20").all()',
    "audit list payload (admin)",
)
sub(
    ': await env.DB.prepare("SELECT id, kind, status, error, result, created_at FROM admin_jobs WHERE actor_id = ? ORDER BY id DESC LIMIT 20").bind(gate.session.discord_id).all();',
    ': await env.DB.prepare("SELECT id, kind, payload, status, error, result, created_at FROM admin_jobs WHERE actor_id = ? ORDER BY id DESC LIMIT 20").bind(gate.session.discord_id).all();',
    "audit list payload (own)",
)
sub(
    '''    let result = null;
    try { result = j.result ? JSON.parse(j.result) : null; } catch (_) {}
    return { id: j.id, kind: j.kind, status: j.status, error: j.error || null, result, created_at: j.created_at };''',
    '''    let result = null;
    try { result = j.result ? JSON.parse(j.result) : null; } catch (_) {}
    let payload = null;
    try { payload = j.payload ? JSON.parse(j.payload) : null; } catch (_) {}
    return { id: j.id, kind: j.kind, payload: payload, status: j.status, error: j.error || null, result, created_at: j.created_at };''',
    "audit list payload mapping",
)

# ---- 3. shield purchase spends through the bot
OLD_BUY = '''  let paid = false;
  if (price) {
    try {
      const r = await env.DB.prepare("UPDATE balances SET diamonds = diamonds - ? WHERE discord_id = ? AND diamonds >= ?").bind(price, uid, price).run();
      paid = (Number(r.meta && r.meta.changes) || 0) > 0;
    } catch (_) {}
    if (!paid) return json({ code: "poor", error: "poor", need: price }, 402, headers);
  }
  let shields = 0;
  try {
    await env.DB.prepare("INSERT INTO streak_state (guild_id, discord_id, current, longest, last_day, shields, updated_at) VALUES (?, ?, 0, 0, 0, 1, ?) ON CONFLICT(guild_id, discord_id) DO UPDATE SET shields = shields + 1, updated_at = excluded.updated_at").bind(gid, uid, Math.floor(Date.now() / 1000)).run();
    const r = await env.DB.prepare("SELECT shields FROM streak_state WHERE guild_id = ? AND discord_id = ?").bind(gid, uid).first();
    shields = Number(r && r.shields) || 0;
  } catch (_) {}
  try { await env.DB.prepare("INSERT INTO streak_events (guild_id, discord_id, kind, meta, created_at) VALUES (?, ?, 'shield_bought', ?, ?)").bind(gid, uid, JSON.stringify({ price: price }), Math.floor(Date.now() / 1000)).run(); } catch (_) {}
  return json({ ok: true, shields: shields, paid: price }, 200, headers);'''

NEW_BUY = '''  // الرصيد عند البوت: الخصم يمشي على مسار spend، وزيادة الدرع تصير بعد تأكيده
  if (price) {
    const ref = spendRef(uid, "streak_shield", gid, body.request_id || body.rid);
    const pay = await botSpend(env, uid, price, ref, "streak_shield", { kind: "streak_shield", guild_id: gid, price: price }, 9000);
    if (pay && pay.pending) return json({ ok: false, pending: true, ref: ref, price: price, message: "الطلب وصل البوت وينتظر التنفيذ" }, 202, headers);
    if (!pay || !pay.ok) return json({ code: "poor", error: "poor", need: price, message: "رصيدك ما يكفي لشراء الدرع" }, 402, headers);
  } else {
    try {
      await env.DB.prepare("INSERT INTO streak_state (guild_id, discord_id, current, longest, last_day, shields, updated_at) VALUES (?, ?, 0, 0, 0, 1, ?) ON CONFLICT(guild_id, discord_id) DO UPDATE SET shields = shields + 1, updated_at = excluded.updated_at").bind(gid, uid, Math.floor(Date.now() / 1000)).run();
    } catch (_) {}
  }
  let shields = 0;
  try {
    const r = await env.DB.prepare("SELECT shields FROM streak_state WHERE guild_id = ? AND discord_id = ?").bind(gid, uid).first();
    shields = Number(r && r.shields) || 0;
  } catch (_) {}
  return json({ ok: true, shields: shields, paid: price }, 200, headers);'''

sub(OLD_BUY, NEW_BUY, "shield buy via bot spend")

# ---- 4. the grant handler the bot confirmation runs
sub(
    'var SPEND_GRANTS = {\n',
    '''var SPEND_GRANTS = {
  streak_shield: async function (env, uid, meta) {
    const gid = String((meta && meta.guild_id) || "");
    if (!gid) return;
    await env.DB.prepare("INSERT INTO streak_state (guild_id, discord_id, current, longest, last_day, shields, updated_at) VALUES (?, ?, 0, 0, 0, 1, ?) ON CONFLICT(guild_id, discord_id) DO UPDATE SET shields = shields + 1, updated_at = excluded.updated_at").bind(gid, String(uid), Date.now()).run();
    try { await env.DB.prepare("INSERT INTO streak_events (guild_id, discord_id, kind, meta, created_at) VALUES (?, ?, 'shield_bought', ?, ?)").bind(gid, String(uid), JSON.stringify({ price: Number(meta && meta.price) || 0 }), Date.now()).run(); } catch (_) {}
  },
''',
    "spend grant handler",
)

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix50 applied: bot ledger for diamonds, audit payload, arabic messages")
