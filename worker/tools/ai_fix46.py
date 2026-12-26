"""Stop running 13 DDL statements on every cold isolate.

ensureAiTables ran CREATE TABLE IF NOT EXISTS x13 plus a seed check before the
chat route did anything else. A warm isolate skips it, but Cloudflare spreads
requests across isolates, so a large share of replies paid ~4s of DDL before
the first useful read: measured pre_ms 5.6s cold vs 1.5s warm on the same
code.

This probes for the tables with one cheap SELECT and skips the DDL when they
are already there. The seed check still runs, so a model-catalogue bump still
applies. If the probe fails the full DDL runs exactly as before.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()

old = '''async function ensureAiTables(env) {
  if (aiReady) return;
  const ddl = ['''
new = '''async function ensureAiTables(env) {
  if (aiReady) return;
  // الجداول موجودة في أغلب الحالات: فحص واحد رخيص بدل ١٣ أمر DDL في كل isolate بارد
  try {
    const probe = await env.DB.prepare("SELECT count(*) AS n FROM ai_settings").first();
    if (probe) { await aiSeedModels(env); aiReady = true; return; }
  } catch (_) {}
  const ddl = ['''

if src.count(old) != 1:
    print("FAIL: anchor found %d times" % src.count(old))
    sys.exit(1)
src = src.replace(old, new, 1)
open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix46 applied: ddl probe")
