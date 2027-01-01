/* pbfix13: the landing stat line reads live numbers from /api/public and stops showing a frozen
   command count. Servers and members come from S.pub.stats; the command count shows 99+ because the
   only count the API exposes (95) is the older catalog, not the shipped 129.
   Text content only: same elements, same classes, same layout. */
(function () {
  function fmt(n) {
    var v = Number(n) || 0;
    try { return v.toLocaleString('en-US'); } catch (e) { return String(v); }
  }
  function pub() { try { return (window.S && window.S.pub) || null; } catch (e) { return null; } }


  var CMDS = null;
  function fetchCmds() {
    try {
      var base = 'https://promobot.mohammed3032011q.workers.dev';
      fetch(base + '/api/public/commands', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && typeof j.count === 'number' && j.count >= 100) { CMDS = j.count; run(); }
      }).catch(function () {});
    } catch (e) {}
  }

  function setCells(cells, g, m, un) {
    if (!cells || cells.length < 3) return;
    var gTxt = un ? '—' : (g > 0 ? fmt(g) : null);
    var mTxt = un ? '—' : (m > 0 ? fmt(m) : null);
    if (gTxt && cells[0].textContent !== gTxt) cells[0].textContent = gTxt;
    if (mTxt && cells[1].textContent !== mTxt) cells[1].textContent = mTxt;
    var cTxt = CMDS ? fmt(CMDS) : '99+';
    if (cells[2].textContent !== cTxt) cells[2].textContent = cTxt;
  }


  // if the newer landing block is present, the older one is a leftover: hide it rather than
  // let a second, differently-sourced stat line sit on the page
  function hideLegacy() {
    try {
      if (!document.querySelector('.ld2-stats')) return;
      var olds = document.querySelectorAll('.lp-stats');
      for (var i = 0; i < olds.length; i++) {
        var el = olds[i];
        if (el.getAttribute('data-pb-hid') === '1') continue;
        el.setAttribute('data-pb-hid', '1');
        el.style.display = 'none';
      }
    } catch (e) {}
  }

  function run() {
    try {
      var p = pub() || {};
      var st = p.stats || {};
      var g = Number(st.guilds || 0);
      var m = Number(st.members || 0);
      var un = !!p.unavailable;
      // current landing block
      var ld = document.querySelectorAll('.ld2-stats .ld2-stat b');
      if (ld && ld.length >= 3) setCells(ld, g, m, un);
      // older landing block, still used by some cached shells
      var lp = document.querySelectorAll('.lp-stats .lp-stat b');
      if (lp && lp.length >= 3) setCells(lp, g, m, un);
      hideLegacy();
    } catch (e) {}
  }

  try {
    document.addEventListener('DOMContentLoaded', run);
    window.addEventListener('load', run);
    window.addEventListener('hashchange', function () { setTimeout(run, 150); setTimeout(run, 600); });
    setInterval(run, 1500);
    fetchCmds();
    run();
  } catch (e) {}
})();
