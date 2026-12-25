/* PromoBot patch43 — قنوات الإحصاء (statsChannels)
   ---------------------------------------------------------------------------------------------
   المفتاح (عقد البوت): statsChannels = { on, members, online, boosts }
   كل حقل = معرّف قناة، والبوت يغيّر اسم القناة بالعدد الحالي.
   الدمج قبل الحفظ: نقرأ الكائن الحالي ونضيف عليه، ما نستبدله.
   الحفظ متفائل: ينطبق فوراً، يروح بالخلفية، ويرجع بالعربي لو فشل، وبعدها نتأكد إن البوت خزّنه.
*/
(function () {
  if (window.__pbStats43) return;
  window.__pbStats43 = 1;

  var KEY = "statsChannels";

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
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 2, 5, 15].includes(Number(c.type)); });
    var curId = String(sel || "");
    var out = '<option value="">' + T("بدون قناة", "No channel") + "</option>";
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

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>';

  var FIELDS = [
    { id: "members", ar: "قناة الأعضاء", en: "Members channel" },
    { id: "online", ar: "قناة المتصلين", en: "Online channel" },
    { id: "boosts", ar: "قناة البوستات", en: "Boosts channel" }
  ];

  function cardHTML() {
    var c = cur();
    return '' +
      '<section class="card pad" id="secStats" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("قنوات الإحصاء", "Stats channels") + "</b>" +
      '<span class="tag ' + (c.on ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (c.on ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("اختر قناة لكل رقم، والبوت يغيّر اسمها بالعدد الحالي على طول.", "Pick a channel for each number and the bot keeps its name on the live count.") +
      "</div>" +
      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="scOn" ' + (c.on ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      FIELDS.map(function (f) {
        return '<div style="flex:1;min-width:160px"><label class="lbl">' + T(f.ar, f.en) + "</label>" +
          '<select class="inp" id="sc_' + f.id + '">' + chOpts(c[f.id]) + "</select></div>";
      }).join("") +
      "</div>" +
      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" style="width:auto;flex:0 0 auto" id="scSave">' + T("حفظ", "Save") + "</button>" +
      '<span id="scState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("scState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function repaint() {
    var box = document.getElementById("secStats");
    if (!box) return;
    var tmp = document.createElement("div");
    tmp.innerHTML = cardHTML();
    box.parentNode.replaceChild(tmp.firstChild, box);
    bind();
  }

  function bind() {
    var btn = document.getElementById("scSave");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var prev = Object.assign({}, cur());
      var obj = Object.assign({}, prev, { on: !!(document.getElementById("scOn") || {}).checked });
      FIELDS.forEach(function (f) {
        var el = document.getElementById("sc_" + f.id);
        if (el) obj[f.id] = el.value || "";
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
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secStats"') < 0) {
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
