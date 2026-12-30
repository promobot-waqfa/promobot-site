/* PromoBot - keeps the features section directly under the hero, fills the real command count. */
(function () {
  if (window.__pbFeat3) return;
  window.__pbFeat3 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var cmds = null;
  function fix() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec || hero.parentNode !== sec.parentNode) return;
    if (hero.nextElementSibling !== sec) hero.parentNode.insertBefore(sec, hero.nextElementSibling);
    var go = sec.querySelector(".pbft-go");
    if (go && go.style.display === "none") go.style.display = "";
    if (cmds != null) {
      var b = sec.querySelector(".pbft-nums b");
      if (b && b.textContent.trim() === "\u2014") b.textContent = cmds.toLocaleString("en-US");
    }
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 900);
  fetch(API + "/api/public/commands", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
    if (j && typeof j.count === "number") cmds = j.count;
    else if (j && j.commands) cmds = j.commands.length;
    try { fix(); } catch (e) {}
  }).catch(function () {});
})();
