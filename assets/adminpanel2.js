(function(){if(window.__pbAP2)return;window.__pbAP2=1;
function build(){if(!window.pbIsAdmin||!pbIsAdmin())return;var v=document.getElementById('view');if(!v||document.getElementById('pbAdmCodes'))return;
var h=pbC('pbAdmCodes','أكواد','<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">'+pbI('pbCode','الكود')+pbI('pbUses','عدد الاستخدامات')+'</div><div style="margin-top:8px">'+pbB('pbCodeAdd','إضافة كود')+'</div><div id="pbCodeList" style="margin-top:10px;font-size:12px;color:var(--muted)"></div>');
var anchor=document.getElementById('pbAdmDia');
if(anchor&&anchor.parentNode)anchor.insertAdjacentHTML('afterend',h);else v.insertAdjacentHTML('afterbegin',h);
pbOn('pbCodeAdd',function(e){pbJ('code_add',{code:pbV('pbCode'),uses:Number(pbV('pbUses')||1)},e).then(load)});
load();}
function load(){pbA('/api/admin/codes').then(function(r){var l=(r.data&&(r.data.codes||(r.data.data&&r.data.data.codes)))||[];var b=document.getElementById('pbCodeList');if(b)b.innerHTML=l.slice(0,10).map(function(c){return '<div>'+pbE(c.code)+' · '+pbE(c.uses||0)+'</div>'}).join('')||'ما فيه أكواد.'})}
var n=0,t=setInterval(function(){build();if(++n>600)clearInterval(t)},450);window.addEventListener('hashchange',function(){setTimeout(build,180)});setTimeout(build,300)})();
