/* PromoBot patch35 — السجلّات (logs)
   كرت في صفحة المميزات: تشغيل/إيقاف، قناة السجل، ومفاتيح تعديل الرسائل وحذفها والرتب والصوت.
   ---------------------------------------------------------------------------------------------
   مفتاح البوت الحقيقي: logs = { on, channel, msgEdit, msgDelete, roles, voice }
   الدمج قبل الحفظ حتى لا يمسح أي مفتاح ثاني داخل logs.
*/
(function () {
  if (window.__pbLogs35) return;
  window.__pbLogs35 = 1;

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
  function lg() {
    try { var c = ((S.feat || {}).settings || {}).logs; return (c && typeof c === "object") ? c : {}; } catch (e) { return {}; }
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var cur = String(sel || "");
    var out = '<option value="">' + T("بدون قناة", "No channel") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (cur === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (cur && !list.some(function (c) { return String(c.id) === cur; })) out += '<option value="' + cur + '" selected># ' + esc(cur) + "</option>";
    return out;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h13"/></svg>';

  function row(id, label, on) {
    return '<label style="display:flex;align-items:center;gap:7px;font-size:12px;color:var(--muted);border:1px solid var(--line);border-radius:10px;padding:9px 11px">' +
      '<input type="checkbox" id="' + id + '" ' + (on ? "checked" : "") + "> " + esc(label) + "</label>";
  }

  function sectionHTML() {
    var c = lg();
    return '' +
      '<section class="card pad" id="secLogs" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("سجلّات السيرفر", "Server logs") + "</b>" +
      '<span class="tag ' + (c.on ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (c.on ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("يسجّل اللي يصير في السيرفر في قناة واحدة ترتّبها.", "Records what happens in the server into one channel you choose.") + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="lgOn" ' + (c.on ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("قناة السجل", "Log channel") + "</label>" +
      '<select class="inp" id="lgCh">' + chOpts(c.channel) + "</select></div>" +
      "</div>" +

      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px">' +
      row("lgEdit", T("تعديل الرسائل", "Message edits"), c.msgEdit !== false) +
      row("lgDelete", T("حذف الرسائل", "Message deletes"), c.msgDelete !== false) +
      row("lgRoles", T("الرتب", "Roles"), !!c.roles) +
      row("lgVoice", T("الصوت", "Voice"), !!c.voice) +
      "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="lgSave">' + T("حفظ السجلّات", "Save logs") + "</button>" +
      '<span id="lgState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("lgState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function bind() {
    var btn = document.getElementById("lgSave");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var prev = Object.assign({}, lg());
      var patch = {
        logs: Object.assign({}, prev, {
          on: !!(document.getElementById("lgOn") || {}).checked,
          channel: (document.getElementById("lgCh") || {}).value || "",
          msgEdit: !!(document.getElementById("lgEdit") || {}).checked,
          msgDelete: !!(document.getElementById("lgDelete") || {}).checked,
          roles: !!(document.getElementById("lgRoles") || {}).checked,
          voice: !!(document.getElementById("lgVoice") || {}).checked
        })
      };
      // ينطبق في الصفحة فوراً — الزر ما يتوقف وما ننتظر السيرفر
      try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, patch); } catch (e) {}
      setState(T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));
      function revert(code) {
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, { logs: prev }); } catch (e) {}
        var m = { lgOn: !!prev.on, lgCh: prev.channel || "", lgEdit: prev.msgEdit !== false, lgDelete: prev.msgDelete !== false, lgRoles: !!prev.roles, lgVoice: !!prev.voice };
        Object.keys(m).forEach(function (id) {
          var el = document.getElementById(id);
          if (!el) return;
          if (el.type === "checkbox") el.checked = m[id]; else el.value = m[id];
        });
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

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secLogs"') < 0) {
          var i = out.indexOf('<section class="card pad" id="secCt"');
          if (i > 0) { out = out.slice(0, i) + sectionHTML() + out.slice(i); setTimeout(function () { try { bind(); } catch (e) {} }, 60); }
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
