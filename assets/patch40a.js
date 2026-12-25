/* PromoBot patch40 — قاعدة معرفة المساعد (knowledge file)
   كرت في صفحة المميزات: نص يعتمد عليه المساعد في ردوده، مع مفتاح تشغيل وحد 8000 حرف.
   ---------------------------------------------------------------------------------------------
   العقد: aiAssistant.knowledge = { text, updatedAt, enabled } داخل مفتاح aiAssistant الذي يملكه البوت.
   الحد 8000 حرف. البوت يرفض الزيادة ويرجّع العدد — فنعرض العدد ولا نقصّ النص من عندنا أبداً.
   الدمج قبل الحفظ يحافظ على on/guildId/allowManagers/dailyBudget، ونشيل العدّادات المحسوبة
   (used/day) لأنها تُحسب عند القراءة ولا ترجع في الحفظ.
   ملفات PDF و DOCX غير مدعومة — مكتوب على الصفحة بصراحة. المدعوم: نص ملصوق أو ملف .txt/.md.
*/
(function () {
  if (window.__pbKnow40) return;
  window.__pbKnow40 = 1;
  var CAP = 8000;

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
  function ai() {
    try { var c = ((S.feat || {}).settings || {}).aiAssistant; return (c && typeof c === "object") ? c : {}; } catch (e) { return {}; }
  }
  function know() {
    var k = ai().knowledge;
    return (k && typeof k === "object") ? k : { text: "", enabled: false, updatedAt: 0 };
  }
  function fmtDate(ms) {
    var v = Number(ms || 0);
    if (!v) return "—";
    try { return new Date(v).toLocaleString(EN() ? "en-GB" : "ar-EG"); } catch (e) { return "—"; }
  }

  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';

  function sectionHTML() {
    var k = know();
    var text = String(k.text || "");
    return '' +
      '<section class="card pad" id="secKnow" style="margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span style="color:var(--neon)">' + ICON + "</span>" +
      '<b style="font-size:14px">' + T("قاعدة معرفة المساعد", "Assistant knowledge") + "</b>" +
      '<span class="tag ' + (k.enabled ? "bot" : "muted") + '" style="margin-inline-start:auto">' + (k.enabled ? T("مستخدمة", "In use") : T("موقوفة", "Off")) + "</span>" +
      "</div>" +
      '<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">' +
      T("اكتب هنا المعلومات اللي تبي المساعد يجاوب منها بس — الأسعار، الأوقات، القوانين، أي شي يخص سيرفرك.",
        "Put the facts the assistant should answer from — prices, hours, rules, anything about your server.") + "</div>" +

      '<div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="knOn" ' + (k.enabled ? "checked" : "") + "> " + T("استخدم القاعدة في الردود", "Use this knowledge") + "</label>" +
      '<label class="btn btn-ghost sm" style="cursor:pointer;width:auto">' + T("ارفع ملف .txt أو .md", "Load a .txt or .md file") +
      '<input type="file" id="knFile" accept=".txt,.md,text/plain,text/markdown" style="display:none"></label>' +
      '<span style="font-size:10.5px;color:var(--muted)">' + T("ملفات PDF و DOCX غير مدعومة حالياً.", "PDF and DOCX are not supported yet.") + "</span>" +
      "</div>" +

      '<div style="margin-top:10px"><textarea class="inp" id="knText" rows="8" maxlength="' + CAP + '" placeholder="' + esc(T("مثال: البريميوم ٣٠ يوم بـ ١٧٩٩ دايموند. الدعم يفتح ٤ العصر.", "Example: Premium is 1799 diamonds for 30 days.")) + '" style="resize:vertical;line-height:1.9">' + esc(text) + "</textarea>" +
      '<div style="display:flex;justify-content:space-between;gap:8px;margin-top:5px;font-size:10.5px;color:var(--muted)">' +
      '<span id="knCount">' + text.length + " / " + CAP + "</span>" +
      '<span>' + T("آخر تحديث", "Updated") + ": " + esc(fmtDate(k.updatedAt)) + "</span>" +
      "</div></div>" +

      '<div class="tk-actions" style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:12px">' +
      '<button class="btn btn-primary" type="button" id="knSave">' + T("حفظ القاعدة", "Save knowledge") + "</button>" +
      '<span id="knState" style="font-size:11.5px;color:var(--muted)"></span>' +
      "</div>" +
      "</section>";
  }

  function setState(msg, err) {
    var el = document.getElementById("knState");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = err ? "#ff9b9b" : "var(--muted)";
  }
  function paintCount() {
    var t = document.getElementById("knText");
    var c = document.getElementById("knCount");
    if (t && c) c.textContent = String(t.value.length) + " / " + CAP;
  }

  function bind() {
    var ta = document.getElementById("knText");
    if (ta && !ta.__pbBound) { ta.__pbBound = 1; ta.addEventListener("input", paintCount); }
    var fi = document.getElementById("knFile");
    if (fi && !fi.__pbBound) {
      fi.__pbBound = 1;
      fi.addEventListener("change", function () {
        var f = fi.files && fi.files[0];
        if (!f) return;
        if (!/\.(txt|md)$/i.test(f.name || "")) { toast(T("المدعوم .txt أو .md فقط", "Only .txt or .md"), true); return; }
        var fr = new FileReader();
        fr.onload = function () {
          var v = String(fr.result || "");
          if (v.length > CAP) {
            setState(T("الملف أطول من الحد (" + v.length + " حرف). اختصر النص قبل الحفظ.", "The file is over the limit (" + v.length + " chars). Shorten it before saving."), true);
            v = v.slice(0, CAP);
          }
          var t = document.getElementById("knText");
          if (t) { t.value = v; paintCount(); }
          setState(T("انقرأ الملف — راجع النص ثم احفظ.", "File loaded — review the text, then save."));
        };
        fr.readAsText(f);
      });
    }
    var btn = document.getElementById("knSave");
    if (btn && !btn.__pbBound) {
      btn.__pbBound = 1;
      btn.addEventListener("click", function () {
        var g = gid();
        if (!g) { toast(T("اختر سيرفر من «السيرفرات» أولاً", "Pick a server first"), true); return; }
        var text = String((document.getElementById("knText") || {}).value || "");
        if (text.length > CAP) {
          setState(T("النص " + text.length + " حرف، والحد " + CAP + ". اختصره بنفسك — ما نقصّه عنك.", "Text is " + text.length + " chars, limit is " + CAP + ". Please shorten it yourself — we never cut your text."), true);
          return;
        }
        var prev = know();
        var base = Object.assign({}, ai());
        delete base.used; delete base.day; // عدّادات محسوبة عند القراءة
        var patch = {
          aiAssistant: Object.assign({}, base, {
            knowledge: { text: text, enabled: !!(document.getElementById("knOn") || {}).checked, updatedAt: Date.now() }
          })
        };
        // ينطبق فوراً — الزر ما يتوقف
        try { S.feat = S.feat || {}; S.feat.settings = Object.assign({}, S.feat.settings || {}, patch); } catch (err) {}
        setState(T("انحفظ — البوت يطبّقه خلال لحظات.", "Saved — the bot applies it in a moment."));
        function revert(code) {
          try {
            var keep = Object.assign({}, ai(), { knowledge: prev });
            S.feat = S.feat || {};
            S.feat.settings = Object.assign({}, S.feat.settings || {}, { aiAssistant: keep });
          } catch (err) {}
          var e = String(code || "");
          if (/limit|length|cap|too_long|chars/i.test(e)) setState(T("رفض البوت الحفظ — النص أطول من الحد المسموح.", "The bot refused the save — the text is over the limit."), true);
          else setState((typeof window.pbErrMsg === "function") ? window.pbErrMsg(code) : T("ما قدرنا نحفظ — جرّب مرة ثانية.", "Could not save — try again."), true);
        }
        api("/api/feat/save", { method: "POST", body: JSON.stringify({ guild: g, patch: patch }) }).then(function (r) {
          if (!r || !r.ok || (r.data && r.data.error)) { revert(r && r.data && r.data.error); return; }
          if (!(r.data && r.data.id && typeof waitJob === "function")) return;
          return Promise.resolve(waitJob(r.data.id, 20000)).then(function (job) {
            if (job && job.status === "failed") setState(T("وصل الأمر للبوت لكن ما قدر يطبّقه. جرّب بعد شوي.", "The bot got the job but could not apply it. Try again shortly."), true);
            else if (job && job.status === "done") setState(T("تم التطبيق على السيرفر.", "Applied on the server."));
          }).catch(function () {});
        }).catch(function () { revert("network"); });
      });
    }
  }
  try { window.__pbKnow40 = { sectionHTML: sectionHTML, bind: bind }; } catch (e) {}
})();
