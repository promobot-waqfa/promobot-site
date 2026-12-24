/* PromoBot patch30 — Ticket ratings page (Arabic first, bilingual).
   Adds a ratings section to the admin tickets view, fed by the existing
   admin tickets endpoint plus the per-ticket detail endpoint (rating_full).
   Front-end only: no worker change, no new table. */
(function () {
  if (window.__pbRatings30) return;
  window.__pbRatings30 = 1;

  function EN() {
    try { if (typeof LANG !== 'undefined' && LANG) return LANG === 'en'; } catch (_) {}
    try { return document.documentElement.lang === 'en'; } catch (_) { return false; }
  }
  function T(ar, en) { return EN() ? en : ar; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function stars(n) { n = Math.max(0, Math.min(5, Math.trunc(Number(n) || 0))); var s = ''; for (var i = 0; i < 5; i++) s += i < n ? '★' : '☆'; return s; }
  function dt(ms) {
    if (!ms) return '—';
    try { return new Date(Number(ms)).toLocaleString(EN() ? 'en-GB' : 'ar-EG-u-nu-latn', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); }
    catch (_) { return '—'; }
  }
  function st() { try { return (typeof S !== 'undefined' && S) ? S : {}; } catch (_) { return {}; } }
  function gid() { var s = st(); return String(s.protGuild || ''); }
  function row(a, b, c) {
    return '<div style="display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid var(--line);border-radius:12px;margin-bottom:8px">'
      + '<div style="min-width:74px;color:var(--gold);font-size:15px;letter-spacing:1px">' + stars(a) + '</div>'
      + '<div style="flex:1;min-width:0">'
      + '<div style="font-size:13px"><b>#' + esc(b.num) + '</b> · ' + esc(b.title || '') + '</div>'
      + '<div style="font-size:11.5px;color:var(--muted);margin-top:3px">' + esc(b.owner || '') + ' · ' + esc(b.staff || T('لم يُستلم', 'unclaimed')) + ' · ' + dt(b.at) + '</div>'
      + (b.comment ? '<div style="font-size:12px;margin-top:6px;border-inline-start:3px solid var(--neon);padding-inline-start:8px">' + esc(b.comment) + '</div>' : '<div style="font-size:11.5px;color:var(--muted);margin-top:6px">' + T('دون تعليق', 'no comment') + '</div>')
      + '</div></div>';
  }

  function section() {
    return '<section class="card pad fade" id="pbRatings" style="margin-top:14px">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">'
      + '<b style="font-size:15px">' + T('تقييمات التذاكر', 'Ticket ratings') + '</b>'
      + '<button class="btn btn-ghost sm" id="pbRatingsRefresh">' + T('تحديث', 'Refresh') + '</button></div>'
      + '<div id="pbRatingsBody" style="margin-top:10px;font-size:12.5px;color:var(--muted)">' + T('يتم التحميل…', 'Loading…') + '</div>'
      + '</section>';
  }

  async function load() {
    var body = document.getElementById('pbRatingsBody');
    if (!body) return;
    var g = gid();
    if (!g) { body.innerHTML = '<div>' + T('حدّد سيرفراً أولاً من صفحة السيرفرات.', 'Pick a server first from the Servers page.') + '</div>'; return; }
    body.innerHTML = '<div>' + T('يتم التحميل…', 'Loading…') + '</div>';
    var list = [];
    try {
      var r = await api('/api/admin/tickets?guild=' + encodeURIComponent(g));
      list = (r && r.data && r.data.tickets) || [];
    } catch (_) {}
    if (!list.length) { body.innerHTML = '<div>' + T('ما فيه تذاكر لهذا السيرفر بعد.', 'No tickets for this server yet.') + '</div>'; return; }
    var rated = list.filter(function (t) { return Number(t.rating) > 0; });
    var closed = list.filter(function (t) { return t.status === 'closed'; });
    var unrated = closed.length - rated.length;
    var avg = rated.length ? (rated.reduce(function (a, b) { return a + Number(b.rating); }, 0) / rated.length).toFixed(1) : '—';
    var top = rated.slice(0, 80);
    var details = {};
    await Promise.all(top.map(async function (t) {
      try {
        var r = await api('/api/tickets/one?id=' + encodeURIComponent(t.id));
        if (r && r.ok && r.data && r.data.ticket) details[t.id] = r.data.ticket;
      } catch (_) {}
    }));
    var summary = '<div class="land-stats" style="margin-bottom:10px">'
      + '<div class="card"><b>' + (rated.length) + '</b><span>' + T('تقييم', 'ratings') + '</span></div>'
      + '<div class="card"><b>' + esc(avg) + '</b><span>' + T('المتوسط', 'average') + '</span></div>'
      + '<div class="card"><b>' + unrated + '</b><span>' + T('مغلقة بلا تقييم', 'closed, unrated') + '</span></div>'
      + '</div>';
    if (!rated.length) {
      body.innerHTML = summary + '<div>' + T('ما فيه تقييمات بعد. التقييم يجي بالخاص بعد إغلاق التذكرة.', 'No ratings yet. Members rate in DM after the ticket closes.') + '</div>';
      return;
    }
    var rows = top.map(function (t) {
      var d = details[t.id] || {};
      var rf = d.rating_full || {};
      return row(Number(rf.stars || t.rating), {
        num: t.local_num || t.num,
        title: t.title || '',
        owner: t.owner_name || t.owner_id || '',
        staff: t.claimed_by || (d.closed_by || ''),
        at: Number(rf.at || t.closed_at || t.updated_at) || 0,
        comment: String(rf.comment || '').trim()
      });
    }).join('');
    var note = rated.length > top.length ? '<div style="font-size:11.5px;color:var(--muted);margin-top:8px">' + T('تظهر آخر ' + top.length + ' تقييماً.', 'Showing the latest ' + top.length + ' ratings.') + '</div>' : '';
    body.innerHTML = summary + rows + note;
  }

  function hook() {
    var orig = window.viewAdminTickets;
    if (typeof orig !== 'function' || orig.__pbWrapped) return false;
    var wrapped = function () {
      var out = orig.apply(this, arguments);
      try {
        var s = st();
        if (s.me && s.protGuild && String(out).indexOf('id="pbRatings"') === -1) out = out + section();
      } catch (_) {}
      setTimeout(function () {
        var b = document.getElementById('pbRatingsRefresh');
        if (b && !b.__pbBound) { b.__pbBound = 1; b.addEventListener('click', function (e) { e.preventDefault(); load(); }); }
        if (document.getElementById('pbRatingsBody')) load();
      }, 120);
      return out;
    };
    wrapped.__pbWrapped = 1;
    window.viewAdminTickets = wrapped;
    return true;
  }

  if (!hook()) {
    var tries = 0;
    var iv = setInterval(function () { tries++; if (hook() || tries > 40) clearInterval(iv); }, 250);
  }
})();
