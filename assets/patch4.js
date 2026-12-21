/* PromoBot: stop fragment-by-fragment Arabic replacement; translate whole strings only. */
(function () {
  if (window.__pbPatch4) return;
  window.__pbPatch4 = true;
  try {
    var map = (typeof AR2EN !== "undefined" && AR2EN) ? AR2EN : null;
    if (!map) return;
    var extra = {
      "كل شي عن الاستمارات في مكان واحد: الإنشاء، الأسئلة، الشروط، القوالب، الردود، والتصدير.": "Everything about forms in one place: build, questions, conditions, templates, responses and export.",
      "السيرفر الحالي": "Current server",
      "تغيير السيرفر من «السيرفرات»": "Change the server from Servers",
      "الاختيار يتم من صفحة السيرفرات ثم «إدارة».": "Pick it on the Servers page, then Manage.",
      "حفظ هذا القسم": "Save this section",
      "حفظ التعديلات": "Save changes",
      "إعادة التعديلات": "Discard changes",
      "تغييرات غير محفوظة": "Unsaved changes",
      "الرصيد نفسه اللي يطلع لك بأوامر /diamonds و /daily داخل ديسكورد.": "The same balance you see from /diamonds and /daily in Discord.",
      "السيرفر": "Server",
      "الأسئلة": "Questions",
      "القوالب": "Templates",
      "الشروط": "Conditions",
      "الردود": "Responses",
      "التصدير": "Export"
    };
    for (var k in extra) { if (Object.prototype.hasOwnProperty.call(extra, k)) map[k] = extra[k]; }
    window.arToEn = function (str) {
      var s = String(str), t = s.trim();
      if (map[t] !== undefined) return s.replace(t, map[t]);
      var toks = s.split(/(\s+)/), ok = true;
      for (var i = 0; i < toks.length; i++) {
        var tk = toks[i];
        if (!tk.trim()) continue;
        if (/[\u0600-\u06FF]/.test(tk) && map[tk] === undefined) { ok = false; break; }
      }
      if (!ok) return s;
      return toks.map(function (tk) { return (tk.trim() && map[tk] !== undefined) ? map[tk] : tk; }).join("");
    };
  } catch (e) {}
})();
