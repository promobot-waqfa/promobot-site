/* PromoBot - keeps the layout fixes alive even if another script rewrites <head>. */
(function () {
  if (window.__pbLayoutFix1) return;
  window.__pbLayoutFix1 = 1;
  var CSS = "header{backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);background:rgba(10,15,12,.82)!important}" +
    "#pbLd2Hero section,#pbLd2Hero .ld2-sec{scroll-margin-top:72px}" +
    "#pbLd2Hero .ld2-sec{opacity:1!important;transform:none!important;transition:none!important}" +
    "#pbLd2Hero .ld2-sec.ld2-rev{opacity:1!important;transform:none!important}" +
    "@media(max-width:560px){#pbftSec .pbft-eyebrow{margin:0 0 6px}#pbftSec h2{margin:0 0 8px!important}}";
  function ensure() {
    var s = document.getElementById("pbLayoutFix2");
    if (s && s.parentNode) return;
    s = document.createElement("style");
    s.id = "pbLayoutFix2";
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }
  setInterval(function () { try { ensure(); } catch (e) {} }, 800);
  try { ensure(); } catch (e) {}
})();
