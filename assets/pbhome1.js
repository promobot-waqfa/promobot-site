/* pbhome1 v4: evolves the marketing hero (keeps its structure, pill, checkmark list, green) and adds
   a live preview strip. CSS only, no images, bilingual by document lang.
   v3 fixes the command counter war: the older pbfix11 asset rewrites `.ld2-stat b` to "99+" every
   1.5s in both languages. This version moves each stat value into a <span class="pbh-n">, so no
   `b` element is left for the old writer to hit, and it keeps the live numbers from /api/public
   and /api/public/commands.
   v4 closes the churn window: the site re-renders the hero (which recreates the <b> cells) so the
   transform is re-applied on a 250ms cadence for the first six seconds, and a cell is never left
   showing a bare 0 or an empty value while the live numbers are still on their way. */
(function () {
  if (window.__pbHome1) return;
  window.__pbHome1 = 1;

  function en() { try { return document.documentElement.lang === 'en'; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var CSS = [
    /* deeper background with depth behind the hero */
    '.ld2-hero{position:relative;overflow:hidden}',
    '.ld2-hero.pbh-deep::before{content:"";position:absolute;inset:-40% -10% auto -10%;height:150%;pointer-events:none;z-index:0;',
    'background:radial-gradient(60% 45% at 50% 0%,rgba(0,227,86,.16),rgba(0,227,86,0) 70%),radial-gradient(40% 35% at 85% 15%,rgba(0,227,86,.10),rgba(0,227,86,0) 70%)}',
    '.ld2-hero.pbh-deep::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:0;opacity:.35;',
    'background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);',
    'background-size:44px 44px;mask-image:radial-gradient(70% 60% at 50% 0%,#000 30%,transparent 75%);-webkit-mask-image:radial-gradient(70% 60% at 50% 0%,#000 30%,transparent 75%)}',
    '.ld2-hero > *:not(.ld2-glow){position:relative;z-index:1}',
    '.ld2-hero > .ld2-glow{position:absolute!important;inset:0;z-index:0;pointer-events:none}',
    /* type scale */
    '.ld2-hero h1{font-size:clamp(30px,4.6vw,56px)!important;line-height:1.12!important;letter-spacing:-.02em;margin:10px 0 12px!important;font-weight:900}',
    '.ld2-hero .ld2-sub{font-size:clamp(14px,1.5vw,17px)!important;line-height:1.75;max-width:52ch;margin:0 auto 18px}',
    '.ld2-hero .ld2-eyebrow{font-size:12px;letter-spacing:.02em}',
    '.ld2-hero .ld2-cta{gap:10px;flex-wrap:wrap}',
    '.ld2-hero .ld2-stats{margin-top:18px}',
    '.ld2-stat .pbh-n{display:block!important;font-size:26px!important;font-weight:900!important;line-height:1.15!important;font-variant-numeric:tabular-nums}',
    /* preview strip */
    '#pbPrev{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:22px 0 4px;font-family:inherit}',
    '#pbPrev .pv{border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:12px;background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.015));text-align:start}',
    '#pbPrev .pv-t{font-size:11px;font-weight:900;opacity:.6;margin:0 0 8px;letter-spacing:.02em}',
    '#pbPrev .pv-row{display:flex;align-items:center;gap:8px;margin:0 0 8px}',
    '#pbPrev .pv-av{width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#00E356,#0a8f45);flex:0 0 auto;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;color:#04220f}',
    '#pbPrev .pv-n{font-size:12px;font-weight:900}',
    '#pbPrev .pv-m{font-size:11px;opacity:.6}',
    '#pbPrev .pv-line{font-size:11px;line-height:1.6;opacity:.8;margin:0 0 8px}',
    '#pbPrev .pv-btns{display:flex;gap:6px;flex-wrap:wrap}',
    '#pbPrev .pv-btn{font-size:10px;font-weight:900;padding:4px 9px;border-radius:999px;border:1px solid rgba(0,227,86,.35);color:#9df5bd;background:rgba(0,227,86,.08)}',
    '#pbPrev .pv-btn.alt{border-color:rgba(255,255,255,.16);color:inherit;background:rgba(255,255,255,.04)}',
    '#pbPrev .pv-bar{height:6px;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden;margin:8px 0 4px}',
    '#pbPrev .pv-bar i{display:block;height:100%;width:62%;background:linear-gradient(90deg,#00E356,#5ff29a)}',
    '#pbPrev .pv-big{font-size:20px;font-weight:900;line-height:1}',
    '@media(max-width:760px){#pbPrev{grid-template-columns:1fr}}'
  ].join('');


  // Live numbers in both languages: guilds, members and the command count come from the bot,
  // never a hardcoded label like "99+".
  var LIVE = null;
  var LIVE_FETCH = null;
  var OBS = null;
  function expectFor(txt) {
    if (/سيرفر|server/.test(txt)) return LIVE.guilds;
    if (/عضو|member/.test(txt)) return LIVE.members;
    if (/أمر|امر|command/.test(txt)) return LIVE.commands;
    return null;
  }
  // The old pbfix11/pbfix13 writers target `.ld2-stat b`. Moving the value into a span leaves them
  // nothing to overwrite, so the live number wins for good.
  function scrub(box) {
    if (!box) return;
    var cells = [].slice.call(box.children);
    cells.forEach(function (c) {
      var n = c.querySelector('.pbh-n');
      if (n && /^\s*(0|0\+|)$/.test(n.textContent || '')) n.textContent = '—';
    });
  }
  function ensureNodes(box) {
    if (!box) return;
    var cells = [].slice.call(box.children);
    cells.forEach(function (c) {
      var b = c.querySelector('b');
      var n = c.querySelector('.pbh-n');
      if (!n) {
        n = document.createElement('span');
        n.className = 'pbh-n';
        n.setAttribute('dir', 'ltr');
        n.style.fontVariantNumeric = 'tabular-nums';
        var raw = b ? (b.textContent || '').trim() : '';
        if (!raw || /^0(\+|)$/.test(raw)) raw = '—';
        n.textContent = raw;
        if (b && b.parentNode) b.parentNode.replaceChild(n, b);
        else c.insertBefore(n, c.firstChild);
      } else if (b && b.parentNode) {
        b.parentNode.removeChild(b);
      }
    });
  }
  function applyStats(box) {
    if (!box || !LIVE) return;
    var cells = [].slice.call(box.children);
    cells.forEach(function (c) {
      var txt = (c.textContent || '').toLowerCase();
      var want = expectFor(txt);
      if (want == null) return;
      var out = Number(want).toLocaleString('en-US');
      var n = c.querySelector('.pbh-n');
      if (!n) return;
      if ((n.textContent || '').trim() !== out) n.textContent = out;
    });
  }
  function observe(box) {
    if (!box || typeof MutationObserver !== 'function') return;
    try {
      if (OBS) OBS.disconnect();
      OBS = new MutationObserver(function () { ensureNodes(box); applyStats(box); });
      OBS.observe(box, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
  }
  function setStats() {
    var box = document.querySelector('.ld2-stats');
    if (!box) return;
    ensureNodes(box);
    scrub(box);
    if (LIVE) { applyStats(box); observe(box); return; }
    if (LIVE_FETCH) return;
    var W = 'https://promobot.mohammed3032011q.workers.dev';
    LIVE_FETCH = Promise.all([
      fetch(W + '/api/public', { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return null; }),
      fetch(W + '/api/public/commands', { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return null; })
    ]).then(function (res) {
      var pub = res[0] || {}, cmd = res[1] || {};
      var g = (pub.stats && pub.stats.guilds) || pub.total_guilds || null;
      var m = (pub.stats && pub.stats.members) || pub.total_members || null;
      var c = cmd.count || null;
      if (g == null || m == null || c == null) { LIVE_FETCH = null; return; }
      LIVE = { guilds: g, members: m, commands: c };
      setStats();
    }).catch(function () { LIVE_FETCH = null; });
  }

  // the span needs its own style tag: an older pbhome1 may already own #pbHomeCSS
  function cssNum() {
    if (document.getElementById('pbHomeCSS3')) return;
    var st = document.createElement('style');
    st.id = 'pbHomeCSS3';
    st.textContent = '.ld2-stat .pbh-n{display:block!important;font-size:26px!important;font-weight:900!important;line-height:1.15!important;font-variant-numeric:tabular-nums;color:inherit}';
    document.head.appendChild(st);
  }

  function css() {
    if (document.getElementById('pbHomeCSS')) return;
    var s = document.createElement('style');
    s.id = 'pbHomeCSS';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function previews() {
    var E = en();
    var d = document.createElement('div');
    d.id = 'pbPrev';
    d.innerHTML =
      '<div class="pv"><div class="pv-t">' + esc(T('تذكرة', 'Ticket')) + '</div>'
        + '<div class="pv-row"><span class="pv-av">س</span><div><div class="pv-n">#ticket-0142</div><div class="pv-m">' + esc(T('دعم عام · مفتوحة', 'General support · open')) + '</div></div></div>'
        + '<div class="pv-line">' + esc(T('سارة: وصلتني مشكلتك، أطّلع على الطلب الحين.', 'Sara: got it, looking at the order now.')) + '</div>'
        + '<div class="pv-btns"><span class="pv-btn">' + esc(T('استلام', 'Claim')) + '</span><span class="pv-btn alt">' + esc(T('إغلاق', 'Close')) + '</span></div></div>'
      + '<div class="pv"><div class="pv-t">' + esc(T('مستوى', 'Level')) + '</div>'
        + '<div class="pv-row"><span class="pv-av">L</span><div><div class="pv-n">Lina</div><div class="pv-m">' + esc(T('المرتبة #3', 'Rank #3')) + '</div></div></div>'
        + '<div class="pv-big">12</div><div class="pv-bar"><i></i></div>'
        + '<div class="pv-m">' + esc(T('باقي ٢٤٠ نقطة للمستوى القادم', '240 XP to the next level')) + '</div></div>'
      + '<div class="pv"><div class="pv-t">' + esc(T('ترحيب', 'Welcome')) + '</div>'
        + '<div class="pv-row"><span class="pv-av">H</span><div><div class="pv-n">Hana</div><div class="pv-m">' + esc(T('عضو #4,201', 'Member #4,201')) + '</div></div></div>'
        + '<div class="pv-line">' + esc(T('أهلاً وسهلاً في السيرفر — اقرأ القوانين وابدأ.', 'Welcome in — read the rules and jump in.')) + '</div>'
        + '<div class="pv-btns"><span class="pv-btn">' + esc(T('القوانين', 'Rules')) + '</span><span class="pv-btn alt">' + esc(T('الرتب', 'Roles')) + '</span></div></div>';
    return d;
  }

  function mount() {
    var hero = document.querySelector('.ld2-hero');
    if (!hero) return;
    css();
    cssNum();
    if (!hero.classList.contains('pbh-deep')) hero.classList.add('pbh-deep');
    setStats();
    if (hero.querySelector('#pbPrev')) return;
    var anchor = hero.querySelector('.ld2-stats') || hero.querySelector('.ld2-trust') || hero.querySelector('.ld2-cta');
    var strip = previews();
    if (anchor && anchor.parentNode) {
      if (anchor.nextSibling) anchor.parentNode.insertBefore(strip, anchor.nextSibling);
      else anchor.parentNode.appendChild(strip);
    } else hero.appendChild(strip);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  setInterval(mount, 1500);
  // the site re-renders the hero a few times while it boots; keep up with it early
  var FAST = setInterval(function () { try { setStats(); } catch (e) {} }, 250);
  setTimeout(function () { try { clearInterval(FAST); } catch (e) {} }, 6000);
  window.addEventListener('hashchange', mount);
})();
