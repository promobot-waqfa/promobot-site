/* PromoBot patch33 — الحماية من التخريب (anti-nuke)
   يضيف لصفحة «الحماية» كرت إعدادات anti-nuke + زر استرجاع آخر نسخة قبل التخريب.
   ---------------------------------------------------------------------------------------------
   مفاتيح البوت الحقيقية (setFeatures يرفض أي مفتاح غير معروف):
     antiNuke = { on, log, maxBans, maxDeletes, raidJoins }
   الصفحة تدمج المفاتيح الموجودة قبل الحفظ (Object.assign) فلا تمسح raidJoins أو غيره.
   زر الاسترجاع يمشي داخل نفس مسار feat_save بباتش مستقل:
     patch = { antiNuke: { action: "restore" } }
   يحتاج البوت يقبل action:"restore" داخل antiNuke (طلب منفصل، مو مفتاح جديد). إذا رفضه،
   الصفحة تعرض سطراً هادئاً «البوت ما قدر ينفّذ الاسترجاع» بدون أكواد تشخيص.
   الحماية صفحة بريميوم أصلاً: الكرت يظهر فقط في النسخة المفتوحة، والبريميوم غير المشترك يشوف قفل الصفحة.
*/
(function () {
  if (window.__pbAntiNuke33) return;
  window.__pbAntiNuke33 = 1;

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
  function an() {
    try { var c = ((S.feat || {}).settings || {}).antiNuke; return (c && typeof c === "object") ? c : {}; } catch (e) { return {}; }
  }
  function num(id, dflt) {
    var el = document.getElementById(id);
    var v = el ? Number(String(el.value || "").replace(/[^\d.-]/g, "")) : NaN;
    return Number.isFinite(v) ? v : dflt;
  }
  function chOpts(sel) {
    var list = (((S.prot || {}).channels) || []).filter(function (c) { return [0, 5, 15].includes(Number(c.type)); });
    var cur = String(sel || "");
    var out = '<option value="">' + T("بدون قناة", "No channel") + "</option>";
    out += list.map(function (c) {
      return '<option value="' + c.id + '"' + (cur === String(c.id) ? " selected" : "") + "># " + esc(c.name) + "</option>";
    }).join("");
    if (cur && !list.some(function (c) { return String(c.id) === cur; })) {
      out += '<option value="' + cur + '" selected># ' + esc(cur) + "</option>";
    }
    return out;
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';

  function sectionHTML() {
    var a = an();
    var on = a.on === undefined ? false : !!a.on;
    var maxBans = a.maxBans === undefined ? 3 : Number(a.maxBans || 0);
    var maxDeletes = a.maxDeletes === undefined ? 5 : Number(a.maxDeletes || 0);
    return '' +
      '<section class="card pad fade" id="secAntiNuke" style="margin-bottom:10px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:15px">' + T("الحماية من التخريب", "Anti-nuke") + "</b>" +
      '<span class="tag ' + (on ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (on ? T("مفعّل", "On") : T("متوقف", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("يوقف العضو اللي يحذف أو يحظر بسرعة، وينبّهك في القناة المحددة.", "Stops a member who bans or deletes in bursts, and alerts the channel you pick.") + "</div>" +

      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="anOn" ' + (on ? "checked" : "") + "> " + T("تشغيل", "On") + "</label>" +
      '<div style="flex:2;min-width:170px"><label class="lbl">' + T("قناة التنبيه", "Alert channel") + "</label>" +
      '<select class="inp" id="anLog">' + chOpts(a.log) + "</select></div>" +
      "</div>" +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="flex:1;min-width:120px"><label class="lbl">' + T("أقصى حظرات", "Max bans") + "</label>" +
      '<input class="inp" id="anMaxBans" type="number" min="0" max="100" value="' + maxBans + '"></div>' +
      '<div style="flex:1;min-width:120px"><label class="lbl">' + T("أقصى حذف رسائل", "Max deletes") + "</label>" +
      '<input class="inp" id="anMaxDeletes" type="number" min="0" max="500" value="' + maxDeletes + '"></div>' +
      '<div style="flex:1;min-width:140px;font-size:11px;color:var(--muted);line-height:1.8;padding-bottom:8px">' +
      T("صفر = بلا حد لهذا النوع.", "Zero means no limit for that action.") + "</div>" +
      "</div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="anSave">' + T("حفظ إعدادات الحماية", "Save anti-nuke settings") + "</button>" +
      '<button class="btn btn-ghost" type="button" id="anRestore">' + T("استرجاع آخر نسخة", "Restore last snapshot") + "</button>" +
      '<span id="anState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      '<div style="font-size:11px;color:var(--muted);margin-top:8px;line-height:1.8">' +
      T("الاسترجاع يرجّع الرتب والقنوات اللي تغيّرت وقت التخريب. يحتاج البوت يكون مشغّل في السيرفر.",
        "Restore puts back the roles and channels that changed during the attack. The bot must be online in the server.") + "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("anState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  async function send(patch, okMsg) {
    var g = gid();
    if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return null; }
    var r = await api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) });
    if (!r.ok || (r.data && r.data.error)) {
      setState(T("ما قدرنا نحفظ — تأكد إن عندك صلاحية إدارة السيرفر.", "Could not save — check your manage-server permission."), true);
      return null;
    }
    setState(okMsg || T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));
    var job = null;
    if (r.data && r.data.id && typeof waitJob === "function") { try { job = await waitJob(r.data.id, 20000); } catch (e) {} }
    if (job && job.status === "failed") {
      setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
    } else if (job && job.status === "done") {
      setState(T("تم التطبيق على السيرفر.", "Applied on the server."));
    }
    return job;
  }

  function bind() {
    var save = document.getElementById("anSave");
    if (save && !save.__pbBound) {
      save.__pbBound = 1;
      save.addEventListener("click", async function () {
        var base = an();
        var patch = {
          antiNuke: Object.assign({}, base, {
            on: !!(document.getElementById("anOn") || {}).checked,
            log: (document.getElementById("anLog") || {}).value || "",
            maxBans: Math.max(0, Math.min(100, num("anMaxBans", 3))),
            maxDeletes: Math.max(0, Math.min(500, num("anMaxDeletes", 5)))
          })
        };
        save.disabled = true;
        var old = save.textContent;
        save.textContent = T("جارٍ الحفظ…", "Saving…");
        setState("");
        try {
          var job = await send(patch);
          if (job) {
            try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, patch); } catch (e) {}
            try { await loadFeat(); } catch (e) {}
          }
        } catch (e) {
          setState(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
        }
        save.disabled = false; save.textContent = old;
      });
    }
    var rest = document.getElementById("anRestore");
    if (rest && !rest.__pbBound) {
      rest.__pbBound = 1;
      rest.addEventListener("click", async function () {
        rest.disabled = true;
        var old = rest.textContent;
        rest.textContent = T("جارٍ الاسترجاع…", "Restoring…");
        setState("");
        try {
          var job = await send({ antiNuke: { action: "restore" } }, T("وصل طلب الاسترجاع للبوت.", "Restore request sent to the bot."));
          if (!job) setState(T("البوت ما قدر ينفّذ الاسترجاع الآن.", "The bot could not run the restore now."), true);
        } catch (e) {
          setState(T("تعذّر الاتصال — جرّب مرة ثانية.", "Connection failed — try again."), true);
        }
        rest.disabled = false; rest.textContent = old;
      });
    }
  }

  var origView = window.viewProtection;
  if (typeof origView === "function") {
    window.viewProtection = function () {
      var out = origView.apply(this, arguments);
      try {
        // الكرت يظهر فقط في النسخة المفتوحة (فيها إعدادات anti-hacks)، مو في شاشة القفل
        if (typeof out === "string" && out.indexOf('id="ah_action"') >= 0 && out.indexOf('id="secAntiNuke"') < 0) {
          out = out + sectionHTML();
          setTimeout(function () { try { bind(); } catch (e) {} }, 60);
        }
      } catch (e) {}
      return out;
    };
  }
})();
