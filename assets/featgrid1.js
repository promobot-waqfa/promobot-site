/* PromoBot - simple, collision-proof features grid: icon + title + description. */
(function () {
  if (window.__pbF2) return;
  window.__pbF2 = 1;
  var CSS = '#pbftSec .pbft-grid{display:grid!important;gap:16px!important;grid-template-columns:1fr!important;align-items:stretch!important}'
    + '@media (min-width:560px){#pbftSec .pbft-grid{grid-template-columns:repeat(2,1fr)!important}}'
    + '@media (min-width:900px){#pbftSec .pbft-grid{grid-template-columns:repeat(3,1fr)!important}}'
    + '#pbftSec .pbft-c{min-width:0!important;width:auto!important;max-width:100%!important;position:static!important;transform:none!important;animation:none!important;display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:10px!important;padding:18px!important;box-sizing:border-box!important;overflow:hidden!important}'
    + '#pbftSec .pbft-c *{max-width:100%!important;min-width:0!important;overflow-wrap:anywhere!important;word-break:break-word!important;position:static!important;transform:none!important}'
    + '#pbftSec .pbfm{display:none!important}'
    + '#pbftSec .pbft-t,#pbftSec .pbft-d{text-align:start!important}';
  function add() {
    var s = document.getElementById('pbF2Css');
    if (!s) {
      s = document.createElement('style');
      s.id = 'pbF2Css';
      s.textContent = CSS;
      (document.head || document.documentElement).appendChild(s);
    } else if (s.textContent !== CSS) {
      s.textContent = CSS;
    }
  }
  add();
  setInterval(add, 1200);
  document.addEventListener('DOMContentLoaded', add);
  window.addEventListener('load', add);
})();
