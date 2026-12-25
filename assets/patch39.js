/* PromoBot patch39 — تخصيص هوية البوت (branding)
   كرت في صفحة المميزات: اسم البوت وصورته. التغيير يشمل البوت كله في كل السيرفرات، والكرت يقولها بصراحة.
   ---------------------------------------------------------------------------------------------
   العقد: { branding: { action: "set", name, avatar } } داخل باتش feat_save.
   الاسم الحالي يُقرأ من /api/public (stats.tag). الصورة ما لها مصدر قراءة، فالحقل يبدأ فاضي
   والكرت يعرض اللي رجّعه البوت بعد الحفظ إن رجّع شي. البوت هو اللي يفرض شرط المالك.
*/
(function () {
  if (window.__pbBrand39) return;
  window.__pbBrand39 = 1;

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
  function isHttps(u) { return /^https:\/\/\S+$/i.test(String(u || "").trim()); }
  function currentTag() {
    try { return String((((S.pub || {}).stats) || {}).tag || ""); } catch (e) { return ""; }
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';

  function sectionHTML() {
    var tag = currentTag();
    return '' +
      '<section class="card pad" id="secBrand" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("اسم وصورة البوت", "Bot name and avatar") + "</b>" +
      "</div>" +
      '<div style="margin-top:10px;border:1px solid rgba(255,211,92,.35);background:rgba(255,211,92,.06);border-radius:10px;padding:10px 12px;font-size:11.5px;color:#ffd35c;line-height:1.9">' +
      T("تنبيه: هذا التغيير يطبّق على البوت كله في كل السيرفرات، مو على هذا السيرفر بس.",
        "Heads up: this changes the bot everywhere, in every server, not just this one.") + "</div>" +
      (tag ? '<div style="font-size:12px;color:var(--muted);margin-top:10px">' + T("الاسم الحالي", "Current name") + ": <b style=\"color:var(--text)\">" + esc(tag) + "</b></div>" : "") +
      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">' +
      '<div style="flex:1;min-width:170px"><label class="lbl">' + T("الاسم الجديد", "New name") + "</label>" +
      '<input class="inp" id="brName" maxlength="32" placeholder="' + esc(tag || "PromoBot") + '"></div>' +
      '<div style="flex:2;min-width:200px"><label class="lbl">' + T("رابط الصورة (https)", "Avatar link (https)") + "</label>" +
      '<input class="inp" id="brAvatar" maxlength="400" placeholder="https://...">' +
      '<div style="font-size:10.5px;color:var(--muted);margin-top:4px">' + T("اتركه فاضي إذا ما تبي تغيّر الصورة.", "Leave empty to keep the current avatar.") + "</div></div>" +
      "</div>" +
      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="brSave">' + T("تطبيق على البوت", "Apply to the bot") + "</button>" +
      '<span id="brState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("brState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }

  function bind() {
    var btn = document.getElementById("brSave");
    if (!btn || btn.__pbBound) return;
    btn.__pbBound = 1;
    btn.addEventListener("click", async function () {
      var g = gid();
      if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
      var name = String((document.getElementById("brName") || {}).value || "").trim();
      var avatar = String((document.getElementById("brAvatar") || {}).value || "").trim();
      if (!name && !avatar) { toast(T("اكتب اسم أو حط رابط صورة", "Enter a name or an avatar link"), true); return; }
      if (avatar && !isHttps(avatar)) { toast(T("رابط الصورة لازم يبدأ بـ https://", "The avatar link must start with https://"), true); return; }
      var body = { action: "set" };
      if (name) body.name = name;
      if (avatar) body.avatar = avatar;
      btn.disabled = true;
      var old = btn.textContent;
      btn.textContent = T("جارٍ التطبيق…", "Applying…");
      setState("");
      try {
        var r = await api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: { branding: body } }) });
        if (!r.ok || (r.data && r.data.error)) {
          setState(T("ما قدرنا نطبّق التغيير — يمكن حسابك مو مالك البوت.", "Could not apply — your account may not be the bot owner."), true);
          btn.disabled = false; btn.textContent = old; return;
        }
        var job = null;
        if (r.data && r.data.id && typeof waitJob === "function") { try { job = await waitJob(r.data.id, 25000); } catch (e) {} }
        if (!job) setState(T("البوت ما رد بالوقت المتوقع. جرّب مرة ثانية.", "The bot did not answer in time. Try again."), true);
        else if (job.status === "failed") setState(T("البوت رفض التغيير.", "The bot refused the change."), true);
        else {
          var res = job.result || {};
          var now = String(res.name || res.tag || name || "");
          setState(now ? (T("صار الاسم: ", "Name is now: ") + esc(now)) : T("تطبّق التغيير على البوت.", "The change was applied to the bot."));
        }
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
      try {
        if (typeof out === "string" && out.indexOf('id="secCt"') >= 0 && out.indexOf('id="secBrand"') < 0) {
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
