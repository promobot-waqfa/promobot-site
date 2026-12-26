import glob, sys

changed = []
for p in sorted(glob.glob('.github/workflows/*.yml')):
    lines = open(p, encoding='utf-8').read().split('\n')
    out = []
    touched = False
    for ln in lines:
        if 'node --check' in ln and '|| true' in ln:
            new = ln.split('|| true')[0].rstrip()
            if 'node --check worker/src/worker.js' in new:
                indent = new[:len(new) - len(new.lstrip())]
                new = indent + 'cp worker/src/worker.js /tmp/w.mjs && node --check /tmp/w.mjs'
            out.append(new)
            touched = True
        else:
            out.append(ln)
    if touched:
        open(p, 'w', encoding='utf-8').write('\n'.join(out))
        changed.append(p)

print('gated:', len(changed))
for c in changed:
    print(' ', c)
