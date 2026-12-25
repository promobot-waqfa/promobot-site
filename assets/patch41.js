/* PromoBot patch41 — الرتب الذاتية (self-roles)
   كرت في صفحة المميزات: اختيار الرتب، قناة النشر، العنوان، نشر القائمة، وإلغاء النشر.
   ---------------------------------------------------------------------------------------------
   العقد (نفس شكل action-key):
     { selfRoles: { action: "publish", channel: "<id>", roles: ["<roleId>", …], title: "اختر رتبك" } }
     { selfRoles: { action: "clear" } }   // يحذف rr_<guildId>
   البوت يكتب rr_<guildId> وينشر قائمة الاختيار ويرجّع read-back + message id.
   ملاحظة: النشر يشتغل بعد نشر البوت القادم؛ قبلها الزر يرجّع رفض والصفحة تقولها بصراحة.
*/
(function () {
  if (window.__pbSelf41) return;
  window.__pbSelf41 = 1;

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
  function rr() {
    try {
      var c = ((S.feat || {}).settings || {}).selfRoles;
      return (c && typeof c === "object") ? c : {};
    } catch (e) { return {}; }
  }
  function roleList() {
    var list = [];
    try { list = (((S.prot || {}).roles) || []); } catch (e) { list = []; }
    if (!list.length) { try { list = (((S.meta || {}).roles) || []); } catch (e) { list = []; } }
    return list.filter(function (r) { return r && !r.managed && String(r.name || "") !== "@everyone"; });
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var cur = String(sel || "");
    var out = '<option value="">' + T("اختر قناة", "Pick a channel") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (cur === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (cur && !list.some(function (c) { return String(c.id) === cur; })) out += '<option value="' + cur + '" selected># ' + esc(cur) + "</option>";
    return out;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/><path d="M17 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/><path d="M3 21v-1a6 6 0 0 1 12 0v1"/><path d="M17 21v-1a5 5 0 0 0-2-4"/></svg>';

  function rolesHTML() {
    var cur = Array.isArray(rr().roles) ? rr().roles.map(String) : [];
    var list = roleList();
    if (!list.length) {
      return '<div style="font-size:12px;color:var(--muted)">' + T("ما قدرت أقرأ رتب السيرفر. جرّب تحدّث الصفحة.", "Could not read the server roles. Try refreshing.") + "</div>";
    }
    return list.slice(0, 40).map(function (r) {
      var id = String(r.id);
      return '<label style="display:flex;align-items:center;gap:7px;font-size:12px;color:var(--muted);border:1px solid var(--line);border-radius:10px;padding:8px 10px">' +
        '<input type="checkbox" data-sr-role="' + esc(id) + '" ' + (cur.indexOf(id) >= 0 ? "checked" : "") + "> " + esc(r.name || id) + "</label>";
    }).join("");
  }

  function sectionHTML() {
    var c = rr();
    return '' +
      '<section class="card pad" id="secSelf" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("الرتب الذاتية", "Self-roles") + "</b>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("انشر قائمة يختار منها الأعضاء رتبهم بأنفسهم.", "Publish a menu where members pick their own roles.") + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("قناة النشر", "Publish channel") + "</label>" +
      '<select class="inp" id="srCh">' + chOpts(c.channel) + "</select></div>" +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("عنوان القائمة", "Menu title") + "</label>" +
      '<input class="inp" id="srTitle" maxlength="80" value="' + esc(c.title || T("اختر رتبك", "Pick your roles")) + '"></div>' +
      "</div>" +

      '<div style="margin-top:12px"><div class="lbl">' + T("الرتب المتاحة", "Available roles") + "</div>" +
      '<div id="srRoles" style="margin-top:8px;display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px">' + rolesHTML() + "</div></div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="srPublish">' + T("نشر القائمة", "Publish menu") + "</button>" +
      '<button class="btn btn-ghost" type="button" id="srClear">' + T("إلغاء النشر", "Remove menu") + "</button>" +
      '<span id="srState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("srState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  async function send(patch, btn) {
    var g = gid();
    if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
    if (btn && btn.__pbBusy) { setState(T("الطلب السابق لسا شغال…", "The previous request is still running…")); return; }
    if (btn) btn.__pbBusy = 1;
    setState(T("جارٍ التنفيذ…", "Working…"));
    try {
      var r = await api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) });
      if (!r.ok || (r.data && r.data.error)) {
        setState(T("ما قدرنا نرسل الطلب — تأكد إن عندك صلاحية إدارة السيرفر.", "Could not send — check your manage-server permission."), true);
      } else {
        var job = null;
        if (r.data && r.data.id && typeof waitJob === "function") { try { job = await waitJob(r.data.id, 25000); } catch (e) {} }
        if (!job) setState(T("البوت ما رد بالوقت المتوقع. جرّب مرة ثانية.", "The bot did not answer in time. Try again."), true);
        else if (job.status === "failed") setState(T("البوت ما نفّذ الطلب بعد — هذي الميزة تحتاج آخر تحديث للبوت.", "The bot has not run this yet — it needs the bot's next update."), true);
        else {
          var res = job.result || {};
          var n = Array.isArray(res.roles) ? res.roles.length : 0;
          if (res.messageId) setState(T("انشرت القائمة (" + n + " رتبة).", "Menu published (" + n + " roles)."));
          else if (patch.selfRoles && patch.selfRoles.action === "clear") setState(T("انحذفت القائمة.", "Menu removed."));
          else setState(T("نفّذ البوت الطلب.", "The bot ran the request."));
        }
      }
    } catch (e) {
      setState(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
    }
    if (btn) btn.__pbBusy = 0;
  }

  function bind() {
    var pub = document.getElementById("srPublish");
    if (pub && !pub.__pbBound) {
      pub.__pbBound = 1;
      pub.addEventListener("click", function () {
        var ch = (document.getElementById("srCh") || {}).value || "";
        var roles = [];
        document.querySelectorAll("[data-sr-role]").forEach(function (i) { if (i.checked) roles.push(i.getAttribute("data-sr-role")); });
        if (!ch) { toast(T("اختر قناة النشر", "Pick a publish channel"), true); return; }
        if (!roles.length) { toast(T("اختر رتبة وحدة على الأقل", "Pick at least one role"), true); return; }
        var title = String((document.getElementById("srTitle") || {}).value || "").trim() || T("اختر رتبك", "Pick your roles");
        send({ selfRoles: { action: "publish", channel: ch, roles: roles, title: title } }, pub);
      });
    }
    var clr = document.getElementById("srClear");
    if (clr && !clr.__pbBound) {
      clr.__pbBound = 1;
      clr.addEventListener("click", function () { send({ selfRoles: { action: "clear" } }, clr); });
    }
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secSelf"') < 0) {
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
