    { i: "store", t: "\u0627\u0644\u0645\u062a\u062c\u0631", d: "\u0645\u0646\u062a\u062c\u0627\u062a \u0648\u0623\u0643\u0648\u0627\u062f \u0648\u062a\u0633\u0644\u064a\u0645 \u062a\u0644\u0642\u0627\u0626\u064a\u060c \u0648\u0627\u0644\u0631\u0635\u064a\u062f \u064a\u062a\u062e\u0635\u0645 \u0645\u0646 \u0646\u0641\u0633 \u0627\u0644\u062d\u0633\u0627\u0628.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>store</span></div><div class="pbfm-e"><b>\u0637\u0644\u0628 \u0645\u0643\u062a\u0645\u0644</b><p>\u062a\u0645 \u062e\u0635\u0645 \u0665\u0660 \u062f\u0627\u064a\u0645\u0648\u0646\u062f \u0648\u062a\u0633\u0644\u064a\u0645 \u0627\u0644\u0643\u0648\u062f.</p></div>' },
    { i: "chart", t: "\u0627\u0644\u062a\u062d\u0644\u064a\u0644\u0627\u062a", d: "\u0623\u0631\u0642\u0627\u0645 \u0633\u064a\u0631\u0641\u0631\u0643 \u062a\u062a\u062d\u062f\u0651\u062b \u0644\u062d\u0638\u064a\u0627\u064b: \u0623\u0639\u0636\u0627\u0621\u060c \u0631\u0633\u0627\u0626\u0644\u060c \u062a\u0641\u0627\u0639\u0644.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>analytics</span></div><div class="pbfm-e"><b>\u0627\u0644\u064a\u0648\u0645</b><p>+\u0664\u0668 \u0639\u0636\u0648 \u00b7 \u0661\u0662\u0663\u0660 \u0631\u0633\u0627\u0644\u0629 \u00b7 \u0630\u0631\u0648\u0629 \u0662\u0661:\u0660\u0660</p></div>' }
  ];

  function css() {
    if (document.getElementById("pbftCss")) return;
    var s = document.createElement("style");
    s.id = "pbftCss";
    s.textContent = [
      "#pbftSec{max-width:1080px;margin:34px auto 8px;padding:0 14px;font-family:inherit;color:#e8f5ec}",
      "#pbftSec .pbft-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:800;letter-spacing:.3px;color:" + C + ";background:rgba(0,227,86,.09);border:1px solid rgba(0,227,86,.25);padding:6px 12px;border-radius:999px}",
      "#pbftSec h2{font-size:30px;line-height:1.25;margin:14px 0 8px;font-weight:900}",
      "#pbftSec .pbft-sub{margin:0 0 20px;color:#9fb3a8;font-size:14px;line-height:1.8;max-width:640px}",
      "#pbftSec .pbft-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}",
      "@media(max-width:860px){#pbftSec .pbft-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
      "@media(max-width:560px){#pbftSec .pbft-grid{grid-template-columns:1fr}#pbftSec h2{font-size:24px}}",
      "#pbftSec .pbft-c{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.012));border:1px solid rgba(255,255,255,.09);border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:10px}",
      "#pbftSec .pbft-ic{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(0,227,86,.12);border:1px solid rgba(0,227,86,.28)}",
      "#pbftSec .pbft-t{font-weight:900;font-size:16px}",
      "#pbftSec .pbft-d{color:#9fb3a8;font-size:13px;line-height:1.75;margin:0}",
      "#pbftSec .pbfm{background:#0d1117;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:10px;font-size:11.5px;color:#c8d3ce}",
      "#pbftSec .pbfm-h{display:flex;justify-content:space-between;color:#8b98a5;font-size:10.5px;margin-bottom:6px}",
      "#pbftSec .pbfm-h b{color:" + C + "}",
      "#pbftSec .pbfm-e{border-right:3px solid " + C + ";background:rgba(0,227,86,.06);border-radius:8px;padding:8px 10px}",
      "#pbftSec .pbfm-e b{display:block;font-size:11.5px;margin-bottom:3px}",
      "#pbftSec .pbfm-e p{margin:0;color:#9fb3a8;line-height:1.7}",
      "#pbftSec .pbfm-b{display:flex;gap:6px;margin-top:8px}",
      "#pbftSec .pbfm-b span{background:rgba(88,101,242,.25);border:1px solid rgba(88,101,242,.5);color:#cdd3ff;border-radius:6px;padding:3px 9px;font-size:10.5px}",
      "#pbftSec .pbft-strip{margin-top:16px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;justify-content:space-between;border:1px solid rgba(0,227,86,.22);background:rgba(0,227,86,.06);border-radius:16px;padding:12px 16px}",
