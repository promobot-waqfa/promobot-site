/* PromoBot - Arabic line spacing so glyphs never collide in headings and copy. */
(function () {
  if (window.__pbLh) return;
  window.__pbLh = 1;
  var CSS = '#pbftSec h2,#pbftSec .pbft-t,.ld2-sec h2,.ld2-sec h3{line-height:1.85!important}'
    + '#pbftSec .pbft-d,#pbftSec .pbft-sub{line-height:1.9!important}';
  function add() {
    var s = document.getElementById('pbLhCss');
    if (!s) {
      s = document.createElement('style');
      s.id = 'pbLhCss';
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
