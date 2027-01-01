#!/usr/bin/env python3
# worker_jobs85: allow the seven job kinds the site needs (rules + panels + welcome preview/test).
import io, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
fp = os.path.join(ROOT, "worker", "src", "worker.js")
src = io.open(fp, encoding="utf-8").read()

NEW = ["rules_save", "rules_publish", "panel_post", "panel_sync", "panel_delete", "welcome_preview", "welcome_test"]

m = re.search(r'const FEAT_JOB_KINDS = \[([^\]]*)\];', src)
if not m:
    sys.exit("worker_jobs85: FEAT_JOB_KINDS not found")
have = re.findall(r'"([a-z0-9_]+)"', m.group(1))
missing = [k for k in NEW if k not in have]
added = have + missing
if len(set(added)) != len(added):
    sys.exit("worker_jobs85: duplicate kind")
line = 'const FEAT_JOB_KINDS = [' + ", ".join('"%s"' % k for k in added) + '];'
src = src[:m.start()] + line + src[m.end():]

# bump the build marker so the deploy can be verified from outside
old = re.search(r'const SITE_BUILD = "([^"]*)";', src)
if not old:
    sys.exit("worker_jobs85: SITE_BUILD not found")
prev = old.group(1)
src = src.replace('const SITE_BUILD = "%s";' % prev, 'const SITE_BUILD = "2027-01-01.97";', 1)

io.open(fp, "w", encoding="utf-8").write(src)
print("kinds:", len(added), "added:", ",".join(missing) or "none", "build:", prev, "-> 2027-01-01.97")
