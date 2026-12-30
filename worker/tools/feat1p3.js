      "#pbftSec .pbft-nums{display:flex;gap:18px;flex-wrap:wrap;font-size:13px;color:#cfe6d8}",
      "#pbftSec .pbft-nums b{color:#fff;font-weight:900}",
      "#pbftSec .pbft-go{color:#04170b;background:" + C + ";border-radius:10px;padding:8px 14px;font-weight:900;font-size:13px;text-decoration:none}"
    ].join("");
    document.head.appendChild(s);
  }

  function html(nums) {
    var cards = CARDS.map(function (c) {
      return '<div class="pbft-c"><div class="pbft-ic">' + IC[c.i] + "</div>" +
        '<div class="pbft-t">' + c.t + "</div>" +
        '<p class="pbft-d">' + c.d + "</p>" +
        '<div class="pbfm">' + c.m + "</div></div>";
    }).join("");
    var n = nums || {};
    var strip = '<div class="pbft-strip"><div class="pbft-nums">' +
      "<span><b>" + (n.cmds || "\u2014") + "</b> \u0623\u0645\u0631 \u062c\u0627\u0647\u0632</span>" +
      "<span><b>" + (n.guilds || "\u2014") + "</b> \u0633\u064a\u0631\u0641\u0631</span>" +
      "<span>\u0639\u0631\u0628\u064a \u0648\u0625\u0646\u062c\u0644\u064a\u0632\u064a</span></div>" +
      '<a class="pbft-go" href="#/cmds">\u0643\u0644 \u0627\u0644\u0623\u0648\u0627\u0645\u0631</a></div>';
    return '<section id="pbftSec"><span class="pbft-eyebrow">\u0627\u0644\u0645\u0645\u064a\u0632\u0627\u062a</span>' +
      "<h2>\u0643\u0644 \u0634\u064a \u0645\u0646 \u0627\u0644\u0645\u0648\u0642\u0639\u060c \u0648\u0623\u062b\u0631\u0647 \u064a\u0628\u064a\u0646 \u062f\u0627\u062e\u0644 \u0633\u064a\u0631\u0641\u0631\u0643</h2>" +
      '<p class="pbft-sub">\u0645\u0648 \u0642\u0627\u0626\u0645\u0629 \u0623\u0648\u0627\u0645\u0631. \u0643\u0644 \u0645\u064a\u0632\u0629 \u062a\u062d\u062a \u062a\u0634\u0648\u0641 \u0634\u0643\u0644\u0647\u0627 \u0627\u0644\u062d\u0642\u064a\u0642\u064a \u062f\u0627\u062e\u0644 \u062f\u064a\u0633\u0643\u0648\u0631\u062f \u0642\u0628\u0644 \u0645\u0627 \u062a\u0634\u063a\u0651\u0644\u0647\u0627\u060c \u0648\u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0641\u0648\u0642 \u0645\u0646 \u0627\u0644\u0628\u0648\u062a \u0645\u0628\u0627\u0634\u0631\u0629.</p>' +
      '<div class="pbft-grid">' + cards + "</div>" + strip + "</section>";
  }

  function place(nums) {
    var hero = document.getElementById("pbLd2Hero");
    if (!hero) return;
    var sec = document.getElementById("pbftSec");
    if (sec) { if (nums) { var st = sec.querySelector(".pbft-strip"); if (st) st.outerHTML = html(nums).match(/<div class="pbft-strip">[\s\S]*?<\/div><\/section>/)[0].replace("</section>", ""); } return; }
    css();
    var d = document.createElement("div");
    d.innerHTML = html(nums);
    hero.parentNode.insertBefore(d.firstChild, hero.nextSibling);
  }

  function boot() {
    var guest = false;
    try { guest = !localStorage.getItem("promobot_token"); } catch (e) { guest = true; }
    var h = String(location.hash || "").replace(/^#/, "").split("?")[0];
    if (!guest || (h !== "" && h !== "/")) return;
    place(null);
    fetch(API + "/api/public", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      var s = (j && j.stats) || {};
      place({ guilds: s.guilds || null, cmds: window.__pbCmds || null });
    }).catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 900); });
  else setTimeout(boot, 900);
  setInterval(function () {
    try {
      var guest = !localStorage.getItem("promobot_token");
      var h = String(location.hash || "").replace(/^#/, "").split("?")[0];
      if (guest && (h === "" || h === "/") && document.getElementById("pbLd2Hero") && !document.getElementById("pbftSec")) boot();
    } catch (e) {}
  }, 1500);
})();
