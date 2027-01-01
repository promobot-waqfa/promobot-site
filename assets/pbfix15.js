/* pbfix15 v2: the dashboard router only paints a route on hashchange after boot, so a cold load
   of #/feat leaves the view empty. This fires one hashchange when the view looks unpainted, and
   clears an empty host element left by v1 so the settings card can create and fill its own. */
(function () {
  if (window.__pbHostFix === 2) return;
  window.__pbHostFix = 2;
  var fired = 0;
  var lastHash = location.hash;
  function unpainted() {
    var v = document.getElementById('view');
    return !v || v.children.length < 3;
  }
  function clean() {
    var s = document.getElementById('pbNewSets');
    if (s && s.children.length === 0 && !document.getElementById('pbPanels') && !document.getElementById('secEmbed')) {
      if (s.parentNode) s.parentNode.removeChild(s);
    }
  }
  function tick() {
    if (location.hash !== lastHash) { lastHash = location.hash; fired = 0; }
    if ((location.hash || '').indexOf('#/feat') !== 0) return;
    clean();
    if (unpainted() && fired < 4) {
      fired++;
      try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {}
    }
  }
  tick();
  setInterval(tick, 1200);
  window.addEventListener('hashchange', tick);
})();
