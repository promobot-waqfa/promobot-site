/* ============================================================================
   PromoBot — صفحة البريميوم (نسخة المنتج الكاملة)
   تحل محل viewPremium القديمة، وتشتغل للزائر غير المسجل وللعضو المسجل.
   تعتمد على نفس مسارات الشراء والإهداء الموجودة في الموقع (data-plan / gift flow).
   لا تغيّر أي سعر: الأسعار كلها تجي من /api/premium/plans.
   ============================================================================ */
(function () {
  "use strict";

  var P2 = { mounted: 0, busy: 0 };

  function isEn() { try { return LANG === "en"; } catch (e) { return false; } }
  function T(ar, en) { return isEn() ? en : ar; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toAr(s) { return String(s).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".charAt(+d); }).replace(/,/g, "٬"); }
  function n(x) { var s; try { s = fmt(x); } catch (e) { s = String(x == null ? 0 : x); } return isEn() ? s : toAr(s); }
  function dstr(ms) { try { return dateStr(ms); } catch (e) { return ""; } }
  function logged() { try { return !!token(); } catch (e) { return false; } }
  function me() { return (typeof S !== "undefined" && S.me) || null; }
  function plans() { return (typeof S !== "undefined" && S.plans) || []; }
  function couponPct() {
    var c = (typeof S !== "undefined" && S.shopData && Number(S.shopData.coupon)) || 0;
    return c > 0 && c < 100 ? Math.round(c) : 0;
  }

  /* ---------- أيقونات (SVG، بدون إيموجي) ---------- */
  var I = {
    bolt: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z"/></svg>',
    diamond: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6 3h12l3 6-9 12L3 9l3-6z"/><path d="M3 9h18M9 3l-1.5 6L12 21l4.5-12L15 3"/></svg>',
    gift: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7S9.5 3 7.5 3 5 6 7 7h5zM12 7s2.5-4 4.5-4S19 6 17 7h-5z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    voice: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 3v18M8 7v10M4 10v4M16 7v10M20 10v4"/></svg>',
    roles: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M20.6 13.4 12 22l-9-9V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.4"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"/><path d="M12 6v12"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    tax: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M19 5 5 19"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>',
    crown: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 18h18M4 8l4 4 4-6 4 6 4-4v8H4z"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 12.5 5.5 5.5L20 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.1"/></svg>'
  };

  /* ---------- أرقام حقيقية من إعدادات البوت (utils/premium.js) ---------- */
  var LIM = { giveaways: 3, autorespond: 10, scheduled: 1, tempVoice: 1, reactionRoles: 5, social: 3 };

  var UNLOCKS = [
    { ic: "bolt", ar: "خبرة مضاعفة", en: "Double XP", arD: "ضِعف الخبرة من كل رسالة وكل دقيقة في الرومات الصوتية.", enD: "2× XP from every message and every minute in voice." },
    { ic: "diamond", ar: "دايموند أكثر", en: "More diamonds", arD: "١.٥× على الدايموند اللي تجمعه من البوت.", enD: "1.5× on the diamonds you earn in the bot." },
    { ic: "gift", ar: "قيف أواي بلا حدود", en: "Unlimited giveaways", arD: "المجاني ٣ قيف أواي نشطة — البريميوم بلا سقف.", enD: "Free plan: 3 active giveaways. Premium: no cap." },
    { ic: "chat", ar: "ردود تلقائية بلا حدود", en: "Unlimited auto-replies", arD: "المجاني ١٠ ردود — البريميوم بلا سقف.", enD: "Free plan: 10 auto-replies. Premium: no cap." },
    { ic: "clock", ar: "رسائل مجدولة بلا حدود", en: "Unlimited scheduled messages", arD: "المجاني رسالة وحدة — البريميوم بلا سقف.", enD: "Free plan: 1 scheduled message. Premium: no cap." },
    { ic: "voice", ar: "قنوات صوت مؤقتة بلا حدود", en: "Unlimited temp voice", arD: "المجاني قناة وحدة — البريميوم بلا سقف.", enD: "Free plan: 1 temp channel. Premium: no cap." },
    { ic: "roles", ar: "رياكشن رولز بلا حدود", en: "Unlimited reaction roles", arD: "المجاني ٥ رسائل رياكشن رول — البريميوم بلا سقف.", enD: "Free plan: 5 reaction-role messages. Premium: no cap." },
    { ic: "bell", ar: "تنبيهات سوشيال بلا حدود", en: "Unlimited social alerts", arD: "المجاني ٣ حسابات — البريميوم بلا سقف.", enD: "Free plan: 3 accounts. Premium: no cap." },
    { ic: "ticket", ar: "تذاكر أسرع", en: "Faster tickets", arD: "أولوية أعلى في الطابور، و٣ فتحات إضافية لكل عضو.", enD: "Higher queue priority and 3 extra open tickets per member." },
    { ic: "chart", ar: "تحليلات السيرفر", en: "Server analytics", arD: "نمو الأعضاء، أنشط الساعات، وأكثر الأوامر — صفحة كاملة.", enD: "Member growth, busiest hours and top commands, on their own page." },
    { ic: "tax", ar: "ضريبة متجر أقل", en: "Lower store tax", arD: "نسبة أقل على كل بيعة في متجرك.", enD: "A smaller cut on every sale in your store." },
    { ic: "crown", ar: "اسم ذهبي وشارة", en: "Gold name and badge", arD: "اسمك ذهبي مع تاج في البروفايل والمتصدرين.", enD: "Your name in gold with a crown in profiles and leaderboards." }
  ];

  var CMP = [
    { ar: "الخبرة (XP)", en: "XP", free: "×1", prem: "×2" },
    { ar: "الدايموند", en: "Diamonds", free: "×1", prem: "×1.5" },
    { ar: "قيف أواي نشطة", en: "Active giveaways", free: String(LIM.giveaways), premU: 1 },
    { ar: "ردود تلقائية", en: "Auto-replies", free: String(LIM.autorespond), premU: 1 },
    { ar: "رسائل مجدولة", en: "Scheduled messages", free: String(LIM.scheduled), premU: 1 },
    { ar: "قنوات صوت مؤقتة", en: "Temp voice channels", free: String(LIM.tempVoice), premU: 1 },
    { ar: "رياكشن رولز", en: "Reaction roles", free: String(LIM.reactionRoles), premU: 1 },
    { ar: "تنبيهات سوشيال", en: "Social alerts", free: String(LIM.social), premU: 1 },
    { ar: "أولوية التذاكر", en: "Ticket priority", freeAr: "عادية", freeEn: "Normal", premAr: "عالية", premEn: "High" },
    { ar: "فتحات تذاكر إضافية", en: "Extra open tickets", free: "0", prem: "3" },
    { ar: "تحليلات السيرفر", en: "Server analytics", free: false, prem: true },
    { ar: "ضريبة المتجر", en: "Store tax", freeAr: "الأساسية", freeEn: "Base", premAr: "أقل", premEn: "Lower" }
  ];

  var EARN = [
    { ic: "diamond", ar: "الهدية اليومية", en: "Daily reward", arD: "من ٣ إلى ١٥ دايموند يوميًا، وتزيد كل يوم تواصل فيه السلسلة.", enD: "3 to 15 diamonds a day, rising as your streak grows." },
    { ic: "gift", ar: "الألعاب والقيف أواي", en: "Games and giveaways", arD: "ألعاب البوت وجوائز القيف أواي كلها دايموند.", enD: "Bot games and giveaway prizes all pay in diamonds." },
    { ic: "roles", ar: "متجرك", en: "Your store", arD: "بيع منتجاتك في المتجر — كل بيعة تدخل رصيدك.", enD: "Sell your products in the store; every sale credits your balance." },
    { ic: "chat", ar: "التحويلات", en: "Transfers", arD: "استقبل دايموند من أي حساب ثاني في البوت.", enD: "Receive diamonds from any other account in the bot." },
    { ic: "crown", ar: "الشريك", en: "Partner", arD: "١٠٠ دايموند كل أسبوع و١٤ يوم بريميوم مع برنامج الشركاء.", enD: "100 diamonds a week and 14 days of premium in the partner program." }
  ];

  var FAQ = [
    { qAr: "هل يتجدد تلقائيًا؟", qEn: "Does it auto-renew?",
      aAr: "لا. تختار المدة وتدفع بالدايموند مرة وحدة، وينتهي وقت ما ينتهي بدون أي خصم تلقائي.",
      aEn: "No. You pick a duration, pay in diamonds once, and it ends when it ends. Nothing is charged automatically." },
    { qAr: "وش يصير بعد ما ينتهي؟", qEn: "What happens when it ends?",
      aAr: "ترجع الحدود المجانية على الميزات اللي لها سقف. بياناتك ومحتواك — تذاكر، منتجات، رتب — كلها تبقى زي ما هي.",
      aEn: "The capped features go back to the free limits. Your data stays: tickets, products and roles are untouched." },
    { qAr: "البريميوم على حسابي ولا على سيرفري؟", qEn: "Is premium on my account or my server?",
      aAr: "على حسابك. وكل سيرفر أنت مالكه ياخذ مزايا البريميوم طول ما هو نشط.",
      aEn: "On your account. Every server you own gets the premium perks while it is active." },
    { qAr: "أقدر أسترد فلوسي؟", qEn: "Can I get it back?",
      aAr: "تقدر تطلب استرداد من صفحة إدارة الاشتراك، ويحسب لك الباقي من المدة.",
      aEn: "You can request a refund from the subscription page; the remaining time is calculated for you." },
    { qAr: "أقدر أهديه لصاحبي؟", qEn: "Can I gift it?",
      aAr: "تقدر. تحدد حسابه وتختار المدة، وينزل البريميوم على حسابه هو. الإهداء نهائي وما يرجع.",
      aEn: "Yes. Pick their account and duration; it lands on their account. Gifts are final and non-refundable." },
    { qAr: "من وين أجيب الدايموند؟", qEn: "Where do diamonds come from?",
      aAr: "من البوت نفسه: الهدية اليومية، الألعاب، متجرك، والتحويلات. ما تحتاج بطاقة ولا دفع.",
      aEn: "From the bot itself: daily rewards, games, your store and transfers. No card and no payment needed." }
  ];

  /* ---------- CSS ---------- */
  function p2Style() {
    if (document.getElementById("p2css")) return;
    var s = document.createElement("style");
    s.id = "p2css";
    s.textContent = [
      ".p2{display:flex;flex-direction:column;gap:14px}",
      "#view:has(> .p2[data-prem-page]) > .lv7{display:none !important}",
      ".p2-hero{position:relative;overflow:hidden;border:1px solid var(--line);border-radius:20px;padding:22px 20px;background:radial-gradient(120% 140% at 85% 0%,rgba(0,255,94,.13),rgba(0,255,94,0) 60%),linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.012))}",
      ".p2-eyebrow{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:800;letter-spacing:.3px;color:var(--neon);border:1px solid var(--line);background:rgba(0,255,94,.08);border-radius:999px;padding:5px 11px}",
      ".p2-h1{margin:12px 0 6px;font-size:26px;line-height:1.35;font-weight:800;letter-spacing:-.2px}",
      ".p2-lead{margin:0;color:var(--muted);font-size:13px;line-height:1.95;max-width:62ch}",
      ".p2-status{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:18px;padding:15px;border:1px solid var(--line-2);border-radius:16px;background:rgba(0,0,0,.22)}",
      ".p2-status.on{border-color:rgba(0,255,94,.38);background:rgba(0,255,94,.055)}",
      ".p2-k{font-size:11px;color:var(--muted);letter-spacing:.2px}",
      ".p2-days{font-size:30px;font-weight:800;color:var(--neon);line-height:1.1}",
      ".p2-bal{display:inline-flex;align-items:center;gap:7px;font-size:19px;font-weight:800;color:var(--gold)}",
      ".p2-sec{border:1px solid var(--line-2);border-radius:18px;padding:18px;background:rgba(255,255,255,.022)}",
      ".p2-sec-h{display:flex;align-items:center;gap:9px;justify-content:space-between;flex-wrap:wrap;margin-bottom:14px}",
      ".p2-sec-t{font-size:15px;font-weight:800}",
      ".p2-sec-s{font-size:12px;color:var(--muted);line-height:1.8;margin-top:4px}",
      ".p2-plans{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}",
      ".p2-plan{position:relative;display:flex;flex-direction:column;gap:7px;border:1px solid var(--line-2);border-radius:16px;padding:22px 14px 15px;background:rgba(255,255,255,.025);cursor:pointer;transition:transform .16s ease,border-color .18s ease,box-shadow .18s ease;text-align:start;min-height:206px}",
      ".p2-plan:hover{transform:translateY(-2px);border-color:rgba(0,255,94,.42);box-shadow:0 16px 40px rgba(0,255,94,.09)}",
      ".p2-plan.best{border-color:rgba(0,255,94,.5);background:linear-gradient(180deg,rgba(0,255,94,.09),rgba(255,255,255,.02) 62%)}",
      ".p2-plan:focus-visible{outline:2px solid var(--neon);outline-offset:2px}",
      ".p2-ribbon{position:absolute;top:-9px;inset-inline-start:12px;background:var(--neon);color:#04150a;font-size:10px;font-weight:800;padding:3px 9px;border-radius:999px;white-space:nowrap}",
      ".p2-dur{font-size:12.5px;color:var(--muted);font-weight:700}",
      ".p2-price{display:flex;align-items:center;gap:6px;font-size:23px;font-weight:800}",
      ".p2-price .diamond{width:.6em;height:.6em}",
      ".p2-per{font-size:11px;color:var(--muted)}",
      ".p2-save{font-size:11px;font-weight:800;color:var(--neon)}",
      ".p2-cta{margin-top:auto;width:100%;justify-content:center;text-decoration:none;font-size:12.5px;padding:10px 12px}",
      ".p2-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}",
      ".p2-feat{display:flex;gap:11px;align-items:flex-start;padding:13px;border:1px solid var(--line-2);border-radius:14px;background:rgba(255,255,255,.02)}",
      ".p2-ico{width:34px;height:34px;flex:0 0 auto;border-radius:11px;display:grid;place-items:center;background:rgba(0,255,94,.10);color:var(--neon);border:1px solid rgba(0,255,94,.18)}",
      ".p2-ft{font-size:13px;font-weight:800;margin-bottom:3px}",
      ".p2-fd{font-size:11.5px;color:var(--muted);line-height:1.8}",
      ".p2-tblwrap{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid var(--line-2);border-radius:14px}",
      ".p2-tbl{width:100%;border-collapse:collapse;font-size:12.5px;min-width:420px}",
      ".p2-tbl th,.p2-tbl td{padding:11px 12px;text-align:start;border-bottom:1px solid var(--line-2)}",
      ".p2-tbl thead th{font-size:11px;color:var(--muted);font-weight:700;background:rgba(0,0,0,.18)}",
      ".p2-tbl thead th.p2-col-p{color:var(--neon)}",
      ".p2-tbl tbody tr:last-child td{border-bottom:0}",
      ".p2-tbl td.p2-col-p{color:var(--neon);font-weight:700}",
      ".p2-tbl td.p2-col-f{color:var(--muted)}",
      ".p2-yes{color:var(--neon);display:inline-flex;align-items:center;gap:5px}",
      ".p2-no{color:#6d7f74;display:inline-flex;align-items:center;gap:5px}",
      ".p2-earn{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}",
      ".p2-giftrow{display:flex;gap:8px;flex-wrap:wrap}",
      ".p2-giftrow input{flex:1 1 220px;min-width:0;height:42px;padding:0 14px;border-radius:12px;border:1px solid var(--line-2);background:rgba(0,0,0,.35);color:var(--text);font-size:13px;font-family:inherit}",
      ".p2-giftrow input:focus{outline:none;border-color:rgba(0,255,94,.5)}",
      ".p2-faq{border:1px solid var(--line-2);border-radius:14px;overflow:hidden;background:rgba(255,255,255,.02)}",
      ".p2-faq details{border-bottom:1px solid var(--line-2)}",
      ".p2-faq details:last-child{border-bottom:0}",
      ".p2-faq summary{cursor:pointer;padding:13px 14px;font-size:13px;font-weight:700;list-style:none;display:flex;justify-content:space-between;gap:10px;align-items:center;color:var(--text);background:transparent}",
      ".p2-faq summary::-webkit-details-marker{display:none}",
      ".p2-faq summary:after{content:'+';color:var(--neon);font-weight:800;font-size:15px}",
      ".p2-faq details[open] summary:after{content:'\\2212'}",
      ".p2-faq .p2-a{padding:0 14px 14px;font-size:12.5px;color:var(--muted);line-height:1.95}",
      ".p2-note{display:flex;gap:8px;align-items:flex-start;font-size:11.5px;color:var(--muted);line-height:1.8}",
      ".p2-note svg{flex:0 0 auto;margin-top:2px;color:var(--muted)}",
      ".p2-chip{display:inline-flex;align-items:center;gap:4px;font-size:10px;font-weight:800;color:var(--gold);border:1px solid rgba(255,211,92,.45);background:rgba(255,211,92,.08);border-radius:999px;padding:3px 8px;vertical-align:middle}",
      "@media(max-width:760px){.p2-plans{grid-template-columns:repeat(2,1fr)}.p2-h1{font-size:22px}.p2-hero{padding:18px 15px}.p2-sec{padding:15px}}",
      "@media(max-width:420px){.p2-plans{grid-template-columns:1fr 1fr;gap:8px}.p2-plan{padding:13px 11px}.p2-price{font-size:19px}.p2-days{font-size:26px}}"
    ].join("");
    document.head.appendChild(s);
  }

  /* ---------- الحالة ---------- */
  function statusHTML() {
    var m = me();
    if (!logged()) {
      return '<div class="p2-status">' +
        '<div style="flex:1 1 220px;min-width:0">' +
          '<div class="p2-k">' + T("حالتك", "Your status") + '</div>' +
          '<div style="font-weight:800;font-size:15px;margin-top:5px">' + T("سجّل الدخول عشان تفعّل البريميوم", "Sign in to activate premium") + '</div>' +
          '<div class="p2-fd" style="margin-top:4px">' + T("الباقات والأسعار تحت قدامك — التحقق فقط يحتاج حسابك في ديسكورد.", "Plans and prices are below; only activation needs your Discord account.") + '</div>' +
        '</div>' +
        '<a class="btn btn-primary" style="width:auto;padding:11px 20px;text-decoration:none" href="/login/">' + T("تسجيل الدخول بديسكورد", "Sign in with Discord") + '</a>' +
      '</div>';
    }
    var prem = (m && m.premium) || {};
    var active = !!(prem.active && Number(prem.expires_at) > Date.now());
    var days = active ? Math.max(0, Math.ceil((Number(prem.expires_at) - Date.now()) / 86400000)) : 0;
    var bal = '<div style="text-align:end">' +
      '<div class="p2-k">' + T("رصيدك", "Your balance") + '</div>' +
      '<div class="p2-bal"><span class="diamond"></span>' + n(m ? m.diamonds : 0) + '</div>' +
      (couponPct() ? '<div class="p2-save" style="margin-top:4px">' + T("كوبون " + couponPct() + "% على الشراء", couponPct() + "% coupon on purchase") + '</div>' : '') +
      '</div>';
    if (active) {
      return '<div class="p2-status on">' +
        '<div style="flex:1 1 190px;min-width:0">' +
          '<div class="p2-k">' + T("بريميومك نشط", "Premium is active") + '</div>' +
          '<div class="p2-days">' + T("باقي " + n(days) + " يوم", n(days) + " days left") + '</div>' +
          '<div class="p2-fd" style="margin-top:4px">' + T("ينتهي " + dstr(Number(prem.expires_at)), "Ends " + dstr(Number(prem.expires_at))) + '</div>' +
        '</div>' + bal +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<a class="btn btn-ghost" style="width:auto;padding:10px 16px;text-decoration:none" href="#/manage">' + T("إدارة الاشتراك", "Manage subscription") + '</a>' +
          '<button class="btn btn-primary" type="button" data-p2-scroll="p2plans" style="width:auto;padding:10px 16px">' + T("مدّد المدة", "Extend") + '</button>' +
        '</div>' +
      '</div>';
    }
    return '<div class="p2-status">' +
      '<div style="flex:1 1 190px;min-width:0">' +
        '<div class="p2-k">' + T("حالتك", "Your status") + '</div>' +
        '<div style="font-weight:800;font-size:15px;margin-top:5px">' + T("أنت على الخطة المجانية", "You are on the free plan") + '</div>' +
        '<div class="p2-fd" style="margin-top:4px">' + T("اختر مدة تحت وفعّله من رصيدك بالدايموند.", "Pick a duration below and activate it from your diamond balance.") + '</div>' +
      '</div>' + bal +
    '</div>';
  }

  function plansHTML() {
    var list = plans();
    if (!list.length) {
      return '<div class="p2-plans">' + [0, 1, 2, 3].map(function () {
        return '<div class="skel" style="height:132px;border-radius:16px"></div>';
      }).join("") + '</div>';
    }
    var best = null, bestSaving = -1;
    list.forEach(function (p) { var s = Number(p.saving) || 0; if (s > bestSaving) { bestSaving = s; best = p.id; } });
    var cpn = couponPct();
    var signedIn = logged();
    var cards = list.map(function (p) {
      var price = Number(p.price) || 0;
      var days = Number(p.days) || 0;
      var per = days ? Math.round(price / days * 30) : 0;
      var eff = cpn > 0 ? Math.max(1, Math.round(price * (100 - cpn) / 100)) : price;
      var save = Number(p.saving) || 0;
      var isBest = p.id === best && bestSaving > 0;
      var label = days === 7 ? T("أسبوع", "1 week") : days === 30 ? T("شهر", "1 month") : days === 90 ? T("٣ أشهر", "3 months") : days === 365 ? T("سنة كاملة", "1 year") : (n(days) + " " + T("يوم", "days"));
      var btn = signedIn
        ? '<button class="btn btn-primary p2-cta" type="button" data-plan="' + esc(p.id) + '">' + T("اختر", "Choose") + '</button>'
        : '<a class="btn btn-primary p2-cta" href="/login/">' + T("سجّل الدخول", "Sign in") + '</a>';
      return '<div class="p2-plan' + (isBest ? " best" : "") + '" data-plan-card="' + esc(p.id) + '">' +
        (isBest ? '<span class="p2-ribbon">' + T("أفضل قيمة", "Best value") + '</span>' : "") +
        '<div class="p2-dur">' + esc(label) + '</div>' +
        '<div class="p2-price"><span class="diamond"></span>' + n(eff) +
          (cpn > 0 ? ' <s style="font-size:12px;font-weight:600;color:var(--muted);opacity:.75">' + n(price) + '</s>' : "") +
        '</div>' +
        '<div class="p2-per">' + T("≈ " + n(per) + " دايموند / شهر", "≈ " + n(per) + " diamonds / month") + '</div>' +
        '<div class="p2-per">' + T(n(Math.round(eff / Math.max(1, days))) + " دايموند / يوم", n(Math.round(eff / Math.max(1, days))) + " diamonds / day") + '</div>' +
        (save > 0 ? '<div class="p2-save">' + T("توفير " + toAr(save) + "٪ عن الأسبوعي", save + "% cheaper than weekly") + '</div>' : '<div class="p2-save" style="color:var(--muted);font-weight:600">' + T("الأساس", "Base rate") + '</div>') +
        btn +
      '</div>';
    }).join("");
    return '<div class="p2-plans">' + cards + '</div>';
  }

  function unlocksHTML() {
    return '<div class="p2-grid">' + UNLOCKS.map(function (f) {
      return '<div class="p2-feat"><div class="p2-ico">' + (I[f.ic] || I.check) + '</div>' +
        '<div><div class="p2-ft">' + esc(T(f.ar, f.en)) + '</div><div class="p2-fd">' + esc(T(f.arD, f.enD)) + '</div></div></div>';
    }).join("") + '</div>';
  }

  function compareHTML() {
    var rows = CMP.map(function (r) {
      function cell(v, alt) {
        if (v === true) return '<span class="p2-yes">' + I.check + '</span>';
        if (v === false) return '<span class="p2-no">' + I.x + '</span>';
        if (alt) return esc(T(alt[0], alt[1]));
        return esc(v);
      }
      var free = r.free !== undefined ? r.free : null;
      var prem = r.prem !== undefined ? r.prem : null;
      var freeAlt = r.freeAr ? [r.freeAr, r.freeEn] : null;
      var premAlt = r.premAr ? [r.premAr, r.premEn] : (r.premU ? ['بلا حدود', 'Unlimited'] : null);
      return '<tr><td>' + esc(T(r.ar, r.en)) + '</td><td class="p2-col-f">' + cell(free, freeAlt) + '</td><td class="p2-col-p">' + cell(prem, premAlt) + '</td></tr>';
    }).join("");
    return '<div class="p2-tblwrap"><table class="p2-tbl"><thead><tr>' +
      '<th>' + T("الميزة", "Feature") + '</th><th>' + T("مجاني", "Free") + '</th><th class="p2-col-p">' + T("بريميوم", "Premium") + '</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function earnHTML() {
    return '<div class="p2-earn">' + EARN.map(function (e) {
      return '<div class="p2-feat"><div class="p2-ico">' + (I[e.ic] || I.diamond) + '</div>' +
        '<div><div class="p2-ft">' + esc(T(e.ar, e.en)) + '</div><div class="p2-fd">' + esc(T(e.arD, e.enD)) + '</div></div></div>';
    }).join("") + '</div>';
  }

  function giftHTML() {
    if (!logged()) return "";
    return '<section class="p2-sec" id="p2gift">' +
      '<div class="p2-sec-h"><div><div class="p2-sec-t">' + I.gift + ' ' + T("أهدِ بريميوم لحساب ثاني", "Gift premium to another account") + '</div>' +
      '<div class="p2-sec-s">' + T("يدخل على حساب الشخص اللي تختاره هو، مو حسابك.", "It lands on the account you pick, not yours.") + '</div></div></div>' +
      '<div class="p2-giftrow"><input id="giftId" type="text" inputmode="numeric" autocomplete="off" maxlength="20" placeholder="' + T("آيدي حساب ديسكورد", "Discord account ID") + '">' +
      '<button class="btn btn-primary" id="giftSearch" type="button" style="width:auto;padding:0 18px;height:42px">' + T("بحث", "Search") + '</button></div>' +
      '<div id="giftBox" style="margin-top:12px"></div>' +
      '<div class="p2-note" style="margin-top:10px">' + I.info + '<span>' + T("الإهداء نهائي وما يرجع، ويخصم من رصيدك أنت.", "Gifts are final and non-refundable, and are charged to your balance.") + '</span></div>' +
    '</section>';
  }

  function faqHTML() {
    return '<div class="p2-faq">' + FAQ.map(function (f) {
      return '<details><summary>' + esc(T(f.qAr, f.qEn)) + '</summary><div class="p2-a">' + esc(T(f.aAr, f.aEn)) + '</div></details>';
    }).join("") + '</div>';
  }

  function pageHTML() {
    var list = plans();
    var from = list.length ? Math.min.apply(null, list.map(function (p) { return Number(p.price) || 0; })) : 0;
    return '<div class="p2" data-prem-page="1">' +
      '<section class="p2-hero">' +
        '<span class="p2-eyebrow">' + I.crown + ' ' + T("بريميوم PromoBot", "PromoBot Premium") + '</span>' +
        '<h1 class="p2-h1">' + T("كل شي في البوت، بلا سقف.", "Everything in the bot, with no caps.") + '</h1>' +
        '<p class="p2-lead">' + T(
          "بريميوم واحد يفتح الحدود الأعلى والمزايا اليومية — بالدايموند اللي تجمعه من البوت نفسه. بدون بطاقة، وبدون تجديد تلقائي.",
          "One premium tier that lifts the caps and adds the daily perks — paid in diamonds you earn inside the bot. No card, no auto-renewal."
        ) + '</p>' +
        statusHTML() +
      '</section>' +

      '<section class="p2-sec" id="p2plans">' +
        '<div class="p2-sec-h"><div><div class="p2-sec-t">' + T("اختر المدة", "Choose a duration") + '</div>' +
        '<div class="p2-sec-s">' + (from ? T("تبدأ من " + n(from) + " دايموند. كل الأسعار بالدايموند، مرة وحدة.", "From " + n(from) + " diamonds. One payment, no renewal.") : T("الأسعار بالدايموند، مرة وحدة.", "Prices are in diamonds, paid once.")) + '</div></div></div>' +
        plansHTML() +
        '<div class="p2-note" style="margin-top:12px">' + I.info + '<span>' + T("المدة تنضاف على بريميومك الحالي لو كان نشط — ما يضيع عليك شي.", "If premium is already active, the duration is added to what you have left.") + '</span></div>' +
      '</section>' +

      '<section class="p2-sec">' +
        '<div class="p2-sec-h"><div><div class="p2-sec-t">' + T("وش يفتح لك البريميوم", "What premium unlocks") + '</div>' +
        '<div class="p2-sec-s">' + T("الأرقام هي حدود البوت الفعلية، مو كلام تسويقي.", "These are the bot's real limits, not marketing lines.") + '</div></div></div>' +
        unlocksHTML() +
      '</section>' +

      '<section class="p2-sec">' +
        '<div class="p2-sec-h"><div><div class="p2-sec-t">' + T("مجاني مقابل بريميوم", "Free vs premium") + '</div></div></div>' +
        compareHTML() +
      '</section>' +

      '<section class="p2-sec">' +
        '<div class="p2-sec-h"><div><div class="p2-sec-t">' + T("كيف تجمع الدايموند", "How to earn diamonds") + '</div>' +
        '<div class="p2-sec-s">' + T("كلها من داخل البوت — ما تحتاج بطاقة ولا دفع.", "All of it inside the bot. No card, no payment.") + '</div></div></div>' +
        earnHTML() +
      '</section>' +

      giftHTML() +

      '<section class="p2-sec">' +
        '<div class="p2-sec-h"><div><div class="p2-sec-t">' + T("أسئلة متكررة", "Questions") + '</div></div></div>' +
        faqHTML() +
      '</section>' +
    '</div>';
  }

  /* ---------- التنصيب ---------- */
  function onPremRoute() {
    var h = (location.hash || "").replace(/^#/, "");
    return h === "/premium" || h === "/pricing" || h.indexOf("/premium?") === 0;
  }

  function mount(force) {
    if (!onPremRoute()) return false;
    var v = document.getElementById("view");
    if (!v) return false;
    p2Style();
    var already = v.querySelector("[data-prem-page]");
    if (already && !force) return true;
    v.innerHTML = pageHTML();
    Array.prototype.forEach.call(v.children, function (c) {
      if (c.className && /(^|\s)(lv7|lp)(\s|$)/.test(c.className)) c.parentNode.removeChild(c);
    });
    loadData();
    return true;
  }

  var loading = false;
  function loadData() {
    if (loading) return;
    loading = true;
    var jobs = [];
    if (!plans().length) jobs.push(Promise.resolve().then(function () { return loadPlans(); }).catch(function () {}));
    if (logged() && !me()) jobs.push(Promise.resolve().then(function () { return loadMe(true); }).catch(function () {}));
    if (logged() && !(typeof S !== "undefined" && S.shopData)) jobs.push(Promise.resolve().then(function () { return loadShop(); }).catch(function () {}));
    Promise.all(jobs).then(function () {
      loading = false;
      if (onPremRoute()) {
        var v = document.getElementById("view");
        if (v) { v.innerHTML = pageHTML(); }
      }
    }).catch(function () { loading = false; });
  }

  /* viewPremium: يستخدمها الراوتر بعد تسجيل الدخول */
  try {
    window.viewPremium = function () { p2Style(); return pageHTML(); };
  } catch (e) {}

  /* راوتر الزائر: #/premium و #/pricing يفتحون صفحة البريميوم */
  function hook() {
    var run = function () {
      if ((location.hash || '') === '#/pricing' && logged()) { location.hash = '#/premium'; return; }
      setTimeout(function () { mount(false); }, 90);
    };
    window.addEventListener("hashchange", run);
    document.addEventListener("click", function (e) {
      if (!e.target.closest) return;
      var pr = e.target.closest('a[href="#/pricing"]');
      if (pr) {
        e.preventDefault();
        if (location.hash !== '#/premium') location.hash = '#/premium';
        setTimeout(function () { mount(false); }, 60);
        return;
      }
      var a = e.target.closest('a[href="#/premium"]');
      if (a) setTimeout(function () { mount(false); }, 60);
      var sc = e.target.closest('[data-p2-scroll]');
      if (sc) {
        e.preventDefault();
        var el = document.getElementById(sc.getAttribute('data-p2-scroll'));
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      var card = e.target.closest('[data-plan-card]');
      if (card && !e.target.closest('[data-plan]')) {
        var pid = card.getAttribute('data-plan-card');
        if (!logged()) { location.href = '/login/'; return; }
        if (pid && typeof openConfirm === 'function') openConfirm(pid);
      }
    }, true);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
    else run();
    setTimeout(run, 700);
    setTimeout(run, 2000);
  }

  /* شارة البريميوم على كروت السيرفرات */
  function premiumActive() {
    var m = me();
    return !!(m && m.premium && m.premium.active && Number(m.premium.expires_at) > Date.now());
  }
  function guildChips() {
    if (!premiumActive()) return;
    var list = (typeof S !== "undefined" && S.guilds) || [];
    if (!list.length) return;
    var own = {};
    list.forEach(function (g) { if (g && g.owner) own[String(g.id)] = true; });
    document.querySelectorAll(".card.guild").forEach(function (card) {
      if (card.querySelector(".p2-chip")) return;
      var btn = card.querySelector("[data-manage],[data-invite]");
      var gid = btn ? String(btn.getAttribute("data-manage") || btn.getAttribute("data-invite") || "") : "";
      if (!gid || !own[gid]) return;
      var sub = card.querySelector(".gsub");
      if (!sub) return;
      var chip = document.createElement("span");
      chip.className = "p2-chip";
      chip.title = T("البريميوم على حسابك يغطي هذا السيرفر", "Your premium covers this server");
      chip.innerHTML = I.crown + T("بريميوم", "Premium");
      sub.insertBefore(chip, sub.firstChild);
    });
  }
  try {
    var _vs = window.viewServers;
    if (typeof _vs === "function" && !_vs.__p2) {
      var wrapped = function () { var out = _vs.apply(this, arguments); setTimeout(guildChips, 0); return out; };
      wrapped.__p2 = 1;
      window.viewServers = wrapped;
    }
  } catch (e) {}

  try {
    var _r = window.render;
    if (typeof _r === 'function' && !_r.__p2) {
      var rw = function () {
        var pr = _r.apply(this, arguments);
        Promise.resolve(pr).then(function () { setTimeout(function () { mount(false); guildChips(); }, 0); }).catch(function () {});
        return pr;
      };
      rw.__p2 = 1;
      window.render = rw;
    }
  } catch (e) {}

  hook();
  window.__p2 = { mount: mount, page: pageHTML, guildChips: guildChips };
})();
