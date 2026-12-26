import sys

p = 'assets/ai4.js'
s = open(p, encoding='utf-8').read()

if 'USAGE = null, MEM = null;' in s and 'var pending = 5;' in s and 'api/ai/memory?guild_id=' in s:
    print('already fixed')
    sys.exit(0)

a = 'var GUILDS = null, GID = "", ST = null, TIERS = null, TIER = "free", GATE = null, CHANS = null, MODELS = null, BUSY = false, USAGE = null;'
if a in s:
    s = s.replace(a, a[:-1] + ', MEM = null;', 1)

b = '    var pending = 4;'
if b in s:
    s = s.replace(b, '    var pending = 5;', 1)

c = '    j("/api/ai/channels?guild_id=" + encodeURIComponent(GID)).then(function (x) { CHANS = (x && x.channels) || []; }).catch(function () { CHANS = CHANS || []; });\n  }'
add = ('    j("/api/ai/memory?guild_id=" + encodeURIComponent(GID)).then(function (x) {\n'
       '      MEM = { facts: (x && x.facts) || [], summary: (x && x.summary) || "" };\n'
       '      done();\n'
       '    }).catch(function () { MEM = MEM || { facts: [], summary: "" }; done(); });\n  }')
if c in s:
    s = s.replace(c, c[:-4] + add, 1)

open(p, 'w', encoding='utf-8').write(s)
print('patched ai4 memory')
