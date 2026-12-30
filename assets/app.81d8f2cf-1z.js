
const API = "https://promobot.mohammed3032011q.workers.dev";
const TOKEN_KEY = "promobot_token";
const LANG_KEY = "promobot_lang";
const $ = (id) => document.getElementById(id);

/* أيقونات SVG بدل الإيموجي */
const SVG = {
  check: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px"><path d="m4 12.5 5.5 5.5L20 6"/></svg>',
  send: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" style="vertical-align:-2px;margin-inline-end:6px"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/></svg>',
  chat: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" style="vertical-align:-2px;margin-inline-end:6px"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3v-6a8 8 0 0 1 8-11h2a8 8 0 0 1 8 6Z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  shield: '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6l-8-4Z"/><path d="m9 12 2 2 4-4"/></svg>',
  star: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" style="vertical-align:-1px;margin-inline-end:4px"><path d="m12 2 3 6.5 7 1-5 4.9 1.2 7L12 18l-6.2 3.4L7 14.4 2 9.5l7-1L12 2Z"/></svg>',
  crown: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m3 7 4 4 5-7 5 7 4-4-2 12H5L3 7Z"/></svg>',
  diamond: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m12 2 8 7-8 13L4 9l8-7Z"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3M9 20h6M12 14v6"/></svg>',
  mail: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  key: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8" cy="8" r="4"/><path d="m11 11 9 9M17 17l2-2M14 14l2-2"/></svg>',
  gear: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5 5l2.1 2.1M16.9 16.9 19 19M19 5l-2.1 2.1M7.1 16.9 5 19"/></svg>',terminal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/></svg>',
  bag: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  receipt: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6"/></svg>',
  box: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/></svg>',
  badge: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 2 2.4 2.1 3.1-.4.9 3 2.6 1.7-1.4 2.9 1.4 2.9-2.6 1.7-.9 3-3.1-.4L12 22l-2.4-2.1-3.1.4-.9-3L3 15.6l1.4-2.9L3 9.8l2.6-1.7.9-3 3.1.4L12 2Z"/><path d="m9 12 2 2 4-4"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
  ticket: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8a2 2 0 0 0 0 4v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3a2 2 0 0 1 0-4V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2Z"/><path d="M9 9h6M9 13h4"/></svg>',
  forms: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 3h7l4 4v14H7V3Z"/><path d="M14 3v4h4M10 11h5M10 15h5"/></svg>',
  dash: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.8"/></svg>',
  gift: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 11h16v9H4z"/><path d="M2 7h20v4H2z"/><path d="M12 7v13"/><path d="M12 7C10 7 8 6.2 8 4.8S9.6 2.4 11 3.4 12 7 12 7Zm0 0c2 0 4-.8 4-2.2S14.4 2.4 13 3.4 12 7 12 7Z"/></svg>',
  thumb: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 10v10H4V10h3Z"/><path d="M7 10l4-7a2 2 0 0 1 3 2v4h4a2 2 0 0 1 2 2.4l-1.4 7A2 2 0 0 1 16.6 20H7"/></svg>',
  star_big: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="m12 2 3 6.5 7 1-5 4.9 1.2 7L12 18l-6.2 3.4L7 14.4 2 9.5l7-1L12 2Z"/></svg>'
};

/* ---------------- i18n ---------------- */
const I18N = {
  ar: {

    nav_tickets:"التذاكر", nav_more:"المزيد", nav_more_sub:"كل شي ثاني", nav_projects:"المشاريع", nav_projects_sub:"دخل يومي بالدايموند", nav_invest:"الاستثمارات", nav_invest_sub:"حصص في مشاريع اللاعبين", nav_myprofile:"بروفايلي", nav_myprofile_sub:"معروضاتك وثروتك", sub_tickets:"الدعم الفني",
    tickets_title:"تذاكري", tickets_sub:"تذاكر الدعم اللي فتحتها — الرد يوصلك هنا وفي ديسكورد.",
    tickets_new:"فتح تذكرة", tickets_new_sub:"اختر النوع، اكتب موضوعك بوضوح، وأجب عن الأسئلة.",
    tickets_open_btn:"فتح تذكرة جديدة", tickets_empty:"ما عندك تذاكر بعد.", tickets_new_msgs:"رد جديد",
    tickets_type:"نوع التذكرة", tickets_title_f:"عنوان التذكرة", tickets_desc:"التفاصيل", tickets_desc_ph:"اشرح مشكلتك بالتفصيل…",
    tickets_send:"إرسال التذكرة", tickets_created:"انفتحت تذكرتك.", tickets_slow:"التذكرة تأخذ وقتاً أطول من المعتاد، حدّث الصفحة بعد شوي.",
    tickets_status_open:"مفتوحة", tickets_status_claimed:"قيد المعالجة", tickets_status_closed:"مغلقة",
    prio_low:"منخفضة", prio_normal:"عادية", prio_high:"مهمة", prio_urgent:"عاجلة",
    tickets_claim:"استلام", tickets_unclaim:"إلغاء الاستلام", tickets_set_prio:"تغيير الأولوية",
    tickets_close:"إغلاق التذكرة", tickets_reopen:"إعادة فتح", tickets_close_reason:"سبب الإغلاق", tickets_close_reason_ph:"سبب الإغلاق (اختياري)",
    tickets_reply:"إرسال", tickets_reply_ph:"اكتب ردك…", tickets_no_msgs:"لا توجد رسائل بعد.",
    tickets_closed_note:"التذكرة مغلقة. تقدر تعيد فتحها إذا احتجت.", tickets_rate:"تقييم الدعم", tickets_comment:"ملاحظة (اختياري)",
    tickets_rate_send:"إرسال التقييم", tickets_rated:"تم حفظ تقييمك، شكراً.", tickets_bad_rate:"اختر من ١ إلى ٥.", tickets_empty_msg:"اكتب رسالة أولاً.",
    tickets_need_title:"العنوان قصير جداً.", tickets_need_desc:"الوصف قصير جداً.", tickets_need_answer:"أكمل الأسئلة المطلوبة.",
    tickets_too_many:"وصلت الحد الأقصى للتذاكر المفتوحة.", tickets_dup:"عندك تذكرة مفتوحة من نفس النوع.",
    tickets_cooldown:"انتظر قليلاً قبل فتح تذكرة جديدة.", tickets_no_guild:"التذاكر تحتاج سيرفراً محدداً من لوحة الأدمن.", tickets_no_types:"ما فيه أنواع تذاكر معرّفة بعد.",
    tickets_claimed_by:"المسؤول", tickets_no_channel:"بدون قناة ديسكورد", tickets_limits:"الحد {n} تذاكر مفتوحة، وبين كل تذكرة وأخرى {c} ثانية.",
    tickets_admin:"التذاكر", tickets_admin_nav:"إدارة التذاكر", tickets_admin_sub:"تذاكر المستخدمين مع الفلترة والإعدادات.",
    tickets_open_from_discord:"التذاكر تُفتح من اللوحة في ديسكورد، وهنا تتابعها وترد عليها.",
    tickets_all_types:"كل الأنواع", tickets_pick_one:"اختر تذكرة من القائمة لعرض المحادثة.",
    tk_stat_total:"إجمالي التذاكر", tk_stat_reply:"متوسط أول رد", tk_stat_close:"متوسط الإغلاق", tk_stat_rating:"متوسط التقييم",
    nav_control:"التحكم", sub_control:"الرتب والإمبدات",
    ctl_title_page:"التحكم بالسيرفر", ctl_sub:"رتب تلقائية للأعضاء والبوتات، وإمبدات الترحيب والمغادرة، وإرسال إمبد.",
    ctl_roles:"الرتب التلقائية", ctl_role_member:"رتبة الأعضاء الجدد", ctl_role_bot:"رتبة البوتات الجديدة", ctl_no_role:"بدون رتبة",
    ctl_bots_too:"تطبيق رتبة الأعضاء على البوتات أيضاً", ctl_welcome:"إمبد الترحيب", ctl_leave:"إمبد المغادرة",
    ctl_enabled:"مفعّل", ctl_channel:"القناة", ctl_no_channel:"اختر قناة", ctl_title:"العنوان", ctl_desc:"الوصف",
    ctl_color:"اللون", ctl_image:"الصورة (رابط)", ctl_thumb:"أيقونة صغيرة (رابط)", ctl_footer:"التذييل",
    ctl_joined:"عضو جديد في {server}", ctl_send:"إرسال إمبد الآن", ctl_send_now:"إرسال", ctl_sent:"تم الإرسال.",
    ctl_need_content:"اكتب عنواناً أو وصفاً.",
    nav_cmds:"تعديل الأوامر", sub_cmds:"الأسماء والبريفكس",
    cmds_settings:"إعدادات الأوامر", cmds_update:"تحديث", cmds_search:"ابحث عن أمر…",
    nav_embed:"إرسال إمبد", sub_embed:"إمبدات جاهزة",
    legal_terms:"شروط الخدمة", legal_privacy:"سياسة الخصوصية", legal_refund:"سياسة الاسترداد", legal_changelog:"سجل التحديثات",
    legal_updated:"آخر تحديث: ١٧ ديسمبر ٢٠٢٦", legal_todo:"بيانات التواصل والمشغّل",
    add_bot:"أضف البوت", shots_title:"شوف البوت وهو شغال", shots_sub:"لقطات توضّح شكل رسائل البوت داخل ديسكورد. البيانات فيها تجريبية: تذكرة وأسماء وأرقام وهمية، مو سجلات ناس حقيقيين.",
    shots_panel:"لوحة التذاكر كما تظهر في السيرفر", shots_ticket:"تذكرة تجريبية: استلام، إغلاق، وتقييم ٥ نجوم", shots_top:"أمر /top بنتائج تجريبية",
    docs_title:"توثيق الأوامر", docs_sub:"كل أوامر البوت بشرحها، مبنية من بيانات البوت نفسها.",
    docs_note:"الأوامر كلها سلاش (/). أي أمر يقبل بريفكس نصي إذا فعّلته من «تعديل الأوامر». الخيارات بعلامة ? اختيارية.",
    cmp_title:"مقارنة: مجاني وبريميوم", cmp_sub:"الفرق بين الحساب المجاني والبريميوم، من إعدادات البوت الفعلية.",
    cmp_free:"مجاني", cmp_prem:"بريميوم", cmp_tax:"ضريبة التحويل", cmp_xp:"الخبرة", cmp_xp_free:"عادية", cmp_xp_prem:"ضعف الخبرة",
    cmp_rep:"أمر /give-rep", cmp_tempch:"قنوات مؤقتة", cmp_temprank:"رتب مؤقتة", cmp_roles:"قوائم الرتب", cmp_support:"الدعم",
    cmp_basic:"عادي", cmp_prio:"أولوية", cmp_yes:"متاح", cmp_no:"غير متاح", cmp_cta:"شوف باقات البريميوم",
    log_sub:"كل ما نُشر في الموقع والبوت.",
    top_tab_diamonds:"الدايموند", top_tab_rep:"الريب", top_tab_premium:"أيام البريميوم", top_days:"يوم",
    top_empty_diamonds:"ما فيه أحد عنده دايموند بعد.", top_empty_rep:"ما أحد أخذ Rep بعد.", top_empty_premium:"ما فيه أحد عنده بريميوم نشط الآن.",
    top_tab_xp:"الخبرة", top_empty_xp:"ما أحد جمع خبرة بعد.",
    nav_mod:"الحماية والإشراف", sub_mod:"أوتومود وسجل حالات",
    nav_feat:"المميزات", sub_feat:"٦ مميزات",
    feat_sub:"ستار بورد، اقتراحات، دعوات، عدّاد أعضاء، واستمارات — كلها من هنا.",
    mod_save:"توفير",
    mod_sub:"أوتومود، حماية غزو، سجلات، وسجل حالات لكل سيرفر.",
    nav_ranks:"سلّم الرتب", sub_ranks:"Rep والمزايا", nav_shop:"متجر التحسينات", sub_shop:"اصرف خبرتك", nav_analytics:"التحليلات", sub_analytics:"أرقام السيرفر", nav_coupons:"الكوبونات", sub_coupons:"أكواد خصم",
    pf_level:"المستوى", pf_rep:"Rep", pf_notier:"بدون رتبة", pf_nobadge:"ما فيه شارات بعد",
    pf_xpbar:"شريط الخبرة", pf_tierbar:"التقدّم للرتبة الجاية", pf_next:"الرتبة الجاية:", pf_left:"باقي",
    pf_rank_dia:"مركزك في الدايموند", pf_rank_rep:"مركزك في الـRep", pf_rank_xp:"مركزك في الخبرة",
    pf_tickets:"التذاكر", pf_rated:"تقييم", pf_norat:"ما فيه تقييم",
    pf_season:"موسم", pf_season_rep:"Rep هذا الموسم", pf_season_ends:"ينتهي", pf_share:"انسخ رابط الملف", pf_copied:"تم نسخ الرابط",
    rk_title:"سلّم الرتب", rk_sub:"كل رتبة تجيبها بالـRep، ومزاياها مطبقة فعلياً في البوت.",
    rk_have:"واصلتها", rk_progress:"تقدّمك",
    rk_p1a:"لون اسمك يتغيّر في السيرفر", rk_p1b:"أولوية في التذاكر (تذكرتك تفتح بأولوية مهمة)",
    rk_p2a:"إيمبد مخصص في تذاكرك", rk_p2b:"توقيع باسمك يظهر في تذييل تذاكرك",
    rk_p3a:"تذاكر مفتوحة أكثر (+٢)", rk_p3b:"دخول قناة السفراء",
    rk_p4a:"رتبة دائمة + شعار جنب اسمك", rk_p4b:"ميزات جديدة توصلك قبل الناس",
    sh_title:"متجر التحسينات", sh_sub:"اصرف خبرتك على تحسينات لها مدة واضحة.",
    sh_balance:"خبرتك القابلة للصرف", sh_coupon:"عندك قسيمة خصم فعّالة:", sh_login:"سجّل دخولك عشان تشتري وتشوف ممتلكاتك.",
    sh_mine:"ممتلكاتي", sh_none:"ما عندك تحسينات فعّالة الآن.", sh_buy:"اشترِ", sh_need:"خبرتك ما تكفي",
    sh_active:"فعّال", sh_days:"المدة:", sh_once:"مرة وحدة", sh_bought:"تم الشراء وفُعّل التحسين.", sh_bought_item:"تم تفعيل: {n}", sh_coupon_item:"قسيمة خصم البريميوم", sh_fail:"ما قدرنا نكمل الشراء. جرّب بعد شوي.",
    hm_progress:"تقدّمك", hm_level:"المستوى", hm_rep:"Rep", hm_next:"لرتبة", hm_shop:"متجر التحسينات", hm_ranks:"سلّم الرتب", pf_open:"افتح ملفي",
    ctl_vars:"المتغيرات المتاحة", ctl_vars_hint:"اكتب أي متغير داخل العنوان أو الوصف أو التذييل وينستبدل تلقائياً وقت الإرسال.",
    emb_title:"إرسال إمبد", emb_sub:"أنشئ إمبدات جاهزة وأرسلها متى شئت، بدون ما تلمس إعدادات الترحيب.",
    emb_new:"إمبد جديد", emb_name:"اسم الإمبد (لك فقط)", emb_name_ph:"مثال: إعلان", emb_save_new:"حفظ الإمبد",
    emb_saved:"الإمبدات المحفوظة", emb_none:"ما فيه إمبدات محفوظة بعد.", emb_delete:"حذف", emb_channel:"القناة",
    cmds_title:"تعديل الأوامر", guild_target_short:"يُحفظ على", guild_target_choose:"السيرفر المستهدف", guild_target_switched:"تم التبديل إلى", cmds_state_saving:"جارٍ الحفظ على", cmds_state_saved:"تم الحفظ على", cmds_state_failed:"فشل الحفظ", cmds_state_pending:"في الانتظار — البوت ما نفّذ الطلب بعد", cmds_sub:"عدّل النسخة النصية لأي أمر: كلمة أو اختصار تحت بريفكس واحد. أوامر السلاش تبقى كما هي.",
    cmds_prefix_title:"البريفكس الموحّد", cmds_prefix:"بريفكس كل الاختصارات", cmds_how_body:"اختر بريفكس واحد (مثل !). بعدها أي أمر تكتبه بكلمته أو باختصاره يعمل في الشات: !ban @user. اللي تكتبه في خانة الكلمة يخص النسخة النصية فقط، وأمر السلاش يبقى /ban. «بدون بريفكس» يجعل الأمر النصي يعمل بكلمته فقط. اترك البريفكس فارغاً لإيقاف النسخة النصية كلها.",
    cmds_count:"عدد الأوامر", cmds_empty:"لا توجد أوامر بعد. انتظر مزامنة البوت.",
    cmd_word:"كلمة النسخة النصية", cmd_noprefix:"بدون بريفكس", cmd_enabled:"مفعّل", cmd_disabled:"معطّل",
    cmds_slash_untouched:"أوامر السلاش ما تتغيّر أبداً — تبقى /ban مثلاً. اللي تكتبه هنا يخص النسخة النصية فقط (مثال: !ban).",
    cmds_enabled_hint:"كل الأوامر مفعّلة افتراضياً. أزل العلامة عن «مفعّل» إذا بغيت تعطّل أمر.",
    cmds_no_slash:"السلاش / ما ينفع بريفكس — أوامر السلاش تشتغل بدون بريفكس أصلاً. اختر بريفكس ثاني مثل ! أو $ أو .",
    cmds_no_slash_word:"كلمة الأمر ما تحتوي / — أوامر السلاش تُكتب بدون بريفكس. اكتب الكلمة أو الاختصار فقط.",
    tickets_all_status:"الكل", tickets_search:"بحث", tickets_deleted:"محذوفة", tickets_delete:"حذف", tickets_delete_confirm:"حذف التذكرة نهائياً؟ السجل يبقى محفوظاً.",
    tickets_settings:"إعدادات التذاكر", tickets_types:"أنواع التذاكر", tickets_types_sub:"كل نوع له كاتجوري ورتبة وأسئلة خاصة.",
    tickets_guild_id:"سيرفر التذاكر (آي دي)", tickets_guild_hint:"آي دي السيرفر اللي تنفتح فيه القنوات",
    tickets_category_id:"الكاتجوري (آي دي)", tickets_staff_role:"رتبة الفريق (آي دي)", tickets_log_channel:"قناة السجل (آي دي)", tickets_optional_id:"اختياري",
    tickets_max_open:"حد التذاكر المفتوحة", tickets_cooldown_s:"الكولداون (ثانية)", tickets_autoclose_h:"إغلاق تلقائي (ساعة)",
    tickets_welcome:"رسالة الترحيب داخل التذكرة", tickets_quick_replies:"ردود جاهزة (سطر لكل رد: العنوان | النص)",
    tickets_quick_hint:"مثال: تحقق من الشراء | ارفع صورة الإيصال",
    tickets_add_type:"إضافة نوع", tickets_remove_type:"حذف النوع", tickets_type_name:"اسم النوع", tickets_default_prio:"الأولوية الافتراضية",
    tickets_questions:"الأسئلة", tickets_question:"نص السؤال", tickets_q_text:"نص", tickets_q_select:"قائمة",
    tickets_q_options:"خيارات مفصولة بفاصلة", tickets_q_required:"إلزامي", tickets_add_question:"إضافة سؤال",
    tickets_guild_required:"حدد سيرفر التذاكر أولاً.", tickets_back:"رجوع", tickets_staff_only:"هذا الإجراء للفريق فقط.",
    tickets_pick_server:"اختر سيرفراً أولاً من صفحة السيرفرات، وقناة التذكرة تنفتح فيه.",
    tickets_panel_channel:"قناة اللوحة (آي دي)", tickets_panel_mode:"طريقة الفتح", tickets_mode_buttons:"أزرار", tickets_mode_select:"قائمة منسدلة",
    tickets_panel_style:"شكل الرسالة", tickets_style_embed:"إمبد", tickets_style_plain:"رسالة عادية",
    tickets_panel_color:"لون الإمبد", tickets_panel_image:"صورة اللوحة (رابط)", tickets_panel_thumb:"أيقونة صغيرة (رابط)", tickets_panel_footer:"نص التذييل",
    tickets_guild_from_dash:"السيرفر المستخدم (من اختيارك في الداشبورد)", tickets_pick_server_short:"اختر سيرفراً من صفحة السيرفرات",
    tickets_guild_switch_warn:"تنبيه: الإعدادات الحالية على سيرفر آخر، والحفظ سينقل التذاكر إلى السيرفر المختار",
    tickets_no_category:"بدون كاتجوري (يُنشأ تلقائياً)", tickets_no_role:"بدون رتبة فريق", tickets_no_log:"بدون قناة سجل", tickets_no_panel_channel:"اختر قناة اللوحة",
    tickets_name_pattern:"نمط اسم القناة", tickets_blacklist:"بلاك ليست (آي دي كل واحد في سطر)",
    tickets_blacklist_hint:"الأعضاء الممنوعون من فتح التذاكر", tickets_type_welcome:"رسالة ترحيب خاصة بهذا النوع", tickets_type_welcome_ph:"اتركها فاضية لاستخدام الترحيب العام",
    tickets_panel_label:"نص الزر/الخيار", tickets_panel_label_ph:"مثال: دعم فني",
    tickets_panel_emoji:"أيقونة (إيموجي اختياري)", tickets_panel_optdesc:"وصف الخيار في القائمة", tickets_panel_optdesc_ph:"سطر قصير يوضح نوع الطلب",
    tickets_panel_title:"عنوان اللوحة", tickets_panel_desc:"وصف اللوحة", tickets_publish_panel:"نشر/تحديث اللوحة",
    tickets_panel_need_channel:"حدد قناة اللوحة أولاً.", tickets_panel_sent:"جاري نشر اللوحة…",
    tickets_transcript:"سجل التذكرة", tickets_transcript_sub:"نسخة كاملة من المحادثة محفوظة بعد الإغلاق.", tickets_view_transcript:"عرض السجل",
    dir:"rtl", lang:"العربية", other:"English",
    nav_home:"الرئيسية", nav_servers:"السيرفرات", nav_transfers:"آخر التحويلات", nav_top:"المتصدرون", nav_premium:"بريميوم PromoBot",
    sub_home:"لوحة حسابك", sub_servers:"سيرفراتك", sub_transfers:"تحويلاتك", sub_top:"أغنى اللاعبين", sub_premium:"باقات الاشتراك",
    login:"تسجيل الدخول بديسكورد", menu_profile:"ملفي", logout:"تسجيل الخروج",
    hero_title:"لوحة PromoBot", hero_sub:"سجّل بحساب ديسكورد لتشوف رصيدك، تدير سيرفراتك، وتشتري البريميوم.",
    welcome:"أهلاً", balance:"رصيدك من الدايموند", claim:"استلام المكافأة اليومية", claiming:"جاري الاستلام…",
    claimed:"تم الاستلام. الرصيد يتحدّث خلال ثوانٍ.", claim_err:"ما قدرنا نسجّل الطلب. جرّب بعد شوي.",
    premium_active:"بريميوم نشط", premium_off:"بدون بريميوم", premium_until:"ينتهي",
    stat_servers:"سيرفراتك", stat_servers_s:"سيرفر أنت فيه", stat_protect:"الحماية", stat_protect_s:"سيرفر عليه حماية", stat_unavail:"غير متاح مؤقتًا", stats_unavail_note:"الأرقام غير متاحة مؤقتًا — نعمل على استعادتها.",
    stat_bot:"حالة البوت", stat_bot_on:"متصل الآن", stat_bot_off:"غير متصل",
    servers_title:"سيرفراتك", servers_sub:"اختر سيرفراً لإدارته أو أضف البوت لسيرفر جديد.",
    tag_admin:"أدمن", tag_owner:"المالك", tag_member:"عضو", tag_bot:"البوت موجود", tag_nobot:"بدون البوت", tag_prot:"محمي",
    manage:"إدارة", invite:"إضافة البوت", needs_login:"نحتاج تسجيل دخول جديد لقراءة سيرفراتك.",
    relogin:"تسجيل الدخول مرة ثانية",
    server_back:"رجوع للسيرفرات", server_members:"الأعضاء", server_online:"متصل الآن", server_boosts:"البوستات",
    server_created:"أُنشئ في", server_owner:"المالك", server_status:"حالة البوت", server_you:"صلاحيتك",
    open_discord:"فتح في ديسكورد", discord_settings:"إعدادات السيرفر في ديسكورد",
    no_perm:"ما عندك صلاحية إدارة هذا السيرفر، فتقدر تشوف الحالة بس.",
    nav_server_menu:"أزرار السيرفر", gift_title:"إهداء بريميوم لحساب", gift_hint:"اكتب آيدي حساب ديسكورد", gift_search:"بحث",
    gift_q:"هل هذا هو الحساب الصحيح؟", gift_confirm:"تأكيد", gift_cancel:"إلغاء",
    gift_notfound:"ما لقيت حساب بهذا الآيدي", gift_badid:"الآيدي غير صحيح، لازم أرقام فقط",
    gift_pick:"اختر الخطة للإهداء", gift_warn:"الخصم من رصيدك أنت، والبريميوم يروح للحساب المحدد.",
    gift_final:"تأكيد الإهداء", support:"الدعم", gift_for:"إهداء إلى",
    premium_title:"بريميوم PromoBot", premium_sub:"نفس باقات أمر /buy-premium، بنفس السعر بالدايموند.",
    days:"يوم", per_day:"دايموند باليوم", best:"الأكثر توفيراً", save:"توفير {n}%", coupon_off:"خصم القسيمة {n}% · كان", c_coupon:"خصم القسيمة",
    your_balance:"رصيدك", current:"اشتراكك الحالي", until:"ينتهي في", not_subscribed:"ما عندك اشتراك نشط",
    buy:"شراء", buy_for:"شراء بـ {n}",
    confirm_title:"تأكيد الشراء", confirm_sub:"راجع التفاصيل قبل الخصم.",
    c_plan:"الخطة", c_price:"السعر", c_after:"رصيدك بعد الشراء", c_expiry:"ينتهي في", c_note:"ملاحظة",
    c_extend:"اشتراكك الحالي نشط، فالمدة الجديدة تُضاف عليه.",
    confirm:"تأكيد الشراء", cancel:"إلغاء",
    buying:"جاري التنفيذ…", bought:"تم تفعيل البريميوم.", buy_fail:"ما تم الشراء: {e}",
    insufficient:"رصيدك ما يكفي", pending:"طلبك قيد التنفيذ…",
    top_title:"أغنى 10", top_sub:"من قاعدة بيانات البوت نفسها.", diamonds:"دايموند",
    tr_title:"آخر التحويلات", tr_sub:"آخر ما أرسلته واستلمته.", tr_empty:"ما فيه تحويلات مسجّلة بعد.",
    tr_sent:"أرسلت إلى", tr_recv:"استلمت من", empty_servers:"ما لقينا سيرفرات لحسابك.",
    err_generic:"صار خطأ. جرّب مرة ثانية.", err_login:"انتهت الجلسة، سجّل دخول من جديد.",
    nav_manage:"إدارة البريميوم", manage_title:"إدارة اشتراكك", manage_sub:"تقدر تلغي الاشتراك وتسترد قيمة الأيام المتبقية.",
    days_left:"الأيام المتبقية", days_used:"الأيام المستهلكة", confirm_cancel:"تأكيد الإلغاء", refund_amount:"مبلغ الاسترداد", cancel_sub:"إلغاء الاشتراك والاسترداد",
    confirm_refund_title:"تأكيد إلغاء البريميوم", confirm_refund_sub:"راجع المبلغ قبل التأكيد.",
    refunded:"تم إلغاء الاشتراك وردّ الدايموند.", refund_none:"ما فيه اشتراك نشط حالياً.",
    after_refund:"رصيدك بعد الاسترداد", refund_pending:"جاري تنفيذ الاسترداد…",
    prot_setup:"الحماية", prot_title:"الحماية", prot_locked:"الحماية من مميزات البريميوم",
    prot_locked_sub:"قناة الفخ ترصد أي مخرب وتحذف رسالته وتطبق العقوبة فوراً. الميزة لمشتركي بريميوم فقط.",
    prot_locked_cta:"شوف باقات البريميوم", prot_state:"حالة الحماية في هذا السيرفر", prot_on:"مفعّلة", prot_off:"غير مفعّلة",
    prot_how:"كل خيار هنا يُحفظ في قاعدة البوت مباشرة.",
    ah_title:"Anti Hacks — قناة الفخ", ah_channel:"القناة الفخ", ah_action:"العقوبة", ah_role:"رتبة تُعاقب فقط (اختياري)",
    ah_timeout:"مدة التايم اوت (دقائق)", ah_enable:"تفعيل", ah_disable:"إيقاف", ah_on:"مفعّل", ah_off:"متوقف",
    ab_title:"الحماية من الباند", ab_limit:"الحد اليومي لكل شخص", ab_on:"مفعّل", ab_off:"متوقف",
    bots_title:"الحماية من إضافة البوتات", roles_title:"الحماية من حذف الرتب", rooms_title:"الحماية من حذف الرومات",
    log_title:"Log الحماية", log_channel:"قناة السجلات", log_none:"بدون قناة",
    nav_redeem:"استرداد كود", sub_redeem:"أكوادك", nav_admin:"أدمن", sub_admin:"لوحة التحكم",
    nav_forms:"الاستمارات", sub_forms:"الاستمارات والردود",
    forms_all:"الاستمارات", forms_qs:"الأسئلة", forms_tpl:"القوالب", forms_cond:"الشروط", forms_resp:"الردود", forms_exp:"التصدير",
    nav_store:"متجر", sub_store:"المنتجات", store_all:"المتجر", store_purchases:"مشترياتي", store_my:"منتجاتي", store_apply:"طلب بائع",
    store_title:"المتجر", store_sub:"منتجات معروضة من بائعين معتمدين. المنتج يختفي أول ما ينشرى.",
    store_empty:"ما فيه منتجات معروضة حالياً.", store_seller:"البائع", store_tax:"الضريبة",
    store_tax_inc:"السعر شامل الضريبة", store_tax_exc:"الضريبة تُضاف على السعر",
    store_buy:"شراء", store_bought:"تم الشراء، المنتج صار في مشترياتك.",
    store_purchases_sub:"كل منتج شريته مع محتواه وبيانات التواصل.", store_no_purchases:"ما شريت شي بعد.",
    store_my_sub:"أضف منتجاتك وتابع مبيعاتك.", store_need_approved:"لازم تكون بائع معتمد عشان تضيف منتجات.",
    store_add_product:"إضافة منتج", store_name:"اسم المنتج", store_desc:"وصف قصير", store_price:"السعر بالدايموند",
    store_contact:"طريقة التواصل", store_content:"محتوى كل وحدة (يظهر للمشتري بعد الشراء)", store_tax_included:"السعر شامل الضريبة (أستلم صافي السعر)",
    store_add:"إضافة المنتج", store_remove:"إزالة", store_quantity:"الكمية", store_left:"متوفر", store_contact_seller:"تواصل مع البائع", store_available:"معروض", store_sold:"مُباع", store_removed:"مسحوب",
    store_no_products:"ما أضفت منتجات بعد.", store_need_name:"اكتب اسم المنتج.", store_need_price:"حدّد سعراً أكبر من صفر.", store_need_content:"املأ محتوى كل وحدة (كل مشتري ياخذ وحدة).", store_need_qty:"حدّد كمية أكبر من صفر.", store_unit_ph:"محتوى الوحدة {n}", store_apply_sub:"تصير بائعًا معتمدًا بأي طريق: ١٠ Rep أو ثلاث دلائل ثقة. نراجع الطلب ونعتمدك.",
    store_pending:"طلبك قيد المراجعة", store_pending_sub:"بنراجع الدلائل ونرد عليك.",
    store_approved:"أنت بائع معتمد.", store_rejected:"طلبك السابق انرفض، تقدر ترفع دلائل جديدة.",
    store_proofs_sub:"ارفع من ٣ إلى ٥ صور (لقطات تعاملات، سمعة، إثباتات).", store_choose_imgs:"اختيار الصور",
    store_send_request:"إرسال الطلب", store_need_three:"لازم ٣ صور على الأقل.", store_request_sent:"تم إرسال الطلب للمراجعة.",
    admin_store:"المتجر", admin_tax:"الضريبة", admin_tax_premium:"ضريبة البريميوم", admin_approve:"اعتماد", admin_reject:"رفض", admin_no_sellers:"ما فيه طلبات بائعين.",
    admin_assign_seller:"تعيين بائع", admin_unset_seller:"إزالة الصفة", admin_no_approved:"ما فيه بائعين معتمدين.",
    redeem_title:"استرداد كود", redeem_sub:"اكتب الكود وبتحصل مكافأتك فوراً.",
    redeem_code:"الكود", redeem_ph:"اكتب الكود هنا", redeem_btn:"استرداد",
    redeem_ok_coins:"تم الاسترداد: +{n} دايموند في رصيدك.", redeem_ok_premium:"تم الاسترداد: بريميوم {d} يوم.",
    redeem_e_notfound:"الكود غير موجود.", redeem_e_expired:"انتهت صلاحية الكود.", redeem_e_claimed:"استرددت هذا الكود من قبل.", redeem_e_used:"انتهى عدد استخدامات الكود.",
    redeem_slow:"الطلب ما خلص بعد، جرّب تحديث الصفحة بعد شوي.",
    mail_title:"رسائلك", mail_sub:"الرسائل المرسلة لك من الإدارة.", mail_none:"ما فيه رسائل حالياً.", mail_until:"تنتهي",
    close:"إغلاق", saving:"جاري الحفظ…",
    admin_title:"لوحة الأدمن", admin_sub:"أوامر السبورت صارت من هنا.", admin_denied:"هذه الصفحة لمالك البوت فقط.",
    admin_codes:"الأكواد", admin_code:"الكود", admin_uses:"عدد الاستخدامات", admin_reward:"نوع المكافأة",
    admin_amount:"عدد الدايموند", admin_duration:"مدة البريميوم", admin_expiry:"مدة الصلاحية (اختياري)",
    admin_add_code:"إضافة الكود", admin_no_codes:"ما فيه أكواد بعد.", admin_forever:"دائم",
    admin_xp:"نقاط الخبرة", admin_xp_sub:"أعطِ أو اسحب خبرة بأي آيدي، حتى لو العضو مو في السيرفر. يتسجل في سجل الأدمن.", admin_xp_amount:"الكمية (+ أو -)", admin_xp_reason:"السبب (اختياري)", admin_xp_give:"تنفيذ", admin_xp_badid:"آيدي غير صحيح — لازم أرقام فقط (17–20 رقم).", admin_xp_badamount:"اكتب كمية غير صفرية.",
    admin_premium:"البريميوم", admin_user_id:"آيدي الحساب", admin_guild_id:"آيدي السيرفر", admin_days:"عدد الأيام",
    admin_grant:"منح / تعديل", admin_remove:"إزالة",
    admin_mail:"إرسال بريد", admin_target:"المستلمون", admin_t_user:"مستخدم معين", admin_t_bot:"كل مستخدمي البوت", admin_t_server:"أعضاء سيرفر",
    admin_message:"نص الرسالة", admin_send:"إرسال", admin_jobs:"آخر العمليات",
    save_btn:"حفظ", saved:"تم الحفظ، يتطبّق خلال ثوانٍ.", on:"تشغيل", off:"إيقاف", choose:"اختر", optional:"اختياري",
    no_bot_guild:"البوت مو موجود في هذا السيرفر، أضفه أولاً.", pick_server:"اختر سيرفراً من صفحة السيرفرات أولاً.", server_label:"السيرفر", pick_from_servers:"اختر السيرفر من صفحة «السيرفرات» واضغط «إدارة»، أو اضغط الزر تحت.",
    daily_next:"المكافأة القادمة بعد", daily_ready:"المكافأة جاهزة", invite_bot:"أضف البوت لديسكورد",
    land_sub:"بوت إدارة وحماية لسيرفرك: حماية تلقائية، دايموند يومي، تحويلات، وبريميوم بمزايا إضافية.",
    land_servers:"سيرفر", land_premium:"مشترك بريميوم", land_protect:"سيرفر محمي",    land_badge:"بوت عربي متكامل لإدارة وحماية السيرفرات",
    land_cmds:"أمر سلاش", land_premium_short:"سيرفر بريميوم",
    land_members:"عضو",
    land_top_sub:"أكبر السيرفرات اللي تستخدم PromoBot الآن.",
    land_feat_title:"كل اللي يحتاجه سيرفرك", land_feat_sub:"تذاكر، حماية، اقتصاد، قيف أواي واقتراحات، مع لوحة تحكم كاملة من الموقع.",    f_more:"التفاصيل", f_example:"مثال", f_close:"إغلاق",
    f_tickets_long:"الأعضاء يفتحون تذكرة من زر، يختارون نوعها ويجاوبون على أسئلتها، وتنفتح قناة خاصة بينهم وبين الفريق. تستلمها، تغيّر أولويتها، ترد من الموقع أو ديسكورد، وتنغلق مع تقييم.",
    f_tickets_ex:"عضو يفتح تذكرة «شراء»، الفريق يستلمها ويقفلها، والتقييم يوصل للوحة.",
    f_prot_long:"قناة فخ ترصد أول من يخرّب، وحماية من الغزو الجماعي: أي حساب جديد أو سبام يتعاقب تلقائياً قبل ما يوصل للسيرفر.",
    f_prot_ex:"حساب جديد يرسل ٥ روابط في ١٠ ثواني، ينطرد تلقائياً وتتسجل الحالة.",
    f_mod_long:"أوامر إشراف كاملة: تحذير، تايم أوت، طرد، حظر، مع سجل حالات لكل عضو وسجل تدقيق يوضح من فعل ماذا ومتى.",
    f_mod_ex:"أمر التحذير يسجّل حالة برقم وسبب ووقت، وتقدر ترجع لها من لوحة الحالات.",
    f_econ_long:"دايموند يومي تجمعه من الموقع أو ديسكورد، تحويلات بين الأعضاء، خبرة ومستويات، ومتجر تحسينات تصرف فيه خبرتك.",
    f_econ_ex:"عضو يجمع ٩٠ دايموند، يحوّل ٣٠ لصديقه، ويشتري تحسيناً من المتجر.",
    f_give_long:"تنشئ صندوق جائزة بمدة تحددها وعدد فائزين تحدده، الأعضاء يدخلون بزر، وأول من يضغط يفوز، والزر ينقفل بعد الإعلان.",
    f_give_ex:"صندوق بجائزة واحدة و٦٠ ثانية: الإعلان عن الفائز تلقائياً بعد دقيقة.",
    f_sugg_long:"العضو يرسل اقتراحاً، فينزل بتصويت موافق وغير موافق، والنتيجة تتحدث مباشرة، والفريق يقرر من لوحة الاقتراحات.",
    f_sugg_ex:"اقتراح «قناة تصميم» يجمع ١٢ موافق و٣ غير موافق.",
    f_prem_long:"مزايا فوق المجاني: رتب مؤقتة، أولوية في التذاكر، خبرة مضاعفة، وقوائم رتب، تُدار من الموقع بالدايموند.",
    f_prem_ex:"سيرفر يفعّل بريميوم ٣٠ يوماً، فتنفتح له مزايا إضافية في كل الأوامر.",
    f_dash_long:"كل شي تقدر تديره من الموقع: الرتب التلقائية، إمبدات الترحيب، الأوامر وبريفكساتها، التذاكر، والتحليلات، بلوحة عربية كاملة.",
    f_dash_ex:"تفتح التحليلات وتشوف نمو الأعضاء والرسائل خلال الأسبوع.",
    f_go_tickets:"لوحة التذاكر", f_go_mod:"سجل الحالات", f_go_prot:"صفحة الحماية", f_go_econ:"متجر التحسينات",
    f_go_invite:"أضف البوت", f_go_prem:"باقات البريميوم", f_go_dash:"لوحة التحكم",
    mock_support:"الدعم الفني", mock_open_ticket:"فتح تذكرة", mock_ticket_new:"تذكرة جديدة", mock_claimed:"استلمها الفريق",
    mock_trap:"رصد مخرب في قناة الفخ", mock_kick:"طرد تلقائي", mock_ban:"حظر تلقائي",
    mock_warn:"تحذير: روابط", mock_timeout:"تايم أوت: سبام",
    mock_diamonds:"دايموند", mock_daily:"مكافأة اليومية",
    mock_winner:"الفائز", mock_active:"نشط", mock_prem_until:"ينتهي ٣٠ يناير",
    mock_perk1:"رتب مؤقتة", mock_perk2:"تذاكر بأولوية", mock_dash:"أرقام السيرفر لحظياً",

    f_tickets_t:"تذاكر الدعم", f_tickets_s:"لوحة تذاكر بأزرار وأسئلة وأولوية، وتتابعها من الموقع وديسكورد.",
    f_mod_t:"إشراف وأوتومود", f_mod_s:"عقوبات تلقائية، سجلات حالات، وسجل تدقيق لكل إجراء.",
    f_econ_t:"اقتصاد ودايموند", f_econ_s:"دايموند يومي، تحويلات بين الأعضاء، خبرة ومستويات ومتجر تحسينات.",
    f_give_t:"قيف أواي", f_give_s:"صندوق بجائزة ووقت محدد، والفائزون أول من يضغط الزر.",
    f_sugg_t:"اقتراحات", f_sugg_s:"اقتراحات الأعضاء بتصويت موافق وغير موافق داخل ديسكورد.",
    f_dash_t:"لوحة تحكم عربية", f_dash_s:"تحكم بالرتب والإمبدات والأوامر والتحليلات كلها من الموقع.",

    feat:"مميزات البوت", feat_prot_title:"حماية تلقائية", feat_prot_sub:"قناة فخ ترصد المخربين وتطبق العقوبة فوراً.",
    feat_prem_title:"بريميوم", feat_prem_sub:"مزايا إضافية واشتراك بالدايموند من الموقع.",
    feat_daily_title:"دايموند يومي", feat_daily_sub:"استلام من الموقع أو من الأمر، بنفس الرصيد.",
    feat_top_title:"متصدرون وتحويلات", feat_top_sub:"ترتيب أغنى الأعضاء وسجل تحويلاتك.",
    top_servers:"أشهر السيرفرات", members:"عضو", open:"دخول الموقع",
    loading:"جاري التحميل…", lang_switch:"English", foot:"الرصيد نفسه اللي يطلع لك في ديسكورد.",
    close:"إغلاق"
  },
  en: {

    nav_tickets:"Tickets", nav_more:"More", nav_more_sub:"Everything else", nav_projects:"Projects", nav_projects_sub:"Daily diamond income", nav_invest:"Investments", nav_invest_sub:"Shares in players\u2019 projects", nav_myprofile:"My profile", nav_myprofile_sub:"Your items and wealth", sub_tickets:"Support",
    nav_mod:"Moderation", sub_mod:"Automod and cases",
    nav_feat:"Features", sub_feat:"6 features",
    feat_sub:"Starboard, suggestions, invites, member counter and applications.",
    mod_save:"Save",
    mod_sub:"Automod, anti-raid, server logs and a case log per server.",
    tickets_title:"My tickets", tickets_sub:"Support tickets you opened — replies arrive here and in Discord.",
    tickets_new:"Open a ticket", tickets_new_sub:"Pick a type, describe the issue, and answer the questions.",
    tickets_open_btn:"Open a new ticket", tickets_empty:"No tickets yet.", tickets_new_msgs:"new replies",
    tickets_type:"Ticket type", tickets_title_f:"Ticket title", tickets_desc:"Details", tickets_desc_ph:"Describe the issue in detail…",
    tickets_send:"Send ticket", tickets_created:"Your ticket is open.", tickets_slow:"This is taking longer than usual, refresh in a moment.",
    tickets_status_open:"Open", tickets_status_claimed:"In progress", tickets_status_closed:"Closed",
    prio_low:"Low", prio_normal:"Normal", prio_high:"High", prio_urgent:"Urgent",
    tickets_claim:"Claim", tickets_unclaim:"Unclaim", tickets_set_prio:"Set priority",
    tickets_close:"Close ticket", tickets_reopen:"Reopen", tickets_close_reason:"Close reason", tickets_close_reason_ph:"Close reason (optional)",
    tickets_reply:"Send", tickets_reply_ph:"Write your reply…", tickets_no_msgs:"No messages yet.",
    tickets_closed_note:"This ticket is closed. You can reopen it if needed.", tickets_rate:"Rate support", tickets_comment:"Note (optional)",
    tickets_rate_send:"Send rating", tickets_rated:"Rating saved, thanks.", tickets_bad_rate:"Pick 1 to 5.", tickets_empty_msg:"Write a message first.",
    tickets_need_title:"Title is too short.", tickets_need_desc:"Description is too short.", tickets_need_answer:"Complete the required questions.",
    tickets_too_many:"You reached the open-ticket limit.", tickets_dup:"You already have an open ticket of this type.",
    tickets_cooldown:"Wait a moment before opening another ticket.", tickets_no_guild:"Tickets need a server set in the admin panel.", tickets_no_types:"No ticket types defined yet.",
    tickets_claimed_by:"Handler", tickets_no_channel:"No Discord channel", tickets_limits:"Limit {n} open tickets, {c}s between tickets.",
    tickets_admin:"Tickets", tickets_admin_nav:"Manage tickets", tickets_admin_sub:"Every user ticket with filters and settings.",
    tickets_open_from_discord:"Tickets open from the panel in Discord; here you follow and reply to them.",
    tickets_all_types:"All types", tickets_pick_one:"Pick a ticket from the list to see the conversation.",
    tk_stat_total:"Total tickets", tk_stat_reply:"Avg first reply", tk_stat_close:"Avg close time", tk_stat_rating:"Avg rating",
    nav_control:"Controls", sub_control:"Roles and embeds",
    ctl_title_page:"Server controls", ctl_sub:"Auto roles for members and bots, welcome/leave embeds, and sending embeds.",
    ctl_roles:"Auto roles", ctl_role_member:"New member role", ctl_role_bot:"New bot role", ctl_no_role:"No role",
    ctl_bots_too:"Apply the member role to bots too", ctl_welcome:"Welcome embed", ctl_leave:"Leave embed",
    ctl_enabled:"Enabled", ctl_channel:"Channel", ctl_no_channel:"Pick a channel", ctl_title:"Title", ctl_desc:"Description",
    ctl_color:"Color", ctl_image:"Image (URL)", ctl_thumb:"Small icon (URL)", ctl_footer:"Footer",
    ctl_joined:"New member in {server}", ctl_send:"Send an embed now", ctl_send_now:"Send", ctl_sent:"Sent.",
    ctl_need_content:"Write a title or a description.",
    nav_cmds:"Edit commands", sub_cmds:"Names and prefixes",
    cmds_settings:"Command settings", cmds_update:"Update", cmds_search:"Search a command…",
    nav_embed:"Send embed", sub_embed:"Ready embeds",
    legal_terms:"Terms of Service", legal_privacy:"Privacy Policy", legal_refund:"Refund policy", legal_changelog:"Changelog",
    legal_updated:"Last updated: 17 December 2026", legal_todo:"Operator and contact details",
    add_bot:"Add bot", shots_title:"See the bot in action", shots_sub:"Shots showing how the bot's messages look in Discord. The data is sample data: a made-up ticket, names and numbers, not real people's records.",
    shots_panel:"The ticket panel as it appears in the server", shots_ticket:"A sample ticket: claimed, closed, rated 5 stars", shots_top:"/top with sample results",
    docs_title:"Command docs", docs_sub:"Every bot command with its description, built from the bot's own data.",
    docs_note:"All commands are slash (/). Any command also takes a text prefix if you enable it in the command editor. Options marked ? are optional.",
    cmp_title:"Free vs Premium", cmp_sub:"The difference between a free account and premium, from the bot's actual settings.",
    cmp_free:"Free", cmp_prem:"Premium", cmp_tax:"Transfer tax", cmp_xp:"XP", cmp_xp_free:"Normal", cmp_xp_prem:"Double XP",
    cmp_rep:"/give-rep", cmp_tempch:"Temporary channels", cmp_temprank:"Temporary roles", cmp_roles:"Role menus", cmp_support:"Support",
    cmp_basic:"Standard", cmp_prio:"Priority", cmp_yes:"Yes", cmp_no:"No", cmp_cta:"See premium plans",
    log_sub:"Everything shipped on the site and the bot.",
    top_tab_diamonds:"Diamonds", top_tab_rep:"Rep", top_tab_premium:"Premium days", top_days:"days",
    top_tab_xp:"XP", top_empty_xp:"Nobody has earned XP yet.",
    nav_ranks:"Rep ranks", sub_ranks:"Rep and perks", nav_shop:"Upgrade shop", sub_shop:"Spend your XP", nav_analytics:"Analytics", sub_analytics:"Server numbers", nav_coupons:"Coupons", sub_coupons:"Discount codes",
    pf_level:"Level", pf_rep:"Rep", pf_notier:"No rank yet", pf_nobadge:"No badges yet",
    pf_xpbar:"XP bar", pf_tierbar:"Progress to next rank", pf_next:"Next rank:", pf_left:"left",
    pf_rank_dia:"Diamonds rank", pf_rank_rep:"Rep rank", pf_rank_xp:"XP rank",
    pf_tickets:"Tickets", pf_rated:"rated", pf_norat:"No ratings",
    pf_season:"Season", pf_season_rep:"Rep this season", pf_season_ends:"ends", pf_share:"Copy profile link", pf_copied:"Link copied",
    rk_title:"Rep ranks", rk_sub:"Each rank is earned with Rep, and its perks are actually applied by the bot.",
    rk_have:"reached", rk_progress:"Your progress",
    rk_p1a:"Your name colour changes in the server", rk_p1b:"Ticket priority (your tickets open as important)",
    rk_p2a:"Custom embed in your tickets", rk_p2b:"A signature with your name in your ticket footer",
    rk_p3a:"More open tickets (+2)", rk_p3b:"Access to the ambassadors channel",
    rk_p4a:"Permanent role + badge next to your name", rk_p4b:"New features before everyone else",
    sh_title:"Upgrade shop", sh_sub:"Spend your XP on upgrades with a clear duration.",
    sh_balance:"Spendable XP", sh_coupon:"Active discount coupon:", sh_login:"Sign in to buy and see your items.",
    sh_mine:"My items", sh_none:"You have no active upgrades yet.", sh_buy:"Buy", sh_need:"Not enough XP",
    sh_active:"Active", sh_days:"Duration:", sh_once:"One time", sh_bought:"Purchased and activated.", sh_bought_item:"Activated: {n}", sh_coupon_item:"Premium discount coupon", sh_fail:"Could not complete the purchase. Try again shortly.",
    hm_progress:"Your progress", hm_level:"Level", hm_rep:"Rep", hm_next:"to", hm_shop:"Upgrade shop", hm_ranks:"Rep ranks", pf_open:"Open my profile",
    top_empty_diamonds:"Nobody has diamonds yet.", top_empty_rep:"Nobody has Rep yet.", top_empty_premium:"Nobody has active premium right now.",
    ctl_vars:"Available variables", ctl_vars_hint:"Put any variable in the title, description or footer and it is filled in when sent.",
    emb_title:"Send embed", emb_sub:"Build ready embeds and send them any time, without touching the welcome settings.",
    emb_new:"New embed", emb_name:"Embed name (for you)", emb_name_ph:"e.g. Announcement", emb_save_new:"Save embed",
    emb_saved:"Saved embeds", emb_none:"No saved embeds yet.", emb_delete:"Delete", emb_channel:"Channel",
    cmds_title:"Edit commands", guild_target_short:"Saving to", guild_target_choose:"Target server", guild_target_switched:"Switched to", cmds_state_saving:"Saving to", cmds_state_saved:"Saved to", cmds_state_failed:"Save failed", cmds_state_pending:"Queued — the bot has not applied it yet", cmds_sub:"Edit the text version of any command: a word or shortcut under one prefix. Slash commands stay as they are.",
    cmds_prefix_title:"One shared prefix", cmds_prefix:"Prefix for every shortcut", cmds_how_body:"Pick one prefix (like !). Any command then works in chat by its word or shortcut: !ban @user. What you type in the word field only affects the text version; the slash command stays /ban. \"No prefix\" makes the text command work with just its word. Leave the prefix empty to turn text commands off.",
    cmds_count:"Commands", cmds_empty:"No commands yet. Wait for the bot to sync.",
    cmd_word:"Text version word", cmd_noprefix:"No prefix", cmd_enabled:"Enabled", cmd_disabled:"Disabled",
    cmds_slash_untouched:"Slash commands never change — /ban stays /ban. What you type here only affects the text version (e.g. !ban).",
    cmds_enabled_hint:"Every command is enabled by default. Untick \"Enabled\" to disable one.",
    cmds_no_slash:"\"/\" cannot be a prefix — slash commands already work without one. Pick another prefix such as ! or $ or .",
    cmds_no_slash_word:"The command word cannot contain / — slash commands are typed without a prefix. Use just the word or shortcut.",
    tickets_all_status:"All", tickets_search:"Search", tickets_deleted:"deleted", tickets_delete:"Delete", tickets_delete_confirm:"Delete this ticket for good? The transcript is kept.",
    tickets_settings:"Ticket settings", tickets_types:"Ticket types", tickets_types_sub:"Each type has its own category, role and questions.",
    tickets_guild_id:"Tickets server (ID)", tickets_guild_hint:"ID of the server where channels are created",
    tickets_category_id:"Category (ID)", tickets_staff_role:"Staff role (ID)", tickets_log_channel:"Log channel (ID)", tickets_optional_id:"optional",
    tickets_max_open:"Open ticket limit", tickets_cooldown_s:"Cooldown (seconds)", tickets_autoclose_h:"Auto close (hours)",
    tickets_welcome:"Welcome message inside the ticket", tickets_quick_replies:"Quick replies (one per line: label | text)",
    tickets_quick_hint:"e.g. Check purchase | Upload the receipt",
    tickets_add_type:"Add type", tickets_remove_type:"Remove type", tickets_type_name:"Type name", tickets_default_prio:"Default priority",
    tickets_questions:"Questions", tickets_question:"Question text", tickets_q_text:"Text", tickets_q_select:"Select",
    tickets_q_options:"Comma separated options", tickets_q_required:"Required", tickets_add_question:"Add question",
    tickets_guild_required:"Set the tickets server first.", tickets_back:"Back", tickets_staff_only:"Staff only.",
    tickets_pick_server:"Pick a server first from the Servers page; the ticket channel opens there.",
    tickets_panel_channel:"Panel channel (ID)", tickets_panel_mode:"Open with", tickets_mode_buttons:"Buttons", tickets_mode_select:"Dropdown",
    tickets_panel_style:"Message style", tickets_style_embed:"Embed", tickets_style_plain:"Plain message",
    tickets_panel_color:"Embed color", tickets_panel_image:"Panel image (URL)", tickets_panel_thumb:"Small icon (URL)", tickets_panel_footer:"Footer text",
    tickets_guild_from_dash:"Server used (from your dashboard selection)", tickets_pick_server_short:"Pick a server from the Servers page",
    tickets_guild_switch_warn:"Heads up: the current settings belong to another server; saving moves tickets to the selected one",
    tickets_no_category:"No category (created automatically)", tickets_no_role:"No staff role", tickets_no_log:"No log channel", tickets_no_panel_channel:"Pick the panel channel",
    tickets_name_pattern:"Channel name pattern", tickets_blacklist:"Blacklist (one ID per line)",
    tickets_blacklist_hint:"Members who cannot open tickets", tickets_type_welcome:"Welcome message for this type", tickets_type_welcome_ph:"Leave empty to use the global welcome",
    tickets_panel_label:"Button / option text", tickets_panel_label_ph:"e.g. Support",
    tickets_panel_emoji:"Icon (optional emoji)", tickets_panel_optdesc:"Option description", tickets_panel_optdesc_ph:"A short line describing the request",
    tickets_panel_title:"Panel title", tickets_panel_desc:"Panel description", tickets_publish_panel:"Publish / update panel",
    tickets_panel_need_channel:"Set the panel channel first.", tickets_panel_sent:"Publishing the panel…",
    tickets_transcript:"Ticket transcript", tickets_transcript_sub:"A full copy of the conversation, kept after closing.", tickets_view_transcript:"View transcript",
    dir:"ltr", lang:"English", other:"العربية",
    nav_home:"Home", nav_servers:"Servers", nav_transfers:"Latest Transfer", nav_top:"Top", nav_premium:"Buy Premium",
    sub_home:"Your dashboard", sub_servers:"Your servers", sub_transfers:"Your transfers", sub_top:"Richest players", sub_premium:"Subscription plans",
    login:"Sign in with Discord", menu_profile:"My profile", logout:"Log out",
    hero_title:"PromoBot dashboard", hero_sub:"Sign in with Discord to see your balance, manage your servers and buy premium.",
    welcome:"Welcome", balance:"Your diamond balance", claim:"Claim daily reward", claiming:"Claiming…",
    claimed:"Claimed. Your balance updates in a few seconds.", claim_err:"Could not queue it. Try again shortly.",
    premium_active:"Premium active", premium_off:"No premium", premium_until:"ends",
    stat_servers:"Your servers", stat_servers_s:"servers you are in", stat_protect:"Protection", stat_protect_s:"protected servers", stat_unavail:"Temporarily unavailable", stats_unavail_note:"Numbers are temporarily unavailable - we are restoring them.",
    stat_bot:"Bot status", stat_bot_on:"Online", stat_bot_off:"Offline",
    servers_title:"Your servers", servers_sub:"Pick a server to manage, or add the bot to a new one.",
    tag_admin:"Admin", tag_owner:"Owner", tag_member:"Member", tag_bot:"Bot added", tag_nobot:"No bot", tag_prot:"Protected",
    manage:"Manage", invite:"Invite bot", needs_login:"We need a fresh sign-in to read your servers.",
    relogin:"Sign in again",
    server_back:"Back to servers", server_members:"Members", server_online:"Online now", server_boosts:"Boosts",
    server_created:"Created", server_owner:"Owner", server_status:"Bot status", server_you:"Your access",
    open_discord:"Open in Discord", discord_settings:"Server settings in Discord",
    no_perm:"You do not have manage rights on this server, so this is read-only.",
    nav_server_menu:"Server actions", gift_title:"Gift premium to an account", gift_hint:"Enter a Discord account ID", gift_search:"Search",
    gift_q:"Is this the right account?", gift_confirm:"Confirm", gift_cancel:"Cancel",
    gift_notfound:"No account found with that ID", gift_badid:"Invalid ID, numbers only",
    gift_pick:"Pick the plan to gift", gift_warn:"The charge comes from your balance; premium goes to the selected account.",
    gift_final:"Confirm gift", support:"Support", gift_for:"Gift to",
    premium_title:"PromoBot Premium", premium_sub:"Same plans as /buy-premium, same diamond price.",
    days:"days", per_day:"diamonds per day", best:"Best value", save:"Save {n}%", coupon_off:"Coupon {n}% off · was", c_coupon:"Coupon discount",
    your_balance:"Your balance", current:"Current plan", until:"Ends", not_subscribed:"No active subscription",
    buy:"Buy", buy_for:"Buy for {n}",
    confirm_title:"Confirm purchase", confirm_sub:"Check the details before the charge.",
    c_plan:"Plan", c_price:"Price", c_after:"Balance after", c_expiry:"Ends", c_note:"Note",
    c_extend:"Your current plan is active, so the new time is added on top.",
    confirm:"Confirm purchase", cancel:"Cancel",
    buying:"Processing…", bought:"Premium activated.", buy_fail:"Purchase failed: {e}",
    insufficient:"Not enough diamonds", pending:"Your purchase is processing…",
    top_title:"Top 10", top_sub:"Straight from the bot database.", diamonds:"diamonds",
    tr_title:"Latest transfers", tr_sub:"What you sent and received.", tr_empty:"No transfers yet.",
    tr_sent:"Sent to", tr_recv:"Received from", empty_servers:"No servers found for your account.",
    err_generic:"Something went wrong. Try again.", err_login:"Session expired, sign in again.",
    nav_manage:"Manage Premium", manage_title:"Manage your subscription", manage_sub:"Cancel and get the remaining days back as diamonds.",
    days_left:"Days left", days_used:"Days used", confirm_cancel:"Confirm cancellation", refund_amount:"Refund", cancel_sub:"Cancel and refund",
    confirm_refund_title:"Confirm cancellation", confirm_refund_sub:"Check the amount before you confirm.",
    refunded:"Cancelled, diamonds refunded.", refund_none:"No active subscription.",
    after_refund:"Balance after refund", refund_pending:"Processing refund…",
    prot_setup:"Protection", prot_title:"Protection", prot_locked:"Protection is a premium feature",
    prot_locked_sub:"The trap channel catches raiders, deletes the message and applies the action instantly. Premium members only.",
    prot_locked_cta:"See premium plans", prot_state:"Protection on this server", prot_on:"Enabled", prot_off:"Disabled",
    prot_how:"Every setting here is saved straight into the bot database.",
    ah_title:"Anti Hacks — trap channel", ah_channel:"Trap channel", ah_action:"Action", ah_role:"Only punish this role (optional)",
    ah_timeout:"Timeout minutes", ah_enable:"Enable", ah_disable:"Disable", ah_on:"Enabled", ah_off:"Off",
    ab_title:"Anti ban", ab_limit:"Daily limit per person", ab_on:"Enabled", ab_off:"Off",
    bots_title:"Anti bot add", roles_title:"Anti role delete", rooms_title:"Anti channel delete",
    log_title:"Protection log", log_channel:"Log channel", log_none:"No channel",
    nav_redeem:"Redeem code", sub_redeem:"Your codes", nav_admin:"Admin", sub_admin:"Control panel",
    nav_forms:"Forms", sub_forms:"Forms and responses",
    forms_all:"Forms", forms_qs:"Questions", forms_tpl:"Templates", forms_cond:"Conditions", forms_resp:"Responses", forms_exp:"Export",
    nav_store:"Store", sub_store:"Products", store_all:"Store", store_purchases:"My purchases", store_my:"My products", store_apply:"Become a seller",
    store_title:"Store", store_sub:"Products from approved sellers. An item disappears as soon as it sells.",
    store_empty:"No products listed yet.", store_seller:"Seller", store_tax:"Tax",
    store_tax_inc:"Price includes tax", store_tax_exc:"Tax is added to the price",
    store_buy:"Buy", store_bought:"Purchased. It is in your purchases now.",
    store_purchases_sub:"Everything you bought, with its content and contact.", store_no_purchases:"You have not bought anything yet.",
    store_my_sub:"Add your products and track sales.", store_need_approved:"You must be an approved seller to add products.",
    store_add_product:"Add a product", store_name:"Product name", store_desc:"Short description", store_price:"Price in diamonds",
    store_contact:"Contact method", store_content:"Content per unit (shown to the buyer after purchase)", store_tax_included:"Price includes tax (I receive the net price)",
    store_add:"Add product", store_remove:"Remove", store_quantity:"Quantity", store_left:"In stock", store_contact_seller:"Contact the seller", store_available:"Listed", store_sold:"Sold", store_removed:"Withdrawn",
    store_no_products:"No products yet.", store_need_name:"Enter a product name.", store_need_price:"Set a price above zero.", store_need_content:"Fill the content of every unit (each buyer gets one).", store_need_qty:"Set a quantity above zero.", store_unit_ph:"Unit {n} content", store_apply_sub:"Become an approved seller either way: 10 Rep or three trust proofs. We review and approve.",
    store_pending:"Your request is under review", store_pending_sub:"We will review the proofs and get back to you.",
    store_approved:"You are an approved seller.", store_rejected:"Your previous request was rejected; you can upload new proofs.",
    store_proofs_sub:"Upload 3 to 5 images (deal screenshots, reputation, proof).", store_choose_imgs:"Choose images",
    store_send_request:"Send request", store_need_three:"At least 3 images required.", store_request_sent:"Request sent for review.",
    admin_store:"Store", admin_tax:"Tax", admin_tax_premium:"Premium tax", admin_approve:"Approve", admin_reject:"Reject", admin_no_sellers:"No seller requests.",
    admin_assign_seller:"Make seller", admin_unset_seller:"Remove role", admin_no_approved:"No approved sellers.",
    redeem_title:"Redeem a code", redeem_sub:"Enter the code and get your reward instantly.",
    redeem_code:"Code", redeem_ph:"Type the code", redeem_btn:"Redeem",
    redeem_ok_coins:"Redeemed: +{n} diamonds added.", redeem_ok_premium:"Redeemed: {d} days of premium.",
    redeem_e_notfound:"Code not found.", redeem_e_expired:"This code expired.", redeem_e_claimed:"You already redeemed this code.", redeem_e_used:"This code ran out of uses.",
    redeem_slow:"Still processing, refresh in a moment.",
    mail_title:"Your messages", mail_sub:"Messages sent to you by the team.", mail_none:"No messages yet.", mail_until:"expires",
    close:"Close", saving:"Saving…",
    admin_title:"Admin panel", admin_sub:"Support commands now run from here.", admin_denied:"This page is for the bot owner only.",
    admin_codes:"Codes", admin_code:"Code", admin_uses:"Uses", admin_reward:"Reward type",
    admin_amount:"Diamonds", admin_duration:"Premium length", admin_expiry:"Expiry (optional)",
    admin_add_code:"Add code", admin_no_codes:"No codes yet.", admin_forever:"forever",
    admin_xp:"Experience points", admin_xp_sub:"Grant or remove XP by Discord ID, even if the member is not in the server. Recorded in the admin log.", admin_xp_amount:"Amount (+ or -)", admin_xp_reason:"Reason (optional)", admin_xp_give:"Run", admin_xp_badid:"Invalid ID — digits only (17-20).", admin_xp_badamount:"Enter a non-zero amount.",
    admin_premium:"Premium", admin_user_id:"Account ID", admin_guild_id:"Server ID", admin_days:"Days",
    admin_grant:"Grant / edit", admin_remove:"Remove",
    admin_mail:"Send mail", admin_target:"Recipients", admin_t_user:"One user", admin_t_bot:"All bot users", admin_t_server:"Server members",
    admin_message:"Message", admin_send:"Send", admin_jobs:"Recent actions",
    save_btn:"Save", saved:"Saved, applies in a few seconds.", on:"On", off:"Off", choose:"Choose", optional:"optional",
    no_bot_guild:"The bot is not in this server yet.", pick_server:"Pick a server from the Servers page first.", server_label:"Server", pick_from_servers:"Pick the server on the Servers page and press Manage, or use the button below.",
    daily_next:"Next reward in", daily_ready:"Reward ready", invite_bot:"Add PromoBot to Discord",
    land_sub:"A management and protection bot for your server: automatic protection, daily diamonds, transfers, and premium perks.",
    land_servers:"servers", land_premium:"premium members", land_protect:"protected servers",    land_badge:"An all-in-one Arabic bot for your server",
    land_cmds:"slash commands", land_premium_short:"premium servers",
    land_members:"members",
    land_top_sub:"The largest servers running PromoBot right now.",
    land_feat_title:"Everything your server needs", land_feat_sub:"Tickets, protection, economy, giveaways and suggestions, plus a full web dashboard.",    f_more:"Details", f_example:"Example", f_close:"Close",
    f_tickets_long:"Members open a ticket from a button, pick a type and answer its questions, and a private channel opens between them and your staff. Claim it, set priority, reply from the site or Discord, and close it with a rating.",
    f_tickets_ex:"A member opens a purchase ticket, staff claim and close it, and the rating lands in the dashboard.",
    f_prot_long:"A trap channel catches the first raider, plus anti-raid cover: new accounts and spam get actioned automatically before they reach the server.",
    f_prot_ex:"A new account posts five links in ten seconds, gets kicked automatically and the case is logged.",
    f_mod_long:"Full moderation: warn, timeout, kick and ban, with a case log per member and an audit trail of who did what and when.",
    f_mod_ex:"The warn command records a numbered case with a reason and a timestamp you can reopen from the case log.",
    f_econ_long:"Daily diamonds you can claim from the site or Discord, transfers between members, XP and levels, and a perk shop you spend XP in.",
    f_econ_ex:"A member collects 90 diamonds, sends 30 to a friend, and buys a perk from the shop.",
    f_give_long:"Create a prize box with a duration and a winner count you choose. Members enter with a button, the first to click win, and the button locks after the announcement.",
    f_give_ex:"One prize, 60 seconds: the winner is announced automatically when the timer ends.",
    f_sugg_long:"A member submits a suggestion, it posts with upvote and downvote, the count updates live, and staff decide from the suggestions dashboard.",
    f_sugg_ex:"A design-channel suggestion collects 12 upvotes and 3 downvotes.",
    f_prem_long:"Perks above the free tier: temporary ranks, ticket priority, double XP and rank lists, all managed from the site with diamonds.",
    f_prem_ex:"A server activates premium for 30 days and unlocks the extra perks across every command.",
    f_dash_long:"Run everything from the site: auto roles, welcome embeds, commands and prefixes, tickets and analytics, in one Arabic dashboard.",
    f_dash_ex:"Open analytics and see member and message growth across the week.",
    f_go_tickets:"Ticket dashboard", f_go_mod:"Case log", f_go_prot:"Protection page", f_go_econ:"Perk shop",
    f_go_invite:"Add the bot", f_go_prem:"Premium plans", f_go_dash:"Open dashboard",
    mock_support:"Support", mock_open_ticket:"Open a ticket", mock_ticket_new:"new ticket", mock_claimed:"claimed by staff",
    mock_trap:"raider caught in the trap channel", mock_kick:"auto kick", mock_ban:"auto ban",
    mock_warn:"warn: links", mock_timeout:"timeout: spam",
    mock_diamonds:"diamonds", mock_daily:"daily reward",
    mock_winner:"winner", mock_active:"active", mock_prem_until:"ends 30 January",
    mock_perk1:"temporary ranks", mock_perk2:"priority tickets", mock_dash:"live server numbers",

    f_tickets_t:"Support tickets", f_tickets_s:"A ticket panel with buttons, questions and priority, tracked on the site and in Discord.",
    f_mod_t:"Moderation and automod", f_mod_s:"Automatic punishments, case logs, and an audit trail for every action.",
    f_econ_t:"Economy and diamonds", f_econ_s:"Daily diamonds, member transfers, XP, levels and a perk shop.",
    f_give_t:"Giveaways", f_give_s:"A prize box with a timer; the first to click the button win.",
    f_sugg_t:"Suggestions", f_sugg_s:"Member suggestions with upvote and downvote inside Discord.",
    f_dash_t:"Arabic web dashboard", f_dash_s:"Manage roles, embeds, commands and analytics from the site.",

    feat:"What the bot does", feat_prot_title:"Automatic protection", feat_prot_sub:"A trap channel catches raiders and applies the action instantly.",
    feat_prem_title:"Premium", feat_prem_sub:"Extra perks, subscribed with diamonds from the site.",
    feat_daily_title:"Daily diamonds", feat_daily_sub:"Claim here or in Discord, same balance.",
    feat_top_title:"Leaderboard and transfers", feat_top_sub:"Richest members and your transfer history.",
    top_servers:"Popular servers", members:"members", open:"Open dashboard",
    loading:"Loading…", lang_switch:"العربية", foot:"Same balance you see with /diamonds and /daily in Discord.",
    close:"Close"
  }
};
let LANG = (function(){ try { const m=location.pathname.match(/^\/(en|ar)(\/|$)/); if(m) return m[1]; } catch(_){} return localStorage.getItem(LANG_KEY) || "ar"; })();
const t = (k) => (I18N[LANG] && I18N[LANG][k]) || (I18N.ar[k] || k);
const tf = (k, vars) => t(k).replace(/\{(\w+)\}/g, (_, n) => vars[n] ?? "");

const ICONS = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.8V21h14V9.8"/></svg>',
  servers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><circle cx="7" cy="7.5" r="1"/><circle cx="7" cy="16.5" r="1"/></svg>',
  transfers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h13l-3-3"/><path d="M20 16H7l3 3"/></svg>',
  top:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v4a5 5 0 0 1-10 0V4Z"/><path d="M17 5h3v2a3 3 0 0 1-3 3"/><path d="M7 5H4v2a3 3 0 0 0 3 3"/></svg>',
  premium:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m3 8 4 3 5-6 5 6 4-3-2 11H5L3 8Z"/></svg>'
};

/* ---------------- state ---------------- */
const S = { me:null, guilds:null, plans:null, needsLogin:false };
const GUILD_KEY = "promobot_guild";
try { S.protGuild = localStorage.getItem(GUILD_KEY) || ""; } catch(e) { S.protGuild = ""; }
function saveGuild(id){
  const prev = S.protGuild || "";
  S.protGuild = id || "";
  if (String(prev) !== String(S.protGuild)) {
    S.ctl = null; S.cmds = null; S.tkAssets = null; S.tkStats = null; S.tcfg = null; S.inboxAdmin = null;
  }
  try { if(S.protGuild) localStorage.setItem(GUILD_KEY, S.protGuild); else localStorage.removeItem(GUILD_KEY); } catch(e) {}
  paintManage();
}

/* ---------------- helpers ---------------- */
let toastTimer=null;
function toast(msg, err){
  const el=$("toast"); el.textContent=msg; el.className="toast on"+(err?" err":"");
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>{el.className="toast"+(err?" err":"")},4200);
}
const token=()=>localStorage.getItem(TOKEN_KEY);
function silentReauth(){
  try{
    if(window.__reauthing) return;
    window.__reauthing=1;
    try{ sessionStorage.setItem("pb_return", location.pathname+location.search+location.hash); }catch(_){}
    try{ localStorage.removeItem(TOKEN_KEY); }catch(_){}
    S.me=null; S.guilds=null; S.needsLogin=true; S._mePainted=false;
    try{ if(typeof paintAuth==="function") paintAuth(); }catch(_){}
    try{ if(typeof render==="function") render(); }catch(_){}
  }catch(_){}
}
function restoreReturnPath(){
  try{
    var ret=sessionStorage.getItem("pb_return");
    if(!ret) return;
    sessionStorage.removeItem("pb_return");
    var here=location.pathname+location.search+location.hash;
    if(ret!==here){ history.replaceState(null,"",ret); }
  }catch(_){}
}
function clearToken(){ localStorage.removeItem(TOKEN_KEY); }

const BUILD="2026-12-20.96";
try{ console.log("PromoBot site build", BUILD); setTimeout(function(){ var bt=document.getElementById("buildTag"); if(bt) bt.textContent=BUILD; },0); }catch(_){}
// لو النسخة اللي على السيرفر أحدث من اللي بالذاكرة، نعيد التحميل مرة وحدة بالنسخة الجديدة
(function buildFreshness(){
  try{
    fetch(API+"/api/build",{cache:"no-store"}).then(function(r){return r.json();}).then(function(d){
      if(!d||!d.build||d.build===BUILD) return;
      if(sessionStorage.getItem("pf_build_reload")===d.build) return;
      sessionStorage.setItem("pf_build_reload",d.build);
      var u=new URL(location.href); u.searchParams.set("c",d.build);
      location.replace(u.toString());
    }).catch(function(){});
  }catch(_){}
})();
async function api(path, opts={}){
  const tk=token();
  const headers=Object.assign({"content-type":"application/json"},opts.headers||{});
  if(tk) headers.Authorization="Bearer "+tk;
  const res=await fetch(API+path, Object.assign({},opts,{headers}));
  if(res.status===401){ if(tk){ silentReauth(); } throw new Error("unauthorized"); }
  if(res.status===403){ try{ toast("ما تملك صلاحية الإدارة في هذا السيرفر — الحفظ يحتاج حساب أدمن/أونر فيه.",true); }catch(_){} }
  const data=await res.json().catch(()=>({}));
  return { ok:res.ok, status:res.status, data };
}

async function waitJob(id,ms=25000){
  const t0=Date.now();
  while(Date.now()-t0<ms){
    try{
      const {ok,data}=await api("/api/admin/jobs");
      if(ok&&data&&Array.isArray(data.jobs)){
        const j=data.jobs.find(x=>Number(x.id)===Number(id));
        if(j&&j.status&&j.status!=="pending"&&j.status!=="running") return j;
      }
    }catch(_){}
    await new Promise(r=>setTimeout(r,1200));
  }
  return null;
}
function fmt(n){ return Number(n||0).toLocaleString(LANG==="ar"?"en-US":"en-US"); }
function dateStr(ms){
  if(!ms) return "—";
  const d=new Date(Number(ms));
  const locale = LANG==="ar" ? "ar" : "en-GB";
  return d.toLocaleDateString(locale,{year:"numeric",month:"short",day:"numeric"});
}

/* ---------------- chrome ---------------- */
function applyLang(){
  const dict=I18N[LANG];
  document.documentElement.lang=LANG;
  document.documentElement.dir=dict.dir;
  document.title="PromoBot — "+t("hero_title");
  $("loginTop").innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="margin-inline-end:7px;vertical-align:-2px"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5"/><path d="M15 12H3"/></svg>'+'<span>'+t("login")+'</span>';
  $("langBtn").innerHTML=SVG.globe+"<span>"+t("lang_switch")+"</span>";
  if($("langTop")) $("langTop").textContent=LANG==="ar"?"EN":"ع";
  try{ applyHeaderLang(); }catch(_){}
  $("logoutBtn").textContent=t("logout");
  if($("supportBtn")) $("supportBtn").innerHTML=SVG.chat+"<span>"+t("support")+"</span>";
  $("foot").innerHTML=t("foot");
  const nav=[["navHome","#/","home",t("nav_home"),t("sub_home")],
             ["navServers","#/servers","servers",t("nav_servers"),t("sub_servers")],
             ["navTransfers","#/transfers","transfers",t("nav_transfers"),t("sub_transfers")],
             ["navTop","#/top","top",t("nav_top"),t("sub_top")],
             ["navPremium","#/premium","premium",t("nav_premium"),t("sub_premium")]];
  nav.forEach(([id,href,icon,label,sub])=>{
    const el=$(id);
    el.href=href;
    el.innerHTML=ICONS[icon]+'<span>'+label+'</span><span class="ar">'+sub+'</span>';
  });
  $("navProtect").href="#/protection"+(S.protGuild?("/"+S.protGuild):"");
  $("navProtect").innerHTML=ICONS.premium.replace("m3 8 4 3 5-6 5 6 4-3-2 11H5L3 8Z","M12 2 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6l-8-4Z")+'<span>'+t("prot_title")+'</span>';
  $("navLog").href="#/protection"+(S.protGuild?("/"+S.protGuild):"");
  $("navLog").innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16M4 12h10M4 19h7"/></svg>'+'<span>'+t("log_title")+'</span>';
  $("navStore").innerHTML=SVG.bag+'<span>'+t("nav_store")+'</span><span class="ar">'+t("sub_store")+'</span>';
  $("navStoreAll").innerHTML=SVG.bag+'<span>'+t("store_all")+'</span>';
  $("navStorePurchases").innerHTML=SVG.receipt+'<span>'+t("store_purchases")+'</span>';
  $("navStoreMy").innerHTML=SVG.box+'<span>'+t("store_my")+'</span>';
  $("navStoreApply").innerHTML=SVG.badge+'<span>'+t("store_apply")+'</span>';
  $("navTickets").innerHTML=SVG.ticket+'<span>'+t("nav_tickets")+'</span><span class="ar">'+t("sub_tickets")+'</span>';
  $("navTicketsMine").innerHTML=SVG.ticket+'<span>'+t("tickets_title")+'</span>';
  $("navTicketsAdmin").innerHTML=SVG.ticket+'<span>'+t("tickets_admin_nav")+'</span>';
  const fsItems=[["navFeatSb","star","ستار بورد","Starboard"],["navFeatSg","chat","الاقتراحات","Suggestions"],["navFeatIv","mail","متتبع الدعوات","Invites"],["navFeatCt","gear","عدّاد الأعضاء","Member counter"],["navFeatTv","terminal","قنوات صوت مؤقتة","Temp voice"],["navFeatSo","globe","تنبيهات يوتيوب","YouTube alerts"]];
  fsItems.forEach(function(it){ const el=$(it[0]); if(el) el.innerHTML=SVG[it[1]]+"<span>"+(LANG==="en"?it[3]:it[2])+"</span>"; });
  document.querySelectorAll("#drawer .nav-sec[data-ar]").forEach(function(el){ const lab=el.getAttribute(LANG==="en"?"data-en":"data-ar"); if(lab) el.textContent=lab; });
  $("navForms").innerHTML=SVG.forms+'<span>'+t("nav_forms")+'</span><span class="ar">'+t("sub_forms")+'</span>';
  $("navFormsAll").innerHTML=SVG.forms+'<span>'+t("forms_all")+'</span>';
  $("navFormsQs").innerHTML=SVG.badge+'<span>'+t("forms_qs")+'</span>';
  $("navFormsTpl").innerHTML=SVG.box+'<span>'+t("forms_tpl")+'</span>';
  $("navFormsCond").innerHTML=SVG.lock+'<span>'+t("forms_cond")+'</span>';
  $("navFormsResp").innerHTML=SVG.receipt+'<span>'+t("forms_resp")+'</span>';
  $("navFormsExp").innerHTML=SVG.terminal+'<span>'+t("forms_exp")+'</span>';
  if($("addBotBtn")) $("addBotBtn").textContent=t("add_bot");
  $("navEmbed").innerHTML=SVG.send+'<span>'+t("nav_embed")+'</span><span class="ar">'+t("sub_embed")+'</span>';
  $("navCmds").innerHTML=SVG.terminal+'<span>'+t("nav_cmds")+'</span><span class="ar">'+t("sub_cmds")+'</span>';
  const nf=$("navFeat"); if(nf) nf.innerHTML=SVG.trophy+'<span>'+t("nav_feat")+'</span><span class="ar">'+t("sub_feat")+'</span>';
  const tvItem=$("navFeatTv");
  paintPremiumLocks();
  if(location.hash.indexOf("#/feat")===0){ const fsub=$("featSub"); const fcar=document.querySelector("[data-caret='featSub']"); if(fsub) fsub.classList.remove("hidden"); if(fcar) fcar.classList.add("open"); }
  const nm=$("navMod"); if(nm) nm.innerHTML=SVG.shield+'<span>'+t("nav_mod")+'</span><span class="ar">'+t("sub_mod")+'</span>';
  const na=$("navAnalytics");
  if(na) na.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'+'<span>'+t("nav_analytics")+'</span><span class="ar">'+t("sub_analytics")+'</span>';
  const nr=$("navRanks"), ns=$("navShop");
  if(nr) nr.innerHTML=SVG.trophy+'<span>'+t("nav_ranks")+'</span><span class="ar">'+t("sub_ranks")+'</span>';
  if(ns) ns.innerHTML=SVG.bag+'<span>'+t("nav_shop")+'</span><span class="ar">'+t("sub_shop")+'</span>';
  $("navControl").innerHTML=SVG.gear+'<span>'+t("nav_control")+'</span><span class="ar">'+t("sub_control")+'</span>';
  $("navRedeem").innerHTML=SVG.key+'<span>'+t("nav_redeem")+'</span><span class="ar">'+t("sub_redeem")+'</span>';
  $("navAdmin").innerHTML=SVG.gear+'<span>'+t("nav_admin")+'</span><span class="ar">'+t("sub_admin")+'</span>';
  $("navManage").href="#/manage";
  $("navManage").innerHTML=ICONS.premium+'<span>'+t("nav_manage")+'</span><span class="ar">'+t("sub_premium")+'</span>';
  const mp=$("menuProfile");
  if(mp){ const uid=(S.me&&S.me.id)?String(S.me.id):""; mp.setAttribute("href", uid?`#/u/${uid}`:"#/"); mp.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span>'+t("menu_profile")+'</span>'; }
  const ml=$("menuLogout"), ms=$("menuSupport");
  if(ml) ml.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 17l-5-5 5-5"/><path d="M5 12h11"/></svg><span>'+t("logout")+'</span>';
  if(ms) ms.innerHTML=SVG.chat+'<span>'+t("support")+'</span>';
  const fl={"footDocs":"docs_title","footCmp":"cmp_title","footLog":"legal_changelog","footTerms":"legal_terms","footPrivacy":"legal_privacy","footRefund":"legal_refund"};
  Object.keys(fl).forEach(id=>{const el=$(id); if(el) el.textContent=t(fl[id]);});
  paintManage();
  paintAuth();
}

function isAdminUser(){
  return !!(S.me && (S.me.is_admin || S.me.is_owner));
}
function paintPremiumLocks(){
  const active=!!(S.me && S.me.premium && S.me.premium.active);
  ["navFeatTv"].forEach(id=>{
    const el=$(id);
    if(!el) return;
    const lk=el.querySelector(".lock");
    if(active && lk) lk.remove();
    else if(!active && !lk) el.insertAdjacentHTML("beforeend",'<span class="lock">'+SVG.lock+'</span>');
  });
}
function paintManage(){
  const active=!!(S.me && S.me.premium && S.me.premium.active);
  const hasGuild=!!S.protGuild;
  const m=$("navManage"); if(m){ m.classList.remove("hidden"); const mlk=m.querySelector(".lock"); if(active&&mlk) mlk.remove(); else if(!active&&!mlk) m.insertAdjacentHTML("beforeend",'<span class="lock">'+SVG.lock+'</span>'); }
  const isAdm=isAdminUser();
  const ad=$("navAdmin"); if(ad) ad.classList.toggle("hidden", !isAdm);
  const tkAdm=!!S.me;
  const adt=$("navTicketsAdmin"); if(adt) adt.classList.toggle("hidden", !tkAdm);
  if(tkAdm && !S.tkNavOpened){
    S.tkNavOpened=1;
    const tsub=$("ticketsSub"), tcar=$("ticketsCaret");
    if(tsub && tsub.classList.contains("hidden")){ tsub.classList.remove("hidden"); if(tcar) tcar.classList.add("open"); }
  }
  const pr=$("navProtect"); if(pr) pr.classList.toggle("hidden", !hasGuild);
  const lg=$("navLog"); if(lg) lg.classList.toggle("hidden", !hasGuild);
  if(pr) pr.href="#/protection"+(hasGuild?("/"+S.protGuild):"");
  if(lg) lg.href="#/protection"+(hasGuild?("/"+S.protGuild):"");
  const lock = active ? "" : ' <span class="lock">'+SVG.lock+'</span>';
  if(pr && hasGuild) pr.querySelectorAll(".lock").forEach(x=>x.remove());
  if(lg && hasGuild) lg.querySelectorAll(".lock").forEach(x=>x.remove());
  if(pr && hasGuild && !active) pr.insertAdjacentHTML("beforeend", lock);
  if(lg && hasGuild && !active) lg.insertAdjacentHTML("beforeend", lock);
  paintDrawerGuild();
}

function paintDrawerGuild(){
  const logo=$("drawerLogo"), title=$("drawerTitle"), sub=$("drawerSub");
  if(!logo||!title||!sub) return;
  const g=S.serverDetail && S.serverDetail.id===S.protGuild ? S.serverDetail : (S.guilds||[]).find(x=>x.id===S.protGuild);
  if(S.protGuild && g){
    logo.src = g.icon || "assets/cars/logo.webp";
    logo.style.borderRadius = g.icon ? "50%" : "0";
    title.textContent = g.name || "PromoBot";
    sub.textContent = t("nav_server_menu");
  } else {
    logo.src = "assets/cars/logo.webp";
    logo.style.borderRadius = "0";
    title.textContent = "PromoBot";
    sub.textContent = "Dashboard";
  }
}

function paintAuth(){
  const logged=!!token();
  $("topAvatar").classList.toggle("hidden", !(logged && S.me));
  $("loginTop").classList.toggle("hidden", logged);
  $("logoutBtn").classList.toggle("hidden", !logged);
  const mb=$("mailBtn");
  if(mb){
    mb.classList.toggle("hidden", !(logged && S.me));
    mb.innerHTML=SVG.mail+'<span id="mailDot" style="position:absolute;top:-3px;inset-inline-end:-4px;min-width:15px;height:15px;border-radius:9px;background:#ff4d5e;color:#fff;font-size:9.5px;font-weight:900;display:none;align-items:center;justify-content:center;padding:0 3px;box-shadow:0 0 0 2px #0b0f0d">0</span>';
    mb.style.position="relative";
    if(!mb.dataset.wired){ mb.dataset.wired="1"; mb.addEventListener("click", ()=>openMail()); }
    if(logged && S.me) refreshMailBadge();
  }
  if(logged && S.me){ $("topAvatar").src=S.me.avatar_url; $("topAvatar").alt=S.me.display_name; }
}

function openDrawer(){ $("drawer").classList.add("on"); $("scrim").classList.add("on"); }
function closeDrawer(){ $("drawer").classList.remove("on"); $("scrim").classList.remove("on"); }

function navFilter(){
  const box=$("navSearch"), drawer=$("drawer");
  if(!box||!drawer) return;
  const q=String(box.value||"").trim();
  const on=!!q;
  drawer.querySelectorAll(".nav-sec").forEach(function(el){ el.classList.toggle("nav-off", on); });
  if(on){ drawer.querySelectorAll(".nav-sub").forEach(function(el){ el.classList.remove("hidden"); }); }
  drawer.querySelectorAll(".nav-group").forEach(function(el){ el.classList.toggle("nav-off", on && !(el.textContent||"").includes(q)); });
  drawer.querySelectorAll(".nav-item").forEach(function(el){ el.classList.toggle("nav-off", on && !(el.textContent||"").includes(q)); });
}
function markNav(route){
  const map={home:"navHome",servers:"navServers",server:"navServers",transfers:"navTransfers",top:"navTop",ranks:"navRanks",shop:"navShop",mod:"navMod",feat:"navFeat",premium:"navPremium",redeem:"navRedeem",admin:"navAdmin",store:"navStore",storePurchases:"navStorePurchases",storeMy:"navStoreMy",storeApply:"navStoreApply",tickets:"navTickets",ticket:"navTicketsMine",adminTickets:"navTicketsAdmin",forms:"navForms",formsQs:"navFormsQs",formsTpl:"navFormsTpl",formsCond:"navFormsCond",formsResp:"navFormsResp",formsExp:"navFormsExp",control:"navControl",cmds:"navCmds",embed:"navEmbed",analytics:"navAnalytics"};
  Object.values(map).forEach(id=>{ const el=$(id); if(el) el.classList.remove("active"); });
  if(map[route]){ const el=$(map[route]); if(el) el.classList.add("active"); }
}

/* ---------------- views ---------------- */
const PROMO_INVITE="https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071";
function featDefs(){
  return {
    tickets:{ico:"ticket",t:"f_tickets_t",s:"f_tickets_s",long:"f_tickets_long",ex:"f_tickets_ex",href:"#/tickets",hl:"f_go_tickets",
      mock:`<div class="mk-embed"><div class="mk-eh">${t("mock_support")}</div><span class="mk-btn">${t("mock_open_ticket")}</span></div><div class="mk-line"><b>#ticket-0042</b> ${t("mock_ticket_new")}</div><div class="mk-line"><b>@Fister</b> ${t("mock_claimed")}</div>`},
    prot:{ico:"shield",t:"feat_prot_title",s:"feat_prot_sub",long:"f_prot_long",ex:"f_prot_ex",href:"#/mod",hl:"f_go_prot",
      mock:`<div class="mk-line"><b>trap</b> ${t("mock_trap")}</div><div class="mk-line"><b>kick</b> ${t("mock_kick")}</div><div class="mk-line"><b>ban</b> ${t("mock_ban")}</div>`},
    mod:{ico:"gear",t:"f_mod_t",s:"f_mod_s",long:"f_mod_long",ex:"f_mod_ex",href:"#/mod",hl:"f_go_mod",
      mock:`<div class="mk-line"><b>#128</b> ${t("mock_warn")}</div><div class="mk-line"><b>#129</b> ${t("mock_timeout")}</div>`},
    econ:{ico:"diamond",t:"f_econ_t",s:"f_econ_s",long:"f_econ_long",ex:"f_econ_ex",href:"#/shop",hl:"f_go_econ",
      mock:`<div class="mk-bal"><span class="tick"><i><b>90</b><b>98</b><b>105</b><b>112</b><b>120</b></i></span><span class="mk-lbl">${t("mock_diamonds")}</span></div><div class="mk-line"><b>+30</b> ${t("mock_daily")}</div>`},
    give:{ico:"gift",t:"f_give_t",s:"f_give_s",long:"f_give_long",ex:"f_give_ex",cmd:"/givewaybox",href:"INVITE",hl:"f_go_invite",
      mock:`<div class="mk-cd"><span class="tick"><i><b>0:59</b><b>0:41</b><b>0:18</b><b>0:00</b></i></span></div><div class="mk-line"><b>@member</b> ${t("mock_winner")}</div>`},
    sugg:{ico:"thumb",t:"f_sugg_t",s:"f_sugg_s",long:"f_sugg_long",ex:"f_sugg_ex",cmd:"/suggest",href:"INVITE",hl:"f_go_invite",
      mock:`<div class="mk-embed"><div class="mk-eh">#suggestion-12</div><div class="mk-row"><span class="mk-btn">12</span><span class="mk-btn dn">3</span></div></div>`},
    prem:{ico:"crown",t:"feat_prem_title",s:"feat_prem_sub",long:"f_prem_long",ex:"f_prem_ex",href:"#/premium",hl:"f_go_prem",
      mock:`<div class="mk-line"><b>${t("mock_active")}</b> ${t("mock_prem_until")}</div><div class="mk-line"><b>+</b> ${t("mock_perk1")}</div><div class="mk-line"><b>+</b> ${t("mock_perk2")}</div>`},
    dash:{ico:"dash",t:"f_dash_t",s:"f_dash_s",long:"f_dash_long",ex:"f_dash_ex",href:"#/",hl:"f_go_dash",
      mock:`<div class="mk-bars"><i style="--h:38%"></i><i style="--h:66%"></i><i style="--h:52%"></i><i style="--h:88%"></i><i style="--h:61%"></i></div><div class="mk-line">${t("mock_dash")}</div>`}
  };
}
function fcardMove(e,el){
  try{
    if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var r=el.getBoundingClientRect(); if(!r.width||!r.height) return;
    var px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
    el.style.setProperty('--mx',(px*100).toFixed(1)+'%');
    el.style.setProperty('--my',(py*100).toFixed(1)+'%');
    el.style.setProperty('--ry',((px-0.5)*7).toFixed(2)+'deg');
    el.style.setProperty('--rx',((0.5-py)*7).toFixed(2)+'deg');
    el.classList.add('lit');
  }catch(_){}
}
function fcardDown(el){ el.classList.add('press'); }
function fcardUp(el){ el.classList.remove('press'); }
function fcardOut(el){
  el.classList.remove('lit','press');
  el.style.setProperty('--rx','0deg'); el.style.setProperty('--ry','0deg');
}
function initFeatCards(){
  try{
    initLandChapters();
    var g=document.querySelector('.feat-grid'); if(!g||g.getAttribute('data-ready')) return;
    g.setAttribute('data-ready','1');
    var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(rm){ g.classList.add('in'); return; }
    g.classList.add('pre');
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){
        es.forEach(function(en){ if(en.isIntersecting){ g.classList.add('in'); io.disconnect(); } });
      },{threshold:0.12});
      io.observe(g);
    } else { g.classList.add('in'); }
  }catch(_){ var g2=document.querySelector('.feat-grid'); if(g2) g2.classList.add('in'); }
}
function initLandChapters(){
  try{
    var secs=[].slice.call(document.querySelectorAll('.lp-sec'));
    if(!secs.length) return;
    var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    secs.forEach(function(sec){
      if(sec.getAttribute('data-ch')) return;
      sec.setAttribute('data-ch','1');
      var chs=[].slice.call(sec.querySelectorAll('.lp-ch'));
      chs.forEach(function(c,ci){
        c.style.setProperty('--i',ci);
        c.onpointermove=function(e){ fcardMove(e,c); };
        c.onpointerleave=function(){ fcardOut(c); };
        c.onpointerdown=function(){ c.classList.add('press'); };
        c.onpointerup=function(){ c.classList.remove('press'); };
      });
      if(rm){ sec.classList.add('in'); return; }
      sec.classList.add('pre');
      if('IntersectionObserver' in window){
        var io=new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ sec.classList.add('in'); io.disconnect(); } }); },{threshold:0.12});
        io.observe(sec);
      } else { sec.classList.add('in'); }
    });
  }catch(_){}
}
try{
  new MutationObserver(initFeatCards).observe(document.documentElement,{childList:true,subtree:true});
}catch(_){}
if(document.readyState!=='loading') setTimeout(initFeatCards,0); else document.addEventListener('DOMContentLoaded',initFeatCards);
function featOpen(k){
  const P=document.getElementById("featPanel"); if(!P) return;
  const d=featDefs()[k]; if(!d) return;
  if(P.dataset.k===k && P.classList.contains("in")){ featClose(); return; }
  P.dataset.k=k; P.hidden=false;
  const href=d.href==="INVITE"?PROMO_INVITE:d.href;
  P.innerHTML=`<div class="fp-head"><span class="fp-ico">${SVG[d.ico]||""}</span><div><h3>${t(d.t)}</h3><p>${t(d.long)}</p></div><button class="fp-x" type="button" data-feat-close aria-label="${t("f_close")}">×</button></div>
    <div class="fp-body"><div class="mk">${d.mock}</div><div class="fp-side"><div class="fp-ex"><b>${t("f_example")}</b><span>${t(d.ex)}</span></div><div class="fp-cta">${d.cmd?`<span class="fp-cmd">${d.cmd}</span>`:""}<a class="btn btn-primary" href="${href}">${t(d.hl)}</a></div></div></div>`;
  document.querySelectorAll("[data-feat]").forEach(function(el){const on=el.getAttribute("data-feat")===k; el.classList.toggle("on",on); el.setAttribute("aria-expanded",on?"true":"false");});
  P.classList.remove("in"); void P.offsetWidth; P.classList.add("in");
  const rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try{ P.scrollIntoView({block:"nearest",behavior:rm?"auto":"smooth"}); }catch(e){}
}
function featClose(){
  const P=document.getElementById("featPanel"); if(!P) return;
  P.classList.remove("in"); P.dataset.k="";
  document.querySelectorAll("[data-feat]").forEach(function(el){el.classList.remove("on"); el.setAttribute("aria-expanded","false");});
  const rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  setTimeout(function(){ if(!P.classList.contains("in")){ P.hidden=true; P.innerHTML=""; } }, rm?0:240);
}
if(!window.__featWire){
  window.__featWire=1;
  document.addEventListener("click",function(e){
    const el=e.target&&e.target.closest?e.target:null; if(!el) return;
    if(el.closest("[data-feat-close]")){ e.preventDefault(); featClose(); return; }
    const c=el.closest("[data-feat]");
    if(c){ e.preventDefault(); featOpen(c.getAttribute("data-feat")); }
  });
  document.addEventListener("keydown",function(e){
    if(e.key!=="Enter"&&e.key!==" ") return;
    const el=e.target&&e.target.closest?e.target:null; if(!el) return;
    const c=el.closest("[data-feat]");
    if(c){ e.preventDefault(); featOpen(c.getAttribute("data-feat")); }
  });
}
function viewLanding(){
  const unavail=!!(S.pub&&S.pub.unavailable);
  const st=(S.pub&&S.pub.stats)||{};
  const guilds=(S.pub&&S.pub.guilds)||[];
  const premium=(S.pub&&S.pub.premium_count)||0;
  const sg=Number(st.guilds||0), tm=Number((S.pub&&S.pub.total_members)||0);
  const invite=PROMO_INVITE;
  const cmds=61;
  const card=g=>{
    const icon=g.icon?`<img src="${g.icon}" alt="" loading="lazy" />`:`<div class="ph">${esc((g.name||"?").slice(0,2))}</div>`;
    return `<div class="mq-card">${icon}<div><div class="mq-name" dir="auto">${esc(g.name||"")}</div><div class="mq-meta">${fmt(g.members)} ${t("members")}</div></div></div>`;
  };
  const mq=guilds.length?`
    <div class="head"><div><h2>${t("top_servers")}</h2><p>${t("land_top_sub")}</p></div></div>
    <div class="mq" dir="ltr"><div class="mq-track">${guilds.map(card).join("")}<span aria-hidden="true" style="display:contents">${guilds.map(card).join("")}</span></div></div>`:"";
  const defs=featDefs();
  const feats=Object.keys(defs).map(function(k,i){
    const d=defs[k];
    return `<div class="fcard" role="button" tabindex="0" data-feat="${k}" aria-expanded="false" aria-controls="featPanel" style="--i:${i}" onpointermove="fcardMove(event,this)" onpointerdown="fcardDown(this)" onpointerup="fcardUp(this)" onpointerleave="fcardOut(this)" onpointercancel="fcardOut(this)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();featOpen('${k}')}"><span class="ico">${SVG[d.ico]||""}</span><h4>${t(d.t)}</h4><p>${t(d.s)}</p><span class="fmore">${t("f_more")}${SVG.chevron}</span></div>`;
  }).join("");
  return `
  <div class="land fade">
    <section class="card land-hero">
      <span class="hero-badge">${t("land_badge")}</span>
      <img src="assets/cars/logo.webp" alt="PromoBot" />
      <h1>PromoBot</h1>
      <p>${t("land_sub")}</p>
      <div class="hero-cta">
        <a class="btn btn-primary" target="_blank" rel="noopener" href="${invite}">${t("invite_bot")}</a>
        <a class="btn btn-ghost" href="${API}/auth">${t("login")}</a>
      </div>
      ${unavail?`<div style="margin-top:10px;font-size:12px;color:var(--muted)">${t("stats_unavail_note")}</div>`:""}
      <div class="hero-stats">
        <div><b>${sg>0?fmt(sg):"—"}</b><span>${t("land_servers")}</span></div>
        <div><b>${cmds}</b><span>${t("land_cmds")}</span></div>
        <div><b>${tm>0?fmt(tm):(premium>0?fmt(premium):"—")}</b><span>${tm>0?t("land_members"):t("land_premium_short")}</span></div>
      </div>
    </section>
    ${mq}
    <div class="head"><div><h2>${t("land_feat_title")}</h2><p>${t("land_feat_sub")}</p></div></div>
    <div class="feat-grid">${feats}</div>
    <div id="featPanel" class="fpanel" hidden></div>
    <div class="head"><div><h2>${t("shots_title")}</h2><p>${t("shots_sub")}</p></div></div>
    <div class="shots">
      <figure class="card shot"><img src="assets/bot-panel.png?v=4" alt="ticket panel" loading="lazy" /><figcaption>${t("shots_panel")}</figcaption></figure>
      <figure class="card shot"><img src="assets/bot-ticket.png?v=4" alt="ticket" loading="lazy" /><figcaption>${t("shots_ticket")}</figcaption></figure>
      <figure class="card shot"><img src="assets/bot-top.png?v=4" alt="top" loading="lazy" /><figcaption>${t("shots_top")}</figcaption></figure>
    </div>
  </div>`;
}


function viewLogin(){
  return `
  <section class="card hero fade">
    <img class="hero-logo" src="assets/cars/logo.webp" alt="PromoBot" />
    <h1>${t("hero_title")}</h1>
    <p>${t("hero_sub")}</p>
    <div style="margin-top:22px">
      <a class="btn btn-primary" href="${API}/auth">${t("login")}</a>
    </div>
  </section>`;
}

function viewHome(){
  const me=S.me, st=(me&&me.stats)||{};
  const prem=me&&me.premium||{};
  const dailyReady = Number(me.daily_ready_at||0) <= Date.now();
  const guildCount = (S.needsLogin || !S.guilds) ? null : S.guilds.filter(g=>g.has_bot).length;
  return `
  <section class="card fade" style="padding:22px 18px 20px;margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:13px">
      <img class="ava" style="width:52px;height:52px" src="${me.avatar_url}" alt="" />
      <div style="min-width:0">
        <div style="font-weight:800;font-size:17px">${me.display_name}</div>
        <div style="color:var(--muted);font-size:12.5px;direction:ltr;text-align:start">@${me.username}</div>
      </div>
      <div style="margin-inline-start:auto;text-align:end">
        <span class="tag ${prem.active?"bot":"muted"}">${prem.active?SVG.star+t("premium_active"):t("premium_off")}</span>
        ${prem.active?`<div style="color:var(--muted);font-size:11px;margin-top:6px">${t("premium_until")} ${dateStr(prem.expires_at)}</div>`:""}
      </div>
    </div>
  </section>

  <section class="card hero fade">
    <div class="balance-label">${t("balance")}</div>
    <div class="balance"><span class="diamond"></span>${me.balance_pending?"—":fmt(me.diamonds)}</div>
    ${me.balance_pending?`<div class="pbBalWait" style="font-size:11.5px;color:var(--muted);margin-top:6px">${(document.documentElement.lang||"ar").indexOf("ar")===0?"جارٍ التحديث…":"Updating…"}</div>`:""}
    <div style="margin-top:22px">
      <button class="btn btn-primary" id="claimBtn" ${(me.claim_pending||!dailyReady)?"disabled":""} data-ready-at="${Number(me.daily_ready_at||0)}">
        ${me.claim_pending?t("claiming"):(dailyReady?t("claim"):t("daily_next")+" <span class=\"clock\" id=\"dailyClock\">--:--:--</span>")}
      </button>
    </div>
  </section>

  <div class="grid">
    <div class="card stat">
      <div class="k">${t("stat_servers")}</div>
      <div class="v">${guildCount==null?"—":fmt(guildCount)}</div>
      <div class="s">${S.needsLogin?`<a href="${API}/auth?prompt=consent" style="color:var(--neon);font-weight:700">${t("relogin")}</a>`:t("stat_servers_s")}</div>
    </div>
    <div class="card stat">
      <div class="k">${t("stat_protect")}</div>
      <div class="v ${Number(st.protection||0)>0?"ok":""}">${Number(st.protection||0)>0?fmt(st.protection):"—"}</div>
      <div class="s">${t("stat_protect_s")}</div>
    </div>
  </div>

  <div class="card stat" style="margin-top:12px">
    <div class="k">${t("stat_bot")}</div>
    <div class="v"><span class="dot ${(S.pub&&S.pub.unavailable)?"":(st.online?"":"off")}"></span>${(S.pub&&S.pub.unavailable)?t("stat_unavail"):(st.online?(st.tag||t("stat_bot_on")):t("stat_bot_off"))}</div>
    <div class="s">${st.guilds!=null?fmt(st.guilds)+" "+t("stat_servers_s"):""}</div>
  </div>

  ${S.myProfile?(()=>{const mp=S.myProfile; const ti=tierOfRep(mp.rep,S.tiers); return `<section class="card pad fade" style="margin-top:12px">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px">
      <b style="font-size:13.5px">${t("hm_progress")}</b>
      <a href="#/u/${mp.id}" style="color:var(--neon);font-size:12px;text-decoration:none">${t("pf_open")}</a>
    </div>
    <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-bottom:6px">
      <span>${t("hm_level")} ${fmt(mp.level)}</span><span>${fmt((mp.xp&&mp.xp.total)||0)} XP</span>
    </div>
    <div class="pbar"><i style="width:${(mp.xp&&mp.xp.pct)||0}%"></i></div>
    <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin:11px 0 6px">
      <span>${t("hm_rep")} ${fmt(mp.rep)}${ti.cur?" · "+esc(LANG==="en"?ti.cur.en:ti.cur.ar):""}</span>
      <span>${ti.next?`${t("hm_next")} ${esc(LANG==="en"?ti.next.en:ti.next.ar)}: ${fmt(Math.max(0,(ti.to||0)-(mp.rep||0)))}`:"MAX"}</span>
    </div>
    <div class="pbar"><i style="width:${ti.pct}%"></i></div>
    <div class="tk-actions" style="margin-top:12px">
      <a class="btn" href="#/shop" style="width:auto;padding:9px 16px;text-decoration:none">${t("hm_shop")}</a>
      <a class="btn" href="#/ranks" style="width:auto;padding:9px 16px;text-decoration:none">${t("hm_ranks")}</a>
    </div>
  </section>`;})():""}

  <div class="head"><div><h2>${t("shots_title")}</h2><p>${t("shots_sub")}</p></div></div>
  <div class="shots">
    <figure class="card shot"><img src="assets/bot-panel.png?v=4" alt="ticket panel" loading="lazy" /><figcaption>${t("shots_panel")}</figcaption></figure>
    <figure class="card shot"><img src="assets/bot-ticket.png?v=4" alt="ticket" loading="lazy" /><figcaption>${t("shots_ticket")}</figcaption></figure>
    <figure class="card shot"><img src="assets/bot-top.png?v=4" alt="top" loading="lazy" /><figcaption>${t("shots_top")}</figcaption></figure>
  </div>`;
}

function viewServers(){
  if(S.needsLogin){
    return `<section class="card pad fade" style="text-align:center">
      <p style="color:var(--muted);font-size:13.5px;line-height:1.9;margin:0 0 18px">${t("needs_login")}</p>
      <a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a>
    </section>`;
  }
  const list=S.guilds;
  const head=`<div class="head"><div><h2>${t("servers_title")}</h2><p>${t("servers_sub")}</p></div>
    ${list?`<span class="count">${fmt(list.length)}</span>`:""}</div>`;
  if(!list) return head+`<div class="list">${'<div class="skel"></div>'.repeat(4)}</div>`;
  if(!list.length) return head+`<div class="card empty">${t("empty_servers")}</div>`;
  const rows=list.map(g=>{
    const tags=[
      g.owner?`<span class="tag admin">${t("tag_owner")}</span>`:(g.admin?`<span class="tag admin">${t("tag_admin")}</span>`:`<span class="tag muted">${t("tag_member")}</span>`),
      g.has_bot?`<span class="tag bot">${t("tag_bot")}</span>`:`<span class="tag muted">${t("tag_nobot")}</span>`,
      g.protected?`<span class="tag prot">${t("tag_prot")}</span>`:""
    ].join("");
    const icon=g.icon?`<img class="gicon" src="${g.icon}" alt="" />`:`<div class="gicon ph">${(g.name||"?").slice(0,2).toUpperCase()}</div>`;
    const act = g.has_bot
      ? `<button class="mini" data-manage="${g.id}">${t("manage")}</button>`
      : `<button class="mini invite" data-invite="${g.id}">${t("invite")}</button>`;
    return `<div class="card guild">${icon}
      <div class="gmain"><div class="gname">${g.name}</div><div class="gsub">${tags}</div></div>
      <div class="gact">${act}</div></div>`;
  }).join("");
  return head+`<div class="list">${rows}</div>`;
}

function viewServer(d){
  const info=d.info||{};
  const tags=[d.admin?`<span class="tag admin">${t("tag_admin")}</span>`:`<span class="tag muted">${t("tag_member")}</span>`,
              d.has_bot?`<span class="tag bot">${t("tag_bot")}</span>`:`<span class="tag muted">${t("tag_nobot")}</span>`,
              d.protected?`<span class="tag prot">${t("tag_prot")}</span>`:""].join("");
  const icon=d.icon?`<img class="gicon" style="width:64px;height:64px;border-radius:18px" src="${d.icon}" alt="" />`
                   :`<div class="gicon ph" style="width:64px;height:64px;border-radius:18px">${(d.name||"?").slice(0,2).toUpperCase()}</div>`;
  const stats = d.has_bot ? `
    <div class="grid" style="margin-top:12px">
      <div class="card stat"><div class="k">${t("server_members")}</div><div class="v">${info.members!=null?fmt(info.members):"—"}</div></div>
      <div class="card stat"><div class="k">${t("server_online")}</div><div class="v ok">${info.online!=null?fmt(info.online):"—"}</div></div>
      <div class="card stat"><div class="k">${t("server_boosts")}</div><div class="v">${info.boosts!=null?fmt(info.boosts):"—"}</div></div>
      <div class="card stat"><div class="k">${t("server_created")}</div><div class="v" style="font-size:15px">${info.created_at?dateStr(info.created_at):"—"}</div></div>
    </div>` : "";
  return `
  <div class="head" style="margin-top:6px"><a class="mini invite" href="#/servers" style="text-decoration:none">← ${t("server_back")}</a></div>
  <section class="card pad fade">
    <div style="display:flex;align-items:center;gap:14px">
      ${icon}
      <div style="min-width:0"><div style="font-weight:800;font-size:18px">${d.name}</div><div class="gsub" style="margin-top:7px">${tags}</div></div>
    </div>
    ${d.manage?"":`<p style="color:var(--muted);font-size:12.5px;line-height:1.8;margin:14px 0 0">${t("no_perm")}</p>`}
    ${stats}
    <div style="display:flex;flex-direction:column;gap:9px;margin-top:16px">
      <button class="btn gold-btn" id="protSetupBtn" data-guild="${d.id}">${t("prot_setup")}${(S.me&&S.me.premium&&S.me.premium.active)?"":' <span class="lock">'+SVG.lock+'</span>'}</button>
      <a class="btn btn-ghost" target="_blank" rel="noopener" href="https://discord.com/channels/${d.id}">${t("open_discord")}</a>
      <a class="btn btn-ghost" target="_blank" rel="noopener" href="https://discord.com/channels/${d.id}">${t("discord_settings")}</a>
      ${d.has_bot?"":`<a class="btn btn-primary" target="_blank" rel="noopener" href="${d.invite}">${t("invite")}</a>`}
    </div>
  </section>`;
}

/* ---------------- البريد ---------------- */
async function refreshMailBadge(){
  try{
    const dot=document.getElementById("mailDot");
    if(!dot||!token()) return;
    const {data}=await api("/api/mail");
    const n=Number((data&&data.unread)||0);
    dot.textContent=n>99?"99+":String(n);
    dot.style.display=n>0?"flex":"none";
  }catch(_){}
}
setInterval(function(){ try{ if(token()) refreshMailBadge(); }catch(_){} }, 300000);
async function openMail(){
  const wrap=$("modalWrap"), modal=$("modal");
  wrap.classList.add("on");
  modal.innerHTML=`<h3>${t("mail_title")}</h3><div class="sub">${t("mail_sub")}</div><div class="skel" style="height:90px;margin-top:12px"></div>`;
  let list=[];
  try{ const {data}=await api("/api/mail"); list=(data&&data.messages)||[]; }catch(e){ list=[]; }
  const rows=list.length? list.map(m=>`<div class="card" style="padding:12px;margin-top:8px">
      <div style="font-size:13px;line-height:1.9">${String(m.message||"").replace(/[<>&]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;"}[c]))}</div>
      <div style="color:var(--muted);font-size:11px;margin-top:8px">${m.sentAt?dateStr(m.sentAt):""}${m.expiresAt?" · "+t("mail_until")+" "+dateStr(m.expiresAt):""}</div>
    </div>`).join("") : `<div class="card empty" style="margin-top:12px">${t("mail_none")}</div>`;
  modal.innerHTML=`<h3>${t("mail_title")}</h3><div class="sub">${t("mail_sub")}</div>${rows}
    <div class="actions" style="margin-top:14px"><button class="btn btn-ghost" data-close>${t("close")}</button></div>`;
  try{ await api("/api/mail/read",{method:"POST",body:"{}"}); }catch(_){}
  const dot=document.getElementById("mailDot"); if(dot) dot.style.display="none";
}

/* ---------------- استرداد الكود ---------------- */
function ctlEmbedFields(prefix, e, label){
  return `<div class="card pad fade" style="margin-bottom:12px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
      <b style="font-size:14px">${label}</b>
      <label style="display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted)"><input type="checkbox" id="${prefix}Enabled" ${e.enabled?"checked":""} />${t("ctl_enabled")}</label>
    </div>
    <label class="lbl">${t("ctl_channel")}</label><select class="inp" id="${prefix}Channel">${tkOpts(tkAssets().channels, e.channelId, t("ctl_no_channel"))}</select>
    <label class="lbl">${t("ctl_title")}</label><input class="inp" id="${prefix}Title" value="${esc(e.title||"")}" placeholder="${esc(t("ctl_joined"))}" />
    <label class="lbl">${t("ctl_desc")}</label><textarea class="inp" id="${prefix}Desc" rows="3">${esc(e.desc||"")}</textarea>
    <div style="display:flex;gap:8px;align-items:flex-end">
      <div><label class="lbl">${t("ctl_color")}</label><input class="inp" id="${prefix}Color" type="color" value="${esc(e.color||"#00ff5e")}" style="width:90px;padding:4px;height:42px" /></div>
      <div style="flex:1"><label class="lbl">${t("ctl_image")}</label><input class="inp" id="${prefix}Image" value="${esc(e.image||"")}" placeholder="https://…" /></div>
    </div>
    <div style="display:flex;gap:8px">
      <div style="flex:1"><label class="lbl">${t("ctl_thumb")}</label><input class="inp" id="${prefix}Thumb" value="${esc(e.thumb||"")}" placeholder="https://…" /></div>
      <div style="flex:1"><label class="lbl">${t("ctl_footer")}</label><input class="inp" id="${prefix}Footer" value="${esc(e.footer||"")}" /></div>
    </div>
    <details style="margin-top:10px"><summary style="cursor:pointer;color:var(--neon);font-size:12px">${t("ctl_vars")}</summary>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${["{user}","{user.name}","{user.displayname}","{user.id}","{user.avatar}","{user.createdat}","{user.joinedat}","{server}","{server.id}","{memberCount}","{boostcount}","{channel}","{date}","{time}"].map(v=>`<code style="background:rgba(0,255,94,.08);border:1px solid rgba(0,255,94,.25);border-radius:6px;padding:3px 7px;font-size:11px;color:var(--neon)">${v}</code>`).join("")}</div>
      <p style="color:var(--muted);font-size:11.5px;margin:8px 0 0">${t("ctl_vars_hint")}</p>
    </details>
  </div>`;
}
function embedDraftFields(idPrefix, e){
  e=e||{};
  return `<label class="lbl">${t("emb_channel")}</label><select class="inp" id="${idPrefix}Channel">${tkOpts(tkAssets().channels, e.channelId, t("ctl_no_channel"))}</select>
  <label class="lbl">${t("ctl_title")}</label><input class="inp" id="${idPrefix}Title" value="${esc(e.title||"")}" />
  <label class="lbl">${t("ctl_desc")}</label><textarea class="inp" id="${idPrefix}Desc" rows="3">${esc(e.desc||"")}</textarea>
  <div style="display:flex;gap:8px;align-items:flex-end">
    <div><label class="lbl">${t("ctl_color")}</label><input class="inp" id="${idPrefix}Color" type="color" value="${esc(e.color||"#00ff5e")}" style="width:90px;padding:4px;height:42px" /></div>
    <div style="flex:1"><label class="lbl">${t("ctl_image")}</label><input class="inp" id="${idPrefix}Image" value="${esc(e.image||"")}" placeholder="https://…" /></div>
  </div>
  <div style="display:flex;gap:8px">
    <div style="flex:1"><label class="lbl">${t("ctl_thumb")}</label><input class="inp" id="${idPrefix}Thumb" value="${esc(e.thumb||"")}" placeholder="https://…" /></div>
    <div style="flex:1"><label class="lbl">${t("ctl_footer")}</label><input class="inp" id="${idPrefix}Footer" value="${esc(e.footer||"")}" /></div>
  </div>`;
}
function readDraft(idPrefix){
  const v=(id)=>{ const el=$(id); return el?el.value.trim():""; };
  return { channelId:v(idPrefix+"Channel")||null, title:v(idPrefix+"Title"), desc:v(idPrefix+"Desc"), color:v(idPrefix+"Color")||"#00ff5e", image:v(idPrefix+"Image")||null, thumb:v(idPrefix+"Thumb")||null, footer:v(idPrefix+"Footer") };
}
function viewEmbed(){
  const head=`<div class="head"><div><h2>${t("emb_title")}</h2><p>${t("emb_sub")}</p></div>${guildTargetChip()}</div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  if(!S.protGuild) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("tickets_pick_server")}</p><a class="btn btn-primary" href="#/servers">${t("nav_servers")}</a></div>`;
  if(S.ctlErr) return head+`<div class="card empty" style="text-align:center;padding:22px">
    <p style="color:#ff9b9b;font-size:13px;margin:0 0 8px">ما عندك صلاحية إدارة في هذا السيرفر (تحتاج Administrator أو Manage Server).</p>
    <p style="color:var(--muted);font-size:12px;margin:0 0 14px">تقدر تستخدم «تذاكري» وتفتح تذاكرك، وتعبّي الاستمارات من روابطها أو من ديسكورد.</p>
    <a class="btn btn-primary" href="#/tickets">تذاكري</a>
    <a class="btn btn-ghost" href="#/servers">تغيير السيرفر</a>
  </div>`;
  if(!S.ctl) return head+'<div class="list"><div class="skel" style="height:240px"></div></div>';
  const saved=(S.ctl.embeds||[]);
  return head+`
  <div class="card pad fade" style="margin-bottom:12px">
    <b style="font-size:14px">${t("emb_new")}</b>
    <label class="lbl">${t("emb_name")}</label><input class="inp" id="embName" placeholder="${t("emb_name_ph")}" />
    ${embedDraftFields("embN", {})}
    <div class="tk-actions"><button class="btn btn-primary" id="embAdd" style="width:auto;padding:11px 24px">${t("emb_save_new")}</button><button class="btn btn-ghost" id="embSendNow">${t("ctl_send_now")}</button></div>
  </div>
  <div class="card pad fade">
    <b style="font-size:14px">${t("emb_saved")}</b>
    ${saved.length?saved.map(e=>`<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;border-top:1px solid rgba(0,255,94,.12);padding:10px 0">
      <div><b style="font-size:13px">${esc(e.name||"—")}</b><p style="color:var(--muted);font-size:11.5px;margin:3px 0 0">${esc(e.title||"")}</p></div>
      <div style="display:flex;gap:6px"><button class="btn btn-ghost" data-emb-send="${esc(e.id)}" style="width:auto;padding:8px 14px">${t("ctl_send_now")}</button><button class="btn btn-ghost" data-emb-del="${esc(e.id)}" style="width:auto;padding:8px 14px">${t("emb_delete")}</button></div>
    </div>`).join(""):`<p style="color:var(--muted);font-size:12px;margin:10px 0 0">${t("emb_none")}</p>`}
  </div>`;
}
function bindEmbed(){
  const sendEmbed=async(embed)=>{
    if(!embed.channelId){ toast(t("ctl_no_channel"),true); return false; }
    const {ok,data}=await api("/api/control?guildId="+encodeURIComponent(S.protGuild),{method:"POST",body:JSON.stringify({kind:"control_send_embed",payload:{channelId:embed.channelId,embed}})});
    if(!ok) toast(t("err_generic")+" ("+((data&&data.error)||"")+")",true);
    return ok;
  };
  const saveCfg=async(embeds)=>{
    const cfg=Object.assign({}, S.ctl, { embeds });
    const {ok,data}=await api("/api/control?guildId="+encodeURIComponent(S.protGuild),{method:"POST",body:JSON.stringify({kind:"control_save",payload:{config:cfg}})});
    if(!ok) toast(t("err_generic")+" ("+((data&&data.error)||"")+")",true);
    return ok;
  };
  const rerender=async()=>{ await loadControl(); if(currentRoute==="embed"){ $("view").innerHTML=viewEmbed(); bindEmbed(); } };
  const add=$("embAdd");
  if(add) add.addEventListener("click", async ()=>{
    const d=readDraft("embN");
    const name=(($("embName")||{}).value||"").trim()||d.title||"embed";
    const list=(S.ctl.embeds||[]).slice();
    list.push(Object.assign({id:"e"+Date.now().toString(36), name}, d));
    add.disabled=true;
    if(await saveCfg(list)){ toast(t("saved")); await new Promise(r=>setTimeout(r,3000)); await rerender(); }
    add.disabled=false;
  });
  const sendNow=$("embSendNow");
  if(sendNow) sendNow.addEventListener("click", async ()=>{
    const d=readDraft("embN");
    if(!d.title && !d.desc){ toast(t("ctl_need_content"),true); return; }
    sendNow.disabled=true;
    if(await sendEmbed(d)) toast(t("ctl_sent"));
    sendNow.disabled=false;
  });
  document.querySelectorAll("[data-emb-send]").forEach(b=>b.addEventListener("click", async ()=>{
    const e=(S.ctl.embeds||[]).find(x=>x.id===b.dataset.embSend);
    if(!e) return;
    b.disabled=true;
    if(await sendEmbed(e)) toast(t("ctl_sent"));
    b.disabled=false;
  }));
  document.querySelectorAll("[data-emb-del]").forEach(b=>b.addEventListener("click", async ()=>{
    const list=(S.ctl.embeds||[]).filter(x=>x.id!==b.dataset.embDel);
    b.disabled=true;
    if(await saveCfg(list)){ toast(t("saved")); await new Promise(r=>setTimeout(r,3000)); await rerender(); }
    b.disabled=false;
  }));
}
const CMD_CATS={
  daily:"Currency",diamonds:"Currency",latesttransfers:"Currency",top:"Currency",
  avatar:"General",banner:"General",help:"General",language:"General",myinv:"General","my-xp":"General",roles:"General",server:"General","top-invites":"General",user:"General",
  ban:"Modarator",blacklist:"Modarator",clear:"Modarator",come:"Modarator",embed:"Modarator",giveaway:"Modarator",hide:"Modarator",kick:"Modarator",lock:"Modarator",mute:"Modarator",pickup:"Modarator","remove-role":"Modarator",role:"Modarator",say:"Modarator",send:"Modarator","set-blacklist-role":"Modarator",timeout:"Modarator",unhide:"Modarator",unlock:"Modarator",
  createrolemenu:"Premium","give-rep":"Premium","temp-channel":"Premium",temprank:"Premium"
};
function cmdCat(c){ return c.category || CMD_CATS[c.original] || "General"; }
function cmdCatLabel(cat){
  const map={Currency:"العملة",General:"عام",Modarator:"الإدارة",Premium:"بريميوم"};
  return map[cat]||cat||"أخرى";
}
function cmdState(kind, text){
  S.cmdState={kind:kind,text:text};
  paintCmdState();
}
function paintCmdState(){
  const el=$("cmdSaveState");
  if(!el) return;
  const st=S.cmdState||null;
  if(!st){ el.style.display="none"; el.textContent=""; return; }
  el.style.display="block";
  el.textContent=st.text;
  el.style.color = st.kind==="ok" ? "var(--neon)" : st.kind==="err" ? "#ff6b6b" : st.kind==="wait" ? "var(--gold)" : "var(--muted)";
}
function guildTargetName(){
  const gid=String(S.protGuild||"");
  if(!gid) return "";
  const g=(S.guilds||[]).find(function(x){return String(x.id)===gid;});
  if(g&&g.name) return g.name;
  if(!S.guilds) return "";
  return gid;
}
function guildTargetLoading(){
  if(!S.protGuild || S.guilds) return false;
  if(!window.__gtLoad){
    window.__gtLoad=1;
    try{ loadGuilds().then(function(){ if(typeof render==="function") render(); }).catch(function(){}); }catch(e){}
  }
  return true;
}
function guildTargetChip(){
  const gid=String(S.protGuild||"");
  if(!gid) return "";
  const dot='<span style="width:6px;height:6px;border-radius:50%;background:var(--neon);flex:0 0 auto"></span>';
  const box='display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:var(--muted);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:5px 10px;max-width:100%;flex:0 0 auto';
  const nm=guildTargetName();
  if(!nm){
    guildTargetLoading();
    return '<span class="gtarget" title="'+esc(gid)+'" style="'+box+'">'+dot+'<span style="display:inline-block;width:72px;height:9px;border-radius:4px;background:rgba(255,255,255,.14)"></span></span>';
  }
  return '<span class="gtarget" title="'+esc(gid)+'" style="'+box+'">'+dot+'<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:44vw">'+esc(t("guild_target_short"))+': <b style="color:var(--neon)">'+esc(nm)+'</b></span></span>';
}
function guildTargetSelect(id){
  const list=(S.guilds||[]).filter(function(g){return g&&g.id;});
  if(!list.length) return "";
  const cur=String(S.protGuild||"");
  const opts=list.map(function(g){return `<option value="${esc(g.id)}"${String(g.id)===cur?" selected":""}>${esc(g.name||g.id)}</option>`;}).join("");
  return `<select class="inp" id="${id}" style="margin:0;max-width:240px;font-size:12px">${opts}</select>`;
}
function cmdRow(c){
  const ov=((S.cmds&&S.cmds.overrides&&S.cmds.overrides.commands)||{})[c.original]||{};
  const on=c.enabled!==false;
  const word=c.alias||"";
  return `<div class="cmd-row" data-row="${esc((c.name||"")+" "+(c.description||"")+" "+(c.original||"")+" "+word)}">
    <div class="cmd-main">
      <b class="cmd-name"><span class="cmd-slash">/${esc(c.name)}</span></b>
      <p class="cmd-desc">${esc(c.description||"")}</p>
    </div>
    <div class="cmd-tools">
      <input class="inp cmd-word" data-cmd="${esc(c.original)}" data-f="name" value="${esc(word)}" placeholder="${esc(c.name)}" title="${esc(t("cmd_word"))}" />
      <label class="cmd-tog"><input type="checkbox" data-cmd="${esc(c.original)}" data-f="enabled" ${on?"checked":""} /><span data-cmd="${esc(c.original)}" data-f="enabledlabel" style="color:${on?"var(--neon)":"var(--muted)"}">${on?t("cmd_enabled"):t("cmd_disabled")}</span></label>
      <label class="cmd-tog muted"><input type="checkbox" data-cmd="${esc(c.original)}" data-f="noprefix" ${c.noPrefix?"checked":""} />${t("cmd_noprefix")}</label>
    </div>
  </div>`;
}
function viewCmds(){
  const head=`<div class="head"><div><h2>${t("cmds_title")}</h2><p>${t("cmds_sub")}</p></div>${guildTargetChip()}</div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  if(!S.protGuild) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("tickets_pick_server")}</p><a class="btn btn-primary" href="#/servers">${t("nav_servers")}</a></div>`;
  if(!S.cmds) return head+'<div class="list"><div class="skel" style="height:240px"></div></div>';
  const ovCmds=((S.cmds.overrides&&S.cmds.overrides.commands)||{});
  const botList=(S.cmds.list||[]);
  const list=botList.length?botList:Object.keys(ovCmds).map((orig)=>{
    const o=ovCmds[orig]||{};
    return { name:orig, alias:(o.alias||""), original:orig, description:"", noPrefix:!!o.noPrefix, enabled:o.enabled!==false };
  });
  const ovAll=(S.cmds.overrides||{});
  const pre = ovAll.saved ? (ovAll.prefix||"") : (ovAll.prefix || "!");
  const cats={};
  list.forEach(c=>{ const k=cmdCat(c); (cats[k]=cats[k]||[]).push(c); });
  const order=["General","Currency","Modarator","Premium"];
  const catKeys=Object.keys(cats).sort((a,b)=>{
    const ia=order.indexOf(a), ib=order.indexOf(b);
    return (ia<0?99:ia)-(ib<0?99:ib) || a.localeCompare(b);
  });
  const groups=catKeys.map(k=>`<section class="card pad fade" style="margin-bottom:12px" data-group="${esc(k)}">
    <div class="cmds-group-head">
      <b>${esc(cmdCatLabel(k))}</b>
      <span>${cats[k].length}</span>
    </div>
    ${cats[k].map(cmdRow).join("")}
  </section>`).join("");
  return head+`
  <section class="card pad fade" style="margin-bottom:12px">
    <b style="font-size:14px">${t("cmds_settings")}</b>
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0 0">
      <label class="lbl" style="margin:0">${esc(t("guild_target_choose"))}</label>
      ${guildTargetSelect("cmdGuild")||`<b style="font-size:12px;color:var(--neon)">${esc(guildTargetName())||"\u2026"}</b>`}
    </div>
    <div class="cmds-pref">
      <div class="cmds-pref-f"><label class="lbl">${t("cmds_prefix")}</label><input class="inp" id="cmdPrefix" maxlength="3" value="${esc(pre)}" placeholder="!" style="margin:0" /></div>
      <button class="btn btn-primary" id="cmdPrefixUpdate">${t("cmds_update")}</button>
    </div>
    <p id="cmdPrefixWarn" style="display:none;color:var(--gold);font-size:11.5px;margin:6px 0 0">${t("cmds_no_slash")}</p>
    <p style="color:var(--muted);font-size:11.5px;margin:8px 0 0">${t("cmds_how_body")}</p>
    <p style="color:var(--muted);font-size:11.5px;margin:4px 0 0">${t("cmds_enabled_hint")}</p>
    <p style="color:var(--gold);font-size:11.5px;margin:4px 0 0">${t("cmds_slash_untouched")}</p>
  </section>
  <div class="cmds-search">
    <input class="inp" id="cmdSearch" placeholder="${t("cmds_search")}" />
    <span class="cmds-count">${t("cmds_count")}: ${list.length}</span>
  </div>
  ${list.length?groups:`<div class="card empty">${t("cmds_empty")}</div>`}
  <div class="cmds-save" style="flex-wrap:wrap;gap:8px"><span style="display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:var(--muted);margin-inline-end:auto;min-width:0"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t("guild_target_short"))}: <b style="color:var(--neon)">${esc(guildTargetName())||"\u2026"}</b></span></span><button class="btn btn-primary" id="cmdSave">${t("save_btn")}</button></div>
  <div id="cmdSaveState" style="display:none;font-size:11.5px;margin:8px 2px 0;text-align:center"></div>`;
}
function cmdsWarn(msg){
  const w=$("cmdPrefixWarn");
  if(w){ w.textContent=msg; w.style.display="block"; }
  toast(msg, true);
}
function cmdsCollect(){
  const commands=Object.assign({}, ((S.cmds&&S.cmds.overrides&&S.cmds.overrides.commands)||{}));
  document.querySelectorAll('input[data-f="name"]').forEach((el)=>{
    const orig=el.dataset.cmd;
    const noP=document.querySelector(`input[data-cmd="${CSS.escape(orig)}"][data-f="noprefix"]`);
    const en=document.querySelector(`input[data-cmd="${CSS.escape(orig)}"][data-f="enabled"]`);
    commands[orig]={ alias:(el.value||"").trim(), noPrefix: !!(noP&&noP.checked), enabled: !(en&&!en.checked) };
  });
  return commands;
}
async function cmdsSave(){
  const preVal=(($("cmdPrefix")||{}).value||"").trim();
  if(preVal.includes("/")){ cmdsWarn(t("cmds_no_slash")); return false; }
  const commands=cmdsCollect();
  const bad=Object.entries(commands).find(([,v])=>String(v.alias||"").includes("/"));
  if(bad){ cmdsWarn(t("cmds_no_slash_word")); return false; }
  const gid=String(S.protGuild||"");
  const gname=guildTargetName()||gid;
  cmdState("run", t("cmds_state_saving")+" "+gname);
  const {ok,data}=await api("/api/commands?guildId="+encodeURIComponent(gid),{method:"POST",body:JSON.stringify({overrides:{prefix:preVal,commands}})});
  if(!ok){ cmdState("err", t("cmds_state_failed")+" ("+((data&&data.error)||"")+")"); toast(t("err_generic")+" ("+((data&&data.error)||"")+")",true); return false; }
  const jobId=(data&&(data.job||data.id))||null;
  const j=jobId?await waitJob(jobId,15000):null;
  const st=(j&&j.status)||"";
  if(st==="done"){ cmdState("ok", t("cmds_state_saved")+" "+gname); toast(t("cmds_state_saved")+" "+gname); }
  else if(st && st!=="pending" && st!=="running"){ cmdState("err", t("cmds_state_failed")+": "+((j&&j.error)||st)); toast(t("cmds_state_failed"),true); }
  else { cmdState("wait", t("cmds_state_pending")+" \u00b7 "+gname); toast(t("cmds_state_pending")); }
  await loadCmds();
  if(currentRoute==="cmds"){ $("view").innerHTML=viewCmds(); bindCmds(); }
  return st==="done";
}
function bindCmds(){
  const save=$("cmdSave");
  const gsel=$("cmdGuild");
  if(gsel){
    gsel.addEventListener("change", async ()=>{
      const v=gsel.value||"";
      if(!v || v===S.protGuild) return;
      saveGuild(v); S.cmds=null; S.cmdState=null;
      $("view").innerHTML=viewCmds();
      await loadCmds();
      if(currentRoute==="cmds"){ $("view").innerHTML=viewCmds(); bindCmds(); }
      toast(t("guild_target_switched")+": "+guildTargetName());
    });
  }
  if(!S.guilds){ loadGuilds().then(()=>{ if(currentRoute==="cmds"){ $("view").innerHTML=viewCmds(); bindCmds(); } }).catch(()=>{}); }
  paintCmdState();
  if(!save) return;
  const pre=$("cmdPrefix");
  if(pre) pre.addEventListener("input", ()=>{
    if(pre.value.includes("/")){ pre.value=pre.value.replace(/\//g,"").slice(0,3); cmdsWarn(t("cmds_no_slash")); }
  });
  document.querySelectorAll('input[data-f="name"]').forEach((el)=>el.addEventListener("input", ()=>{
    if(el.value.includes("/")){ el.value=el.value.replace(/\//g,""); cmdsWarn(t("cmds_no_slash_word")); }
  }));
  document.querySelectorAll('input[data-f="enabled"]').forEach((el)=>el.addEventListener("change",()=>{
    const lab=document.querySelector(`span[data-cmd="${CSS.escape(el.dataset.cmd)}"][data-f="enabledlabel"]`);
    if(lab){ lab.textContent = el.checked ? t("cmd_enabled") : t("cmd_disabled"); lab.style.color = el.checked ? "var(--neon)" : "var(--muted)"; }
  }));
  const upd=$("cmdPrefixUpdate");
  if(upd) upd.addEventListener("click", async ()=>{
    const old=upd.textContent; upd.disabled=true; upd.textContent=t("saving");
    await cmdsSave();
    upd.disabled=false; upd.textContent=old;
  });
  const search=$("cmdSearch");
  if(search) search.addEventListener("input", ()=>{
    const q=(search.value||"").trim().toLowerCase();
    document.querySelectorAll("[data-row]").forEach((row)=>{
      const hit=!q || String(row.dataset.row||"").toLowerCase().includes(q);
      row.style.display = hit ? "" : "none";
    });
    document.querySelectorAll("[data-group]").forEach((g)=>{
      const any=[...g.querySelectorAll("[data-row]")].some(r=>r.style.display!=="none");
      g.style.display = any ? "" : "none";
    });
  });
  save.addEventListener("click", async ()=>{
    const old=save.textContent; save.disabled=true; save.textContent=t("saving");
    await cmdsSave();
    save.disabled=false; save.textContent=old;
  });
}
async function loadCmds(){
  const gid = S.protGuild;
  if(!gid) return;
  try{
    const {ok,data}=await api("/api/commands?guildId="+encodeURIComponent(gid));
    if(ok&&data && S.protGuild===gid) S.cmds={guildId:gid, list:data.list||[], overrides:data.overrides||{prefix:"",commands:{}}};
  }catch(e){ if(S.protGuild===gid) S.cmds=S.cmds||{list:[],overrides:{}}; }
}
function viewControl(){
  const head=`<div class="head"><div><h2>${t("ctl_title_page")}</h2><p>${t("ctl_sub")}</p></div>${guildTargetChip()}</div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  if(!S.protGuild) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("tickets_pick_server")}</p><a class="btn btn-primary" href="#/servers">${t("nav_servers")}</a></div>`;
  if(!S.ctl) return head+'<div class="list"><div class="skel" style="height:240px"></div></div>';
  const c=S.ctl;
  const guild=((S.guilds||[]).find(g=>g.id===S.protGuild)||{}).name||S.protGuild;
  return head+`
  <p style="color:var(--muted);font-size:12px;margin:0 0 10px">${t("tickets_guild_from_dash")}: <b style="color:var(--neon)">${esc(guild)}</b></p>
  <div class="card pad fade" style="margin-bottom:12px">
    <b style="font-size:14px">${t("ctl_roles")}</b>
    <label class="lbl">${t("ctl_role_member")}</label><select class="inp" id="ctlRoleMember">${tkOpts(tkAssets().roles, c.autoRoleMember, t("ctl_no_role"))}</select>
    <label class="lbl">${t("ctl_role_bot")}</label><select class="inp" id="ctlRoleBot">${tkOpts(tkAssets().roles, c.autoRoleBot, t("ctl_no_role"))}</select>
    <label style="display:flex;gap:8px;align-items:center;margin-top:10px;font-size:12.5px;color:var(--muted)"><input type="checkbox" id="ctlBotsToo" ${c.autoRoleBotsToo!==false?"checked":""} />${t("ctl_bots_too")}</label>
  </div>
  ${ctlEmbedFields("ctlW", c.welcome||{}, t("ctl_welcome"))}
  ${ctlEmbedFields("ctlL", c.leave||{}, t("ctl_leave"))}
  <div style="display:flex;justify-content:flex-end"><button class="btn btn-primary" id="ctlSave" style="width:auto;min-width:130px;padding:11px 26px">${t("save_btn")}</button></div>`;
}
function readEmbedFields(prefix){
  const v=(id)=>{ const el=$(id); return el?el.value.trim():""; };
  return { enabled: !!($(prefix+"Enabled")&&$(prefix+"Enabled").checked), channelId: v(prefix+"Channel")||null, title: v(prefix+"Title"), desc: v(prefix+"Desc"), color: v(prefix+"Color")||"#00ff5e", image: v(prefix+"Image")||null, thumb: v(prefix+"Thumb")||null, footer: v(prefix+"Footer") };
}
function bindControl(){
  const save=$("ctlSave");
  if(save) save.addEventListener("click", async ()=>{
    const cfg={ autoRoleMember: ($("ctlRoleMember")||{}).value||null, autoRoleBot: ($("ctlRoleBot")||{}).value||null, autoRoleBotsToo: !!($("ctlBotsToo")&&$("ctlBotsToo").checked), welcome: readEmbedFields("ctlW"), leave: readEmbedFields("ctlL"), embeds: (S.ctl&&S.ctl.embeds)||[] };
    const old=save.textContent; save.disabled=true; save.textContent=t("saving");
    const {ok,data}=await api("/api/control?guildId="+encodeURIComponent(S.protGuild),{method:"POST",body:JSON.stringify({kind:"control_save",payload:{config:cfg}})});
    save.disabled=false; save.textContent=old;
    if(ok){ toast(t("saved")); await new Promise(r=>setTimeout(r,3000)); await loadControl(); if(currentRoute==="control"){ $("view").innerHTML=viewControl(); bindControl(); } }
    else toast(t("err_generic")+" ("+((data&&data.error)||"")+")",true);
  });
}
async function loadControl(){
  const gid = S.protGuild;
  if(!gid) return;
  try{
    const {ok,data}=await api("/api/control?guildId="+encodeURIComponent(gid));
    if(ok&&data && S.protGuild===gid){ S.ctl=data.config||{}; S.ctlErr=null; }
    else if(!ok && S.protGuild===gid) S.ctlErr=(data&&data.error)||"forbidden";
  }catch(e){ if(S.protGuild===gid){ S.ctl=S.ctl||{}; S.ctlErr="network"; } }
  try{ const r=await api("/api/control?assets=1&guildId="+encodeURIComponent(gid)); if(r.ok&&r.data&&r.data.assets && S.protGuild===gid) S.ctlAssets=r.data.assets; }catch(e){}
}
function viewRedeem(){
  const head=`<div class="head"><div><h2>${t("redeem_title")}</h2><p>${t("redeem_sub")}</p></div></div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  return head+`
  <section class="card pad fade">
    <label class="lbl">${t("redeem_code")}</label>
    <input class="inp" id="redeemInput" placeholder="${t("redeem_ph")}" autocomplete="off" />
    <div style="margin-top:14px"><button class="btn btn-primary" id="redeemBtn">${t("redeem_btn")}</button></div>
    <div id="redeemRes" style="margin-top:12px"></div>
  </section>`;
}
function bindRedeem(){
  const b=$("redeemBtn"); if(!b) return;
  b.addEventListener("click", async ()=>{
    const code=($("redeemInput").value||"").trim();
    const res=$("redeemRes");
    if(!code){ res.innerHTML=`<div class="card empty">${t("redeem_code")}</div>`; return; }
    b.disabled=true; const old=b.textContent; b.textContent=t("saving");
    res.innerHTML=`<div class="skel" style="height:70px"></div>`;
    try{
      const {ok,data}=await api("/api/codes/redeem",{method:"POST",body:JSON.stringify({code})});
      if(!ok||!data.id){ res.innerHTML=`<div class="card empty">${t("err_generic")}</div>`; b.disabled=false; b.textContent=old; return; }
      const started=Date.now(); let done=null;
      while(Date.now()-started<25000){
        await new Promise(r=>setTimeout(r,1500));
        const {data:st}=await api("/api/codes/redeem/"+data.id);
        if(st && (st.status==="done"||st.status==="failed")){ done=st; break; }
      }
      if(!done){ res.innerHTML=`<div class="card empty">${t("redeem_slow")}</div>`; }
      else if(done.status==="done" && done.result){
        const g=done.result.granted||{};
        const txt = g.type==="premium" ? t("redeem_ok_premium").replace("{d}",g.days||"") : t("redeem_ok_coins").replace("{n}",fmt(g.amount||0));
        res.innerHTML=`<div class="card" style="padding:14px;color:var(--neon);font-weight:700">${txt}</div>`;
        await loadMe(true);
      } else {
        res.innerHTML=`<div class="card empty">${redeemError(done.error)}</div>`;
      }
    }catch(e){ res.innerHTML=`<div class="card empty">${t("err_generic")}</div>`; }
    b.disabled=false; b.textContent=old;
  });
}
function redeemError(err){
  const map={code_not_found:t("redeem_e_notfound"),code_expired:t("redeem_e_expired"),already_claimed:t("redeem_e_claimed"),code_used_up:t("redeem_e_used"),bad_code_data:t("err_generic")};
  return map[err]||t("err_generic");
}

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

/* ---------------- المتجر ---------------- */
async function loadStore(){
  try{ const {ok,data}=await api("/api/store/products"); if(ok){ S.store=data.products||[]; S.storeTax=data.tax||null; S.storeRate=data.rate||0; } }catch(e){ S.store=S.store||[]; }
}
async function loadPurchases(){
  try{ const {ok,data}=await api("/api/store/purchases"); if(ok) S.purchases=data.purchases||[]; }catch(e){ S.purchases=S.purchases||[]; }
}
async function loadMyProducts(){
  try{ const {ok,data}=await api("/api/store/my-products"); if(ok) S.myProducts=data.products||[]; }catch(e){ S.myProducts=S.myProducts||[]; }
}
async function loadSeller(){
  for(let i=0;i<3;i++){
    try{
      const {ok,data}=await api("/api/store/seller");
      if(ok && data && data.seller){ S.seller=data.seller; return; }
    }catch(e){}
    await new Promise(r=>setTimeout(r,700));
  }
  if(!S.seller) S.seller={status:"none"};
}
function taxPct(){
  const r=Number(S.storeRate||0);
  return (r*100).toFixed(0);
}
function shopDItem(o){
  return `<section class="card pad fade" style="margin-bottom:10px">
    <div style="display:flex;gap:10px;align-items:flex-start">
      <div style="width:38px;height:38px;border-radius:11px;display:flex;align-items:center;justify-content:center;background:#0d1a12;border:1px solid var(--line);color:var(--neon)">${o.icon||""}</div>
      <div style="flex:1;min-width:0">
        <b style="font-size:14px">${o.title}</b>
        <div style="font-size:11.5px;color:var(--muted);margin-top:4px;line-height:1.9">${o.desc}</div>
      </div>
      <div style="text-align:center;min-width:64px"><div style="font-size:14px;font-weight:800;color:var(--gold)">${o.price}</div><div style="font-size:10px;color:var(--muted)">${o.priceLabel||"دايموند"}</div></div>
    </div>
    ${o.note?`<div style="font-size:11px;color:var(--muted);margin-top:8px;line-height:1.8">${o.note}</div>`:""}
    <div style="margin-top:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">${o.action||""}</div>
  </section>`;
}
function viewShopD(){
  const sh=S.shop||{};
  const items=sh.items||[];
  const owned=new Set(sh.owned||[]);
  const eq=sh.equipped||{};
  const cats=[["car","سيارات"],["frame","إطارات"],["bg","خلفيات"],["fx","تأثيرات"],["badge","شارات"]];
  const head=`<div class="head"><div><h2>متجر البروفايل</h2><p>دايموند يشتري أشياء تبان في بروفايلك — أي أحد يفتحه يشوفها.</p></div></div>`;
  const balBar=`<section class="card pad" style="margin-bottom:12px"><div class="kv"><span>رصيدك</span><b>${pfDia()}${fmt(sh.diamonds||0)} دايموند</b></div><div style="font-size:11px;color:var(--muted);margin-top:6px">الأسعار على دخل طبيعي: /daily يعطي 1–20 دايموند يوميًا (متوسط ~10).</div></section>`;
  const secs=cats.map(([k,label])=>{
    const list=items.filter(x=>x.cat===k);
    if(!list.length) return "";
    return `<section style="margin-bottom:14px"><div style="font-size:12.5px;font-weight:800;margin:0 0 8px">${label}</div>`+list.map(x=>{
      const own=owned.has(x.id);
      const on=eq[k]===x.id;
      const tc=pfTier(x.tier);
      return `<div class="card pad ${tc[2]}" style="margin-bottom:8px;border-right:3px solid ${tc[1]}">${k==="bg"?'<div class="pfbg pfbgprev pfbg-'+x.id+'"></div>':""}${k==="frame"?'<div class="pfframeprev"><span class="pfavwrap pfframe-'+x.id+'" style="width:66px;height:66px"><span style="width:54px;height:54px;border-radius:50%;background:#0c1310;display:block"></span></span></div>':""}${k==="car"&&x.anim?'<div id="pfCarHero" style="width:100%;overflow:hidden;padding:2px 0 6px;text-align:center">'+pfCarSVG(x.id)+'</div>':""}
        <div style="display:flex;gap:10px;align-items:center">
          <div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><b style="font-size:13.5px">${esc(x.name)}</b><span class="tag" style="color:${tc[1]};border-color:${tc[1]}55;font-size:10px">${tc[0]}</span>${on?'<span class="tag" style="color:var(--neon);border-color:rgba(0,255,94,.5);font-size:10px">معروض</span>':""}</div>
            <div style="font-size:11px;color:var(--muted);margin-top:3px">${x.anim?"متحرك":"جاهز للعرض"}</div></div>
          <div style="text-align:center;min-width:60px"><div style="font-size:12.5px;font-weight:800;color:var(--gold);white-space:nowrap">${pfDia()}${fmt(x.price)} دايموند</div></div>
        </div>
        <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
          ${own?(on?`<button class="btn btn-ghost sm" type="button" data-uneq="${x.cat}" style="width:auto">إلغاء العرض</button>`:`<button class="btn btn-primary sm" type="button" data-eq="${x.id}" style="width:auto">اعرض</button>`):`<button class="btn btn-primary sm" type="button" data-buy="${x.id}" style="width:auto">شراء</button>`}
          <span style="font-size:11px;color:var(--muted)" data-msg="${x.id}"></span>
        </div>
      </div>`;
    }).join("")+`</section>`;
  }).join("");
  const perks=`<section style="margin-bottom:14px"><div style="font-size:12.5px;font-weight:800;margin:0 0 8px">مكافآت السيرفر</div>
    <div class="card pad" style="margin-bottom:8px"><b style="font-size:13.5px">وايت ليبل (شعارك على الموقع)</b><div style="font-size:11px;color:var(--muted);margin-top:3px">قريبًا — نبنيها بعد المتجر.</div></div>
    <div class="card pad" style="margin-bottom:8px"><b style="font-size:13.5px">سعة إضافية (سيرفرات/أعضاء أكثر)</b><div style="font-size:11px;color:var(--muted);margin-top:3px">قريبًا.</div></div>
    <div class="card pad" style="margin-bottom:8px"><b style="font-size:13.5px">لون رتبة مخصص</b><div style="font-size:11px;color:var(--muted);margin-top:3px">قريبًا.</div></div>
  </section>`;
  return head+balBar+secs+perks;
}
async function loadShopState(){
  try{ const r=await api("/api/pshop"); if(r.ok&&r.data) S.shop=r.data; }catch(_){}
}
function bindShopStore(){
  document.querySelectorAll("[data-buy]").forEach(b=>b.addEventListener("click",()=>{
    openPshopConfirm(b.getAttribute("data-buy"));
  }));
  document.querySelectorAll("[data-box]").forEach(b=>b.addEventListener("click",async()=>{
    const m=document.getElementById("boxMsg"); b.disabled=true; if(m) m.textContent="جارٍ الفتح…";
    const r=await api("/api/box/buy",{method:"POST",body:JSON.stringify({})});
    if(!r.ok){ b.disabled=false; if(m) m.textContent=(r.status===409?"فتحته اليوم — تعال بكرة.":(r.status===402?"تحتاج 50 دايموند.":"فشل ("+r.status+")")); return; }
    const d=r.data||{}; const won=(d.won!==undefined?d.won:(d.prize!==undefined?d.prize:d.diamonds));
    if(m) m.textContent="ربحت "+fmt(won||0)+" دايموند — رصيدك "+fmt(d.balance||d.balanceAfter||0);
    await loadShopState();
  }));
  document.querySelectorAll("[data-eq]").forEach(b=>b.addEventListener("click",async()=>{
    const id=b.getAttribute("data-eq"); const m=document.querySelector(`[data-msg="${id}"]`);
    b.disabled=true; if(m) m.textContent="جارٍ العرض…";
    const r=await api("/api/pshop/equip",{method:"POST",body:JSON.stringify({itemId:id})});
    if(!r.ok){ b.disabled=false; if(m) m.textContent="فشل ("+r.status+")"; return; }
    await loadShopState();
    $("view").innerHTML=viewShopD(); bindShopStore();
  }));
  // إلغاء العرض: يخفي القطعة من البروفايل العام بدون ما تتباع
  document.querySelectorAll("[data-uneq]").forEach(b=>b.addEventListener("click",async()=>{
    const slot=b.getAttribute("data-uneq");
    b.disabled=true;
    const r=await api("/api/pshop/equip",{method:"POST",body:JSON.stringify({slot})});
    if(!r.ok){ b.disabled=false; toast("ما قدرنا نلغي العرض ("+r.status+")",true); return; }
    toast("انلغى العرض — القطعة باقية عندك");
    await loadShopState();
    $("view").innerHTML=viewShopD(); bindShopStore();
  }));
}

function pshopArt(it){
  if(!it) return "";
  if(it.cat==="car") return `<div style="margin:2px 0 10px;border-radius:14px;overflow:hidden;background:radial-gradient(120% 90% at 50% 130%,rgba(47,191,113,.20),rgba(0,0,0,0) 62%);padding:6px 2px">${pfCarSVG(it.id)}</div>`;
  if(it.cat==="frame") return `<div style="display:flex;justify-content:center;margin:2px 0 12px"><span class="pfavwrap pfframe-${it.id}" style="width:86px;height:86px"><span style="width:70px;height:70px;border-radius:50%;background:#0c1310;display:block"></span></span></div>`;
  if(it.cat==="bg") return `<div class="pfbg pfbgprev pfbg-${it.id}" style="border-radius:14px;margin:2px 0 10px"></div>`;
  return "";
}
function openPshopConfirm(itemId){
  const it=((S.shop&&S.shop.items)||[]).find(x=>x.id===itemId);
  if(!it) return;
  delete CPN.pshop;
  const tc=pfTier(it.tier);
  const bal=Number((S.shop&&S.shop.diamonds)||0);
  const price=Number(it.price)||0;
  openBuyConfirm("pshop",{
    title:"إكمال الشراء",
    sub:"راجع الطلب قبل الدفع — الخصم يتأكد عند الدفع.",
    lines:`${pshopArt(it)}
      <div class="kv"><span>العنصر</span><b>${esc(it.name)}</b></div>
      <div class="kv"><span>النوع</span><b style="color:${tc[1]}">${tc[0]}</b></div>
      <div class="kv"><span>السعر</span><b>${fmt(price)}<span class="diamond"></span></b></div>
      <div class="kv"><span>رصيدك</span><b>${fmt(bal)}<span class="diamond"></span></b></div>
      <div class="kv"><span>بعد الشراء</span><b id="psAfter" class="${bal>=price?"":"bad"}">${fmt(bal-price)}<span class="diamond"></span></b></div>`,
    unit:'<span class="diamond"></span>',
    target:"store",
    extra:{amount:price},
    confirmLabel:"إكمال شراء",
    onUpdate:()=>{
      const st=CPN.pshop;
      const eff=(st&&st.code&&!st.unverified&&st.price!=null)?Number(st.price):price;
      const after=bal-eff;
      const el=$("psAfter"); if(el){ el.className=after>=0?"":"bad"; el.innerHTML=fmt(after)+'<span class="diamond"></span>'; }
      const btn=$("ok_pshop"); if(btn) btn.disabled=after<0;
    },
    onConfirm:(btn)=>pshopBuy(itemId,btn)
  });
}
async function pshopBuy(itemId,btn){
  const it=((S.shop&&S.shop.items)||[]).find(x=>x.id===itemId);
  if(!it) return;
  const label=btn?btn.textContent:"";
  if(btn){ btn.disabled=true; btn.textContent="جارٍ الشراء…"; }
  const cc=(CPN.pshop&&CPN.pshop.code)||"";
  const body={itemId:String(itemId),request_id:reqId()};
  if(cc) body.couponCode=cc;
  let r;
  try{ r=await api("/api/pshop/buy",{method:"POST",body:JSON.stringify(body)}); }
  catch(e){ toast("تعذّر إكمال الشراء — تحقق من الاتصال.",true); if(btn){ btn.disabled=false; btn.textContent=label||"إكمال شراء"; } return; }
  const d=(r&&r.data)||{};
  if(!r||!r.ok||d.error){
    const err=String(d.error||"");
    const msg=err==="not_enough"?("ما عندك دايموند كافي — رصيدك "+fmt(d.balance||0))
      :err==="owned"?"تملكه أصلًا."
      :err?("فشل الشراء ("+err+")"):"فشل الشراء ("+((r&&r.status)||"")+")";
    toast(msg,true);
    if(btn){ btn.disabled=false; btn.textContent=label||"إكمال شراء"; }
    return;
  }
  const mw=$("modalWrap"); if(mw) mw.classList.remove("on");
  let msg="تم الشراء — "+it.name+" · رصيدك "+fmt(d.diamonds||0)+" دايموند";
  if(Number(d.discount)>0) msg+=" (خصم "+fmt(d.discount)+" دايموند)";
  toast(msg);
  if(d.couponCode){ try{ await api("/api/premium/coupon-redeem",{method:"POST",body:JSON.stringify({code:d.couponCode})}); }catch(_){} }
  delete CPN.pshop;
  try{ if(it.tier==="legend") pfReveal(it); }catch(e){}
  try{ await loadShopState(); }catch(e){}
  if(currentRoute==="shopd"){ $("view").innerHTML=viewShopD(); bindShopStore(); }
}
async function loadBox(){
  try{ const r=await api("/api/box"); if(r.ok&&r.data) S.box=r.data; }catch(_){}
}
function bindShopD(){
  const b=$("bxBuy"); if(!b) return;
  b.onclick=async()=>{
    const m=$("bxMsg"); b.disabled=true; if(m) m.textContent="جارٍ الفتح…";
    const r=await api("/api/box/buy",{method:"POST",body:"{}"});
    if(!r.ok){ b.disabled=false; if(m) m.textContent=(r.status===402?"ما عندك دايموند كافي.":(r.status===429?"الصندوق متاح مرة كل ٢٤ ساعة.":"فشل ("+r.status+")")); return; }
    const d=r.data||{};
    if(m) m.textContent="مبارك — "+d.reward+" · رصيدك الآن "+fmt(d.diamonds||0);
    await loadMe(true).catch(()=>{}); await loadBox();
    setTimeout(()=>{ $("view").innerHTML=viewShopD(); bindShopStore(); },2500);
  };
}

function viewDiscovery(){
  const list=(S.discovery||[]).slice();
  const fmtN=n=>fmt(n||0);
  const icon=(sv,size)=>sv.icon?`<img src="${esc(sv.icon)}" alt="" style="width:${size}px;height:${size}px;border-radius:${size>50?20:12}px;object-fit:cover" />`:`<div style="width:${size}px;height:${size}px;border-radius:${size>50?20:12}px;background:rgba(255,255,255,.06);display:flex;align-items:center;justify-content:center;font-weight:900;color:var(--muted)">${esc((sv.name||"?").slice(0,1))}</div>`;
  const joinWhy=(st)=>st==="expired"?"الدعوة منتهية":(st==="mismatch"?"الدعوة لا تخص هذا السيرفر":(st==="missing"?"ما فيه دعوة منشورة":"الدعوة غير صالحة"));
  const join=(sv)=>{
    if(sv.invite_state==="ok" && sv.invite) return `<a href="${esc(sv.invite)}" target="_blank" rel="noopener" class="btn btn-primary sm" style="width:auto;text-decoration:none">دخول</a>`;
    return `<span class="tag" style="color:#ff9d5c;border-color:rgba(255,157,92,.55);font-size:10.5px">${joinWhy(sv.invite_state||"missing")}</span>`;
  };
  const head=(sv,rank,big)=>big?`
    <div class="card fade" style="position:relative;overflow:hidden;padding:20px 18px;margin-bottom:12px;border:1.5px solid rgba(255,211,92,.55);box-shadow:0 0 40px rgba(255,211,92,.18)">
      <div style="position:absolute;inset:0;background:radial-gradient(120% 80% at 80% 0%,rgba(255,211,92,.16),transparent 60%);pointer-events:none"></div>
      <div style="display:flex;align-items:center;gap:12px;position:relative">
        ${icon(sv,64)}
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span class="tag" style="color:#ffd35c;border-color:rgba(255,211,92,.6)">#1</span>
            <b style="font-size:16px">${esc(sv.name||"سيرفر")}</b>
            ${sv.verified?'<span class="tag" style="color:var(--neon);border-color:rgba(0,255,94,.5)">موثّق</span>':""}
          </div>
          <div style="font-size:11.5px;color:var(--muted);margin-top:4px">${esc(sv.tagline||"")}</div>
          <div style="display:flex;gap:10px;margin-top:8px;font-size:11.5px;color:var(--muted)">
            <span>${pfDia()}${fmtN(sv.score)} دايموند مصروفة</span><span>·</span><span>${fmtN(sv.members)} عضو</span>
          </div>
        </div>
      </div>
      <div style="margin-top:12px;display:flex;gap:8px">${join(sv)}</div>
    </div>`:`
    <div class="card row" style="margin-bottom:8px;align-items:center;gap:10px;border-right:3px solid rgba(255,255,255,.10)">
      <div style="min-width:26px;text-align:center;font-weight:900;color:var(--muted)">${rank}</div>
      ${icon(sv,40)}
      <div style="flex:1;min-width:0">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><b style="font-size:13px">${esc(sv.name||"سيرفر")}</b>${sv.verified?'<span class="tag" style="color:var(--neon);border-color:rgba(0,255,94,.5);font-size:10px">موثّق</span>':""}</div>
        <div style="font-size:11px;color:var(--muted);margin-top:2px">${fmtN(sv.members)} عضو · ${pfDia()}${fmtN(sv.score)} دايموند</div>
      </div>
      ${join(sv)}
    </div>`;
  const body=list.length?head(list[0],1,true)+list.slice(1).map((sv,i)=>head(sv,i+2,false)).join(""):`<div class="card pad" style="text-align:center;color:var(--muted);font-size:12.5px;margin-bottom:12px">ما فيه سيرفرات منشورة بعد — كن أول واحد.</div>`;
  return `<div class="head"><div><h2>الديسكفري</h2><p>سيرفرات PromoBot مرتّبة بالدايموند اللي صرفها أصحابها — الأول ياخذ الواجهة.</p></div></div>
  ${body}
  <section class="card pad" style="margin-top:6px">
    <b style="font-size:13px">سيرفرك</b>
    <div style="font-size:11px;color:var(--muted);margin:6px 0 10px">انشر سيرفرك: الوصف ورابط الدعوة (دعوة سيرفرك أنت).</div>
    <input class="inp" id="dcTag" placeholder="وصف قصير لسيرفرك" />
    <input class="inp" id="dcInv" placeholder="https://discord.gg/xxxx" style="margin-top:8px" dir="ltr" />
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <button class="btn btn-primary sm" id="dcPublish" type="button" style="width:auto">نشر</button>
      <button class="btn btn-ghost sm" id="dcDelist" type="button" style="width:auto">إزالة</button>
      <span id="dcMsg" style="font-size:11px;color:var(--muted)"></span>
    </div>
  </section>`;
}
async function loadDiscovery(){
  try{ const r=await api("/api/discovery"); if(r.ok&&r.data&&Array.isArray(r.data.servers)) S.discovery=r.data.servers; }catch(_){}
}
try{(function(){var css="/* === interactive feature cards (v1222) === */\n.fcard{position:relative;overflow:hidden;transform:translateZ(0);\n  transition:transform .34s cubic-bezier(.2,.8,.2,1),box-shadow .34s ease,border-color .34s ease;\n  will-change:transform}\n.fcard>*{position:relative;z-index:2}\n.fcard::after{content:\"\";position:absolute;inset:-1px;z-index:1;pointer-events:none;\n  background:radial-gradient(220px circle at var(--mx,50%) var(--my,50%),rgba(0,255,94,.18),transparent 62%);\n  opacity:0;transition:opacity .28s ease}\n.fcard.lit::after{opacity:1}\n.fcard.press{transform:scale(.985)}\n.fcard.on{border-color:rgba(0,255,94,.55)}\n.fcard .ico,.fcard h4,.fcard p,.fcard .fmore{transform:translateZ(0)}\n@media (hover:hover) and (pointer:fine){\n  .fcard:hover{transform:translateY(-4px);box-shadow:0 20px 42px -24px rgba(0,255,94,.6);border-color:rgba(0,255,94,.42)}\n}\n.feat-grid.pre .fcard{opacity:0;transform:translateY(16px) scale(.985)}\n.feat-grid.in .fcard{opacity:1;transform:none;\n  transition:opacity .5s ease,transform .55s cubic-bezier(.2,.8,.2,1);\n  transition-delay:calc(var(--i,0) * 70ms)}\n.fpanel.in .mk i{animation:mkbar .9s cubic-bezier(.2,.8,.2,1) both}\n@keyframes mkbar{from{transform:scaleY(.2);opacity:.3}to{transform:none;opacity:1}}\n@media (prefers-reduced-motion:reduce){\n  .fcard,.feat-grid.pre .fcard,.feat-grid.in .fcard{opacity:1!important;transform:none!important;transition:none!important;animation:none!important}\n  .fcard::after{display:none!important}\n  .fpanel.in .mk i{animation:none!important}\n}\n\n.lp-ch{position:relative;border-radius:18px;transition:transform .34s cubic-bezier(.2,.8,.2,1),box-shadow .34s ease}\n.lp-ch::after{content:\"\";position:absolute;inset:0;border-radius:18px;pointer-events:none;\n  background:radial-gradient(260px circle at var(--mx,50%) var(--my,50%),rgba(0,255,94,.14),transparent 62%);\n  opacity:0;transition:opacity .3s ease}\n.lp-ch.lit::after{opacity:1}\n.lp-ch.press{transform:scale(.99)}\n.lp-sec.pre .lp-ch{opacity:0;transform:translateY(18px)}\n.lp-sec.in .lp-ch{opacity:1;transform:none;transition:opacity .55s ease,transform .6s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i,0) * 80ms)}\n.lp-sec.in .mk i{animation:mkbar .9s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0) * 60ms)}\n@media (prefers-reduced-motion:reduce){\n  .lp-ch,.lp-sec.pre .lp-ch,.lp-sec.in .lp-ch{opacity:1!important;transform:none!important;transition:none!important}\n  .lp-ch::after{display:none!important}\n  .lp-sec.in .mk i{animation:none!important}\n}\n";if(!document.getElementById('featx')){var st=document.createElement('style');st.id='featx';st.textContent=css;document.head.appendChild(st);}})();}catch(_){}
