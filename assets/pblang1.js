/* PromoBot language navigation guard v1
   The site's language switch only rewrites the URL (history.replaceState) and
   re-renders in place, so the document keeps the language it was loaded in and
   the static text (header, footer, drawer, landing copy) never changes language.
   This guard turns a switch into a real navigation: as soon as the language in
   the URL stops matching the language the document was loaded in, it reloads so
   the right document loads - the Arabic pages for Arabic, and /en/ plus the
   English layer for English. Works in both directions. */
(function(){
  if(window.__pbLangGuard)return; window.__pbLangGuard=1;
  var LOADED=(function(){
    try{
      var l=String(document.documentElement.getAttribute('lang')||'').toLowerCase();
      return l.indexOf('en')===0?'en':(l?'ar':'');
    }catch(e){return ''}
  })();
  function pathLang(){
    try{var m=location.pathname.match(/^\/(en|ar)(\/|$)/);return m?m[1]:''}catch(e){return ''}
  }
  function clearMarks(){
    try{for(var i=sessionStorage.length-1;i>=0;i--){var k=sessionStorage.key(i);if(k&&k.indexOf('pbLangReload:')===0)sessionStorage.removeItem(k)}}catch(e){}
  }
  function check(){
    var p=pathLang();
    if(!p||!LOADED)return;
    if(p===LOADED){ clearMarks(); return; }   /* right document for this URL */
    var k='pbLangReload:'+location.pathname, now=Date.now(), n=0, t=0;
    try{
      var rec=sessionStorage.getItem(k);
      if(rec){ var a=String(rec).split(':'); n=parseInt(a[0],10)||0; t=parseInt(a[1],10)||0; }
    }catch(e){}
    if(now-t>60000)n=0;                        /* marks expire after a minute */
    if(n>=2)return;                            /* no reload storms */
    try{sessionStorage.setItem(k,(n+1)+':'+now)}catch(e){}
    try{location.reload()}catch(e){}
  }
  setInterval(check,120);
  window.addEventListener('hashchange',check);
  window.addEventListener('popstate',check);
  document.addEventListener('click',function(){setTimeout(check,0)},true);
})();
