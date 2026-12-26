/* PromoBot patch50 — الخصم والإضافة صاروا عند البوت
   ---------------------------------------------------------------------------------------------
   كل عملية بالدايموند (شراء أو استلام) صارت مهمة للبوت. لو رد بسرعة، السيرفر يرجّع النتيجة كما هي.
   لو ما رد، السيرفر يرجّع 202 {pending:true, ref}: نعرض "جاري التأكيد" ونسأل /api/spend/state
   كل ثانيتين لين يوصل الرد. ما نغيّر أي رصيد محلياً، وما نعتبر العملية تمت قبل رد البوت.
   ونضيف rid لكل طلب POST حتى لو انعاد نفس الضغط ما ينخصم مرتين.
*/
(function () {
  if (window.__pbSpend50) return;
  window.__pbSpend50 = 1;

  var PB_API = (function () { try { if (window.PB_API) return String(window.PB_API); } catch (e) {} return "https://promobot.mohammed3032011q.workers.dev"; })();

  function pbApiFetch(path) {
    var opt = {};
    try { var t = localStorage.getItem("promobot_token"); if (t) opt.headers = { authorization: "Bearer " + t }; } catch (e) {}
    return fetch(PB_API + path, opt);
  }

  function lang() {
    try { if (typeof LANG !== "undefined" && LANG) return String(LANG) === "en" ? "en" : "ar"; } catch (e) {}
    try { var m = location.pathname.match(/^\/(en|ar)(\/|$)/); if (m) return m[1]; } catch (e) {}
    try { var v = localStorage.getItem("promobot_lang"); if (v === "en" || v === "ar") return v; } catch (e) {}
    return "ar";
  }
  function T(a, b) { return lang() === "en" ? b : a; }

  function box() {
    var el = document.getElementById("pbToast50");
    if (el) return el;
    el = document.createElement("div");
    el.id = "pbToast50";
    el.style.cssText = "position:fixed;z-index:99999;inset-inline:0;bottom:22px;margin:auto;max-width:min(92vw,520px);" +
      "background:#08130d;border:1px solid rgba(0,255,94,.42);border-radius:14px;padding:12px 16px;" +
      "color:#e9fff1;font-size:13px;line-height:1.9;text-align:center;box-shadow:0 10px 34px rgba(0,0,0,.55);display:none";
    document.body.appendChild(el);
    return el;
  }
  var hideT = null;
  function say(msg, ms) {
    try {
      var el = box();
      el.textContent = msg;
      el.style.display = "block";
      if (hideT) clearTimeout(hideT);
      hideT = setTimeout(function () { try { el.style.display = "none"; } catch (e) {} }, ms || 4500);
    } catch (e) {}
  }

  var MSG = {
    pending: function () { return T("جاري تأكيد العملية مع البوت…", "Confirming the operation with the bot…"); },
    done: function () { return T("تمت العملية.", "Done."); },
    poor: function () { return T("ما يكفي رصيدك من الدايموند لهذه العملية.", "You do not have enough diamonds for this."); },
    failed: function () { return T("ما تم الخصم، والعملية ما صارت. جرّب مرة ثانية بعد شوي.", "The payment did not go through, so nothing happened. Try again in a bit."); },
    payout: function () { return T("ما تم تأكيد الاستلام بعد. ما انخصم ولا انضاف لك شيء، وتقدر تجرّب بعد شوي.", "The payout is not confirmed yet. Nothing was charged or added, and you can try again in a bit."); },
    slow: function () { return T("العملية لسه قيد التأكيد. لو ما وصل التأكيد، ما ينخصم منك شيء، وتقدر تجرّب بعد شوي.", "The operation is still being confirmed. If it does not confirm, nothing is charged, and you can try again in a bit."); }
  };

  function poll(ref, tries) {
    var n = typeof tries === "number" ? tries : 0;
    if (n > 20) { say(MSG.slow(), 8000); return; }
    setTimeout(function () {
      pbApiFetch("/api/spend/state?ref=" + encodeURIComponent(ref))
        .then(function (r) { return r.json(); })
        .then(function (b) {
          var st = b && b.status;
          if (st === "done") {
            say(MSG.done(), 3500);
            try { if (typeof window.render === "function") window.render(); } catch (e) {}
            return;
          }
          if (st === "refused") {
            say(b.error === "insufficient" ? MSG.poor() : MSG.failed(), 6000);
            try { if (typeof window.render === "function") window.render(); } catch (e) {}
            return;
          }
          poll(ref, n + 1);
        })
        .catch(function () { poll(ref, n + 1); });
    }, n === 0 ? 900 : 2000);
  }

  function jsonResponse(obj, status) {
    try {
      return new Response(JSON.stringify(obj), { status: status || 200, headers: { "content-type": "application/json" } });
    } catch (e) { return null; }
  }

  function newRid() {
    try { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); } catch (e) { return String(Date.now()); }
  }

  var origFetch = window.fetch;
  if (typeof origFetch === "function") {
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : ((input && input.url) || "");
      var method = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
      if (url.indexOf("/api/") >= 0 && method !== "GET" && method !== "HEAD" && init && typeof init.body === "string" && init.body.charAt(0) === "{") {
        try {
          var b = JSON.parse(init.body);
          if (!b.rid) {
            b.rid = newRid();
            init = Object.assign({}, init, { body: JSON.stringify(b) });
          }
        } catch (e) {}
      }
      var p = origFetch.call(this, input, init);
      if (url.indexOf("/api/") < 0) return p;
      return p.then(function (res) {
        return res.clone().json().then(function (body) {
          if (res.status === 202 && body && body.pending && body.ref) {
            say(MSG.pending(), 4000);
            poll(body.ref);
            var fake = jsonResponse(Object.assign({}, body, { ok: true, pending: true }), 200);
            return fake || res;
          }
          if (res.status === 402 && body) {
            if (body.error === "not_enough" || body.error === "insufficient") say(MSG.poor(), 6000);
            else if (body.error === "payout_failed") say(MSG.payout(), 6000);
            else if (body.error === "debit_failed") say(MSG.failed(), 6000);
          }
          return res;
        }).catch(function () { return res; });
      });
    };
  }
})();
