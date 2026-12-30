#!/usr/bin/env python3
# site_pages42: collapse the 95 script requests into a few bundles (same order, fewer round trips).
import io, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

def asset_path(src):
    p = src.split("?")[0]
    i = p.find("assets/")
    if i < 0:
        return None
    return os.path.join(ROOT, p[i:])

TAG_RE = re.compile(r'[ \t]*<script[^>]*src="([^"]+)"[^>]*></script>')
INLINE_RE = re.compile(r'<script(?![^>]*\bsrc=)[^>]*>')

for rel in ["index.html", "ar/index.html", "en/index.html"]:
    path = os.path.join(ROOT, rel)
    t = io.open(path, encoding="utf-8").read()
    if "bundle-site" in t:
        print("already bundled", rel)
        continue
    inline_pos = [m.start() for m in INLINE_RE.finditer(t)]
    groups = {}
    order = []
    for m in TAG_RE.finditer(t):
        gi = sum(1 for p in inline_pos if p < m.start())
        if gi not in groups:
            groups[gi] = []
            order.append(gi)
        groups[gi].append((m.start(), m.end(), m.group(1), "defer" in m.group(0)))
    if not groups:
        print("no scripts", rel)
        continue
    edits = []
    for gi in order:
        items = groups[gi]
        body = []
        missing = []
        for start, end, src, defr in items:
            fp = asset_path(src)
            if not fp or not os.path.exists(fp):
                missing.append(src)
                continue
            body.append("/* ---- %s ---- */\n" % os.path.basename(fp) + io.open(fp, encoding="utf-8").read())
        if missing:
            print("  missing (skipped):", missing[:3])
        if not body:
            continue
        name = "bundle-site%d.js" % gi
        io.open(os.path.join(ROOT, "assets", name), "w", encoding="utf-8").write("\n".join(body))
        all_defer = all(d for _, _, _, d in items)
        tag = '<script src="/assets/%s?v=1"%s></script>' % (name, " defer" if all_defer else "")
        first = items[0][0]
        for start, end, src, defr in items:
            edits.append((start, end, ""))
        edits.append((first, first, tag))
    edits.sort(key=lambda e: e[0], reverse=True)
    for start, end, new in edits:
        t = t[:start] + new + t[end:]
    io.open(path, "w", encoding="utf-8").write(t)
    print("bundled", rel, "groups", len(order))
print("done")
