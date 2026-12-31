/* PromoBot - the fixed header must never cover the top of the content. */
(function () {
  if (window.__pbHdr) return;
  window.__pbHdr = 1;
  var last = '';
  function head() {
    var hdr = document.querySelector('header, .hdr, #hNav');
    var h = 72;
    if (hdr) {
      var r = hdr.getBoundingClientRect();
      var v = Math.round(r.height + Math.max(0, r.top));
      if (v > 20 && v < 300) h = v;
    }
    return (h + 12) + 'px';
  }
  function apply() {
    var val = head();
    if (val === last && document.documentElement.style.getPropertyValue('--hdr-h') === val) return;
    last = val;
    var de = document.documentElement;
    de.style.setProperty('--hdr-h', val);
    de.style.setProperty('scroll-padding-top', val, 'important');
    if (document.body) document.body.style.setProperty('padding-top', val, 'important');
  }
  apply();
  document.addEventListener('DOMContentLoaded', apply);
  window.addEventListener('load', apply);
  window.addEventListener('resize', apply);
  window.addEventListener('hashchange', function () { setTimeout(apply, 60); });
  setInterval(apply, 700);
})();
