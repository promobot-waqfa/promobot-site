/* PromoBot - keep the home page free of the feature-cards block. */
(function () {
  if (window.__pbFK) return;
  window.__pbFK = 1;
  function kill() {
    ['pbFeatWrap', 'pbftSec'].forEach(function (id) {
      var e = document.getElementById(id);
      if (e && e.parentNode) e.parentNode.removeChild(e);
    });
  }
  kill();
  document.addEventListener('DOMContentLoaded', kill);
  window.addEventListener('load', kill);
  window.addEventListener('hashchange', kill);
  setInterval(kill, 400);
  try { new MutationObserver(kill).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
})();
