"""الأوامر: أسماء بديلة للحقل + عدّاد تخطي + استجابة تشخيصية، وحماية من مصفوفة فاضية."""
import io, sys
P = "worker/src/worker.js"
t = io.open(P, encoding="utf-8").read()
orig = t
def rep(old, new, label):
    global t
    if old in t:
        t = t.replace(old, new, 1); print("OK   " + label)
    else: print("MISS " + label)

rep('''  var seen = {};
  if (list) stmts.push(env.DB.prepare("DELETE FROM bot_commands"));
  for (var j = 0; list && j < list.length; j++) {
    var c = list[j] || {};
    var name = String(c.name || "").trim().slice(0, 64);
    if (!name || seen[name]) continue;
    seen[name] = 1;''',
'''  var seen = {};
  var skippedNoName = 0;
  var sampleKeys = null;
  if (list && list.length) stmts.push(env.DB.prepare("DELETE FROM bot_commands"));
  for (var j = 0; list && j < list.length; j++) {
    var c = list[j] || {};
    var name = String(c.name || c.command || c.cmd || c.key || "").trim().slice(0, 64);
    if (!name) {
      skippedNoName++;
      if (!sampleKeys) { try { sampleKeys = Object.keys(c).slice(0, 12).join(","); } catch (_) { sampleKeys = "?"; } }
      continue;
    }
    if (seen[name]) continue;
    seen[name] = 1;''', "name aliases + skip counter")

rep('''  return json({ ok: true, commands: list ? Object.keys(seen).length : null, features: feat ? Object.keys(seenF).length : null, updated_at: now }, 200, headers);''',
'''  return json({
    ok: true,
    commands: list ? { received: list.length, written: Object.keys(seen).length, skipped_no_name: skippedNoName, sample_keys: sampleKeys } : null,
    features: feat ? { received: feat.length, written: Object.keys(seenF).length } : null,
    kept_commands: (list && !list.length) ? true : undefined,
    updated_at: now
  }, 200, headers);''', "diagnostic response")

if t != orig:
    io.open(P, "w", encoding="utf-8").write(t); print("worker written")
else:
    print("no change")

# retry: push raced with site-docs2
