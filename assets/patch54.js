/* PromoBot patch54 — طبقة الشكل الموحّد (نفس هوية صفحة الباقات)
   ---------------------------------------------------------------------------------------------
   ما تعيد بناء أي صفحة: تضبط الشكل فقط عبر CSS على العناصر الموجودة أصلًا في التطبيق
   (.card، .head، .grid، .stat، .list، .btn …). الصفحات تحتفظ ببياناتها ووظائفها،
   والبصمة تصير واحدة: نفس الأخضر، نفس الاستدارة، نفس المسافات، نفس عنوان القسم بالبار.
   كل قاعدة هنا بلا !important إلا لمواضع لازم تغلب ستايل التطبيق.
*/
(function () {
  if (window.__pbTheme54) return;
  window.__pbTheme54 = 1;

  var CSS = [
    /* ---------- عنوان القسم: بار أخضر + عنوان أكبر + سطر فرعي ---------- */
    "#view .head{display:flex;flex-direction:column;align-items:stretch;gap:6px;margin:6px 2px 18px;position:relative}",
    "#view .head>div{width:100%;max-width:none;text-align:start}",
    "#view .head h2,#view .head p,#view .head .chip{margin-inline:0}",
    "#view .head>*:not(:first-child){margin-inline-start:0;align-self:flex-start}",
    "#view .head .count{align-self:flex-start;margin-inline:0;order:3}",
    "#view .head h2{font-size:19px;font-weight:900;letter-spacing:-.2px;margin:0;line-height:1.35}",
    "#view .head p{font-size:12px;color:var(--muted);line-height:1.95;margin:0;max-width:560px}",
    "#view .head .count{font-size:11px;color:var(--muted);font-weight:700}",

    /* ---------- البطاقات: نفس استدارة صفحة الباقات وحدودها وتدرّجها ---------- */
    "#view .card{border-radius:22px;border:1px solid rgba(0,255,94,.20);",
    "background:linear-gradient(165deg,rgba(0,255,94,.055),rgba(255,255,255,.012) 42%,rgba(0,0,0,0) 74%),#0a1510;",
    "box-shadow:0 14px 34px rgba(0,0,0,.45);padding:20px}",
    "#view .card.pad{padding:20px}",
    "#view .card + .card{margin-top:16px}",

    /* ---------- بطاقة الهيرو في الرئيسية ---------- */
    "#view .card.hero{padding:24px 22px 20px;border-radius:24px;position:relative;overflow:hidden;",
    "background:linear-gradient(160deg,rgba(0,255,94,.10),rgba(0,255,94,.02) 46%,rgba(0,0,0,0) 78%),#08130d}",
    "#view .card.hero:after{content:'';position:absolute;inset:auto -25% -70% -25%;height:190px;",
    "background:radial-gradient(closest-side,rgba(0,255,94,.16),transparent);pointer-events:none}",
    "#view .balance-label{font-size:10.5px;letter-spacing:.5px;font-weight:800;text-transform:uppercase;color:var(--neon);opacity:.9}",
    "#view .balance{font-size:clamp(40px,12vw,58px);font-weight:900;letter-spacing:-1.5px;line-height:1.1}",

    /* ---------- شبكة الإحصاءات: خانات أوسع وأنظف ---------- */
    "#view .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}",
    "@media(min-width:880px){#view .grid{grid-template-columns:repeat(4,minmax(0,1fr))}}",
    "#view .card.stat{padding:18px 16px;border-radius:20px;display:flex;flex-direction:column;gap:6px;min-height:96px;justify-content:center}",
    "#view .card.stat .k{font-size:11px;color:var(--muted);line-height:1.7}",
    "#view .card.stat .v{font-size:24px;font-weight:900;line-height:1.1;letter-spacing:-.5px}",
    "#view .card.stat .s{font-size:10.5px;color:var(--muted);line-height:1.6}",

    /* ---------- القوائم (السيرفرات، المتجر، التذاكر): صفوف بمسافة حقيقية ---------- */
    "#view .list{display:flex;flex-direction:column;gap:14px}",
    /* #/top: نفس الصف ونفس الاستدارة، المسافة بين الصفوف فقط أضيق */
    "html[data-pbtop] #view .list{gap:8px}",
    "html[data-pbtop] #view .list .card{margin-block:0}",
    "html[data-pbtop] #view .grid{gap:10px}",
    "#view .card.guild{padding:16px 18px;border-radius:20px;display:flex;align-items:center;gap:14px}",
    "#view .gname{font-size:14.5px;font-weight:800}",

    /* ---------- بطاقة الحالة ---------- */
    "#view .pv-status{border-radius:22px;border:1px solid rgba(0,255,94,.20);padding:18px;",
    "background:linear-gradient(165deg,rgba(0,255,94,.06),rgba(0,0,0,0) 70%),#0a1510;margin-bottom:16px}",
    "#view .pv-badge{border-radius:20px;font-weight:800}",

    /* ---------- الأزرار ---------- */
    "#view .btn{border-radius:14px;font-weight:800;padding:12px 18px;border:1px solid rgba(0,255,94,.22)}",
    "#view .btn.btn-primary{background:var(--neon);color:#04170c;border-color:transparent;box-shadow:0 10px 26px rgba(0,255,94,.26)}",
    "#view .btn.btn-ghost{background:rgba(255,255,255,.03)}",

    /* ---------- فواصل داخل البطاقات ---------- */
    "#view .card .divider,#view .card hr{border-color:rgba(0,255,94,.12)}",

    /* ---------- الجوال ---------- */
    "@media(max-width:560px){#view .head h2{font-size:17px}#view .card{padding:18px}#view .card.stat{min-height:88px}",
    "#view .grid{gap:12px}#view .card.hero{padding:20px 18px 17px}}"
  ].join("");

  function inject() {
    if (document.getElementById("pbThemeCss54")) return;
    var st = document.createElement("style");
    st.id = "pbThemeCss54";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  /* #/top: الشكل الجديد يبقى، وتضيق المسافة بين الصفوف فقط */
  var TOP = /^#\/top(\/|$|\?)/i;
  function scope() {
    var st = document.getElementById("pbThemeCss54");
    if (st) st.disabled = false;
    var top = TOP.test(String(location.hash || ""));
    document.documentElement.setAttribute("data-pbtheme", "on");
    if (top) document.documentElement.setAttribute("data-pbtop", "1");
    else document.documentElement.removeAttribute("data-pbtop");
  }
  function apply() { inject(); scope(); }

  apply();
  window.addEventListener("hashchange", function () { setTimeout(apply, 40); setTimeout(apply, 300); });
  setInterval(scope, 700);
  [200, 900, 2000, 4000].forEach(function (d) { setTimeout(apply, d); });
})();
