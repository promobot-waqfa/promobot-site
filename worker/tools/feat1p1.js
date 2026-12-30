/* PromoBot - features section (after the hero). Green #00E356, SVG only, no emoji. */
(function () {
  if (window.__pbFeat1) return;
  window.__pbFeat1 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var C = "#00E356";

  function ic(p) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="' + C + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>";
  }
  var IC = {
    ticket: ic('<path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M12 6v12"/>'),
    shield: ic('<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>'),
    form: ic('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h5"/>'),
    level: ic('<path d="M4 18h3v-4H4zM10.5 18h3V9h-3zM17 18h3V5h-3z"/>'),
    store: ic('<path d="M4 9h16l-1.5 10H5.5z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>'),
    chart: ic('<path d="M4 19h16"/><path d="M7 16V9M12 16V5M17 16v-4"/>')
  };

  var CARDS = [
    { i: "ticket", t: "\u0627\u0644\u062a\u0630\u0627\u0643\u0631", d: "\u062a\u0630\u0643\u0631\u0629 \u0628\u0631\u0633\u0627\u0644\u0629 \u0648\u0627\u062d\u062f\u0629\u060c \u0642\u0646\u0627\u0629 \u062e\u0627\u0635\u0629 \u062a\u0646\u0641\u062a\u062d \u0648\u062d\u062f\u0647\u0627\u060c \u0627\u0633\u062a\u0644\u0627\u0645 \u0648\u0625\u063a\u0644\u0627\u0642 \u0648\u062a\u0642\u064a\u064a\u0645.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>\u0627\u0644\u064a\u0648\u0645 \u0661\u0662:\u0664\u0660</span></div><div class="pbfm-e"><b>\u062a\u0630\u0643\u0631\u0629 #0142</b><p>\u0642\u0646\u0627\u0629 \u062e\u0627\u0635\u0629 \u0644\u0643 \u0648\u0644\u0644\u0641\u0631\u064a\u0642. \u0627\u0643\u062a\u0628 \u0633\u0624\u0627\u0644\u0643 \u0648\u0628\u064a\u0648\u0635\u0644\u0643 \u0631\u062f.</p><div class="pbfm-b"><span>\u0627\u0633\u062a\u0644\u0627\u0645</span><span>\u0625\u063a\u0644\u0627\u0642</span></div></div>' },
    { i: "shield", t: "\u0627\u0644\u062d\u0645\u0627\u064a\u0629", d: "\u0633\u0628\u0627\u0645 \u0648\u0631\u0648\u0627\u0628\u0637 \u0648\u062f\u0639\u0648\u0627\u062a \u062a\u0646\u062d\u062c\u0628 \u0642\u0628\u0644 \u0645\u0627 \u062a\u0648\u0635\u0644\u060c \u0648\u0633\u062c\u0644 \u0628\u0643\u0644 \u062d\u0627\u0644\u0629.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>log</span></div><div class="pbfm-e"><b>\u062d\u062c\u0628 \u062a\u0644\u0642\u0627\u0626\u064a</b><p>\u0663 \u0631\u0633\u0627\u0626\u0644 \u0641\u064a\u0647\u0627 \u0631\u0648\u0627\u0628\u0637 \u2014 \u0627\u0646\u062d\u062c\u0628\u062a \u0642\u0628\u0644 \u0627\u0644\u0646\u0634\u0631.</p></div>' },
    { i: "form", t: "\u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0631\u0627\u062a", d: "\u0623\u0633\u0626\u0644\u0629 \u0644\u0643\u0644 \u0646\u0648\u0639\u060c \u0648\u0627\u0644\u0631\u062f\u0648\u062f \u062a\u0648\u0635\u0644 \u0645\u0631\u062a\u0628\u0629 \u062f\u0627\u062e\u0644 \u0642\u0646\u0627\u0629 \u0627\u0644\u0625\u062f\u0627\u0631\u0629.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>forms</span></div><div class="pbfm-e"><b>\u0631\u062f \u062c\u062f\u064a\u062f</b><p>\u0627\u0644\u0627\u0633\u0645: \u0633\u0627\u0631\u0629 \u00b7 \u0627\u0644\u0646\u0648\u0639: \u0634\u0631\u0627\u0643\u0629 \u00b7 \u00ab\u062c\u0627\u0647\u0632\u064a\u0646 \u0646\u0628\u062f\u0623\u00bb.</p></div>' },
    { i: "level", t: "\u0627\u0644\u0645\u0633\u062a\u0648\u064a\u0627\u062a \u0648\u0627\u0644\u0633\u062a\u0631\u064a\u0643", d: "\u062e\u0628\u0631\u0629 \u0645\u0646 \u0627\u0644\u0634\u0627\u062a \u0648\u0627\u0644\u0635\u0648\u062a\u060c \u0631\u062a\u0628 \u062a\u0644\u0642\u0627\u0626\u064a\u0629\u060c \u0648\u062a\u0648\u0628 \u064a\u062a\u062d\u0633\u0628 \u0644\u062d\u0638\u064a\u0627\u064b.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>/top</span></div><div class="pbfm-e"><b>\u0627\u0644\u0645\u062a\u0635\u062f\u0631\u0648\u0646</b><p>\u0661) \u0644\u064a\u0646\u0627 \u2014 \u0661\u0662\u0664\u0660 \u062e\u0628\u0631\u0629 \u00b7 \u0662) \u0639\u0645\u0631 \u2014 \u0669\u0668\u0660</p></div>' },
