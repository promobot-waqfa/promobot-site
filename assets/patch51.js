/* PromoBot patch51 — إزالة صندوق الحظ من الموقع
   ---------------------------------------------------------------------------------------------
   الصندوق انحذف من البوت والوركر (ما بقى له مسار). أي كرت أو زر يذكره في الصفحة يُزال من DOM
   بعد كل رسم، عشان ما يبقى عنصر ميت يضغط عليه العضو ويطلع له خطأ.
*/
(function () {
  if (window.__pbNoBox51) return;
  window.__pbNoBox51 = 1;

  function stripBox() {
    try {
      var hits = document.querySelectorAll("[data-box], #bxBuy, #boxMsg");
      for (var i = 0; i < hits.length; i++) {
        var el = hits[i];
        var card = el.closest ? el.closest("section, .card") : null;
        var victim = card || el;
        if (victim && victim.parentNode) victim.parentNode.removeChild(victim);
      }
      // أي زر باقي يذكر الصندوق: إزالته
      var btns = document.querySelectorAll("[data-box]");
      for (var j = 0; j < btns.length; j++) {
        if (btns[j].parentNode) btns[j].parentNode.removeChild(btns[j]);
      }
    } catch (e) {}
  }

  var origRender = window.render;
  if (typeof origRender === "function") {
    window.render = function () {
      var r = origRender.apply(this, arguments);
      try { setTimeout(stripBox, 0); setTimeout(stripBox, 400); } catch (e) {}
      return r;
    };
  }
  try { setTimeout(stripBox, 600); setTimeout(stripBox, 1800); } catch (e) {}
  window.addEventListener("hashchange", function () { try { setTimeout(stripBox, 200); } catch (e) {} });
})();
