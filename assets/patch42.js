/* PromoBot patch42 — كروت الميزات الجديدة: أعياد الميلاد، البلاغات، شكر البوستات، لوحة الصوت
   ---------------------------------------------------------------------------------------------
   المفاتيح (عقد البوت): birthdays {on, channel, message} · reports {on, channel}
                          boosts {on, channel, message}   · voicePanel {on, channel, title}
   الدمج قبل الحفظ: نقرأ الكائن الحالي ونضيف عليه، ما نستبدله.
   الحفظ متفائل: ينطبق في الصفحة فوراً، يروح بالخلفية، ويرجع بالعربي لو فشل.
   بعد النجاح نتأكد إن البوت فعلاً خزّن المفتاح — لو ما خزّنه نقولها بصراحة.
*/
(function () {
  if (window.__pbNew42) return;
  window.__pbNew42 = 1;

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
  function cur(key) {
    var c = settings()[key];
    return (c && typeof c === "object") ? c : {};
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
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

  var ICON = {
    cake: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16M5 20v-6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6M9 12V9M15 12V9M12 12V8"/></svg>',
    flag: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4h9l-1 3h6l-2 5 2 5h-6l-1 3H5"/></svg>',
    gem: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M9 3l3 6 3-6M12 9v12"/></svg>',
    mic: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'
  };

  var FEATS = [
    {
      key: "birthdays", id: "secBd", icon: ICON.cake,
      ar: { t: "أعياد الميلاد", d: "البوت يبارك للعضو في يوم ميلاده ويكتبها في قناة تختارها.", m: "رسالة التهنئة", ph: "كل عام وأنت بخير يا {user} 🎉" },
      en: { t: "Birthdays", d: "The bot greets members on their birthday and posts it in the channel you pick.", m: "Greeting message", ph: "Happy birthday {user} 🎉" },
      msg: true
    },
    {
      key: "reports", id: "secRp", icon: ICON.flag,
      ar: { t: "البلاغات", d: "الأعضاء يبلّغون عن رسالة أو عضو بأمر /report، والبلاغ يوصل لقناة تختارها.", m: "", ph: "" },
      en: { t: "Reports", d: "Members report a message or a member with /report, and it lands in the channel you pick.", m: "", ph: "" },
      msg: false
    },
    {
      key: "boosts", id: "secBs", icon: ICON.gem,
      ar: { t: "شكر البوستات", d: "البوت يشكر من يرفع السيرفر ويكتب الشكر في قناة تختارها.", m: "رسالة الشكر", ph: "شكراً {user} على البوست 🚀" },
      en: { t: "Boost thanks", d: "The bot thanks whoever boosts the server and posts it in the channel you pick.", m: "Thank-you message", ph: "Thanks {user} for the boost 🚀" },
      msg: true
    },
    {
      key: "voicePanel", id: "secVp", icon: ICON.mic,
      ar: { t: "لوحة الصوت", d: "البوت ينشر لوحة يدخل منها العضو للقناة الصوتية بضغطة.", m: "عنوان اللوحة", ph: "ادخل الصوت" },
      en: { t: "Voice panel", d: "The bot posts a panel members tap to join the voice channel.", m: "Panel title", ph: "Join voice" },
      msg: false, title: true
    }
  ];

  function cardHTML(f) {
    var c = cur(f.key);
    var L = EN() ? f.en : f.ar;
    var on = !!c.on;
    var extra = "";
    if (f.msg) {
      extra += '<div style="flex:1;min-width:220px"><label class="lbl">' + esc(L.m) + "</label>" +
        '<input class="inp" id="' + f.key + 'Msg" type="text" value="' + esc(c.message || "") + '" placeholder="' + esc(L.ph) + '"></div>';
    }
    if (f.title) {
      extra += '<div style="flex:1;min-width:200px"><label class="lbl">' + esc(L.m) + "</label>" +
        '<input class="inp" id="' + f.key + 'Title" type="text" value="' + esc(c.title || "") + '" placeholder="' + esc(L.ph) + '"></div>';
    }
    return '' +
      '<section class="card pad" id="' + f.id + '" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + f.icon + "</span>" +
      '<b style="font-size:14px">' + esc(L.t) + "</b>" +
      '<span class="tag ' + (on ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (on ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' + esc(L.d) + "</div>" +
      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="' + f.key + 'On" ' + (on ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      '<div style="flex:1;min-width:170px"><label class="lbl">' + T("القناة", "Channel") + "</label>" +
      '<select class="inp" id="' + f.key + 'Ch">' + chOpts(c.channel) + "</select></div>" +
      extra +
      "</div>" +
      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" style="width:auto;flex:0 0 auto" id="' + f.key + 'Save">' + T("حفظ", "Save") + "</button>" +
      '<span id="' + f.key + 'State" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(key, msg, err) {
    var el = document.getElementById(key + "State");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function repaintCard(key) {
    var box = document.getElementById(key === "birthdays" ? "secBd" : key === "reports" ? "secRp" : key === "boosts" ? "secBs" : "secVp");
    var f = FEATS.filter(function (x) { return x.key === key; })[0];
    if (!box || !f) return;
    var tmp = document.createElement("div");
    tmp.innerHTML = cardHTML(f);
    box.parentNode.replaceChild(tmp.firstChild, box);
    bindCard(f);
  }

  function bindCard(f) {
    var btn = document.getElementById(f.key + "Save");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var prev = Object.assign({}, cur(f.key));
      var obj = Object.assign({}, prev, {
        on: !!(document.getElementById(f.key + "On") || {}).checked,
        channel: (document.getElementById(f.key + "Ch") || {}).value || ""
      });
      if (f.msg) obj.message = String((document.getElementById(f.key + "Msg") || {}).value || "");
      if (f.title) obj.title = String((document.getElementById(f.key + "Title") || {}).value || "");
      var patch = {};
      patch[f.key] = obj;

      // ينطبق فوراً — الزر ما يتوقف
      try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), patch); } catch (e) {}
      setState(f.key, T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));

      function revert(code) {
        var back = {};
        back[f.key] = prev;
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), back); } catch (e) {}
        repaintCard(f.key);
        setState(f.key, errMsg(code), true);
      }

      api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
        if (!r || !r.ok || (r.data && r.data.error)) { revert(r && r.data && r.data.error); return; }
        if (!(r.data && r.data.id && typeof waitJob === "function")) return;
        return Promise.resolve(waitJob(r.data.id, 20000)).then(function (job) {
          if (job && job.status === "failed") {
            setState(f.key, T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
            return;
          }
          // تأكيد إن البوت خزّن المفتاح فعلاً
          return api("/api/feat/settings?guild=" + encodeURIComponent(g)).then(function (s) {
            var got = s && s.data && s.data.settings && s.data.settings[f.key];
            if (s && s.ok && s.data && s.data.settings && !got) {
              setState(f.key, T("البوت ما خزّن هذا الإعداد — الميزة تحتاج آخر تحديث للبوت.", "The bot did not store this setting — the feature needs the bot's latest update."), true);
              return;
            }
            if (got && typeof got === "object") {
              var fixed = {};
              fixed[f.key] = Object.assign({}, got);
              try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, settings(), fixed); } catch (e) {}
            }
            setState(f.key, T("تم التطبيق على السيرفر.", "Applied on the server."));
          }).catch(function () {});
        }).catch(function () {});
      }).catch(function () { revert("network"); });
    });
  }

  function bind() {
    FEATS.forEach(function (f) { try { bindCard(f); } catch (e) {} });
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secBd"') < 0) {
          var i = out.indexOf('<section class="card pad" id="secCt"');
          if (i > 0) {
            var add = FEATS.map(cardHTML).join("");
            out = out.slice(0, i) + add + out.slice(i);
            setTimeout(function () { try { bind(); } catch (e) {} }, 70);
          }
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
