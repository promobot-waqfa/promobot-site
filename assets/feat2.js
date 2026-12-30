/* PromoBot - keeps the features section right under the hero. */
(function () {
  if (window.__pbFeat2) return;
  window.__pbFeat2 = 1;
  function order() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec || !hero.parentNode) return;
    if (hero.parentNode !== sec.parentNode) return;
    var s = hero.nextElementSibling, target = null;
    while (s) {
      if (s !== sec && s.tagName === "SECTION") { target = s; break; }
      s = s.nextElementSibling;
    }
    if (!target) return;
    // is target already after sec? then nothing to do
    var pos = target.compareDocumentPosition(sec);
    if (pos & Node.DOCUMENT_POSITION_PRECEDING) return;
    target.parentNode.insertBefore(sec, target);
  }
  setInterval(function () { try { order(); } catch (e) {} }, 1000);
})();
