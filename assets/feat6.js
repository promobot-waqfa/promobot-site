/* PromoBot - pin the features section under the hero card with a wrapper + MutationObserver. */
(function () {
  if (window.__pbFeat6) return;
  window.__pbFeat6 = 1;
  function place() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec) return;
    var card = hero.querySelector(".ld2-hero");
    if (!card) return;
    var wrap = document.getElementById("pbFeatWrap");
    if (!wrap) { wrap = document.createElement("div"); wrap.id = "pbFeatWrap"; }
    if (sec.parentNode !== wrap) wrap.appendChild(sec);
    if (card.nextElementSibling !== wrap) hero.insertBefore(wrap, card.nextElementSibling);
    var go = sec.querySelector(".pbft-go");
    if (go && go.style.display === "none") go.style.display = "";
  }
  function watch() {
    var hero = document.getElementById("pbLd2Hero");
    if (!hero || hero.__pbObs) return;
    try {
      hero.__pbObs = new MutationObserver(function () { try { place(); } catch (e) {} });
      hero.__pbObs.observe(hero, { childList: true });
    } catch (e) {}
  }
  setInterval(function () { try { place(); watch(); } catch (e) {} }, 800);
  try { place(); watch(); } catch (e) {}
})();
