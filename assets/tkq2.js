(function(){if(window.__pbTkQ2)return;window.__pbTkQ2=1;
var API="https://promobot.mohammed3032011q.workers.dev";
function t(k){try{return localStorage.getItem(k)||""}catch(e){return""}}
function api(p,o){if(typeof window.api==="function"){return window.api(p,o).then(function(r){return{ok:r.ok!==false,status:r.status||200,data:r.data||r}})}
return new Promise(function(res,rej){var x=new XMLHttpRequest();x.open((o&&o.method)||"GET",API+p,true);x.setRequestHeader("content-type","application/json");var a=t("promobot_token");if(a)x.setRequestHeader("authorization","Bearer "+a);x.withCredentials=true;x.onload=function(){var j={};try{j=JSON.parse(x.responseText)}catch(e){}res({ok:x.status>=200&&x.status<300,status:x.status,data:j})};x.onerror=function(){rej(new Error("net"))};x.send((o&&o.body)||null)})}
function card(cfg){var g=t("promobot_guild"),ts=(cfg&&cfg.types)||[];if(!ts.length)return"";
var rows=ts.map(function(x,i){var qs=(x.questions||[]).map(function(q){return typeof q==="string"?q:(q.q||"")}).filter(Boolean);var off=!qs.length;
return '<div class="card pad" style="margin-bottom:10px" data-pbq-type="'+i+'"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><b style="font-size:13.5px">'+(x.name||x.id)+'</b><label style="margin-inline-start:auto;display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" data-pbq-on '+(off?"":"checked")+'/> أسئلة مفتوحة</label></div><div data-pbq-wrap style="margin-top:8px'+(off?";display:none":"")+'"><textarea data-pbq-qs rows="3" style="width:100%;background:#0b1310;color:inherit;border:1px solid var(--line);border-radius:10px;padding:8px;font-size:12.5px" placeholder="سؤال في كل سطر">'+qs.join("\n")+'</textarea><div style="font-size:11px;color:var(--muted);margin-top:6px">كل سطر = سؤال، وينزل للبوت مع الحفظ.</div></div></div>'}).join("");
return '<section class="card pad" id="pbQCard" style="margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><b style="font-size:14px">أسئلة التذاكر لكل نوع</b><span style="font-size:11px;color:var(--muted)">أطفئ المفتاح عشان تفتح التذكرة بدون أسئلة</span></div>'+rows+'<div style="display:flex;gap:8px;align-items:center;margin-top:6px"><button class="btn btn-primary sm" data-pbq-save>حفظ الأسئلة</button><span data-pbq-msg style="font-size:12px;color:var(--muted)"></span></div></section>'}
function mount(){if(String(location.hash||"").indexOf("#/tickets")!==0)return;var v=document.getElementById("view");
if(!v||document.getElementById("pbQCard")||!document.getElementById("pbTkTabs"))return;
api("/api/admin/ticket-config?guild="+encodeURIComponent(t("promobot_guild"))).then(function(r){if(!r.ok||!r.data||!r.data.config)return;
var h=card(r.data.config);if(!h)return;var w=document.createElement("div");w.innerHTML=h;
var f=v.querySelector(".grid")||v.querySelector(".head");if(f&&f.parentNode)f.parentNode.insertBefore(w.firstChild,f.nextSibling);bind(r.data.config)}).catch(function(){})}
function bind(cfg){var c=document.getElementById("pbQCard");if(!c)return;
c.addEventListener("change",function(e){var o=e.target.closest("[data-pbq-on]");if(!o)return;var b=o.closest("[data-pbq-type]"),w=b.querySelector("[data-pbq-wrap]");if(w)w.style.display=o.checked?"":"none"});
var s=c.querySelector("[data-pbq-save]");if(s)s.addEventListener("click",function(){save(cfg,c)})}
function save(cfg,c){var g=t("promobot_guild"),m=c.querySelector("[data-pbq-msg]"),ts=JSON.parse(JSON.stringify(cfg.types||[])),bs=c.querySelectorAll("[data-pbq-type]");
for(var i=0;i<bs.length;i++){var b=bs[i],k=Number(b.getAttribute("data-pbq-type")),on=b.querySelector("[data-pbq-on]").checked,tx=(b.querySelector("[data-pbq-qs]")||{}).value||"";
var ls=tx.split("\n").map(function(x){return x.trim()}).filter(Boolean).slice(0,10);if(!ts[k])continue;
if(!on){try{localStorage.setItem("pbq:"+g+":"+ts[k].id,JSON.stringify(ts[k].questions||[]))}catch(e){}ts[k].questions=[]}
else{if(!ls.length){try{var bk=JSON.parse(localStorage.getItem("pbq:"+g+":"+ts[k].id)||"[]");if(bk&&bk.length)ls=bk}catch(e){}}
ts[k].questions=ls.map(function(q){return{q:q,kind:"text",required:true}})}} 
if(m)m.textContent="جاري الحفظ…";
api("/api/admin/ticket-config",{method:"POST",body:JSON.stringify({guild:g,patch:{types:ts}})}).then(function(r){if(m)m.textContent=r.ok?"تم الحفظ، وانرسل للبوت.":("فشل الحفظ: "+((r.data&&(r.data.error||r.data.reason))||r.status))}).catch(function(){if(m)m.textContent="تعذّر الاتصال."})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
window.addEventListener("hashchange",function(){setTimeout(mount,300)});setInterval(mount,1200)})();
