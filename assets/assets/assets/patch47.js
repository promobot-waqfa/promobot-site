/* PromoBot patch47 — تنبيه «العرض المباشر قديم من …»
   ---------------------------------------------------------------------------------------------
   المشكلة: الموقع يقرأ الإعدادات من مرآة (feat_settings) يكتبها البوت بعد ما ياخذ الأمر.
   لو تأخّر البوت، الصفحة تعرض نسخة قديمة وتخلي الحفظ يبيّن كأنه ضاع — والمستخدم ما عنده
   طريقة يعرف إن اللي يشوفه أقدم من اللي حفظه.
   الحل: نراقب آخر حفظ أرسلناه، ونقارنه باللي رجع من المرآة. لو ما وصل نقول له بالعربي
   من أي وقت والعرض قديم، ونعطيه زر تحديث. أول ما يوصل، التنبيه يختفي لحاله.
   ملاحظة: هذا كله من نفس الصفحة — ما نغيّر أي مفتاح إعداد ولا نكتب شي للسيرفر.
*/
(function () {
  if (window.__pbStale47) return;
  window.__pbStale47 = 1;

  var LS = "pbStale47.v1";
  var MAX_AGE = 6 * 60 * 60 * 1000; // بعد 6 ساعات ما عاد يفيد التنبيه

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

  function num(n) {
    var s = String(n);
    if (EN()) return s;
    return s.replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; });
  }
  function fmtTime(ts) {
    try {
      return new Date(ts).toLocaleTimeString(EN() ? "en-US" : "ar-OM", { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      var d = new Date(ts);
      return d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2);
    }
  }
  function ageText(ms) {
    var m = Math.floor(ms / 60000);
    if (m < 1) return T("قبل لحظات", "moments ago");
    if (m < 60) {
      if (EN()) return m + (m === 1 ? " min ago" : " min ago");
      if (m === 1) return "قبل دقيقة";
      if (m === 2) return "قبل دقيقتين";
      return "قبل " + num(m) + (m <= 10 ? " دقايق" : " دقيقة");
    }
    var h = Math.floor(m / 60);
    if (h < 24) {
      if (EN()) return h + " h ago";
      if (h === 1) return "قبل ساعة";
      if (h === 2) return "قبل ساعتين";
      return "قبل " + num(h) + (h <= 10 ? " ساعات" : " ساعة");
    }
    var d = Math.floor(h / 24);
    if (EN()) return d + " d ago";
    if (d === 1) return "قبل يوم";
    if (d === 2) return "قبل يومين";
    return "قبل " + num(d) + (d <= 10 ? " أيام" : " يوم");
  }

  function load() {
    try { var v = localStorage.getItem(LS); return v ? JSON.parse(v) : null; } catch (e) { return null; }
  }
  function put(rec) {
    try { if (rec) localStorage.setItem(LS, JSON.stringify(rec)); else localStorage.removeItem(LS); } catch (e) {}
  }

  // مقارنة شكلية: كل مفتاح في الباتش لازم يكون موجود ومطابق في اللي رجع من المرآة
  function norm(v) {
    if (v === null || typeof v !== "object") return JSON.stringify(v);
    if (Array.isArray(v)) return "[" + v.map(norm).join(",") + "]";
    var k = Object.keys(v).sort();
    return "{" + k.map(function (x) { return JSON.stringify(x) + ":" + norm(v[x]); }).join(",") + "}";
  }
  function reflected(patch, st) {
    if (!patch || typeof patch !== "object") return true;
    if (!st || typeof st !== "object") return false;
    for (var k in patch) {
      if (!Object.prototype.hasOwnProperty.call(patch, k)) continue;
      if (!(k in st)) return false;
      if (norm(st[k]) !== norm(patch[k])) return false;
    }
    return true;
  }

  function staleRecord() {
    var rec = load();
    if (!rec || !rec.at || !rec.patch) return null;
    if (String(rec.gid || "") !== gid()) return null;
    if (Date.now() - Number(rec.at) > MAX_AGE) { put(null); return null; }
    var st = settings();
    if (!st || !Object.keys(st).length) return null;
    if (reflected(rec.patch, st)) { put(null); return null; }
    return rec;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></svg>';

  function bannerHTML(rec) {
    var when = fmtTime(rec.at);
    var age = ageText(Date.now() - Number(rec.at));
    return '' +
      '<section class="card pad" id="secStale" style="margin-bottom:12px;border-color:rgba(0,255,94,.38)">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon);display:flex">' + ICON + "</span>" +
      '<b style="font-size:13.5px;color:var(--neon)">' +
      T("العرض المباشر قديم من " + when, "Live view is behind since " + when) +
      "</b>" +
      '<button class="btn btn-ghost sm" type="button" id="staleRefresh" style="width:auto;margin-inline-start:auto">' +
      T("تحديث الآن", "Refresh now") +
      "</button>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("آخر حفظ لك " + age + " لسه ما وصل للمرآة، فاللي تشوفه هنا ممكن يكون أقدم من اللي حفظته. البوت يطبّقه خلال لحظات عادةً.",
        "Your last save (" + age + ") has not reached the mirror yet, so what you see here may be older than what you saved. The bot usually applies it within moments.") +
      "</div>" +
      '<div id="staleNote" style="font-size:11.5px;color:var(--muted);margin-top:4px"></div>' +
      "</section>";
  }

  function refresh() {
    var g = gid();
    if (!g || typeof window.api !== "function") return;
    var b = document.getElementById("staleRefresh");
    if (b) { b.disabled = true; b.textContent = T("جاري التحديث…", "Refreshing…"); }
    var note = document.getElementById("staleNote");
    api("/api/feat/settings?guild=" + encodeURIComponent(g)).then(function (r) {
      var st = r && r.ok && r.data && r.data.settings;
      if (st && typeof st === "object") { try { S.feat = { settings: st }; } catch (e) {} }
      var rec = load();
      if (rec && st && reflected(rec.patch, st)) { put(null); }
      var v = document.getElementById("view");
      if (v && typeof window.viewFeat === "function") {
        v.innerHTML = window.viewFeat();
        if (typeof window.bindFeat === "function") window.bindFeat();
        var again = document.getElementById("staleNote");
        if (again && load()) again.textContent = T("المرآة ما زالت قديمة — البوت يمكن ما طبّق الأمر بعد.", "The mirror is still behind — the bot may not have applied it yet.");
        return;
      }
      if (note) note.textContent = T("المرآة ما زالت قديمة — البوت يمكن ما طبّق الأمر بعد.", "The mirror is still behind — the bot may not have applied it yet.");
    }).catch(function () {
      if (note) note.textContent = T("ما قدرنا نحدّث — جرّب بعد شوي.", "Could not refresh — try again shortly.");
    }).then(function () {
      var bb = document.getElementById("staleRefresh");
      if (bb) { bb.disabled = false; bb.textContent = T("تحديث الآن", "Refresh now"); }
    });
  }

  function bind() {
    var b = document.getElementById("staleRefresh");
    if (!b || b.__pbBound) return;
    b.__pbBound = 1;
    b.addEventListener("click", refresh);
  }

  function banner() {
    var rec = staleRecord();
    return rec ? bannerHTML(rec) : "";
  }

  // نراقب الحفظ وقراءة الإعدادات من نفس دالة api اللي يستخدمها الموقع
  var origApi = window.api;
  if (typeof origApi === "function" && !origApi.__pb47) {
    var wrapped = function (path, opts) {
      var p = String(path || "");
      var pr = origApi.apply(this, arguments);
      try {
        if (p.indexOf("/api/feat/save") === 0 && opts && String(opts.method || "").toUpperCase() === "POST") {
          var body = {};
          try { body = JSON.parse(opts.body || "{}"); } catch (e) {}
          Promise.resolve(pr).then(function (r) {
            if (r && r.ok && r.data && !r.data.error && body && body.patch && body.guild) {
              put({ gid: String(body.guild), at: Date.now(), patch: body.patch, jobId: (r.data.id || null) });
            }
          }).catch(function () {});
        }
        if (p.indexOf("/api/feat/settings") === 0) {
          Promise.resolve(pr).then(function (r) {
            var st = r && r.data && r.data.settings;
            var rec = load();
            if (rec && st && reflected(rec.patch, st)) put(null);
          }).catch(function () {});
        }
        if (p.indexOf("/api/job/") === 0 || p.indexOf("/api/admin/jobs") === 0) {
          Promise.resolve(pr).then(function (r) {
            var rec = load();
            if (!rec || !rec.jobId) return;
            var d = (r && r.data) || {};
            var row = d.job || (Array.isArray(d.jobs) ? d.jobs.filter(function (x) { return x && String(x.id) === String(rec.jobId); })[0] : null);
            if (row && String(row.status) === "failed") put(null); // الأمر فشل — patch45/44 يوضّحون السبب
          }).catch(function () {});
        }
      } catch (e) {}
      return pr;
    };
    wrapped.__pb47 = 1;
    window.api = wrapped;
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try {
        if (typeof out === "string" && out.indexOf('id="secStale"') < 0) {
          var html = banner();
          if (html) {
            var i = out.indexOf('<section class="card');
            if (i > 0) { out = out.slice(0, i) + html + out.slice(i); setTimeout(function () { try { bind(); } catch (e) {} }, 60); }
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
