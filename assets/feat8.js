/* PromoBot - numbers never block the page: 3s timeout, cached last-good values, never zero. */
(function () {
  if (window.__pbFeat8) return;
  window.__pbFeat8 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var KEY = "pbStatsLast";
  function cached() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || "null"); return (v && v.guilds > 0 && v.members > 0) ? v : null; } catch (e) { return null; }
  }
  function setNum(el, v) {
    if (v == null || !isFinite(v) || Number(v) <= 0) return;
    var t = Number(v).toLocaleString("en-US");
    if (el.textContent.trim() !== t) el.textContent = t;
  }
  function paint(s) {
    if (!s) return;
    var nodes = [].slice.call(document.querySelectorAll("#pbLd2Hero bdi")).slice(0, 3);
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var p = el.parentElement;
      var ctx = (p ? p.textContent : "") + (p && p.parentElement ? p.parentElement.textContent : "");
      if (ctx.indexOf("\u0623\u0645\u0631") >= 0) setNum(el, s.cmds);
      else if (ctx.indexOf("\u0639\u0636\u0648") >= 0) setNum(el, s.members);
      else if (ctx.indexOf("\u0633\u064a\u0631\u0641\u0631") >= 0) setNum(el, s.guilds);
    }
  }
  function fromCache() { var c = cached(); if (c) paint(c); }
  function timed(url) {
    var ctl = window.AbortController ? new AbortController() : null;
    var t = ctl ? setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 3000) : null;
    return fetch(url, { cache: "no-store", signal: ctl ? ctl.signal : undefined }).then(function (r) {
      if (t) clearTimeout(t);
      return r.json();
    }, function (e) { if (t) clearTimeout(t); throw e; });
  }
  setInterval(fromCache, 700);
  fromCache();
  timed(API + "/api/public").then(function (j) {
    var s = (j && j.stats) || {};
    var g = Number(s.guilds) || 0, m = Number(s.members) || 0;
    if (g > 0 && m > 0) {
      var prev = cached() || {};
      var next = { guilds: g, members: m, cmds: prev.cmds || null };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
      paint(next);
    }
  }).catch(function () {});
  timed(API + "/api/public/commands").then(function (j) {
    var n = (j && typeof j.count === "number") ? j.count : (j && j.commands ? j.commands.length : 0);
    if (n > 0) {
      var prev = cached() || {};
      var next = { guilds: prev.guilds || null, members: prev.members || null, cmds: n };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
      paint(next);
    }
  }).catch(function () {});
})();
