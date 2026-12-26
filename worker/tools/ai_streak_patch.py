#!/usr/bin/env python3
"""PromoBot: AI assistant + streak routes (worker side). Idempotent.

C1: settings saves are read-modify-write of the whole stored body; defaults apply at read time only.
C2: every settings row carries updated_at (unix seconds), bumped on write, returned on read.
"""
import sys

PATH = "worker/src/worker.js"
BLOCKS = ["worker/tools/blk1.js", "worker/tools/blk2.js", "worker/tools/blk3.js"]
ANCHOR = '    if (p === "/api/plans/guilds") return handlePlansGuilds(request, env, headers);'
ROUTES = """    if (p === "/api/ai/settings") return handleAiSettings(request, env, headers);
    if (p === "/api/ai/save") return request.method === "POST" ? handleAiSave(request, env, headers) : json({ error: "method" }, 405, headers);
    if (p === "/api/ai/models") return handleAiModels(request, env, headers);
    if (p === "/api/ai/chat") return handleAiChat(request, env, headers);
    if (p === "/api/ai/translate") return handleAiTranslate(request, env, headers);
    if (p === "/api/ai/checksite") return handleAiCheckSite(request, env, headers);
    if (p === "/api/ai/image") return handleAiImage(request, env, headers);
    if (p === "/api/ai/tts") return handleAiTts(request, env, headers);
    if (p === "/api/ai/clear") return handleAiClear(request, env, headers);
    if (p === "/api/streak/settings") return handleStreakSettings(request, env, headers);
    if (p === "/api/streak/save") return request.method === "POST" ? handleStreakSave(request, env, headers) : json({ error: "method" }, 405, headers);
    if (p === "/api/streak/touch") return handleStreakTouch(request, env, headers);
    if (p === "/api/streak/shield/buy") return handleStreakShieldBuy(request, env, headers);
    if (p === "/api/streak/overview") return handleStreakOverview(request, env, headers);
    if (p === "/api/streak/remaining") return handleStreakRemaining(request, env, headers);"""


def ensure_ai_binding():
    """Workers AI binding, so env.AI exists in the deployed worker."""
    path = "worker/wrangler.toml"
    try:
        src = open(path, encoding="utf-8").read()
    except Exception:
        print("no wrangler.toml", file=sys.stderr)
        return
    if "[ai]" in src:
        return
    if not src.endswith("\n"):
        src += "\n"
    src += '\n[ai]\nbinding = "AI"\n'
    open(path, "w", encoding="utf-8").write(src)
    print("added AI binding")


def main():
    src = open(PATH, encoding="utf-8").read()
    if "async function ensureAiTables" in src:
        print("already patched")
        return 0
    block = "\n".join(open(p, encoding="utf-8").read().rstrip("\n") for p in BLOCKS)
    block = block.replace("global_neurons: 9000000", "global_neurons: 9000")
    anchor_fn = "async function handlePremiumBuy(request, env, headers) {"
    if anchor_fn not in src:
        print("function anchor missing", file=sys.stderr)
        return 2
    src = src.replace(anchor_fn, block + "\n\n" + anchor_fn, 1)
    if ANCHOR not in src:
        print("route anchor missing", file=sys.stderr)
        return 3
    src = src.replace(ANCHOR, ANCHOR + "\n" + ROUTES, 1)
    open(PATH, "w", encoding="utf-8").write(src)
    ensure_ai_binding()
    print("patched bytes", len(src.encode()))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
