/* pbfix15: make sure the dashboard features view has the host element the new cards mount into.
   Some builds render #/feat without the settings slot (#pbNewSets) or the embed card (#secEmbed);
   this creates an empty host inside the view so the cards can render there. No content, no writes. */
(function () {
  if (window.__pbHostFix) return;
  window.__pbHostFix = 1;
  function ensure() {
    try {
      if ((location.hash || '').indexOf('#/feat') !== 0) return;
      if (document.getElementById('pbNewSets') || document.getElementById('secEmbed')) return;
      var host = document.querySelector('#view .p2') || document.getElementById('view');
      if (!host) return;
      var d = document.createElement('div');
      d.id = 'pbNewSets';
      d.style.cssText = 'margin:14px 0';
      host.appendChild(d);
    } catch (e) {}
  }
  ensure();
  setInterval(ensure, 1200);
  window.addEventListener('hashchange', ensure);
})();
