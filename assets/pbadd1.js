/* pbadd1: one invite URL everywhere. Rewrites any Discord OAuth invite link to the verified
   minimal-permission invite (no Administrator, no Mention Everyone). */
(function () {
  if (window.__pbAdd1) return;
  window.__pbAdd1 = 1;
  var CANON = 'https://discord.com/oauth2/authorize?client_id=1331885689821990942&permissions=1099932495095&scope=bot%20applications.commands';
  function fix() {
    var links = document.querySelectorAll('a[href*="discord.com/oauth2/authorize"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var h = a.getAttribute('href') || '';
      if (h === CANON) continue;
      if (/client_id=1331885689821990942/.test(h)) a.setAttribute('href', CANON);
    }
  }
  fix();
  setInterval(fix, 1500);
  window.addEventListener('hashchange', fix);
})();
