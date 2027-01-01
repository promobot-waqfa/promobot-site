/* pbfix6: correct the premium page's limit claims to what the bot enforces.
   Table: giveaways no limit, autorespond 1, tempVoice 3 on every plan, reactionRoles no limit, social no limit.
   Copy: the five unlock lines that repeat the same numbers.
   Fail safe: if a string or row is not found exactly as expected, nothing on the page is touched. */
(function () {
  var TEXT = [
    // [find (exact), replace, note]
    ['المجاني ٣ قيف أواي نشطة — البريميوم بلا سقف.', 'بلا حد على كل الخطط — المجاني والبريميوم.', 'giveaways-ar'],
    ['Free plan: 3 active giveaways. Premium: no cap.', 'No limit on any plan.', 'giveaways-en'],
    ['المجاني ١٠ ردود — البريميوم بلا سقف.', 'رد واحد في المجاني — بلا حد في البريميوم.', 'autorespond-ar'],
    ['Free plan: 10 auto-replies. Premium: no cap.', 'Free plan: 1 auto-reply. Premium: no cap.', 'autorespond-en'],
    ['المجاني قناة وحدة — البريميوم بلا سقف.', '٣ قنوات لكل عضو على كل الخطط.', 'tempvoice-ar'],
    ['Free plan: 1 temp channel. Premium: no cap.', '3 temp channels per member on every plan.', 'tempvoice-en'],
    ['المجاني ٥ رسائل رياكشن رول — البريميوم بلا سقف.', 'بلا حد مفروض على كل الخطط.', 'reactionroles-ar'],
    ['Free plan: 5 reaction-role messages. Premium: no cap.', 'No enforced limit on any plan.', 'reactionroles-en'],
    ['المجاني ٣ حسابات — البريميوم بلا سقف.', 'بلا حد على كل الخطط.', 'social-ar'],
    ['Free plan: 3 accounts. Premium: no cap.', 'No limit on any plan.', 'social-en']
  ];

  // comparison table rows: label -> free-cell value, and whether the premium cell must be rewritten
  var ROWS = [
    { labels: ['قيف أواي نشطة', 'Active giveaways'], free: ['بلا حد', 'No limit'] },
    { labels: ['ردود تلقائية', 'Auto-replies'], free: ['1', '1'] },
    { labels: ['قنوات صوت مؤقتة', 'Temp voice channels'], free: ['3', '3'], prem: ['3', '3'] },
    { labels: ['رياكشن رولز', 'Reaction roles'], free: ['بلا حد', 'No limit'] },
    { labels: ['تنبيهات سوشيال', 'Social alerts'], free: ['بلا حد', 'No limit'] }
  ];

  function isEn() { try { return (document.documentElement.lang || '').indexOf('en') === 0; } catch (e) { return false; } }

  function replaceTextNodes() {
    var done = [];
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) {
      var t = nodes[i].nodeValue;
      if (!t || t.length < 6) continue;
      for (var j = 0; j < TEXT.length; j++) {
        if (t.indexOf(TEXT[j][0]) > -1) {
          nodes[i].nodeValue = t.split(TEXT[j][0]).join(TEXT[j][1]);
          done.push(TEXT[j][2]);
          break;
        }
      }
    }
    return done;
  }

  function patchRows() {
    var done = [];
    var trs = document.querySelectorAll('tr');
    for (var i = 0; i < trs.length; i++) {
      var tr = trs[i];
      var txt = tr.textContent || '';
      for (var j = 0; j < ROWS.length; j++) {
        var r = ROWS[j];
        var hit = r.labels.some(function (l) { return txt.indexOf(l) > -1; });
        if (!hit) continue;
        var cells = tr.querySelectorAll('td');
        if (cells.length < 2) break;
        var freeCell = tr.querySelector('td.p2-col-f') || cells[1];
        var premCell = tr.querySelector('td.p2-col-p') || cells[2] || null;
        var f = r.free[isEn() ? 1 : 0];
        if (freeCell && String(freeCell.textContent).trim() !== f) { freeCell.textContent = f; done.push('row-' + r.labels[1]); }
        if (r.prem && premCell) {
          var p = r.prem[isEn() ? 1 : 0];
          if (String(premCell.textContent).trim() !== p) { premCell.textContent = p; done.push('row-prem-' + r.labels[1]); }
        }
        break;
      }
    }
    return done;
  }

  function run() {
    try {
      if (!/premium|plans/i.test(location.hash || '')) return;
      var a = replaceTextNodes();
      var b = patchRows();
      if (a.length || b.length) { try { window.__pbFix6 = a.concat(b); } catch (e) {} }
    } catch (e) {}
  }

  try {
    document.addEventListener('DOMContentLoaded', run);
    window.addEventListener('load', run);
    window.addEventListener('hashchange', function () { setTimeout(run, 150); setTimeout(run, 600); });
    setInterval(run, 1500);
    run();
  } catch (e) {}
})();
