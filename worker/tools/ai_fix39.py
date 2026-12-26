import sys

p = 'worker/src/worker.js'
s = open(p, encoding='utf-8').read()

marker = '.run();).run();'
if marker not in s:
    print('already fixed')
    sys.exit(0)

start = s.index('await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_memory (guild_id')
end = s.index(marker, start) + len(marker)
good = ('await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_memory (guild_id TEXT NOT NULL, user_id TEXT NOT NULL, fact TEXT NOT NULL, source TEXT, created_at INTEGER NOT NULL, PRIMARY KEY (guild_id, user_id, fact))").run();\n'
        'await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_memory_sum (guild_id TEXT NOT NULL, channel_id TEXT NOT NULL, user_id TEXT NOT NULL, body TEXT, updated_at INTEGER, PRIMARY KEY (guild_id, channel_id, user_id))").run();')
s = s[:start] + good + s[end:]
open(p, 'w', encoding='utf-8').write(s)
print('fixed aiMemoryReady')
