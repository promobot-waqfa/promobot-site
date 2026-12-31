(function(){if(window.__pbAP4)return;window.__pbAP4=1;
function build(){if(!window.pbIsAdmin||!pbIsAdmin())return;var v=document.getElementById('view');if(!v||document.getElementById('pbAdmCoupons'))return;
var body='';
try{ if(typeof couponsPanelHTML==='function'){ body='<div style="margin-top:10px">'+couponsPanelHTML()+'</div>'; } }catch(e){}
if(!body)body='<div style="margin-top:10px;font-size:12px;color:var(--muted)">الكوبونات تُدار من تبويب الأدمن.</div>';
var h=pbC('pbAdmCoupons','كوبونات',body);
var anchor=document.getElementById('pbAdmCodes')||document.getElementById('pbAdmDia');
if(anchor&&anchor.parentNode)anchor.insertAdjacentHTML('afterend',h);else v.insertAdjacentHTML('afterbegin',h);
}
var n=0,t=setInterval(function(){build();if(++n>600)clearInterval(t)},450);window.addEventListener('hashchange',function(){setTimeout(build,180)});setTimeout(build,400)})();
