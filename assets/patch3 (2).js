/* PromoBot: make the homepage chapter previews feel live (ticking activity). */
(function () {
  try {
    var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var st = document.createElement('style');
    st.id = 'lpLiveCss';
    st.textContent = '' +
      '.lp-ch .mk .live-on{animation:lpLiveRow 1.6s ease both}' +
      '@keyframes lpLiveRow{0%{background:rgba(0,255,94,.16);box-shadow:0 0 0 1px rgba(0,255,94,.35) inset}100%{background:transparent;box-shadow:none}}' +
      '.lp-ch .mk .live-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#00ff5e;margin-inline-end:6px;animation:lpPulse 1.8s ease-in-out infinite;vertical-align:middle}' +
      '@keyframes lpPulse{0%,100%{opacity:.35;transform:scale(.85)}50%{opacity:1;transform:scale(1.15)}}' +
      '@media (prefers-reduced-motion:reduce){.lp-ch .mk .live-on{animation:none}.lp-ch .mk .live-dot{animation:none}}';
    document.head.appendChild(st);
    if (rm) return;

    function rows(mk) {
      var out = [];
      var kids = mk.querySelectorAll(':scope > *');
      for (var i = 0; i < kids.length; i++) {
        var k = kids[i];
        if (k.children.length && k.children.length <= 6 && k.innerText && k.innerText.length < 160) out.push(k);
      }
      return out.length ? out : Array.prototype.slice.call(mk.children);
    }

    var active = [];
    function tick() {
      active.forEach(function (mk) {
        var rs = rows(mk);
        if (!rs.length) return;
        var i = Math.floor(Math.random() * rs.length);
        var el = rs[i];
        el.classList.remove('live-on');
        void el.offsetWidth;
        el.classList.add('live-on');
      });
    }

    function bind() {
      var mks = Array.prototype.slice.call(document.querySelectorAll('.lp-ch .mk'));
      if (!mks.length) return;
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (en) {
            var mk = en.target;
            var at = active.indexOf(mk);
            if (en.isIntersecting && at === -1) active.push(mk);
            if (!en.isIntersecting && at > -1) active.splice(at, 1);
          });
        }, { threshold: 0.2 });
        mks.forEach(function (m) { io.observe(m); });
      } else {
        active = mks;
      }
      setInterval(tick, 2600);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
    else bind();
    window.addEventListener('hashchange', function () { setTimeout(bind, 600); });
  } catch (e) {}
})();
