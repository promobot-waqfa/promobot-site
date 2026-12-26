#!/usr/bin/env python3
"""PromoBot AI: free tier must stay on Workers-hosted small models (no gemini/groq keys)."""
PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()
n = 0
def rep(old, new):
    global src, n
    if old in src:
        src = src.replace(old, new, 1); n += 1; print("ok:", old[:60].replace("\n", " "))
    else:
        print("MISS:", old[:60].replace("\n", " "))

rep('''  var chat = cat.filter(function (m) { return m.kind === "chat" && !m.fallback && !m.premium; });
  if (gate.model === "small") {''',
    '''  var chat = cat.filter(function (m) { return m.kind === "chat" && !m.fallback && !m.premium; });
  if (gate.model === "small") {
    var wk = chat.filter(function (m) { return m.provider === "workers"; });
    if (wk.length) chat = wk;''')

rep('''  const small = chat.filter(function (m) { return /8b|3b|mini|small/i.test(String(m.id || "") + String(m.model || "")); }).map(function (m) { return m.id; });''',
    '''  const wchat = chat.filter(function (m) { return m.provider === "workers"; });
  const pool = wchat.length ? wchat : chat;
  const small = pool.filter(function (m) { return /8b|3b|mini|small/i.test(String(m.id || "") + String(m.model || "")); }).map(function (m) { return m.id; });''')

rep('  const freeIds = small.length ? small : chat.slice(-1).map(function (m) { return m.id; });',
    '  const freeIds = small.length ? small : pool.slice(-1).map(function (m) { return m.id; });')

open(PATH, "w", encoding="utf-8").write(src)
print("edits:", n, "bytes:", len(src))
