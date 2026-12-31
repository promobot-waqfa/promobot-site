(function(){if(window.__pbAP)return;window.__pbAP=1;
window.pbA=function(p,o){return fetch(p,Object.assign({credentials:'include',headers:{'Content-Type':'application/json'}},o||{})).then(function(r){return r.json().then(function(j){return{ok:r.ok,data:j}}).catch(function(){return{ok:r.ok,data:null}})}).catch(function(){return{ok:false,data:null}})};
window.pbE=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
window.pbV=function(id){var e=document.getElementById(id);return e?(e.value||'').trim():''};
window.pbC=function(id,t,b){return '<section class="card pad" id="'+id+'" style="margin-bottom:12px"><b style="font-size:15px">'+t+'</b>'+b+'</section>'};
window.pbI=function(id,ph){return '<input id="'+id+'" placeholder="'+ph+'" style="flex:1;min-width:0">'};
window.pbB=function(id,t){return '<button class="btn btn-primary sm" id="'+id+'">'+t+'</button>'};
window.pbJ=function(k,p,el){return pbA('/api/admin/job',{method:'POST',body:JSON.stringify({kind:k,payload:p})}).then(function(r){if(el)el.disabled=false;return r})};
window.pbOn=function(id,fn){var e=document.getElementById(id);if(e)e.onclick=function(){e.disabled=true;fn(e)}};
window.pbIsAdmin=function(){return(location.hash||'').replace(/^#/,'')==='/admin'};
function build(){if(!pbIsAdmin())return;var v=document.getElementById('view');if(!v||document.getElementById('pbAdmPrem'))return;
var h=pbC('pbAdmPrem','بريميوم','<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">'+pbI('pbPremId','آيدي العضو')+pbI('pbPremDays','عدد الأيام')+'</div><div style="display:flex;gap:8px;margin-top:8px">'+pbB('pbPremSet','منح')+pbB('pbPremDel','إزالة')+'</div>');
h+=pbC('pbAdmDia','دايموند','<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">'+pbI('pbDiaId','آيدي العضو')+pbI('pbDiaAmt','العدد')+'</div><div style="margin-top:8px">'+pbB('pbDiaGo','منح دايموند')+'</div>');
v.insertAdjacentHTML('afterbegin',h);
pbOn('pbPremSet',function(e){pbJ('premium_set',{userId:pbV('pbPremId'),days:Number(pbV('pbPremDays')||0)},e)});
pbOn('pbPremDel',function(e){pbJ('premium_remove',{userId:pbV('pbPremId')},e)});
pbOn('pbDiaGo',function(e){pbJ('xp_grant',{userId:pbV('pbDiaId'),amount:Math.trunc(Number(pbV('pbDiaAmt')||0)),reason:'admin'},e)});
}
var n=0,t=setInterval(function(){build();if(++n>600)clearInterval(t)},400);window.addEventListener('hashchange',function(){setTimeout(build,150)});build()})();
