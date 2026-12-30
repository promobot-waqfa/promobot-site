#!/usr/bin/env python3
# ai_fix73.py — رصيد الدايموند يُقرأ حيًّا من البوت (/api/balance/:id) بكاش دقيقتين، وD1 ما يبقى مصدر.
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = os.path.join(ROOT, "worker", "src", "worker.js")
s = io.open(P, encoding="utf-8").read()
if "bot-live" in s:
    print("already patched")
    sys.exit(0)

OLD = '''async function readBalanceInfo(env, discordId) {
  try {
    const b = await env.DB.prepare("SELECT diamonds, at FROM bot_balances WHERE discord_id = ?").bind(discordId).first();
    if (b) return { diamonds: Number(b.diamonds), at: Number(b.at) || null, source: "bot" };
  } catch (_) {}
  const row = await env.DB.prepare("SELECT diamonds FROM balances WHERE discord_id = ?").bind(discordId).first();
  return { diamonds: row ? row.diamonds : null, at: null, source: "mirror" };
}'''
NEW = '''async function readBalanceInfo(env, discordId) {
  const id = String(discordId);
  let cached = null;
  try {
    const b = await env.DB.prepare("SELECT diamonds, at FROM bot_balances WHERE discord_id = ?").bind(id).first();
    if (b) cached = { diamonds: Number(b.diamonds), at: Number(b.at) || null, source: "bot" };
  } catch (_) {}
  const FRESH_MS = 120000;
  if (cached && cached.at && Date.now() - cached.at < FRESH_MS) return cached;
  const key = env.BACKEND_KEY || "";
  const base = backendBase(env);
  if (key && base) {
    try {
      const r = await fetch(base + "/api/balance/" + encodeURIComponent(id), { headers: { "x-promobot-key": key }, cache: "no-store" });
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
          try { await botBalanceSet(env, id, v, Date.now()); } catch (_) {}
          return { diamonds: v, at: Date.now(), source: "bot-live" };
        }
      }
    } catch (_) {}
  }
  if (cached) return cached;
  const row = await env.DB.prepare("SELECT diamonds FROM balances WHERE discord_id = ?").bind(id).first();
  return { diamonds: row ? row.diamonds : null, at: null, source: "mirror" };
}'''
if s.count(OLD) != 1:
    raise SystemExit("anchor count %d" % s.count(OLD))
s = s.replace(OLD, NEW, 1)
io.open(P, "w", encoding="utf-8").write(s)
print("patched live balance")
