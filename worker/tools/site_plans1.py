"""Plans page: real prices, real savings, current plan marked, modal closes on route change.

- Prices now come from the worker (new GET /api/ai/packages, built from the same
  PLAN_PRICES the purchase route uses). No literal price stays on the page.
- The yearly toggle shows the saving twice over: the diamonds saved and the
  percentage, both computed from those two numbers.
- The card matching the selected server's plan is marked «باقتك الحالية».
- Premium gets a «الأكثر اختيارًا» ribbon, not just a border.
- The purchase modal no longer survives a route change.
"""
import sys

P = "assets/patch49.js"
s = open(P, encoding="utf-8").read()


def sub(old, new, label):
    global s
    n = s.count(old)
    if n != 1:
        print("FAIL %s: %d" % (label, n))
        sys.exit(1)
    s = s.replace(old, new, 1)


sub(
    '  var PKG_PERIOD = "m"; // شهري / سنوي — لباقات المساعد وحدها',
    '''  var PKG_PERIOD = "m"; // شهري / سنوي — لباقات المساعد وحدها
  var ASST_PKGS = null; // الأسعار من الـ worker، ما فيه رقم مكتوب في الصفحة
  var ASST_TIER = "";   // باقة السيرفر المختار، لتعليم البطاقة الحالية
  function asstPkg(tier) {
    var list = ASST_PKGS || [];
    for (var i = 0; i < list.length; i++) { if (String(list[i].tier) === String(tier)) return list[i]; }
    return null;
  }
  function loadAsstMeta(cb) {
    var need = 2;
    function done() { need -= 1; if (need <= 0) { try { cb(); } catch (e) {} } }
    if (!ASST_PKGS) {
      try {
        pbApiFetch("/api/ai/packages").then(function (r) { return r.json(); }).then(function (d) {
          ASST_PKGS = (d && d.packages) || [];
          done();
        }).catch(done);
      } catch (e) { done(); }
    } else done();
    if (!ASST_TIER) {
      var gid = "";
      try { gid = String(localStorage.getItem("promobot_guild") || ""); } catch (e) {}
      if (gid && /^\\d{5,25}$/.test(gid)) {
        try {
          pbApiFetch("/api/ai/settings?guild_id=" + encodeURIComponent(gid)).then(function (r) { return r.json(); }).then(function (d) {
            ASST_TIER = String((d && d.tier) || "");
            done();
          }).catch(done);
        } catch (e) { done(); }
      } else done();
    } else done();
  }''',
    "price loaders",
)

sub(
    '''    var plusPrice = year ? 1999 : 199;
    var premPrice = year ? 5499 : 549;
    var plusMonth = Math.round(1999 / 12);
    var premMonth = Math.round(5499 / 12);
    var plusSave = Math.round((1 - 1999 / (199 * 12)) * 100);
    var premSave = Math.round((1 - 5499 / (549 * 12)) * 100);''',
    '''    var plusP = asstPkg("plus") || {};
    var premP = asstPkg("premium") || {};
    var plusPrice = year ? Number(plusP.yearly) || 0 : Number(plusP.monthly) || 0;
    var premPrice = year ? Number(premP.yearly) || 0 : Number(premP.monthly) || 0;
    var plusMonth = year && plusP.yearly ? Math.round(Number(plusP.yearly) / 12) : 0;
    var premMonth = year && premP.yearly ? Math.round(Number(premP.yearly) / 12) : 0;
    var plusSave = year && plusP.yearly && plusP.monthly ? Math.round((1 - plusP.yearly / (plusP.monthly * 12)) * 100) : 0;
    var premSave = year && premP.yearly && premP.monthly ? Math.round((1 - premP.yearly / (premP.monthly * 12)) * 100) : 0;
    var plusSaveAmt = year && plusP.yearly && plusP.monthly ? Math.max(0, plusP.monthly * 12 - plusP.yearly) : 0;
    var premSaveAmt = year && premP.yearly && premP.monthly ? Math.max(0, premP.monthly * 12 - premP.yearly) : 0;''',
    "prices from source",
)

# card: ribbon + current badge
sub(
    '''  function asstCard(o) {
    return '<section class="pbAsstCard' + (o.best ? " best" : "") + '"' + (o.plan ? ' data-plan="' + o.plan + '" role="button" tabindex="0"' : "") + '>' +
      '<div class="pbAsstTop"><div class="pbAsstName">' + esc(o.name) + '</div>' +''',
    '''  function asstCard(o) {
    return '<section class="pbAsstCard' + (o.best ? " best" : "") + (o.cur ? " cur" : "") + '"' + (o.plan ? ' data-plan="' + o.plan + '" role="button" tabindex="0"' : "") + '>' +
      (o.best ? '<div class="pbAsstRibbon">' + T("الأكثر اختيارًا", "Most popular") + "</div>" : "") +
      (o.cur ? '<div class="pbAsstNow">' + T("باقتك الحالية", "Your current plan") + "</div>" : "") +
      '<div class="pbAsstTop"><div class="pbAsstName">' + esc(o.name) + '</div>' +''',
    "card badges",
)

# mark current tier on the cards
sub(
    '''      asstCard({
        name: T("المجاني", "Free"),
        icon: ICON2.leaf,''',
    '''      asstCard({
        name: T("المجاني", "Free"),
        cur: ASST_TIER === "free" || ASST_TIER === "",
        icon: ICON2.leaf,''',
    "free current",
)
sub(
    '''        name: T("بلس", "Plus"),
        plan: "plus",
        icon: ICON2.bolt,''',
    '''        name: T("بلس", "Plus"),
        plan: "plus",
        cur: ASST_TIER === "plus",
        icon: ICON2.bolt,''',
    "plus current",
)
sub(
    '''        name: T("بريميوم", "Premium"),
        plan: "premium",
        icon: ICON2.crown,
        best: true,''',
    '''        name: T("بريميوم", "Premium"),
        plan: "premium",
        icon: ICON2.crown,
        best: true,
        cur: ASST_TIER === "premium",''',
    "premium current",
)

# savings: amount + percent
sub(
    'save: year ? T("وفّر " + num(plusSave) + "٪", "Save " + num(plusSave) + "%") : "",',
    'save: year ? T("وفّر " + num(plusSaveAmt) + " دايموند · " + num(plusSave) + "٪", "Save " + num(plusSaveAmt) + " diamonds · " + num(plusSave) + "%") : "",',
    "plus saving",
)
sub(
    'save: year ? T("وفّر " + num(premSave) + "٪", "Save " + num(premSave) + "%") : "",',
    'save: year ? T("وفّر " + num(premSaveAmt) + " دايموند · " + num(premSave) + "٪", "Save " + num(premSaveAmt) + " diamonds · " + num(premSave) + "%") : "",',
    "premium saving",
)

# price placeholder while the source loads
sub(
    '''        price: '<div class="pbAsstNum">' + num(plusPrice) + "</div>" + dia,''',
    '''        price: '<div class="pbAsstNum">' + (plusPrice ? num(plusPrice) : "…") + "</div>" + (plusPrice ? dia : ""),''',
    "plus price placeholder",
)
sub(
    '''        price: '<div class="pbAsstNum">' + num(premPrice) + "</div>" + dia,''',
    '''        price: '<div class="pbAsstNum">' + (premPrice ? num(premPrice) : "…") + "</div>" + (premPrice ? dia : ""),''',
    "premium price placeholder",
)

# kick the load and repaint when it lands
sub(
    '''      '<div class="pbAsstCards">' + cards + "</div>" +
      "</div></div>";
  }''',
    '''      '<div class="pbAsstCards">' + cards + "</div>" +
      "</div></div>";
    loadAsstMeta(function () {
      var v = document.getElementById("view");
      if (v && document.getElementById("pbAsstRoot") && (!ASST_PKGS || !ASST_TIER)) return;
      if (v && document.getElementById("pbAsstRoot")) { v.innerHTML = viewAssistant(); }
    });
    return out;
  }''',
    "kick loader",
)

# the return above needs a variable; capture it
sub(
    '''    return '<div id="pbPlansRoot"><div id="pbAsstRoot">' +''',
    '''    var out = '<div id="pbPlansRoot"><div id="pbAsstRoot">' +''',
    "capture markup",
)

# modal must not survive a route change
sub(
    '  function viewAssistant() {',
    '''  try {
    window.addEventListener("hashchange", function () {
      var mw = document.getElementById("modalWrap");
      if (mw) mw.classList.remove("on");
    });
  } catch (e) {}

  function viewAssistant() {''',
    "modal closes on route change",
)

# styles for ribbon + current badge
sub(
    '      ".pbAsstCard.best{border-color:rgba(0,255,94,.50);box-shadow:0 0 0 1px rgba(0,255,94,.22) inset,0 14px 40px rgba(0,255,94,.12)}" +',
    '      ".pbAsstCard.best{border-color:rgba(0,255,94,.50);box-shadow:0 0 0 1px rgba(0,255,94,.22) inset,0 14px 40px rgba(0,255,94,.12)}" +\n'
    '      ".pbAsstRibbon{position:absolute;top:-11px;inset-inline-start:18px;background:var(--neon);color:#04170c;font-size:10.5px;font-weight:900;padding:3px 10px;border-radius:999px;box-shadow:0 6px 18px rgba(0,255,94,.35)}" +\n'
    '      ".pbAsstNow{position:absolute;top:-11px;inset-inline-end:18px;background:rgba(0,255,94,.16);border:1px solid rgba(0,255,94,.5);color:#bff7d2;font-size:10.5px;font-weight:800;padding:3px 10px;border-radius:999px}" +\n'
    '      ".pbAsstCard.cur{border-color:rgba(0,255,94,.78);box-shadow:0 0 0 1px rgba(0,255,94,.35) inset,0 12px 34px rgba(0,255,94,.16)}" +',
    "badge styles",
)

open(P, "w", encoding="utf-8").write(s)
print("site_plans1 applied")

# نسخة على وسم patch49.js عشان المتصفح ما يظل على النسخة القديمة
for page in ["index.html", "ar/index.html", "en/index.html"]:
    t = open(page, encoding="utf-8").read()
    if "patch49.js?v=26" in t:
        continue
    if "patch49.js?v=25" in t:
        open(page, "w", encoding="utf-8").write(t.replace("patch49.js?v=25", "patch49.js?v=26"))
        print(page + ": patch49 version bumped")
