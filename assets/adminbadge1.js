(function(){if(window.__pbBadge)return;window.__pbBadge=1;
function wrap(){if(typeof viewAdmin!=='function'||viewAdmin.__pfW)return;var o=viewAdmin;var w=function(){var h=o.apply(this,arguments);setTimeout(function(){try{pfBadgeCatalog()}catch(e){}try{pfAdminCatalog()}catch(e){}},80);try{return pfBadgeAdminHTML()+h}catch(e){return h}};w.__pfW=1;viewAdmin=w}
wrap();setInterval(wrap,700);window.addEventListener('load',wrap);document.addEventListener('DOMContentLoaded',wrap);
})();
