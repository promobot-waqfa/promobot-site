"""Make every patch workflow actually fail on a worker syntax error.

The patch jobs used to run `node --check worker/src/worker.js || true`, which
turns the syntax gate into a no-op: a broken worker still got committed and
pushed. This rewrites that step to copy the file to a .mjs and check it, with
no `|| true`, so a syntax error stops the job before the commit step.

Only the node --check gate line is touched. Other `|| true` uses (curl in a
command substitution, grep guards) are left alone on purpose.
"""
import glob
import re
import sys

GATE = re.compile(
    r"^(?P<lead>\s*-\s*run:\s*)node --check worker/src/worker\.js\s*\|\|\s*true\s*$"
)
REPLACEMENT = "cp worker/src/worker.js /tmp/w.mjs && node --check /tmp/w.mjs"

changed = []
for path in sorted(glob.glob(".github/workflows/*.yml")):
    with open(path, encoding="utf-8") as fh:
        lines = fh.read().split("\n")
    out = []
    touched = False
    for line in lines:
        match = GATE.match(line)
        if match:
            out.append(match.group("lead") + REPLACEMENT)
            touched = True
        else:
            out.append(line)
    if touched:
        with open(path, "w", encoding="utf-8") as fh:
            fh.write("\n".join(out))
        changed.append(path)

print("gated: %d" % len(changed))
for path in changed:
    print("  " + path)

left = []
for path in sorted(glob.glob(".github/workflows/*.yml")):
    with open(path, encoding="utf-8") as fh:
        for num, line in enumerate(fh, 1):
            if "node --check" in line and "|| true" in line:
                left.append("%s:%d" % (path, num))
if left:
    print("still bypassed:")
    for item in left:
        print("  " + item)
    sys.exit(1)
