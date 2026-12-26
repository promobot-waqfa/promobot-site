/* PromoBot admin3 — يجمّع لوحة الأدمن الطويلة في تابات، ويوحّد الأرقام والأزرار.
   ما يغيّر أي بيانات: يعيد ترتيب ما رسمه الموقع فقط، ويشتغل مرة وحدة لكل رسم. */
(function () {
  if (window.__pbAdm3) return;
  window.__pbAdm3 = 1;
  var BAR = "pbAdm3Bar";
  var KEY = "promobot_admin_tab";
  var GROUPS = [
    { id: "plans", label: "الباقات", match: ["البريميوم", "باقة المساعد"] },
    { id: "general", label: "عام", match: ["شارات خاصة", "رسالة للشراكات"] },
    { id: "economy", label: "اقتصادي", match: ["أدوات المشاريع", "المتجر"] },
    { id: "tools", label: "أدوات", match: ["الأكواد", "نقاط الخبرة", "إرسال بريد"] },
    { id: "log", label: "السجل", match: ["آخر العمليات"] }
  ];

  function en() { try { return String(document.documentElement.getAttribute("lang") || "").indexOf("en") === 0; } catch (e) { return false; } }
  var ARD = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function toAr(s) { return en() ? s : String(s).replace(/[0-9]/g, function (c) { return ARD[Number(c)]; }); }

  function css() {
    if (document.getElementById("pbAdm3Css")) return;
    var st = document.createElement("style");
    st.id = "pbAdm3Css";
    st.textContent =
      "#" + BAR + "{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0 16px;position:sticky;top:0;z-index:5;background:linear-gradient(180deg,rgba(10,15,12,.98),rgba(10,15,12,.86));padding:10px 0;border-bottom:1px solid rgba(60,220,120,.14)}" +
      "#" + BAR + " button{border:1px solid rgba(60,220,120,.22);background:rgba(20,28,23,.9);color:#cfe8d8;border-radius:11px;padding:9px 18px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}" +
      "#" + BAR + " button.on{background:#22e06a;color:#04140a;border-color:#22e06a}" +
      ".ad3-danger{background:rgba(255,90,90,.16)!important;color:#ffb3b3!important;border:1px solid rgba(255,90,90,.45)!important}" +
      ".ad3-primary{background:#22e06a!important;color:#04140a!important;border:0!important;font-weight:800!important}" +
      ".ad3-hidden{display:none!important}";
    document.head.appendChild(st);
  }

  function headText(el) { return String(el.textContent || "").replace(/\s+/g, " ").trim(); }

  function groupOf(el) {
    var t = headText(el).slice(0, 60);
    for (var i = 0; i < GROUPS.length; i++) {
      for (var j = 0; j < GROUPS[i].match.length; j++) {
        if (t.indexOf(GROUPS[i].match[j]) === 0 || t.indexOf(GROUPS[i].match[j]) >= 0 && t.indexOf(GROUPS[i].match[j]) < 12) return GROUPS[i].id;
      }
    }
    return null;
  }

  function styleButtons(root) {
    var btns = root.querySelectorAll("button");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.getAttribute("data-ad3")) continue;
      var t = String(b.textContent || "").trim();
      if (!t) continue;
      if (/^(إزالة|حذف|إلغاء|سحب|رفض)/.test(t)) b.classList.add("ad3-danger");
      else if (/^(منح|تطبيق|إضافة|تنفيذ|إرسال|تعيين|اعتماد|زيادة)/.test(t)) b.classList.add("ad3-primary");
      b.setAttribute("data-ad3", "1");
    }
  }

  // أرقام عربية داخل النصوص الظاهرة فقط (ما نلمس الحقول ولا القيم)
  function arabicDigits(root) {
    if (en()) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (/^(INPUT|TEXTAREA|OPTION|SCRIPT|STYLE)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        if (p.closest("bdi")) return NodeFilter.FILTER_REJECT;
        return /[0-9]/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(function (n) { n.nodeValue = toAr(n.nodeValue); });
  }

  // المعرّفات الرقمية الطويلة تُعزل اتجاهيًا
  function isolateIds(root) {
    var els = root.querySelectorAll("td, span, div, small, p");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children.length) continue;
      var t = String(el.textContent || "").trim();
      if (!/^\d{15,25}$/.test(t)) continue;
      el.setAttribute("dir", "ltr");
      el.style.unicodeBidi = "isolate";
    }
  }


  // أي شريط فاضي أعلى الصفحة (هيرو ما رسم) يحمل اسم اللوحة وعدد السيرفرات
  function fillEmpty(view) {
    try {
      var kids = Array.prototype.slice.call(view.children);
      for (var i = 0; i < kids.length; i++) {
        var el = kids[i];
        if (el.id === BAR) continue;
        if (el.getAttribute("data-ad3-hero")) continue;
        var t = headText(el);
        if (t) continue;
        if (el.querySelector("input,select,textarea,button")) continue;
        var servers = document.querySelectorAll("#pbAdm2RootBox option").length;
        el.setAttribute("data-ad3-hero", "1");
        el.classList.add("ad3-hero");
        el.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">' +
          '<div><div style="font-size:16px;font-weight:800;color:#e6f7ec">' + (en() ? "Admin dashboard" : "لوحة الأدمن") + "</div>" +
          '<div style="font-size:12px;color:#8fa898;margin-top:4px">' + (en() ? "Every owner tool in one place" : "كل أدوات المالك في مكان واحد") + "</div></div>" +
          (servers ? '<div style="font-size:12px;color:#7ff0a8;background:rgba(34,224,106,.14);border-radius:999px;padding:5px 12px">' + toAr(servers) + (en() ? " servers" : " سيرفر") + "</div>" : "") +
          "</div>";
        break;
      }
    } catch (e) {}
  }

  function build(view) {
    var kids = Array.prototype.slice.call(view.children);
    var title = null, panels = [];
    kids.forEach(function (el) {
      if (el.id === BAR) return;
      var t = headText(el);
      if (!title && /لوحة الأدمن/.test(t) && (el.className || "").indexOf("head") >= 0) { title = el; return; }
      var g = groupOf(el);
      if (g) panels.push({ el: el, group: g });
    });
    if (!panels.length) return false;

    var bar = document.getElementById(BAR);
    if (!bar) {
      bar = document.createElement("div");
      bar.id = BAR;
    }
    var wanted = {};
    GROUPS.forEach(function (g) { wanted[g.id] = 0; });
    panels.forEach(function (p) { wanted[p.group] += 1; });
    bar.innerHTML = GROUPS.filter(function (g) { return wanted[g.id]; }).map(function (g) {
      return '<button type="button" data-tab="' + g.id + '">' + g.label + "</button>";
    }).join("");

    var active = "";
    try { active = localStorage.getItem(KEY) || ""; } catch (e) {}
    if (!wanted[active]) active = GROUPS.filter(function (g) { return wanted[g.id]; })[0].id;

    function show(id) {
      panels.forEach(function (p) { p.el.classList.toggle("ad3-hidden", p.group !== id); });
      Array.prototype.forEach.call(bar.querySelectorAll("button"), function (b) {
        b.classList.toggle("on", b.getAttribute("data-tab") === id);
      });
      try { localStorage.setItem(KEY, id); } catch (e) {}
    }
    Array.prototype.forEach.call(bar.querySelectorAll("button"), function (b) {
      b.onclick = function () { show(b.getAttribute("data-tab")); };
    });

    // العنوان أول، والتابات تحته مباشرة
    if (title) {
      if (view.firstChild !== title) view.insertBefore(title, view.firstChild);
      if (title.nextSibling !== bar) view.insertBefore(bar, title.nextSibling);
    } else if (view.firstChild !== bar) {
      view.insertBefore(bar, view.firstChild);
    }
    show(active);
    return true;
  }

  function run() {
    try {
      if (String(location.hash || "").indexOf("#/admin") !== 0) return;
      var view = document.getElementById("view");
      if (!view) return;
      css();
      if (!build(view)) return;
      fillEmpty(view);
      styleButtons(view);
      arabicDigits(view);
      isolateIds(view);
    } catch (e) {}
  }

  try {
    var viewEl = document.getElementById("view");
    if (viewEl && window.MutationObserver) new MutationObserver(function () { setTimeout(run, 60); }).observe(viewEl, { childList: true });
  } catch (e) {}
  window.addEventListener("hashchange", function () { setTimeout(run, 120); });
  try { [200, 600, 1200, 2400, 4000].forEach(function (t) { setTimeout(run, t); }); } catch (e) {}
  try { setInterval(run, 1500); } catch (e) {}
})();
