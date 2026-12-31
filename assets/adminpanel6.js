(function(){if(window.__pbAP6)return;window.__pbAP6=1;
var K={premium_set:'منح بريميوم',premium_remove:'إزالة بريميوم',xp_grant:'تعديل خبرة',code_add:'إضافة كود',mail_send:'إرسال بريد',seller_set:'حالة بائع',credits_grant:'منح دايموند'};
function build(){if(!window.pbIsAdmin||!pbIsAdmin())return;var v=document.getElementById('view');if(!v||document.getElementById('pbAdmJobs'))return;
var h=pbC('pbAdmJobs','سجل العمليات','<div id="pbJobsList" style="margin-top:10px;font-size:12.5px">…</div>');
var a=document.getElementById('pbAdmMail')||document.getElementById('pbAdmCoupons');
if(a&&a.parentNode)a.insertAdjacentHTML('afterend',h);else v.insertAdjacentHTML('afterbegin',h);
load();}
function load(){pbA('/api/admin/jobs').then(function(r){var l=(r.data&&(r.data.jobs||(r.data.data&&r.data.data.jobs)))||[];var b=document.getElementById('pbJobsList');if(!b)return;
b.innerHTML=l.length?l.slice(0,20).map(function(j){var k=j.kind||j.type||'';return '<div style="border-top:1px solid var(--line);padding:7px 0;display:flex;justify-content:space-between;gap:8px"><span>'+pbE(K[k]||k)+'</span><span style="color:var(--muted);font-size:11px">'+pbE(j.status||j.state||'')+'</span></div>'}).join(''):'ما فيه عمليات.'})}
var n=0,t=setInterval(function(){build();if(++n>600)clearInterval(t)},450);window.addEventListener('hashchange',function(){setTimeout(build,200)});setTimeout(build,500)})();
