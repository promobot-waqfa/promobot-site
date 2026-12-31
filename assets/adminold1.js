/* ---------------- لوحة الأدمن ---------------- */
async function loadAdmin(){
  try{
    const [c,m,j,sl]=await Promise.all([api("/api/admin/codes"),api("/api/admin/mail"),api("/api/admin/jobs"),api("/api/admin/sellers")]);
    S.adminCodes=(c&&c.ok&&c.data&&c.data.codes)||[];
    S.adminMail=(m&&m.ok&&m.data&&m.data.messages)||[];
    S.adminJobs=(j&&j.ok&&j.data&&j.data.jobs)||[];
    S.adminSellers=(sl&&sl.ok&&sl.data&&sl.data.sellers)||[];
    S.adminTax=(sl&&sl.ok&&sl.data&&sl.data.tax)||null;
  }catch(e){ S.adminCodes=S.adminCodes||[]; S.adminMail=S.adminMail||[]; S.adminJobs=S.adminJobs||[]; }
}
function viewAdmin(){
  const head=`<div class="head"><div><h2>${t("admin_title")}</h2><p>${t("admin_sub")}</p></div></div>`;
  if(!isAdminUser()) return head+`<div class="card empty">${t("admin_denied")}</div>`;
  const atab=S.adminTab||"tools";
  const tabsBar=`<div class="tk-actions" style="margin-bottom:12px"><button class="btn ${atab==="tools"?"btn-primary":"btn-ghost"} sm" data-adm-tab="tools">أدوات</button><button class="btn ${atab==="coupons"?"btn-primary":"btn-ghost"} sm" data-adm-tab="coupons">الكوبونات</button><a class="btn btn-ghost sm" href="#/admin/tickets">${t("tickets_admin")}</a></div>`;
  if(atab==="coupons") return head+tabsBar+couponsPanelHTML();
  const codes=(S.adminCodes||[]).map(c=>`<div class="kv"><span><b>${c.code}</b> · ${c.rewardType==="premium"?(c.duration||""):(fmt(c.amount||0)+" "+t("diamonds"))} · ${(c.claimed||[]).length}/${c.uses||0}</span><b style="color:var(--muted);font-size:11px">${c.expiresAt?dateStr(c.expiresAt):t("admin_forever")}</b></div>`).join("");
  const mail=(S.adminMail||[]).slice(0,20).map(m=>`<div class="kv"><span style="max-width:60%;font-size:12.5px">${String(m.message||"").replace(/[<>&]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;"}[c]))}</span><b style="color:var(--muted);font-size:11px">${m.to}</b></div>`).join("");
  const JOBM=(m,k)=>m[k]||k;const JOBK=k=>JOBM({transfer_blocked:"محاولة تحويل بين أعضاء",credits_spend:"خصم دايموند",credits_grant:"منح دايموند",diamonds_grant:"منح دايموند",prem_grant:"منح بريميوم",project_grant:"منح مشروع",xp_give:"تعديل خبرة",mail_send:"إرسال بريد",feature_grant:"منح ميزة",code_redeem:"استرداد كود",automod_test:"اختبار أوتومود",dev_role:"رتبة مطوّر",feat_save:"حفظ ميزة",form_submit:"إرسال استمارة",mod_save:"حفظ إعدادات إشراف",perm_audit:"تدقيق صلاحيات",remind_add:"إضافة تذكير",remind_del:"حذف تذكير",seller_set:"حالة بائع",shop_buy:"شراء من المتجر",store_buy:"شراء من المتجر",tax:"ضريبة"},k);const JOBS=s=>JOBM({done:"تمّت",failed:"فشلت",blocked:"مرفوضة",pending:"بالانتظار",queued:"بالانتظار",running:"جارية"},s);const JOBE=e=>JOBM({member_transfer_not_supported:"غير مدعومة بعد",insufficient:"الرصيد ما يكفي",bot_unreachable:"البوت ما رد"},e);
  const jobs=(S.adminJobs||[]).slice(0,12).map(j=>`<div class="kv"><span>${JOBK(j.kind)}</span><b style="font-size:11px;color:${j.status==="failed"||j.status==="blocked"?"var(--danger)":(j.status==="done"?"var(--neon)":"var(--muted)")}">— ${JOBS(j.status)}${j.error?" ("+JOBE(j.error)+")":""}</b></div>`).join("");
  return head+tabsBar+`
  <section class="card pad fade" style="margin-bottom:12px">
    <b style="font-size:15px">${t("admin_codes")}</b>
    <label class="lbl">${t("admin_code")}</label>
    <input class="inp" id="acCode" autocomplete="off" placeholder="PROMO2026" />
    <div style="display:flex;gap:8px">
      <div style="flex:1"><label class="lbl">${t("admin_uses")}</label><input class="inp" id="acUses" type="number" min="1" value="1" /></div>
      <div style="flex:1"><label class="lbl">${t("admin_reward")}</label>
        <select class="inp" id="acType"><option value="coins">${t("diamonds")}</option><option value="premium">${t("admin_premium")}</option></select></div>
    </div>
    <div style="display:flex;gap:8px">
      <div style="flex:1"><label class="lbl">${t("admin_amount")}</label><input class="inp" id="acAmount" type="number" min="0" value="500" /></div>
      <div style="flex:1"><label class="lbl">${t("admin_duration")}</label>
        <select class="inp" id="acDur"><option value="">—</option><option value="1w">${t("days")} 7</option><option value="1m">${t("days")} 30</option><option value="3m">${t("days")} 90</option><option value="1y">${t("days")} 365</option></select></div>
    </div>
    <label class="lbl">${t("admin_expiry")}</label>
    <input class="inp" id="acExpiry" placeholder="1d / 3h / 30m" autocomplete="off" />
    <div style="margin-top:12px"><button class="btn btn-primary" id="acAdd">${t("admin_add_code")}</button></div>
    <div style="margin-top:12px">${codes||`<div class="sub">${t("admin_no_codes")}</div>`}</div>
  </section>

  <section class="card pad fade" style="margin-bottom:12px">
    <b style="font-size:15px">${t("admin_premium")}</b>
    <label class="lbl">${t("admin_user_id")}</label>
    <input class="inp" id="apUser" inputmode="numeric" autocomplete="off" placeholder="الصق آيدي الحساب" />
    <div style="display:flex;gap:8px">
      <div style="flex:1"><label class="lbl">${t("admin_days")}</label><input class="inp" id="apDays" type="number" min="1" value="30" /></div>
      <div style="flex:1;display:flex;align-items:flex-end;gap:8px">
        <button class="btn btn-primary sm" id="apGrant" style="flex:1">${t("admin_grant")}</button>
        <button class="btn btn-ghost sm" id="apRemove" style="flex:1;border-color:rgba(255,93,93,.35);color:#ff9b9b">${t("admin_remove")}</button>
      </div>
    </div>
  </section>

  <section class="card pad fade" style="margin-bottom:12px">
    <b style="font-size:15px">${t("admin_xp")}</b>
    <div class="sub" style="margin-top:6px">${t("admin_xp_sub")}</div>
    <label class="lbl">${t("admin_user_id")}</label>
    <input class="inp" id="axpUser" inputmode="numeric" autocomplete="off" placeholder="123456789012345678" />
    <div style="display:flex;gap:8px;margin-top:8px">
      <div style="flex:1"><label class="lbl">${t("admin_xp_amount")}</label><input class="inp" id="axpAmount" type="number" step="1" placeholder="+100 / -50" /></div>
      <div style="flex:2"><label class="lbl">${t("admin_xp_reason")}</label><input class="inp" id="axpReason" autocomplete="off" maxlength="120" /></div>
    </div>
    <div style="margin-top:12px"><button class="btn btn-primary" id="axpGive">${t("admin_xp_give")}</button></div>
  </section>

  <section class="card pad fade" style="margin-bottom:12px">
    <b style="font-size:15px">${t("admin_mail")}</b>
    <label class="lbl">${t("admin_target")}</label>
    <select class="inp" id="amTarget"><option value="user">${t("admin_t_user")}</option><option value="bot">${t("admin_t_bot")}</option><option value="server">${t("admin_t_server")}</option></select>
    <label class="lbl">${t("admin_user_id")} / ${t("admin_guild_id")}</label>
    <input class="inp" id="amWho" inputmode="numeric" autocomplete="off" placeholder="123456789012345678" />
    <label class="lbl">${t("admin_message")}</label>
    <input class="inp" id="amText" autocomplete="off" />
    <label class="lbl">${t("admin_expiry")}</label>
    <input class="inp" id="amExpiry" placeholder="1d / 3h / 30m" autocomplete="off" />
    <div style="margin-top:12px"><button class="btn btn-primary" id="amSend">${t("admin_send")}</button></div>
    <div style="margin-top:12px">${mail||`<div class="sub">${t("mail_none")}</div>`}</div>
  </section>

  <section class="card pad fade" style="margin-bottom:12px">
    <b style="font-size:15px">${t("admin_store")}</b>
    <div class="sub" style="margin-top:6px">${t("admin_tax")}: ${((S.adminTax&&S.adminTax.base)||0)*100}% · ${t("admin_tax_premium")}: ${((S.adminTax&&S.adminTax.premium)||0)*100}%</div>
    <label class="lbl">${t("admin_user_id")}</label>
    <div style="display:flex;gap:8px">
      <input class="inp" id="sellerId" inputmode="numeric" autocomplete="off" placeholder="123456789012345678" style="flex:1" />
      <button class="btn btn-primary sm" id="sellerAssign" style="flex:0 0 auto;width:auto;padding:0 16px">${t("admin_assign_seller")}</button>
    </div>
    <div style="margin-top:10px">${(S.adminSellers||[]).filter(x=>x.status==="approved").map(x=>`<div class="kv">
        <span>${esc(x.name||x.id)} · ${x.id}</span>
        <button class="mini" data-unset="${x.id}" style="border-color:rgba(255,93,93,.35);color:#ff9b9b">${t("admin_unset_seller")}</button>
      </div>`).join("")||`<div class="sub">${t("admin_no_approved")}</div>`}</div>
    <div style="margin-top:12px">${(S.adminSellers||[]).length?(S.adminSellers||[]).map(sl=>`<div class="card" style="padding:12px;margin-top:8px">
        <div style="display:flex;align-items:center;gap:8px">
          <b style="font-size:13.5px">${esc(sl.name||sl.id)}</b>
          <span class="tag ${sl.status==="approved"?"bot":"muted"}" style="margin-inline-start:auto">${sl.status}</span>
        </div>
        <div class="sub" style="font-size:11px;margin-top:4px">${sl.id} · ${sl.at?dateStr(sl.at):""}</div>
        <div class="proof-row">${(sl.images||[]).map(u=>`<img src="${u}" alt="" />`).join("")}</div>
        ${sl.status!=="approved"?`<div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn btn-primary sm" data-approve="${sl.id}" style="flex:1">${t("admin_approve")}</button>
          <button class="btn btn-ghost sm" data-reject="${sl.id}" style="flex:1;border-color:rgba(255,93,93,.35);color:#ff9b9b">${t("admin_reject")}</button>
        </div>`:""}
      </div>`).join(""):`<div class="sub">${t("admin_no_sellers")}</div>`}</div>
  </section>

  <section class="card pad fade">
    <b style="font-size:15px">${t("admin_jobs")}</b>
    <div style="margin-top:10px">${jobs||`<div class="sub">—</div>`}</div>
  </section>`;
}
function bindAdmin(){
  document.querySelectorAll("[data-adm-tab]").forEach(b=>b.addEventListener("click", async ()=>{
    S.adminTab=b.dataset.admTab||"tools";
    $("view").innerHTML=viewAdmin(); bindAdmin();
    if(S.adminTab==="coupons"){
      await loadCoupons();
      if(currentRoute==="admin"){ $("view").innerHTML=viewAdmin(); bindAdmin(); }
    }
  }));
  if((S.adminTab||"tools")==="coupons") bindCoupons();
  const send=async (kind,payload,btn)=>{
    if(!btn) return;
    const old=btn.textContent; btn.disabled=true; btn.textContent=t("saving");
    try{
      const {ok,data}=await api("/api/admin/job",{method:"POST",body:JSON.stringify({kind,payload})});
      if(!ok||!data.id){ toast(t("err_generic"),true); }
      else{
        const started=Date.now(); let st=null;
        while(Date.now()-started<30000){
          await new Promise(r=>setTimeout(r,1500));
          const {data:j}=await api("/api/admin/jobs");
          const row=(j&&j.jobs||[]).find(x=>x.id===data.id);
          if(row && (row.status==="done"||row.status==="failed")){ st=row; break; }
        }
        if(!st) toast(t("redeem_slow"),true);
        else if(st.status==="done") toast(t("saved"));
        else toast(t("err_generic")+" ("+(st.error||"")+")",true);
      }
    }catch(e){ toast(t("err_generic"),true); }
    btn.disabled=false; btn.textContent=old;
    await loadAdmin();
    if(currentRoute==="admin"){ $("view").innerHTML=viewAdmin(); bindAdmin(); }
  };
  const acAdd=$("acAdd");
  if(acAdd) acAdd.addEventListener("click", ()=>send("code_add",{
    code:($("acCode").value||"").trim(),
    uses:Number($("acUses").value||1),
    rewardType:$("acType").value,
    amount:Number($("acAmount").value||0),
    duration:$("acDur").value||null,
    expiry:($("acExpiry").value||"").trim()
  }, acAdd));
  const axp=$("axpGive");
  if(axp) axp.addEventListener("click", ()=>{
    const id=($("axpUser").value||"").trim();
    const amount=Math.trunc(Number($("axpAmount").value||0));
    if(!/^[0-9]{5,25}$/.test(id)){ toast(t("admin_xp_badid"),true); return; }
    if(!amount){ toast(t("admin_xp_badamount"),true); return; }
    send("xp_grant",{userId:id,amount,reason:(($("axpReason").value||"").trim().slice(0,120))}, axp);
  });
  const apGrant=$("apGrant");
  if(apGrant) apGrant.addEventListener("click", ()=>send("premium_set",{userId:($("apUser").value||"").trim(),days:Number($("apDays").value||0)}, apGrant));
  const apRemove=$("apRemove");
  if(apRemove) apRemove.addEventListener("click", ()=>send("premium_remove",{userId:($("apUser").value||"").trim()}, apRemove));
  const assign=$("sellerAssign");
  if(assign) assign.addEventListener("click", async ()=>{
    const id=($("sellerId").value||"").trim();
    if(!/^[0-9]{5,25}$/.test(id)){ toast(t("err_generic"),true); return; }
    assign.disabled=true;
    try{ const {ok}=await api("/api/admin/seller",{method:"POST",body:JSON.stringify({userId:id,status:"approved"})}); toast(ok?t("saved"):t("err_generic"),!ok); }
    catch(e){ toast(t("err_generic"),true); }
    assign.disabled=false;
    await loadAdmin(); if(currentRoute==="admin"){ $("view").innerHTML=viewAdmin(); bindAdmin(); }
  });
  document.querySelectorAll("[data-unset]").forEach(b=>b.addEventListener("click", async ()=>{
    b.disabled=true;
    try{ const {ok}=await api("/api/admin/seller",{method:"POST",body:JSON.stringify({userId:b.dataset.unset,status:"none"})}); toast(ok?t("saved"):t("err_generic"),!ok); }
    catch(e){ toast(t("err_generic"),true); }
    b.disabled=false;
    await loadAdmin(); if(currentRoute==="admin"){ $("view").innerHTML=viewAdmin(); bindAdmin(); }
  }));
  document.querySelectorAll("[data-approve],[data-reject]").forEach(b=>{
    b.addEventListener("click", async ()=>{
      const id=b.dataset.approve||b.dataset.reject;
      const status=b.dataset.approve?"approved":"rejected";
      b.disabled=true;
      try{
        const {ok}=await api("/api/admin/seller",{method:"POST",body:JSON.stringify({userId:id,status})});
        toast(ok?t("saved"):t("err_generic"), !ok);
      }catch(e){ toast(t("err_generic"),true); }
      b.disabled=false;
      await loadAdmin();
      if(currentRoute==="admin"){ $("view").innerHTML=viewAdmin(); bindAdmin(); }
    });
  });
  const amSend=$("amSend");
  if(amSend) amSend.addEventListener("click", ()=>send("mail_send",{
    target:$("amTarget").value,
    userId:($("amWho").value||"").trim(),
    guildId:($("amWho").value||"").trim(),
    message:($("amWho").value?($("amText").value||""):"").trim(),
    duration:($("amExpiry").value||"").trim()
  }, amSend));
}

