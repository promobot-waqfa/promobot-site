function readCfgForm(){
  const c=JSON.parse(JSON.stringify(S.tkCfgFull||{types:[]}));
  const v=(id)=>{ const el=$(id); return el?el.value.trim():""; };
  c.guildId=S.protGuild||c.guildId||null; c.categoryId=v("tkCfgCat")||null; c.staffRoleId=v("tkCfgRole")||null; c.logChannelId=v("tkCfgLog")||null;
  c.maxOpen=Math.max(1,Number(v("tkCfgMax"))||3); c.cooldownSec=Math.max(0,Number(v("tkCfgCool"))||0); c.autoCloseHours=Math.max(0,Number(v("tkCfgAuto"))||0);
  c.panelChannelId=v("tkCfgPanel")||null; c.panelMode=v("tkCfgMode")||"buttons";
  c.panelStyle=v("tkCfgPStyle")||"embed"; c.panelColor=v("tkCfgPColor")||"#00ff5e";
  c.panelImage=v("tkCfgPImage")||null; c.panelThumb=v("tkCfgPThumb")||null; c.panelFooter=v("tkCfgPFooter")||"";
  c.panelTitle=v("tkCfgPTitle")||""; c.panelDesc=v("tkCfgPDesc")||"";
  c.welcome=v("tkCfgWelcome")||""; c.namePattern=v("tkCfgName")||"ticket-{number}-{user}";
  c.blacklist=v("tkCfgBlack").split(/[\s,]+/).map(x=>x.replace(/[^0-9]/g,"")).filter(x=>x.length>=5).slice(0,500); 
  c.quickReplies=v("tkCfgQuick").split("\n").map(l=>l.split("|")).filter(a=>a.length>=2&&a[0].trim()&&a.slice(1).join("|").trim()).map(a=>({label:a[0].trim().slice(0,40),text:a.slice(1).join("|").trim().slice(0,1000)}));
  (c.types||[]).forEach((ty,ti)=>{
    const nm=document.querySelector(`[data-type-name="${ti}"]`); if(nm) ty.name=nm.value.trim();
    const cat=document.querySelector(`[data-type-cat="${ti}"]`); if(cat) ty.categoryId=cat.value.trim()||null;
    const role=document.querySelector(`[data-type-role="${ti}"]`); if(role) ty.staffRoleId=role.value.trim()||null;
    const pr=document.querySelector(`[data-type-prio="${ti}"]`); if(pr) ty.defaultPriority=pr.value;
    const tw=document.querySelector(`[data-type-welcome="${ti}"]`); if(tw) ty.welcome=tw.value.trim();
    const pl=document.querySelector(`[data-type-plabel="${ti}"]`); if(pl) ty.panelLabel=pl.value.trim();
    const pe=document.querySelector(`[data-type-pemoji="${ti}"]`); if(pe) ty.panelEmoji=pe.value.trim();
    const pd=document.querySelector(`[data-type-pdesc="${ti}"]`); if(pd) ty.panelDesc=pd.value.trim();
    (ty.questions||[]).forEach((q,qi)=>{
      const lb=document.querySelector(`[data-q-label="${ti}-${qi}"]`); if(lb) q.q=lb.value.trim();
      const kd=document.querySelector(`[data-q-kind="${ti}-${qi}"]`); if(kd) q.kind=kd.value;
      const op=document.querySelector(`[data-q-opts="${ti}-${qi}"]`); if(op) q.options=op.value.split(",").map(s=>s.trim()).filter(Boolean).slice(0,10);
      const rq=document.querySelector(`[data-q-req="${ti}-${qi}"]`); if(rq) q.required=!!rq.checked;
    });
  });
  return c;
}
function bindInbox(){
  document.querySelectorAll("#tkFilters [data-st]").forEach(b=>b.addEventListener("click",()=>{ S.tkFilter=b.dataset.st; $("view").innerHTML=viewInbox(S.inboxAdmin); bindInbox(); }));
  const ts=$("tkTypeFilter");
  if(ts) ts.addEventListener("change",()=>{ S.tkTypeFilter=ts.value||""; $("view").innerHTML=viewInbox(S.inboxAdmin); bindInbox(); });
  const sb=$("tkSearchBtn");
  if(sb) sb.addEventListener("click",()=>{ S.tkQuery=($("tkSearch").value||"").trim(); $("view").innerHTML=viewInbox(S.inboxAdmin); bindInbox(); });
  const si=$("tkSearch");
  if(si) si.addEventListener("keydown",(e)=>{ if(e.key==="Enter"){ S.tkQuery=(si.value||"").trim(); $("view").innerHTML=viewInbox(S.inboxAdmin); bindInbox(); } });
  bindTicket();
}
function bindTickets(){
  const caret=$("ticketsCaret"), sub=$("ticketsSub");
  if(caret&&sub&&(location.hash.startsWith("#/tickets")||location.hash.startsWith("#/admin/tickets"))){ sub.classList.remove("hidden"); caret.classList.add("open"); }
}
function bindTicketNew(){
  document.querySelectorAll("#tkTypes [data-type]").forEach(b=>b.addEventListener("click",()=>{ S.tkType=b.dataset.type; S.ticket=null; $("view").innerHTML=viewTicketNew(); bindTicketNew(); }));
  const send=$("tkSend");
  if(!send) return;
  send.addEventListener("click", async ()=>{
    const types=(S.tcfg&&S.tcfg.types)||[];
    const typeId=S.tkType||(types[0]&&types[0].id);
    const answers=Array.from(document.querySelectorAll("[data-q]")).map(el=>({q:el.dataset.q,a:el.value.trim()})).filter(a=>a.a);
    const title=($("tkTitle").value||"").trim();
    const desc=($("tkDesc").value||"").trim();
    if(title.length<3){ toast(t("tickets_need_title"),true); return; }
    if(desc.length<5){ toast(t("tickets_need_desc"),true); return; }
    const type=types.find(x=>x.id===typeId);
    for(const q of (type&&type.questions)||[]){
      if(q.required===false) continue;
      if(!answers.find(a=>a.q===q.q&&a.a)){ toast(t("tickets_need_answer")+": "+q.q,true); return; }
    }
    const before=new Set((S.tickets||[]).map(x=>x.id));
    const old=send.textContent; send.disabled=true; send.textContent=t("saving");
    let job=null;
    try{
      const {ok,data}=await api("/api/tickets/new",{method:"POST",body:JSON.stringify({typeId,title,desc,answers,guildId:(S.protGuild||""),ownerName:(S.me.display_name||S.me.username)})});
      if(!ok){ send.disabled=false; send.textContent=old; toast(tkErr(data),true); return; }
      job=data.job;
    }catch(e){ send.disabled=false; send.textContent=old; toast(t("err_generic"),true); return; }
    for(let i=0;i<20;i++){
      await new Promise(r=>setTimeout(r,1200));
      if(job){
        try{ const {ok,data}=await api("/api/tickets/job?id="+job); if(ok&&data&&data.status==="failed"){ send.disabled=false; send.textContent=old; toast(tkErr({error:data.error}),true); return; } }catch(e){}
      }
      await loadMyTickets();
      const made=(S.tickets||[]).find(x=>!before.has(x.id));
      if(made){ toast(t("tickets_created")); location.hash="#/tickets/"+made.id; return; }
    }
    send.disabled=false; send.textContent=old;
    toast(t("tickets_slow"),true);
  });
}
function tkErr(data){
  const e=(data&&data.error)||"";
  const map={title_short:"tickets_need_title",desc_short:"tickets_need_desc",too_many_open:"tickets_too_many",duplicate_open:"tickets_dup",cooldown:"tickets_cooldown",no_guild:"tickets_no_guild",ticket_closed:"tickets_closed_note",empty_message:"tickets_empty_msg",bad_rating:"tickets_bad_rate",answer_required:"tickets_need_answer",forbidden:"tickets_staff_only"};
  const key=map[e];
  if(key) return t(key);
  if(e&&e.startsWith("answer_required")) return t("tickets_need_answer");
  return t("err_generic")+(e?" ("+e+")":"");
}
async function tkDiagFetch(gid){
  try{
    const r=await api("/api/admin/tickets-diag?guild="+encodeURIComponent(gid));
    if(r.ok&&r.data) return r.data;
    return null;
  }catch(_){ return null; }
}
function tkDiagHtml(d){
  const chOk=d.channels&&d.channels.status===200, roOk=d.roles&&d.roles.status===200;
  const roleTxt=(()=>{
    const g=(d.gate&&d.gate.reason)||"";
    if(g==="owner") return "مالك البوت";
    if(g==="guild_owner") return "مالك السيرفر";
    if(g==="oauth_perms"||g==="computed_perms") return "أدمن السيرفر";
    if(g==="no_admin_perms"||g==="computed_no_perms") return "ما عندك صلاحية إدارة";
    if(g==="not_in_guild") return "ما أنت عضو في هذا السيرفر";
    if(g==="no_oauth_token") return "جلسة ديسكورد منتهية — سجّل الدخول من جديد";
    if(String(g).indexOf("perm_check_failed")===0) return "تعذّر التحقق من صلاحيتك";
    return "غير معروفة";
  })();
  const a=tkAssets();
  const aCh=(a.channels||[]).length, aRo=(a.roles||[]).length, aCat=(a.categories||[]).length;
  const haveAssets=aCh+aRo+aCat>0;
  const cats=(d.channels&&d.channels.categories!=null)?d.channels.categories:aCat;
  const chN=haveAssets?aCh:((d.channels&&d.channels.count)||0);
  const roN=haveAssets?aRo:((d.roles&&d.roles.count)||0);
  const lines=[
    "حالة الاتصال بديسكورد: "+((d.bot_token_present&&chOk&&roOk)?"سليم":"فيه مشكلة"),
    "القنوات النصية: "+fmt(chN)+" · الرتب المتاحة: "+fmt(roN)+" · الفئات: "+fmt(cats),
    "صلاحيتك في هذا السيرفر: "+roleTxt
  ];
  let verdict="", color="#7bf7a4";
  if(!d.bot_token_present){ verdict="توكن البوت غير مضبوط في إعدادات الموقع، فالقوائم ما توصل. الحل: ضبط DISCORD_BOT_TOKEN في إعدادات الوركر."; color="#ff9b9b"; }
  else if(!chOk){ verdict="ديسكورد رفض طلب قنوات السيرفر (رمز "+((d.channels&&d.channels.status)||"?")+"). غالبًا البوت مو موجود في هذا السيرفر أو تم طرده. الحل: أعد إضافة البوت للسيرفر ثم أعد المحاولة."; color="#ff9b9b"; }
  else if(!roOk){ verdict="ديسكورد رفض طلب رتب السيرفر (رمز "+((d.roles&&d.roles.status)||"?")+"). الحل: تأكد أن البوت داخل السيرفر وأن صلاحية «إدارة الرتب» مفعّلة."; color="#ff9b9b"; }
  else if(!(d.gate&&d.gate.ok)){ verdict="ما عندك صلاحية إدارة في هذا السيرفر، فالقوائم ما تُعرض لك. الحل: أعطِ حسابك Administrator أو Manage Server، أو اختر سيرفر أنت أدمن فيه."; color="#ff9b9b"; }
  else if(!cats&&!((d.channels&&d.channels.count)||0)){ verdict="السيرفر موجود لكن ما فيه قنوات تُقرأ. الحل: تأكد أن السيرفر فيه قنوات وأن البوت يشوفها."; color="#ff9b9b"; }
  else verdict="كل شيء سليم.";
  return lines.map(l=>`<div>${esc(l)}</div>`).join("")+`<div style="margin-top:6px;color:${color};font-weight:600">${esc(verdict)}</div>`;
}
function tkModal(opt){
  opt=opt||{};
  return new Promise((res)=>{
    const ov=document.createElement("div");
    ov.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.62);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";
    const card=document.createElement("div");
    card.style.cssText="background:#0b1117;border:1px solid var(--line);border-radius:14px;padding:16px;width:100%;max-width:360px;box-shadow:0 24px 60px rgba(0,0,0,.6)";
    card.innerHTML=`<div style="font-size:13.5px;margin-bottom:10px;color:#e6e9ef">${esc(opt.title||"")}</div>`+
      (opt.input?`<input class="inp" id="tkmIn" placeholder="${esc(opt.placeholder||"")}" />`:"")+
      `<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px">
        <button type="button" class="btn btn-ghost sm" id="tkmNo">إلغاء</button>
        <button type="button" class="btn btn-primary sm" id="tkmYes">${esc(opt.ok||"تأكيد")}</button>
      </div>`;
    ov.appendChild(card); document.body.appendChild(ov);
    const done=(v)=>{ try{ov.remove();}catch(_){} res(v); };
    card.querySelector("#tkmNo").onclick=()=>done(opt.input?null:false);
    card.querySelector("#tkmYes").onclick=()=>{ const i=card.querySelector("#tkmIn"); done(opt.input?(i?i.value:""):true); };
    ov.onclick=(e)=>{ if(e.target===ov) done(opt.input?null:false); };
    const i=card.querySelector("#tkmIn"); if(i) setTimeout(()=>i.focus(),60);
  });
}
function bindTicket(){
  const view=$("view");
  let stars=0;
  document.querySelectorAll("#tkStars [data-star]").forEach(b=>b.addEventListener("click",()=>{
    stars=Number(b.dataset.star);
    document.querySelectorAll("#tkStars [data-star]").forEach(x=>x.classList.toggle("on", Number(x.dataset.star)<=stars));
  }));
  const rateSend=$("tkRateSend");
  if(rateSend) rateSend.addEventListener("click", async ()=>{
    if(!stars){ toast(t("tickets_bad_rate"),true); return; }
    const comment=($("tkRateComment").value||"").trim();
    const {ok}=await api("/api/tickets/action",{method:"POST",body:JSON.stringify({id:S.ticket.ticket.id,action:"rate",stars,comment})});
    if(ok){ toast(t("tickets_rated")); await new Promise(r=>setTimeout(r,1500)); await refreshTicket(); }
    else toast(t("err_generic"),true);
  });
  document.querySelectorAll("[data-quick]").forEach(b=>b.addEventListener("click",()=>{
    const q=(S.ticket.quick_replies||[])[Number(b.dataset.quick)];
    const box=$("tkReply"); if(q&&box){ box.value=q.text; box.focus(); }
  }));
  const send=$("tkReplySend");
  if(send) send.addEventListener("click", async ()=>{
    const body=($("tkReply").value||"").trim();
    if(!body){ toast(t("tickets_empty_msg"),true); return; }
    const old=send.textContent; send.disabled=true; send.textContent=t("saving");
    const isNote=!!($("tkNote")&&$("tkNote").checked);
    const {ok,data}=await api("/api/tickets/action",{method:"POST",body:JSON.stringify({id:S.ticket.ticket.id,action:"reply",body,note:isNote,name:(S.me.display_name||S.me.username)})});
    send.disabled=false; send.textContent=old;
    if(ok){ $("tkReply").value=""; await new Promise(r=>setTimeout(r,1500)); await refreshTicket(); }
    else toast(tkErr(data),true);
  });
  document.querySelectorAll("[data-tk]").forEach(b=>b.addEventListener("click", async ()=>{
    const act=b.dataset.tk;
    let payload={id:S.ticket.ticket.id,action:act,name:(S.me.display_name||S.me.username)};
    if(act==="close"){
      const reason=await tkModal({title:"سبب إغلاق التذكرة (اختياري)", input:true, placeholder:"مثال: تم الحل"});
      if(reason===null) return;
      payload.reason=reason;
    }
    if(act==="priority"){ payload.action="priority"; payload.priority=($("tkPrio")&&$("tkPrio").value)||"normal"; }
    if(act==="assign"){
      const uid=(($("tkAssignId")||{}).value||"").trim();
      if(!/^\d{5,25}$/.test(uid)){ toast("آيدي غير صالح",true); return; }
      payload.userId=uid;
    }
    if(act==="delete"){ const okDel=await tkModal({title:t("tickets_delete_confirm")||"تأكيد الحذف؟", ok:"حذف"}); if(!okDel) return; }
    b.disabled=true;
    const {ok,data}=await api("/api/tickets/action",{method:"POST",body:JSON.stringify(payload)});
    b.disabled=false;
    if(ok){
      const okMsg={claim:"تم استلام التذكرة · +1 نقطة",unclaim:"تم إلغاء الاستلام",assign:"تم إسناد التذكرة",priority:"تم تغيير الأولوية",close:"تم إغلاق التذكرة",reopen:"تم إعادة فتح التذكرة",close_request:"تم إرسال طلب الإغلاق للفريق",delete:"تم حذف التذكرة"}[act]||t("saved");
      toast(okMsg);
      await new Promise(r=>setTimeout(r,1500)); await refreshTicket();
      if(act==="claim"&&S.protGuild){ try{ const tp=await api("/api/admin/ticket-staff-top?guild="+encodeURIComponent(S.protGuild)); if(tp.ok&&tp.data) S.tkTopStaff=tp.data; }catch(_){} }
    }
    else toast(tkErr(data),true);
  }));
  ddEnhanceAll($("view"));
  const qs=$("quickSearch");
  if(qs) qs.addEventListener("input",()=>{
    const v=(qs.value||"").trim().toLowerCase();
    document.querySelectorAll("#quickWrap [data-quick]").forEach(b=>{ b.style.display=(!v||b.textContent.toLowerCase().includes(v))?"":"none"; });
  });
  const hb=$("tkHtmlBtn");
  if(hb) hb.addEventListener("click", async ()=>{
    const id=S.ticket&&S.ticket.ticket&&S.ticket.ticket.id; if(!id) return;
    try{
      const res=await fetch(API+"/api/tickets/transcript?id="+encodeURIComponent(id)+"&format=html",{headers:{authorization:"Bearer "+token()}});
      if(!res.ok){ toast("ما قدرت أجيب الأرشيف",true); return; }
      const html=await res.text();
      const blob=new Blob([html],{type:"text/html;charset=utf-8"});
      const a=document.createElement("a");
      a.href=URL.createObjectURL(blob); a.download="ticket-"+id+".html";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    }catch(e){ toast(t("err_generic"),true); }
  });
}
async function refreshTicket(){
  if(!S.ticket) return;
  const id=S.ticket.ticket.id;
  await loadTicket(id);
  if(currentRoute==="ticket"&&S.ticket){ $("view").innerHTML=viewTicket(); bindTicket(); }
  if(currentRoute==="adminTickets"&&S.ticket){ $("view").innerHTML=viewAdminTickets(); bindAdminTickets(); }
}
function tpReadForm(){
  const cur=tkPanelDef();
  const p=JSON.parse(JSON.stringify(cur));
  p.title=($("tpTitle")||{}).value||"";
  p.description=($("tpDesc")||{}).value||"";
  p.channelId=(($("tpChannel")||{}).value)||null;
  p.welcome={on:!!(($("tpWelcomeOn")||{}).checked), text:(($("tpWelcomeText")||{}).value)||""};
  const pingSel=$("tpPingRoles");
  p.pingRoles={on:!!(($("tpPingOn")||{}).checked), roleIds:pingSel?[...pingSel.selectedOptions].map(o=>o.value):[]};
  const rows=[...document.querySelectorAll("[data-tp-type]")];
  p.types=rows.map((row,i)=>{
    const g=(f)=>{ const el=row.querySelector('[data-tp-f="'+f+'"]'); if(!el) return null; if(el.multiple) return [...el.selectedOptions].map(o=>o.value); return el.value; };
    const prev=(cur.types&&cur.types[i])||{};
    const questions=[...row.querySelectorAll("[data-tp-q]")].map(qr=>{
      const get=(f)=>{ const el=qr.querySelector('[data-tpq-f="'+f+'"]'); if(!el) return null; return el.type==="checkbox"?el.checked:el.value; };
      const kind=get("kind")||"text";
      const opts=kind==="select"?String(get("options")||"").split(",").map(x=>x.trim()).filter(Boolean).slice(0,25):[];
      return { q:String(get("q")||"").trim().slice(0,160), kind, options:opts, required:!!get("required") };
    }).filter(q=>q.q).slice(0,10);
    const tags=String(g("tags")||"").split(",").map(x=>x.trim()).filter(Boolean).slice(0,10).map(x=>x.slice(0,32));
    return { id:prev.id||("type"+(i+1)), name:g("name")||"", nameEn:prev.nameEn||"", emoji:g("emoji")||"", description:g("description")||"", order:Number(g("order"))||(i+1), categoryId:g("categoryId")||null, staffRoleIds:g("staffRoleIds")||[], tags, questions, defaultPriority:prev.defaultPriority||"normal", enabled:true };
  });
  return p;
}
async function tpSave(publish){
  const gid=S.protGuild||""; if(!gid) return;
  const out=$("tpOut"); if(out) out.textContent=publish?"جارٍ النشر…":"جارٍ الحفظ…";
  const patch=tpReadForm();
  const rrSel=$("tpRrRoles");
  patch.settings=Object.assign({},patch.settings||{},{remindersOn:!!(($("tpRemOn")||{}).checked),warnBeforeCloseMin:Number((($("tpRemWarn")||{}).value)||0),firstReplyRemindMin:Number((($("tpRemFirst")||{}).value)||0),staleRemindHours:Number((($("tpRemStale")||{}).value)||0),archiveChannelId:(($("tpArchive")||{}).value)||null,closeRequest:{on:!!(($("tpCrOn")||{}).checked),timeoutMin:Number((($("tpCrMin")||{}).value)||60)},roundRobin:{on:!!(($("tpRrOn")||{}).checked),roleIds:rrSel?[...rrSel.selectedOptions].map(o=>o.value):[]}});
  const colVal=($("tpColor")||{}).value||"";
  patch.identity={color:colVal?parseInt(colVal.replace("#",""),16):null,footer:(($("tpFooter")||{}).value)||"",imageUrl:(($("tpImage")||{}).value)||""};
  try{
    const {ok,data}=await api("/api/admin/ticket-panel",{method:"POST",body:JSON.stringify({guild:gid,patch,publish:!!publish})});
    if(ok&&data&&data.panel){ S.tkPanel=data.panel; if(out) out.textContent=publish?"تم إرسال اللوحة للبوت":"تم الحفظ"; }
    else { if(out) out.textContent=""; toast((data&&data.error==="forbidden")?"ما عندك صلاحية في هذا السيرفر":t("err_generic"),true); }
  }catch(e){ if(out) out.textContent=""; toast(t("err_generic"),true); }
  setTimeout(()=>{ const o=$("tpOut"); if(o) o.textContent=""; },4000);
  if(currentRoute==="adminTickets"){ $("view").innerHTML=viewAdminTickets(); bindAdminTickets(); }
}
function bindTkPanel(){
  document.querySelectorAll("[data-tp-mode]").forEach(b=>b.addEventListener("click",()=>{
    const p=tpReadForm(); p.mode=b.dataset.tpMode; S.tkPanel=p;
    $("view").innerHTML=viewAdminTickets(); bindAdminTickets();
  }));
  const add=$("tpTypeAdd");
  if(add) add.addEventListener("click",(ev)=>{
    ev.preventDefault(); ev.stopPropagation();
    try{
      const p=tpReadForm();
      p.types=Array.isArray(p.types)?p.types:[];
      p.types.push({id:"type"+Date.now().toString(36).slice(-4),name:"نوع جديد",emoji:"🎫",description:"",order:p.types.length+1,categoryId:null,staffRoleIds:[],tags:[],questions:[],enabled:true});
      S.tkPanel=p;
      $("view").innerHTML=viewAdminTickets(); bindAdminTickets();
      const last=document.querySelectorAll("[data-tp-type]");
      if(last.length) last[last.length-1].scrollIntoView({block:"center"});
    }catch(e){ toast("تعذّر إضافة النوع: "+(e&&e.message||""),true); }
  });
  document.querySelectorAll("[data-tp-del]").forEach(b=>b.addEventListener("click",()=>{
    const p=tpReadForm(); p.types.splice(Number(b.dataset.tpDel),1);
    S.tkPanel=p; $("view").innerHTML=viewAdminTickets(); bindAdminTickets();
  }));
  document.querySelectorAll("[data-tpq-add]").forEach(b=>b.addEventListener("click",()=>{
    const ti=Number(b.dataset.tpqAdd);
    const p=tpReadForm();
    p.types[ti].questions=p.types[ti].questions||[];
    p.types[ti].questions.push({q:"سؤال جديد",kind:"text",options:[],required:true});
    S.tkPanel=p; $("view").innerHTML=viewAdminTickets(); bindAdminTickets();
  }));
  document.querySelectorAll("[data-tpq-del]").forEach(b=>b.addEventListener("click",()=>{
    const [ti,qi]=b.dataset.tpqDel.split("-").map(Number);
    const p=tpReadForm();
    p.types[ti].questions.splice(qi,1);
    S.tkPanel=p; $("view").innerHTML=viewAdminTickets(); bindAdminTickets();
  }));
  document.querySelectorAll('[data-tpq-f="kind"]').forEach(sel=>sel.addEventListener("change",()=>{
    const row=sel.closest("[data-tp-q]"); const opts=row&&row.querySelector('[data-tpq-f="options"]');
    if(opts) opts.style.display=sel.value==="select"?"block":"none";
  }));
  const dgb=$("tkDiagBtn");
  if(dgb) dgb.addEventListener("click",async ()=>{
    const gid=S.protGuild||""; if(!gid) return;
    const out=$("tkDiagOut"); if(!out) return;
    out.style.display="block"; out.textContent="جارٍ الفحص…";
    const d=await tkDiagFetch(gid);
    if(!d){ out.textContent="تعذّر إجراء الفحص، حاول مرة ثانية."; return; }
    out.innerHTML=tkDiagHtml(d);
  });
  const arl=$("tkAssetsReload");
  if(arl) arl.addEventListener("click",async ()=>{
    const gid=S.protGuild||""; if(!gid) return;
    arl.disabled=true; const old=arl.textContent; arl.textContent="جارٍ التحميل…";
    await loadTkAssets(gid); arl.disabled=false; arl.textContent=old;
    $("view").innerHTML=viewAdminTickets(); bindAdminTickets();
  });
  ddEnhanceAll($("view"));
  document.querySelectorAll("[data-staff-filter]").forEach(b=>b.addEventListener("click",()=>{
    S.tkOwnerFilter=b.dataset.staffFilter||""; tkPrefSave();
    $("view").innerHTML=viewAdminTickets(); bindAdminTickets();
  }));
  const sv=$("tpSave"); if(sv) sv.addEventListener("click",()=>tpSave(false));
  const pb=$("tpPublish"); if(pb) pb.addEventListener("click",()=>tpSave(true));
}
function bindAdminTickets(){
  document.querySelectorAll("#tkFilters [data-st]").forEach(b=>b.addEventListener("click",async ()=>{
    S.tkFilter=b.dataset.st; tkPrefSave(); $("view").innerHTML=viewAdminTickets(); bindAdminTickets();
    await loadAdminTickets(); if(currentRoute==="adminTickets"){ $("view").innerHTML=viewAdminTickets(); bindAdminTickets(); }
  }));
  bindTkPanel();
  const sb=$("tkSearchBtn");
  if(sb) sb.addEventListener("click",async ()=>{
    S.tkQuery=($("tkSearch").value||"").trim(); tkPrefSave();
    await loadAdminTickets(); if(currentRoute==="adminTickets"){ $("view").innerHTML=viewAdminTickets(); bindAdminTickets(); }
  });
  const reRenderTk=()=>{ tkPrefSave(); $("view").innerHTML=viewAdminTickets(); bindAdminTickets(); };
  const os=$("tkOwnerFilter"); if(os) os.addEventListener("change",()=>{ S.tkOwnerFilter=os.value||""; reRenderTk(); });
  const so=$("tkSort"); if(so) so.addEventListener("change",()=>{ S.tkSort=so.value||"activity"; reRenderTk(); });
  const gr=$("tkGroup"); if(gr) gr.addEventListener("change",()=>{ S.tkGroup=gr.value||"status"; reRenderTk(); });
  const ts=$("tkTypeFilter"); if(ts) ts.addEventListener("change",()=>{ S.tkTypeFilter=ts.value||""; reRenderTk(); });
  const tg=$("tkTagFilter"); if(tg) tg.addEventListener("change",()=>{ S.tkTag=tg.value||""; reRenderTk(); });
  document.querySelectorAll("[data-addq]").forEach(b=>b.addEventListener("click",()=>{
    S.tkCfgFull=readCfgForm();
    const ti=Number(b.dataset.addq);
    S.tkCfgFull.types[ti].questions=S.tkCfgFull.types[ti].questions||[];
    S.tkCfgFull.types[ti].questions.push({q:"",kind:"text",options:[],required:true});
    $("view").innerHTML=viewAdminTickets(); bindAdminTickets();
  }));
  document.querySelectorAll("[data-delq]").forEach(b=>b.addEventListener("click",()=>{
    S.tkCfgFull=readCfgForm();
    const [ti,qi]=b.dataset.delq.split("-").map(Number);
    S.tkCfgFull.types[ti].questions.splice(qi,1);
    $("view").innerHTML=viewAdminTickets(); bindAdminTickets();
  }));
  document.querySelectorAll("[data-deltype]").forEach(b=>b.addEventListener("click",()=>{
    S.tkCfgFull=readCfgForm();
    S.tkCfgFull.types.splice(Number(b.dataset.deltype),1);
    $("view").innerHTML=viewAdminTickets(); bindAdminTickets();
  }));
  const addType=$("tkTypeAdd");
  if(addType) addType.addEventListener("click",()=>{
    S.tkCfgFull=readCfgForm();
    S.tkCfgFull.types=S.tkCfgFull.types||[];
    S.tkCfgFull.types.push({id:"type"+Date.now().toString(36).slice(-4),name:"",categoryId:null,staffRoleId:null,defaultPriority:"normal",autoCloseHours:0,questions:[]});
    $("view").innerHTML=viewAdminTickets(); bindAdminTickets();
  });
  const pub=$("tkPanelPublish");
  if(pub) pub.addEventListener("click",async ()=>{
    const cfg=readCfgForm();
    if(!cfg.panelChannelId){ toast(t("tickets_panel_need_channel"),true); return; }
    const old=pub.textContent; pub.disabled=true; pub.textContent=t("saving");
    const gidP=S.protGuild||cfg.guildId||"";
    const {ok,data}=await api("/api/admin/ticket-panel",{method:"POST",body:JSON.stringify({guild:gidP,patch:{channelId:cfg.panelChannelId},publish:true})});
    pub.disabled=false; pub.textContent=old;
    if(ok){ toast(t("tickets_panel_sent")); await new Promise(r=>setTimeout(r,5000)); await loadAdminTicketConfig(); if(currentRoute==="adminTickets"){ $("view").innerHTML=viewAdminTickets(); bindAdminTickets(); } }
    else toast(t("err_generic"),true);
  });
  const save=$("tkCfgSave");
  if(save) save.addEventListener("click",async ()=>{
    const cfg=readCfgForm();
    if(!cfg.guildId){ toast(t("tickets_guild_required"),true); return; }
    const old=save.textContent; save.disabled=true; save.textContent=t("saving");
    const gid=S.protGuild||cfg.guildId||"";
    const patch={settings:{maxOpen:cfg.maxOpen,cooldownSec:cfg.cooldownSec,autoCloseHours:cfg.autoCloseHours,logChannelId:cfg.logChannelId||null,namePattern:cfg.namePattern,blacklist:cfg.blacklist||[],quickReplies:cfg.quickReplies||[]},welcome:{on:cfg.welcomeOn===undefined?true:!!cfg.welcomeOn,text:cfg.welcome||""},types:(cfg.types||[]).map((t,i)=>({id:t.id,name:t.name,nameEn:t.nameEn,emoji:t.emoji||"",description:t.description||"",order:i+1,categoryId:t.categoryId||null,staffRoleIds:t.staffRoleIds||(t.staffRoleId?[t.staffRoleId]:[]),questions:t.questions||[],defaultPriority:t.defaultPriority||"normal",enabled:t.enabled!==false}))};
    const {ok}=await api("/api/admin/ticket-config",{method:"POST",body:JSON.stringify({guild:gid,patch})});
    save.disabled=false; save.textContent=old;
    if(ok){ toast(t("saved")); await new Promise(r=>setTimeout(r,3000)); await loadAdminTicketConfig(); await loadTicketsConfig(); if(currentRoute==="adminTickets"){ $("view").innerHTML=viewAdminTickets(); bindAdminTickets(); } }
    else toast(t("err_generic"),true);
  });
}

let RENDER_SEQ=0;
async function render(){
  try{ applyHeaderLang(); }catch(_){}
  setTimeout(function(){ try{ translateDom(); }catch(_){} }, 90);
  const __seq=++RENDER_SEQ;
  const hash=location.hash.replace(/^#/,"") || "/";
  const view=$("view");
  if(hash.indexOf("/ai")===0){ try{ currentRoute="ai"; try{ markNav("ai"); }catch(_){} if(window.__pbAiRender){ window.__pbAiRender(); } else { view.innerHTML = '<div class="card pad" style="text-align:center;padding:40px 20px"><p style="color:var(--muted);font-size:13px;margin:0">جارٍ التحميل…</p></div>'; } return; }catch(_){} }
  if(hash.indexOf("/streak")===0){ try{ currentRoute="streak"; try{ markNav("streak"); }catch(_){} if(window.__pbStreakRender){ window.__pbStreakRender(); } else { view.innerHTML = '<div class="card pad" style="text-align:center;padding:40px 20px"><p style="color:var(--muted);font-size:13px;margin:0">جارٍ التحميل…</p></div>'; } return; }catch(_){} }
  if(!token()){
    if(hash.indexOf("/tickets")===0){
      currentRoute="tickets"; markNav("tickets");
      view.innerHTML=`<div class="head"><div><h2>${t("tickets_title")}</h2><p>${t("tickets_sub")}</p></div></div><div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("needs_login")}</p><a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a></div>`;
      return;
    }
    if(hash.indexOf("/pricing")===0){
      currentRoute="landing"; markNav("home");
      view.innerHTML = viewPricingPage();
      setTimeout(function(){ try{ bindPricingSeg(); bindPopularMotion(); bindLandingFx(); }catch(_){} }, 30);
      return;
    }
    currentRoute="landing"; markNav("home");
    view.innerHTML = S.pub ? viewLandingV2() : '<div class="list">'+'<div class="skel" style="height:240px"></div>'+'</div>';
    setTimeout(function(){ try{ bindPricingSeg(); bindPopularMotion(); bindLandingFx(); }catch(_){} }, 30);
    if(!S.pub) loadPublic().then(()=>{ if(!token() && currentRoute==="landing") render(); });
    return;
  }
  const me=await loadMe();
  if(!me){ view.innerHTML=viewLogin(); return; }

  if(hash==="/servers" || hash==="/"){
    currentRoute=hash==="/"?"home":"servers";
    markNav(currentRoute);
    view.innerHTML = currentRoute==="home" ? viewHome() : viewServers();
    if(currentRoute==="home") startDailyClock();
    if(currentRoute==="home" && me && (!S.myProfile || S.myProfile.id!==me.id)){
      loadProfile(me.id).then(()=>{ if(currentRoute==="home"){ $("view").innerHTML=viewHome(); startDailyClock(); } });
    }
    if(currentRoute==="home"){ if(!S.guilds) loadGuilds().then(()=>{ if(currentRoute==="home") render(); }); }
    else { if(!S.guilds) { view.innerHTML=viewServers(); loadGuilds().then(()=>render()); } }
    return;
  }
  if(hash.startsWith("/server/")){
    currentRoute="server"; markNav("server");
    const id=hash.split("/")[2];
    if(id) saveGuild(id); else paintManage();
    view.innerHTML='<div class="list">'+'<div class="skel" style="height:180px"></div>'+'</div>';
    try{
      const {ok,data}=await api("/api/guilds/"+id);
      if(ok){ S.serverDetail=data; paintDrawerGuild(); view.innerHTML=viewServer(data); }
      else { toast(t("err_generic"),true); location.hash="#/servers"; }
    }catch(e){ toast(t("err_generic"),true); location.hash="#/servers"; }
    return;
  }
  if(hash.startsWith("/protection")){
    currentRoute="protection"; markNav("server");
    const gid=hash.split("/")[2]||S.protGuild||"";
    if(gid) saveGuild(gid); else paintManage();
    $("view").innerHTML=viewProtection();
    if(gid && (!S.prot || S.prot.guild_id!==gid)){
      try{ const {data}=await api("/api/protect/"+gid); S.prot=data; }catch(e){ S.prot=null; }
      if(currentRoute==="protection") $("view").innerHTML=viewProtection();
    }
    return;
  }
  if(hash==="/discovery"){
    currentRoute="discovery"; markNav("store");
    $("view").innerHTML=viewDiscovery();
    await loadDiscovery();
    if(currentRoute==="discovery"){ $("view").innerHTML=viewDiscovery(); bindDiscovery(); }
    return;
  }
  if(hash==="/shopd"){
    currentRoute="shopd"; markNav("store");
    $("view").innerHTML=viewShopD();
    await loadShopState();
    bindShopStore();
    $("view").innerHTML=viewShopD(); bindShopStore();
    return;
  }
  if(hash==="/invest" || hash==="/projects"){
    location.replace("#/");
    return;
  }
  if(hash==="/store"){
    currentRoute="store"; markNav("store");
    $("view").innerHTML=viewStore();
    await loadStore();
    if(currentRoute==="store"){ $("view").innerHTML=viewStore(); bindStore(); }
    return;
  }
  if(hash==="/store/purchases"){
    currentRoute="storePurchases"; markNav("store");
    $("view").innerHTML=viewStorePurchases();
    await loadPurchases();
    if(currentRoute==="storePurchases"){ $("view").innerHTML=viewStorePurchases(); }
    return;
  }
  if(hash==="/store/my"){
    currentRoute="storeMy"; markNav("store");
    $("view").innerHTML=viewStoreMy();
    await loadSeller();
    await loadMyProducts();
    if(currentRoute==="storeMy"){ $("view").innerHTML=viewStoreMy(); bindStore(); }
    return;
  }
  if(hash==="/store/apply"){
    currentRoute="storeApply"; markNav("store");
    $("view").innerHTML=viewStoreApply();
    await loadSeller();
    if(currentRoute==="storeApply"){ $("view").innerHTML=viewStoreApply(); bindStore(); }
    return;
  }
  if(hash==="/tickets"||hash==="/tickets/mine"){
    currentRoute="tickets"; markNav("tickets");
    $("view").innerHTML=viewInbox(false); bindInbox();
    await loadMyTickets(); await loadTicketsConfig();
    if(__seq===RENDER_SEQ && (location.hash==="#/tickets"||location.hash==="#/tickets/mine")){ $("view").innerHTML=viewInbox(false); bindInbox(); }
    return;
  }
  if(hash==="/tickets/new"){
    location.hash="#/tickets"; return;
  }
  if(hash==="__never__"){
    currentRoute="ticketNew"; markNav("tickets");
    $("view").innerHTML=viewTicketNew(); bindTickets();
    if(!S.tcfg){ await loadTicketsConfig(); if(currentRoute==="ticketNew"){ $("view").innerHTML=viewTicketNew(); } }
    bindTicketNew();
    return;
  }
  if(hash.startsWith("/tickets/")&&hash.endsWith("/transcript")){
    const id=hash.split("/")[2]||"";
    currentRoute="transcript"; markNav("tickets");
    $("view").innerHTML='<div class="list"><div class="skel" style="height:260px"></div></div>';
    S.transcript=null;
    try{ const {ok,data}=await api("/api/tickets/transcript?id="+encodeURIComponent(id)); if(ok) S.transcript=data; }catch(e){}
    if(currentRoute!=="transcript") return;
    if(!S.transcript){ toast(t("err_generic"),true); location.hash="#/tickets"; return; }
    $("view").innerHTML=viewTranscript();
    return;
  }
  if(hash.startsWith("/tickets/")){
    const id=hash.split("/")[2]||"";
    currentRoute="ticket"; markNav("tickets");
    $("view").innerHTML='<div class="list"><div class="skel" style="height:220px"></div></div>';
    await loadTicket(id);
    if(__seq!==RENDER_SEQ || !location.hash.startsWith("#/tickets/")) return;
    if(!S.ticket){ $("view").innerHTML=viewInbox(false); toast(S.ticketLoadErr==="not_found"?"التذكرة غير موجودة.":"تعذّر تحميل التذكرة، حاول مرة ثانية.",true); location.hash="#/tickets"; return; }
    await loadMyTickets(); await loadTicketsConfig();
    if(__seq!==RENDER_SEQ) return;
    $("view").innerHTML=viewInbox(false); bindInbox();
    return;
  }
  if(hash.startsWith("/admin/tickets/")){
    const id=hash.split("/")[3]||"";
    currentRoute="adminTickets"; markNav("tickets");
    $("view").innerHTML='<div class="list"><div class="skel" style="height:220px"></div></div>';
    await loadTicket(id);
    if(__seq!==RENDER_SEQ || !location.hash.startsWith("#/admin/tickets/")) return;
    await loadAdminTickets(); await loadAdminTicketConfig();
    if(__seq!==RENDER_SEQ) return;
    $("view").innerHTML=viewAdminTickets(); bindAdminTickets(); bindInbox();
    return;
  }
  if(hash==="/admin/tickets"){
    currentRoute="adminTickets"; markNav("tickets");

    $("view").innerHTML=viewAdminTickets();
    await loadAdminTickets(); await loadAdminTicketConfig();
    if(__seq===RENDER_SEQ && location.hash==="#/admin/tickets"){ $("view").innerHTML=viewAdminTickets(); bindAdminTickets(); bindInbox(); }
    return;
  }
  if(hash==="/admin"){
    currentRoute="admin"; markNav("admin");
    if(!isAdminUser()){ $("view").innerHTML=viewAdmin(); return; }
    $("view").innerHTML=viewAdmin();
    await loadAdmin();
    if(currentRoute==="admin"){ $("view").innerHTML=viewAdmin(); bindAdmin(); }
    return;
  }
  if(hash==="/docs"){
    currentRoute="docs"; markNav(null);
    $("view").innerHTML=viewDocs();
    await loadCmds();
    if(currentRoute==="docs") $("view").innerHTML=viewDocs();
    return;
  }
  if(hash==="/compare"){
    currentRoute="compare"; markNav(null);
    $("view").innerHTML=viewPremiumCompare();
    return;
  }
  if(hash==="/changelog"){
    currentRoute="changelog"; markNav(null);
    $("view").innerHTML=viewChangelog();
    return;
  }
  if(hash==="/terms"){
    currentRoute="terms"; markNav(null);
    $("view").innerHTML=viewLegal("terms");
    return;
  }
  if(hash==="/privacy"){
    currentRoute="privacy"; markNav(null);
    $("view").innerHTML=viewLegal("privacy");
    return;
  }
  if(hash==="/embed"){
    currentRoute="embed"; markNav("embed");
    $("view").innerHTML=viewEmbed();
    await loadControl();
    if(__seq===RENDER_SEQ && location.hash==="#/embed"){ $("view").innerHTML=viewEmbed(); bindEmbed(); }
    return;
  }
  if(hash==="/cmds"){
    currentRoute="cmds"; markNav("cmds");
    $("view").innerHTML=viewCmds();
    await loadCmds();
    if(__seq===RENDER_SEQ && location.hash==="#/cmds"){ $("view").innerHTML=viewCmds(); bindCmds(); }
    return;
  }
  if(hash==="/feat" || hash.startsWith("/feat/")){
    const ftab=hash.split("/")[2]||"";
    currentRoute="feat"; markNav("feat");
    $("view").innerHTML=viewFeat();
    if(!S.tags){ loadTags().then(()=>{ if(currentRoute==="feat"){ $("view").innerHTML=viewFeat(); bindFeat(); } }).catch(()=>{}); }
    if(!S.reminders){ loadReminders().then(()=>{ if(currentRoute==="feat"){ $("view").innerHTML=viewFeat(); bindFeat(); } }).catch(()=>{}); }
    if(!S.feat || !S.feat.settings){
      await loadFeat();
      if(__seq===RENDER_SEQ && currentRoute==="feat"){ $("view").innerHTML=viewFeat(); bindFeat(); }
    } else { bindFeat(); }
    if(!S.sched || !S.ar){
      loadJobs().then(()=>{ if(currentRoute==="feat" && location.hash.indexOf("#/feat")===0){ $("view").innerHTML=viewFeat(); bindFeat(); } }).catch(()=>{});
    }
    if(!S.tkCfg){
      loadTkCfg().then(()=>{ if(currentRoute==="feat" && location.hash.indexOf("#/feat")===0){ $("view").innerHTML=viewFeat(); bindFeat(); } }).catch(()=>{});
    }
    if(ftab){
      const fmap={starboard:"secSb",suggestions:"secSg",invites:"secIv",counter:"secCt",tempvoice:"secTv",social:"secSo"};
      const target=$(fmap[ftab]||"");
      if(target){ setTimeout(()=>{ try{ target.scrollIntoView({block:"start"}); target.style.boxShadow="0 0 0 2px rgba(0,255,94,.45)"; setTimeout(()=>{ target.style.boxShadow=""; },2200); }catch(e){} },250); }
    }
    return;
  }
  if(hash==="/mod"){
    currentRoute="mod"; markNav("mod");
    $("view").innerHTML=viewMod();
    await loadMod();
    if(__seq===RENDER_SEQ && location.hash==="#/mod"){ $("view").innerHTML=viewMod(); bindMod(); }
    return;
  }
  if(hash==="/forms" || hash.startsWith("/forms/")){
    const sub=hash.split("/")[2]||"";
    const tab=(sub==="questions"||sub==="templates"||sub==="conditions"||sub==="responses"||sub==="export")?sub:"forms";
    const rmap={forms:"forms",questions:"formsQs",templates:"formsTpl",conditions:"formsCond",responses:"formsResp",export:"formsExp"};
    currentRoute="forms"; markNav(rmap[tab]);
    $("view").innerHTML=viewForms(tab); bindForms(tab);
    const needBasics=(!S.feat || !S.feat.settings || !S.prot);
    await Promise.all([(S.guilds? Promise.resolve() : loadGuilds().catch(()=>{})),(needBasics? fmLoadBasics() : Promise.resolve())]);
    if(location.hash.startsWith("#/forms")){ $("view").innerHTML=viewForms(tab); bindForms(tab); }
    if(needBasics){
      loadFeat().then(()=>{
        if(!location.hash.startsWith("#/forms") || S.fmDirty) return;
        $("view").innerHTML=viewForms(tab); bindForms(tab);
      }).catch(()=>{});
    }
    return;
  }
  if(hash==="/control"){
    currentRoute="control"; markNav("control");
    $("view").innerHTML=viewControl();
    await loadControl();
    if(__seq===RENDER_SEQ && location.hash==="#/control"){ $("view").innerHTML=viewControl(); bindControl(); }
    return;
  }
  if(hash==="/redeem"){
    currentRoute="redeem"; markNav("redeem");
    $("view").innerHTML=viewRedeem(); bindRedeem();
    return;
  }
  if(hash==="/manage"){
    currentRoute="manage"; markNav("manage");
    $("view").innerHTML=viewManage();
    if(!S.quote){
      try{ const {data}=await api("/api/premium/refund-quote"); S.quote=data; }catch(e){ S.quote={eligible:false}; }
      if(currentRoute==="manage") $("view").innerHTML=viewManage();
    }
    return;
  }
  if(hash==="/premium"){
    currentRoute="premium"; markNav("premium");
    view.innerHTML=viewPremium();
    if(!S.plans||!S.shopData){ await Promise.all([loadPlans(), loadShop()]); if(currentRoute==="premium") view.innerHTML=viewPremium(); }
    return;
  }
  if(hash.startsWith("/u/")){
    const pid=hash.slice(3).replace(/[^0-9]/g,"");
    currentRoute="profile"; markNav(null);
    if(!S.profile || S.profile.id!==pid) S.profile=null;
    $("view").innerHTML=viewProfile();
    for(let i=0;i<3;i++){ try{ await loadProfile(pid); if(S.profile) break; }catch(e){} await new Promise(r=>setTimeout(r,600)); }
    try{ if(!S.tiers) await loadShop(); }catch(e){}
    $("view").innerHTML=viewProfile(); bindProgress();
    loadShowcase(pid);
    return;
  }
  if(hash==="/coupons"){
    S.adminTab="coupons"; location.hash="#/admin"; return;
  }
  if(hash==="/analytics"){
    currentRoute="analytics"; markNav("analytics");
    $("view").innerHTML=viewAnalytics(); bindAnalytics();
    if(!S.anData) loadAnalytics(S.anDays||7).then(()=>{ if(currentRoute==="analytics"){ $("view").innerHTML=viewAnalytics(); bindAnalytics(); } }).catch(()=>{});
    return;
  }
  if(hash==="/ranks"){
    currentRoute="ranks"; markNav("ranks");
    $("view").innerHTML=viewRanks();
    try{ if(!S.profile && S.me) await loadProfile(S.me.id); if(!S.tiers) await loadShop(); }catch(e){}
    $("view").innerHTML=viewRanks();
    return;
  }
  if(hash==="/shop"){
    currentRoute="shop"; markNav("shop");
    $("view").innerHTML=viewShop();
    try{ await loadShop(); }catch(e){}
    $("view").innerHTML=viewShop(); bindProgress();
    if(!S.xpShop) loadXpShop().then(()=>{ if(currentRoute==="shop"){ $("view").innerHTML=viewShop(); bindProgress(); } }).catch(()=>{});
    return;
  }
  if(hash==="/top"){
    currentRoute="top"; markNav("top");
    view.innerHTML=viewTop();
    await loadTop(S.topType||"diamonds");
    if(currentRoute==="top"){ view.innerHTML=viewTop(); bindTop(); }
    return;
  }
  if(hash==="/transfers"){
    currentRoute="transfers"; markNav("transfers");
    view.innerHTML=viewTransfers();
    if(!S.transfers){ try{ const {data}=await api("/api/transfers"); S.transfers=data.transfers||[]; }catch(e){ S.transfers=[]; } if(currentRoute==="transfers") view.innerHTML=viewTransfers(); }
    return;
  }
  if(hash==="/templates"){ currentRoute="templates"; markNav(null); const vt=$("view"); if(vt) vt.innerHTML=""; return; }
  if(hash==="/verify"){ currentRoute="verify"; markNav(null); const vv=$("view"); if(vv) vv.innerHTML=""; return; }
  if(hash==="/build"){ currentRoute="build"; markNav(null); const vb=$("view"); if(vb) vb.innerHTML=""; return; }
  if(hash==="/makeover"){ currentRoute="makeover"; markNav(null); const vm=$("view"); if(vm) vm.innerHTML=""; return; }
  location.hash="#/";
}

/* ---------------- actions ---------------- */
function closeAvatarMenu(){ const m=$("avatarMenu"), a=$("topAvatar"); if(m) m.classList.add("hidden"); if(a) a.setAttribute("aria-expanded","false"); }
function clearAvatarMenuOnLogout(){ closeAvatarMenu(); }
function toggleAvatarMenu(){ const m=$("avatarMenu"), a=$("topAvatar"); if(!m) return; const open=m.classList.contains("hidden"); m.classList.toggle("hidden", !open); if(a) a.setAttribute("aria-expanded", open?"true":"false"); }

document.addEventListener("keydown", (e)=>{ if(e.key==="Escape") closeAvatarMenu(); });

document.addEventListener("click", async (e)=>{
  const claim=e.target.closest("#claimBtn");
  if(claim) return doClaim(claim);

  const mg=e.target.closest("[data-manage]");
  if(mg){ location.hash="#/server/"+mg.dataset.manage; return; }

  const inv=e.target.closest("[data-invite]");
  if(inv){
    const g=(S.guilds||[]).find(x=>x.id===inv.dataset.invite);
    const base="https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071";
    window.open(base+"&guild_id="+inv.dataset.invite+"&disable_guild_select=true","_blank","noopener");
    return;
  }

  const cs=e.target.closest("#cancelSubBtn");
  if(cs) return openRefundConfirm();

  const sw=e.target.closest(".sw");
  if(sw){ const on=sw.dataset.on==="1"; sw.dataset.on=on?"0":"1"; sw.classList.toggle("on",!on); return; }

  const chip=e.target.closest(".chip");
  if(chip){ const box=chip.parentElement; box.querySelectorAll(".chip").forEach(c=>c.classList.remove("on")); chip.classList.add("on"); return; }

  const sv=e.target.closest("[data-save]");
  if(sv) return saveProtect(sv.dataset.save, sv);

  const ps=e.target.closest("#protSetupBtn");
  if(ps){ location.hash="#/protection/"+ps.dataset.guild; return; }

  const plan=e.target.closest("[data-plan]");
  if(plan) return openConfirm(plan.dataset.plan);

  if(e.target.closest("#giftSearch")) return doGiftSearch();
  if(e.target.closest("#giftCancel")){ GIFTTARGET=null; const gb=$("giftBox"); if(gb) gb.innerHTML=""; return; }
  if(e.target.closest("#giftConfirm")) return showGiftPlans();
  const gp=e.target.closest("[data-gift-plan]");
  if(gp) return openGiftConfirm(gp.dataset.giftPlan);

  if(e.target.closest("#langBtn")||e.target.closest("#langTop")){ setLang(LANG==="ar"?"en":"ar"); return; }
  if(e.target.closest("#topAvatar")){ toggleAvatarMenu(); return; }
  if(e.target.closest("#menuProfile")){ e.preventDefault(); closeAvatarMenu(); const uid=S.me&&S.me.id?String(S.me.id):""; if(uid){ location.hash="#/u/"+uid; } return; }
  if(e.target.closest("#menuLogout")){ closeAvatarMenu(); clearToken(); S.me=null; S.guilds=null; closeDrawer(); location.hash="#/"; render(); return; }
  if(!e.target.closest("#avatarMenu") && !e.target.closest("#topAvatar")) closeAvatarMenu();
  if(e.target.closest("#logoutBtn")){ clearAvatarMenuOnLogout(); clearToken(); S.me=null; S.guilds=null; closeDrawer(); location.hash="#/"; render(); return; }
  const gc=e.target.closest("[data-caret]");
  if(gc){
    const gsub=$(gc.dataset.caret);
    if(gsub){ const gopen=gsub.classList.contains("hidden"); gsub.classList.toggle("hidden", !gopen); gc.classList.toggle("open", gopen); }
    return;
  }
  if(e.target.closest("#storeCaret")){
    const sub=$("storeSub"), c=$("storeCaret");
    const open=sub.classList.contains("hidden");
    sub.classList.toggle("hidden", !open);
    c.classList.toggle("open", open);
    return;
  }
  if(e.target.closest("#ticketsCaret")){
    const sub=$("ticketsSub"), c=$("ticketsCaret");
    if(sub&&c){
      const open=sub.classList.contains("hidden");
      sub.classList.toggle("hidden", !open);
      c.classList.toggle("open", open);
    }
    return;
  }
  if(e.target.closest("#formsCaret")){
    const sub=$("formsSub"), c=$("formsCaret");
    if(sub&&c){
      const open=sub.classList.contains("hidden");
      sub.classList.toggle("hidden", !open);
      c.classList.toggle("open", open);
    }
    return;
  }
  if(e.target.closest("#burger")){ openDrawer(); return; }
  if(e.target.closest("#scrim")){ closeDrawer(); return; }
  if(e.target.closest("[data-close]")){ $("modalWrap").classList.remove("on"); return; }
});

function setLang(l){
  LANG=l; localStorage.setItem(LANG_KEY,l);
  try{ const np=langPathFor(l); if(np && np!==location.pathname+location.search+location.hash) history.replaceState(null,"",np); }catch(_){}
  applyLang(); closeDrawer();
  S.top=null; S.transfers=null;
  render();
}

async function doClaim(btn){
  btn.disabled=true; btn.textContent=t("claiming");
  try{
    const {ok}=await api("/api/claim",{method:"POST"});
    if(!ok) throw new Error();
    toast(t("claimed"));
    const started=Date.now();
    const timer=setInterval(async()=>{
      await loadMe(true);
      if(currentRoute==="home") { $("view").innerHTML=viewHome(); startDailyClock(); }
      if((Date.now()-started>2500 && S.me && !S.me.claim_pending) || Date.now()-started>20000) clearInterval(timer);
    },1400);
  }catch(err){
    toast(t("claim_err"),true);
    btn.disabled=false; btn.textContent=t("claim");
  }
}

async function openConfirm(planId){
  const plans=S.plans||[]; const p=plans.find(x=>x.id===planId);
  if(!p) return;
  const me=await loadMe(true); if(!me) return;
  if(!S.shopData){ try{ await loadShop(); }catch(_){} }
  const couponPct=Number((S.shopData&&S.shopData.coupon)||0);
  const price=couponPct>0?Math.max(1,Math.round(Number(p.price)*(100-couponPct)/100)):Number(p.price);
  const active=me.premium&&me.premium.active;
  const base=active?Number(me.premium.expires_at):Date.now();
  const expiry=base+p.days*86400000;
  delete CPN.prem;
  const after=Number(me.diamonds)-price;
  const enough=after>=0;
  $("modal").innerHTML=`
    <h3>${t("confirm_title")}</h3>
    <div class="sub">${t("confirm_sub")}</div>
    <div class="kv"><span>${t("c_plan")}</span><b>${p.days} ${t("days")}</b></div>
    <div class="kv"><span>${t("c_price")}</span><b>${fmt(price)}<span class="diamond"></span></b></div>
    ${couponPct>0?`<div class="kv"><span style="color:var(--gold)">${t("c_coupon")} ${couponPct}%</span><b style="color:var(--gold)">−${fmt(Number(p.price)-price)}<span class="diamond"></span></b></div>`:""}
    <div class="kv"><span>${t("c_after")}</span><b id="premAfter" class="${enough?"":"bad"}">${fmt(after)}<span class="diamond"></span></b></div>
    <div class="kv"><span>${t("c_expiry")}</span><b>${dateStr(expiry)}</b></div>
    ${active?`<div class="kv"><span>${t("c_note")}</span><b style="font-weight:600;max-width:60%;text-align:end">${t("c_extend")}</b></div>`:""}
    <div class="kv" id="premInsuf" style="${enough?"display:none":""}"><span style="color:var(--danger)">${t("insufficient")}</span><b></b></div>
    <div id="cpnPrice_prem"></div>
    <div id="cpnbox_prem">${cpnBlockHTML("prem")}</div>
    <div class="actions">
      <button class="btn btn-ghost" data-close>${t("cancel")}</button>
      <button class="btn btn-primary" id="buyBtn" ${enough?"":"disabled"}>${t("confirm")}</button>
    </div>`;
  $("modalWrap").classList.add("on");
  mountCpn($("modal"),"prem","premium",{planId:p.id,amount:Number(p.price)},()=>{
    const el=$("cpnPrice_prem"); const st=CPN.prem;
    if(el) el.innerHTML=(st&&st.code&&!st.unverified&&st.price!=null&&st.listPrice!=null)?`<div class="kv"><span>قبل الخصم</span><b>${fmt(st.listPrice)}<span class="diamond"></span></b></div><div class="kv"><span>بعد الخصم</span><b style="color:var(--gold)">${fmt(st.price)}<span class="diamond"></span></b></div>`:"";
    const eff=(st&&st.code&&!st.unverified&&st.price!=null)?Number(st.price):Number(price);
    const afterNow=Number(me.diamonds)-eff;
    const af=$("premAfter"); if(af){ af.className=afterNow>=0?"":"bad"; af.innerHTML=fmt(afterNow)+'<span class="diamond"></span>'; }
    const ins=$("premInsuf"); if(ins) ins.style.display=afterNow>=0?"none":"";
    const bb=$("buyBtn"); if(bb) bb.disabled=afterNow<0;
  });
  const buy=$("buyBtn");
  buy.addEventListener("click", async ()=>{
    buy.disabled=true; buy.textContent=t("buying");
    try{
      const cc=(CPN.prem&&CPN.prem.code)||"";
      const bodyA={plan:p.id,request_id:reqId()};
      if(cc) bodyA.couponCode=cc;
      const {data}=await api("/api/premium/buy",{method:"POST",body:JSON.stringify(bodyA)});
      const buyInfo=data||{};
      if(data&&data.error){
        toast(data.error==="insufficient"?t("insufficient"):buyErrMsg(data.error),true);
        buy.disabled=false; buy.textContent=t("confirm"); return;
      }
      toast(t("pending"));
      const started=Date.now();
      const stopBuy=(msg,bad)=>{
        if(msg) toast(msg,!!bad);
        buy.disabled=false; buy.textContent=t("confirm");
      };
      const timer=setInterval(async()=>{
        try{
          const {data:st}=await api("/api/premium/state");
          const errAt=st && st.last_error ? Number(st.last_error.created_at)||0 : 0;
          if(st && st.last_error && errAt >= started - 5000){
            clearInterval(timer);
            $("modalWrap").classList.remove("on");
            stopBuy(buyErrMsg(st.last_error.error), true);
            return;
          }
          const fresh = st && st.last_purchase && Number(st.last_purchase.created_at) > started - 5000;
          if(fresh && !st.pending){
            clearInterval(timer);
            $("modalWrap").classList.remove("on");
            const paid=Number(buyInfo.price), lst=Number(buyInfo.listPrice), dsc=Number(buyInfo.discount)||0;
            let m=t("bought");
            if(isFinite(paid)&&paid>=0) m+=" · "+fmt(paid)+(paid===0?" (مجاني بالكوبون)":" دايموند");
            if(dsc>0 && isFinite(lst) && lst>paid) m+=" (قبل الخصم "+fmt(lst)+")";
            toast(m);
            if(buyInfo.couponCode){
              try{ await api("/api/premium/coupon-redeem",{method:"POST",body:JSON.stringify({code:buyInfo.couponCode})}); }catch(_){}
            }
            await loadMe(true);
            render();
            return;
          }
          if(Date.now()-started>25000){
            clearInterval(timer);
            stopBuy("ما وصل تأكيد التفعيل — تقدر تجرّب مرة ثانية بعد شوي.", true);
          }
        }catch(_){}
      },1200);
    }catch(e){
      toast(tf("buy_fail",{e:e.message||"error"}),true);
      buy.disabled=false; buy.textContent=t("confirm");
    }
  });
}

async function openRefundConfirm(){
  const me=await loadMe(true); if(!me) return;
  let q=S.quote;
  try{ const {data}=await api("/api/premium/refund-quote"); q=data; S.quote=data; }catch(e){}
  if(!q || !q.eligible){ toast(t("refund_none"),true); return; }
  const after=Number(me.diamonds||0)+Number(q.amount||0);
  $("modal").innerHTML=`
    <h3>${t("confirm_refund_title")}</h3>
    <div class="sub">${t("confirm_refund_sub")}</div>
    <div class="kv"><span>${t("days_used")}</span><b>${fmt(Math.max(0,(q.days||0)-(q.days_left||0)))}</b></div>
    <div class="kv"><span>${t("days_left")}</span><b>${fmt(q.days_left)}</b></div>
    <div class="kv"><span>${t("refund_amount")}</span><b class="ok">${fmt(q.amount)}<span class="diamond"></span></b></div>
    <div class="kv"><span>${t("after_refund")}</span><b>${fmt(after)}<span class="diamond"></span></b></div>
    <div class="actions">
      <button class="btn btn-ghost" data-close>${t("cancel")}</button>
      <button class="btn btn-primary" id="doRefund">${t("confirm_cancel")}</button>
    </div>`;
  $("modalWrap").classList.add("on");
  $("doRefund").addEventListener("click", async ()=>{
    const btn=$("doRefund"); btn.disabled=true; btn.textContent=t("refund_pending");
    try{
      const {data}=await api("/api/premium/refund",{method:"POST"});
      if(data.error && data.error!=="already"){ toast(t("refund_none"),true); btn.disabled=false; btn.textContent=t("confirm_cancel"); return; }
      toast(t("refund_pending"));
      const started=Date.now();
      const timer=setInterval(async()=>{
        try{
          const {data:st}=await api("/api/premium/state");
          if(st && !st.pending && !(st.premium && st.premium.active)){
            clearInterval(timer);
            $("modalWrap").classList.remove("on");
            toast(t("refunded"));
            S.quote=null;
            await loadMe(true);
            render();
            return;
          }
          if(Date.now()-started>25000){ clearInterval(timer); toast(t("err_generic"),true); }
        }catch(_){}
      },1200);
    }catch(e){ toast(t("err_generic"),true); btn.disabled=false; btn.textContent=t("confirm"); }
  });
}

async function saveProtect(kind, btn){
  const gid=S.protGuild; if(!gid) return;
  const on=(id)=>document.getElementById(id)?.dataset.on==="1";
  const val=(id)=>document.getElementById(id)?.value||"";
  const settings={};
  if(kind==="antihacks"){
    const action=document.querySelector("#ah_action .chip.on")?.dataset.val;
    if(!val("ah_channel")) return toast(t("choose"),true);
    if(!action) return toast(t("ah_action"),true);
    settings.antihacks={ channelId: val("ah_channel"), action, roleId: val("ah_role")||null, timeoutMinutes: Number(val("ah_timeout"))||1440 };
  } else if(kind==="antihacks_off"){
    settings.antihacks=null;
  } else if(kind==="antiban"){
    settings.antiban={ status: on("ab_sw")?"on":"off", limit: Number(val("ab_limit"))||1 };
  } else if(kind==="antibots"){
    settings.antibots = on("bots_sw")?"on":"off";
  } else if(kind==="roles"){
    settings.roles={ status: on("roles_sw")?"on":"off", limit: Number(val("roles_limit"))||1 };
  } else if(kind==="rooms"){
    settings.rooms={ status: on("rooms_sw")?"on":"off", limit: Number(val("rooms_limit"))||1 };
  } else if(kind==="log"){
    settings.log_channel = val("log_channel")||null;
  }
  const old=btn.textContent; btn.disabled=true; btn.textContent="…";
  try{
    const {data}=await api("/api/protect/"+gid+"/save",{method:"POST",body:JSON.stringify({settings})});
    if((data&&data.error) || (data&&data.ok===false)){ toast(t("err_generic")+" ("+((data&&data.error)||"failed")+")",true); }
    else{
      toast(t("saved"));
      const started=Date.now();
      const timer=setInterval(async()=>{
        try{
          const {data:p}=await api("/api/protect/"+gid);
          if(p && !p.pending){
            S.prot=p;
            clearInterval(timer);
            return;
          }
          if(Date.now()-started>20000) clearInterval(timer);
        }catch(_){}
      },1200);
    }
  }catch(err){ toast(t("err_generic"),true); }
  btn.disabled=false; btn.textContent=old;
}

/* ---------------- daily countdown ---------------- */
let dailyTimer=null;
function startDailyClock(){
  clearInterval(dailyTimer);
  const btn=document.getElementById("claimBtn");
  const clock=document.getElementById("dailyClock");
  if(!btn || !clock) return;
  const readyAt=Number(btn.dataset.readyAt||0);
  const tick=()=>{
    const left=readyAt-Date.now();
    if(left<=0){
      clearInterval(dailyTimer);
      const c=document.getElementById("dailyClock");
      if(c) c.textContent="00:00:00";
      btn.disabled=false;
      btn.dataset.readyAt="0";
      btn.innerHTML=t("claim");
      return;
    }
    const el=document.getElementById("dailyClock");
    if(!el){ clearInterval(dailyTimer); return; }
    const h=Math.floor(left/3600000), m=Math.floor((left%3600000)/60000), sec=Math.floor((left%60000)/1000);
    el.textContent=[h,m,sec].map(v=>String(v).padStart(2,"0")).join(":");
  };
  tick();
  dailyTimer=setInterval(tick,1000);
}

/* ---------------- boot ---------------- */
function takeToken(){
  if(!location.hash) return;
  const params=new URLSearchParams(location.hash.slice(1));
  const tk=params.get("t"), error=params.get("error");
  if(tk||error) history.replaceState(null,"",location.pathname+location.search+"#/");
  if(tk){ localStorage.setItem(TOKEN_KEY,tk); restoreReturnPath(); }
  if(error) setTimeout(()=>toast(t("err_login")+" ("+error+")",true),300);
}

let _meRefreshAt=0;
document.addEventListener("visibilitychange",()=>{
  if(document.visibilityState!=="visible") return;
  if(Date.now()-_meRefreshAt<60000) return;
  _meRefreshAt=Date.now();
  loadMe(true).then(()=>{
    paintPremiumLocks();
    if(["feat","mod","shop","manage"].includes(currentRoute)){ try{ render(); }catch(_){} }
  }).catch(()=>{});
});
window.addEventListener("hashchange",()=>{ closeDrawer(); render(); });
takeToken();
applyLang();
render();

function paintBuildFoot(){
  var d = document.getElementById("buildFoot");
  if (!d) {
    d = document.createElement("div");
    d.id = "buildFoot";
    d.style.cssText = "text-align:center;font-size:10.5px;color:var(--muted);padding:18px 0 26px;letter-spacing:1px";
    document.body.appendChild(d);
  }
  d.textContent = "PromoBot · build " + BUILD;
}
setTimeout(paintBuildFoot, 500);
setInterval(paintBuildFoot, 2500);


/* ---------------- المشاريع (اقتصاد المشاريع) ---------------- */
const PROJ_ICON = { kiosk_small:"<path d=\"M3 10h18v9H3z\"/><path d=\"M7 10V6h10v4\"/><path d=\"M9 19v-4h6v4\"/>", stall:"<path d=\"M4 10h16l-2 10H6z\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3\"/>", kiosk:"<path d=\"M3 10h18v9H3z\"/><path d=\"M7 10V6h10v4\"/><path d=\"M9 19v-4h6v4\"/>", cafe:"<path d=\"M4 8h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z\"/><path d=\"M16 9h2a2 2 0 0 1 0 4h-2\"/><path d=\"M3 21h14\"/>", store:"<path d=\"M4 4h16l1 5H3z\"/><path d=\"M5 9v11h14V9\"/><path d=\"M9 20v-6h6v6\"/>", company:"<path d=\"M3 21h18\"/><path d=\"M5 21V7l7-4 7 4v14\"/><path d=\"M9 21v-6h6v6\"/>", factory:"<path d=\"M3 21V10l5 3V10l5 3V8l5 3v10z\"/><path d=\"M7 21v-4M12 21v-4M17 21v-4\"/>" };
function projIcon(id, size, col){
  var p = PROJ_ICON[id] || PROJ_ICON.stall;
  return '<svg viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="'+col+'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
}
const PROJ_STATE_META={ok:{c:"var(--neon)",label:""},tired:{c:"#ffb020",label:"المشروع يتعب"},critical:{c:"#ff4d5e",label:"آخر يوم"},stopped:{c:"#ff4d5e",label:"متوقف"}};
function projHealthColor(h){ h=Number(h)||0; return h<10?"#ff4d5e":(h<30?"#ffb020":"var(--neon)"); }
function viewProjects(){
  const p = S.projects || {};
  const items = p.items || [];
  const owned = items.filter(x=>x.owned);
  const free = items.filter(x=>!x.owned);
  const bal = p.balance || 0, perDay = p.perDay || 0, worth = p.worth || 0, net = p.netWorth || bal + worth, pending = p.pending || 0;
  const head = `<div class="head"><div><h2>المشاريع</h2><p>اشترِ مشروعًا بالدايموند ويصرف لك كل يوم تكون فيه نشطًا. المشروع التزام طويل — ما يرجع فلوسه قبل ٣٤ يومًا.</p></div></div>`;
  const dl = S.daily || {};
  const daily = `<section class="card pad" style="margin-bottom:12px;border-color:rgba(0,255,94,.35)">
    <div style="display:flex;align-items:center;gap:10px">
      <div style="flex:1"><b style="font-size:13px">حضورك اليومي</b><div style="font-size:11px;color:var(--muted);margin-top:3px">اليوم ${fmt(dl.streak||0)} من ٧ · ${dl.canClaim?"جاهز للاستلام":"استلمت اليوم"}</div></div>
      <div style="text-align:center"><div style="font-size:15px;font-weight:900;color:var(--neon);white-space:nowrap">${pfDia()}${fmt(dl.next||3)}</div><div style="font-size:10px;color:var(--muted)">المكافأة</div></div>
    </div>
    <div style="display:flex;gap:4px;margin-top:10px">${(dl.ladder||[3,5,7,9,11,13,15]).map((v,i)=>`<div style="flex:1;text-align:center;font-size:9.5px;padding:4px 0;border-radius:8px;background:${i<Number(dl.streak||0)?"rgba(0,255,94,.18)":"rgba(255,255,255,.05)"};color:${i<Number(dl.streak||0)?"var(--neon)":"var(--muted)"}">${fmt(v)}</div>`).join("")}</div>
    <div style="display:flex;gap:8px;margin-top:10px;align-items:center"><button class="btn btn-primary sm" id="dlClaim" type="button" style="width:auto"${dl.canClaim?"":" disabled"}>استلم</button><span id="dlMsg" style="font-size:11px;color:var(--muted)"></span></div>
  </section>`;
  const wk = S.weekly || {};
  const weekly = `<section class="card pad" style="margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:10px">
      <div style="flex:1"><b style="font-size:13px">هدف الأسبوع</b><div style="font-size:11px;color:var(--muted);margin-top:3px">${esc(wk.label||"")}</div></div>
      <div style="text-align:center"><div style="font-size:14px;font-weight:900;color:var(--gold);white-space:nowrap">${pfDia()}${fmt(wk.reward||0)}</div><div style="font-size:10px;color:var(--muted)">الجائزة</div></div>
    </div>
    <div style="display:flex;align-items:center;gap:8px;margin-top:10px">
      <div style="flex:1;height:7px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden"><div style="height:100%;width:${Math.round(((wk.progress||0)/(wk.target||1))*100)}%;background:var(--gold);border-radius:99px"></div></div>
      <span style="font-size:11px;color:var(--muted)">${fmt(wk.progress||0)}/${fmt(wk.target||0)}</span>
      <button class="btn ${wk.done&&!wk.claimed?'btn-primary':'btn-ghost'} sm" id="wkClaim" type="button" style="width:auto"${(wk.done&&!wk.claimed)?"":" disabled"}>${wk.claimed?"تم":"استلم"}</button>
    </div>
  </section>`;
  const wealth = `<section class="card pad" style="margin-bottom:12px;border-color:rgba(255,211,92,.35)">
    <div style="font-size:11px;letter-spacing:2px;color:var(--gold);margin-bottom:8px">ثروتك</div>
    <div style="display:flex;gap:10px;text-align:center">
      <div style="flex:1"><div style="font-size:19px;font-weight:900">${pfDia()}${fmt(net)}</div><div style="font-size:10.5px;color:var(--muted)">صافي الثروة</div></div>
      <div style="flex:1;border-right:1px solid rgba(255,255,255,.08);border-left:1px solid rgba(255,255,255,.08)"><div style="font-size:19px;font-weight:900;color:var(--neon)">${pfDia()}${fmt(perDay)}</div><div style="font-size:10.5px;color:var(--muted)">دخل يومي</div></div>
      <div style="flex:1"><div style="font-size:19px;font-weight:900">${fmt(owned.length)}/${fmt(p.cap||6)}</div><div style="font-size:10.5px;color:var(--muted)">مشاريع</div></div>
    </div>
    <div class="kv" style="margin-top:10px"><span>رصيدك</span><b>${pfDia()}${fmt(bal)}</b></div>
  </section>`;
  const claim = owned.length ? `<section class="card pad" style="margin-bottom:12px;${pending>0?'border-color:rgba(0,255,94,.45)':''}">
      <div style="display:flex;align-items:center;gap:10px">
        <div style="flex:1"><b style="font-size:13px">المستحق الآن</b><div style="font-size:11px;color:var(--muted);margin-top:3px">${pending>0?'دايموند جاهز للاستلام — اضغط استلم.':'ما فيه مستحق بعد. دخل اليوم يتحسب بعد أول نشاط لك في يوم جديد.'}</div></div>
        <div style="text-align:center"><div style="font-size:17px;font-weight:900;color:var(--gold);white-space:nowrap">${pfDia()}${fmt(pending)}</div></div>
      </div>
      <div style="display:flex;gap:8px;margin-top:10px"><button class="btn btn-primary sm" id="projClaim" type="button" style="width:auto"${pending>0?'':' disabled'}>استلم</button><span id="projMsg" style="font-size:11px;color:var(--muted)"></span></div>
    </section>` : "";
  const ownedCards = owned.map(x=>{
    const meta = PROJ_STATE_META[x.state] || PROJ_STATE_META.ok;
    const col = x.state==="ok" ? projHealthColor(x.health) : meta.c;
    const hp = Math.max(0, Math.min(100, Number(x.health)||0));
    const healthRow = `<div style="margin-top:10px">
        <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);margin-bottom:4px"><span>صحة المشروع</span><span style="color:${col};font-weight:800">${fmt(hp)}٪</span></div>
        <div style="height:7px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden"><div style="height:100%;width:${Math.max(2,hp)}%;background:${col};border-radius:99px;transition:width .35s"></div></div>
      </div>`;
    let bottom = "";
    if (x.state==="stopped") {
      bottom = `<div style="margin-top:10px;padding:9px 10px;border-radius:12px;background:rgba(255,77,94,.08);border:1px solid rgba(255,77,94,.35)">
          <div style="font-size:11.5px;color:#ff8b96;line-height:1.7">متوقف. أحيِه بـ ${fmt(x.revivePrice)} دايموند خلال ${fmt(x.stopLeft)} يوم، وبعدها يضيع نهائيًا.</div>
          <button class="btn btn-primary sm" type="button" data-proj-act="${x.id}" style="width:100%;margin-top:8px">إحياء المشروع · ${pfDia()}${fmt(x.revivePrice)}</button>
        </div>`;
    } else {
      bottom = `<div style="display:flex;gap:8px;margin-top:10px;align-items:center;flex-wrap:wrap">
          <button class="btn ${x.decidedToday?'btn-ghost':'btn-primary'} sm" type="button" data-proj-act="${x.id}" style="width:auto"${x.decidedToday?' disabled':''}>${x.decidedToday?"قرار اليوم مأخوذ":"قرار اليوم"}</button>
          <span style="font-size:11px;color:var(--muted)">${x.boostPct?("دخل +"+fmt(x.boostPct)+"٪ شغّال"):(x.pausedToday?"الدخل متوقف اليوم":"")}</span>
        </div>`;
    }
    return `<div class="card pad" style="margin-bottom:10px;border:1.5px solid ${col}44;border-right:4px solid ${col}">
      <div style="display:flex;gap:10px;align-items:center">
        <div style="width:40px;height:40px;border-radius:12px;background:${col}1a;display:flex;align-items:center;justify-content:center">${projIcon(x.id,22,col)}</div>
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><b style="font-size:14px">${esc(x.name)}</b>${meta.label?`<span class="tag" style="color:${col};border-color:${col}66;font-size:10px">${meta.label}</span>`:""}${x.boostPct?`<span class="tag" style="color:var(--gold);border-color:rgba(255,211,92,.5);font-size:10px">+${fmt(x.boostPct)}٪</span>`:""}${x.boom?`<span class="tag" style="color:var(--neon);border-color:rgba(0,255,94,.55);font-size:10px">ازدهار ×1.5</span>`:""}${x.streak?`<span class="tag" style="font-size:10px">سلسلة ${fmt(x.streak)}/٣</span>`:""}</div>
          <div style="font-size:11px;color:var(--muted);margin-top:3px">${esc(x.desc)}</div>
        </div>
        <div style="text-align:end;min-width:66px">
          <div style="font-size:14px;font-weight:900;color:var(--gold);white-space:nowrap">${pfDia()}${fmt(x.effPerDay)}</div>
          <div style="font-size:10px;color:var(--muted)">يوميًا</div>
        </div>
      </div>
      ${healthRow}
      <div style="margin-top:8px">
        <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);margin-bottom:4px"><span>الشهرة${x.fame>=60?' · مشهور':''}</span><span style="color:#ffd35c;font-weight:800">${fmt(x.fame)}٪</span></div>
        <div style="height:6px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden"><div style="height:100%;width:${Math.max(2,Math.min(100,Number(x.fame)||0))}%;background:linear-gradient(90deg,#ffd35c,#ff9f1a);border-radius:99px"></div></div>
        ${x.fameMult>1?`<div style="font-size:10.5px;color:#ffd35c;margin-top:4px">الشهرة ترفع الدخل ×${x.fameMult}</div>`:""}
        ${(x.fameBonus||x.achClean||x.achIncome)?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
          ${x.fameBonus?`<span class="tag" style="font-size:10px;color:#ffd35c;border-color:rgba(255,211,92,.5)">+${fmt(x.fameBonus)} من المستثمرين</span>`:""}
          ${x.achClean?`<span class="tag" style="font-size:10px">إنجاز: ٧ أيام نظيفة</span>`:""}
          ${x.achIncome?`<span class="tag" style="font-size:10px">إنجاز: ١٠٠٠ دخل</span>`:""}
        </div>`:""}
      </div>
      ${x.challenge?`<div style="margin-top:10px;padding:10px;border-radius:12px;background:rgba(255,159,26,.08);border:1px solid rgba(255,159,26,.4)">
        <div style="font-size:12.5px;font-weight:800;color:#ffb020">⚠ ${esc(x.challenge.kind)}</div>
        <div style="font-size:11px;color:var(--muted);margin-top:4px">أمامك ${fmt(x.challenge.hoursLeft)} ساعة. تجاهلها ينزل الصحة والشهرة والدخل.</div>
        <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
          <button class="btn btn-primary sm" type="button" data-pdec="${x.id}:ch_fix" style="width:auto">ادفع ${pfDia()}${fmt(x.challenge.cost)} وحلّها</button>
          <button class="btn btn-ghost sm" type="button" data-pdec="${x.id}:ch_work" style="width:auto">اشتغل عليها</button>
          <button class="btn btn-ghost sm" type="button" data-pdec="${x.id}:ch_ignore" style="width:auto;color:#ff8b96">تجاهل</button>
        </div>
      </div>`:""}
      ${bottom}
    </div>`;
  }).join("");
  const cards = free.map(x=>{
    const canBuy = bal >= x.price;
    const tag = x.state==="lost" ? '<span class="tag" style="color:#ff4d5e;border-color:rgba(255,77,94,.5);font-size:10px">ضاع</span>' : (x.state==="sold" ? '<span class="tag" style="font-size:10px">بعته</span>' : "");
    return `<div class="card pad" style="margin-bottom:8px;border-right:3px solid rgba(255,255,255,.10)">
      <div style="display:flex;gap:10px;align-items:center">
        <div style="width:38px;height:38px;border-radius:12px;background:rgba(255,255,255,.05);display:flex;align-items:center;justify-content:center">${projIcon(x.id,22,'var(--muted)')}</div>
        <div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><b style="font-size:13.5px">${esc(x.name)}</b>${tag}</div>
        <div style="font-size:11px;color:var(--muted);margin-top:3px">${esc(x.desc)}</div></div>
        <div style="text-align:center;min-width:64px"><div style="font-size:12.5px;font-weight:800;color:var(--gold);white-space:nowrap">${pfDia()}${fmt(x.price)}</div><div style="font-size:10px;color:var(--muted);margin-top:2px">${pfDia()}${fmt(x.perDay)} يوميًا</div></div>
      </div>
      <div style="display:flex;gap:8px;margin-top:8px;align-items:center;flex-wrap:wrap">
        <span style="font-size:11px;color:var(--muted)">يرجّع رأس المال في ${fmt(x.payback)} يوم</span>
        <button class="btn ${canBuy?'btn-primary':'btn-ghost'} sm" type="button" data-proj-buy="${x.id}" style="width:auto;margin-right:auto"${canBuy?'':' disabled'}>${canBuy?'اشترِ':'دايموند غير كافٍ'}</button>
      </div>
    </div>`;
  }).join("");
  return head + daily + weekly + wealth + claim + (owned.length?`<div style="font-size:12.5px;font-weight:800;margin:4px 0 8px">مشاريعك</div>`+ownedCards:"") + `<div style="font-size:12.5px;font-weight:800;margin:12px 0 8px">المشاريع المتاحة</div>` + cards;
}
function openProjSheet(id){
  const p = S.projects || {};
  const x = (p.items || []).find(i=>i.id===id);
  if (!x) return;
  const bal = Number(p.balance||0);
  const col = x.state==="ok" ? projHealthColor(x.health) : (PROJ_STATE_META[x.state]||PROJ_STATE_META.ok).c;
  const sellCash = Math.round(Number(x.price||0)*0.6);
  const opts = x.stopped ? `
      <button class="btn btn-primary" type="button" data-pdec="${x.id}:revive" style="width:100%;margin-bottom:8px"${bal<Number(x.revivePrice||0)?' disabled':''}>إحياء المشروع · ${pfDia()}${fmt(x.revivePrice)} · صحة ٥٠٪</button>
      <button class="btn btn-ghost" type="button" data-pdec="${x.id}:sell" style="width:100%;margin-bottom:8px;color:#ff4d5e;border-color:rgba(255,77,94,.45)">بيع المشروع · تستلم ${pfDia()}${fmt(sellCash)} ويروح</button>`
    : `
      <button class="btn btn-primary" type="button" data-pdec="${x.id}:reinvest" style="width:100%;margin-bottom:8px"${(bal<150||x.decidedToday)?' disabled':''}>إعادة استثمار · ١٥٠ دايموند · +٢٥ صحة · +١٥٪ دخل ٧ أيام</button>
      <button class="btn btn-ghost" type="button" data-pdec="${x.id}:push" style="width:100%;margin-bottom:8px"${x.decidedToday?' disabled':''}>اضغط أكثر · -١٥ صحة · +٤٠٪ دخل ٣ أيام</button>
      <button class="btn btn-ghost" type="button" data-pdec="${x.id}:rest" style="width:100%;margin-bottom:8px"${x.decidedToday?' disabled':''}>راحة · +٣٠ صحة · الدخل يتوقف اليوم</button>
      <button class="btn btn-ghost" type="button" data-pdec="${x.id}:marketing" style="width:100%;margin-bottom:8px">حملة تسويق · ${pfDia()}${fmt(Math.max(1,Math.round(Number(x.price||0)*0.05)))} · +١٢ شهرة</button>
      <button class="btn btn-ghost" type="button" data-pdec="${x.id}:sell" style="width:100%;margin-bottom:8px;color:#ff4d5e;border-color:rgba(255,77,94,.45)">بيع المشروع · تستلم ${pfDia()}${fmt(sellCash)} ويروح</button>`;
  $("modal").innerHTML = `<h3>قرار ${esc(x.name)}</h3>
    <div class="sub">قرار واحد في اليوم — وهو اللي يوقف نزيف الصحة.</div>
    <div class="kv"><span>الصحة</span><b style="color:${col}">${fmt(x.health)}٪</b></div>
    <div class="kv"><span>الدخل اليومي</span><b>${pfDia()}${fmt(x.effPerDay)}</b></div>
    <div class="kv"><span>رصيدك</span><b>${pfDia()}${fmt(bal)}</b></div>
    <div style="margin-top:10px">${opts}</div>
    <div class="actions"><button class="btn btn-ghost" data-close>إغلاق</button></div>`;
  $("modalWrap").classList.add("on");
  $("modal").querySelectorAll("[data-pdec]").forEach(b=>b.addEventListener("click",()=>{
    const parts = String(b.getAttribute("data-pdec")||"").split(":");
    projDecide(parts[0], parts[1], b);
  }));
}
async function projDecide(id, action, btn){
  if (action==="sell" && btn && btn.getAttribute("data-armed")!=="1") {
    btn.setAttribute("data-armed","1");
    btn.textContent = "تأكيد البيع؟ اضغط مرة ثانية";
    return;
  }
  const label = btn ? btn.textContent : "";
  if (btn) { btn.disabled = true; btn.textContent = "جارٍ التنفيذ…"; }
  let r;
  try { r = await api("/api/projects/decide", { method:"POST", body: JSON.stringify({ itemId:id, action }) }); }
  catch(e) { toast("تعذّر تنفيذ القرار — تحقق من الاتصال.", true); if(btn){btn.disabled=false;btn.textContent=label;} return; }
  const d = (r && r.data) || {};
  if (!r || !r.ok || d.error) {
    const e = String(d.error||"");
    const m = e==="insufficient" ? ("ما عندك دايموند كافي — يحتاج "+fmt(d.price||0))
      : e==="already" ? "أخذت قرار اليوم لهذا المشروع."
      : e==="stopped" ? "المشروع متوقف — أحيِه أول."
      : e==="gone" ? "المشروع ضاع — اشترِه من جديد."
      : e==="not_stopped" ? "المشروع شغّال أصلًا."
      : ("فشل ("+(r&&r.status||"")+")");
    toast(m, true);
    if (btn) { btn.disabled=false; btn.textContent=label; }
    return;
  }
  S.projects = d;
  const mw = $("modalWrap"); if (mw) mw.classList.remove("on");
  const msg = action==="marketing" ? "حملة تسويق — +١٢ شهرة."
    : action==="ch_fix" ? (d.result==="solved" ? "حلّيتها بالدفع — +٤ شهرة و+٥ صحة." : "تم.")
    : action==="ch_work" ? (d.result==="solved" ? "اشتغلت عليها ونجحت — +٤ شهرة و+٥ صحة." : "ما نجحت — -٢٥ صحة، -٨ شهرة، والدخل -٢٠٪ ثلاثة أيام.")
    : action==="ch_ignore" ? "تجاهلتها — -٢٠ صحة، -١٠ شهرة، والدخل -٢٠٪ ثلاثة أيام."
    : action==="reinvest" ? "أعدت الاستثمار — +٢٥ صحة و+١٥٪ دخل لسبعة أيام."
    : action==="push" ? "ضغطت أكثر — +٤٠٪ دخل لثلاثة أيام، والصحة نزلت ١٥."
    : action==="rest" ? "راحة — +٣٠ صحة، والدخل توقف اليوم."
    : action==="sell" ? ("انباع — وصلتك "+fmt(d.gained||0)+" دايموند.")
    : action==="revive" ? "رجع المشروع للعمل — صحة ٥٠٪."
    : "تم.";
  toast(msg);
  if (routeName()==="projects") { $("view").innerHTML = viewProjects(); bindProjects(); }
}
function viewInvest(){
  const d = S.invest || {};
  const list = d.listings || [], shares = d.shares || [], offers = d.offers || [];
  const me = S.me || {};
  const head = `<div class="head"><div><h2>الاستثمارات</h2><p>حصص في مشاريع لاعبين آخرين — تشتري سهمًا بنسبة من المشروع، وتاخذ نفس النسبة من دخله اليومي. المشروع الشهير سعره أعلى ودخله أكثر.</p></div></div>`;
  const rows = list.length ? list.map(l=>`
    <div class="card pad" style="margin-bottom:10px;border-right:3px solid rgba(255,211,92,.6)">
      <div style="display:flex;gap:10px;align-items:center">
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><b style="font-size:14px">${esc(l.projectName)}</b><span class="tag" style="font-size:10px">${fmt(l.pct)}٪ سهم</span>${l.fame>=60?'<span class="tag" style="color:#ffd35c;border-color:rgba(255,211,92,.5);font-size:10px">مشهور</span>':""}</div>
          <div style="font-size:11px;color:var(--muted);margin-top:3px">صاحب المشروع: ${esc(l.ownerName||l.owner)} · شهرة ${fmt(l.fame)}٪ · صحة ${fmt(l.health)}٪</div>
        </div>
        <div style="text-align:end;min-width:74px"><div style="font-size:13px;font-weight:900;color:var(--gold);white-space:nowrap">${pfDia()}${fmt(l.price)}</div><div style="font-size:10px;color:var(--muted)">${pfDia()}${fmt(l.perDay)} يوميًا</div></div>
      </div>
      <div style="display:flex;gap:8px;margin-top:8px;align-items:center;flex-wrap:wrap">
        <span style="font-size:11px;color:var(--muted)">عائد ${fmt(l.yield)}٪ يوميًا تقديري</span>
        <button class="btn btn-primary sm" type="button" data-inv-buy="${l.owner}:${l.type}" style="width:auto;margin-right:auto">استثمار</button>
        <a class="btn btn-ghost sm" href="https://discord.com/users/${esc(l.owner)}" target="_blank" rel="noopener" style="width:auto;text-decoration:none">تواصل</a>
      </div>
    </div>`).join("") : `<div class="card empty" style="margin-bottom:12px">ما فيه عروض استثمار الآن — أول ما يعرض لاعب حصة في مشروعه تطلع هنا.</div>`;
  const myShares = shares.length ? `<div style="font-size:12.5px;font-weight:800;margin:12px 0 8px">أسهمي</div>` + shares.map(sh=>`
    <div class="card pad" style="margin-bottom:8px"><div style="display:flex;align-items:center;gap:10px">
      <div style="flex:1"><b style="font-size:13px">${esc(sh.projectName)}</b><div style="font-size:11px;color:var(--muted);margin-top:3px">${fmt(sh.pct)}٪ من مشروع ${sh.owner}</div></div>
      <div style="text-align:end"><div style="font-size:12.5px;font-weight:800;color:var(--gold)">${pfDia()}${fmt(sh.cost)}</div><div style="font-size:10px;color:var(--muted)">تكلفتك</div></div>
    </div>
    <div style="display:flex;gap:4px;margin-top:8px;align-items:center"><span style="font-size:11px;color:var(--muted)">قيّم المشروع:</span>${[1,2,3,4,5].map(n=>`<button class="btn btn-ghost sm" type="button" data-rate="${sh.owner}:${sh.type}:${n}" style="width:auto;padding:2px 8px">${"★".repeat(n)}</button>`).join("")}</div>
    </div>`).join("") : "";
  const owned = ((S.projects&&S.projects.items)||[]).filter(x=>x.owned);
  const partners = owned.length > 1 ? `<section class="card pad" style="margin-top:12px">
      <b style="font-size:13px">شراكة بين مشروعين</b>
      <div style="font-size:11px;color:var(--muted);margin:6px 0 8px">اربط مشروعين: الاثنين يكسبون +٨ شهرة، وإذا تعطّل واحد منهم ينزل شهرة الثاني.</div>
      <select class="inp" id="prA">${owned.map(o=>`<option value="${o.id}">${esc(o.name)}</option>`).join("")}</select>
      <select class="inp" id="prB" style="margin-top:8px">${owned.map(o=>`<option value="${o.id}">${esc(o.name)}</option>`).join("")}</select>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn btn-primary sm" id="prBtn" type="button" style="width:auto">اربط</button><span id="prMsg" style="font-size:11px;color:var(--muted)"></span></div>
    </section>` : "";
  const mine = owned.length ? `<section class="card pad" style="margin-top:12px">
      <b style="font-size:13px">اعرض حصة من مشروعك</b>
      <div style="font-size:11px;color:var(--muted);margin:6px 0 8px">تبيع بين ٥٪ و٤٠٪ من دخل مشروع، بحد أقصى ٦٠٪ إجمالًا. السعر يرتفع مع شهرتك.</div>
      <select class="inp" id="invProj">${owned.map(o=>`<option value="${o.id}">${esc(o.name)} — ${fmt(o.effPerDay)} يوميًا</option>`).join("")}</select>
      <input class="inp" id="invPct" type="number" min="5" max="40" value="10" style="margin-top:8px" placeholder="النسبة ٪" />
      <input class="inp" id="invAmount" type="number" min="1" value="" style="margin-top:8px" placeholder="المبلغ المطلوب بالدايموند (اختياري)" />
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn btn-primary sm" id="invListBtn" type="button" style="width:auto">انشر العرض</button><span id="invMsg" style="font-size:11px;color:var(--muted)"></span></div>
    </section>` : "";
  const offs = offers.length ? `<div style="font-size:12.5px;font-weight:800;margin:14px 0 8px">عروض شراء</div>` + offers.map(o=>`
    <div class="card pad" style="margin-bottom:8px"><div style="display:flex;align-items:center;gap:10px">
      <div style="flex:1"><b style="font-size:13px">${o.owner===me.id?"عرض على مشروعك":"عرضك"}</b><div style="font-size:11px;color:var(--muted);margin-top:3px">${esc(o.type)} · ${pfDia()}${fmt(o.amount)}</div></div>
      ${o.owner===me.id?`<div style="display:flex;gap:6px"><button class="btn btn-primary sm" type="button" data-off-yes="${o.id}" style="width:auto">اقبل</button><button class="btn btn-ghost sm" type="button" data-off-no="${o.id}" style="width:auto">ارفض</button></div>`:""}
    </div></div>`).join("") : "";
  const mk = S.market || {};
  const assets = mk.assets || [];
  const spark = (h) => {
    const arr = (h||[]).map(Number).filter(x=>isFinite(x));
    if (arr.length < 2) return "";
    const min = Math.min(...arr), max = Math.max(...arr), span = (max-min)||1;
    const pts = arr.map((v,i)=>`${(i/(arr.length-1)*100).toFixed(1)},${(28-((v-min)/span)*24).toFixed(1)}`).join(" ");
    const up = arr[arr.length-1] >= arr[0];
    return `<svg viewBox="0 0 100 30" preserveAspectRatio="none" style="width:100%;height:30px;display:block"><polyline points="${pts}" fill="none" stroke="${up?'#00ff5e':'#ff4d5e'}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
  };
  const market = `<div style="font-size:12.5px;font-weight:800;margin:4px 0 8px">السوق</div>
    <div style="font-size:11px;color:var(--muted);margin-bottom:8px">أصول داخل اللعبة فقط — السعر يتحرك كل ٥ دقائق، وما فيه دخل يومي. تربح إذا قرأت الاتجاه.</div>
    ${assets.map(a=>`<div class="card pad" style="margin-bottom:8px;border-right:3px solid ${a.trend==="bull"?"#00ff5e":(a.trend==="bear"?"#ff4d5e":"rgba(255,255,255,.15)")}">
      <div style="display:flex;align-items:center;gap:10px">
        <div style="flex:1;min-width:0"><b style="font-size:13.5px">${esc(a.name)}</b>
          <div style="font-size:11px;color:var(--muted);margin-top:3px">${a.trend==="bull"?"اتجاه صاعد":(a.trend==="bear"?"اتجاه نازل":"مستقر")} · تملك ${fmt(a.units)} وحدة${(S.projects&&S.projects.hotAsset===a.id)?' · <span style="color:#ffd35c;font-weight:800">طلب مرتفع</span>':""}</div>
        </div>
        <div style="text-align:end;min-width:70px"><div style="font-size:13.5px;font-weight:900;color:var(--gold);white-space:nowrap">${pfDia()}${fmt(a.price)}</div><div style="font-size:10px;color:var(--muted)">للوحدة</div></div>
      </div>
      <div style="margin-top:6px">${spark(a.hist)}</div>
      <div style="font-size:9.5px;color:var(--muted);margin-top:2px">آخر ساعة</div>
      <div style="display:flex;gap:6px;margin-top:8px;align-items:center;flex-wrap:wrap">
        <input class="inp" id="mk_${a.id}" type="number" min="1" value="1" style="max-width:90px" />
        <button class="btn btn-primary sm" type="button" data-mk="buy:${a.id}" style="width:auto">اشترِ</button>
        <button class="btn btn-ghost sm" type="button" data-mk="sell:${a.id}" style="width:auto"${a.units>0?"":" disabled"}>بع</button>
        <span id="mkmsg_${a.id}" style="font-size:11px;color:var(--muted)"></span>
      </div>
    </div>`).join("")}
    <div style="font-size:11px;color:var(--muted);margin-bottom:10px">عمولة البيع ${fmt(mk.feePct||2)}٪ · الحد الأقصى للأصل الواحد ${fmt(mk.capPct||20)}٪ من صافي ثروتك.</div>`;
  const hot = (S.hot||[]).length ? `<div style="font-size:12.5px;font-weight:800;margin:4px 0 8px">الرائج</div><div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:8px">${(S.hot||[]).map(h=>`<div class="card pad" style="min-width:150px;border-right:3px solid #ffd35c"><b style="font-size:13px">${esc(h.name)}</b><div style="font-size:11px;color:var(--muted);margin-top:3px">${esc(h.ownerName||h.owner)}${h.partner?`<span class="tag" style="color:#ffd35c;border-color:rgba(255,211,92,.6);font-size:9.5px;margin-inline-start:5px">شريك</span>`:""}</div><div style="font-size:11px;color:#ffd35c;margin-top:6px">شهرة ${fmt(h.fame)}٪ · ${pfDia()}${fmt(h.perDay)} يوميًا</div></div>`).join("")}</div>` : "";
  return head + hot + market + `<div style="font-size:12.5px;font-weight:800;margin:12px 0 8px">عروض استثمار</div>` + rows + myShares + partners + mine + offs;
}
async function loadInvest(){
  try{ const r=await api("/api/invest"); if(r.ok&&r.data) S.invest=r.data; }catch(_){}
  try{ const m=await api("/api/market"); if(m.ok&&m.data) S.market=m.data; }catch(_){}
  try{ const h=await api("/api/hot"); if(h.ok&&h.data) S.hot=h.data.hot||[]; }catch(_){}
  try{ const pr=await api("/api/projects"); if(pr.ok&&pr.data) S.projects=pr.data; }catch(_){}
}
function bindInvest(){
  document.querySelectorAll("[data-rate]").forEach(b=>b.addEventListener("click",async()=>{
    const [owner,type,stars]=String(b.getAttribute("data-rate")).split(":");
    const r=await api("/api/projects/rate",{method:"POST",body:JSON.stringify({owner,type,stars:Number(stars)})});
    const e=String((r.data&&r.data.error)||"");
    if(!r.ok||e){ toast(e==="no_payout_yet"?"ما وصلك توزيع من المشروع بعد — قيّمه بعد أول دفعة.":(e==="not_investor"?"ما عندك سهم هنا.":"فشل التقييم"),true); return; }
    toast("تم التقييم — "+stars+" نجوم.");
    await loadInvest(); if(currentRoute==="invest"){ $("view").innerHTML=viewInvest(); bindInvest(); }
  }));
  document.querySelectorAll("[data-mk]").forEach(b=>b.addEventListener("click",async()=>{
    const [side,asset]=String(b.getAttribute("data-mk")).split(":");
    const inp=$("mk_"+asset), msg=$("mkmsg_"+asset);
    const units=Math.max(1, Math.trunc(Number((inp&&inp.value)||1)));
    b.disabled=true; if(msg) msg.textContent="جارٍ التنفيذ…";
    const r=await api("/api/market/trade",{method:"POST",body:JSON.stringify({side,asset,units})});
    const e=String((r.data&&r.data.error)||"");
    if(!r.ok||e){
      const m=e==="insufficient"?"ما عندك دايموند كافي."
        :e==="cap"?"وصلت حد الأصل الواحد ("+fmt((r.data&&r.data.cap)||0)+")."
        :e==="not_enough_units"?"ما تملك وحدات كافية."
        :("فشل ("+(r.status||"")+")");
      if(msg) msg.textContent=m; toast(m,true); b.disabled=false; return;
    }
    const d=r.data||{};
    toast(side==="buy"
      ? ("شريت "+fmt(d.units)+" وحدة بـ "+fmt(d.gross)+" دايموند")
      : ("بعت "+fmt(d.units)+" وحدة بـ "+fmt(d.gross)+" — العمولة "+fmt(d.fee)+"، وصلتك "+fmt(d.net)));
    await loadInvest(); await loadMe(true).catch(()=>{});
    if(currentRoute==="invest"){ $("view").innerHTML=viewInvest(); bindInvest(); }
  }));
  document.querySelectorAll("[data-inv-buy]").forEach(b=>b.addEventListener("click",async()=>{
    const [owner,type]=String(b.getAttribute("data-inv-buy")).split(":");
    b.disabled=true; b.textContent="جارٍ الشراء…";
    const r=await api("/api/invest/buy",{method:"POST",body:JSON.stringify({owner,type})});
    const e=String((r.data&&r.data.error)||"");
    if(!r.ok||e){
      const m=e==="insufficient"?"ما عندك دايموند كافي."
        :e==="own_project"?"هذا مشروعك — ما تستثمر في نفسك."
        :e==="linked_accounts"?"ما ينفع تستثمر في حساب تعاملت معه آخر ٣٠ يوم."
        :e==="no_history"?"لازم تستلم دخل مشروع مرة قبل ما تستثمر."
        :e==="share_cap"?"وصلت حد ٣ أسهم."
        :e==="already_share"?"عندك سهم في هذا المشروع."
        :("فشل ("+(r.status||"")+")");
      toast(m,true); b.disabled=false; b.textContent="اشترِ السهم"; return;
    }
    toast("تم — صار عندك "+fmt((r.data&&r.data.pct)||0)+"٪ من المشروع.");
    await loadInvest(); if(currentRoute==="invest"){ $("view").innerHTML=viewInvest(); bindInvest(); }
  }));
  document.querySelectorAll("[data-off-yes],[data-off-no]").forEach(b=>b.addEventListener("click",async()=>{
    const yes=b.hasAttribute("data-off-yes");
    const id=b.getAttribute(yes?"data-off-yes":"data-off-no");
    b.disabled=true;
    const r=await api("/api/invest/respond",{method:"POST",body:JSON.stringify({id:Number(id),accept:yes})});
    if(!r.ok||(r.data&&r.data.error)){ toast("فشل ("+(r.status||"")+")",true); b.disabled=false; return; }
    toast(yes?"انباع المشروع — وصلتك الدايموند.":"رفضت العرض.");
    await loadInvest(); await loadProjects(); if(currentRoute==="invest"){ $("view").innerHTML=viewInvest(); bindInvest(); }
  }));
  const prb=$("prBtn");
  if(prb) prb.addEventListener("click",async()=>{
    const a=$("prA"), b=$("prB"), msg=$("prMsg");
    if(!a||!b) return;
    if(a.value===b.value){ if(msg) msg.textContent="اختر مشروعين مختلفين."; return; }
    prb.disabled=true; if(msg) msg.textContent="جارٍ الربط…";
    const r=await api("/api/projects/partner",{method:"POST",body:JSON.stringify({a:a.value,b:b.value})});
    if(!r.ok||(r.data&&r.data.error)){ if(msg) msg.textContent="فشل الربط"; prb.disabled=false; return; }
    if(msg) msg.textContent="تم الربط — +٨ شهرة لكل مشروع.";
    S.projects=r.data; await loadInvest(); if(currentRoute==="invest"){ $("view").innerHTML=viewInvest(); bindInvest(); }
  });
  const lb=$("invListBtn");
  if(lb) lb.addEventListener("click",async()=>{
    const sel=$("invProj"), pct=$("invPct"), msg=$("invMsg");
    if(!sel) return;
    lb.disabled=true; if(msg) msg.textContent="جارٍ النشر…";
    const amt=$("invAmount");
    const r=await api("/api/invest/list",{method:"POST",body:JSON.stringify({type:sel.value,pct:Number((pct&&pct.value)||0),amount:Number((amt&&amt.value)||0)})});
    const e=String((r.data&&r.data.error)||"");
    if(!r.ok||e){ if(msg) msg.textContent=(e==="too_much"?"تجاوزت ٦٠٪ من المشروع.":(e==="bad_pct"?"النسبة بين ٥ و٤٠.":("فشل ("+(r.status||"")+")"))); lb.disabled=false; return; }
    if(msg) msg.textContent="تم النشر — العرض ظاهر للمستثمرين.";
    await loadInvest(); if(currentRoute==="invest"){ $("view").innerHTML=viewInvest(); bindInvest(); }
  });
}
async function loadProjects(){
  try { const r = await api("/api/projects"); if (r.ok && r.data) S.projects = r.data; } catch(_){}
  try { const d = await api("/api/daily"); if (d.ok && d.data) S.daily = d.data; } catch(_){}
  try { const w = await api("/api/weekly"); if (w.ok && w.data) S.weekly = w.data; } catch(_){}
}
function bindProjects(){
  const wkb = document.getElementById("wkClaim");
  if (wkb) wkb.onclick = async () => {
    wkb.disabled = true;
    const r = await api("/api/weekly", { method:"POST", body: JSON.stringify({}) });
    if (!r.ok || (r.data && r.data.error)) { toast("ما تحقق الهدف بعد.", true); wkb.disabled = false; return; }
    toast("هدف الأسبوع تم — +" + fmt((r.data&&r.data.reward)||0) + " دايموند.");
    await loadProjects(); if (routeName()==="projects"){ $("view").innerHTML = viewProjects(); bindProjects(); }
  };
  const dlb = document.getElementById("dlClaim");
  if (dlb) dlb.onclick = async () => {
    const m = document.getElementById("dlMsg"); dlb.disabled = true; if (m) m.textContent = "جارٍ الاستلام…";
    const r = await api("/api/daily", { method:"POST", body: JSON.stringify({}) });
    if (!r.ok) { if (m) m.textContent = "فشل (" + r.status + ")"; dlb.disabled = false; return; }
    const d = r.data || {};
    if (m) m.textContent = d.already ? "استلمت اليوم — تعال بكرة." : ("وصلتك " + fmt(d.amount||0) + " دايموند · رصيدك " + fmt(d.balance||0));
    if (d.boxDay) toast("أكملت ٧ أيام — لك صندوق غامض مجاني!");
    await loadProjects(); if (routeName()==="projects"){ $("view").innerHTML = viewProjects(); bindProjects(); }
  };
  const claim = document.getElementById("projClaim");
  if (claim) claim.onclick = async () => {
    const m = document.getElementById("projMsg"); claim.disabled = true; if (m) m.textContent = "جارٍ الاستلام…";
    const r = await api("/api/projects/claim", { method:"POST", body: JSON.stringify({}) });
    if (!r.ok) { if (m) m.textContent = "فشل (" + r.status + ")"; claim.disabled = false; return; }
    S.projects = r.data || S.projects;
    if (r.data && r.data.gift) toast("هدية مفاجأة: +" + fmt(r.data.gift) + " دايموند من عميل كبير!");
    document.getElementById("view").innerHTML = viewProjects(); bindProjects();
  };
  document.querySelectorAll("[data-proj-act]").forEach(b => b.addEventListener("click", () => {
    openProjSheet(b.getAttribute("data-proj-act"));
  }));
  document.querySelectorAll("#view [data-pdec]").forEach(b => b.addEventListener("click", () => {
    const parts = String(b.getAttribute("data-pdec")||"").split(":");
    projDecide(parts[0], parts[1], b);
  }));
  document.querySelectorAll("[data-proj-buy]").forEach(b => b.addEventListener("click", async () => {
    const id = b.getAttribute("data-proj-buy");
    b.disabled = true; b.textContent = "جارٍ الشراء…";
    const r = await api("/api/projects/buy", { method:"POST", body: JSON.stringify({ itemId:id }) });
    if (!r.ok) { b.textContent = (r.status===402?"دايموند غير كافٍ":(r.status===409?"تملكه":"فشل ("+r.status+")")); return; }
    S.projects = r.data || S.projects;
    document.getElementById("view").innerHTML = viewProjects(); bindProjects();
  }));
}
async function paintProjects(){
  return; // المشاريع انشالت من الموقع
  const v = document.getElementById("view");
  if (!v) return;
  if (!S.projects) { v.innerHTML = `<div class="head"><div><h2>المشاريع</h2><p>جارٍ التحميل…</p></div></div>`; }
  await loadProjects();
  if (routeName() !== "projects") return;
  v.innerHTML = viewProjects();
  bindProjects();
}
function routeName(){
  return (location.hash || "").replace(/^#\/?/, "").split("?")[0];
}
async function paintProfileWealth(){
  return; // المشاريع انشالت من الموقع
  const rn = routeName();
  if (rn.indexOf("u/") !== 0) return;
  const id = rn.slice(2).replace(/\D/g, "");
  if (!id) return;
  let d = null;
  try { const r = await fetch(API + "/api/profile?id=" + encodeURIComponent(id)); if (r.ok) d = await r.json(); } catch(_){}
  if (!d || !d.projects || !d.projects.count) return;
  const p = d.projects;
  const el = document.createElement("section");
  el.className = "card pad fade";
  el.id = "pfWealth";
  el.style.cssText = "margin-bottom:12px;border-color:rgba(255,211,92,.35)";
  el.innerHTML = `<div style="font-size:11px;letter-spacing:2px;color:var(--gold);margin-bottom:8px">ثروة المشاريع</div>
    <div style="display:flex;gap:10px;text-align:center">
      <div style="flex:1"><div style="font-size:18px;font-weight:900">${fmt(p.count)}</div><div style="font-size:10.5px;color:var(--muted)">مشروع</div></div>
      <div style="flex:1;border-right:1px solid rgba(255,255,255,.08);border-left:1px solid rgba(255,255,255,.08)"><div style="font-size:18px;font-weight:900;color:var(--neon)">${fmt(p.perDay)}</div><div style="font-size:10.5px;color:var(--muted)">دخل يومي</div></div>
      <div style="flex:1"><div style="font-size:18px;font-weight:900;color:var(--gold)">${fmt(p.worth)}</div><div style="font-size:10.5px;color:var(--muted)">قيمة الأصول</div></div>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">${(p.items||[]).map(x=>`<span class="tag" style="color:var(--gold);border-color:rgba(255,211,92,.4)">${esc(x.name)}</span>`).join("")}</div>`;
  const view = document.getElementById("view");
  if (!view || document.getElementById("pfWealth")) return;
  const show = document.getElementById("pfShow");
  if (show) view.insertBefore(el, show); else view.appendChild(el);
}
function installEconNav(){
  if (document.getElementById("navMoreGroup")) return;
  const disc = document.getElementById("navDiscovery"), shop = document.getElementById("navShopD");
  const sub = document.getElementById("storeSub");
  const anchor = sub && sub.parentNode ? sub : null;
  if (!disc || !shop || !anchor) return;
  const grp = document.createElement("div");
  grp.className = "nav-group"; grp.id = "navMoreGroup";
  const row = document.createElement("a");
  row.className = "nav-item"; row.href = "#/discovery"; row.id = "navMore";
  row.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg><span>'+t("nav_more")+'</span><small>'+t("nav_more_sub")+'</small>';
  grp.appendChild(row);
  const car = document.createElement("button");
  car.className = "nav-caret"; car.id = "moreCaret"; car.setAttribute("aria-label","more menu");
  car.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 15 6-6 6 6"/></svg>';
  grp.appendChild(car);
  const subw = document.createElement("div");
  subw.className = "nav-sub hidden"; subw.id = "moreSub";
  subw.appendChild(disc); subw.appendChild(shop);
  const uid = (S.me && (S.me.id || S.me.discord_id)) || "1583046401917583542";
  const mine = document.createElement("a");
  mine.className = "nav-item"; mine.id = "navMyProfile"; mine.href = "#/u/" + uid;
  mine.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg><span>'+t("nav_myprofile")+'</span><small>'+t("nav_myprofile_sub")+'</small>';
  subw.appendChild(mine);
  const tk = document.getElementById("ticketsSub");
  const after = tk && tk.parentNode ? tk : anchor;
  after.parentNode.insertBefore(grp, after.nextSibling);
  after.parentNode.insertBefore(subw, grp.nextSibling);
  car.addEventListener("click", function(ev){ ev.preventDefault(); ev.stopPropagation(); subw.classList.toggle("hidden"); });
}
document.addEventListener("click", function(e){
  const a = e.target && e.target.closest ? e.target.closest('a[href="#/projects"]') : null;
  if (a) setTimeout(paintProjects, 40);
}, true);
window.addEventListener("hashchange", function(){ setTimeout(function(){ installEconNav(); paintProfileWealth(); }, 60); });
function scheduleWealth(tries){ setTimeout(async function(){ installEconNav(); if (routeName().indexOf("u/")===0) { await paintProfileWealth(); if (!document.getElementById("pfWealth") && tries < 12) scheduleWealth(tries+1); } }, tries ? 700 : 900); }
setTimeout(function(){ installEconNav(); scheduleWealth(0); }, 700);


/* ---- شريط التغييرات غير المحفوظة: حالات واضحة (جارٍ الحفظ / تم الحفظ / فشل + إعادة المحاولة) ---- */
(function(){
  if(window.__ubBar) return; window.__ubBar=1;
  var bar=null, dirty=false, state="idle", lastHash=location.hash, autoTimer=null, okTimer=null, errMsg="";
  function q(id){ return document.getElementById(id); }
  function findSaveBtn(){
    var v=q("view"); if(!v) return null;
    var btns=Array.prototype.slice.call(v.querySelectorAll("button")).filter(function(b){
      if(b.disabled || b.offsetParent===null) return false;
      if(b.hasAttribute && b.hasAttribute("data-ub-mirror")) return false;
      if(b.id && b.id.indexOf("ubMirror")===0) return false;
      if(b.id && /save/i.test(b.id)) return true;
      var tx=(b.textContent||"").trim();
      return /^(حفظ|توفير|save)/i.test(tx);
    });
    if(!btns.length) return null;
    return btns.filter(function(b){ return b.classList.contains("btn-primary"); })[0]||btns[0];
  }
  function isCfgField(f){
    if(!f || f.disabled) return false;
    var tag=(f.tagName||"").toUpperCase();
    var t=(f.type||"").toLowerCase();
    if(t==="button"||t==="submit"||t==="hidden"||t==="file"||t==="reset") return false;
    try{ if(f.closest && f.closest("[data-nocfg],#tkFilters,.tk-actions,.filters")) return false; }catch(e){}
    if(tag==="SELECT") return true;
    if(t==="search") return false;
    if(/بحث|search/i.test(f.placeholder||"")) return false;
    if(/^(q|search|filter|sort|query)$/i.test(f.id||"")) return false;
    return true;
  }
  function build(){
    if(bar) return bar;
    bar=document.createElement("div");
    bar.id="unsavedBar";
    bar.setAttribute("role","status");
    bar.setAttribute("aria-live","polite");
    bar.innerHTML='<span class="ub-txt" id="ubTxt">تغييرات غير محفوظة</span>'+
      '<button class="btn btn-ghost sm" id="ubRetry" type="button">إعادة المحاولة</button>'+
      '<button class="btn btn-ghost sm" id="ubReset" type="button">إعادة التعديلات</button>'+
      '<button class="btn btn-primary sm" id="ubSave" type="button">حفظ التعديلات</button>';
    document.body.appendChild(bar);
    return bar;
  }
  function toast(msg, kind){
    var t=document.createElement("div");
    t.className="ub-toast"+(kind==="err"?" err":"");
    t.textContent=msg;
    document.body.appendChild(t);
    requestAnimationFrame(function(){ t.classList.add("show"); });
    setTimeout(function(){ t.classList.remove("show"); setTimeout(function(){ if(t.parentNode) t.parentNode.removeChild(t); },250); }, 3200);
  }
  function shake(){
    var b=build();
    b.classList.remove("ub-shake");
    void b.offsetWidth;
    b.classList.add("ub-shake");
    setTimeout(function(){ b.classList.remove("ub-shake"); }, 340);
  }
  function sync(){
    var b=build();
    var show = (state!=="idle") || (dirty && !!findSaveBtn());
    b.classList.toggle("on", show);
    document.body.classList.toggle("ub-open", show);
    b.classList.toggle("ub-saving", state==="saving");
    b.classList.toggle("ub-ok", state==="ok");
    b.classList.toggle("ub-err", state==="err");
    var txt=q("ubTxt"), sv=q("ubSave"), rt=q("ubRetry"), rs=q("ubReset");
    if(!txt||!sv) return;
    if(state==="saving"){ txt.textContent="جارٍ الحفظ…"; sv.style.display="none"; rt.style.display="none"; rs.style.display="none"; }
    else if(state==="ok"){ txt.textContent="تم الحفظ"; sv.style.display="none"; rt.style.display="none"; rs.style.display="none"; }
    else if(state==="err"){ txt.textContent=errMsg||"فشل الحفظ"; sv.style.display="none"; rt.style.display=""; rs.style.display=""; }
    else { txt.textContent="تغييرات غير محفوظة"; sv.style.display=""; rt.style.display="none"; rs.style.display=""; }
  }
  function setState(s,msg){
    clearTimeout(okTimer);
    state=s;
    if(s==="err") errMsg=msg||"فشل الحفظ";
    if(s==="saving") errMsg="";
    if(s==="ok"){
      okTimer=setTimeout(function(){ dirty=false; state="idle"; sync(); }, 3000);
    }
    sync();
  }
  function markAuto(){
    var seq0=window.__ubSaveSeq||0;
    clearTimeout(autoTimer);
    autoTimer=setTimeout(function(){
      if((window.__ubSaveSeq||0)>seq0){ toast("تم الحفظ تلقائياً"); }
    }, 1500);
  }
  function mark(){
    if(state==="saving") return;
    if(findSaveBtn()){ dirty=true; if(state==="ok") state="idle"; sync(); return; }
    setTimeout(function(){
      if(findSaveBtn()){ dirty=true; if(state==="ok") state="idle"; sync(); } else { markAuto(); }
    }, 80);
  }
  function rerender(){ try{ window.dispatchEvent(new HashChangeEvent("hashchange")); }catch(e){ location.hash=location.hash; } }
  function doReset(){
    if(!dirty && state==="idle") return;
    dirty=false; clearTimeout(okTimer); state="idle"; errMsg="";
    sync();
    rerender();
  }
  function token(){ try{ return localStorage.getItem("promobot_token")||""; }catch(e){ return ""; } }
  function pollJob(id, ms){
    var t0=Date.now();
    return new Promise(function(resolve){
      (async function loop(){
        while(Date.now()-t0<ms){
          try{
            var r=await fetch(API+"/api/admin/jobs",{headers:{Authorization:"Bearer "+token()}});
            var j=await r.json();
            var row=((j&&j.jobs)||[]).filter(function(x){ return String(x.id)===String(id); })[0];
            if(row && (row.status==="done"||row.status==="failed")) return resolve(row);
          }catch(e){}
          await new Promise(function(r2){ setTimeout(r2,1200); });
        }
        resolve(null);
      })();
    });
  }
  function doSave(){
    if(state==="saving") return;
    var target=findSaveBtn();
    if(!target){ setState("err","ما لقيت زر الحفظ في هذه الصفحة — حدّث الصفحة وجرّب"); return; }
    setState("saving");
    var seq0=window.__ubSaveSeq||0;
    try{ target.click(); }catch(e){}
    var t0=Date.now();
    (function waitReq(){
      var last=window.__ubLast;
      if(last && last.seq>seq0){
        if(!last.ok){
          var why = last.status===403 ? "ما تملك صلاحية الإدارة في هذا السيرفر — سجّل بحساب أدمن فيه"
            : last.status===401 ? "جارٍ إعادة تسجيل الدخول…"
            : "السيرفر رفض الحفظ ("+(last.status||"شبكة")+")"+(last.msg?" — "+last.msg:"");
          setState("err", why); return;
        }
        if(!last.jobId){ setState("ok"); return; }
        pollJob(last.jobId, 75000).then(function(j){
          if(j && j.status==="done") setState("ok");
          else if(j && j.status==="failed") setState("err","البوت رجع خطأ: "+(j.error||"غير معروف"));
          else setState("err","البوت ما أكمل الحفظ خلال ٧٥ ثانية — تعديلاتك باقية على الشاشة، جرّب إعادة المحاولة");
        });
        return;
      }
      if(Date.now()-t0>15000){ setState("err","ما وصل الطلب للسيرفر — تحقق من الاتصال وجرّب"); return; }
      setTimeout(waitReq,200);
    })();
  }
  document.addEventListener("click", function(ev){
    if(!ev || !ev.isTrusted) return;
    var t=ev.target;
    if(!t || !t.closest) return;
    if(t.closest("[data-nocfg],#tkFilters,.tk-actions,.filters,.nav,.sidebar,header,nav,#unsavedBar")) return;
    if(t.closest("[data-val],[data-on],.chip,[role=option],[role=switch],[data-pick],.seg,.pill,.swatch")) mark();
  }, true);
  /* مساحة لمس أكبر: الضغط على الخلية كاملة يفعّل/يلغي مربع الاختيار */
  document.addEventListener("click", function(ev){
    var t=ev.target;
    if(!t || !t.closest) return;
    if(t.id==="ubSave"||t.id==="ubRetry"||t.id==="ubReset") return;
    var td=t.closest("td,li,.el-row");
    if(!td) return;
    var boxes=td.querySelectorAll('input[type="checkbox"]');
    if(boxes.length!==1) return;
    var box=boxes[0];
    if(t===box) return;
    if(td.querySelector("select,input:not([type=checkbox]),button,a,textarea")) return;
    box.checked=!box.checked;
    try{ box.dispatchEvent(new Event("change",{bubbles:true})); }catch(e){}
    mark();
  }, true);
  document.addEventListener("input", function(ev){ if(ev && ev.isTrusted && isCfgField(ev.target)) mark(); }, true);
  document.addEventListener("change", function(ev){ if(ev && ev.isTrusted && isCfgField(ev.target)) mark(); }, true);
  document.addEventListener("click", function(ev){
    var t=ev.target;
    if(t && t.id==="ubReset"){ ev.preventDefault(); doReset(); return; }
    if(t && t.id==="ubRetry"){ ev.preventDefault(); doSave(); return; }
    if(t && t.id==="ubSave"){ ev.preventDefault(); doSave(); return; }
    if(dirty){
      var a=t && t.closest ? t.closest('a[href^="#/"]') : null;
      if(a){ ev.preventDefault(); ev.stopPropagation(); shake(); }
    }
  }, true);
  window.addEventListener("hashchange", function(){
    if(dirty && location.hash!==lastHash){
      var back=lastHash;
      shake();
      setTimeout(function(){ if(location.hash!==back){ location.hash=back; } }, 0);
      return;
    }
    lastHash=location.hash;
    setTimeout(sync, 50);
  });
  /* زر حفظ داخل كل قسم من الصفحة + زر في نهاية الصفحة */
  function mkSave(label, mode){
    var b=document.createElement("button");
    b.type="button"; b.className="btn btn-primary sm"; b.id="ubMirror_"+mode;
    b.setAttribute("data-ub-mirror", mode); b.textContent=label||"حفظ";
    b.addEventListener("click", function(ev){ ev.preventDefault(); var s=q("ubSave"); if(s) s.click(); });
    return b;
  }
  function enhance(){
    var v=q("view"); if(!v) return;
    var orig=findSaveBtn(); if(!orig) return;
    var cards=v.querySelectorAll(".card, section.card, .panel");
    Array.prototype.forEach.call(cards, function(c){
      if(c.querySelector('[data-ub-mirror="card"]')) return;
      if(!c.querySelector('input:not([type="hidden"]),select,textarea')) return;
      var row=document.createElement("div");
      row.style.cssText="display:flex;justify-content:flex-start;margin:0 0 10px";
      row.appendChild(mkSave("حفظ هذا القسم","card"));
      c.insertBefore(row, c.firstChild);
    });
    if(!v.querySelector('[data-ub-mirror="end"]')){
      var wrap=document.createElement("div");
      wrap.className="tk-actions";
      wrap.style.cssText="margin-top:16px;padding-top:12px;border-top:1px solid rgba(255,255,255,.08)";
      wrap.appendChild(mkSave("حفظ التعديلات","end"));
      v.appendChild(wrap);
    }
  }
  var enhTimer=null;
  function enhanceSoon(){ clearTimeout(enhTimer); enhTimer=setTimeout(enhance,120); }
  (function(){
    var v=q("view"); if(!v || !window.MutationObserver) return;
    try{ new MutationObserver(enhanceSoon).observe(v,{childList:true,subtree:false}); }catch(e){}
  })();
  window.addEventListener("hashchange", function(){ setTimeout(enhance,200); });
  setTimeout(enhance,400);

(function(){
  if(window.__ubFetchHooked) return;
  window.__ubFetchHooked=1; window.__ubSaveSeq=0;
  var of=window.fetch;
  window.fetch=function(u,o){
    var url=String((u&&u.url)||u||"");
    var method=String((o&&o.method)||"GET").toUpperCase();
    var isSave=method!=="GET" && /\/api\//.test(url);
    var p=of.apply(this,arguments);
    if(isSave){
      p.then(function(res){
        var rec={seq:(window.__ubSaveSeq||0)+1, ok:res.ok, status:res.status, jobId:null, msg:null};
        var done=function(){ window.__ubSaveSeq=rec.seq; window.__ubLast=rec; };
        try{
          res.clone().json().then(function(j){
            rec.jobId=(j&&(j.id||j.job||j.jobId))||null;
            rec.msg=(j&&(j.error||j.reason||j.message))||null;
            done();
          }).catch(done);
        }catch(e){ done(); }
      }).catch(function(){ window.__ubSaveSeq=(window.__ubSaveSeq||0)+1; window.__ubLast={seq:window.__ubSaveSeq, ok:false, status:0, msg:"network"}; });
    }
    return p;
  };
})();
  setTimeout(enhance,500);
  sync();
})();

/* ================= landing v2 (novax-class design) ================= */
const LP = {
  ar: {
    eyebrow: "بوت ديسكورد عربي متكامل",
    h1a: "أدر سيرفرك", h1b: "كله من مكان واحد",
    sub: "تذاكر، استمارات، حماية، متجر، وتحليلات — عربي وإنجليزي، سريع وبلا تعقيد.",
    cta1: "أضف البوت", cta2: "شوف الأوامر",
    s_servers: "سيرفر", s_members: "عضو", s_cmds: "أمر سلاش",
    ch_title: "كل شي تحتاجه، مرتّب في مكان واحد",
    ch_lead: "ست أقسام تغطي يومك في السيرفر من أول تذكرة إلى آخر تحليل.",
    c1_t: "تذاكر", c1_d: "لوحة أزرار داخل السيرفر، أدوار وصلاحيات، أولوية، وتقييم بعد كل إغلاق.",
    c1_1: "لوحة أزرار ومواضيع جاهزة", c1_2: "أولوية وتقييم بعد الإغلاق", c1_3: "سجل كامل وتصدير",
    c2_t: "استمارات", c2_d: "نماذج بأسئلة من كل نوع، شروط قبل الإرسال، قوالب، وردود وتصدير.",
    c2_1: "أسئلة نصية واختيار وتقييم", c2_2: "شروط وقوالب جاهزة", c2_3: "ردود وتصدير CSV",
    c3_t: "حماية وإشراف", c3_d: "أوتومود للسبام والروابط، سجل حماية لكل إجراء، وتحقق بالدخول.",
    c3_1: "أوتومود قابل للضبط", c3_2: "سجل حماية مفصّل", c3_3: "تحقق بالدخول",
    c4_t: "متجر", c4_d: "متجر لاعبين: منتجات، شراء، وتقييم — مع ضريبة ولوحة بائع.",
    c4_1: "منتجات ومخزون", c4_2: "طلب بائع ومراجعة", c4_3: "تقييم بعد الشراء",
    c5_t: "ديسكفري", c5_d: "قائمة سيرفرات عامة مع تحقق رابط الدخول، تظهر فقط السيرفرات الشغالة.",
    c5_1: "بطاقات سيرفر", c5_2: "تحقق تلقائي للرابط", c5_3: "ترتيب حسب الأعضاء",
    c6_t: "تحليلات", c6_d: "أرقام سيرفرك: الأعضاء، الرسائل، النمو — يومياً وبلا إعداد.",
    c6_1: "نمو الأعضاء", c6_2: "أعلى الأعضاء والخبرة", c6_3: "تقارير جاهزة",
    pr_eyebrow: "الأسعار", pr_t: "خطط واضحة، بلا مفاجآت", pr_d: "ابدأ مجاناً. ارفع الخطة وقت ما تحتاج.",
    pr_m: "شهري", pr_y: "سنوي", pr_save: "وفّر 33%",
    pr_free: "مجاني", pr_free_note: "لكل سيرفر، للأبد", pr_free_cta: "ابدأ الآن",
    pr_prem: "بريميوم", pr_prem_note: "لكل سيرفر", pr_prem_cta: "اشترك",
    pr_forever: "أبداً", pr_month: "شهر", pr_year: "سنة", pr_foot: "تحتاج أكثر من سيرفر؟ كلّمنا في سيرفر الدعم — عندنا باقات للسيرفرات الكبيرة.",
    f_free1: "كل الأوامر الأساسية", f_free2: "تذاكر واستمارات", f_free3: "حماية وأوتومود",
    f_prem1: "كل الميزات", f_prem2: "حدود أعلى بكثير", f_prem3: "دعم أسرع", f_prem4: "بدون إعلانات",
    docs_t: "دليل الاستخدام", docs_d: "كل شي مشروح بالعربي والإنجليزي، خطوة بخطوة.",
    docs_cta: "افتح الدليل", contact: "تواصل", cmds: "الأوامر", pricing: "الأسعار", docs: "الدليل",
    pop_eyebrow: "أشهر السيرفرات", pop_title: "سيرفرات تستخدم PromoBot الآن", pop_lead: "أكبر السيرفرات في قائمتنا، بأعضائها الحقيقيين وروابط دخولها.", pop_join: "دخول",
    mk_tickets: "تذاكر", mk_forms: "استمارة", mk_mod: "سجل الحماية", mk_store: "المتجر", mk_disc: "ديسكفري", mk_an: "تحليلات",
    mk_new: "تذكرة جديدة", mk_open: "مفتوحة", mk_closed: "مغلقة", mk_prio: "أولوية عالية",
    mk_q1: "اسمك في السيرفر؟", mk_q2: "وش المشكلة؟", mk_req: "مطلوب",
    mk_ban: "حظر", mk_warn: "تحذير", mk_timeout: "كتم",
    mk_buy: "شراء", mk_sold: "مباع",
    mk_join: "دخول", mk_verified: "موثّق"
  },
  en: {
    eyebrow: "The complete Discord bot",
    h1a: "Run your whole", h1b: "server from one place",
    sub: "Tickets, forms, moderation, a store and analytics — in Arabic and English, fast and simple.",
    cta1: "Add to Discord", cta2: "Browse commands",
    s_servers: "servers", s_members: "members", s_cmds: "slash commands",
    ch_title: "Everything you need, in one place",
    ch_lead: "Six sections that cover your day in the server, from the first ticket to the last chart.",
    c1_t: "Tickets", c1_d: "A button panel in your server, roles and permissions, priority, and a rating after every close.",
    c1_1: "Button panel and ready topics", c1_2: "Priority and post-close rating", c1_3: "Full log and export",
    c2_t: "Forms", c2_d: "Forms with every question type, conditions before submit, templates, responses and export.",
    c2_1: "Text, choice and rating questions", c2_2: "Conditions and templates", c2_3: "Responses and CSV export",
    c3_t: "Moderation", c3_d: "Automod for spam and links, a full protection log, and verification on join.",
    c3_1: "Configurable automod", c3_2: "Detailed protection log", c3_3: "Verification on join",
    c4_t: "Store", c4_d: "A player-run store: products, checkout and ratings, with tax and a seller panel.",
    c4_1: "Products and stock", c4_2: "Seller applications and review", c4_3: "Rating after purchase",
    c5_t: "Discovery", c5_d: "A public server list with live invite validation, so only working servers show.",
    c5_1: "Server cards", c5_2: "Automatic invite checks", c5_3: "Sorted by members",
    c6_t: "Analytics", c6_d: "Your server's numbers: members, messages and growth, daily and with no setup.",
    c6_1: "Member growth", c6_2: "Top members and XP", c6_3: "Ready-made reports",
    pr_eyebrow: "Pricing", pr_t: "Clear plans, no surprises", pr_d: "Start free. Upgrade whenever you need.",
    pr_m: "Monthly", pr_y: "Annual", pr_save: "Save 33%",
    pr_free: "Free", pr_free_note: "Every server, forever", pr_free_cta: "Get started",
    pr_prem: "Premium", pr_prem_note: "Per server", pr_prem_cta: "Subscribe",
    pr_forever: "forever", pr_month: "month", pr_year: "year", pr_foot: "Need more than one server? Talk to us in the support server - we have plans for large networks.",
    f_free1: "All core commands", f_free2: "Tickets and forms", f_free3: "Moderation and automod",
    f_prem1: "Every feature", f_prem2: "Much higher limits", f_prem3: "Faster support", f_prem4: "No ads",
    docs_t: "Documentation", docs_d: "Everything explained in Arabic and English, step by step.",
    docs_cta: "Open the docs", contact: "Contact", cmds: "Commands", pricing: "Pricing", docs: "Docs",
    pop_eyebrow: "Popular servers", pop_title: "Servers running PromoBot right now", pop_lead: "The biggest servers on our list, with their real members and working invites.", pop_join: "Join",
    mk_tickets: "Tickets", mk_forms: "Form", mk_mod: "Protection log", mk_store: "Store", mk_disc: "Discovery", mk_an: "Analytics",
    mk_new: "New ticket", mk_open: "Open", mk_closed: "Closed", mk_prio: "High priority",
    mk_q1: "Your name in the server?", mk_q2: "What happened?", mk_req: "Required",
    mk_ban: "Ban", mk_warn: "Warn", mk_timeout: "Timeout",
    mk_buy: "Buy", mk_sold: "Sold",
    mk_join: "Join", mk_verified: "Verified"
  }
};
function lp(k){ const d = LP[LANG] || LP.ar; return (d && d[k]) || LP.ar[k] || k; }
const DG_SVG = '<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M20.3 4.4A16.5 16.5 0 0 0 16.2 3l-.3.6a12 12 0 0 1 3.6 1.7 11.6 11.6 0 0 0-9-1 11.8 11.8 0 0 0-2.4.9A12.4 12.4 0 0 1 11.7 3.6L11.4 3a16.5 16.5 0 0 0-4.1 1.4C4.7 8.3 4 12.2 4.3 16a16.6 16.6 0 0 0 5 2.5l.6-1a11 11 0 0 1-1.7-.8l.4-.3a11.8 11.8 0 0 0 10.2 0l.4.3a11 11 0 0 1-1.7.8l.6 1a16.6 16.6 0 0 0 5-2.5c.4-4.4-.6-8.2-2.8-11.6ZM9.7 13.7c-.9 0-1.7-.8-1.7-1.9s.8-1.9 1.7-1.9 1.7.9 1.7 1.9-.7 1.9-1.7 1.9Zm4.6 0c-.9 0-1.7-.8-1.7-1.9s.8-1.9 1.7-1.9 1.7.9 1.7 1.9-.7 1.9-1.7 1.9Z"/></svg>';
function lpMock(kind){
  const T = (k)=>lp(k);
  if(kind==="tickets") return `<div class="mk"><div class="mk-top"><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-title">${T("mk_tickets")}</span></div>
    <div class="mk-row"><div class="mk-av"></div><div class="mk-txt"><b>#0412 · ${T("mk_new")}</b><span>sara · ${T("mk_prio")}</span></div><span class="mk-chip">${T("mk_open")}</span></div>
    <div class="mk-row"><div class="mk-av"></div><div class="mk-txt"><b>#0411 · ${T("mk_new")}</b><span>omar · billing</span></div><span class="mk-chip ok">${T("mk_closed")}</span></div>
    <div class="mk-row"><div class="mk-av"></div><div class="mk-txt"><b>#0410 · ${T("mk_new")}</b><span>noura · verify</span></div><span class="mk-chip ok">${T("mk_closed")}</span></div></div>`;
  if(kind==="forms") return `<div class="mk"><div class="mk-top"><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-title">${T("mk_forms")}</span></div>
    <div class="mk-row"><div class="mk-txt"><b>${T("mk_q1")}</b><span>text</span></div><span class="mk-chip">${T("mk_req")}</span></div>
    <div class="mk-row"><div class="mk-txt"><b>${T("mk_q2")}</b><span>long text</span></div><span class="mk-chip">${T("mk_req")}</span></div>
    <div class="mk-row"><div class="mk-txt"><b>rating</b><span>1 - 5</span></div><span class="mk-chip ok">ok</span></div>
    <div class="mk-sep"></div><div class="mk-bar"><i style="width:72%"></i></div></div>`;
  if(kind==="mod") return `<div class="mk"><div class="mk-top"><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-title">${T("mk_mod")}</span></div>
    <div class="mk-row"><div class="mk-av sq"></div><div class="mk-txt"><b>${T("mk_ban")}</b><span>@user · spam · 04:12</span></div><span class="mk-chip warn">auto</span></div>
    <div class="mk-row"><div class="mk-av sq"></div><div class="mk-txt"><b>${T("mk_timeout")}</b><span>@user · links · 03:58</span></div><span class="mk-chip warn">auto</span></div>
    <div class="mk-row"><div class="mk-av sq"></div><div class="mk-txt"><b>${T("mk_warn")}</b><span>@mod · manual · 03:40</span></div><span class="mk-chip">staff</span></div></div>`;
  if(kind==="store") return `<div class="mk"><div class="mk-top"><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-title">${T("mk_store")}</span></div>
    <div class="mk-row"><div class="mk-av sq"></div><div class="mk-txt"><b>Nitro 1 month</b><span>1200 ◆ · seller verified</span></div><span class="mk-chip ok">${T("mk_buy")}</span></div>
    <div class="mk-row"><div class="mk-av sq"></div><div class="mk-txt"><b>Custom banner</b><span>850 ◆ · 2 left</span></div><span class="mk-chip ok">${T("mk_buy")}</span></div>
    <div class="mk-row"><div class="mk-av sq"></div><div class="mk-txt"><b>Boost pack</b><span>400 ◆</span></div><span class="mk-chip warn">${T("mk_sold")}</span></div></div>`;
  if(kind==="disc") return `<div class="mk"><div class="mk-top"><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-title">${T("mk_disc")}</span></div>
    <div class="mk-row"><div class="mk-av sq"></div><div class="mk-txt"><b>RIVER COMMUNITY</b><span>200 members · gaming</span></div><span class="mk-chip ok">${T("mk_verified")}</span></div>
    <div class="mk-row"><div class="mk-av sq"></div><div class="mk-txt"><b>Crimson</b><span>143 members · community</span></div><span class="mk-chip ok">${T("mk_verified")}</span></div>
    <div class="mk-row"><div class="mk-av sq"></div><div class="mk-txt"><b>PromoBot</b><span>143 members · support</span></div><span class="mk-chip">${T("mk_join")}</span></div></div>`;
  return `<div class="mk"><div class="mk-top"><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-dot"></span><span class="mk-title">${T("mk_an")}</span></div>
    <div class="mk-grid"><i style="height:34%"></i><i style="height:52%"></i><i style="height:41%"></i><i style="height:68%"></i><i style="height:57%"></i><i style="height:82%"></i><i style="height:96%"></i></div>
    <div class="mk-sep"></div><div class="mk-kv"><div>members</div><div>1,350</div><div>messages / day</div><div>8,412</div></div></div>`;
}
function lpChapter(kind, titleKey, descKey, bullets, reversed){
  return `<div class="lp-ch${reversed?" rev":""}">
    <div class="lp-ch-txt">
      <div class="lp-eyebrow2">${esc(lp(titleKey))}</div>
      <h3>${esc(lp(titleKey))}</h3>
      <p>${esc(lp(descKey))}</p>
      <ul class="lp-ch-list">${bullets.map(b=>`<li><i>${SVG.check}</i><span>${esc(lp(b))}</span></li>`).join("")}</ul>
    </div>
    ${lpMock(kind)}
  </div>`;
}
function lpStats(){
  const st=(S.pub&&S.pub.stats)||{};
  const g=Number(st.guilds||0), m=Number((S.pub&&S.pub.total_members)||0);
  const un=(S.pub&&S.pub.unavailable);
  const val=(n)=> un ? "—" : (n>0?fmt(n):"—");
  return `<div class="lp-stats">
    <div class="lp-stat"><b>${val(g)}</b><span>${lp("s_servers")}</span></div>
    <div class="lp-stat"><b>${val(m)}</b><span>${lp("s_members")}</span></div>
    <div class="lp-stat"><b>61</b><span>${lp("s_cmds")}</span></div>
  </div>`;
}
function lpPopular(){
  const guilds=(S.pub&&S.pub.guilds)||[];
  if(!guilds.length) return "";
  if(S.pub&&S.pub.unavailable) return "";
  const top=guilds.slice(0,6);
  const join=(id)=>"https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071&guild_id="+encodeURIComponent(id)+"&disable_guild_select=true";
  const card=(g,i,clone)=>`<a class="ps-card" href="${join(g.guild_id)}" target="_blank" rel="noopener"${clone?' tabindex="-1" aria-hidden="true"':''}>
      <span class="ps-rank">${i+1}</span>
      ${g.icon?`<img class="ps-ico" src="${g.icon}" alt="" loading="lazy" />`:`<div class="ps-ico"></div>`}
      <span class="ps-txt"><b>${esc(g.name||"")}</b><span>${fmt(g.members)} ${esc(lp("s_members"))}</span></span>
      <span class="ps-go">${esc(lp("pop_join"))}</span>
    </a>`;
  const once=top.map((g,i)=>card(g,i,false)).join("");
  const twice=top.map((g,i)=>card(g,i,true)).join("");
  return `<section class="lp-sec" style="padding-top:8px">
    <div class="lp-sec-head ps-sec-head">
      <div class="lp-eyebrow2">${esc(lp("pop_eyebrow"))}</div>
      <h2 class="lp-h2">${esc(lp("pop_title"))}</h2>
      <p class="lp-lead">${esc(lp("pop_lead"))}</p>
    </div>
    <div class="ps-marquee" id="psMarquee">
      <div class="ps-track">${once}${twice}</div>
    </div>
  </section>`;
}
function bindPopularMotion(){
  const m=document.getElementById("psMarquee"); if(!m) return;
  const head=m.parentElement&&m.parentElement.querySelector(".ps-sec-head");
  const reveal=function(){ if(head) head.classList.add("in"); m.classList.add("in"); };
  try{
    if(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches){ reveal(); return; }
    if(!("IntersectionObserver" in window)){ reveal(); return; }
    if(m.__io) return;
    m.__io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ reveal(); m.__io.disconnect(); } }); },{threshold:.15});
    m.__io.observe(m);
  }catch(_){ reveal(); }
}
function bindLandingFx(){
  try{
    var rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var nums=[].slice.call(document.querySelectorAll(".lp-hero .lp-stat b"));
    nums.forEach(function(el){
      var raw=(el.textContent||"").replace(/[^0-9]/g,"");
      if(!raw||rm) return;
      var target=parseInt(raw,10); if(!target||target>2000000) return;
      var t0=performance.now(), dur=1100;
      el.textContent="0";
      function step(t){ var p=Math.min(1,(t-t0)/dur); var e=1-Math.pow(1-p,3); el.textContent=fmt(Math.round(target*e)); if(p<1) requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
    var items=[].slice.call(document.querySelectorAll(".lp-how-step, .lp-ch"));
    if(rm||!("IntersectionObserver" in window)){ items.forEach(function(i){ i.classList.add("in"); }); }
    else{
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){ if(e.isIntersecting){ var i=items.indexOf(e.target); e.target.style.transitionDelay=(Math.min(i,6)*60)+"ms"; e.target.classList.add("in"); io.unobserve(e.target); } });
      },{rootMargin:"0px 0px -10% 0px",threshold:.12});
      items.forEach(function(i){ io.observe(i); });
    }
    var bar=document.getElementById("lpSticky"), hero=document.querySelector(".lp-hero");
    if(bar&&bar.parentNode!==document.body) document.body.appendChild(bar);
    if(bar&&hero){
      if(window.__lpStickyUpd) window.removeEventListener("scroll",window.__lpStickyUpd);
      window.__lpStickyUpd=function(){ var on=window.scrollY>hero.offsetHeight*0.8; bar.classList.toggle("on",on); document.body.classList.toggle("lp-sticky-open",on); };
      window.addEventListener("scroll",window.__lpStickyUpd,{passive:true});
      window.__lpStickyUpd();
    }
  }catch(_){}
}
function viewLandingV2(){
  return `<div class="lp fade">
    <section class="lp-hero">
      <div class="lp-eyebrow">${esc(lp("eyebrow"))}</div>
      <h1 class="lp-h1">${esc(lp("h1a"))} <span class="dg">${DG_SVG}</span> ${esc(lp("h1b"))}</h1>
      <p class="lp-sub">${esc(lp("sub"))}</p>
      <div class="lp-cta">
        <a class="btn-lp primary" href="${PROMO_INVITE}" target="_blank" rel="noopener">${esc(lp("cta1"))}</a>
        <a class="btn-lp ghost lp-signin" href="${API}/auth"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="margin-inline-end:7px;vertical-align:-2px"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5"/><path d="M15 12H3"/></svg>${esc(t("login"))}</a><a class="btn-lp ghost" href="#/cmds">${esc(lp("cta2"))}</a>
      </div>
      ${lpStats()}
    </section>

    <section class="lp-how" id="lpHow">
      <div class="lp-how-step"><div class="lp-how-num">1</div><b>${LANG==="en"?"Add the bot":"أضف البوت"}</b><span>${LANG==="en"?"Press Add bot and pick your server. No extra permissions asked.":"اضغط أضف البوت واختر سيرفرك. ما نطلب صلاحيات زيادة."}</span></div>
      <div class="lp-how-step"><div class="lp-how-num">2</div><b>${LANG==="en"?"Set it up on the site":"جهّزه من الموقع"}</b><span>${LANG==="en"?"Sign in, then edit tickets, embeds and commands from the dashboard.":"سجّل دخول، وعدّل التذاكر والإمبدات والأوامر من لوحة التحكم."}</span></div>
      <div class="lp-how-step"><div class="lp-how-num">3</div><b>${LANG==="en"?"Watch it grow":"خلّ سيرفرك ينمو"}</b><span>${LANG==="en"?"Discovery, levels, diamonds and giveaways. Members find you.":"اكتشاف ومستويات ودايموند وقيف أواي. الأعضاء يلقونك."}</span></div>
    </section>

    ${lpPopular()}
    <section class="lp-sec">
      <div class="lp-sec-head">
        <h2 class="lp-h2">${esc(lp("ch_title"))}</h2>
        <p class="lp-lead">${esc(lp("ch_lead"))}</p>
      </div>
      ${lpChapter("tickets","c1_t","c1_d",["c1_1","c1_2","c1_3"],false)}
      ${lpChapter("forms","c2_t","c2_d",["c2_1","c2_2","c2_3"],true)}
      ${lpChapter("mod","c3_t","c3_d",["c3_1","c3_2","c3_3"],false)}
      ${lpChapter("store","c4_t","c4_d",["c4_1","c4_2","c4_3"],true)}
      ${lpChapter("disc","c5_t","c5_d",["c5_1","c5_2","c5_3"],false)}
      ${lpChapter("an","c6_t","c6_d",["c6_1","c6_2","c6_3"],true)}
    </section>

    <section class="lp-sec" id="lpPricing">
      <div class="lp-sec-head">
        <div class="lp-eyebrow2">${esc(lp("pr_eyebrow"))}</div>
        <h2 class="lp-h2">${esc(lp("pr_t"))}</h2>
        <p class="lp-lead">${esc(lp("pr_d"))}</p>
      </div>
      ${prCardsHTML()}
    </section>

    <section class="lp-sec" style="text-align:center">
      <div class="lp-eyebrow2">${esc(lp("docs_t"))}</div>
      <h2 class="lp-h2">${esc(lp("docs_d"))}</h2>
      <div class="lp-cta" style="margin-top:18px">
        <a class="btn-lp primary" href="#/docs">${esc(lp("docs_cta"))}</a>
        <a class="btn-lp ghost" href="https://discord.gg/f79FVyQSFj" target="_blank" rel="noopener">${esc(lp("contact"))}</a>
      </div>
      <p style="margin:14px 0 0;font-size:13.5px;color:var(--muted)"><a class="lp-signin" href="${API}/auth" style="color:#fff;text-decoration:none;border-bottom:1px solid rgba(0,227,86,.55);padding-bottom:1px">${esc(t("login"))}</a></p>
    </section>

    <div class="lp-sticky" id="lpSticky">
      <a class="btn-lp primary" href="${PROMO_INVITE}" target="_blank" rel="noopener">${esc(lp("cta1"))}</a>
    </div>
  </div>`;
}
let PR_MODE = "m";
function prSegHTML(){
  return `<div class="pr-seg" id="prSeg">
    <button type="button" data-pr="m" class="${PR_MODE==="m"?"on":""}">${esc(lp("pr_m"))}</button>
    <button type="button" data-pr="y" class="${PR_MODE==="y"?"on":""}">${esc(lp("pr_y"))} · ${esc(lp("pr_save"))}</button>
  </div>`;
}
function prPlanPrice(){
  const plans=(S.pub&&S.pub.plans)||[];
  if(!plans.length) return null;
  const byDays=(n)=>plans.find(p=>Number(p.days)===n);
  const monthly=byDays(30)||plans[0];
  const yearly=byDays(365)||plans[plans.length-1];
  const pick = PR_MODE==="y" ? yearly : monthly;
  const per = PR_MODE==="y" ? lp("pr_year") : lp("pr_month");
  return { price: (Number(pick.price)/100).toFixed(2), per, perDay: Number(pick.per_day)/100 };
}
function prCardsHTML(){
  const p=prPlanPrice();
  const price = p? p.price : "—";
  const per = p? p.per : "";
  return `<div class="pr-grid">
    <div class="pr-card">
      <div class="pr-name">${esc(lp("pr_free"))}</div>
      <div class="pr-price">0<small> ${esc(lp("pr_forever"))}</small></div>
      <div class="pr-note">${esc(lp("pr_free_note"))}</div>
      <ul class="pr-feats">
        <li><i>${SVG.check}</i>${esc(lp("f_free1"))}</li>
        <li><i>${SVG.check}</i>${esc(lp("f_free2"))}</li>
        <li><i>${SVG.check}</i>${esc(lp("f_free3"))}</li>
      </ul>
      <a class="btn-lp ghost" style="width:100%;justify-content:center" href="${PROMO_INVITE}" target="_blank" rel="noopener">${esc(lp("pr_free_cta"))}</a>
    </div>
    <div class="pr-card hot">
      <div class="pr-name">${esc(lp("pr_prem"))}</div>
      <div class="pr-note" style="margin:-6px 0 12px;color:var(--neon);font-weight:800">${esc(LANG==="en"?"Unlocked with diamonds":"يُفتح بالدايموند")}</div>
      <div class="pr-note">${esc(lp("pr_prem_note"))}</div>
      <ul class="pr-feats">
        <li><i>${SVG.check}</i>${esc(lp("f_prem1"))}</li>
        <li><i>${SVG.check}</i>${esc(lp("f_prem2"))}</li>
        <li><i>${SVG.check}</i>${esc(lp("f_prem3"))}</li>
        <li><i>${SVG.check}</i>${esc(lp("f_prem4"))}</li>
      </ul>
      <a class="btn-lp primary" style="width:100%;justify-content:center" href="#/premium">${esc(lp("pr_prem_cta"))}</a>
    </div>
  </div>
  <div class="pr-foot">${esc(lp("pr_foot"))}</div>`;
}
function bindPricingSeg(){
  const seg=document.getElementById("prSeg");
  if(!seg || seg.__bound) return; seg.__bound=1;
  seg.addEventListener("click", function(e){
    const b=e.target.closest("[data-pr]"); if(!b) return;
    PR_MODE=b.getAttribute("data-pr");
    const host=document.getElementById("lpPricing"); if(!host) return;
    host.innerHTML='<div class="lp-sec-head"><div class="lp-eyebrow2">'+esc(lp("pr_eyebrow"))+'</div><h2 class="lp-h2">'+esc(lp("pr_t"))+'</h2><p class="lp-lead">'+esc(lp("pr_d"))+'</p></div><div style="text-align:center">'+prSegHTML()+'</div>'+prCardsHTML();
    bindPricingSeg();
  });
}
function viewPricingPage(){
  return `<div class="lp fade" style="padding-top:8px">
    <section class="lp-sec" id="lpPricing" style="padding-top:24px">
      <div class="lp-sec-head">
        <div class="lp-eyebrow2">${esc(lp("pr_eyebrow"))}</div>
        <h2 class="lp-h2">${esc(lp("pr_t"))}</h2>
        <p class="lp-lead">${esc(lp("pr_d"))}</p>
      </div>
      ${prCardsHTML()}
    </section>
  </div>`;
}
function applyHeaderLang(){
  const setTxt=(id,v)=>{ const el=document.getElementById(id); if(el) el.textContent=v; };
  setTxt("hCmds", lp("cmds")); setTxt("hDocs", lp("docs")); setTxt("hPricing", lp("pricing")); setTxt("hContact", lp("contact"));
  const nm=document.getElementById("langName"); if(nm) nm.textContent = LANG==="ar" ? "العربية" : "English";
  const fl=document.getElementById("langFlag"); if(fl) fl.textContent = LANG==="ar" ? "🇸🇦" : "🇬🇧";
  document.querySelectorAll("#langMenu .lang-item").forEach(function(it){
    const on = it.getAttribute("data-lang")===LANG;
    it.classList.toggle("on", on);
  });
}
function closeLangMenu(){ const w=document.getElementById("langWrap"), m=document.getElementById("langMenu"); if(w) w.classList.remove("open"); if(m) m.classList.add("hidden"); }
(function bindLangMenu(){
  if(window.__langBound) return; window.__langBound=1;
  document.addEventListener("click", function(e){
    const pill=e.target.closest("#langPill");
    if(pill){ e.preventDefault(); const w=document.getElementById("langWrap"), m=document.getElementById("langMenu"); if(!m) return; const open=!m.classList.contains("hidden"); if(open){ closeLangMenu(); } else { m.classList.remove("hidden"); if(w) w.classList.add("open"); } return; }
    const item=e.target.closest("#langMenu .lang-item");
    if(item){ e.preventDefault(); const l=item.getAttribute("data-lang"); closeLangMenu(); if(l && l!==LANG) setLang(l); return; }
    if(!e.target.closest("#langWrap")) closeLangMenu();
  });
})();
function langPathFor(l){
  const p=location.pathname.replace(/^\/(en|ar)(\/|$)/, "/");
  const base = (p==="" ? "/" : p);
  return "/" + l + (base==="/"?"/":base) + (location.search||"") + (location.hash||"");
}

/* ================= English coverage layer ================= */
const AR2EN = {"ما تملك صلاحية الإدارة في هذا السيرفر": "You do not have admin permission in this server", "ما عندك صلاحية إدارة في هذا السيرفر (تحتاج": "You do not have admin permission in this server (you need", "ما عندك دايموند كافي": "Not enough diamonds", "جارٍ الحفظ…": "Saving…", "تم الحفظ": "Saved", "فشل الحفظ": "Save failed", "جارٍ التنفيذ…": "Running…", "جارٍ النشر…": "Publishing…", "جارٍ الشراء…": "Purchasing…", "جارٍ الاستلام…": "Receiving…", "جارٍ الفتح…": "Opening…", "جارٍ العرض…": "Equipping…", "فتحته اليوم — تعال بكرة.": "You opened it today - come back tomorrow.", "تحتاج 50 دايموند.": "You need 50 diamonds.", "انلغى العرض — القطعة باقية عندك": "Unequipped - the item is still yours", "إلغاء العرض": "Unequip", "اعرض": "Equip", "شراء": "Buy", "متحرك": "Animated", "جاهز للعرض": "Ready to show", "رصيدك": "Your balance", "قبل الخصم": "Before discount", "بعد الخصم": "After discount", "تأكيد الشراء": "Confirm purchase", "الشراء يكمل بالسعر الأصلي": "Checkout continues at the original price", "دايموند": "diamonds", "بريميوم": "Premium", "تشغيل": "Start", "حذف": "Delete", "القناة": "Channel", "بدون": "Without", "أو": "or", "تم": "Done", "اختياري": "Optional", "تغيير السيرفر": "Switch server", "يوميًا": "daily", "تذاكري": "My tickets", "النوع": "Type", "تايم أوت": "Timeout", "دقيقة": "minute", "مفعّل": "Enabled", "مفصولة بفاصلة)": "separated by a comma)", "يوم": "day", "بلا حدود": "Unlimited", "اسمك وعمرك؟": "Your name and age?", "شراكة": "Partnership", "طلب رتبة": "Role request", "الرئيسية": "Home", "لوحة حسابك": "Your dashboard", "السيرفرات": "Servers", "سيرفراتك": "your servers", "آخر التحويلات": "Recent transfers", "تحويلاتك": "your transfers", "المتصدرون": "Leaderboard", "أغنى اللاعبين": "richest players", "التحليلات": "Analytics", "أرقام السيرفر": "server numbers", "سلّم الرتب": "Rank ladder", "متجر التحسينات": "Upgrade shop", "بريميوم PromoBot": "PromoBot Premium", "باقات الاشتراك": "subscription plans", "الحماية والإشراف": "Protection and moderation", "أوتومود وسجل حماية": "automod and protection log", "الحماية": "Protection", "Log الحماية": "Protection log", "المميزات": "Features", "ستار بورد": "Starboard", "الاقتراحات": "Suggestions", "متتبع الدعوات": "Invite tracker", "عدّاد الأعضاء": "Member counter", "قنوات صوت مؤقتة": "Temp voice channels", "تنبيهات يوتيوب": "YouTube alerts", "متجر": "Store", "المنتجات": "Products", "المتجر": "Store", "مشترياتي": "My purchases", "منتجاتي": "My products", "طلب بائع": "Seller application", "التذاكر": "Tickets", "الدعم الفني": "Support", "إدارة التذاكر": "Ticket admin", "المزيد": "More", "كل شي ثاني": "everything else", "الديسكفري": "Discovery", "سيرفرات PromoBot": "PromoBot servers", "متجر الدايموند": "Diamond shop", "معروضات البروفايل": "profile showcase", "بروفايلي": "My profile", "معروضاتك وثروتك": "your items and wealth", "الاستمارات": "Forms", "الاستمارات والردود": "forms and responses", "الأسئلة": "Questions", "القوالب": "Templates", "الشروط": "Conditions", "الردود": "Responses", "التصدير": "Export", "التحكم": "Control", "الرتب والإمبدات": "roles and embeds", "تعديل الأوامر": "Command names", "الأسماء والبريفكس": "names and prefixes", "إرسال إمبد": "Send embed", "إمبدات جاهزة": "ready embeds", "استرداد كود": "Redeem code", "أكوادك": "your codes", "إدارة البريميوم": "Premium admin", "أدمن": "Admin", "لوحة التحكم": "dashboard", "المشاريع": "Projects", "الاستثمارات": "Investments", "مشاريعك": "your projects", "المشاريع المتاحة": "available projects", "ثروة المشاريع": "Project wealth", "مشروع": "project", "دخل يومي": "daily income", "قيمة الأصول": "asset value", "حفظ": "Save", "إلغاء": "Cancel", "إغلاق": "Close", "تأكيد": "Confirm", "رجوع": "Back", "التالي": "Next", "السابق": "Previous", "نسخ": "Copy", "تم النسخ": "Copied", "بحث": "Search", "فلتر": "Filter", "الكل": "All", "لا شي": "Nothing", "فارغ": "Empty", "جارٍ التحميل…": "Loading…", "تحميل": "Load", "إعادة المحاولة": "Retry", "خطأ": "Error", "نجح": "Success", "مطلوب": "Required", "اختر": "Choose", "اختيار": "Select", "رفع": "Upload", "تنزيل": "Download", "تصدير": "Export", "استيراد": "Import", "إضافة": "Add", "تعديل": "Edit", "تحديث": "Update", "مسح": "Clear", "إرسال": "Send", "تم الإرسال": "Sent", "مغلق": "Closed", "مفتوح": "Open", "مفصول": "Disconnected", "متصل": "Connected", "نشط": "Active", "موقوف": "Stopped", "قيد الانتظار": "Pending", "مكتمل": "Completed", "مرفوض": "Rejected", "مقبول": "Accepted", "مراجعة": "Review", "بانتظار": "Waiting", "الاسم": "Name", "الوصف": "Description", "السعر": "Price", "المبلغ": "Amount", "الرصيد": "Balance", "التاريخ": "Date", "الوقت": "Time", "الحالة": "Status", "الأعضاء": "Members", "الأعضاء والخبرة": "Members and progress", "الخبرة": "XP", "المستوى": "Level", "الرتبة": "Rank", "الرتب": "Roles", "الإعدادات": "Settings", "السيرفر والإعدادات": "Server and settings", "اللغة": "Language", "العربية": "Arabic", "الإنجليزية": "English", "الدعم": "Support", "تواصل": "Contact", "الأسعار": "Pricing", "الدليل": "Docs", "الأوامر": "Commands", "تسجيل الدخول": "Sign in", "تسجيل الخروج": "Sign out", "إضافة البوت": "Add bot", "الرئيسية2": "Home", "تذكرة جديدة": "New ticket", "تذاكرك": "Your tickets", "افتح تذكرة": "Open a ticket", "موضوع التذكرة": "Ticket subject", "الأولوية": "Priority", "عادية": "Normal", "عالية": "High", "منخفضة": "Low", "تقييم": "Rating", "أغلق التذكرة": "Close ticket", "استلام": "Claim", "تم الاستلام": "Claimed", "استمارة": "Form", "استمارات": "Forms", "سؤال": "Question", "سؤال جديد": "New question", "نص": "Text", "نص طويل": "Long text", "اختيار من متعدد": "Multiple choice", "تقييم بالنجوم": "Star rating", "شروط": "Conditions", "قالب": "Template", "رد": "Response", "ردود": "Responses", "سيرفر": "server", "سيرفرات": "servers", "عضو": "member", "أعضاء": "members", "أمر": "command", "أوامر": "commands", "أمر سلاش": "slash commands", "نقاط": "points", "نقطة": "point", "مستوى": "level", "خبرة": "XP", "سمعة": "Reputation", "ريب": "Rep", "شارة": "Badge", "شارات": "Badges", "سيارات": "Cars", "إطارات": "Frames", "خلفيات": "Backgrounds", "تأثيرات": "Effects", "حظر": "Ban", "كتم": "Timeout", "تحذير": "Warning", "تحذيرات": "Warnings", "طرد": "Kick", "سجل": "Log", "سجلات": "Logs", "إجراء": "Action", "إجراءات": "Actions", "مخالف": "Offender", "سبب": "Reason", "السبب": "Reason", "نجحت العملية": "Operation succeeded", "فشلت العملية": "Operation failed", "حدث خطأ": "Something went wrong", "حاول مرة ثانية": "Try again", "انتهت صلاحية الجلسة": "Session expired", "سجّل الدخول من جديد": "Sign in again", "تعديلاتك باقية على الشاشة.": "your edits are still on screen."};

const AR_KEYS = Object.keys(AR2EN).sort(function(a,b){ return b.length-a.length; });
const AR_RE = new RegExp("(?<![\u0600-\u06FF])(?:"+AR_KEYS.map(function(k){ return k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"); }).join("|")+")(?![\u0600-\u06FF])", "g");
function arToEn(str){ return String(str).replace(AR_RE, function(m){ return AR2EN[m] || m; }); }
function translateDom(){
  if(LANG!=="en") return 0;
  var changed=0;
  var walker=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  var nodes=[], n;
  while((n=walker.nextNode())){ if(/[\u0600-\u06FF]/.test(n.nodeValue)) nodes.push(n); }
  nodes.forEach(function(nd){
    var p=nd.parentNode;
    if(p && /^(SCRIPT|STYLE)$/.test(p.nodeName)) return;
    var v=arToEn(nd.nodeValue);
    if(v!==nd.nodeValue){ nd.nodeValue=v; changed++; }
  });
  document.body.querySelectorAll("[title],[placeholder],[aria-label]").forEach(function(el){
    ["title","placeholder","aria-label"].forEach(function(a){
      var v=el.getAttribute(a);
      if(v && /[\u0600-\u06FF]/.test(v)){ var nv=arToEn(v); if(nv!==v){ el.setAttribute(a,nv); changed++; } }
    });
  });
  return changed;
}
function countArabicInView(){
  var t=(document.body && document.body.innerText) || "";
  var m=t.match(/[\u0600-\u06FF]/g);
  return m ? m.length : 0;
}
window.__countArabic = countArabicInView;
window.__translateNow = translateDom;
(function(){
  if(window.__trObs) return; window.__trObs=1;
  var timer=null;
  function schedule(){
    if(LANG!=="en") return;
    clearTimeout(timer);
    timer=setTimeout(function(){ try{ translateDom(); }catch(_){} }, 80);
  }
  function attach(){
    var v=document.getElementById("view");
    if(v && !v.__trBound){ v.__trBound=1; new MutationObserver(schedule).observe(v,{childList:true,subtree:true}); }
    schedule();
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", attach); else attach();
  window.addEventListener("hashchange", function(){ setTimeout(attach, 60); });
  setInterval(function(){ if(LANG==="en") schedule(); }, 2500);
})();
