/* PromoBot patch37 — النسخ الاحتياطي (backup)
   كرت في صفحة المميزات: خذ نسخة، اعرض النسخ، واسترجع نسخة.
   ---------------------------------------------------------------------------------------------
   العقد: نفس مسار feat_save، والباتش يحمل الإجراء:
     { backup: { action: "take" } }        // نسخة جديدة
     { backup: { action: "list" } }        // قائمة النسخ
     { backup: { action: "restore", id } } // استرجاع نسخة محددة
   البوت يرجّع نتيجة الإجراء في نتيجة الـjob، والصفحة تعرض اللي رجع فعلاً — مو "تم" على العميان.
*/
(function () {
  if (window.__pbBk37) return;
  window.__pbBk37 = 1;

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
  function fmtDate(ms) {
    var v = Number(ms || 0);
    if (!v) return "—";
    try { return new Date(v).toLocaleString(EN() ? "en-GB" : "ar-EG"); } catch (e) { return "—"; }
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg>';

  function sectionHTML() {
    return '' +
      '<section class="card pad" id="secBackup" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("النسخ الاحتياطي", "Backups") + "</b>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("نسخة من الرتب والقنوات والإعدادات، ترجّعها وقت تحتاج.", "A snapshot of roles, channels and settings that you can restore when needed.") + "</div>" +
      '<div class="tk-actions" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">' +
      '<button class="btn btn-primary sm" type="button" id="bkTake">' + T("خذ نسخة الآن", "Take a snapshot") + "</button>" +
      '<button class="btn btn-ghost sm" type="button" id="bkList">' + T("اعرض النسخ", "List snapshots") + "</button>" +
      "</div>" +
      '<div id="bkOut" style="margin-top:10px;font-size:12px;color:var(--muted)"></div>' +
      "</section>";
  }

  function setOut(html, err) {
    var el = document.getElementById("bkOut");
    if (!el) return;
    el.innerHTML = html || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function listHTML(items) {
    if (!Array.isArray(items) || !items.length) {
      return '<div style="font-size:12px;color:var(--muted)">' + T("ما فيه نسخ محفوظة بعد.", "No snapshots yet.") + "</div>";
    }
    return items.slice(0, 10).map(function (it) {
      var id = String(it.id || it.key || it.name || "");
      return '<div class="kv" style="display:flex;align-items:center;gap:8px">' +
        '<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
        esc(it.name || it.label || id) + " · " + esc(fmtDate(it.at || it.createdAt || it.ts)) + "</span>" +
        (id ? '<button class="btn btn-ghost sm" type="button" data-bk-restore="' + esc(id) + '">' + T("استرجاع", "Restore") + "</button>" : "") +
        "</div>";
    }).join("");
  }

  async function run(patch, label) {
    var g = gid();
    if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
    setOut(T("جارٍ التنفيذ…", "Working…"));
    try {
      var r = await api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) });
      if (!r.ok || (r.data && r.data.error)) {
        setOut(T("ما قدرنا نرسل الطلب — تأكد إن عندك صلاحية إدارة السيرفر.", "Could not send the request — check your manage-server permission."), true);
        return;
      }
      var job = null;
      if (r.data && r.data.id && typeof waitJob === "function") { try { job = await waitJob(r.data.id, 25000); } catch (e) {} }
      if (!job) { setOut(T("البوت ما رد بالوقت المتوقع. جرّب مرة ثانية.", "The bot did not answer in time. Try again."), true); return; }
      if (job.status === "failed") {
        setOut(T("البوت رفض الطلب. جرّب بعد شوي.", "The bot refused the request. Try again shortly."), true);
        return;
      }
      var res = job.result || {};
      var items = res.snapshots || res.list || (Array.isArray(res.items) ? res.items : null);
      if (label === "list" || items) {
        setOut(listHTML(items || []));
        bindRestore();
        return;
      }
      if (res.id || res.name || res.at) {
        setOut('<div style="color:var(--neon)">' + T("تم إنشاء نسخة", "Snapshot created") + ": " + esc(res.name || res.id || "") + " · " + esc(fmtDate(res.at)) + "</div>");
        return;
      }
      setOut(T("نفّذ البوت الطلب. اضغط «اعرض النسخ» للتأكد.", "The bot ran the request. Press List snapshots to confirm."));
    } catch (e) {
      setOut(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
    }
  }

  function bindRestore() {
    document.querySelectorAll("[data-bk-restore]").forEach(function (b) {
      if (b.__pbBound) return;
      b.__pbBound = 1;
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-bk-restore");
        if (!id) return;
        b.disabled = true;
        run({ backup: { action: "restore", id: id } }, "restore");
        setTimeout(function () { b.disabled = false; }, 2500);
      });
    });
  }

  function bind() {
    var t = document.getElementById("bkTake");
    if (t && !t.__pbBound) {
      t.__pbBound = 1;
      t.addEventListener("click", function () { t.disabled = true; run({ backup: { action: "take" } }, "take"); setTimeout(function () { t.disabled = false; }, 2500); });
    }
    var l = document.getElementById("bkList");
    if (l && !l.__pbBound) {
      l.__pbBound = 1;
      l.addEventListener("click", function () { run({ backup: { action: "list" } }, "list"); });
    }
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secBackup"') < 0) {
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
