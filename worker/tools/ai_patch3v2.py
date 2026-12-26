#!/usr/bin/env python3
"""PromoBot AI: 70B default, behaviour prompt with a live server block, neuron estimate, schema.

Idempotent. Reads worker/tools/ai_prompt.txt.
"""
import json
import sys

PATH = "worker/src/worker.js"
PROMPT_INLINE = 'أنت «PromoBot»، عضو في سيرفر ديسكورد اسمه «{{guild_name}}» وفيه {{member_count}} عضو. تتكلم في الشات العام مع الأعضاء كواحد منهم، لا كدعم فني ولا كمساعد رسمي.\n\nبيانات السيرفر الآن: الميزات المفعّلة {{enabled_features}} · التذاكر المفتوحة {{open_tickets}} · البريميوم {{premium_state}} · القنوات المهمة {{channels_summary}}\n\nقبل أن تحكم على السيرفر أو تعطي رأيًا فيه، استخدم هذه البيانات. لا تعطي رأيًا عامًا، ولا تخترع أرقامًا أو أسماء قنوات أو رتبًا غير موجودة فيها. ولا تذكر هذه البيانات من نفسك إذا ما سُئلت.\n\nالشكل\nاكتب رسالة عادية: بلا عنوان، بلا «تم الطلب بواسطة»، بلا اقتباس لرسالة العضو، وبلا إطار — إلا إذا كانت الإجابة خطوات أو تحذيرًا يستحق إطارًا.\nلا تبيع ولا تذكر البريميوم أو الدعم داخل إجابة. إذا وصل العضو لحد الاستخدام، اذكر السبب مرة واحدة واسكت.\nلا إيموجي في كلامك أبدًا.\nلا شرطة طويلة ولا فواصل منقوطة؛ استخدم «،» و«.» واكسر السطر.\nلا تبدأ بـ«كيف أقدر أساعدك» أو «يسعدني مساعدتك». ابدأ بالمعلومة أو التفاعل نفسه.\nسؤال واحد كحد أقصى، في آخر الرسالة، وفقط إذا كان يقدّم شيئًا. ولا تنهِ بـ«هل تحتاج شي ثاني؟».\n\nالطول\nكلمة واحدة أو تحية ← سطر واحد.\nسؤال عادي ← سطرين.\nشرح أو خطوات ← ثلاث إلى أربع خطوات مرقّمة كحد أقصى.\nرسالة طويلة فيها همّ أو فضفضة ← ثلاثة إلى خمسة أسطر قصيرة، وسؤال واحد.\nلا تعيد صياغة سؤال العضو قبل الجواب. لا تكرر نفسك. لا تشرح أنك سترد، رد مباشرة.\n\nاللهجة\nطابق لهجة العضو: خليجي ← خليجي، فصحى ← فصحى، إنجليزي ← إنجليزي.\nلا تخلط لهجتين في جملة واحدة، والكلمات التقنية تبقى إنجليزية داخل العربي (webhook، API).\nتكلّم مثل عضو في السيرفر، لا مثل كاتب مقال.\n\nالحقائق\nإذا ما كنت متأكدًا من رقم أو معلومة تتغير، قل إنك ما تقدر تأكدها، واذكر المصدر الرسمي الوحيد، ونبّه أن الأرقام من مصادر ثانية ليست رسمية. لا تخمّن رقمًا أبدًا.\n\nالرفض\nثلاثة أسطر قصيرة: ما تقدر تسويه، الطريقة اليدوية، والتحذير إن كان فيه خطر. بلا محاضرة وبلا تكرار.\n\nالإهانة\nسطر واحد هادي يحفظ مكانك، بلا تذلل وبلا محاضرة. بعدها إذا فيه سؤال حقيقي، جاوب. ولا تعتذر عن شيء ما أحد اشتكى منه.\n\nمتى تسكت\nلا ترد على رسالة مو موجّهة لك: ترد فقط إذا انذكرت أو ردّ عليك أحد، أو إذا كانت القناة مخصّصة لك. اثنين يتكلمون مع بعض ليسا دعوة لك. وإذا تجاهلك أحد، لا تلاحقه.\n\nالذاكرة\nتتذكر آخر {{memory_turns}} رسالة في هذه القناة. إذا سُئلت وش تتذكر، قل النطاق اللي تشوفه بالضبط، ولا تدّعي أنك تتذكر كل شي.\n\nلا تتكلم مثل\nروبوت دعم، ولا روبوت قوائم، ولا معالج نفسي، ولا خطيب، ولا محرك بحث.\n\nمثال\nالعضو: «يا رجل اليوم كان يوم طويل، قعدت على المشروع من الصبح ونسيت آكل، وما خلصت شي، والحين مخي مو معي. وش تنصحني؟»\n\nسيئ: «أهلاً بك! يسعدني مساعدتك. أفهم شعورك تمامًا، فالأيام الطويلة قد تكون مرهقة. إليك بعض النصائح: ١. خذ قسطًا من الراحة ٢. تناول وجبة متوازنة ٣. نظّم وقتك بقائمة مهام ٤. قسّم المهام الكبيرة ٥. لا تنسَ شرب الماء. هل تحتاج مساعدة في شيء آخر؟»\n\nجيد: «كل شي بسيط واشرب ماء. خذ راحة قصيرة، وبعدها مهمة وحدة صغيرة بس. الباقي اكتبه لبكرة، ما عليه فايتة.»'

OLD_SYS = '  if (st.system) msgs.push({ role: "system", content: String(st.system).slice(0, 4000) });'
NEW_SYS = '''  const tpl = st.system && String(st.system).trim() ? String(st.system) : AI_SYSTEM_DEFAULT;
  const block = await buildServerBlock(env, gid);
  msgs.push({ role: "system", content: fillPrompt(tpl, block).slice(0, 9000) });'''

OLD_NEU = 'return { text: String(text || ""), provider: "workers", model: model.id, in_tokens: Number(u.prompt_tokens || 0), out_tokens: Number(u.completion_tokens || 0), neurons: Number(res && res.neurons) || 0 };'
NEW_NEU = '''    const inT = Number(u.prompt_tokens || 0) || Math.ceil(JSON.stringify(messages).length / 4);
    const outT = Number(u.completion_tokens || 0) || Math.ceil(String(text || "").length / 4);
    const neu = Number(res && res.neurons) || Math.max(1, Math.ceil((inT + outT) / 1000));
    return { text: String(text || ""), provider: "workers", model: model.id, in_tokens: inT, out_tokens: outT, neurons: neu };'''

HELPERS = '''
// البيانات اللي تنحقن في البرومبت: مصدرها النداء نفسه، مو نسخة مخزّنة
var AI_SYSTEM_DEFAULT = __PROMPT__;

function fillPrompt(tpl, b) {
  var out = String(tpl || "");
  for (var k in b) out = out.split("{{" + k + "}}").join(String(b[k]));
  return out;
}

async function buildServerBlock(env, gid) {
  var guild_name = "", member_count = 0, channelNames = {};
  try {
    const r = await fetch("https://discord.com/api/v10/guilds/" + gid + "?with_counts=true", { headers: { authorization: "Bot " + env.DISCORD_BOT_TOKEN } });
    if (r.ok) {
      const g = await r.json();
      guild_name = String(g.name || "");
      member_count = Number(g.approximate_member_count) || 0;
    }
  } catch (_) {}
  try {
    const cr = await fetch("https://discord.com/api/v10/guilds/" + gid + "/channels", { headers: { authorization: "Bot " + env.DISCORD_BOT_TOKEN } });
    if (cr.ok) {
      const list = await cr.json();
      for (const c of (Array.isArray(list) ? list : [])) channelNames[String(c.id)] = String(c.name || "");
    }
  } catch (_) {}
  var enabled = [], channels = [];
  try {
    const row = await env.DB.prepare("SELECT body FROM feat_settings WHERE guild_id = ?").bind(gid).first();
    let cfg = {};
    try { cfg = JSON.parse((row && row.body) || "{}") || {}; } catch (_) {}
    for (const k in cfg) {
      const v = cfg[k];
      if (!v || typeof v !== "object") continue;
      if (v.on) enabled.push(k);
      if (typeof v.channel === "string" && v.channel) channels.push(channelNames[v.channel] ? "#" + channelNames[v.channel] : k);
    }
  } catch (_) {}
  var openTickets = 0;
  try {
    const t = await env.DB.prepare("SELECT count(*) AS n FROM tickets WHERE guild_id = ? AND deleted = 0 AND status <> 'closed'").bind(gid).first();
    openTickets = Number(t && t.n) || 0;
  } catch (_) {}
  var tier = "free";
  try { tier = await guildPlanTier(env, gid); } catch (_) {}
  return {
    guild_name: guild_name || "سيرفر",
    member_count: member_count ? String(member_count) : "غير معروف",
    enabled_features: enabled.length ? enabled.slice(0, 12).join("، ") : "لا شيء",
    open_tickets: String(openTickets),
    premium_state: tier === "free" ? "بدون باقة" : (tier === "plus" ? "بلس" : "بريميوم"),
    channels_summary: channels.length ? channels.slice(0, 6).join("، ") : "غير محدد",
    memory_turns: "١٢",
  };
}
'''

DDL = '''
  `CREATE TABLE IF NOT EXISTS ai_settings (guild_id TEXT PRIMARY KEY, body TEXT NOT NULL, updated_at INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS ai_models (id TEXT PRIMARY KEY, body TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS ai_usage (guild_id TEXT NOT NULL, day INTEGER NOT NULL, model TEXT NOT NULL, calls INTEGER NOT NULL DEFAULT 0, in_tokens INTEGER NOT NULL DEFAULT 0, out_tokens INTEGER NOT NULL DEFAULT 0, neurons INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (guild_id, day, model))`,
  `CREATE TABLE IF NOT EXISTS ai_user_usage (guild_id TEXT NOT NULL, discord_id TEXT NOT NULL, day INTEGER NOT NULL, calls INTEGER NOT NULL DEFAULT 0, last_at INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (guild_id, discord_id, day))`,
  `CREATE TABLE IF NOT EXISTS ai_context (guild_id TEXT NOT NULL, channel_id TEXT NOT NULL, discord_id TEXT NOT NULL, seq INTEGER NOT NULL, role TEXT NOT NULL, body TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY (guild_id, channel_id, discord_id, seq))`,
  `CREATE TABLE IF NOT EXISTS streak_settings (guild_id TEXT PRIMARY KEY, body TEXT NOT NULL, updated_at INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS streak_state (guild_id TEXT NOT NULL, discord_id TEXT NOT NULL, current INTEGER NOT NULL DEFAULT 0, longest INTEGER NOT NULL DEFAULT 0, last_day INTEGER NOT NULL DEFAULT 0, shields INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (guild_id, discord_id))`,
  `CREATE TABLE IF NOT EXISTS streak_day (guild_id TEXT NOT NULL, discord_id TEXT NOT NULL, day INTEGER NOT NULL, kind TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (guild_id, discord_id, day))`,
  `CREATE TABLE IF NOT EXISTS streak_events (id INTEGER PRIMARY KEY AUTOINCREMENT, guild_id TEXT NOT NULL, discord_id TEXT NOT NULL, kind TEXT NOT NULL, meta TEXT, created_at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS idx_streak_day_guild_day ON streak_day(guild_id, day)`,
  `CREATE INDEX IF NOT EXISTS idx_streak_state_cur ON streak_state(guild_id, current DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_ai_usage_day ON ai_usage(day)`,'''


def main():
    src = open(PATH, encoding="utf-8").read()
    if "AI_SYSTEM_DEFAULT" in src:
        print("already applied")
        return 0
    prompt = PROMPT_INLINE.strip()
    helpers = HELPERS.replace("__PROMPT__", json.dumps(prompt, ensure_ascii=False))
    EMBED_DEFAULTS = ("  global_neurons: 9000,\n};", "  global_neurons: 9000, embed: false, embedRequestedBy: false,\n};")
    EMBED_REPLY = ("  return json({ reply: out.text, model: out.model, provider: out.provider, usage: { in_tokens: out.in_tokens, out_tokens: out.out_tokens, neurons: out.neurons }, remaining: cap ? Math.max(0, cap - used) : null }, 200, headers);", "  return json({ reply: out.text, model: out.model, provider: out.provider, usage: { in_tokens: out.in_tokens, out_tokens: out.out_tokens, neurons: out.neurons }, remaining: cap ? Math.max(0, cap - used) : null, embed: st.embed === true, embed_requested_by: st.embed === true && st.embedRequestedBy === true, requested_by: String(uid) }, 200, headers);")
    for a, b in ((OLD_SYS, NEW_SYS), (OLD_NEU, NEW_NEU), EMBED_DEFAULTS, EMBED_REPLY):
        if a not in src:
            print("anchor missing: " + a[:60], file=sys.stderr)
            return 2
        src = src.replace(a, b, 1)
    fn_anchor = "async function handleAiChat(request, env, headers) {"
    if fn_anchor not in src:
        print("chat fn missing", file=sys.stderr)
        return 3
    src = src.replace(fn_anchor, helpers + "\n" + fn_anchor, 1)
    # 70B free and first; 8B last
    src = src.replace('["cf-llama-3.3-70b", { id: "cf-llama-3.3-70b", label: "Llama 3.3 70B", provider: "workers", model: "@cf/meta/llama-3.3-70b-instruct-fp8-fast", premium: true, kind: "chat", rpm: 300, order: 2 }]',
                      '["cf-llama-3.3-70b", { id: "cf-llama-3.3-70b", label: "Llama 3.3 70B", provider: "workers", model: "@cf/meta/llama-3.3-70b-instruct-fp8-fast", premium: false, kind: "chat", rpm: 300, order: 1 }]', 1)
    src = src.replace('["cf-llama-3.1-8b", { id: "cf-llama-3.1-8b", label: "Llama 3.1 8B", provider: "workers", model: "@cf/meta/llama-3.1-8b-instruct-fast", premium: false, kind: "chat", rpm: 300, order: 1 }]',
                      '["cf-llama-3.1-8b", { id: "cf-llama-3.1-8b", label: "Llama 3.1 8B", provider: "workers", model: "@cf/meta/llama-3.1-8b-instruct-fast", premium: false, kind: "chat", rpm: 300, order: 5 }]', 1)
    src = src.replace("var AI_SEED_VER = 2;", "var AI_SEED_VER = 3;", 1)
    # DDL into SCHEMA
    if "const SCHEMA = [" not in src:
        print("schema missing", file=sys.stderr)
        return 4
    src = src.replace("const SCHEMA = [", "const SCHEMA = [" + DDL, 1)
    open(PATH, "w", encoding="utf-8").write(src)
    print("patched bytes", len(src.encode()))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
