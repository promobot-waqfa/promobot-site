"""Every 429 carries retry_after, in seconds.

The Discord bot has to tell a member how long to wait instead of showing a raw
error. It cannot do that unless the worker says how long. Two of the three chat
429s (guild cap, global neuron cap) had no retry_after at all, and one cooldown
returned `seconds` under a different name.

This adds retry_after everywhere it can be computed exactly:
  - guild cap / neuron cap: seconds until the AI day rolls over (04:00 local,
    the same boundary aiDay uses);
  - the daily cooldown on the other route: seconds until it lifts.

The 429 that carries no computable window (`rate_limited`, no timer) is left
alone rather than given an invented number.

Nothing else changes: same status codes, same fields, retry_after is added.
"""
import sys

PATH = "worker/src/worker.js"
src = open(PATH, encoding="utf-8").read()


def sub(old, new, label):
    global src
    n = src.count(old)
    if n != 1:
        print("FAIL %s: %d matches" % (label, n))
        sys.exit(1)
    src = src.replace(old, new, 1)


# helper next to aiDay
sub(
    'function aiDay(now) { return Math.floor((Number(now || Date.now()) / 1000 + 4 * 3600) / 86400); }',
    'function aiDay(now) { return Math.floor((Number(now || Date.now()) / 1000 + 4 * 3600) / 86400); }\n'
    '// ثواني حتى يتجدّد اليوم (٤ الفجر) — تُستخدم في retry_after لكل 429 له نافذة معروفة\n'
    'function aiSecsToNextDay(now) {\n'
    '  const t = Number(now || Date.now());\n'
    '  const next = (aiDay(t) + 1) * 86400 - 4 * 3600;\n'
    '  return Math.max(1, Math.ceil(next - t / 1000));\n'
    '}',
    "helper",
)

# guild cap
sub(
    '  if (gcap && gc >= gcap) return { status: 429, body: { code: "guild_cap", limit: gcap, tier: tn, upgrade: tn === "free" } };',
    '  if (gcap && gc >= gcap) return { status: 429, body: { code: "guild_cap", limit: gcap, tier: tn, upgrade: tn === "free", retry_after: aiSecsToNextDay() } };',
    "guild cap retry_after",
)

# neuron cap
sub(
    '  if (tot >= (Number(st.global_neurons) || 9000)) return { status: 429, body: { code: "guild_cap", limit: gcap, tier: tn, upgrade: true } };',
    '  if (tot >= (Number(st.global_neurons) || 9000)) return { status: 429, body: { code: "guild_cap", limit: gcap, tier: tn, upgrade: true, retry_after: aiSecsToNextDay() } };',
    "neuron cap retry_after",
)

# three-day cooldown on the other route
sub(
    '    if (lastMk && now - Number(lastMk.at) < 3 * 86400000) return json({ error: "cooldown", next_at: Number(lastMk.at) + 3 * 86400000 }, 429, headers);',
    '    if (lastMk && now - Number(lastMk.at) < 3 * 86400000) return json({ error: "cooldown", next_at: Number(lastMk.at) + 3 * 86400000, retry_after: Math.max(1, Math.ceil((Number(lastMk.at) + 3 * 86400000 - now) / 1000)) }, 429, headers);',
    "cooldown next_at retry_after",
)

# short cooldown: keep seconds, add retry_after with the same value
sub(
    '    return json({ error: "cooldown", seconds: Math.ceil((cool * 1000 - (Date.now() - Number(last.last))) / 1000) }, 429, headers);',
    '    const __cds = Math.max(1, Math.ceil((cool * 1000 - (Date.now() - Number(last.last))) / 1000));\n'
    '    return json({ error: "cooldown", seconds: __cds, retry_after: __cds }, 429, headers);',
    "short cooldown retry_after",
)

open(PATH, "w", encoding="utf-8").write(src)
print("ai_fix47 applied: retry_after on every computable 429")
