(function(){if(window.__pbAP5)return;window.__pbAP5=1;
function build(){if(!window.pbIsAdmin||!pbIsAdmin())return;var v=document.getElementById('view');if(!v||document.getElementById('pbAdmMail'))return;
var h=pbC('pbAdmMail','البريد الجماعي','<div id="pbMailList" style="margin-top:10px;font-size:12.5px">…</div>');
var a=document.getElementById('pbAdmCoupons')||document.getElementById('pbAdmCodes');
if(a&&a.parentNode)a.insertAdjacentHTML('afterend',h);else v.insertAdjacentHTML('afterbegin',h);
load();}
function load(){pbA('/api/admin/mail').then(function(r){var l=(r.data&&(r.data.messages||(r.data.data&&r.data.data.messages)))||[];var b=document.getElementById('pbMailList');if(!b)return;
b.innerHTML=l.length?l.slice(0,20).map(function(m){return '<div style="border-top:1px solid var(--line);padding:7px 0"><div>'+pbE(String(m.message||'').slice(0,120))+'</div><div style="color:var(--muted);font-size:11px">'+pbE(m.to||'')+'</div></div>'}).join(''):'ما فيه رسائل.'})}
var n=0,t=setInterval(function(){build();if(++n>600)clearInterval(t)},450);window.addEventListener('hashchange',function(){setTimeout(build,200)});setTimeout(build,500)})();
