/* PromoBot patch44 — بوابة الدخول (joinGate)
   ---------------------------------------------------------------------------------------------
   المفتاح (عقد البوت): joinGate = { on, minAgeDays, timeoutMinutes, log }
   الحساب الأحدث من minAgeDays ينعطى تايم أوت timeoutMinutes، والبوتات ما تنمس.
   سقف ديسكورد للتايم أوت = 10,080 دقيقة (7 أيام) — نقصّ عليه ونقول للمستخدم.
   الدمج قبل الحفظ، حفظ متفائل، ورسالة عربية واضحة عند الفشل.
*/
(function () {
  if (window.__pbJoin44) return;
  window.__pbJoin44 = 1;

  var KEY = "joinGate";
  var MAX_TIMEOUT = 10080; // 7 أيام — سقف ديسكورد
  var MAX_AGE = 3650;

  function EN() {
    try { if (typeof LANG !== "undefined" && LANG) return LANG === "en"; } catch (e) {}
    try { return document.documentElement.lang === "en"; } catch (e) { return false; }
  }
  function T(a, b) { return EN() ? b : a; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function gid() { try { return String(S.protGuild || ""); } catch (e) { return ""; } }
  function settings() { try { return ((S.feat || {}).settings) || {}; } catch (e) { return {}; } }
  function cur() {
    var c = settings()[KEY];
    return (c && typeof c === "object") ? c : {};
  }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var curId = String(sel || "");
    var out = '<option value="">' + T("بدون سجل", "No log") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (curId === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (curId && !list.some(function (c) { return String(c.id) === curId; })) out += '<option value="' + curId + '" selected># ' + esc(curId) + "</option>";
    return out;
  }
  function errMsg(code) {
    if (typeof window.pbErrMsg === "function") return window.pbErrMsg(code);
    return T("ما قدرنا نحفظ — جرّب مرة ثانية.", "Could not save — try again.");
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';

  function cardHTML() {
    var c = cur();
    var on = !!c.on;
    var age = num(c.minAgeDays, 7);
    var tmo = num(c.timeoutMinutes, 1440);
    return '' +
      '<section class="card pad" id="secJoin" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("بوابة الدخول", "Join gate") + "</b>" +
      '<span class="tag ' + (on ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (on ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("أي حساب عمره أقل من عدد الأيام ينعطى تايم أوت فوراً. البوتات ما تنمس.", "Any account younger than the minimum age gets an instant timeout. Bots are exempt.") +
      "</div>" +
      '<div style="font-size:11px;color:var(--muted);margin-top:4px;line-height:1.8">' +
      T("سقف ديسكورد للتايم أوت 10,080 دقيقة (7 أيام) — أي رقم أعلى نقيصّه على 7 أيام.", "Discord caps a timeout at 10,080 minutes (7 days) — anything higher is trimmed to 7 days.") +
      "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="jgOn" ' + (on ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      '<div style="width:150px"><label class="lbl">' + T("أقل عمر للحساب (أيام)", "Min account age (days)") + "</label>" +
      '<input class="inp" id="jgAge" type="number" min="0" max="' + MAX_AGE + '" step="1" value="' + age + '"></div>' +
      '<div style="width:170px"><label class="lbl">' + T("مدة التايم أوت (دقائق)", "Timeout (minutes)") + "</label>" +
      '<input class="inp" id="jgTmo" type="number" min="1" max="' + MAX_TIMEOUT + '" step="1" value="' + tmo + '"></div>' +
      '<div style="flex:1;min-width:160px"><label class="lbl">' + T("قناة السجل", "Log channel") + "</label>" +
      '<select class="inp" id="jgLog">' + chOpts(c.log) + "</select></div>" +
      "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" style="width:auto;flex:0 0 auto" id="jgSave">' + T("حفظ", "Save") + "</button>" +
      '<span id="jgState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("jgState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function repaint() {
    var box = document.getElementById("secJoin");
    if (!box) return;
    var tmp = document.createElement("div");
    tmp.innerHTML = cardHTML();
    box.parentNode.replaceChild(tmp.firstChild, box);
    bind();
  }

  function bind() {
    var btn = document.getElementById("jgSave");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var prev = Object.assign({}, cur());
      var ageEl = document.getElementById("jgAge");
      var tmoEl = document.getElementById("jgTmo");
      var age = num(ageEl && ageEl.value, 0);
      var tmo = num(tmoEl && tmoEl.value, 0);
      var trimmed = false;
      if (age < 0) age = 0;
      if (age > MAX_AGE) { age = MAX_AGE; trimmed = true; }
      if (tmo < 1) tmo = 1;
      if (tmo > MAX_TIMEOUT) { tmo = MAX_TIMEOUT; trimmed = true; }
      if (ageEl) ageEl.value = String(age);
      if (tmoEl) tmoEl.value = String(tmo);
      var obj = Object.assign({}, prev, {
        on: !!(document.getElementById("jgOn") || {}).checked,
        minAgeDays: age,
        timeoutMinutes: tmo,
        log: (document.getElementById("jgLog") || {}).value || ""
      });
      var patch = {};
      patch[KEY] = obj;

      // ينطبق فوراً — الزر ما يتوقف
      try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), patch); } catch (e) {}
      setState(trimmed
        ? T("انحفظ — قصّينا التايم أوت على 10,080 دقيقة (7 أيام)، وهو سقف ديسكورد.", "Saved — the timeout was trimmed to 10,080 minutes (7 days), Discord's cap.")
        : T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));

      function revert(code) {
        var back = {};
        back[KEY] = prev;
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), back); } catch (e) {}
        repaint();
        setState(errMsg(code), true);
      }

      api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
        if (!r || !r.ok || (r.data && r.data.error)) { revert(r && r.data && r.data.error); return; }
        if (!(r.data && r.data.id && typeof waitJob === "function")) return;
        return Promise.resolve(waitJob(r.data.id, 20000)).then(function (job) {
          if (job && job.status === "failed") {
            setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
            return;
          }
          return api("/api/feat/settings?guild=" + encodeURIComponent(g)).then(function (s) {
            var got = s && s.ok && s.data && s.data.settings && s.data.settings[KEY];
            if (s && s.ok && s.data && s.data.settings && !got) {
              setState(T("البوت ما خزّن هذا الإعداد — الميزة تحتاج آخر تحديث للبوت.", "The bot did not store this setting — the feature needs the bot's latest update."), true);
              return;
            }
            if (got && typeof got === "object") {
              var fixed = {};
              fixed[KEY] = Object.assign({}, got);
              try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), fixed); } catch (e) {}
            }
            setState(T("تم التطبيق على السيرفر.", "Applied on the server."));
          }).catch(function () {});
        }).catch(function () {});
      }).catch(function () { revert("network"); });
    });
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secJoin"') < 0) {
          var i = out.indexOf('<section class="card pad" id="secCt"');
          if (i > 0) { out = out.slice(0, i) + cardHTML() + out.slice(i); setTimeout(function () { try { bind(); } catch (e) {} }, 70); }
        }
      } catch (e) {}
      return out;
    };
  }
  var origBind = window.bindFeat;
  if (typeof origBind === "function") {
    window.bindFeat = function () {
      var r = origBind.apply(this, arguments);
      try { bind(); } catch (e) {}
      return r;
    };
  }
})();
