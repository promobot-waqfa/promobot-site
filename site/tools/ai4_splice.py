import re, sys

src = 'assets/app.81d8f2cf-4r.js'
app = open(src, encoding='utf-8').read()
needle = 'const hash=location.hash.replace(/^#/,"") || "/";'
i = app.find(needle)
if i < 0:
    print('ANCHOR_MISSING hash line')
    sys.exit(1)
j = app.find('const view=$("view");', i)
if j < 0:
    print('ANCHOR_MISSING view line')
    sys.exit(1)
k = j + len('const view=$("view");')
branch = '\n  if(hash.indexOf("/ai")===0){ try{ currentRoute="ai"; try{ markNav("ai"); }catch(_){} if(window.__pbAiRender){ window.__pbAiRender(); } else { view.innerHTML = \'<div class="card pad" style="text-align:center;padding:40px 20px"><p style="color:var(--muted);font-size:13px;margin:0">\u062c\u0627\u0631\u064d \u0627\u0644\u062a\u062d\u0645\u064a\u0644\u2026</p></div>\'; } return; }catch(_){} }'
if 'window.__pbAiRender' not in app:
    app = app[:k] + branch + app[k:]
    print('spliced the ai route')
else:
    print('route already present')
open('assets/app4s.js', 'w', encoding='utf-8').write(app)
print('app4s written', len(app))

for sh in ['index.html', 'ar/index.html', 'en/index.html']:
    try:
        h = open(sh, encoding='utf-8').read()
    except FileNotFoundError:
        print('missing shell', sh)
        continue
    h2 = h
    h2 = re.sub(r'\s*<script src="/assets/ai3-[A-Za-z0-9]*\.js"></script>', '', h2)
    if 'assets/app4s.js' not in h2:
        h2 = h2.replace('assets/app.81d8f2cf-4r.js', 'assets/app4s.js')
        h2 = h2.replace('<script src="/assets/app4s.js', '<script src="/assets/ai4.js"></script>\n<script src="/assets/app4s.js')
    if h2 != h:
        open(sh, 'w', encoding='utf-8').write(h2)
        print('shell updated', sh)
    else:
        print('shell unchanged', sh)
