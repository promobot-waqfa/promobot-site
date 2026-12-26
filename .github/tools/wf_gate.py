"""Fail if any patch workflow skips its worker syntax check.

History: the patch jobs ran `node --check worker/src/worker.js || true`, which
turns the gate into a no-op, so a broken worker still got committed and pushed.
All 25 of those workflows were fixed by hand. This script is read-only: it
never rewrites a workflow. It fails the build if the bypass comes back, or if a
workflow that applies a worker patch stops running a syntax check at all.

An earlier version of this file rewrote the workflows itself. That cannot work
from CI: GitHub refuses to let a workflow's own token modify files under
.github/workflows, and we do not want a script writing workflow files anyway.
"""
import glob
import re
import sys

BYPASS = re.compile(r"node\s+--check[^\n]*\|\|\s*true")
CHECK = re.compile(r"node\s+--check")
PATCH = re.compile(r"python3\s+worker/tools/\S+\.py")

problems = []
gated = 0
for path in sorted(glob.glob(".github/workflows/*.yml")):
    text = open(path, encoding="utf-8").read()
    if BYPASS.search(text):
        problems.append("%s: a node --check line still ends with `|| true`" % path)
        continue
    if PATCH.search(text) and "worker/src/worker.js" in text:
        if not CHECK.search(text):
            problems.append("%s: applies a worker patch but never checks the syntax" % path)
            continue
    if CHECK.search(text):
        gated += 1

print("workflows with a real syntax gate: %d" % gated)
if problems:
    print("problems:")
    for p in problems:
        print("  " + p)
    sys.exit(1)
print("ok: no workflow bypasses its syntax check")
