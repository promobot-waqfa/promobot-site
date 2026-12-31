/* PromoBot - the fixed header must never cover the top of the content. */
(function () {
  if (window.__pbHdr) return;
  window.__pbHdr = 1;
  var last = '';
  function apply() {
    var hdr = document.querySelector('header, .hdr, #hNav');
    var h = 72;
    if (hdr) {
      var r = hdr.getBoundingClientRect();
      var v = Math.round(r.height + Math.max(0, r.top));
      if (v > 20 && v < 300) h = v;
    }
    var val = (h + 12) + 'px';
    if (val === last) return;
    last = val;
    document.documentElement.style.setProperty('--hdr-h', val);
    var s = document.getElementById('pbHdrCss');
    if (!s) {
      s = document.createElement('style');
      s.id = 'pbHdrCss';
      (document.head || document.documentElement).appendChild(s);
    }
    s.textContent = 'html{scroll-padding-top:var(--hdr-h)!important}'
      + 'body{padding-top:var(--hdr-h)!important}'
      + '#pbLd2Hero,.ld2-hero{margin-top:0!important;scroll-margin-top:var(--hdr-h)!important}'
      + '#pbFeatWrap,#pbftSec{scroll-margin-top:var(--hdr-h)!important}';
  }
  apply();
  document.addEventListener('DOMContentLoaded', apply);
  window.addEventListener('load', apply);
  window.addEventListener('resize', apply);
  window.addEventListener('hashchange', function () { setTimeout(apply, 60); });
  setInterval(apply, 1500);
})();
