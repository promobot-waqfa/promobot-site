/* PromoBot patch45 — الشارات (achievements)
   ---------------------------------------------------------------------------------------------
   المفتاح (عقد البوت): achievements = { on, channel }
   البوت يعطي كل عضو الشارة مرة وحدة، ويعلنها في القناة المختارة.
   الدمج قبل الحفظ، حفظ متفائل، ورسالة عربية واضحة عند الفشل.
*/
(function () {
  if (window.__pbAch45) return;
  window.__pbAch45 = 1;

  var KEY = "achievements";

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
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var curId = String(sel || "");
    var out = '<option value="">' + T("بدون إعلان", "No announcement") + "</option>";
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

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14.5L7 22l5-3 5 3-1.5-7.5"/></svg>';

  var BADGES = [
    { ar: "أول رسالة", en: "First message" },
    { ar: "مستوى 5", en: "Level 5" },
    { ar: "مستوى 10", en: "Level 10" },
    { ar: "مستوى 25", en: "Level 25" },
    { ar: "مستوى 50", en: "Level 50" },
    { ar: "بوست للسيرفر", en: "Server boost" }
  ];

  function chips() {
    return BADGES.map(function (b) {
      return '<span style="font-size:10.5px;font-weight:700;color:var(--neon);border:1px solid rgba(0,255,94,.35);border-radius:20px;padding:2px 9px;white-space:nowrap">' + esc(EN() ? b.en : b.ar) + "</span>";
    }).join("");
  }

  function cardHTML() {
    var c = cur();
    var on = !!c.on;
    return '' +
      '<section class="card pad" id="secAch" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("الشارات", "Achievements") + "</b>" +
      '<span class="tag ' + (on ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (on ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("كل شارة تنعطى للعضو مرة وحدة، والبوت يعلنها في القناة اللي تختارها.", "Each badge is granted to a member once, and the bot announces it in the channel you pick.") +
      "</div>" +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' + chips() + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="achOn" ' + (on ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      '<div style="flex:1;min-width:170px"><label class="lbl">' + T("قناة الإعلان", "Announcement channel") + "</label>" +
      '<select class="inp" id="achCh">' + chOpts(c.channel) + "</select></div>" +
      "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" style="width:auto;flex:0 0 auto" id="achSave">' + T("حفظ", "Save") + "</button>" +
      '<span id="achState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("achState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function repaint() {
    var box = document.getElementById("secAch");
    if (!box) return;
    var tmp = document.createElement("div");
    tmp.innerHTML = cardHTML();
    box.parentNode.replaceChild(tmp.firstChild, box);
    bind();
  }

  function bind() {
    var btn = document.getElementById("achSave");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var prev = Object.assign({}, cur());
      var obj = Object.assign({}, prev, {
        on: !!(document.getElementById("achOn") || {}).checked,
        channel: (document.getElementById("achCh") || {}).value || ""
      });
      var patch = {};
      patch[KEY] = obj;

      // ينطبق فوراً — الزر ما يتوقف
      try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), patch); } catch (e) {}
      setState(T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));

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
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secAch"') < 0) {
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
