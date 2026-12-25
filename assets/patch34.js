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
      span.innerHTML = (it.__saving ? chip(T("جارٍ الحفظ…", "saving…"), false) : "") +
        chip(it.del ? T("يحذف رسالة العضو", "deletes message") : T("يخلي الرسالة", "keeps message"), !!it.del) +
        (it.file ? chip(T("مرفق", "attachment"), true) : "");
      row.insertBefore(span, btn);
    });
  }

  // رسائل الفشل بالعربي — كل فشل ينتهي برسالة واضحة، مو سبينرة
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

  function isPrem() { try { return !!(S.me && S.me.premium && S.me.premium.active); } catch (e) { return false; } }
  function items() { try { return (S.ar && S.ar.items) || []; } catch (e) { return []; } }
  // آخر كتابة نجحت لنا — نثق فيها لفترة قصيرة بدل ما نصدّق نسخة متأخرة
  var recent = {};
  function applyRecent(it) {
    var o = Object.assign({}, it || {});
    var r = recent[String(o.id)];
    if (r && (Date.now() - r.at) < 60000) o.del = r.del;
    if (o.del === undefined) o.del = false;
    return o;
  }

  function setItems(list) { try { S.ar = S.ar || {}; S.ar.items = list; } catch (e) {} }
  function repaint() {
    try { document.getElementById("view").innerHTML = viewFeat(); bindFeat(); } catch (e) {}
  }
  function clearForm() {
    ["arTrigger", "arReply"].forEach(function (id) { var el = document.getElementById(id); if (el) el.value = ""; });
    var d = document.getElementById("arDel"); if (d) d.checked = false;
  }
  function fillForm(trigger, reply, del) {
    var t = document.getElementById("arTrigger"); if (t) t.value = trigger || "";
    var r = document.getElementById("arReply"); if (r) r.value = reply || "";
    var d = document.getElementById("arDel"); if (d) d.checked = !!del;
  }

  function bindForm() {
    var d = document.getElementById("arDel");
    var rep = document.getElementById("arReply");
    if (rep && rep.parentElement && !rep.parentElement.querySelector("[data-pb-ar34h]")) {
      var h = document.createElement("div");
      h.setAttribute("data-pb-ar34h", "1");
      h.style.cssText = "font-size:10.5px;color:var(--muted);margin-top:4px";
      h.textContent = T("تقدر تحط كلام، أو رابط صورة أو فيديو، أو الاثنين.", "Text, an image or video link, or both.");
      rep.parentElement.appendChild(h);
    }
    if (d && document.getElementById("arAddBtn") && document.getElementById("arAddBtn").disabled) d.disabled = true;

    // زر الإضافة: نسخة بدون مستمع الصفحة القديم، عشان نطبق فوراً
    var old = document.getElementById("arAddBtn");
    if (old && !old.__pbOpt) {
      var btn = old.cloneNode(true);
      btn.__pbOpt = 1;
      old.parentNode.replaceChild(btn, old);
      btn.addEventListener("click", function () {
        var trigger = String((document.getElementById("arTrigger") || {}).value || "").trim();
        var reply = String((document.getElementById("arReply") || {}).value || "").trim();
        var mode = (document.getElementById("arMode") || {}).value || "exact";
        var del = !!(document.getElementById("arDel") || {}).checked;
        if (!trigger || !reply) { toast(T("اكتب الكلمة والرد", "Write the trigger and the reply"), true); return; }
        if (!isPrem() && items().length >= 1) { toast(errMsg("limit"), true); return; }
        var tmp = { id: "tmp-" + Date.now(), trigger: trigger, reply: reply, mode: mode, del: del, __saving: 1 };
        setItems([tmp].concat(items()));
        repaint();
        clearForm();
        var payload = { trigger: trigger, reply: reply, exact: mode === "exact", mode: mode, del: del };
        // ندمج ردّ السيرفر مع اللي أرسلناه — نطابق بالكلمة والرد، والقيمة اللي أرسلناها تبقى
        function absorb(list) {
          var arr = Array.isArray(list) ? list.slice() : [];
          var idx = -1;
          for (var i = 0; i < arr.length; i++) {
            var it = arr[i] || {};
            if (String(it.trigger || "") === trigger && String(it.reply || "") === reply) { idx = i; break; }
          }
          if (idx >= 0) {
            var merged = Object.assign({}, arr[idx]);
            merged.del = del;
            if (merged.file === undefined) merged.file = "";
            arr[idx] = merged;
            try { recent[String(merged.id)] = { del: del, at: Date.now() }; } catch (e) {}
          } else {
            arr = [{ id: tmp.id, trigger: trigger, reply: reply, mode: mode, del: del }].concat(arr);
          }
          return arr.map(applyRecent);
        }
        Promise.resolve().then(function () { return origFeatJob.call(window, "ar_add", payload); }).then(function (r) {
          if (!r || !r.ok) {
            setItems(items().filter(function (x) { return String(x.id) !== String(tmp.id); }));
            repaint();
            fillForm(trigger, reply, del);
            toast(errMsg(r && r.error), true);
            return;
          }
          if (r.result && Array.isArray(r.result.items)) { setItems(absorb(r.result.items)); repaint(); return; }
          return Promise.resolve().then(function () { return origFeatJob.call(window, "ar_list"); }).then(function (rl) {
            if (rl && rl.ok && rl.result && Array.isArray(rl.result.items)) { setItems(absorb(rl.result.items)); repaint(); }
            else { setItems(items().map(function (x) { if (String(x.id) === String(tmp.id)) delete x.__saving; return x; })); repaint(); }
          });
        }).catch(function () {
          setItems(items().filter(function (x) { return String(x.id) !== String(tmp.id); }));
          repaint(); fillForm(trigger, reply, del);
          toast(errMsg("network"), true);
        });
      });
    }
  }

  // الحذف فوري كمان
  function bindDeletes() {
    document.querySelectorAll("[data-ar-del]").forEach(function (old) {
      if (old.__pbOpt) return;
      var btn = old.cloneNode(true);
      btn.__pbOpt = 1;
      old.parentNode.replaceChild(btn, old);
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-ar-del");
        if (!id) return;
        var snapshot = items().slice();
        setItems(items().filter(function (x) { return String(x.id) !== String(id); }));
        repaint();
        Promise.resolve().then(function () { return origFeatJob.call(window, "ar_remove", { id: id }); }).then(function (r) {
          if (!r || !r.ok) { setItems(snapshot); repaint(); toast(errMsg(r && r.error), true); }
        }).catch(function () { setItems(snapshot); repaint(); toast(errMsg("network"), true); });
      });
    });
  }

  // حقن file/del في أي طلب ar_add يصير من الصفحة
  var origFeatJob = window.featJob;
  if (typeof origFeatJob === "function") {
    window.featJob = function (kind, payload) {
      try {
        if (kind === "ar_add" && payload && typeof payload === "object") {
          // القيمة تنقرأ وقت الضغط، وقبل ما ينمسح النموذج — ما نقرأها من الصفحة بعد المسح
          if (typeof payload.del !== "boolean") {
            var d = document.getElementById("arDel");
            payload.del = d ? !!d.checked : false;
          } else {
            payload.del = !!payload.del;
          }
        }
      } catch (e) {}
      var pr = origFeatJob.call(this, kind, payload);
      try {
        if (pr && typeof pr.then === "function") {
          return pr.then(function (r) {
            try {
              if (kind === "ar_list" && r && r.ok && r.result && Array.isArray(r.result.items)) {
                r.result.items = r.result.items.map(applyRecent);
                S.ar = S.ar || {}; S.ar.items = r.result.items;
              }
            } catch (e) {}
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
      try { setTimeout(function () { bindForm(); paintRows(); }, 60); } catch (e) {}
      return r;
    };
  }
})();
