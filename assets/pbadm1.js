/* pbadm1: admin premium grant field hygiene.
   The card shows a server <select> and a free-text id field side by side; typing in the select does
   nothing, which reads as "the id field will not accept typing". This makes the text field explicit
   (numeric keyboard, no autofill) and keeps it in sync with the select so either path works. */
(function () {
  if (window.__pbAdm1) return;
  window.__pbAdm1 = 1;

  function sync() {
    var sel = document.getElementById('ad2Guild');
    var inp = document.getElementById('ad2Gid');
    if (!sel || !inp) return;
    if (!inp.__pbAdm) {
      inp.__pbAdm = 1;
      inp.setAttribute('inputmode', 'numeric');
      inp.setAttribute('autocomplete', 'off');
      inp.setAttribute('autocapitalize', 'off');
      inp.setAttribute('spellcheck', 'false');
      inp.addEventListener('keydown', function (e) {
        // let every printable key through; only block the browser's find-as-you-type on the card
        if (e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) e.stopPropagation();
      }, true);
    }
    if (!sel.__pbAdm) {
      sel.__pbAdm = 1;
      sel.addEventListener('change', function () {
        var v = String(sel.value || '').trim();
        if (!/^\d{5,25}$/.test(v)) return;
        var f = document.getElementById('ad2Gid');
        if (!f) return;
        f.value = v;
        try { f.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
      });
    }
  }

  sync();
  setInterval(sync, 1200);
  window.addEventListener('hashchange', sync);
})();
