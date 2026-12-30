(function(){if(window.__pbTkQSave)return;window.__pbTkQSave=1;
var API="https://promobot.mohammed3032011q.workers.dev";
function g(k){try{return localStorage.getItem(k)||""}catch(e){return""}}
function api(p,o){if(typeof window.api==="function"){return window.api(p,o).then(function(r){return{ok:r.ok!==false,status:r.status||200,data:r.data||r}})}
return new Promise(function(res,rej){var x=new XMLHttpRequest();x.open((o&&o.method)||"GET",API+p,true);x.setRequestHeader("content-type","application/json");var a=g("promobot_token");if(a)x.setRequestHeader("authorization","Bearer "+a);x.withCredentials=true;x.onload=function(){var j={};try{j=JSON.parse(x.responseText)}catch(e){}res({ok:x.status>=200&&x.status<300,status:x.status,data:j})};x.onerror=function(){rej(new Error("net"))};x.send((o&&o.body)||null)})}
document.addEventListener("click",function(e){
var b=e.target&&e.target.closest?e.target.closest("[data-pbq-save]"):null;if(!b)return;e.preventDefault();
var c=document.getElementById("pbQCard");if(!c)return;var m=c.querySelector("[data-pbq-msg]");
if(m)m.textContent="جاري الحفظ…";
api("/api/admin/ticket-config?guild="+encodeURIComponent(g("promobot_guild"))).then(function(r){
if(!r.ok||!r.data||!r.data.config){if(m)m.textContent="تعذّر تحميل الإعدادات";return null}
var ts=JSON.parse(JSON.stringify(r.data.config.types||[]));
var bs=c.querySelectorAll("[data-pbq-type]");
for(var i=0;i<bs.length;i++){var k=Number(bs[i].getAttribute("data-pbq-type")),on=bs[i].querySelector("[data-pbq-on]").checked;
var tx=(bs[i].querySelector("[data-pbq-qs]")||{}).value||"";
var ls=tx.split("\n").map(function(x){return x.trim()}).filter(Boolean).slice(0,10);
if(!ts[k])continue;
if(!on)ts[k].questions=[];else ts[k].questions=ls.map(function(q){return{q:q,kind:"text",required:true}})}
return api("/api/admin/ticket-config",{method:"POST",body:JSON.stringify({guild:g("promobot_guild"),patch:{types:ts}})});
}).then(function(r){if(!r)return;if(m)m.textContent=r.ok?"تم الحفظ، وانرسل للبوت.":("فشل: "+((r.data&&(r.data.error||r.data.reason))||r.status))}).catch(function(){if(m)m.textContent="تعذّر الاتصال."})},true)})();
