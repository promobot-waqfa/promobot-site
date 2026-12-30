#!/usr/bin/env python3
"""Allow Cloudflare Pages preview origins (branch previews) to call the API.

Only https://<branch>.promobot-site.pages.dev is added; every other origin keeps
the existing allow-list behaviour.
"""
import io, re, sys

P = "worker/src/worker.js"
src = io.open(P, encoding="utf-8").read()

if "PREVIEW_ORIGIN_RE" in src:
    print("already patched")
    sys.exit(0)

anchor = 'function corsHeaders(request, env) {'
assert anchor in src, "corsHeaders not found"

helper = '''const PREVIEW_ORIGIN_RE = /^https:\\/\\/[a-z0-9][a-z0-9-]*\\.promobot-site\\.pages\\.dev$/;
function isAllowedOrigin(origin, env) {
  const o = String(origin || "").replace(/\\/+$/, "");
  if (!o) return false;
  if (allowedOrigins(env).has(o)) return true;
  return PREVIEW_ORIGIN_RE.test(o);
}
'''

src = src.replace(anchor, helper + anchor, 1)

old = '  const allow = origin && allowSet.has(origin) ? origin : (siteOrigin(env) || "*");'
new = '  const allow = origin && isAllowedOrigin(origin, env) ? origin : (siteOrigin(env) || "*");'
assert old in src, "cors allow line not found"
src = src.replace(old, new, 1)

io.open(P, "w", encoding="utf-8").write(src)
print("patched")
