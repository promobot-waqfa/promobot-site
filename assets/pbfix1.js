/* pbfix1: hide the giveaway reroll control (the bot exposes no reroll to the site).
   - giveaway reroll control hidden (the bot exposes no reroll to the site)
   No page design changes. */
(function () {
  var T = function (ar, en) { try { return (document.documentElement.lang || '').indexOf('en') === 0 ? en : ar; } catch (e) { return ar; } };

  // giveaway reroll: hidden, because the bot exposes no reroll to the site
  function hideReroll() {
    var nodes = document.querySelectorAll('[data-gw-reroll]');
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      var host = n.closest ? (n.closest('.pbn-acts') || n.parentNode) : n.parentNode;
      if (host && host.parentNode) host.parentNode.removeChild(host);
    }
  }

  function tick() { hideReroll(); }
  try {
    document.addEventListener('DOMContentLoaded', tick);
    window.addEventListener('load', tick);
    window.addEventListener('hashchange', function () { setTimeout(tick, 80); setTimeout(tick, 400); });
    setInterval(tick, 1200);
    tick();
  } catch (e) {}
})();
