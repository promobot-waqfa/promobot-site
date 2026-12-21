/* PromoBot: premium page no longer promises a /buy-premium command. */
(function () {
  if (window.__pbPatch8) return;
  window.__pbPatch8 = true;
  var MAP = [
    ["نفس باقات أمر /buy-premium، بنفس السعر بالدايموند.", "نفس الباقات، بنفس السعر بالدايموند."],
    ["Same plans as /buy-premium, same diamond price.", "The same packs, priced in diamonds."]
  ];
  function apply() {
    try {
      if (typeof I18N !== "undefined" && I18N) {
        if (I18N.ar) I18N.ar.premium_sub = MAP[0][1];
        if (I18N.en) I18N.en.premium_sub = MAP[1][1];
      }
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) {
        var t = n.nodeValue;
        if (!t || t.indexOf("buy-premium") === -1) continue;
        var v = t;
        for (var i = 0; i < MAP.length; i++) v = v.split(MAP[i][0]).join(MAP[i][1]);
        v = v.split("/buy-premium").join("الباقات");
        if (v !== t) n.nodeValue = v;
      }
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(apply, 350); });
  else setTimeout(apply, 350);
  window.addEventListener("hashchange", function () { setTimeout(apply, 700); });
  setInterval(apply, 2500);
})();
