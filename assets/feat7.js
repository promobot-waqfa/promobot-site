/* PromoBot - put the features eyebrow badge on the same row as the heading. */
(function () {
  if (window.__pbFeat7) return;
  window.__pbFeat7 = 1;
  function fix() {
    var sec = document.getElementById("pbftSec");
    if (!sec || sec.querySelector(".pbft-head")) return;
    var eb = sec.querySelector(".pbft-eyebrow");
    var h2 = sec.querySelector("h2");
    if (!eb || !h2) return;
    var row = document.createElement("div");
    row.className = "pbft-head";
    sec.insertBefore(row, eb);
    row.appendChild(eb);
    row.appendChild(h2);
    if (!document.getElementById("pbftHeadCss")) {
      var st = document.createElement("style");
      st.id = "pbftHeadCss";
      st.textContent = "#pbftSec .pbft-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 10px}" +
        "#pbftSec .pbft-head h2{margin:0!important}" +
        "#pbftSec .pbft-head .pbft-eyebrow{margin:0}";
      document.head.appendChild(st);
    }
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 500);
  try { fix(); } catch (e) {}
})();
