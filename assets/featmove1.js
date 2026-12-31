/* PromoBot - the feature cards live on the features page. */
(function () {
  if (window.__pbFM) return;
  window.__pbFM = 1;
  var CSS = '#pbFeatMount{margin:18px 0 6px}'
    + '#pbFeatMount .pbft-grid{display:grid;gap:16px;grid-template-columns:1fr;align-items:stretch}'
    + '@media(min-width:560px){#pbFeatMount .pbft-grid{grid-template-columns:repeat(2,1fr)}}'
    + '@media(min-width:900px){#pbFeatMount .pbft-grid{grid-template-columns:repeat(3,1fr)}}'
    + '#pbFeatMount .pbft-c{min-width:0;max-width:100%;display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:18px;box-sizing:border-box;overflow:hidden;border:1px solid rgba(255,255,255,.09);border-radius:16px;background:rgba(255,255,255,.02);color:inherit;margin:0}'
    + '#pbFeatMount .pbft-ic{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:12px;color:#00E356;background:rgba(0,227,86,.12);border:1px solid rgba(0,227,86,.28)}'
    + '#pbFeatMount .pbft-t{line-height:1.85;font-weight:700;font-size:16px;margin:0;overflow-wrap:anywhere}'
    + '#pbFeatMount .pbft-d{line-height:1.9;font-size:13px;margin:0;opacity:.85;overflow-wrap:anywhere}';
  function css() {
    var s = document.getElementById('pbFMCss');
    if (!s || !s.parentNode) {
      s = document.createElement('style');
      s.id = 'pbFMCss';
      (document.head || document.documentElement).appendChild(s);
    }
    if (s.textContent !== CSS) s.textContent = CSS;
  }
  function onFeat() {
    var p = (location.pathname || '').replace(/\/+$/, '');
    return /features$/.test(p) || /^#\/?features/.test(location.hash || '');
  }
  function build() {
    if (!onFeat()) return;
    var m = document.getElementById('pbFeatMount');
    if (!m || m.getAttribute('data-done')) return;
    var c = window.__pbCards || [];
    if (c.length < 6) return;
    var h = '<div class="pbft-grid">';
    for (var k = 0; k < c.length; k++) {
      h += '<article class="pbft-c"><div class="pbft-ic">' + c[k].i + '</div>'
        + '<h3 class="pbft-t">' + c[k].t + '</h3><p class="pbft-d">' + c[k].d + '</p></article>';
    }
    h += '</div>';
    m.innerHTML = h;
    m.setAttribute('data-done', '1');
    css();
  }
  css(); build();
  document.addEventListener('DOMContentLoaded', build);
  window.addEventListener('load', build);
  setInterval(function () { css(); build(); }, 800);
})();
