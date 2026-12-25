/* PromoBot patch36 — المستويات: تشغيل، قناة الترقية، ورتب المكافآت
   كرت في صفحة المميزات: مفتاح تشغيل + قناة إعلان الترقية + خريطة «مستوى ← رتبة».
   ---------------------------------------------------------------------------------------------
   مفاتيح البوت الحقيقية: levels = { on, channel } · levelRewards = { "<level>": "<roleId>" }
                          levelChannel = "<channelId>" (مفتاح قديم، نبقيه متزامن)
   الخريطة مملوكة لهذي الصفحة، فتنرسل كاملة بعد الدمج مع أي مفاتيح موجودة.
   levels ينرسل مدموج بعد: أي مفتاح ثاني داخل levels ما ينمسح.
*/
(function () {
  if (window.__pbLvl36) return;
  window.__pbLvl36 = 1;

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
  function rewards() {
    try {
      var c = ((S.feat || {}).settings || {}).levelRewards;
      return (c && typeof c === "object") ? c : {};
    } catch (e) { return {}; }
  }
  function levelChannel() { try { return String(((S.feat || {}).settings || {}).levelChannel || ""); } catch (e) { return ""; } }
  function levelsCfg() {
    try { var c = ((S.feat || {}).settings || {}).levels; return (c && typeof c === "object") ? c : {}; } catch (e) { return {}; }
  }
  function lvlOn() { return !!levelsCfg().on; }
  function lvlChannel() {
    var lv = levelsCfg();
    if (lv.channel !== undefined && lv.channel !== null) return String(lv.channel || "");
    return levelChannel();
  }
  function roleList() {
    var list = [];
    try { list = (((S.prot || {}).roles) || []); } catch (e) { list = []; }
    if (!list.length) { try { list = (((S.meta || {}).roles) || []); } catch (e) { list = []; } }
    return list.filter(function (r) { return r && !r.managed; });
  }
  function roleName(id) {
    var r = roleList().find(function (x) { return String(x.id) === String(id); });
    return r ? (r.name || String(id)) : String(id || "");
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var cur = String(sel || "");
    var out = '<option value="">' + T("بدون إعلان", "No announcement") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (cur === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (cur && !list.some(function (c) { return String(c.id) === cur; })) out += '<option value="' + cur + '" selected># ' + esc(cur) + "</option>";
    return out;
  }
  function roleOpts(sel) {
    var cur = String(sel || "");
    var out = '<option value="">' + T("اختر رتبة", "Pick a role") + "</option>";
    out += roleList().map(function (r) {
      return '<option value="' + esc(r.id) + '"' + (cur === String(r.id) ? " selected" : "") + ">" + esc(r.name) + "</option>";
    }).join("");
    if (cur && !roleList().some(function (r) { return String(r.id) === cur; })) out += '<option value="' + esc(cur) + '" selected>' + esc(cur) + "</option>";
    return out;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 18V9m5 9V5m5 13v-7m5 7V8"/></svg>';

  function rowsHTML() {
    var map = rewards();
    var keys = Object.keys(map).filter(function (k) { return /^\d+$/.test(k); }).sort(function (a, b) { return Number(a) - Number(b); });
    if (!keys.length) {
      return '<div style="font-size:12px;color:var(--muted)">' + T("ما فيه رتب مكافآت بعد. أضف أول مستوى تحت.", "No level rewards yet. Add the first one below.") + "</div>";
    }
    return keys.map(function (k) {
      return '<div class="kv" style="display:flex;align-items:center;gap:8px">' +
        '<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
        T("مستوى", "Level") + " <b style=\"color:var(--neon)\">" + esc(k) + "</b> → " + esc(roleName(map[k])) + "</span>" +
        '<button class="btn btn-ghost sm" type="button" data-lvl-del="' + esc(k) + '">' + T("حذف", "Delete") + "</button>" +
        "</div>";
    }).join("");
  }

  function sectionHTML() {
    return '' +
      '<section class="card pad" id="secLevels" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("المستويات والرتب", "Levels and roles") + "</b>" +
      '<span class="tag ' + (lvlOn() ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (lvlOn() ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("شغّله عشان الأعضاء يجمعون XP من الدردشة العادية مو بس من الأوامر، واختر قناة إعلان الترقية.", "Switch it on so members earn XP from ordinary chat, not only from commands, then pick the level-up channel.") + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="lvlOn" ' + (lvlOn() ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("قناة إعلان الترقية", "Level-up channel") + "</label>" +
      '<select class="inp" id="lvlCh">' + chOpts(lvlChannel()) + "</select></div>" +
      "</div>" +

      '<div style="margin-top:12px"><div class="lbl">' + T("رتب المكافآت", "Reward roles") + "</div>" +
      '<div id="lvlRows" style="margin-top:8px;display:flex;flex-direction:column;gap:6px">' + rowsHTML() + "</div></div>" +

      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="width:130px"><label class="lbl">' + T("المستوى", "Level") + "</label>" +
      '<input class="inp" id="lvlNew" type="number" min="1" max="500" placeholder="5"></div>' +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("الرتبة", "Role") + "</label>" +
      '<select class="inp" id="lvlRole">' + roleOpts("") + "</select></div>" +
      '<button class="btn btn-ghost sm" type="button" id="lvlAdd">' + T("أضف", "Add") + "</button>" +
      "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="lvlSave">' + T("حفظ المستويات", "Save levels") + "</button>" +
      '<span id="lvlState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("lvlState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }
  function repaintRows() {
    var box = document.getElementById("lvlRows");
    if (box) box.innerHTML = rowsHTML();
    bindRows();
  }
  // نسخة محلية من الخريطة، تنحفظ على السيرفر بزر الحفظ
  function draft() {
    try { S.__lvlDraft = S.__lvlDraft || Object.assign({}, rewards()); } catch (e) {}
    return S.__lvlDraft;
  }
  function bindRows() {
    document.querySelectorAll("[data-lvl-del]").forEach(function (b) {
      if (b.__pbBound) return;
      b.__pbBound = 1;
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-lvl-del");
        var d = draft(); delete d[k];
        repaintRows();
        setState(T("انحذف من القائمة — اضغط حفظ لتثبيته.", "Removed from the list — press Save to keep it."));
      });
    });
  }

  function bind() {
    try { S.__lvlDraft = Object.assign({}, rewards()); } catch (e) {}
    var add = document.getElementById("lvlAdd");
    if (add && !add.__pbBound) {
      add.__pbBound = 1;
      add.addEventListener("click", function () {
        var lv = Number((document.getElementById("lvlNew") || {}).value || 0);
        var rid = (document.getElementById("lvlRole") || {}).value || "";
        if (!lv || lv < 1) { toast(T("اكتب رقم المستوى", "Enter a level number"), true); return; }
        if (!rid) { toast(T("اختر الرتبة", "Pick a role"), true); return; }
        var d = draft(); d[String(lv)] = rid;
        repaintRows();
        setState(T("انضاف للقائمة — اضغط حفظ لتثبيته.", "Added to the list — press Save to keep it."));
      });
    }
    var btn = document.getElementById("lvlSave");
    if (btn && !btn.__pbBound) {
      btn.__pbBound = 1;
      btn.addEventListener("click", function () {
        var g = gid();
        if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
        var prev = Object.assign({}, rewards());
        var prevLevels = Object.assign({}, levelsCfg());
        var prevCh = (function () { try { return (S.feat && S.feat.settings && S.feat.settings.levelChannel) || ""; } catch (e) { return ""; } })();
        var map = Object.assign({}, draft());
        var ch = (document.getElementById("lvlCh") || {}).value || "";
        var on = !!(document.getElementById("lvlOn") || {}).checked;
        var patch = {
          levels: Object.assign({}, prevLevels, { on: on, channel: ch }),
          levelRewards: map,
          levelChannel: ch
        };
        // ينطبق فوراً — ما نوقف الزر ولا ننتظر السيرفر
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, patch); } catch (e) {}
        setState(T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));
        function revert(code) {
          try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, { levels: prevLevels, levelRewards: prev, levelChannel: prevCh }); } catch (e) {}
          try { S.__lvlDraft = Object.assign({}, prev); } catch (e) {}
          repaintRows();
          var chEl = document.getElementById("lvlCh"); if (chEl) chEl.value = prevCh;
          var onEl = document.getElementById("lvlOn"); if (onEl) onEl.checked = !!prevLevels.on;
          setState((typeof window.pbErrMsg === "function") ? window.pbErrMsg(code) : T("ما قدرنا نحفظ — جرّب مرة ثانية.", "Could not save — try again."), true);
        }
        api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
          if (!r || !r.ok || (r.data && r.data.error)) { revert(r && r.data && r.data.error); return; }
          if (r.data && r.data.id && typeof waitJob === "function") {
            return Promise.resolve(waitJob(r.data.id, 20000)).then(function (job) {
              if (job && job.status === "failed") setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
            }).catch(function () {});
          }
        }).catch(function () { revert("network"); });
      });
    }
    bindRows();
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secLevels"') < 0) {
          var i = out.indexOf('<section class="card pad" id="secCt"');
          if (i > 0) { out = out.slice(0, i) + sectionHTML() + out.slice(i); setTimeout(function () { try { bind(); } catch (e) {} }, 70); }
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
