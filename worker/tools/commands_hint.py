"""commands_hint لكل أمر، وtier_planned لكل ميزة، مع ALTER للجداول القائمة."""
import io
P = "worker/src/worker.js"
t = io.open(P, encoding="utf-8").read(); orig = t
def rep(old, new, label):
    global t
    if old in t: t = t.replace(old, new, 1); print("OK   " + label)
    else: print("MISS " + label)

rep('''    "CREATE TABLE IF NOT EXISTS bot_commands (name TEXT PRIMARY KEY, description_ar TEXT, category TEXT, usage TEXT, permissions TEXT, tier TEXT, aliases TEXT, updated_at INTEGER NOT NULL DEFAULT 0)"
  ).run();''',
'''    "CREATE TABLE IF NOT EXISTS bot_commands (name TEXT PRIMARY KEY, description_ar TEXT, category TEXT, usage TEXT, permissions TEXT, tier TEXT, aliases TEXT, hint TEXT, updated_at INTEGER NOT NULL DEFAULT 0)"
  ).run();''', "commands table + hint")

rep('''    "CREATE TABLE IF NOT EXISTS bot_features (key TEXT PRIMARY KEY, title_ar TEXT, what_it_does TEXT, needs TEXT, commands TEXT, tier TEXT, limit_text TEXT, updated_at INTEGER NOT NULL DEFAULT 0)"''',
'''    "CREATE TABLE IF NOT EXISTS bot_features (key TEXT PRIMARY KEY, title_ar TEXT, what_it_does TEXT, needs TEXT, commands TEXT, tier TEXT, limit_text TEXT, tier_planned TEXT, updated_at INTEGER NOT NULL DEFAULT 0)"''', "features table + tier_planned")

rep('''      "INSERT INTO bot_commands (name, description_ar, category, usage, permissions, tier, aliases, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"''',
'''      "INSERT INTO bot_commands (name, description_ar, category, usage, permissions, tier, aliases, hint, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"''', "commands insert cols")

rep('''      Array.isArray(c.aliases) ? c.aliases.slice(0, 12).join(",").slice(0, 200) : String(c.aliases || "").slice(0, 200),
      now
    ));''',
'''      Array.isArray(c.aliases) ? c.aliases.slice(0, 12).join(",").slice(0, 200) : String(c.aliases || "").slice(0, 200),
      String(c.commands_hint || c.hint || "").slice(0, 300),
      now
    ));''', "commands hint value")

rep('''      "INSERT INTO bot_features (key, title_ar, what_it_does, needs, commands, tier, limit_text, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"''',
'''      "INSERT INTO bot_features (key, title_ar, what_it_does, needs, commands, tier, limit_text, tier_planned, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"''', "features insert cols")

rep('''      String(f.limit || "").slice(0, 120),
      now
    ));''',
'''      String(f.limit || "").slice(0, 120),
      String(f.tier_planned || "").slice(0, 24),
      now
    ));''', "features tier_planned value")

rep('''    var r = await env.DB.prepare("SELECT name, description_ar, category, usage, permissions, tier, aliases, updated_at FROM bot_commands ORDER BY category, name").all();''',
'''    var r = await env.DB.prepare("SELECT name, description_ar, category, usage, permissions, tier, aliases, hint, updated_at FROM bot_commands ORDER BY category, name").all();''', "commands select")

rep('''        aliases: x.aliases ? String(x.aliases).split(",").filter(Boolean) : []
      };''',
'''        aliases: x.aliases ? String(x.aliases).split(",").filter(Boolean) : [],
        hint: x.hint || ""
      };''', "commands out")

rep('''    var r = await env.DB.prepare("SELECT key, title_ar, what_it_does, needs, commands, tier, limit_text, updated_at FROM bot_features ORDER BY title_ar").all();''',
'''    var r = await env.DB.prepare("SELECT key, title_ar, what_it_does, needs, commands, tier, limit_text, tier_planned, updated_at FROM bot_features ORDER BY title_ar").all();''', "features select")

rep('''        limit: x.limit_text || ""
      };''',
'''        limit: x.limit_text || "",
        tier_planned: x.tier_planned || ""
      };''', "features out")

rep('''  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS bot_features (key TEXT PRIMARY KEY''',
'''  try { await env.DB.prepare("ALTER TABLE bot_commands ADD COLUMN hint TEXT").run(); } catch (_) {}
  try { await env.DB.prepare("ALTER TABLE bot_features ADD COLUMN tier_planned TEXT").run(); } catch (_) {}
  await env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS bot_features (key TEXT PRIMARY KEY''', "alter columns")

if t != orig:
    io.open(P, "w", encoding="utf-8").write(t); print("worker written")
else:
    print("no change")

# retry: raced with site-docs3
