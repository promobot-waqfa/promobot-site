/* PromoBot patch52 — مبدّل اللغة يبيّن اللغة الحالية
   ---------------------------------------------------------------------------------------------
   المشكلة: زر اللغة في الشريط العلوي كان يطبع اسم اللغة الثانية (في صفحة عربية يقول
     «English» وفي الإنجليزية يقول «عربي»)، فالعضو ما يعرف بأي لغة هو الآن.
   الحل: الزر يصير مقطعین — اللغة الحالية مضاءة بالأخضر، والثانية باهتة. الضغط يبدّل مثل
     قبل (نفس معالج التطبيق على #langBtn)، فالسلوك ما تغيّر، بس الشكل صار واضح.
   التطبيق يعيد كتابة الزر مع كل رسم، فنراقب الزر ونعيد الشكل.
*/
(function () {
  if (window.__pbLang52) return;
  window.__pbLang52 = 1;

  var NAME = { ar: "عربي", en: "English" };
  var CSS_ID = "pbLangCss52";

  function injectCss() {
    if (document.getElementById(CSS_ID)) return;
    var st = document.createElement("style");
    st.id = CSS_ID;
    st.textContent =
      "#langBtn.pbLangSeg{display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:5px 6px}" +
      "#langBtn.pbLangSeg .pbLSeg{padding:4px 10px;border-radius:9px;font-size:13px;font-weight:700;" +
      "line-height:1.25;white-space:nowrap;color:inherit;opacity:.42}" +
      "#langBtn.pbLangSeg .pbLSeg.on{opacity:1;color:#00ff5e;background:rgba(0,255,94,.13);" +
      "box-shadow:inset 0 0 0 1px rgba(0,255,94,.35)}";
    (document.head || document.documentElement).appendChild(st);
  }

  function cur() {
    try { if (typeof LANG !== "undefined" && LANG) return LANG === "en" ? "en" : "ar"; } catch (e) {}
    try {
      var h = document.documentElement.getAttribute("lang");
      if (h) return String(h).indexOf("en") === 0 ? "en" : "ar";
    } catch (e) {}
    return "ar";
  }

  function paint() {
    var b = document.getElementById("langBtn");
    if (!b) return;
    var c = cur();
    var segs = b.getElementsByClassName("pbLSeg");
    if (segs.length === 2 && b.getAttribute("data-pbc") === c) return;
    injectCss();
    b.classList.add("pbLangSeg");
    b.setAttribute("data-pbc", c);
    b.innerHTML =
      '<span class="pbLSeg' + (c === "ar" ? " on" : "") + '">' + NAME.ar + "</span>" +
      '<span class="pbLSeg' + (c === "en" ? " on" : "") + '">' + NAME.en + "</span>";
    var label = c === "ar"
      ? "اللغة الحالية: العربية — اضغط للتبديل إلى English"
      : "Current language: English — tap to switch to العربية";
    b.setAttribute("aria-label", label);
    b.setAttribute("title", label);
  }

  function watch() {
    var b = document.getElementById("langBtn");
    if (!b) return false;
    if (b.__pbWatch52) return true;
    b.__pbWatch52 = 1;
    try {
      new MutationObserver(function () { paint(); })
        .observe(b, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
    return true;
  }

  function watchBody() {
    if (document.__pbWatch52b) return;
    document.__pbWatch52b = 1;
    try {
      new MutationObserver(function () {
        var b = document.getElementById("langBtn");
        if (b && !b.getElementsByClassName("pbLSeg").length) paint();
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }

  function boot() {
    try { paint(); watch(); watchBody(); } catch (e) {}
  }

  [0, 150, 400, 900, 1600, 2600, 4000].forEach(function (d) { setTimeout(boot, d); });
  window.addEventListener("hashchange", function () { setTimeout(boot, 60); });
  document.addEventListener("click", function (ev) {
    try {
      if (ev.target && ev.target.closest && ev.target.closest("#langBtn")) setTimeout(boot, 60);
    } catch (e) {}
  });
})();
