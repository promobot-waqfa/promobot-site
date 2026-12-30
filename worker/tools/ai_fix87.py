#!/usr/bin/env python3
# ai_fix87.py — الرصيد للعرض من البوت فقط (كاش ٣٠ ثانية في الذاكرة)، وbot_balances سجل فقط.
# + helper botAdjust لمسار POST /api/balance/adjust مع ref ثابت.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "botAdjustRef" in s:
    print("already patched")
    sys.exit(0)

OLD_START = "async function readBalanceInfo(env, discordId) {"
OLD_END = "async function readBalance(env, discordId) {"
i = s.find(OLD_START); j = s.find(OLD_END)
if i < 0 or j < 0 or j < i:
    raise SystemExit("readBalanceInfo anchors not found (i=%d j=%d)" % (i, j))

NEW = '''// كاش العرض في الذاكرة فقط — لا نقرأ الأرقام من الجدول للعرض أبداً
var balCache = { m: {}, at: {} };
function balCacheGet(id) {
  var t = balCache.at[id] || 0;
  if (Date.now() - t > 30000) return null;
  var v = balCache.m[id];
  return v === undefined ? null : v;
}
function balCacheSet(id, v) { balCache.m[id] = v; balCache.at[id] = Date.now(); }

async function readBalanceInfo(env, discordId) {
  const id = String(discordId);
  const hit = balCacheGet(id);
  if (hit !== null) return { diamonds: hit, at: balCache.at[id], source: "bot-cache" };
  const key = env.BACKEND_KEY || "";
  const base = backendBase(env);
  if (key && base) {
    try {
      const r = await botFetch(base + "/api/balance/" + encodeURIComponent(id), { headers: { "x-promobot-key": key }, cache: "no-store" }, 3000);
      if (r.ok) {
        const j = await r.json();
        const pick = (o) => {
          if (!o || typeof o !== "object") return null;
          for (const k of ["diamonds", "balance", "d"]) {
            if (o[k] !== undefined && o[k] !== null && Number.isFinite(Number(o[k]))) return Number(o[k]);
          }
          return null;
        };
        let v = pick(j);
        if (v === null && j && typeof j === "object") v = pick(j.user) !== null ? pick(j.user) : pick(j.data);
        if (v !== null) {
          balCacheSet(id, v);
          try { await botBalanceSet(env, id, v, Date.now()); } catch (_) {}
          return { diamonds: v, at: Date.now(), source: "bot-live" };
        }
      }
    } catch (_) {}
  }
  // البوت ما رد: لا نعرض رقم من الجدول — نرجّع غير متاح
  return { diamonds: null, at: null, source: "unavailable" };
}

// تعديل الرصيد عند البوت أولاً (ref ثابت = idempotent)، والجدول سجل بعدها
async function botAdjustRef(env, id, delta, ref, reason) {
  const key = env.BACKEND_KEY || "";
  const base = backendBase(env);
  if (!key || !base) return { ok: false, error: "no_backend" };
  try {
    const r = await botFetch(base + "/api/balance/adjust", {
      method: "POST",
      headers: { "x-promobot-key": key, "content-type": "application/json" },
      body: JSON.stringify({ discord_id: String(id), delta: Number(delta) || 0, ref: String(ref), reason: String(reason || "") }),
      cache: "no-store",
    }, 4000);
    const t = await r.text();
    let d = null;
    try { d = JSON.parse(t); } catch (_) {}
    if (!r.ok) return { ok: false, status: r.status, error: (d && d.error) || "bot_error", body: d };
    const bal = d && Number.isFinite(Number(d.balance)) ? Number(d.balance) : null;
    if (bal !== null) {
      balCacheSet(String(id), bal);
      try { await botBalanceSet(env, String(id), bal, Date.now()); } catch (_) {}
    }
    return { ok: true, status: r.status, body: d };
  } catch (_) {
    return { ok: false, error: "bot_unreachable" };
  }
}

'''
s = s[:i] + NEW + s[j:]
io.open(P, "w", encoding="utf-8").write(s)
print("patched readBalanceInfo + botAdjustRef")
