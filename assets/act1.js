/* PromoBot — إعدادات مستوى النشاط للسيرفر: تُقرأ وتُحفظ عبر /api/activity/settings?guild_id=
   (وسيط الوركر يتحقق من صلاحية إدارة السيرفر). عربي/إنجليزي، شريط تغييرات غير محفوظة، حفظ واحد. */
(function () {
  if (window.__pbActUI) return;
  window.__pbActUI = 1;

  var WORKER = "https://promobot.mohammed3032011q.workers.dev";
  var S = { gid: "", data: null, form: null, busy: false, err: "", ok: "", dirty: false, open: false };

  function AR() { return (document.documentElement.lang || "ar").indexOf("ar") === 0; }
  function T(a, b) { return AR() ? a : b; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function gidFromHash() { var m = String(location.hash || "").match(/^#\/server\/(\d{5,25})/); return m ? m[1] : ""; }
  function onServer() { return !!gidFromHash(); }

  function call(path, opts) {
    if (typeof window.api === "function") return window.api(path, opts);
    var tok = ""; try { tok = localStorage.getItem("promobot_token") || ""; } catch (e) {}
    var h = { "content-type": "application/json" };
    if (tok) h.authorization = "Bearer " + tok;
    return fetch(WORKER + path, { method: (opts && opts.method) || "GET", headers: h, body: opts && opts.body, credentials: "include", cache: "no-store" })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, data: j }; }); });
  }

  function num(v, d) { var n = Number(v); return Number.isFinite(n) ? n : d; }
  function csv(a) { return (a || []).join(", "); }
  function parseCsv(s) {
    return String(s || "").split(/[,\s]+/).map(function (x) { return x.replace(/\D/g, ""); }).filter(Boolean).slice(0, 200);
  }
  function multLines(o) {
    return Object.keys(o || {}).map(function (k) { return k + "=" + o[k]; }).join("\n");
  }
  function parseMult(s) {
    var out = {};
    String(s || "").split(/[\n,]+/).forEach(function (line) {
      var m = line.match(/(\d{5,25})\s*[=:]\s*([0-9.]+)/);
      if (m) out[m[1]] = Number(m[2]);
    });
    return out;
  }

  function fromServer(d) {
    var s = (d && d.settings) || {};
    return {
      on: !!s.on,
      mode: s.mode || "messages",
      xpMin: num(s.xpMin, 15),
      xpMax: num(s.xpMax, 25),
      cooldownSec: num(s.cooldownSec, 60),
      voiceXp: num(s.voiceXp, 10),
      voiceMinMembers: num(s.voiceMinMembers, 1),
      announce: !!s.announce,
      announceChannel: s.announceChannel ? String(s.announceChannel) : "",
      announceText: s.announceText || "",
      rewards: (s.rewards || []).map(function (r) { return { level: num(r.level, 1), roleId: String(r.roleId || "") }; }),
      stackRoles: !!s.stackRoles,
      excludedChannels: (s.excludedChannels || []).slice(),
      excludedRoles: (s.excludedRoles || []).slice(),
      multGlobal: num((s.mult && s.mult.global) || 1, 1),
      multChannels: (s.mult && s.mult.channels) || {},
      multRoles: (s.mult && s.mult.roles) || {},
      boostMode: s.boostMode || "combined"
    };
  }

  function payload() {
    var f = S.form;
    var out = {
      guild_id: S.gid,
      on: !!f.on,
      mode: f.mode,
      xpMin: num(f.xpMin, 15),
      xpMax: num(f.xpMax, 25),
      cooldownSec: num(f.cooldownSec, 60),
      voiceXp: num(f.voiceXp, 10),
      voiceMinMembers: num(f.voiceMinMembers, 1),
      announce: !!f.announce,
      announceChannel: f.announceChannel ? String(f.announceChannel).replace(/\D/g, "") : null,
      announceText: f.announceText || "",
      rewards: (f.rewards || []).slice(0, 25).map(function (r) { return { level: num(r.level, 1), roleId: String(r.roleId || "").replace(/\D/g, "") }; }).filter(function (r) { return r.roleId; }),
      stackRoles: !!f.stackRoles,
      excludedChannels: f.excludedChannels || [],
      excludedRoles: f.excludedRoles || [],
      mult: { global: num(f.multGlobal, 1), channels: f.multChannels || {}, roles: f.multRoles || {} },
      boostMode: f.boostMode
    };
    return out;
  }

  function field(label, sub, inner) {
    return '<div style="margin-top:12px"><div style="font-size:12px;font-weight:600">' + esc(label) + "</div>"
      + (sub ? '<div style="font-size:11px;color:var(--muted,#9aa4b2);margin-top:2px">' + esc(sub) + "</div>" : "")
      + '<div style="margin-top:6px">' + inner + "</div></div>";
  }
  function input(act, val, type, extra) {
    return '<input data-act="' + act + '" type="' + (type || "text") + '" value="' + esc(val) + '" ' + (extra || "")
      + ' style="width:100%;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:13px">';
  }
  function toggle(act, on, label) {
    return '<div style="display:flex;align-items:center;gap:10px;padding:6px 0">'
      + '<b style="font-size:12.5px">' + esc(label) + "</b>"
      + '<button type="button" data-act="' + act + '" aria-pressed="' + (on ? "true" : "false") + '" style="margin-inline-start:auto;position:relative;width:42px;height:24px;border-radius:999px;border:1px solid '
      + (on ? "rgba(0,227,86,.6)" : "rgba(255,255,255,.18)") + ";background:" + (on ? "rgba(0,227,86,.35)" : "rgba(255,255,255,.08)") + ';cursor:pointer">'
      + '<i style="position:absolute;top:2px;' + (on ? "inset-inline-start:20px" : "inset-inline-start:2px") + ';width:18px;height:18px;border-radius:50%;background:' + (on ? "#00E356" : "#9aa4b2") + '"></i></button></div>';
  }

  function paint() {
    var gid = gidFromHash();
    if (!gid) { var old = document.getElementById("pbActPage"); if (old) old.remove(); return; }
    if (!S.form) return;
    var v = document.getElementById("view") || document.body;
    var root = document.getElementById("pbActPage");
    if (!root) {
      root = document.createElement("div");
      root.id = "pbActPage";
      root.style.marginTop = "14px";
      v.appendChild(root);
    }
    var f = S.form;
    var sig = JSON.stringify([f, S.dirty, S.err, S.ok, S.open, AR() ? "ar" : "en"]);
    if (root.getAttribute("data-sig") === sig) return;
    root.setAttribute("data-sig", sig);

    var head = '<div class="head" style="margin-bottom:10px"><h2 style="font-size:18px">' + esc(T("مستوى النشاط", "Activity level")) + "</h2>"
      + '<p style="color:var(--muted,#9aa4b2);font-size:12px;margin-top:4px">' + esc(T("نظام لفل منفصل عن مستوى البروفايل: خبرة من الرسائل والصوت، رتب مكافأة، استثناءات، ومضاعفات.", "A level system separate from the profile level: XP from messages and voice, reward roles, exclusions and multipliers.")) + "</p></div>";

    if (!S.open) {
      root.innerHTML = head + '<section class="card pad"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">'
        + '<b style="font-size:13.5px">' + esc(f.on ? T("مستوى النشاط شغّال", "Activity level is on") : T("مستوى النشاط مطفي", "Activity level is off")) + "</b>"
        + '<span style="font-size:11.5px;color:var(--muted,#9aa4b2)">' + esc(T("الوضع", "Mode")) + ": " + esc(f.mode) + " · XP " + f.xpMin + "-" + f.xpMax + " · " + esc(T("كولداون", "Cooldown")) + " " + f.cooldownSec + "s · " + esc(T("مضاعف عام", "Global mult")) + " ×" + f.multGlobal + "</span>"
        + '<button type="button" data-act="open" style="margin-inline-start:auto;padding:9px 16px;border-radius:10px;border:0;background:var(--neon,#00E356);color:#04140a;font-weight:700;font-size:12.5px;cursor:pointer">' + esc(T("تعديل الإعدادات", "Edit settings")) + "</button>"
        + "</div></section>";
      return;
    }

    var rewards = (f.rewards || []).map(function (r, i) {
      return '<div style="display:flex;gap:6px;margin-top:6px">'
        + '<input data-act="rw-level" data-i="' + i + '" type="number" min="1" value="' + esc(r.level) + '" style="width:90px;padding:7px;border-radius:9px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:12.5px">'
        + '<input data-act="rw-role" data-i="' + i + '" value="' + esc(r.roleId) + '" placeholder="' + esc(T("آي دي الرتبة", "Role ID")) + '" style="flex:1;padding:7px;border-radius:9px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:12.5px">'
        + '<button type="button" data-act="rw-del" data-i="' + i + '" style="padding:7px 10px;border-radius:9px;border:1px solid rgba(255,120,120,.3);background:transparent;color:#ff9c9c;font-size:12px;cursor:pointer">✕</button>'
        + "</div>";
    }).join("");

    var body = ''
      + '<section class="card pad" style="margin-bottom:12px">'
      + toggle("f-on", f.on, T("تشغيل مستوى النشاط", "Enable activity level"))
      + field(T("الوضع", "Mode"), T("من وين تجي الخبرة", "Where XP comes from"),
        '<select data-act="f-mode" style="width:100%;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:#101820;color:#e7edf3;font-size:13px">'
        + ["messages", "voice", "both"].map(function (m) { return '<option value="' + m + '"' + (f.mode === m ? " selected" : "") + ">" + esc(T(m === "messages" ? "رسائل" : m === "voice" ? "صوت" : "الاثنين", m)) + "</option>"; }).join("")
        + "</select>")
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
      + field(T("أقل XP", "Min XP"), T("لكل رسالة", "per message"), input("f-xpMin", f.xpMin, "number", 'min="1"'))
      + field(T("أكثر XP", "Max XP"), T("لكل رسالة", "per message"), input("f-xpMax", f.xpMax, "number", 'min="1"'))
      + field(T("كولداون (ثانية)", "Cooldown (sec)"), T("بين كل رسالة تحسب", "between counted messages"), input("f-cooldownSec", f.cooldownSec, "number", 'min="0"'))
      + field(T("XP الصوت", "Voice XP"), T("لكل دقيقة صوت", "per voice minute"), input("f-voiceXp", f.voiceXp, "number", 'min="0"'))
      + field(T("أقل عدد أعضاء بالروم", "Min members in voice"), T("عشان تحسب خبرة الصوت", "for voice XP to count"), input("f-voiceMinMembers", f.voiceMinMembers, "number", 'min="1"'))
      + "</div></section>"
      + '<section class="card pad" style="margin-bottom:12px">'
      + toggle("f-announce", f.announce, T("إعلان الترقية", "Level-up announcement"))
      + field(T("قناة الإعلان", "Announcement channel"), T("آي دي القناة", "Channel ID"), input("f-announceChannel", f.announceChannel, "text", 'inputmode="numeric"'))
      + field(T("نص الإعلان", "Announcement text"), T("{user} · {level} · {server}", "{user} · {level} · {server}"),
        '<textarea data-act="f-announceText" rows="2" style="width:100%;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:13px">' + esc(f.announceText) + "</textarea>")
      + "</section>"
      + '<section class="card pad" style="margin-bottom:12px">'
      + '<div style="display:flex;align-items:center;gap:8px"><b style="font-size:13.5px">' + esc(T("رتب المكافأة", "Reward roles")) + '</b><span style="margin-inline-start:auto;font-size:11.5px;color:var(--muted,#9aa4b2)"><bdi dir="ltr">' + (f.rewards || []).length + " / 25</bdi></span></div>"
      + '<div style="font-size:11px;color:var(--muted,#9aa4b2);margin-top:2px">' + esc(T("لكل مستوى: رتبة تُمنح تلقائيًا.", "One role per level, granted automatically.")) + "</div>"
      + rewards
      + '<button type="button" data-act="rw-add" style="margin-top:8px;padding:7px 12px;border-radius:9px;border:1px solid rgba(255,255,255,.16);background:transparent;color:#e7edf3;font-size:12px;cursor:pointer">+ ' + esc(T("أضف رتبة", "Add role")) + "</button>"
      + toggle("f-stackRoles", f.stackRoles, T("خلّي الرتب تتراكم", "Keep roles stacked"))
      + "</section>"
      + '<section class="card pad" style="margin-bottom:12px">'
      + field(T("قنوات مستثناة", "Excluded channels"), T("آي دي القنوات مفصولة بفاصلة", "Channel IDs, comma separated"), input("f-excludedChannels", csv(f.excludedChannels)))
      + field(T("رتب مستثناة", "Excluded roles"), T("آي دي الرتب مفصولة بفاصلة", "Role IDs, comma separated"), input("f-excludedRoles", csv(f.excludedRoles)))
      + "</section>"
      + '<section class="card pad" style="margin-bottom:12px">'
      + field(T("المضاعف العام", "Global multiplier"), T("مثال 1.5", "e.g. 1.5"), input("f-multGlobal", f.multGlobal, "number", 'step="0.1" min="0"'))
      + field(T("طريقة الدمج", "Boost mode"), T("combined أو highest", "combined or highest"),
        '<select data-act="f-boostMode" style="width:100%;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:#101820;color:#e7edf3;font-size:13px">'
        + ["combined", "highest"].map(function (m) { return '<option value="' + m + '"' + (f.boostMode === m ? " selected" : "") + ">" + esc(m) + "</option>"; }).join("") + "</select>")
      + field(T("مضاعفات القنوات", "Channel multipliers"), T("كل سطر: آي_دي=مضاعف", "one per line: id=multiplier"),
        '<textarea data-act="f-multChannels" rows="2" style="width:100%;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:13px">' + esc(multLines(f.multChannels)) + "</textarea>")
      + field(T("مضاعفات الرتب", "Role multipliers"), T("كل سطر: آي_دي=مضاعف", "one per line: id=multiplier"),
        '<textarea data-act="f-multRoles" rows="2" style="width:100%;padding:9px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#e7edf3;font-size:13px">' + esc(multLines(f.multRoles)) + "</textarea>")
      + "</section>";

    root.innerHTML = head + body
      + (S.err ? '<div style="margin-top:10px;font-size:12px;color:#ff8080">' + esc(S.err) + "</div>" : "")
      + (S.ok ? '<div style="margin-top:10px;font-size:12px;color:#7ee787">' + esc(S.ok) + "</div>" : "")
      + '<div id="pbActBar" style="display:' + (S.dirty ? "flex" : "none") + ';position:fixed;inset-inline:0;bottom:0;z-index:60;gap:10px;align-items:center;padding:12px 16px;background:#101820;border-top:1px solid rgba(255,255,255,.12)">'
      + '<span style="font-size:12.5px">' + esc(T("فيه تغييرات ما انحفظت.", "You have unsaved changes.")) + "</span>"
      + '<button type="button" data-act="save" id="pbActSave" style="margin-inline-start:auto;padding:9px 18px;border-radius:10px;border:0;background:var(--neon,#00E356);color:#04140a;font-weight:700;font-size:12.5px;cursor:pointer">' + esc(S.busy ? T("جاري الحفظ…", "Saving…") : T("حفظ", "Save")) + "</button>"
      + '<button type="button" data-act="revert" style="padding:9px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.16);background:transparent;color:#e7edf3;font-size:12.5px;cursor:pointer">' + esc(T("تراجع", "Discard")) + "</button></div>";
  }

  function load() {
    var gid = gidFromHash();
    if (!gid) return;
    S.gid = gid;
    call("/api/activity/settings?guild_id=" + encodeURIComponent(gid)).then(function (res) {
      var d = (res && res.data) || {};
      if (!d || !d.settings) { S.err = (d && d.error) || ""; paint(); return; }
      S.data = d;
      S.form = fromServer(d);
      paint();
    }).catch(function () {});
  }

  function dirty() { S.dirty = true; S.ok = ""; paint(); }

  function save() {
    if (S.busy) return;
    S.busy = true; S.err = ""; S.ok = ""; paint();
    call("/api/activity/settings?guild_id=" + encodeURIComponent(S.gid), { method: "POST", body: JSON.stringify(payload()) }).then(function (res) {
      S.busy = false;
      var d = (res && res.data) || {};
      if (!res || !res.ok || d.error) { S.err = (d && d.error) || T("ما انحفظ، جرّب مرة ثانية.", "Could not save, try again."); paint(); return; }
      S.dirty = false; S.ok = T("انحفظ ✓", "Saved ✓");
      if (d.settings) S.form = fromServer(d);
      paint();
    }).catch(function () { S.busy = false; S.err = T("ما انحفظ، جرّب مرة ثانية.", "Could not save, try again."); paint(); });
  }

  function setVal(act, val) {
    var f = S.form;
    if (act === "f-on") f.on = !f.on;
    else if (act === "f-announce") f.announce = !f.announce;
    else if (act === "f-stackRoles") f.stackRoles = !f.stackRoles;
    else if (act === "f-mode") f.mode = val;
    else if (act === "f-boostMode") f.boostMode = val;
    else if (act === "f-xpMin") f.xpMin = num(val, f.xpMin);
    else if (act === "f-xpMax") f.xpMax = num(val, f.xpMax);
    else if (act === "f-cooldownSec") f.cooldownSec = num(val, f.cooldownSec);
    else if (act === "f-voiceXp") f.voiceXp = num(val, f.voiceXp);
    else if (act === "f-voiceMinMembers") f.voiceMinMembers = num(val, f.voiceMinMembers);
    else if (act === "f-announceChannel") f.announceChannel = val;
    else if (act === "f-announceText") f.announceText = val;
    else if (act === "f-excludedChannels") f.excludedChannels = parseCsv(val);
    else if (act === "f-excludedRoles") f.excludedRoles = parseCsv(val);
    else if (act === "f-multGlobal") f.multGlobal = num(val, f.multGlobal);
    else if (act === "f-multChannels") f.multChannels = parseMult(val);
    else if (act === "f-multRoles") f.multRoles = parseMult(val);
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!el || !el.closest("#pbActPage")) return;
    var act = el.getAttribute("data-act");
    if (act === "open") { S.open = true; paint(); return; }
    if (act === "save") { save(); return; }
    if (act === "revert") { S.dirty = false; S.err = ""; S.ok = ""; load(); return; }
    if (act === "rw-add") { S.form.rewards = (S.form.rewards || []).concat([{ level: (S.form.rewards || []).length + 1, roleId: "" }]); dirty(); return; }
    if (act === "rw-del") { var i = Number(el.getAttribute("data-i")); S.form.rewards.splice(i, 1); dirty(); return; }
    if (/^f-/.test(act)) { setVal(act, ""); dirty(); }
  });

  document.addEventListener("change", function (e) {
    var el = e.target;
    if (!el || !el.closest || !el.closest("#pbActPage")) return;
    var act = el.getAttribute("data-act");
    if (!act) return;
    if (act === "f-mode" || act === "f-boostMode") { setVal(act, el.value); dirty(); }
  });

  document.addEventListener("input", function (e) {
    var el = e.target;
    if (!el || !el.closest || !el.closest("#pbActPage")) return;
    var act = el.getAttribute("data-act");
    if (!act) return;
    if (act === "rw-level" || act === "rw-role") {
      var i = Number(el.getAttribute("data-i"));
      if (act === "rw-level") S.form.rewards[i].level = num(el.value, 1);
      else S.form.rewards[i].roleId = el.value;
      S.dirty = true;
      var bar = document.getElementById("pbActBar"); if (bar) bar.style.display = "flex";
      return;
    }
    if (/^f-/.test(act) && act !== "f-mode" && act !== "f-boostMode") {
      setVal(act, el.value);
      S.dirty = true;
      var b2 = document.getElementById("pbActBar"); if (b2) b2.style.display = "flex";
    }
  });

  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(function () { if (!S.dirty) { S.open = S.open; load(); } else paint(); }, 300); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", soon); else soon();
  window.addEventListener("hashchange", function () { S.open = false; S.dirty = false; S.form = null; var old = document.getElementById("pbActPage"); if (old) old.remove(); soon(); });
})();
