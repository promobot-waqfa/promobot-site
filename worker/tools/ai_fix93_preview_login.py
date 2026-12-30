#!/usr/bin/env python3
"""Let a Cloudflare Pages preview origin complete the Discord login.

The /auth handler records the referring origin only if it is allowed, and the
callback only returns there if it is allowed. Both now accept the preview
predicate added in ai_fix92, so signing in from a branch preview comes back to
that preview instead of the main domain.
"""
import io, sys

P = "worker/src/worker.js"
src = io.open(P, encoding="utf-8").read()

if "isAllowedOrigin" not in src:
    print("ai_fix92 must run first")
    sys.exit(1)

pairs = [
    ('      const o = new URL(ref).origin;\n      if (allowedOrigins(env).has(o)) back = o;',
     '      const o = new URL(ref).origin;\n      if (isAllowedOrigin(o, env)) back = o;'),
    ('    const o = known0 && known0.origin ? String(known0.origin) : "";\n    if (o && allowedOrigins(env).has(o)) site = o;',
     '    const o = known0 && known0.origin ? String(known0.origin) : "";\n    if (o && isAllowedOrigin(o, env)) site = o;'),
]

changed = 0
for old, new in pairs:
    if new in src:
        continue
    if old not in src:
        print("anchor missing:\n" + old)
        sys.exit(1)
    src = src.replace(old, new, 1)
    changed += 1

io.open(P, "w", encoding="utf-8").write(src)
print("patched", changed)
