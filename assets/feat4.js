/* PromoBot - pins the features section right after the hero and shows its link. */
(function () {
  if (window.__pbFeat4) return;
  window.__pbFeat4 = 1;
  function fix() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec || !hero.parentNode) return;
    var go = sec.querySelector(".pbft-go");
    if (go && (go.style.display === "none" || go.style.visibility === "hidden")) { go.style.display = ""; go.style.visibility = ""; }
    if (hero.nextElementSibling !== sec) {
      try { hero.parentNode.insertBefore(sec, hero.nextElementSibling); } catch (e) {}
    }
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 700);
  try { fix(); } catch (e) {}
})();
