/* PromoBot patch32 — عمق الدعوات (invites depth)
   يضيف لصفحة «المميزات» قسم الدعوات المتقدم: حد الدعوة الوهمية، تنبيه الريد، وإحصائيات النمو.
   ---------------------------------------------------------------------------------------------
   عقد البيانات مع البوت (كله داخل feat_settings.inviteDepth — مفتاح مستقل عن invites حتى لا يمسحه
   زر الحفظ الأصلي في الصفحة، لأن ذاك يعيد بناء invites كاملاً):
     inviteDepth = {
       fakeDays: 7,            // عمر حساب أقل من هذا = دعوة وهمية (0 = تعطيل الفحص)
       raidCount: 10,          // عدد الدخولات
       raidWindowMin: 2,       // خلال كم دقيقة
       raidChannel: "123",     // قناة التنبيه (اختياري)
       stats: {                // يرسلها البوت في نفس الـmirror (feat_sync)
         updatedAt: 1700000000000,
         joins:  {d1: 12, d7: 88, d30: 240},
         leaves: {d1: 3,  d7: 20, d30: 61},
         net:    {d1: 9,  d7: 68, d30: 179},
         top: [{id:"123", name:"name", joins:24, fake:2, left:5}]   // أعلى 5
       }
     }
   البوت يقرأ fakeDays/raidCount/raidWindowMin/raidChannel من نفس المفتاح عند تطبيق job نوعه feat_save.
*/
(function () {
  if (window.__pbInvites32) return;
  window.__pbInvites32 = 1;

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
  function settings() { try { return ((S.feat || {}).settings || {}); } catch (e) { return {}; } }
  function cfg() { var c = settings().inviteDepth; return (c && typeof c === "object") ? c : {}; }
  function n(v) { try { return Number(v || 0).toLocaleString("en-US"); } catch (e) { return String(v || 0); } }
  function num(id, dflt) {
    var el = document.getElementById(id);
    var v = el ? Number(String(el.value || "").replace(/[^\d.-]/g, "")) : NaN;
    return Number.isFinite(v) ? v : dflt;
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var cur = String(sel || "");
    var out = '<option value="">' + T("بدون تنبيه", "No alert") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (cur === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (cur && !list.some(function (c) { return String(c.id) === cur; })) {
      out += '<option value="' + cur + '" selected># ' + esc(cur) + "</option>";
    }
    return out;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg>';

  function statTile(label, val, tone) {
    return '<div style="flex:1;min-width:86px;border:1px solid var(--line);border-radius:10px;padding:9px 10px;background:rgba(0,0,0,.25)">' +
      '<div style="font-size:10.5px;color:var(--muted)">' + esc(label) + "</div>" +
      '<div style="font-size:16px;font-weight:800;margin-top:3px;color:' + (tone || "var(--text)") + '">' + esc(val) + "</div></div>";
  }

  function statsHTML() {
    var s = cfg().stats;
    if (!s || typeof s !== "object") {
      return '<div style="font-size:11.5px;color:var(--muted);margin-top:10px;line-height:1.9">' +
        T("ما وصلت إحصائيات من البوت بعد. تظهر هنا تلقائياً بعد أول تحديث يرسله البوت.",
          "No stats from the bot yet. They appear here after the bot's first sync.") + "</div>";
    }
    var j = s.joins || {}, l = s.leaves || {}, nt = s.net || {};
    var out = '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' +
      statTile(T("دخول اليوم", "Joins today"), n(j.d1)) +
      statTile(T("دخول 7 أيام", "Joins 7d"), n(j.d7)) +
      statTile(T("دخول 30 يوم", "Joins 30d"), n(j.d30)) +
      statTile(T("خروج 7 أيام", "Leaves 7d"), n(l.d7), "#ff9b9b") +
      statTile(T("الصافي 7 أيام", "Net 7d"), n(nt.d7), "var(--neon)") +
      "</div>";
    var top = Array.isArray(s.top) ? s.top.slice(0, 5) : [];
    if (top.length) {
      out += '<div style="margin-top:12px"><div class="lbl">' + T("أعلى الداعين", "Top inviters") + "</div>" +
        '<div style="margin-top:6px">' + top.map(function (r, i) {
          return '<div style="display:flex;align-items:center;gap:8px;padding:7px 9px;border:1px solid var(--line);border-radius:9px;margin-bottom:5px;font-size:12px">' +
            '<span style="color:var(--muted);width:16px">' + (i + 1) + "</span>" +
            '<b style="flex:1;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(r.name || r.id || "—") + "</b>" +
            '<span style="color:var(--muted);font-size:11px">' + T("وهمية", "fake") + " " + n(r.fake) + "</span>" +
            '<span style="color:var(--muted);font-size:11px">' + T("خروج", "left") + " " + n(r.left) + "</span>" +
            '<em style="font-style:normal;color:var(--neon);font-weight:700">' + n(r.joins) + "</em></div>";
        }).join("") + "</div></div>";
    }
    if (s.updatedAt) {
      var d = new Date(Number(s.updatedAt));
      out += '<div style="font-size:10.5px;color:var(--muted);margin-top:8px">' +
        T("آخر تحديث", "Updated") + ": " + esc(d.toLocaleString(EN() ? "en-GB" : "ar-EG")) + "</div>";
    }
    return out;
  }

  function sectionHTML() {
    var c = cfg();
    var fakeDays = c.fakeDays === undefined ? 7 : Number(c.fakeDays || 0);
    var raidCount = c.raidCount === undefined ? 10 : Number(c.raidCount || 0);
    var raidWin = c.raidWindowMin === undefined ? 2 : Number(c.raidWindowMin || 0);
    return '' +
      '<section class="card pad" id="secInvDepth" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("الدعوات — إعدادات متقدمة", "Invites — advanced") + "</b>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("يميّز الدعوات الحقيقية من الوهمية حسب عمر الحساب، وينبّهك إذا صار دخول جماعي مفاجئ.",
        "Separates real invites from fakes by account age, and alerts you on sudden join spikes.") + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="flex:1;min-width:150px"><label class="lbl">' + T("عمر الحساب أقل من (يوم) = وهمية", "Account age under (days) = fake") + "</label>" +
      '<input class="inp" id="ivdFakeDays" type="number" min="0" max="365" value="' + fakeDays + '"></div>' +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("قناة تنبيه الريد", "Raid alert channel") + "</label>" +
      '<select class="inp" id="ivdRaidCh">' + chOpts(c.raidChannel) + "</select></div>" +
      "</div>" +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="flex:1;min-width:120px"><label class="lbl">' + T("عدد الدخولات", "Joins") + "</label>" +
      '<input class="inp" id="ivdRaidCount" type="number" min="0" max="500" value="' + raidCount + '"></div>' +
      '<div style="flex:1;min-width:120px"><label class="lbl">' + T("خلال (دقيقة)", "Within (minutes)") + "</label>" +
      '<input class="inp" id="ivdRaidWin" type="number" min="1" max="60" value="' + raidWin + '"></div>' +
      '<div style="flex:1;min-width:130px;font-size:11px;color:var(--muted);line-height:1.8;padding-bottom:8px">' +
      T("صفر في عدد الدخولات = تنبيه الريد متوقف.", "Zero joins turns the raid alert off.") + "</div>" +
      "</div>" +

      '<div id="ivdStats">' + statsHTML() + "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="ivdSave">' + T("حفظ إعدادات الدعوات", "Save invite settings") + "</button>" +
      '<span id="ivdState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function inject(html) {
    if (!html || typeof html !== "string") return html;
    if (html.indexOf('id="secInvDepth"') >= 0) return html;
    var marker = '<section class="card pad" id="secCt"';
    var i = html.indexOf(marker);
    if (i < 0) return html;
    return html.slice(0, i) + sectionHTML() + html.slice(i);
  }

  function setState(msg, err) {
    var el = document.getElementById("ivdState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function paintStats() {
    var box = document.getElementById("ivdStats");
    if (box) box.innerHTML = statsHTML();
  }

  function bind() {
    var btn = document.getElementById("ivdSave");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", async function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var base = cfg();
      var next = Object.assign({}, base, {
        fakeDays: Math.max(0, Math.min(365, num("ivdFakeDays", 7))),
        raidCount: Math.max(0, Math.min(500, num("ivdRaidCount", 10))),
        raidWindowMin: Math.max(1, Math.min(60, num("ivdRaidWin", 2))),
        raidChannel: (document.getElementById("ivdRaidCh") || {}).value || ""
      });
      btn.disabled = true;
      var old = btn.textContent;
      btn.textContent = T("جارٍ الحفظ…", "Saving…");
      setState("");
      try {
        var r = await api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: { inviteDepth: next } }) });
        if (!r.ok || (r.data && r.data.error)) {
          setState(T("ما قدرنا نحفظ — تأكد إن عندك صلاحية إدارة السيرفر.", "Could not save — check your manage-server permission."), true);
          btn.disabled = false; btn.textContent = old; return;
        }
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, { inviteDepth: next }); } catch (e) {}
        setState(T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));
        var job = null;
        if (r.data && r.data.id && typeof waitJob === "function") { try { job = await waitJob(r.data.id, 20000); } catch (e) {} }
        if (job && job.status === "failed") {
          setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب تحفظ مرة ثانية بعد شوي.", "The bot got the job but could not apply it. Try saving again shortly."), true);
        } else if (job && job.status === "done") {
          setState(T("تم التطبيق على السيرفر.", "Applied on the server."));
        }
        try { await loadFeat(); paintStats(); } catch (e) {}
      } catch (e) {
        setState(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
      }
      btn.disabled = false; btn.textContent = old;
    });
  }

  var origView = window.viewFeat;
  if (typeof origView === "function") {
    window.viewFeat = function () {
      var out = origView.apply(this, arguments);
      try { return inject(out); } catch (e) { return out; }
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
