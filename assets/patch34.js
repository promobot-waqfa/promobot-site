/* PromoBot patch34 — الردود التلقائية: مرفق + حذف رسالة العضو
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
  function isHttps(u) { return /^https:\/\/\S+$/i.test(String(u || "").trim()); }

  var FORM_HTML =
    '<div style="flex:2;min-width:180px"><div class="lbl">' + T("مرفق مع الرد (رابط صورة أو فيديو أو ملف)", "Attachment (image, video or file link)") + "</div>" +
    '<input class="inp" id="arFile" maxlength="500" placeholder="https://...">' +
    '<div style="font-size:10.5px;color:var(--muted);margin-top:4px">' + T("لازم يبدأ بـ https:// — وتقدر تترك النص فاضي إذا فيه مرفق.", "Must start with https:// — you can leave the reply text empty when an attachment is set.") + "</div></div>" +
    '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);padding-bottom:10px"><input type="checkbox" id="arDel"> ' + T("احذف رسالة العضو", "Delete the member's message") + "</label>";

  function injectForm(html) {
    if (typeof html !== "string" || html.indexOf('id="secAr"') < 0) return html;
    if (html.indexOf('id="arFile"') >= 0) return html;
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
    var btn = document.getElementById("arAddBtn");
    var file = document.getElementById("arFile");
    if (!btn || !file || file.__pbBound) return;
    file.__pbBound = 1;
    // لو زر الإضافة مقفول (حد الباقة) نقفل الحقلين معه
    if (btn.disabled) {
      file.disabled = true;
      var d = document.getElementById("arDel");
      if (d) d.disabled = true;
    }
  }

  // مرفق بدون نص: المسار الأصلي يرفض، فنتولى الإضافة بنفسنا
  function bindAttachmentOnly() {
    var btn = document.getElementById("arAddBtn");
    var file = document.getElementById("arFile");
    if (!btn || !file || btn.__pbAtt) return;
    btn.__pbAtt = 1;
    btn.addEventListener("click", async function () {
      var reply = ((document.getElementById("arReply") || {}).value || "").trim();
      if (reply) return;
      var url = String(file.value || "").trim();
      if (!url) return;
      if (!isHttps(url)) { toast(T("رابط المرفق لازم يبدأ بـ https://", "The attachment link must start with https://"), true); return; }
      var trigger = ((document.getElementById("arTrigger") || {}).value || "").trim();
      if (!trigger) { toast(T("اكتب الكلمة اللي تبي البوت يرد عليها", "Write the trigger word"), true); return; }
      var isP = !!(S.me && S.me.premium && S.me.premium.active);
      if (!isP && ((S.ar && S.ar.items) || []).length >= 1) { toast(T("احذف رد قديم أول عشان تضيف رد جديد", "Delete an old reply first"), true); return; }
      if (btn.dataset.busy === "1") return;
      btn.dataset.busy = "1";
      btn.disabled = true;
      try {
        var mode = ((document.getElementById("arMode") || {}).value || "exact");
        var payload = { trigger: trigger, reply: "", mode: mode, exact: mode === "exact", file: url, del: !!(document.getElementById("arDel") || {}).checked };
        var r = await origFeatJob.call(window, "ar_add", payload);
        if (!r || !r.ok) { toast(T("ما قدرنا نضيف الرد", "Could not add the reply"), true); }
        else {
          if (r.result && Array.isArray(r.result.items)) S.ar = r.result;
          else { var rl = await origFeatJob.call(window, "ar_list"); if (rl && rl.ok && rl.result) S.ar = rl.result; }
          toast(t("saved"));
          document.getElementById("view").innerHTML = viewFeat();
          bindFeat();
        }
      } catch (e) {
        toast(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
      }
      btn.disabled = false;
      btn.dataset.busy = "";
    });
  }

  // حقن file/del في أي طلب ar_add يصير من الصفحة
  var origFeatJob = window.featJob;
  if (typeof origFeatJob === "function") {
    window.featJob = function (kind, payload) {
      try {
        if (kind === "ar_add" && payload && typeof payload === "object") {
          var f = document.getElementById("arFile");
          var d = document.getElementById("arDel");
          if (f) {
            var url = String(f.value || "").trim();
            if (url && !isHttps(url)) {
              toast(T("رابط المرفق لازم يبدأ بـ https://", "The attachment link must start with https://"), true);
              return Promise.resolve({ ok: false, error: "bad_file" });
            }
            if (url) payload.file = url;
          }
          if (d) payload.del = !!d.checked;
        }
      } catch (e) {}
      return origFeatJob.call(this, kind, payload);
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
