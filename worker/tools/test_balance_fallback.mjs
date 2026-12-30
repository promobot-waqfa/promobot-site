// اختبار وحدة لفرع فشل البوت في readBalanceInfo (worker/src/worker.js)
// التشغيل: node worker/tools/test_balance_fallback.mjs
import fs from "node:fs";
import assert from "node:assert";

const src = fs.readFileSync("worker/src/worker.js", "utf8");
const start = src.indexOf("async function readBalanceInfo");
assert.ok(start >= 0, "readBalanceInfo not found");
// نقتطع الدالة بموازنة الأقواس
let i = src.indexOf("{", start), depth = 0, end = -1;
for (let p = i; p < src.length; p++) {
  const c = src[p];
  if (c === "{") depth++;
  else if (c === "}") { depth--; if (depth === 0) { end = p + 1; break; } }
}
assert.ok(end > start, "could not slice readBalanceInfo");
const fnSrc = src.slice(start, end);

function build({ botMode, row }) {
  const cache = new Map();
  const balCacheGet = (id) => (cache.has(id) ? cache.get(id) : null);
  const balCacheSet = (id, v) => cache.set(id, v);
  const botBalanceSet = async () => {};
  const backendBase = () => "https://bot.test";
  const botFetch = async () => {
    if (botMode === "throw") throw new Error("timeout");
    if (botMode === "http500") return { ok: false, status: 500, json: async () => ({}) };
    return { ok: true, status: 200, json: async () => ({ diamonds: botMode }) };
  };
  const env = {
    BACKEND_KEY: "k",
    DB: {
      prepare() {
        return { bind: () => ({ first: async () => (row === undefined ? null : row) }) };
      },
    },
  };
  const factory = new Function("balCacheGet", "balCacheSet", "botBalanceSet", "backendBase", "botFetch",
    fnSrc + "\nreturn readBalanceInfo;");
  return factory(balCacheGet, balCacheSet, botBalanceSet, backendBase, botFetch)(env, "123");
}

const cases = [];
// ١) البوت رد ٥ → القيمة الحقيقية
cases.push((async () => {
  const r = await build({ botMode: 5 });
  assert.deepStrictEqual([r.diamonds, r.source], [5, "bot-live"], "bot live value");
})());
// ٢) البوت رد صفر فعلاً → صفر مسموح
cases.push((async () => {
  const r = await build({ botMode: 0 });
  assert.deepStrictEqual([r.diamonds, r.source], [0, "bot-live"], "bot says zero is allowed");
})());
// ٣) البوت طاح + فيه قيمة معروفة → آخر قيمة، مو صفر
cases.push((async () => {
  const r = await build({ botMode: "throw", row: { diamonds: 7, at: 111 } });
  assert.deepStrictEqual([r.diamonds, r.source], [7, "bot-stale"], "timeout falls back to last known");
})());
// ٤) البوت رد 500 + قيمة معروفة → آخر قيمة
cases.push((async () => {
  const r = await build({ botMode: "http500", row: { diamonds: 3, at: 222 } });
  assert.deepStrictEqual([r.diamonds, r.source], [3, "bot-stale"], "http error falls back to last known");
})());
// ٥) البوت طاح وما فيه أي قيمة → null (الواجهة تعرض «—»)، مو صفر
cases.push((async () => {
  const r = await build({ botMode: "throw", row: null });
  assert.deepStrictEqual([r.diamonds, r.source], [null, "unavailable"], "no known value stays null, never zero");
})());

await Promise.all(cases);
console.log("test_balance_fallback: all 5 cases passed");
