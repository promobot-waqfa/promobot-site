// ===== المساعد الذكي + الستريك =====
// القاعدة ١: أي حفظ = اقرأ الجسم المخزّن، ادمج التعديل فوقه، اكتب الجسم كامل. لا قائمة بيضاء ولا إعادة بناء.
// القاعدة ٢: كل صف إعدادات يحمل updated_at (ثواني) يزيد مع كل كتابة، وكل قراءة ترجعه. لا قراءة من كاش عند الكتابة.
var aiReady = false;
async function ensureAiTables(env) {
  if (aiReady) return;
  const ddl = [
    "CREATE TABLE IF NOT EXISTS ai_settings (guild_id TEXT PRIMARY KEY, body TEXT NOT NULL, updated_at INTEGER NOT NULL DEFAULT 0)",
    "CREATE TABLE IF NOT EXISTS ai_models (id TEXT PRIMARY KEY, body TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS ai_usage (guild_id TEXT NOT NULL, day INTEGER NOT NULL, model TEXT NOT NULL, calls INTEGER NOT NULL DEFAULT 0, in_tokens INTEGER NOT NULL DEFAULT 0, out_tokens INTEGER NOT NULL DEFAULT 0, neurons INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (guild_id, day, model))",
    "CREATE TABLE IF NOT EXISTS ai_user_usage (guild_id TEXT NOT NULL, discord_id TEXT NOT NULL, day INTEGER NOT NULL, calls INTEGER NOT NULL DEFAULT 0, last_at INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (guild_id, discord_id, day))",
    "CREATE TABLE IF NOT EXISTS ai_context (guild_id TEXT NOT NULL, channel_id TEXT NOT NULL, discord_id TEXT NOT NULL, seq INTEGER NOT NULL, role TEXT NOT NULL, body TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY (guild_id, channel_id, discord_id, seq))",
    "CREATE TABLE IF NOT EXISTS streak_settings (guild_id TEXT PRIMARY KEY, body TEXT NOT NULL, updated_at INTEGER NOT NULL DEFAULT 0)",
    "CREATE TABLE IF NOT EXISTS streak_state (guild_id TEXT NOT NULL, discord_id TEXT NOT NULL, current INTEGER NOT NULL DEFAULT 0, longest INTEGER NOT NULL DEFAULT 0, last_day INTEGER NOT NULL DEFAULT 0, shields INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (guild_id, discord_id))",
    "CREATE TABLE IF NOT EXISTS streak_day (guild_id TEXT NOT NULL, discord_id TEXT NOT NULL, day INTEGER NOT NULL, kind TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (guild_id, discord_id, day))",
    "CREATE TABLE IF NOT EXISTS streak_events (id INTEGER PRIMARY KEY AUTOINCREMENT, guild_id TEXT NOT NULL, discord_id TEXT NOT NULL, kind TEXT NOT NULL, meta TEXT, created_at INTEGER NOT NULL)",
    "CREATE INDEX IF NOT EXISTS idx_streak_day_guild_day ON streak_day(guild_id, day)",
    "CREATE INDEX IF NOT EXISTS idx_streak_state_cur ON streak_state(guild_id, current DESC)",
    "CREATE INDEX IF NOT EXISTS idx_ai_usage_day ON ai_usage(day)",
  ];
  for (const q of ddl) { try { await env.DB.prepare(q).run(); } catch (_) {} }
  await aiSeedModels(env);
  aiReady = true;
}

// كتالوج النماذج صفوف، مو كود — إضافة نموذج = صف واحد
async function aiSeedModels(env) {
  try {
    const c = await env.DB.prepare("SELECT count(*) AS n FROM ai_models").first();
    if (c && Number(c.n) > 0) return;
  } catch (_) { return; }
  const rows = [
    ["cf-llama-3.1-8b", { id: "cf-llama-3.1-8b", label: "Llama 3.1 8B", provider: "workers", model: "@cf/meta/llama-3.1-8b-instruct", premium: false, kind: "chat", rpm: 300, order: 1 }],
    ["cf-llama-3.3-70b", { id: "cf-llama-3.3-70b", label: "Llama 3.3 70B", provider: "workers", model: "@cf/meta/llama-3.3-70b-instruct-fp8-fast", premium: true, kind: "chat", rpm: 300, order: 2 }],
    ["gemini-flash", { id: "gemini-flash", label: "Gemini Flash", provider: "gemini", model: "gemini-2.0-flash", premium: false, kind: "chat", rpm: 10, order: 3 }],
    ["groq-llama", { id: "groq-llama", label: "Groq Llama 3.1 8B", provider: "groq", model: "llama-3.1-8b-instant", premium: false, kind: "chat", rpm: 10, rpd: 100, order: 9, fallback: true }],
    ["cf-sdxl", { id: "cf-sdxl", label: "SDXL", provider: "workers", model: "@cf/stabilityai/stable-diffusion-xl-base-1.0", premium: true, kind: "image", order: 1 }],
    ["cf-melotts", { id: "cf-melotts", label: "MeloTTS", provider: "workers", model: "@cf/myshell-ai/melotts", premium: true, kind: "tts", order: 1 }],
  ];
  for (const [id, body] of rows) {
    try { await env.DB.prepare("INSERT OR IGNORE INTO ai_models (id, body) VALUES (?, ?)").bind(id, JSON.stringify(body)).run(); } catch (_) {}
  }
}

function aiDay(now) { return Math.floor((Number(now || Date.now()) / 1000 + 4 * 3600) / 86400); }

var AI_DEFAULTS = {
  on: false, chat_channels: [], translate_channels: [], model: "", system: "",
  persona_name: "", persona_avatar: "", persona_banner: "",
  user_cap: 30, cooldown_sec: 8, image_cost: 25, guild_cap_free: 200, guild_cap_premium: 2000,
  global_neurons: 9000000,
};
var STREAK_DEFAULTS = {
  on: false, mode: "any", channels: [], reminders: ["", "", ""],
  shield_price: 50, milestones: [{ days: 7, role: "" }, { days: 30, role: "" }, { days: 100, role: "" }],
};

function merged(defaults, stored) {
  var out = {};
  for (var k in defaults) out[k] = defaults[k];
  if (stored && typeof stored === "object") for (var j in stored) out[j] = stored[j];
  return out;
}

async function aiSettingsLoad(env, table, gid) {
  let body = null, at = 0;
  try {
    const r = await env.DB.prepare("SELECT body, updated_at FROM " + table + " WHERE guild_id = ?").bind(gid).first();
    if (r) { at = Number(r.updated_at) || 0; try { body = JSON.parse(r.body); } catch (_) { body = null; } }
  } catch (_) {}
  return { stored: body, updated_at: at };
}

// اقرأ-عدّل-اكتب: الجسم كامل، ولا شيء يُبنى من الصفر
async function settingsSave(env, table, gid, patch) {
  const cur = await aiSettingsLoad(env, table, gid);
  const next = Object.assign({}, cur.stored && typeof cur.stored === "object" ? cur.stored : {}, patch && typeof patch === "object" ? patch : {});
  const at = Math.floor(Date.now() / 1000);
  await env.DB.prepare("INSERT INTO " + table + " (guild_id, body, updated_at) VALUES (?, ?, ?) ON CONFLICT(guild_id) DO UPDATE SET body = excluded.body, updated_at = excluded.updated_at")
    .bind(gid, JSON.stringify(next), at).run();
  return { updated_at: at, stored: next };
}

async function guildPlanTier(env, gid) {
  try {
    const r = await env.DB.prepare("SELECT tier, until FROM guild_plan_state WHERE guild_id = ?").bind(gid).first();
    if (r && r.tier && Number(r.until) > Date.now()) return String(r.tier);
  } catch (_) {}
  return "free";
}

function aiModelRows(rows, kind) {
  return (rows || []).map(function (r) { let v = {}; try { v = JSON.parse(r.body) || {}; } catch (_) {} return v; })
    .filter(function (m) { return m && (!kind || m.kind === kind); })
    .sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
}

async function aiCatalog(env) {
  try { const r = await env.DB.prepare("SELECT id, body FROM ai_models").all(); return aiModelRows(r.results || []); } catch (_) { return []; }
}

function aiPickModel(cat, wantId) {
  var list = cat.filter(function (m) { return m.kind === "chat" && !m.fallback; });
  if (wantId) {
    var hit = cat.filter(function (m) { return m.id === wantId || m.model === wantId; })[0];
    if (hit) return hit;
  }
  return list[0] || cat.filter(function (m) { return m.kind === "chat"; })[0] || null;
}

// نداء المزوّد: Workers AI أولًا، ثم Gemini، ثم Groq كاحتياطي فقط
async function aiChatCall(env, model, messages, maxTokens) {
  const mt = Math.min(Number(maxTokens) || 700, 1600);
  if (model.provider === "workers") {
    const res = await env.AI.run(model.model, { messages: messages, max_tokens: mt });
    const text = (res && (res.response || res.result || res.text)) || "";
    const u = (res && res.usage) || {};
    return { text: String(text || ""), provider: "workers", model: model.id, in_tokens: Number(u.prompt_tokens || 0), out_tokens: Number(u.completion_tokens || 0), neurons: Number(res && res.neurons) || 0 };
  }
  if (model.provider === "gemini") {
    const key = env.GEMINI_KEY || "";
    if (!key) throw new Error("no_key_gemini");
    const sys = messages.filter(function (m) { return m.role === "system"; }).map(function (m) { return m.content; }).join("\n");
    const parts = messages.filter(function (m) { return m.role !== "system"; }).map(function (m) {
      return { role: m.role === "assistant" ? "model" : "user", parts: [{ text: String(m.content || "") }] };
    });
    const body = { contents: parts, generationConfig: { maxOutputTokens: mt } };
    if (sys) body.systemInstruction = { parts: [{ text: sys }] };
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model.model) + ":generateContent", {
      method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key }, body: JSON.stringify(body),
    });
    const j = await r.json().catch(function () { return null; });
    if (!r.ok) throw new Error("gemini_" + r.status);
    const cand = j && j.candidates && j.candidates[0];
    const text = cand && cand.content && cand.content.parts ? cand.content.parts.map(function (p) { return p.text || ""; }).join("") : "";
    const um = (j && j.usageMetadata) || {};
    return { text: String(text || ""), provider: "gemini", model: model.id, in_tokens: Number(um.promptTokenCount || 0), out_tokens: Number(um.candidatesTokenCount || 0), neurons: 0 };
  }
  if (model.provider === "groq") {
    const key = env.GROQ_KEY || "";
    if (!key) throw new Error("no_key_groq");
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + key },
      body: JSON.stringify({ model: model.model, messages: messages, max_tokens: mt }),
    });
    const j = await r.json().catch(function () { return null; });
    if (!r.ok) throw new Error("groq_" + r.status);
    const text = j && j.choices && j.choices[0] && j.choices[0].message ? j.choices[0].message.content : "";
    const u = (j && j.usage) || {};
    return { text: String(text || ""), provider: "groq", model: model.id, in_tokens: Number(u.prompt_tokens || 0), out_tokens: Number(u.completion_tokens || 0), neurons: 0 };
  }
  throw new Error("bad_provider");
}
