/* PromoBot patch34 — الردود التلقائية: رد واحد يقبل نص أو رابط + حذف رسالة العضو
   يضيف لكرت «ردود وأوامر مخصصة» في صفحة المميزات حقلين لكل رد:
     file : رابط https لصورة أو فيديو أو ملف يرفقه البوت مع الرد
     del  : مفتاح «احذف رسالة العضو» (افتراضي مقفول)
   ---------------------------------------------------------------------------------------------
   عقد البوت: ar_<guildId> = [{ id, trigger, reply, mode:"exact"|"contains", file, del }]
   الصفحة لا تغيّر مسار الإضافة الأصلي: تلتف على featJob فتحقن file/del في أي ar_add.
   الردود الموجودة تبقى كما هي — تعرض شارة صغيرة لحالتها فقط، وما تنكتب إلا عند إضافة رد جديد.
*/
(function () {
  if (window.__pbAr34) return;
  window.__pbAr34 = 1;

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

  var FORM_HTML =
    '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);padding-bottom:10px"><input type="checkbox" id="arDel"> ' + T("احذف رسالة العضو", "Delete the member's message") + "</label>";

  function injectForm(html) {
    if (typeof html !== "string" || html.indexOf('id="secAr"') < 0) return html;
    if (html.indexOf('id="arDel"') >= 0) return html;
    var marker = '<button class="btn btn-primary sm" id="arAddBtn"';
    var i = html.indexOf(marker);
    if (i < 0) return html;
    return html.slice(0, i) + FORM_HTML + html.slice(i);
  }

  function chip(txt, on) {
    var c = on ? "var(--neon)" : "var(--muted)";
    var b = on ? "rgba(0,255,94,.45)" : "rgba(255,255,255,.16)";
    return '<span style="font-size:10px;font-weight:700;color:' + c + ";border:1px solid " + b + ';border-radius:20px;padding:1px 7px;white-space:nowrap">' + esc(txt) + "</span>";
  }

  function paintRows() {
    var items = [];
    try { items = ((S.ar && S.ar.items) || []); } catch (e) { items = []; }
    if (!items.length) return;
    var byId = {};
    items.forEach(function (it) { if (it && it.id) byId[String(it.id)] = it; });
    document.querySelectorAll("[data-ar-del]").forEach(function (btn) {
      var row = btn.parentElement;
      var it = byId[String(btn.getAttribute("data-ar-del") || "")];
      if (!row || !it || row.querySelector("[data-pb-ar34]")) return;
      var span = document.createElement("span");
      span.setAttribute("data-pb-ar34", "1");
      span.style.cssText = "display:inline-flex;gap:5px;align-items:center;flex:0 0 auto";
      span.innerHTML = chip(it.del ? T("يحذف رسالة العضو", "deletes message") : T("يخلي الرسالة", "keeps message"), !!it.del) +
        (it.file ? chip(T("مرفق", "attachment"), true) : "");
      row.insertBefore(span, btn);
    });
  }

  function bindForm() {
    var d = document.getElementById("arDel");
    var btn = document.getElementById("arAddBtn");
    if (btn && !btn.__pbWatch) {
      btn.__pbWatch = 1;
      btn.addEventListener("click", function () {
        setTimeout(function () {
          if (btn.disabled) {
            btn.disabled = false;
            try { btn.dataset.busy = ""; } catch (e) {}
            try { toast(errMsg("timeout"), true); } catch (e) {}
          }
        }, 22000);
      });
    }
    if (d && btn && btn.disabled) d.disabled = true;
    var rep = document.getElementById("arReply");
    if (rep && rep.parentElement && !rep.parentElement.querySelector("[data-pb-ar34h]")) {
      var h = document.createElement("div");
      h.setAttribute("data-pb-ar34h", "1");
      h.style.cssText = "font-size:10.5px;color:var(--muted);margin-top:4px";
      h.textContent = T("تقدر تحط كلام، أو رابط صورة أو فيديو، أو الاثنين.", "Text, an image or video link, or both.");
      rep.parentElement.appendChild(h);
    }
  }

  // رسائل الفشل بالعربي — كل فشل لازم ينتهي برسالة واضحة، مو سبينرة
  function errMsg(code) {
    var c = String(code || "").toLowerCase();
    if (c.indexOf("limit") >= 0) return T("وصلت حد الباقة المجانية — احذف رد قديم أو اشترك بريميوم.", "Free plan limit reached — delete an old reply or go premium.");
    if (c.indexOf("timeout") >= 0) return T("البوت ما رد بالوقت المتوقع — جرّب مرة ثانية.", "The bot did not answer in time — try again.");
    if (c.indexOf("forbidden") >= 0) return T("ما عندك صلاحية إدارة في هذا السيرفر.", "You do not have manage-server permission.");
    if (c.indexOf("bad") >= 0 || c.indexOf("invalid") >= 0 || c.indexOf("url") >= 0) return T("الرابط غير صحيح — لازم يبدأ بـ https://", "Invalid link — it must start with https://");
    if (c.indexOf("network") >= 0) return T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again.");
    return T("ما قدرنا ننفّذ الطلب — جرّب مرة ثانية.", "Could not complete the request — try again.");
  }
  try { window.pbErrMsg = errMsg; } catch (e) {}

  // حقن file/del في أي طلب ar_add يصير من الصفحة
  var origFeatJob = window.featJob;
  if (typeof origFeatJob === "function") {
    window.featJob = function (kind, payload) {
      try {
        if (kind === "ar_add" && payload && typeof payload === "object") {
          var d = document.getElementById("arDel");
          if (d) payload.del = !!d.checked;
        }
      } catch (e) {}
      var pr = origFeatJob.call(this, kind, payload);
      try {
        if (pr && typeof pr.then === "function") {
          return pr.then(function (r) {
            if (r && r.ok === false) { try { toast(errMsg(r.error), true); } catch (e) {} }
            return r;
          });
        }
      } catch (e) {}
      return pr;
    };
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try { return injectForm(out); } catch (e) { return out; }
    };
  }
  var origBind = window.bindFeat;
  if (typeof origBind === "function") {
    window.bindFeat = function () {
      var r = origBind.apply(this, arguments);
      try { setTimeout(function () { bindForm(); paintRows(); bindAttachmentOnly(); }, 60); } catch (e) {}
      return r;
    };
  }
})();
