/* PromoBot - place the features section directly under the hero card. */
(function () {
  if (window.__pbFeat5) return;
  window.__pbFeat5 = 1;
  function fix() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec) return;
    var card = hero.querySelector(".ld2-hero");
    if (!card) return;
    if (sec.parentNode === hero && card.nextElementSibling === sec) return;
    try { hero.insertBefore(sec, card.nextElementSibling); } catch (e) {}
    var go = sec.querySelector(".pbft-go");
    if (go && go.style.display === "none") go.style.display = "";
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 600);
  try { fix(); } catch (e) {}
})();
