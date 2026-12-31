(function(){if(window.__pbAP3)return;window.__pbAP3=1;
function build(){if(!window.pbIsAdmin||!pbIsAdmin())return;var v=document.getElementById('view');if(!v||document.getElementById('pbAdmSell'))return;
var h=pbC('pbAdmSell','طلبات البائعين','<div id="pbSellList" style="margin-top:10px;font-size:12.5px">…</div><div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">'+pbI('pbSellId','آيدي العضو')+pbB('pbSellSet','تعيين بائع معتمد')+'</div>');
var anchor=document.getElementById('pbAdmCodes')||document.getElementById('pbAdmDia');
if(anchor&&anchor.parentNode)anchor.insertAdjacentHTML('afterend',h);else v.insertAdjacentHTML('afterbegin',h);
pbOn('pbSellSet',function(e){pbA('/api/admin/seller',{method:'POST',body:JSON.stringify({userId:pbV('pbSellId'),status:'approved'})}).then(function(){e.disabled=false;load()})});
load();}
function set(id,st,btn){btn.disabled=true;pbA('/api/admin/seller',{method:'POST',body:JSON.stringify({userId:id,status:st})}).then(function(){load()})}
function load(){pbA('/api/admin/sellers').then(function(r){var d=r.data||{};var l=d.sellers||(d.data&&d.data.sellers)||[];var b=document.getElementById('pbSellList');if(!b)return;var p=l.filter(function(x){return (x.status||'pending')!=='approved'});
b.innerHTML=p.length?p.map(function(x){return '<div style="border-top:1px solid var(--line);padding:8px 0"><b>'+pbE(x.username||x.userId||x.id)+'</b><div style="display:flex;gap:8px;margin-top:6px"><button class="btn btn-primary sm" data-ap="'+pbE(x.userId||x.id)+'" style="flex:1">قبول</button><button class="btn btn-ghost sm" data-rj="'+pbE(x.userId||x.id)+'" style="flex:1">رفض</button></div></div>'}).join(''):'ما فيه طلبات جديدة.';
b.querySelectorAll('[data-ap],[data-rj]').forEach(function(x){x.onclick=function(){set(x.dataset.ap||x.dataset.rj,x.dataset.ap?'approved':'rejected',x)}})})}
var n=0,t=setInterval(function(){build();if(++n>600)clearInterval(t)},450);window.addEventListener('hashchange',function(){setTimeout(build,180)});setTimeout(build,300)})();
