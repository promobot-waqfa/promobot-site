/* ---- app.81d8f2cf-1z.js ---- */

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
function viewLanding(){return '<div class="list"><div class="skel" style="height:240px"></div></div>';}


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

/* ---- app.81d8f2cf-2.js ---- */
function bindDiscovery(){
  const msg=(t)=>{ const m=$("dcMsg"); if(m) m.textContent=t; };
  const pub=$("dcPublish");
  if(pub) pub.onclick=async()=>{
    pub.disabled=true; msg("جارٍ النشر…");
    const r=await api("/api/discovery",{method:"POST",body:JSON.stringify({guild:S.protGuild,tagline:($("dcTag")||{}).value||"",invite:($("dcInv")||{}).value||""})});
    pub.disabled=false;
    if(!r.ok){
      const e=(r.data&&r.data.error)||"";
      const why=(r.data&&r.data.why)||"";
      msg(r.status===403?"ما تملك صلاحية الإدارة في هذا السيرفر.":
        (e==="bad_invite"?"رابط الدعوة غير صحيح — الصقه كامل: https://discord.gg/xxxx":
        (e==="invite_mismatch"?"هذي الدعوة تخص سيرفر ثاني، انشر دعوة سيرفرك أنت.":
        (e==="invite_invalid"?(why==="expired"?"الدعوة منتهية — سوِّ دعوة جديدة وانشرها.":"الدعوة غير صالحة أو منتهية — سوِّ دعوة جديدة."):
        "فشل النشر ("+r.status+")"))));
      return;
    }
    msg("تم النشر — سيرفرك ظهر في القائمة.");
    await loadDiscovery(); $("view").innerHTML=viewDiscovery(); bindDiscovery();
  };
  const del=$("dcDelist");
  if(del) del.onclick=async()=>{
    del.disabled=true; msg("جارٍ الإزالة…");
    const r=await api("/api/discovery",{method:"POST",body:JSON.stringify({guild:S.protGuild,delist:true})});
    del.disabled=false; msg(r.ok?"تمت الإزالة.":"فشل الإزالة ("+r.status+")");
    if(r.ok){ await loadDiscovery(); $("view").innerHTML=viewDiscovery(); bindDiscovery(); }
  };
  const bo=$("dcBoost");
  if(bo) bo.onclick=async()=>{
    bo.disabled=true; msg("جارٍ رفع الترتيب…");
    const r=await api("/api/discovery/boost",{method:"POST",body:JSON.stringify({guild:S.protGuild,points:1})});
    bo.disabled=false;
    if(!r.ok){ msg(r.status===402?"ما عندك دايموند كافي (50 للنقطة).":(r.data&&r.data.error==="not_listed"?"انشر سيرفرك أول.":"فشل ("+r.status+")")); return; }
    msg("تم — نقطة إضافية. رصيدك: "+fmt((r.data&&r.data.diamonds)||0));
    await loadMe(true).catch(()=>{}); await loadDiscovery(); $("view").innerHTML=viewDiscovery(); bindDiscovery();
  };
}

function viewStore(){
  const head=`<div class="head"><div><h2>${t("store_title")}</h2><p>${t("store_sub")}</p></div><span class="count">${fmt((S.store||[]).length)}</span></div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  const list=S.store||[];
  if(!list.length) return head+`<div class="card empty">${t("store_empty")}</div>`;
  const cards=list.map(p=>`<div class="card pad prod">
      <div class="pname">${esc(p.name)}</div>
      ${p.desc?`<div class="pdesc">${esc(p.desc)}</div>`:""}
      <div class="pprice"><span class="diamond" style="border-radius:3px"></span>${fmt(p.total)}</div>
      <div class="pmeta">${t("store_seller")}: <a href="https://discord.com/users/${esc(p.seller_id)}" target="_blank" rel="noopener" style="color:var(--neon)">${esc(p.seller_name||p.seller_id)}</a> · ${t("store_left")}: ${fmt(p.quantity||0)}<br>${p.tax_included?t("store_tax_inc"):t("store_tax_exc")} · ${t("store_tax")} ${fmt(p.tax)} (${taxPct()}%)</div>
      <button class="btn btn-primary sm" data-buy="${p.id}">${t("store_buy")}</button>
    </div>`).join("");
  return head+`<div class="prod-grid">${cards}</div>`;
}
function viewStorePurchases(){
  const head=`<div class="head"><div><h2>${t("store_purchases")}</h2><p>${t("store_purchases_sub")}</p></div></div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  const list=S.purchases||[];
  if(!list.length) return head+`<div class="card empty">${t("store_no_purchases")}</div>`;
  return head+list.map(p=>`<section class="card pad fade" style="margin-bottom:10px">
    <div class="pname" style="font-weight:800">${esc(p.name)}</div>
    <div class="pmeta" style="color:var(--muted);font-size:12px;margin-top:6px">${t("store_seller")}: ${esc(p.seller_name||p.seller_id)} · ${dateStr(p.created_at)}
      <a class="mini" style="display:inline-block;margin-inline-start:8px;text-decoration:none" href="https://discord.com/users/${esc(p.seller_id)}" target="_blank" rel="noopener">${t("store_contact_seller")}</a>
    </div>
    <div style="margin-top:10px;padding:12px;border:1px solid var(--line);border-radius:12px;font-size:13px;line-height:1.9;white-space:pre-wrap">${esc(p.content||"")}</div>
  </section>`).join("");
}
function viewStoreMy(){
  const head=`<div class="head"><div><h2>${t("store_my")}</h2><p>${t("store_my_sub")}</p></div></div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  if(!S.seller) return head+'<div class="list"><div class="skel" style="height:160px"></div></div>';
  const st=S.seller.status||"none";
  if(st!=="approved") return head+`<div class="card empty" style="text-align:center">
      <p style="color:var(--muted);font-size:13px;line-height:1.9;margin:0 0 14px">${t("store_need_approved")}</p>
      <a class="btn btn-primary" href="#/store/apply">${t("store_apply")}</a></div>`;
  const list=S.myProducts||[];
  const rows=list.length?list.map(p=>`<div class="kv" style="align-items:center">
      <span><b>${esc(p.name)}</b> · ${fmt(p.price)} · ${t("store_left")}: ${fmt(p.quantity||0)} · ${p.status==="available"?t("store_available"):(p.status==="sold"?t("store_sold"):t("store_removed"))}</span>
      ${p.status==="available"?`<button class="mini" data-del="${p.id}" style="border-color:rgba(255,93,93,.35);color:#ff9b9b">${t("store_remove")}</button>`:""}
    </div>`).join(""):`<div class="sub">${t("store_no_products")}</div>`;
  return head+`
  <section class="card pad fade" style="margin-bottom:12px">
    <b style="font-size:15px">${t("store_add_product")}</b>
    <label class="lbl">${t("store_name")}</label><input class="inp" id="spName" autocomplete="off" />
    <label class="lbl">${t("store_desc")}</label><input class="inp" id="spDesc" autocomplete="off" />
    <label class="lbl">${t("store_price")}</label><input class="inp" id="spPrice" type="number" min="1" value="100" />
    <label class="lbl">${t("store_quantity")}</label><input class="inp" id="spQty" type="number" min="1" value="1" />
    <label class="lbl">${t("store_content")}</label>
    <div id="spItems"></div>
    <label class="lbl" style="display:flex;align-items:center;gap:8px;margin-top:12px">
      <input type="checkbox" id="spTaxInc" /> ${t("store_tax_included")}
    </label>
    <div style="margin-top:12px"><button class="btn btn-primary" id="spAdd">${t("store_add")}</button></div>
  </section>
  <section class="card pad fade"><b style="font-size:15px">${t("store_my")}</b><div style="margin-top:10px">${rows}</div></section>`;
}
function viewStoreApply(){
  const head=`<div class="head"><div><h2>${t("store_apply")}</h2><p>${t("store_apply_sub")}</p></div></div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  const st=(S.seller&&S.seller.status)||"none";
  if(st==="pending") return head+`<div class="card empty" style="text-align:center">
    <p style="color:var(--gold);font-weight:700;margin:0 0 8px">${t("store_pending")}</p>
    <p style="color:var(--muted);font-size:12.5px">${t("store_pending_sub")}</p></div>`;
  if(st==="approved") return head+`<div class="card empty" style="text-align:center">
    <p style="color:var(--neon);font-weight:700;margin:0 0 12px">${t("store_approved")}</p>
    <a class="btn btn-primary" href="#/store/my">${t("store_my")}</a></div>`;
  const rejected = st==="rejected";
  const rep=Number((S.seller&&S.seller.rep)||0), needRep=10;
  const repOk=rep>=needRep;
  return head+`
  <section class="card pad fade" style="margin-bottom:12px">
    ${rejected?`<p style="color:#ff9b9b;font-size:13px;margin:0 0 12px">${t("store_rejected")}</p>`:""}
    <p style="color:var(--muted);font-size:12.5px;line-height:1.9;margin:0 0 12px">تصير بائعًا معتمدًا بأي طريق من الاثنين — ما تحتاج الاثنين مع بعض.</p>
    <div class="card pad" style="margin-bottom:10px;border-color:${repOk?"rgba(0,255,94,.45)":"var(--line)"}">
      <b style="font-size:13px">الطريق الأول: ١٠ Rep — اعتماد تلقائي ${repOk?SVG.check:""}</b>
      <div style="font-size:12px;color:var(--muted);margin-top:6px;line-height:1.9">عندك <b style="color:var(--neon)">${fmt(rep)}</b> من ١٠. ${repOk?"جاهز — أول ما ترسل الطلب تنعتمد فورًا بدون مراجعة.":"أول ما يوصل Rep إلى ١٠ تنعتمد تلقائيًا بدون مراجعة، وبدون صور."}</div>
      <div style="height:8px;border-radius:99px;background:#0b120c;border:1px solid var(--line);overflow:hidden;margin-top:10px;max-width:320px">
        <div style="height:100%;width:${Math.max(4,Math.min(100,Math.round(rep/needRep*100)))}%;background:linear-gradient(90deg,#28ff85,#00c247)"></div>
      </div>
      <div style="margin-top:10px"><a class="btn btn-ghost sm" href="#/ranks">كيف أجمع Rep؟</a></div>
    </div>
    <div class="card pad" style="border-color:${repOk?"var(--line)":"rgba(255,211,92,.35)"}">
      <b style="font-size:13px">الطريق الثاني: ثلاث دلائل — بمراجعة</b>
      <div style="font-size:12px;color:var(--muted);margin-top:6px;line-height:1.9">${t("store_proofs_sub")} ثلاث صور كافية بدون Rep، ونراجعها ونعتمدك يدويًا.</div>
      <label class="file-btn" for="proofInput" style="margin-top:10px;display:inline-block">${t("store_choose_imgs")}</label>
      <input type="file" id="proofInput" accept="image/*" multiple style="display:none" />
      <div class="proof-row" id="proofPreview" style="margin-top:10px"></div>
    </div>
    <div style="margin-top:14px"><button class="btn btn-primary" id="applyBtn" ${repOk?"":"disabled"}>${t("store_send_request")}</button>
      <div id="applyHint" style="font-size:11.5px;color:var(--muted);margin-top:8px">${repOk?"":"اختر ٣ صور على الأقل، أو اجمع ١٠ Rep."}</div>
    </div>
  </section>`;
}
function bindStore(){
  const caret=$("storeCaret");
  const sub=$("storeSub");
  if(caret && sub && location.hash.startsWith("#/store")){ sub.classList.remove("hidden"); caret.classList.add("open"); }

  document.querySelectorAll("[data-buy]").forEach(b=>b.addEventListener("click", ()=>{
    const p=(S.store||[]).find(x=>String(x.id)===String(b.dataset.buy));
    if(!p){ toast(t("err_generic"),true); return; }
    delete CPN.store;
    openBuyConfirm("store",{
      title:"تأكيد الشراء",
      lines:`<div class="kv"><span>المنتج</span><b>${esc(p.name)}</b></div><div class="kv"><span>السعر</span><b>${fmt(p.total)}<span class="diamond"></span></b></div>`,
      target:"store",
      extra:{amount:Number(p.total)||0},
      confirmLabel:"تأكيد الشراء",
      onConfirm:(btn)=>buyProduct(p.id,btn)
    });
  }));
  document.querySelectorAll("[data-del]").forEach(b=>b.addEventListener("click", ()=>delProduct(b.dataset.del, b)));

  const qty=$("spQty");
  const renderItems=()=>{
    const box=$("spItems"); if(!box) return;
    const n=Math.max(1, Math.min(50, Number(qty.value)||1));
    const cur=Array.from(box.querySelectorAll(".spItem")).map(i=>i.value);
    box.innerHTML="";
    for(let i=0;i<n;i++){
      const el=document.createElement("input");
      el.className="inp spItem";
      el.autocomplete="off";
      el.placeholder=t("store_unit_ph").replace("{n}", i+1);
      el.style.marginTop="8px";
      el.value=cur[i]||"";
      box.appendChild(el);
    }
  };
  if(qty){ qty.addEventListener("input", renderItems); renderItems(); }

  const add=$("spAdd");
  if(add) add.addEventListener("click", async ()=>{
    const items=Array.from(document.querySelectorAll(".spItem")).map(i=>i.value.trim());
    const payload={name:($("spName").value||"").trim(),desc:($("spDesc").value||"").trim(),price:Number($("spPrice").value||0),items,taxIncluded:$("spTaxInc").checked};
    if(!payload.name){ toast(t("store_need_name"),true); return; }
    if(!(payload.price>0)){ toast(t("store_need_price"),true); return; }
    if(!items.length || items.some(x=>!x)){ toast(t("store_need_content"),true); return; }
    const old=add.textContent; add.disabled=true; add.textContent=t("saving");
    try{
      const {ok,data}=await api("/api/admin/job",{method:"POST",body:JSON.stringify({kind:"product_add",payload:Object.assign({sellerId:S.me.id},payload)})});
      if(!ok||!data.id){ toast(t("err_generic")+" ("+((data&&data.error)||"")+")",true); }
      else{
        add.textContent="جارٍ التنفيذ…";
        const job=await waitJob(data.id);
        if(job && job.status==="done"){
          toast(t("saved"));
        } else {
          toast(job&&job.error?(t("err_generic")+" ("+job.error+")"):"ما وصل تأكيد من السيرفر — أعد المحاولة.",true);
        }
        await loadMyProducts();
        $("view").innerHTML=viewStoreMy(); bindStore();
      }
    }catch(e){ toast(t("err_generic"),true); }
    add.disabled=false; add.textContent=old;
  });

  const inp=$("proofInput");
  if(inp) inp.addEventListener("change", async ()=>{
    const files=Array.from(inp.files||[]).slice(0,5);
    const imgs=await Promise.all(files.map(downscale));
    PROOFS=imgs.filter(Boolean);
    $("proofPreview").innerHTML=PROOFS.map(u=>`<img src="${u}" alt="" />`).join("");
    const repOkSel=Number((S.seller&&S.seller.rep)||0)>=10;
    $("applyBtn").disabled = !(repOkSel || PROOFS.length>=3);
    const hintEl=$("applyHint"); if(hintEl) hintEl.textContent=(repOkSel||PROOFS.length>=3)?"":"اختر ٣ صور على الأقل، أو اجمع ١٠ Rep.";
  });
  const ab=$("applyBtn");
  if(ab) ab.addEventListener("click", async ()=>{
    const repOkClick=Number((S.seller&&S.seller.rep)||0)>=10;
    if(!repOkClick && PROOFS.length<3){ toast("ارفع ٣ دلائل على الأقل، أو اجمع ١٠ Rep",true); return; }
    const old=ab.textContent; ab.disabled=true; ab.textContent=t("saving");
    try{
      const {ok,data}=await api("/api/store/seller/apply",{method:"POST",body:JSON.stringify({proofs:PROOFS})});
      if(ok){
        const auto=(data&&(data.status==="approved"||data.auto));
        toast(auto?"تم اعتمادك بائعًا معتمدًا تلقائيًا":"تم إرسال طلبك للمراجعة");
        await loadSeller(); $("view").innerHTML=viewStoreApply(); bindStore();
      }
      else{
        const emap={need_rep_or_proofs:"تحتاج ١٠ Rep أو ٣ دلائل على الأقل.",already_pending:"طلبك السابق قيد المراجعة.",already_approved:"أنت بائع معتمد أصلًا.",proof_too_large:"حجم الصور كبير — جرّب صورًا أصغر.",no_session:"سجّل دخول من جديد."};
        toast(emap[data&&data.error]||(t("err_generic")+" ("+((data&&data.error)||"")+")"),true);
      }
    }catch(e){ toast(t("err_generic"),true); }
    ab.disabled=false; ab.textContent=old;
  });
}
let PROOFS=[];
function downscale(file){
  return new Promise((resolve)=>{
    const fr=new FileReader();
    fr.onload=()=>{
      const img=new Image();
      img.onload=()=>{
        const max=700, sc=Math.min(1, max/Math.max(img.width,img.height));
        const c=document.createElement("canvas");
        c.width=Math.round(img.width*sc); c.height=Math.round(img.height*sc);
        c.getContext("2d").drawImage(img,0,0,c.width,c.height);
        resolve(c.toDataURL("image/jpeg",0.72));
      };
      img.onerror=()=>resolve(null);
      img.src=fr.result;
    };
    fr.onerror=()=>resolve(null);
    fr.readAsDataURL(file);
  });
}
function esc(x){ return String(x==null?"":x).replace(/[<>&"]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;","\"":"&quot;"}[c])); }
function reqId(){ try{ if(self.crypto&&crypto.randomUUID) return crypto.randomUUID(); }catch(_){} return "r"+Date.now().toString(36)+Math.random().toString(16).slice(2,10); }
async function buyProduct(id, btn){
  const old=btn.textContent; btn.disabled=true; btn.textContent=t("saving");
  try{
    const ccs=(CPN.store&&CPN.store.code)||"";
    const bodyS={id,request_id:reqId()};
    if(ccs) bodyS.couponCode=ccs;
    const {ok,data}=await api("/api/store/buy",{method:"POST",body:JSON.stringify(bodyS)});
    if(!ok||!data.id){ toast(t("err_generic")+" ("+(data.error||"")+")",true); }
    else{
      const started=Date.now(); let st=null;
      while(Date.now()-started<25000){
        await new Promise(r=>setTimeout(r,1500));
        const {data:j}=await api("/api/store/buy/"+data.id);
        if(j && (j.status==="done"||j.status==="failed")){ st=j; break; }
      }
      if(st && st.status==="done"){
        const rr=st.result||{};
        const tot=Number(rr.total), tot0=Number(rr.total0), dsc=Number(rr.discount)||0;
        let ms=t("store_bought");
        if(isFinite(tot)&&tot>=0) ms+=" · "+fmt(tot)+(tot===0?" (مجاني بالكوبون)":" دايموند");
        if(dsc>0 && isFinite(tot0) && tot0>tot) ms+=" (قبل الخصم "+fmt(tot0)+")";
        toast(ms);
        delete CPN.store;
        $("modalWrap").classList.remove("on");
        await loadMe(true); await loadStore(); $("view").innerHTML=viewStore(); bindStore(); return;
      }
      toast(st?(t("err_generic")+" ("+(st.error||"")+")"):t("redeem_slow"),true);
      await loadStore(); $("view").innerHTML=viewStore(); bindStore(); return;
    }
  }catch(e){ toast(t("err_generic"),true); }
  btn.disabled=false; btn.textContent=old;
}
async function delProduct(id, btn){
  btn.disabled=true;
  try{
    const {ok,data}=await api("/api/admin/job",{method:"POST",body:JSON.stringify({kind:"product_del",payload:{sellerId:S.me.id,id}})});
    if(!ok||!data||!data.id){ toast(t("err_generic")+" ("+((data&&data.error)||"")+")",true); }
    else{
      const job=await waitJob(data.id);
      if(job && job.status==="done"){
        toast("تم الحذف");
      } else {
        toast(job&&job.error?(t("err_generic")+" ("+job.error+")"):"ما وصل تأكيد من السيرفر — أعد المحاولة.",true);
      }
      await loadMyProducts();
      $("view").innerHTML=viewStoreMy(); bindStore();
    }
  }catch(e){ toast(t("err_generic"),true); }
  btn.disabled=false;
}

function toggleHtml(id, on){
  return `<div class="sw ${on?"on":""}" id="${id}" data-on="${on?1:0}"><i></i></div>`;
}

/* ---------------- الحماية والإشراف ---------------- */
const MOD_ACTIONS=[["delete","حذف"],["warn","تحذير"],["timeout","تايم أوت"],["kick","كيك"]];
function amWordsChips(list){
  if(!list||!list.length) return `<span style="font-size:12px;color:var(--muted)">ما فيه كلمات محظورة مضافة لهذا السيرفر بعد.</span>`;
  return list.map(w=>`<span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;padding:5px 9px;border-radius:9px;border:1px solid var(--line);background:rgba(255,255,255,.03)"><span>${esc(w)}</span><button type="button" data-am-word-del="${esc(w)}" aria-label="حذف الكلمة" style="background:none;border:0;color:var(--muted);cursor:pointer;font-size:15px;line-height:1;padding:0">×</button></span>`).join("");
}
function amWordsRender(){
  const wl=$("amWordsList"); if(wl) wl.innerHTML=amWordsChips(S.amWords||[]);
  const c=$("amWordsCount"); if(c) c.textContent=(S.amWords||[]).length;
}
function modRuleRow(key,label,st,extra,dis){
  const r=st[key]||{};
  const opts=MOD_ACTIONS.map(([v,n])=>`<option value="${v}" ${r.action===v?"selected":""}>${n}</option>`).join("");
  return `<div class="card pad" style="margin-bottom:8px;display:flex;align-items:center;gap:10px;flex-wrap:wrap">
    <b style="font-size:13px;min-width:130px">${label}</b>
    <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" data-am-on="${key}" ${r.on?"checked":""} ${dis||""}> تشغيل</label>
    <select class="inp" data-am-act="${key}" style="width:auto;min-width:110px" ${dis||""}>${opts}</select>
    ${extra||""}
  </div>`;
}
const EVLOG_EVENTS=[{"k": "ban", "n": "حظر عضو", "c": "#ff4d4d"}, {"k": "unban", "n": "فك حظر", "c": "#00ff5e"}, {"k": "kick", "n": "طرد عضو", "c": "#ffa040"}, {"k": "timeout", "n": "تايم أوت", "c": "#ffcc00"}, {"k": "channelCreate", "n": "إنشاء قناة", "c": "#3ba7ff"}, {"k": "channelDelete", "n": "حذف قناة", "c": "#ff6b6b"}, {"k": "channelUpdate", "n": "تعديل قناة", "c": "#7dd3fc"}, {"k": "roleCreate", "n": "إنشاء رتبة", "c": "#a78bfa"}, {"k": "roleDelete", "n": "حذف رتبة", "c": "#f87171"}, {"k": "roleUpdate", "n": "تعديل رتبة", "c": "#c4b5fd"}, {"k": "roleGiven", "n": "إعطاء رتبة", "c": "#8b5cf6"}, {"k": "roleRemoved", "n": "سحب رتبة", "c": "#ef4444"}, {"k": "messageDelete", "n": "حذف رسالة", "c": "#ff5d5d"}, {"k": "messageEdit", "n": "تعديل رسالة", "c": "#ffb020"}, {"k": "messageBulk", "n": "حذف جماعي للرسائل", "c": "#dc2626"}, {"k": "memberJoin", "n": "دخول عضو", "c": "#00ff5e"}, {"k": "memberLeave", "n": "خروج عضو", "c": "#ff5d5d"}, {"k": "nickname", "n": "تغيير كنية", "c": "#7dd3fc"}, {"k": "modCommand", "n": "استخدام أمر إشراف", "c": "#2b6cff"}, {"k": "inviteCreate", "n": "إنشاء دعوة", "c": "#22d3ee"}, {"k": "voiceState", "n": "الحالة الصوتية", "c": "#38bdf8"}, {"k": "emojiCreate", "n": "إنشاء إيموجي", "c": "#34d399"}, {"k": "emojiDelete", "n": "حذف إيموجي", "c": "#fb7185"}, {"k": "emojiUpdate", "n": "تعديل إيموجي", "c": "#a3e635"}, {"k": "threadCreate", "n": "إنشاء ثريد", "c": "#60a5fa"}, {"k": "threadDelete", "n": "حذف ثريد", "c": "#f472b6"}];
function viewMod(){
  const gid=S.protGuild||"";
  const head=`<div class="head"><div><h2>${t("nav_mod")}</h2><p>${t("mod_sub")}</p></div>${guildTargetChip()}</div>`;
  if(!token()) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px">${t("needs_login")}</p><a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a></div>`;
  if(!gid) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("pick_from_servers")}</p><a class="btn btn-primary" href="#/servers">${t("nav_servers")}</a></div>`;
  const picker="";
  if(S.modErr) return head+`<div class="card empty" style="text-align:center;padding:22px">
    <p style="color:#ff9b9b;font-size:13px;margin:0 0 8px">ما عندك صلاحية إدارة في هذا السيرفر (تحتاج Administrator أو Manage Server).</p>
    <p style="color:var(--muted);font-size:12px;margin:0 0 14px">تقدر تستخدم «تذاكري» وتفتح تذاكرك، وتعبّي الاستمارات من روابطها أو من ديسكورد.</p>
    <a class="btn btn-primary" href="#/tickets">تذاكري</a>
    <a class="btn btn-ghost" href="#/servers">تغيير السيرفر</a>
  </div>`;
  const permCard=(()=>{
    const a=S.perm; if(!a) return "";
    const missG=(a.guild&&a.guild.missing)||[];
    const rows=[];
    if(missG.length) rows.push(`<div style="font-size:12px;color:#ffb3b3;margin-top:6px">صلاحيات السيرفر الناقصة: ${missG.map(x=>`<code>${esc(x)}</code>`).join("، ")}</div>`);
    (a.channels||[]).forEach(c=>{
      const m=c.missing||[]; if(!m.length) return;
      const label=c.label||c.key;
      const txt=m.includes("not_configured")?"غير محددة — حددها من صفحة المميزات":m.map(x=>`<code>${esc(x)}</code>`).join("، ");
      rows.push(`<div style="font-size:12px;color:#ffb3b3;margin-top:6px">${esc(label)}${c.name?` (#${esc(c.name)})`:""}: ${txt}</div>`);
    });
    if(!rows.length) return `<section class="card pad" style="margin-bottom:12px"><b style="font-size:13px">صلاحيات البوت</b><div style="font-size:12px;color:var(--muted);margin-top:6px">كل الصلاحيات المطلوبة موجودة في القنوات المستخدمة.</div></section>`;
    return `<section class="card pad" style="margin-bottom:12px;border-color:#5a2a2a"><b style="font-size:13px">⚠️ صلاحيات ناقصة</b>${rows.join("")}</section>`;
  })();
  const M=S.mod;
  if(!M||!M.settings) return head+permCard+picker+'<div class="list">'+'<div class="skel" style="height:200px"></div>'+'</div>';
  const st=M.settings;
  const am=st.automod||{}; const raid=st.raid||{}; const logs=st.logs||{};
  const chs=(S.prot&&S.prot.channels||[]).filter(c=>[0,5,15].includes(Number(c.type))).map(c=>`<option value="${c.id}" ${logs.channel===c.id?"selected":""}># ${esc(c.name)}</option>`).join("");
  const rules=[
    modRuleRow("spam","سبام / سرعة",am),
    modRuleRow("links","روابط",am),
    modRuleRow("invites","دعوات ديسكورد",am),
    modRuleRow("words","كلمات محظورة",am),
    modRuleRow("mentions","منشن جماعي",am),
    modRuleRow("caps","كابس",am),
    modRuleRow("repeat","رسائل متكررة",am)
  ].join("");
  S.amWords=((am.words&&Array.isArray(am.words.list))?am.words.list:[]).map(w=>String(w)).slice(0,200);
  const wordsCard=`<div style="border-top:1px solid var(--line);margin-top:10px;padding-top:10px">
    <b style="font-size:13px">كلمات هذا السيرفر المحظورة (<span id="amWordsCount">${S.amWords.length}</span>)</b>
    <div class="sub" style="margin:6px 0 8px;font-size:11.5px">تنطبق على هذا السيرفر فقط، والمطابقة بدون حساسية لحالة الأحرف. الإضافة والحذف يُحفظان فورًا بدون زر الحفظ.</div>
    <div id="amWordsList" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">${amWordsChips(S.amWords)}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
      <input class="inp" id="amWordInput" placeholder="اكتب كلمة أو عبارة" maxlength="40" style="flex:1;min-width:170px;margin:0" autocomplete="off">
      <button class="btn btn-ghost sm" id="amWordAdd">إضافة</button>
      <span id="amWordOut" style="font-size:12px;color:var(--muted)"></span>
    </div>
  </div>`;
  const isPrem=!!(S.me&&S.me.premium&&S.me.premium.active);
  const amDis=isPrem?"":"disabled";
  const premRules=`<div style="margin-top:12px;border-top:1px solid var(--line);padding-top:12px">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:13px">أوتومود متقدم</b>${isPrem?"":`<span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span>`}</div>
    ${isPrem?"":`<div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.8">هالقواعد لأصحاب البريميوم فقط. القيم الحالية ظاهرة لك للقراءة، والتعديل يتوقف لين تشترك.</div>`}
    <div style="margin-top:8px;${isPrem?"":"opacity:.55"}">
      ${modRuleRow("zalgo","تشويش الحروف (zalgo)",am,"",amDis)}
      ${modRuleRow("emoji","حد الإيموجي في الرسالة",am,`<input class="inp" data-am-num="emoji" type="number" min="1" max="50" value="${Number((am.emoji&&am.emoji.max)||12)}" style="width:110px" ${amDis}>`,amDis)}
      ${modRuleRow("newline","حد الأسطر في الرسالة",am,`<input class="inp" data-am-num="newline" type="number" min="1" max="50" value="${Number((am.newline&&am.newline.max)||8)}" style="width:110px" ${amDis}>`,amDis)}
    </div>
  </div>`;
  const slowList=((S.slow&&Array.isArray(S.slow.channels)&&S.slow.channels.length)?S.slow.channels:((S.prot&&S.prot.channels)||[]))
    .filter(c=>[0,5,15].includes(Number(c.type)))
    .map(c=>({id:c.id,name:c.name,slow:Number(c.slow||0)}));
  const secTxt=v=>v>0?(v<60?(v+" ثانية"):(Math.round(v/60)+" دقيقة")):"مطفأ";
  const slowOpts=slowList.map(c=>`<option value="${c.id}"># ${esc(c.name)} — ${secTxt(c.slow)}</option>`).join("");
  const slowChips=slowList.map(c=>{const v=c.slow;return `<span style="font-size:11.5px;padding:5px 9px;border-radius:9px;border:1px solid ${v>0?"rgba(0,255,94,.45)":"var(--line)"};color:${v>0?"var(--neon)":"var(--muted)"}"># ${esc(c.name)} · ${secTxt(v)}</span>`;}).join("");
  const slowLast=(S.slow&&S.slow.last)||null;
  const slowCard=`<section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">السلو مود</b>
    <div class="sub" style="margin:6px 0 10px">يتطبّق فوراً على ديسكورد. اختر قناة وحدة أو كل القنوات النصية، وحدّد المدة، وبعدها اضغط «تطبيق» — ما يتغيّر شي قبل ما تضغط.</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:2;min-width:180px"><label class="lbl">القناة</label>
        <select class="inp" id="slowCh"><option value="all">كل القنوات النصية (${slowList.length})</option>${slowOpts}</select></div>
      <div style="flex:1;min-width:140px"><label class="lbl">المدة</label>
        <select class="inp" id="slowSec"><option value="0">إيقاف (٠)</option><option value="5">٥ ثواني</option><option value="10">١٠ ثواني</option><option value="30">٣٠ ثانية</option><option value="60">دقيقة</option><option value="300">٥ دقائق</option><option value="600">١٠ دقائق</option><option value="3600">ساعة</option><option value="21600">٦ ساعات</option></select></div>
      <div style="flex:1;min-width:130px"><label class="lbl">أو مدة مخصصة (ثانية)</label><input class="inp" id="slowCustom" type="number" min="0" max="21600" placeholder="مثال 45"></div>
    </div>
    <div class="tk-actions"><button class="btn btn-primary sm" id="slowApply">تطبيق على ديسكورد</button><span id="slowOut" style="font-size:12px;color:var(--muted)"></span></div>
    <div style="margin-top:12px;border-top:1px solid var(--line);padding-top:10px">
      <div class="lbl">الحالة الحالية في ديسكورد</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${slowChips||`<span style="font-size:12px;color:var(--muted)">ما فيه قنوات نصية ظاهرة — تأكد أن البوت داخل السيرفر.</span>`}</div>
      <div style="font-size:11.5px;color:var(--muted);margin-top:8px">${slowLast?("آخر تطبيق من الموقع: "+(slowLast.channelId==="all"?"كل القنوات":"قناة واحدة")+" · "+secTxt(Number(slowLast.seconds||0))+" · "+dateStr(slowLast.at)):"ما فيه تطبيق من الموقع بعد."}</div>
    </div>
  </section>`;
  const caseRows=(M.cases||[]).map(c=>`<div class="card row" style="margin-bottom:6px">
    <div class="rank">#${c.id}</div>
    <div class="rname">${esc(c.userName||c.userId)}<div class="rsub">${esc((c.reason||"").slice(0,80))}</div></div>
    <div class="rval" style="font-size:11px">${esc(c.type)} · ${dateStr(c.at)}</div>
  </div>`).join("");
  return head+permCard+picker+`
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">عتبات التحذيرات</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:140px"><label class="lbl">٣ تحذيرات</label>
        <select class="inp" id="modAt3">${MOD_ACTIONS.map(([v,n])=>`<option value="${v}" ${(st.warn&&st.warn.at3)===v?"selected":""}>${n}</option>`).join("")}<option value="none" ${(st.warn&&st.warn.at3)==="none"?"selected":""}>بلا</option></select></div>
      <div style="flex:1;min-width:140px"><label class="lbl">٥ تحذيرات</label>
        <select class="inp" id="modAt5">${MOD_ACTIONS.map(([v,n])=>`<option value="${v}" ${(st.warn&&st.warn.at5)===v?"selected":""}>${n}</option>`).join("")}<option value="none" ${(st.warn&&st.warn.at5)==="none"?"selected":""}>بلا</option></select></div>
      <div style="flex:1;min-width:120px"><label class="lbl">مدة التايم أوت (دقيقة)</label><input class="inp" id="modTimeoutMin" type="number" min="1" value="${(st.warn&&st.warn.timeoutMin)||60}"></div>
    </div>
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">الأوتومود</b>
    <div class="sub" style="margin:6px 0 10px">كل قاعدة لها تشغيل/إيقاف وعقوبة. المشرفون (Manage Messages) والقنوات المستثناة ما تنطبق عليهم.</div>
    ${rules}
    ${wordsCard}
    ${premRules}
    <div style="border-top:1px solid var(--line);margin-top:12px;padding-top:12px">
      <label class="lbl">جرّب القواعد (اختبار جاف — ما ينفّذ شي على السيرفر)</label>
      <textarea class="inp" id="amTestText" rows="2" style="resize:vertical" placeholder="اكتب نص تجربة: رابط، دعوة، كابس..."></textarea>
      <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:center">
        <input class="inp" id="amTestMentions" type="number" min="0" value="0" style="width:110px" title="عدد المنشنات">
        <button class="btn btn-ghost" id="amTestBtn">جرّب القواعد</button>
        <span id="amTestOut" style="font-size:13px;color:var(--muted)"></span>
      </div>
      <div class="sub" style="margin-top:6px;font-size:11px">يستخدم نفس دوال المطابقة اللي يستخدمها البوت. قواعد التكرار والسبام تحتاج رسائل متتابعة، فما تنفحص هنا.</div>
    </div>
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">حماية الغزو</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="raidOn" ${raid.on?"checked":""}> تشغيل</label>
      <div style="flex:1;min-width:110px"><label class="lbl">حد الدخول</label><input class="inp" id="raidLimit" type="number" min="1" value="${raid.joinLimit||10}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">خلال (ثانية)</label><input class="inp" id="raidWindow" type="number" min="5" value="${raid.windowSec||30}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">عمر الحساب (يوم)</label><input class="inp" id="raidAge" type="number" min="0" value="${raid.minAgeDays||0}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">الإجراء</label><select class="inp" id="raidAction"><option value="kick" ${raid.action==="kick"?"selected":""}>كيك</option><option value="ban" ${raid.action==="ban"?"selected":""}>بان</option></select></div>
    </div>
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">سجلات السيرفر</b>
    <label class="lbl">قناة السجلات</label>
    <select class="inp" id="logChannel"><option value="">— بدون —</option>${chs}</select>
    <div class="sub" style="margin-top:8px;font-size:12px">يتسجل: رسالة محذوفة/معدلة، دخول وخروج، تغيير رتب وكنية، إجراءات إدارية، تعديل قنوات.</div>
  </section>

  ${(()=>{
    const ar=(st.antiraid)||{on:false,age:{on:false,tier:"week",days:7},rate:{on:false,joins:10,seconds:30},action:"kick",timeoutMin:60,autoban:{on:false,ids:[],keywords:[]},logChannel:""};
    const el=(st.evlog)||{on:false,defaultChannel:"",events:{}};
    const cg=(st.cmdguard)||{bypassRoles:[],commands:{}};
    const tierSel=["week","month","3months","custom"].map(v=>`<option value="${v}" ${ar.age.tier===v?"selected":""}>${v==="week"?"أسبوع":v==="month"?"شهر":v==="3months"?"٣ أشهر":"مخصص"}</option>`).join("");
    const actSel=["kick","ban","timeout"].map(v=>`<option value="${v}" ${ar.action===v?"selected":""}>${v==="kick"?"طرد":v==="ban"?"حظر":"تايم أوت"}</option>`).join("");
    const selCh=(cur)=>((S.prot&&S.prot.channels)||[]).filter(c=>[0,5,15].includes(Number(c.type))).map(c=>`<option value="${c.id}" ${cur===c.id?"selected":""}># ${esc(c.name)}</option>`).join("");
    const elRows=EVLOG_EVENTS.map(e=>{
      const c=(el.events&&el.events[e.k])||{};
      return `<tr><td style="padding:4px 6px"><input type="checkbox" data-el-on="${e.k}" ${c.on?"checked":""}></td><td style="padding:4px 6px;font-size:12px;white-space:nowrap">${e.n}</td><td style="padding:4px 6px"><select class="inp" data-el-ch="${e.k}" style="min-width:120px"><option value="">— بدون —</option>${selCh(c.channel)}</select></td><td style="padding:4px 6px"><input type="color" data-el-color="${e.k}" value="${c.color||e.c}" style="width:44px;height:28px;background:transparent;border:1px solid #1b2a1b;border-radius:6px"></td></tr>`;
    }).join("");
    const cgNames=Object.keys(cg.commands||{});
    const cgRows=cgNames.length?cgNames.map(n=>{
      const c=cg.commands[n]||{};
      return `<div style="display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid #101a10"><b style="font-size:12px;min-width:120px">/${n}</b><label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" data-cg-on="${n}" ${c.enabled!==false?"checked":""}> مفعّل</label><span style="font-size:11px;color:var(--muted);margin-inline-start:auto">رتب مسموحة ${(c.allowRoles||[]).length} · ممنوعة ${(c.denyRoles||[]).length} · قنوات ${(c.allowChannels||[]).length+(c.denyChannels||[]).length}</span><button class="btn btn-ghost sm" data-cg-ren="${n}" title="تعديل الاسم">✎</button><button class="btn btn-ghost sm" data-cg-del="${n}" title="حذف">🗑</button></div>`;
    }).join(""):`<div class="sub" style="font-size:12px">ما فيه أوامر مخصصة بعد — كل الأوامر شغالة بالإعداد الافتراضي.</div>`;
    return `
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">مكافحة الغزو — عمر الحساب ومعدل الدخول</b>
    <div class="sub" style="margin-top:6px;font-size:12px">إجراء تلقائي للأعضاء الجدد حسب عمر الحساب أو معدل الدخول، مع قواعد حظر تلقائي.</div>
    <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="arOn" ${ar.on?"checked":""}> تشغيل</label>
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="arAgeOn" ${ar.age.on?"checked":""}> فحص عمر الحساب</label>
      <div style="flex:1;min-width:120px"><label class="lbl">الحد الأدنى للعمر</label><select class="inp" id="arAgeTier">${tierSel}</select></div>
      <div style="flex:1;min-width:100px"><label class="lbl">أيام (للمخصص)</label><input class="inp" id="arAgeDays" type="number" min="1" max="365" value="${ar.age.days||7}"></div>
    </div>
    <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="arRateOn" ${ar.rate.on?"checked":""}> فحص معدل الدخول</label>
      <div style="flex:1;min-width:100px"><label class="lbl">عدد الدخول</label><input class="inp" id="arJoins" type="number" min="5" max="100" value="${ar.rate.joins||10}"></div>
      <div style="flex:1;min-width:100px"><label class="lbl">خلال (ثانية)</label><input class="inp" id="arSeconds" type="number" min="5" max="600" value="${ar.rate.seconds||30}"></div>
    </div>
    <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:1;min-width:120px"><label class="lbl">الإجراء</label><select class="inp" id="arAction">${actSel}</select></div>
      <div style="flex:1;min-width:110px"><label class="lbl">مدة التايم أوت (دقيقة)</label><input class="inp" id="arTimeout" type="number" min="1" max="10080" value="${ar.timeoutMin||60}"></div>
      <div style="flex:1;min-width:140px"><label class="lbl">قناة إشعار الغزو</label><select class="inp" id="arLog"><option value="">— بدون —</option>${selCh(ar.logChannel)}</select></div>
    </div>
    <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="arAutoban" ${ar.autoban.on?"checked":""}> حظر تلقائي</label>
      <div style="flex:2;min-width:200px"><label class="lbl">آيديات ممنوعة (بفاصلة)</label><input class="inp" id="arAbIds" value="${(ar.autoban.ids||[]).join(", ")}"></div>
      <div style="flex:2;min-width:200px"><label class="lbl">كلمات ممنوعة في الاسم</label><input class="inp" id="arAbWords" value="${(ar.autoban.keywords||[]).join(", ")}"></div>
    </div>
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">سجل الأحداث — ٢٦ نوع</b>
    <div class="sub" style="margin-top:6px;font-size:12px">لكل نوع قناة ولون مستقل، والألوان نفس اللي يستخدمها البوت في الإمبد.</div>
    <div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="elOn" ${el.on?"checked":""}> تشغيل السجل</label>
      <div style="flex:1;min-width:160px"><label class="lbl">القناة الافتراضية</label><select class="inp" id="elDefault"><option value="">— بدون —</option>${selCh(el.defaultChannel)}</select></div>
    </div>
    <div style="margin-top:12px;max-height:420px;overflow:auto">
      <table style="width:100%;border-collapse:collapse;font-size:12px">
        <thead><tr style="color:var(--muted);font-size:11px"><th style="text-align:start;padding:4px 6px">مفعّل</th><th style="text-align:start;padding:4px 6px">الحدث</th><th style="text-align:start;padding:4px 6px">القناة</th><th style="text-align:start;padding:4px 6px">اللون</th></tr></thead>
        <tbody>${elRows}</tbody>
      </table>
    </div>
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">صلاحيات الأوامر</b>
    <div class="sub" style="margin-top:6px;font-size:12px">أوقف أمر أو رجّعه. أصحاب Administrator يتجاوزون القيود دائماً.</div>
    <div class="gift-row" style="margin-top:10px">
      <input class="inp" id="cgNew" placeholder="اسم الأمر مثل avatar">
      <button class="btn" id="cgAdd">أضف أمر</button>
    </div>
    <div style="margin-top:10px" id="cgList">${cgRows}</div>
  </section>`;
  })()}
  ${slowCard}
  <div class="tk-actions" style="margin-bottom:16px"><button class="btn btn-primary" id="modSave">${t("mod_save")}</button></div>
  <div class="head" style="margin-bottom:8px"><div><h3 style="margin:0;font-size:15px">سجل الحالات (${(M.cases||[]).length})</h3></div></div>
  <div class="gift-row" style="margin-bottom:10px">
    <input class="inp" id="modSearch" placeholder="بحث بآيدي العضو" value="${esc(S.modSearch||"")}">
    <button class="btn" id="modSearchBtn">بحث</button>
  </div>
  ${caseRows||`<div class="card empty">ما فيه حالات بعد</div>`}`;
}
async function ensureGuilds(){
  if(S.guilds && S.guilds.length) return S.guilds;
  for(let i=0;i<3;i++){
    try{ const {data}=await api("/api/guilds"); const arr=(data&&(data.guilds||data.list))||[]; if(arr.length){ S.guilds=arr; break; } }catch(_){}
    await new Promise(r=>setTimeout(r,800));
  }
  if(!S.guilds) S.guilds=[];
  return S.guilds;
}
async function loadMod(){
  await ensureGuilds();
  const gid=S.protGuild||"";
  if(!gid) return;
  try{
    const q="?guild="+encodeURIComponent(gid)+(S.modSearch?"&user="+encodeURIComponent(S.modSearch):"");
    const [a,b,c,d]=await Promise.all([api("/api/mod/settings"+q), api("/api/mod/cases"+q), api("/api/perm/audit?guild="+encodeURIComponent(gid)).catch(()=>({data:null})), api("/api/mod/slowmode?guild="+encodeURIComponent(gid)).catch(()=>({data:null}))]);
    S.modErr=a.ok?null:((a.data&&a.data.error)||"forbidden");
    S.mod={settings:(a.data&&a.data.settings)||{}, cases:(b.data&&b.data.cases)||[]};
    S.perm=(c&&c.data&&c.data.audit)||null;
    S.slow=(d&&d.data)||null;
  }catch(e){ S.mod={settings:{},cases:[]}; }
  try{ const {data:p}=await api("/api/protect/"+gid); if(p){ S.prot=p; } }catch(_){}
}
function bindMod(){
  const gs=$("modGuild");
  if(gs) gs.addEventListener("change", async ()=>{
    S.protGuild=gs.value||"";
    try{ if(S.protGuild) localStorage.setItem(GUILD_KEY,S.protGuild); else localStorage.removeItem(GUILD_KEY); }catch(_){}
    S.mod=null; S.prot=null;
    $("view").innerHTML=viewMod();
    await loadMod();
    if(currentRoute==="mod"){ $("view").innerHTML=viewMod(); bindMod(); }
  });
  ["arOn","arAgeOn","arRateOn","arAutoban","elOn"].forEach(function(id){ const e2=$(id); if(e2&&!e2.dataset.touchBound){ e2.dataset.touchBound="1"; e2.addEventListener("change",function(){ e2.dataset.touched="1"; }); } });
  const cgAddBtn=$("cgAdd");
  if(cgAddBtn&&!cgAddBtn.dataset.bound){ cgAddBtn.dataset.bound="1"; cgAddBtn.addEventListener("click",function(ev){ ev.preventDefault(); const inp=$("cgNew"); const nm=(inp&&inp.value||"").trim().replace(/^\//,"").toLowerCase().replace(/[^\p{L}\p{N}_-]/gu,"").slice(0,32); if(!nm){ toast("اكتب اسم الأمر أولاً",true); return; } const list=$("cgList"); if(list&&!list.querySelector('[data-cg-on="'+nm+'"]')){ const row=document.createElement("div"); row.style.cssText="display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid #101a10"; row.innerHTML='<b style="font-size:12px;min-width:120px">/'+nm+'</b><label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" data-cg-on="'+nm+'" checked> مفعّل</label><span style="font-size:11px;color:var(--muted);margin-inline-start:auto">جارٍ الحفظ…</span>'; list.prepend(row); } if(inp) inp.value=""; toast("أُضيف /"+nm+" — جارٍ الحفظ"); const sb=$("modSave"); if(sb){ sb.click(); } else { toast("زر الحفظ غير موجود في الصفحة",true); } }); }
  const cgListEl=$("cgList");
  if(cgListEl&&!cgListEl.dataset.bound){ cgListEl.dataset.bound="1"; cgListEl.addEventListener("click",function(ev){
      const del=ev.target.closest("[data-cg-del]");
      const ren=ev.target.closest("[data-cg-ren]");
      const gid2=S.protGuild||"";
      const reload=function(){ setTimeout(function(){ loadMod().then(function(){ if(currentRoute==="mod"){ $("view").innerHTML=viewMod(); bindMod(); } }); },900); };
      if(del){ const nm=del.dataset.cgDel; if(!confirm("حذف الأمر /"+nm+"؟")) return; toast("جارٍ حذف /"+nm);
        api("/api/mod/save",{method:"POST",body:JSON.stringify({guild:gid2,patch:{cmdguard:{remove:[nm]}}})}).then(function(){ toast("تم حذف /"+nm); reload(); }).catch(function(){ toast("فشل الحذف",true); }); return; }
      if(ren){ const nm=ren.dataset.cgRen; const raw=prompt("الاسم الجديد للأمر (بدون /)", nm); if(!raw) return;
        const clean=String(raw).trim().replace(/^\//,"").toLowerCase().replace(/[^\p{L}\p{N}_-]/gu,"").slice(0,32);
        if(!clean){ toast("اسم غير صالح",true); return; } if(clean===nm){ return; }
        const cmds={}; cmds[clean]={enabled:true};
        api("/api/mod/save",{method:"POST",body:JSON.stringify({guild:gid2,patch:{cmdguard:{commands:cmds,remove:[nm]}}})}).then(function(){ toast("تم تعديل الاسم إلى /"+clean); reload(); }).catch(function(){ toast("فشل التعديل",true); }); return; }
    }); }
  const btn=$("modSave");
  if(btn) btn.addEventListener("click", async ()=>{
    const gid=S.protGuild||""; if(!gid) return;
    const patch={warn:{at3:$("modAt3").value,at5:$("modAt5").value,timeoutMin:Number($("modTimeoutMin").value||60)},
      automod:{}, raid:{on:$("raidOn").checked,joinLimit:Number($("raidLimit").value||10),windowSec:Number($("raidWindow").value||30),minAgeDays:Number($("raidAge").value||0),action:$("raidAction").value},
      logs:{channel:$("logChannel").value||null}};
    const numv=(id,def)=>{const e2=$(id);const v=e2?Number(e2.value):NaN;return Number.isFinite(v)?v:def;};
    const chkv=(id)=>{const e2=$(id);return !!(e2&&e2.checked);};
    const listOf=(id)=>{const e2=$(id);return e2?String(e2.value||"").split(",").map(x=>x.trim()).filter(Boolean):[];};
    const stt=((S.mod||{}).settings)||{};
    if(stt.antiraid&&($("arOn")||$("arAction"))){
      patch.antiraid={on:chkv("arOn"),age:{on:chkv("arAgeOn"),tier:(($("arAgeTier")||{}).value||"week"),days:numv("arAgeDays",7)},
        rate:{on:chkv("arRateOn"),joins:numv("arJoins",10),seconds:numv("arSeconds",30)},
        action:(($("arAction")||{}).value||"kick"),timeoutMin:numv("arTimeout",60),logChannel:(($("arLog")||{}).value||""),
        autoban:{on:chkv("arAutoban"),ids:listOf("arAbIds").filter(x=>/^[0-9]{5,25}$/.test(x)),keywords:listOf("arAbWords").map(x=>x.toLowerCase())}};
    }
    if(stt.evlog&&($("elOn")||$("elDefault"))){
      const evs={};
      document.querySelectorAll("[data-el-on]").forEach(x=>{const k=x.dataset.elOn;evs[k]=evs[k]||{};evs[k].on=x.checked;});
      document.querySelectorAll("[data-el-ch]").forEach(x=>{const k=x.dataset.elCh;evs[k]=evs[k]||{};evs[k].channel=x.value||"";});
      document.querySelectorAll("[data-el-color]").forEach(x=>{const k=x.dataset.elColor;evs[k]=evs[k]||{};evs[k].color=x.value||"";});
      patch.evlog={on:chkv("elOn"),defaultChannel:(($("elDefault")||{}).value||""),events:evs};
    }
    const cgCmds={};
    document.querySelectorAll("[data-cg-on]").forEach(x=>{cgCmds[x.dataset.cgOn]={enabled:!!x.checked};});
    if($("cgNew")&&$("cgNew").value.trim()){ cgCmds[$("cgNew").value.trim().toLowerCase()]={enabled:true}; }
    if(Object.keys(cgCmds).length) patch.cmdguard={commands:cgCmds};
    document.querySelectorAll("[data-am-on]").forEach(x=>{ if(x.disabled) return; const k=x.dataset.amOn; patch.automod[k]=patch.automod[k]||{}; patch.automod[k].on=x.checked; });
    document.querySelectorAll("[data-am-act]").forEach(x=>{ if(x.disabled) return; const k=x.dataset.amAct; patch.automod[k]=patch.automod[k]||{}; patch.automod[k].action=x.value; });
    document.querySelectorAll("[data-am-num]").forEach(x=>{ if(x.disabled) return; const k=x.dataset.amNum; patch.automod[k]=patch.automod[k]||{}; patch.automod[k].max=Math.max(1,Math.min(50,Math.trunc(Number(x.value)||1))); });
    btn.disabled=true; const old=btn.textContent; btn.textContent=t("saving");
    try{
      const {data}=await api("/api/mod/save",{method:"POST",body:JSON.stringify({guild:gid,patch})});
      let jobRow=null;
      if(data&&data.id){
        for(let i=0;i<45;i++){ await new Promise(r=>setTimeout(r,1000)); const st=await api("/api/admin/jobs"); jobRow=((st.data&&st.data.jobs)||[]).find(x=>String(x.id)===String(data.id))||null; if(jobRow&&(jobRow.status==="done"||jobRow.status==="failed")){ break; } }
      }
      if(jobRow&&jobRow.status==="done"){
        toast(t("saved"));
        await loadMod(); if(currentRoute==="mod"){ $("view").innerHTML=viewMod(); bindMod(); }}
    }catch(e){ toast(t("err_generic"),true); }
    btn.disabled=false; btn.textContent=old;
  });
  const amWordsSave=async(list)=>{
    const gid=S.protGuild||""; if(!gid) return;
    const out=$("amWordOut"); if(out) out.textContent="جارٍ الحفظ…";
    try{
      const {ok,data}=await api("/api/mod/save",{method:"POST",body:JSON.stringify({guild:gid,patch:{automod:{words:{list:list.slice()}}}})});
      if(ok&&data&&data.id){ if(out) out.textContent="تم الحفظ"; }
      else { if(out) out.textContent=""; toast(t("err_generic"),true); }
    }catch(e){ if(out) out.textContent=""; toast(t("err_generic"),true); }
    setTimeout(()=>{ const o=$("amWordOut"); if(o) o.textContent=""; },4000);
  };
  const amWordAdd=$("amWordAdd"), amWordInput=$("amWordInput");
  if(amWordAdd) amWordAdd.addEventListener("click", async ()=>{
    const raw=(amWordInput.value||"").replace(/\s+/g," ").trim();
    if(!raw){ amWordInput.focus(); return; }
    if(raw.length>40){ toast("الحد ٤٠ حرفًا للكلمة",true); return; }
    const list=(S.amWords||[]).slice();
    if(list.some(w=>w.toLowerCase()===raw.toLowerCase())){ toast("الكلمة مضافة من قبل",true); return; }
    if(list.length>=200){ toast("الحد الأقصى ٢٠٠ كلمة للسيرفر",true); return; }
    list.push(raw); S.amWords=list; amWordInput.value=""; amWordsRender();
    await amWordsSave(list);
  });
  if(amWordInput) amWordInput.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); if(amWordAdd) amWordAdd.click(); } });
  const amWordsBox=$("amWordsList");
  if(amWordsBox) amWordsBox.addEventListener("click", async (e)=>{
    const b=e.target.closest("[data-am-word-del]"); if(!b) return;
    const w=b.getAttribute("data-am-word-del");
    const list=(S.amWords||[]).filter(x=>x!==w); S.amWords=list; amWordsRender();
    await amWordsSave(list);
  });
  const slowBtn=$("slowApply");
  if(slowBtn) slowBtn.addEventListener("click", async ()=>{
    const gid=S.protGuild||""; if(!gid) return;
    const customRaw=(($("slowCustom")||{}).value||"").trim();
    const custom=Number(customRaw);
    const seconds=(customRaw!=="" && Number.isFinite(custom))?Math.max(0,Math.min(21600,Math.trunc(custom))):Number(($("slowSec")||{}).value||0);
    const channelId=($("slowCh")||{}).value||"all";
    slowBtn.disabled=true; const old=slowBtn.textContent; slowBtn.textContent=t("saving");
    const out=$("slowOut"); if(out) out.textContent="";
    try{
      const {ok,data}=await api("/api/mod/slowmode",{method:"POST",body:JSON.stringify({guild:gid,channelId,seconds})});
      if(!ok||(data&&data.error)||!Array.isArray(data&&data.applied)){
        const map={forbidden:"ما عندك صلاحية إدارة القنوات في هذا السيرفر.",bad_seconds:"المدة لازم تكون بين ٠ و٢١٦٠٠ ثانية.",bad_channel:"اختر قناة صحيحة.",no_channels:"ما فيه قنوات نصية لتطبيق السلو مود.",no_session:"سجّل دخول من جديد."};
        toast(map[data&&data.error]||t("err_generic"),true);
      }else{
        const n=(data.applied||[]).length, f=(data.failed||[]).length;
        toast(f?("تم التطبيق على "+n+" قناة، وفشل "+f):("تم تطبيق السلو مود على "+n+" قناة"));
        await loadMod();
        if(currentRoute==="mod"){ $("view").innerHTML=viewMod(); bindMod(); }
        const o2=$("slowOut"); if(o2) o2.textContent=(f?("فشل "+f):"تم");
      }
    }catch(e){ toast(t("err_generic"),true); }
    slowBtn.disabled=false; slowBtn.textContent=old;
  });
  const amBtn=$("amTestBtn");
  if(amBtn) amBtn.addEventListener("click", async ()=>{
    const gid=S.protGuild||""; if(!gid) return;
    const text=($("amTestText")||{}).value||"";
    if(!text.trim()){ toast("اكتب نص تجربة",true); return; }
    const out=$("amTestOut"); out.textContent="جاري الفحص…";
    amBtn.disabled=true;
    try{
      const {data}=await api("/api/mod/test",{method:"POST",body:JSON.stringify({guild:gid,text,mentions:Number(($("amTestMentions")||{}).value||0)})});
      if(!data||!data.id){ out.textContent="تعذر بدء الاختبار"; amBtn.disabled=false; return; }
      let res=null;
      for(let i=0;i<10;i++){ await new Promise(r=>setTimeout(r,1200)); const st=await api("/api/job/"+data.id); const d=st.data||{}; if(d.status&&d.status!=="pending"){ res=d; break; } }
      if(!res||res.status!=="done"){ out.textContent="ما رجع نتيجة، جرّب مرة ثانية"; }
      else{
        const r=res.result||{};
        const NAMES={invites:"دعوات",links:"روابط",mentions:"منشنات",words:"كلمات ممنوعة",caps:"كابس",spam:"سبام",repeat:"تكرار"};
        const ACTS={delete:"حذف الرسالة",timeout:"تايم أوت",warn:"تحذير",kick:"كيك",ban:"بان"};
        if(r.rule){ out.innerHTML=`<span style="color:var(--green)">تنطبق قاعدة «${NAMES[r.rule]||r.rule}» فتصير «${ACTS[r.action]||r.action}»</span> <span style="color:var(--muted)">(نسبة الكابس ${r.caps||0}%)</span>`; }
        else { out.innerHTML=`<span style="color:var(--muted)">ما تنطبق أي قاعدة (نسبة الكابس ${r.caps||0}%). القواعد المفعّلة: ${(r.enabled||[]).map(k=>NAMES[k]||k).join(" · ")||"ولا وحدة"}</span>`; }
      }
    }catch(e){ out.textContent="خطأ في الاتصال"; }
    amBtn.disabled=false;
  });
  const sb=$("modSearchBtn");
  if(sb) sb.addEventListener("click", async ()=>{ S.modSearch=($("modSearch").value||"").trim(); await loadMod(); $("view").innerHTML=viewMod(); bindMod(); });
}

/* ---------------- المميزات ---------------- */
function featChs(sel){
  const chs=((S.prot&&S.prot.channels)||[]).filter(c=>[0,5,15].includes(Number(c.type)));
  const cur=String(sel||"");
  let opts=chs.map(c=>`<option value="${c.id}" ${cur===String(c.id)?"selected":""}># ${esc(c.name)}</option>`).join("");
  if(cur && !chs.some(c=>String(c.id)===cur)) opts=`<option value="${cur}" selected>${cur} (قناة غير موجودة)</option>`+opts;
  return opts;
}
function featRoles(sel){
  const roles=((S.meta&&S.meta.roles)||[]).filter(r=>!r.managed);
  const cur=String(sel||"");
  let opts=roles.map(r=>`<option value="${r.id}" ${cur===r.id?"selected":""}>${esc(r.name)}</option>`).join("");
  if(cur && !roles.some(r=>r.id===cur)) opts=`<option value="${cur}" selected>${cur} (غير موجود)</option>`+opts;
  return `<option value="">- بدون -</option>`+opts;
}
function featVc(sel){
  const chs=((S.prot&&S.prot.channels)||[]).filter(c=>Number(c.type)===2);
  const cur=String(sel||"");
  let opts=chs.map(c=>`<option value="${c.id}" ${cur===String(c.id)?"selected":""}>${esc(c.name)}</option>`).join("");
  if(cur && !chs.some(c=>String(c.id)===cur)) opts=`<option value="${cur}" selected>${cur} (قناة غير موجودة)</option>`+opts;
  return opts;
}
const FORM_TYPES=[{k:"application",label:"تقديم"},{k:"feedback",label:"فيد باك"},{k:"complaint",label:"شكوى"},{k:"partner",label:"شراكة"},{k:"role",label:"طلب رتبة"}];
const FORM_TPLS={
    admin:{label:"تقديم إداري",q:["text: اسمك وعمرك؟","select: كم ساعة تقدر تعطي للسيرفر يومياً؟ | أقل من ساعة ; 1-3 ساعات ; 3-6 ساعات ; أكثر من 6","long: ليش تبي تنضم لفريق الإدارة؟","long: موقف صار لك كأدمن وكيف تعاملت معه؟","bool: عندك خبرة سابقة في الإدارة؟"]},
    support:{label:"فريق الدعم",q:["text: اسمك وعمرك؟","select: أي شفت تقدر تغطي؟ | صباحي ; مسائي ; ليلي ; أي وقت","long: كيف تتعامل مع عضو غاضب؟","number: كم ساعة أسبوعياً تقدر تخصصها؟","bool: تعرف تستخدم التذاكر؟"]},
    developer:{label:"مطوّر / بوتات",q:["text: اسمك وعمرك؟","long: وش لغات البرمجة اللي تتقنها؟","long: اذكر مشروعين سويتهم (روابط)","select: خبرتك في discord.js؟ | مبتدئ ; متوسط ; متقدم ; خبير","file: أرفق نماذج من شغلك"]},
    events:{label:"فريق الفعاليات",q:["text: اسمك وعمرك؟","long: وش فكرة فعالية تقدر تنظمها؟","select: متى تكون متفرغ؟ | نهاية الأسبوع ; أيام الأسبوع ; كل الوقت","number: كم فعالية نظمت قبل؟","long: كيف تجذب المشاركين؟"]},
    partner:{label:"شراكة",q:["text: اسم الجهة أو السيرفر؟","number: كم عدد أعضاء سيرفرك؟","long: وش عرض الشراكة اللي تقترحه؟","text: رابط دعوة سيرفرك (دائم)","bool: تقبل الشراكة المتبادلة؟"]},
    feedback:{label:"فيد باك وتقييم",q:["scale: قيّم السيرفر من 5","long: وش أعجبك؟","long: وش نقدر نحسّن؟","bool: تنصح غيرك ينضم؟"]},
    role:{label:"طلب رتبة",q:["text: أي رتبة تبي؟","long: ليش تستحقها؟","long: خبرتك في المجال؟","scale: قيّم نفسك من 5"]},
    clan:{label:"انضمام كلان",q:["text: اسمك في اللعبة وآي دي اللاعب؟","select: مستواك في اللعبة؟ | مبتدئ ; متوسط ; محترف","number: كم ساعة تلعب يومياً؟","multi: وش الأدوار اللي تجيدها؟ | هجوم ; دفاع ; دعم ; قناص","long: ليش تبي تنضم لنا؟"]}
};

/* ---------------- الاستبيانات: أنواع الأسئلة والقوالب والتبويبات ---------------- */
const FM_QKINDS=[
  {k:"text",label:"نص قصير",ex:"text: اسمك وعمرك؟",note:"سطر واحد"},
  {k:"long",label:"نص طويل",ex:"long: ليش تبي تنضم؟",note:"عدة أسطر"},
  {k:"select",label:"اختيار واحد",ex:"select: أي شفت؟ | صباحي ; مسائي",note:"خيار واحد من قائمة"},
  {k:"multi",label:"اختيار متعدد",ex:"multi: وش تجيد؟ | هجوم ; دفاع",note:"أكثر من خيار"},
  {k:"bool",label:"نعم / لا",ex:"bool: عندك خبرة سابقة؟",note:"زرين"},
  {k:"number",label:"رقم",ex:"number: كم ساعة أسبوعياً؟",note:"أرقام فقط"},
  {k:"scale",label:"تقييم من ٥",ex:"scale: قيّم نفسك من 5",note:"نجوم"},
  {k:"file",label:"رفع ملف",ex:"file: أرفق نماذج من شغلك",note:"مرفق في الثريد"}
];
const FM_TABS=[["forms","forms_all"],["questions","forms_qs"],["templates","forms_tpl"],["conditions","forms_cond"],["responses","forms_resp"],["export","forms_exp"]];

function fmCfg(type){
  const all=((S.feat&&S.feat.settings)||{}).forms||{};
  return all[type]||{on:false,title:"",questions:[],channel:"",review:"",role:"",acceptMsg:"",rejectMsg:""};
}
function fmQsText(cfg){
  return (((cfg||{}).questions)||[]).map(q=>typeof q==="string"?q:`${q.t||"text"}: ${q.q||""}${(q.opts&&q.opts.length)?" | "+q.opts.join(" ; "):""}`).join("\n");
}
function fmFormLink(gid,type){
  const base=location.origin+location.pathname.replace(/index\.html$/,"");
  return base+"form.html?guild="+encodeURIComponent(gid)+"&type="+encodeURIComponent(type);
}
function fmTabsBar(tab){
  return `<div class="fm-tabs">${FM_TABS.map(([k,l])=>`<a href="#/forms${k==="forms"?"":"/"+k}" class="${tab===k?"on":""}">${t(l)}</a>`).join("")}</div>`;
}
function fmGuildBar(){
  const gid=String(S.protGuild||"");
  const g=((S.guilds||[]).find(x=>String(x.id)===gid))||null;
  const name=g?(g.name||gid):(gid||"");
  return `<section class="card pad" style="margin-bottom:10px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">
    <div style="flex:2;min-width:170px">
      <div class="lbl">السيرفر الحالي</div>
      <div style="font-size:13.5px;font-weight:700;margin-top:4px">${name?esc(name):"ما اخترت سيرفر"}</div>
    </div>
    <a class="btn btn-ghost sm" href="#/servers" style="width:auto">${gid?"تغيير السيرفر من «السيرفرات»":"اختر سيرفراً من «السيرفرات»"}</a>
    <div style="font-size:11.5px;color:var(--muted);flex:1;min-width:150px">الاختيار يتم من صفحة السيرفرات ثم «إدارة».</div>
  </section>`;
}
function fmCondFromDOM(){
  return {minAgeDays:Number((($("fmMinAge")||{}).value||0)),minMemberDays:Number((($("fmMinMem")||{}).value||0)),cooldownHours:Number((($("fmCool")||{}).value||0)),maxOpen:Number((($("fmMaxOpen")||{}).value||0)),reqRoles:(($("fmReqRoles")||{}).value||"").split(/[,،\s]+/).map(x=>x.trim()).filter(Boolean),blockRoles:(($("fmBlockRoles")||{}).value||"").split(/[,،\s]+/).map(x=>x.trim()).filter(Boolean),openAt:(($("fmOpenAt")||{}).value||"").trim(),closeAt:(($("fmCloseAt")||{}).value||"").trim()};
}
function fmPatchFromDOM(){
  return {on:!!($("fmOn")||{}).checked,channel:($("fmCh")||{}).value||"",review:($("fmRv")||{}).value||"",role:(($("fmRole")||{}).value||"").trim(),rolePending:(($("fmRolePending")||{}).value||"").trim(),reviewersRole:(($("fmReviewers")||{}).value||"").trim(),title:(($("fmTitle")||{}).value||"").trim(),threads:!!($("fmThreads")||{}).checked,voting:!!($("fmVoting")||{}).checked,questions:((($("fmQs")||{}).value||"").split("\n").map(x=>x.trim()).filter(Boolean)),acceptMsg:(($("fmAcc")||{}).value||"").trim(),rejectMsg:(($("fmRej")||{}).value||"").trim(),cond:fmCondFromDOM()};
}
async function fmReload(){
  const gid=S.protGuild||""; if(!gid) return;
  try{ const {data}=await api("/api/feat/settings?guild="+encodeURIComponent(gid)); S.feat={settings:(data&&data.settings)||{}}; }catch(_){}
}
// تحميل سريع لصفحة الاستمارات: الإعدادات + القنوات + الرتب المحفوظة (بدون تشغيل فحص صلاحيات جديد)
async function fmLoadBasics(){
  const gid=S.protGuild||""; if(!gid) return;
  await fmReload();
  try{ const {data:p}=await api("/api/protect/"+gid); if(p) S.prot=p; }catch(_){}
  if(!S.meta || !((S.meta.roles||[]).length)){
    try{ const {data:a}=await api("/api/perm/audit?guild="+encodeURIComponent(gid)); S.meta=(a&&a.audit)||{}; }catch(_){}
  }
}
function applyFeatPatchLocal(patch){
  try{
    S.feat = S.feat || {};
    S.feat.settings = Object.assign({}, (S.feat.settings||{}), patch||{});
  }catch(_){}
}
async function fmSave(patchFn, okMsg){
  const gid=S.protGuild||""; if(!gid){ toast(t("pick_from_servers"),true); return false; }
  const all=(S.feat&&S.feat.settings)||{};
  const type=S.fmType||"application";
  const forms=Object.assign({}, all.forms||{});
  forms[type]=patchFn(Object.assign({}, forms[type]||{}));
  const patch=Object.assign({}, all, {forms});
  try{
    const {ok,data}=await api("/api/feat/save",{method:"POST",body:JSON.stringify({guild:gid,patch})});
    if(!ok || (data&&data.error)){ toast(t("err_generic"),true); return false; }
    applyFeatPatchLocal({forms});
    let confirmed=false;
    if(data&&data.id){
      for(let i=0;i<8;i++){
        await new Promise(r=>setTimeout(r,1200));
        try{ const st=await api("/api/job/"+data.id); const row=st.data||{}; if(row.status&&row.status!=="pending"&&row.status!=="running"){ confirmed=true; break; } }catch(_){}
      }
    }
    if(confirmed) await fmReload();
    toast(okMsg||t("saved"));
    return true;
  }catch(e){ toast(t("err_generic"),true); return false; }
}

function fmEditorHTML(fm, fmType){
  return `
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">الاستمارات</b>
    <div style="font-size:11px;color:var(--muted);margin-top:4px">اختر النوع، عدّل الأسئلة والشروط، واحفظ. البوت ينشر اللوحة في قناة النشر تلقائياً.</div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:1;min-width:140px"><label class="lbl">النوع</label><select class="inp" id="fmType">${FORM_TYPES.map(x=>`<option value="${x.k}" ${fmType===x.k?"selected":""}>${x.label}</option>`).join("")}</select></div>
      <div style="flex:1;min-width:140px"><label class="lbl">قالب جاهز</label><select class="inp" id="fmTpl"><option value="">- اختر قالباً -</option>${Object.keys(FORM_TPLS).map(k=>`<option value="${k}">${FORM_TPLS[k].label}</option>`).join("")}</select></div>
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="fmOn" ${fm.on?"checked":""}> تشغيل</label>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">قناة النشر (اللوحة)</label><select class="inp" id="fmCh"><option value="">-</option>${featChs(fm.channel)}</select></div>
      <div style="flex:1;min-width:150px"><label class="lbl">قناة القرارات</label><select class="inp" id="fmRv"><option value="">-</option>${featChs(fm.review)}</select></div>
      <div style="flex:1;min-width:150px"><label class="lbl">عنوان الاستمارة</label><input class="inp" id="fmTitle" value="${esc(fm.title||"")}"></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">الرتبة عند القبول</label><select class="inp" id="fmRole">${featRoles(fm.role)}</select></div>
      <div style="flex:1;min-width:150px"><label class="lbl">رتبة معلّقة (اختياري)</label><select class="inp" id="fmRolePending">${featRoles(fm.rolePending)}</select></div>
      <div style="flex:1;min-width:150px"><label class="lbl">رتبة المراجعين</label><select class="inp" id="fmReviewers">${featRoles(fm.reviewersRole)}</select></div>
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="fmThreads" ${fm.threads!==false?"checked":""}> ثريد لكل استمارة</label>
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="fmVoting" ${fm.voting!==false?"checked":""}> تصويت المراجعين</label>
    </div>
    <label class="lbl" style="margin-top:10px">الأسئلة (كل سؤال في سطر: نوع: السؤال | خيار1 ; خيار2)</label>
    <textarea class="inp" id="fmQs" rows="7" style="resize:vertical;font-family:monospace;direction:ltr;text-align:left">${esc((fm.questions||[]).map(q=>typeof q==="string"?q:`${q.t}: ${q.q}${(q.opts&&q.opts.length)?" | "+q.opts.join(" ; "):""}`).join("\n"))}</textarea>
    <div style="font-size:11px;color:var(--muted);margin-top:4px">الأنواع: text (نص قصير) · long (نص طويل) · select (اختيار واحد) · multi (اختيار متعدد) · bool (نعم/لا) · number (رقم) · scale (تقييم 1-5) · file (رفع ملف في الثريد). حط - قبل السؤال لجعله اختيارياً.</div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">رسالة القبول (خاص)</label><textarea class="inp" id="fmAcc" rows="2" style="resize:vertical">${esc(fm.acceptMsg||"")}</textarea></div>
      <div style="flex:1;min-width:150px"><label class="lbl">رسالة الرفض (خاص)</label><textarea class="inp" id="fmRej" rows="2" style="resize:vertical">${esc(fm.rejectMsg||"")}</textarea></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:10px">
      <div style="flex:1;min-width:110px"><label class="lbl">أقل عمر حساب (يوم)</label><input class="inp" id="fmMinAge" type="number" min="0" value="${Number((fm.cond||{}).minAgeDays||0)}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">أقل مدة عضوية (يوم)</label><input class="inp" id="fmMinMem" type="number" min="0" value="${Number((fm.cond||{}).minMemberDays||0)}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">كولداون (ساعة)</label><input class="inp" id="fmCool" type="number" min="0" value="${Number((fm.cond||{}).cooldownHours||0)}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">أقصى استمارات مفتوحة</label><input class="inp" id="fmMaxOpen" type="number" min="0" value="${Number((fm.cond||{}).maxOpen||0)}"></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">رتب مطلوبة (ID مفصولة بفاصلة)</label><input class="inp" id="fmReqRoles" value="${esc(((fm.cond||{}).reqRoles||[]).join(","))}"></div>
      <div style="flex:1;min-width:150px"><label class="lbl">رتب ممنوعة (ID مفصولة بفاصلة)</label><input class="inp" id="fmBlockRoles" value="${esc(((fm.cond||{}).blockRoles||[]).join(","))}"></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">يفتح في (YYYY-MM-DD HH:MM)</label><input class="inp" id="fmOpenAt" value="${esc(((fm.cond||{}).openAt||""))}" placeholder="اختياري"></div>
      <div style="flex:1;min-width:150px"><label class="lbl">يغلق في (YYYY-MM-DD HH:MM)</label><input class="inp" id="fmCloseAt" value="${esc(((fm.cond||{}).closeAt||""))}" placeholder="اختياري"></div>
    </div>
  </section>`;
}

function fmCondHTML(fm){
  const c=fm.cond||{};
  return `<section class="card pad">
    <b style="font-size:14px">شروط القبول</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">تُفحص قبل ما يقدر العضو يفتح الاستمارة. صفر = بدون شرط.</div>
    <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
      <div style="flex:1;min-width:110px"><label class="lbl">أقل عمر حساب (يوم)</label><input class="inp" id="fmMinAge" type="number" min="0" value="${Number(c.minAgeDays||0)}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">أقل مدة عضوية (يوم)</label><input class="inp" id="fmMinMem" type="number" min="0" value="${Number(c.minMemberDays||0)}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">كولداون (ساعة)</label><input class="inp" id="fmCool" type="number" min="0" value="${Number(c.cooldownHours||0)}"></div>
      <div style="flex:1;min-width:110px"><label class="lbl">أقصى استمارات مفتوحة</label><input class="inp" id="fmMaxOpen" type="number" min="0" value="${Number(c.maxOpen||0)}"></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">رتب مطلوبة (ID مفصولة بفاصلة)</label><input class="inp" id="fmReqRoles" value="${esc((c.reqRoles||[]).join(","))}"></div>
      <div style="flex:1;min-width:150px"><label class="lbl">رتب ممنوعة (ID مفصولة بفاصلة)</label><input class="inp" id="fmBlockRoles" value="${esc((c.blockRoles||[]).join(","))}"></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
      <div style="flex:1;min-width:150px"><label class="lbl">يفتح في (YYYY-MM-DD HH:MM)</label><input class="inp" id="fmOpenAt" value="${esc(c.openAt||"")}" placeholder="اختياري"></div>
      <div style="flex:1;min-width:150px"><label class="lbl">يغلق في (YYYY-MM-DD HH:MM)</label><input class="inp" id="fmCloseAt" value="${esc(c.closeAt||"")}" placeholder="اختياري"></div>
    </div>
  </section>`;
}

function fmQuestionsHTML(fm, type){
  const label=(FORM_TYPES.find(x=>x.k===type)||{}).label||type;
  return `
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">أنواع الأسئلة</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">كل نوع له صيغة سطر. حط <b>-</b> قبل السؤال لجعله اختيارياً.</div>
    <div class="fm-type" style="margin-top:12px">
      ${FM_QKINDS.map(q=>`<div style="border:1px solid var(--line);border-radius:12px;padding:11px">
        <div style="font-weight:800;font-size:13px">${q.label}</div>
        <div style="font-size:11px;color:var(--muted);margin-top:4px">${q.note}</div>
        <div style="font-family:monospace;direction:ltr;text-align:left;font-size:11px;color:var(--neon);margin-top:6px;word-break:break-word">${esc(q.ex)}</div>
      </div>`).join("")}
    </div>
  </section>
  <section class="card pad">
    <b style="font-size:14px">منشئ الأسئلة</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">النوع الحالي: ${esc(label)} — السؤال ينضاف آخر القائمة وتحفظ متى ما جهزت.</div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:1;min-width:130px"><label class="lbl">النوع</label><select class="inp" id="fqKind">${FM_QKINDS.map(q=>`<option value="${q.k}">${q.label}</option>`).join("")}</select></div>
      <div style="flex:2;min-width:180px"><label class="lbl">السؤال</label><input class="inp" id="fqText" placeholder="اكتب السؤال"></div>
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="fqOpt"> اختياري</label>
    </div>
    <div style="margin-top:8px"><label class="lbl">الخيارات (افصل بينها بـ ;) — للاختيار فقط</label><input class="inp" id="fqOpts" placeholder="صباحي ; مسائي ; ليلي"></div>
    <div class="tk-actions"><button class="btn btn-ghost sm" id="fqAdd">إضافة السؤال</button></div>
    <label class="lbl" style="margin-top:12px">أسئلة الاستمارة (سطر لكل سؤال)</label>
    <textarea class="inp" id="fmQsBuild" rows="8" style="resize:vertical;font-family:monospace;direction:ltr;text-align:left">${esc(fmQsText(fm))}</textarea>
    <div class="tk-actions"><button class="btn btn-primary" id="fmQsSave">${t("save_btn")}</button></div>
  </section>`;
}

function fmTemplatesHTML(fm, type){
  const label=(FORM_TYPES.find(x=>x.k===type)||{}).label||type;
  return `<section class="card pad">
    <b style="font-size:14px">القوالب الجاهزة</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">تطبيق قالب يستبدل أسئلة النوع الحالي (${esc(label)}).</div>
    <div class="fm-tpl" style="margin-top:12px">
      ${Object.keys(FORM_TPLS).map(k=>{const tp=FORM_TPLS[k];return `<div style="border:1px solid var(--line);border-radius:12px;padding:12px;display:flex;flex-direction:column">
        <div class="t">${esc(tp.label)}</div>
        <div class="q">${tp.q.map(x=>esc(x)).join("<br>")}</div>
        <button class="btn btn-ghost sm" data-fmtpl="${k}" style="width:100%;margin-top:auto">تطبيق القالب</button>
      </div>`;}).join("")}
    </div>
  </section>`;
}

function fmResponsesHTML(all, gid){
  const on=Object.keys(all||{}).filter(k=>all[k]&&all[k].on);
  const cards=on.length?on.map(k=>{
    const c=all[k]; const link=fmFormLink(gid,k);
    return `<div style="border:1px solid var(--line);border-radius:12px;padding:12px;margin-top:10px">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <b style="font-size:13.5px">${esc(c.title||k)}</b>
        <span style="font-size:11px;color:var(--neon);border:1px solid rgba(0,255,94,.4);border-radius:20px;padding:2px 8px">مفتوحة</span>
        <span style="font-size:11px;color:var(--muted)">${esc(k)}</span>
      </div>
      <div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">
        ${(c.questions||[]).length} سؤال · ${c.review?"قناة قرارات محددة":"بدون قناة قرارات"} · ${c.threads!==false?"ثريد لكل استمارة":"بدون ثريد"} · ${c.voting!==false?"تصويت المراجعين":"بدون تصويت"}
      </div>
      <div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap">
        <a class="btn btn-ghost sm" href="${link}" target="_blank" rel="noopener">فتح الاستمارة</a>
        <button class="btn btn-ghost sm" data-copy="${esc(link)}">نسخ الرابط</button>
      </div>
    </div>`;
  }).join(""):`<p style="color:var(--muted);font-size:12.5px;margin:10px 0 0">ما فيه استمارة مفعّلة الآن. فعّل استمارة من تبويب الاستمارات.</p>`;
  return `<section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">روابط الاستمارات</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">الرابط يفتح استمارة عامة يرسلها العضو من الموقع مباشرة.</div>
    ${cards}
  </section>
  <section class="card pad">
    <b style="font-size:14px">وين تروح الردود</b>
    <div style="font-size:12.5px;color:var(--muted);line-height:1.95;margin-top:8px">
      كل رد يوصل للبوت وينشر في قناة النشر، ويفتح له ثريد خاص للأسئلة والملفات، والمراجعين يصوّتون من داخل الثريد. القرار يوصل العضو برسالة خاصة، والرتبة تُعطى تلقائياً عند القبول.
    </div>
    <div style="font-size:11.5px;color:var(--muted);margin-top:10px">سجل الردود نفسه محفوظ داخل ديسكورد (الثريدات)، وما يُعرض على الموقع.</div>
  </section>`;
}

function fmExportHTML(){
  return `<section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">تصدير بيانات السيرفر</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">ملفات CSV تُنزّل مباشرة.</div>
    <div class="tk-actions">
      <button class="btn btn-ghost" id="exEco2">الاقتصاد</button>
      <button class="btn btn-ghost" id="exTk2">التذاكر</button>
      <button class="btn btn-ghost" id="exCs2">سجل الحالات</button>
    </div>
  </section>
  <section class="card pad">
    <b style="font-size:14px">نسخة احتياطية للاستمارات</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:4px">ملف JSON فيه كل الاستمارات وإعداداتها: الأنواع، الأسئلة، الشروط، القنوات، والرتب.</div>
    <div class="tk-actions"><button class="btn btn-ghost" id="fmJson">تنزيل JSON</button></div>
  </section>`;
}

function viewForms(tab){
  tab=tab||"forms";
  const head=`<div class="head"><div><h2>${t("nav_forms")}</h2><p>كل شي عن الاستمارات في مكان واحد: الإنشاء، الأسئلة، الشروط، القوالب، الردود، والتصدير.</p></div>${guildTargetChip()}</div>`;
  if(!token()) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px">${t("needs_login")}</p><a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a></div>`;
  const gid=S.protGuild||"";
  const bar=fmGuildBar()+fmTabsBar(tab);
  if(!gid) return head+bar+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("pick_from_servers")}</p><a class="btn btn-primary" href="#/servers">${t("nav_servers")}</a></div>`;
  if(!S.feat||!S.feat.settings) return head+bar+'<div class="list"><div class="skel" style="height:220px"></div></div>';
  if(S.featErr) return head+bar+`<div class="card empty" style="text-align:center;padding:22px">
    <p style="color:#ff9b9b;font-size:13px;margin:0 0 8px">ما عندك صلاحية تعديل الاستمارات في هذا السيرفر (تحتاج Administrator أو Manage Server).</p>
    <p style="color:var(--muted);font-size:12px;margin:0 0 14px">تقدر تعبّي الاستمارات المتاحة من رابط الاستمارة اللي ينشره البوت أو من أمر الاستمارة في ديسكورد.</p>
    <a class="btn btn-primary" href="#/tickets">تذاكري</a>
    <a class="btn btn-ghost" href="#/servers">تغيير السيرفر</a>
  </div>`;
  const type=S.fmType||"application";
  const fm=fmCfg(type);
  const all=((S.feat&&S.feat.settings)||{}).forms||{};
  if(tab==="questions") return head+bar+fmQuestionsHTML(fm,type);
  if(tab==="templates") return head+bar+fmTemplatesHTML(fm,type);
  if(tab==="conditions") return head+bar+fmCondHTML(fm)+`<div class="tk-actions"><button class="btn btn-primary" id="fmCondSave">${t("save_btn")}</button></div>`;
  if(tab==="responses") return head+bar+fmResponsesHTML(all,gid);
  if(tab==="export") return head+bar+fmExportHTML();
  return head+bar+fmEditorHTML(fm,type)+`<div class="tk-actions"><button class="btn btn-primary" id="fmSave">${t("save_btn")}</button></div>`;
}

function bindForms(tab){
  tab=tab||"forms";
  S.fmDirty=false;
  const caret=$("formsCaret"), sub=$("formsSub");
  if(caret&&sub&&location.hash.startsWith("#/forms")){ sub.classList.remove("hidden"); caret.classList.add("open"); }
  const vw=$("view");
  if(vw) vw.addEventListener("input", ()=>{ S.fmDirty=true; });
  const repaint=()=>{ if(String(currentRoute).startsWith("form")){ $("view").innerHTML=viewForms(tab); bindForms(tab); } };
  document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click", async ()=>{
    const v=b.dataset.copy||"";
    try{ await navigator.clipboard.writeText(v); toast("تم النسخ"); }catch(e){ toast(v); }
  }));
  const fts=$("fmType");
  if(fts) fts.addEventListener("change", ()=>{ S.fmType=fts.value||"application"; repaint(); });
  const tplSel=$("fmTpl");
  if(tplSel) tplSel.addEventListener("change", ()=>{
    const tp=FORM_TPLS[tplSel.value]; if(!tp) return;
    const qs=$("fmQs"); if(qs){ qs.value=tp.q.join("\n"); toast("تم تعبئة أسئلة القالب — احفظ لتطبيقه"); }
  });
  const sv=$("fmSave");
  if(sv) sv.addEventListener("click", async ()=>{
    sv.disabled=true; const old=sv.textContent; sv.textContent=t("saving");
    const done=await fmSave(cfg=>Object.assign({},cfg,fmPatchFromDOM()),null);
    sv.disabled=false; sv.textContent=old;
    if(done) repaint();
  });
  const cs=$("fmCondSave");
  if(cs) cs.addEventListener("click", async ()=>{
    cs.disabled=true; const old=cs.textContent; cs.textContent=t("saving");
    const done=await fmSave(cfg=>Object.assign({},cfg,{cond:fmCondFromDOM()}),null);
    cs.disabled=false; cs.textContent=old;
    if(done) repaint();
  });
  const qadd=$("fqAdd");
  if(qadd) qadd.addEventListener("click", ()=>{
    const kind=($("fqKind")||{}).value||"text";
    const txt=(($("fqText")||{}).value||"").trim();
    if(!txt){ toast("اكتب السؤال",true); return; }
    const opt=!!($("fqOpt")||{}).checked;
    const opts=(($("fqOpts")||{}).value||"").split(";").map(x=>x.trim()).filter(Boolean);
    let line=(opt?"- ":"")+kind+": "+txt;
    if(opts.length && (kind==="select"||kind==="multi")) line+=" | "+opts.join(" ; ");
    const ta=$("fmQsBuild");
    if(ta) ta.value=(ta.value.trim()?ta.value.replace(/\s*$/,"")+"\n":"")+line;
    if($("fqText")) $("fqText").value="";
    if($("fqOpts")) $("fqOpts").value="";
    if($("fqOpt")) $("fqOpt").checked=false;
    toast("انضاف السؤال — احفظ");
  });
  const qsv=$("fmQsSave");
  if(qsv) qsv.addEventListener("click", async ()=>{
    qsv.disabled=true; const old=qsv.textContent; qsv.textContent=t("saving");
    const qs=(($("fmQsBuild")||{}).value||"").split("\n").map(x=>x.trim()).filter(Boolean);
    const done=await fmSave(cfg=>Object.assign({},cfg,{questions:qs}),null);
    qsv.disabled=false; qsv.textContent=old;
    if(done) repaint();
  });
  document.querySelectorAll("[data-fmtpl]").forEach(b=>b.addEventListener("click", async ()=>{
    const tp=FORM_TPLS[b.dataset.fmtpl]; if(!tp) return;
    const type=S.fmType||"application";
    const cur=fmCfg(type);
    if((cur.questions||[]).length && !confirm("استبدال أسئلة الاستمارة الحالية بأسئلة القالب؟")) return;
    b.disabled=true;
    const done=await fmSave(cfg=>Object.assign({},cfg,{questions:tp.q.slice(),title:(cfg.title||tp.label)}),"تم تطبيق القالب");
    b.disabled=false;
    if(done) repaint();
  }));
  const dl=async(path,name)=>{
    try{
      const tk=token();
      const r=await fetch(API+path,{headers:tk?{Authorization:"Bearer "+tk}:{}});
      if(!r.ok){ toast(t("err_generic"),true); return; }
      const blob=await r.blob();
      const a=document.createElement("a");
      a.href=URL.createObjectURL(blob); a.download=name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),4000);
      toast(t("saved"));
    }catch(e){ toast(t("err_generic"),true); }
  };
  const gidNow=S.protGuild||"";
  [["exEco2","/api/export/economy","economy.csv"],["exTk2","/api/export/tickets?guild="+encodeURIComponent(gidNow),"tickets.csv"],["exCs2","/api/export/cases?guild="+encodeURIComponent(gidNow),"cases.csv"]].forEach(([id,path,name])=>{
    const el=$(id); if(el) el.addEventListener("click",()=>dl(path,name));
  });
  const js=$("fmJson");
  if(js) js.addEventListener("click", ()=>{
    const data=JSON.stringify({guild:gidNow,forms:((S.feat&&S.feat.settings)||{}).forms||{},exported_at:new Date().toISOString()},null,2);
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([data],{type:"application/json"}));
    a.download="forms-"+gidNow+".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    toast(t("saved"));
  });
}

async function featJob(kind,payload){
  try{
    const {ok,data}=await api("/api/feat/job",{method:"POST",body:JSON.stringify({kind,guild:S.protGuild,payload:payload||{}})});
    if(!ok||!data||!data.id) return {ok:false,error:(data&&data.error)||"request_failed"};
    for(let i=0;i<14;i++){
      await new Promise(r=>setTimeout(r,1200));
      try{
        const st=await api("/api/job/"+data.id); const d=st.data||{};
        if(d.status&&d.status!=="pending"&&d.status!=="running"){
          const res=d.result||null;
          const bad=d.error||(res&&res.ok===false?(res.error||"failed"):null);
          return {ok:!bad,error:bad,result:res};
        }
      }catch(_){}
    }
    return {ok:false,error:"timeout"};
  }catch(e){ return {ok:false,error:"network"}; }
}
async function xpJob(kind,payload){
  try{
    const {ok,data}=await api("/api/xp/job",{method:"POST",body:JSON.stringify({kind,payload:payload||{}})});
    if(!ok||!data||!data.id) return {ok:false,error:(data&&data.error)||"request_failed"};
    for(let i=0;i<14;i++){
      await new Promise(r=>setTimeout(r,1200));
      try{
        const st=await api("/api/job/"+data.id); const d=st.data||{};
        if(d.status&&d.status!=="pending"&&d.status!=="running"){
          const res=d.result||null;
          const bad=d.error||(res&&res.ok===false?(res.error||"failed"):null);
          return {ok:!bad,error:bad,result:res};
        }
      }catch(_){}
    }
    return {ok:false,error:"timeout"};
  }catch(e){ return {ok:false,error:"network"}; }
}

const CPN={};
function cpnBlockHTML(k){
  const st=CPN[k];
  if(st&&st.code){
    const isAmt=String(st.type||"percent")==="amount";
    const pct=(st.value?(isAmt?` · -${fmt(st.value)} دايموند`:` · -${fmt(st.value)}%`):"");
    const rem=(st.remaining!=null?`<span style="font-size:11.5px;color:var(--muted)">باقي من الكوبون ${fmt(st.remaining)}</span>`:"");
    const note=st.unverified?`<div style="font-size:11.5px;color:var(--muted);margin-top:6px">الخصم يتأكد عند الشراء.</div>`:"";
    return `<div style="margin-top:10px"><div class="lbl">كود خصم</div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span style="display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(255,211,92,.5);color:#ffd35c;border-radius:20px;padding:3px 10px;font-size:12px;font-weight:800">${esc(st.code)}${pct}<button data-cpn-rm="${k}" style="background:none;border:0;color:#ffd35c;font-size:14px;line-height:1;cursor:pointer">×</button></span>${rem}</div>${note}</div>`;
  }
  return `<div style="margin-top:10px"><div class="lbl">كود خصم (اختياري)</div><div style="display:flex;gap:8px"><input class="inp" id="cpn_${k}" maxlength="32" placeholder="PROMO10"><button class="btn btn-ghost sm" data-cpn-apply="${k}" style="width:auto;padding:8px 14px">تطبيق</button></div><div id="cpnmsg_${k}" style="font-size:11.5px;color:var(--muted);margin-top:6px"></div></div>`;
}
function cpnErrMsg(e){
  const x=String(e||"");
  if(x==="not_found") return "الكود غير موجود.";
  if(x==="wrong_guild") return "الكود ما يخص هذا السيرفر.";
  if(x==="expired") return "الكود منتهي.";
  if(x==="exhausted"||x==="already_used") return "الكود مستخدم من قبل.";
  if(x==="bad_plan"||x==="bad_item"||x==="bad_amount"||x==="bad_target") return "الكود ما ينطبق على هذا الشراء.";
  if(x==="bad_user") return "ما قدرنا نتحقق من الكود.";
  if(/unknown|bad_kind|unsupported|not_implemented|invalid_kind/i.test(x)) return "الخصم يتأكد عند الشراء.";
  if(x==="timeout") return "ما وصل رد التحقق — الكود بيترسل مع الطلب.";
  return "ما قدرنا نتحقق من الكود — الشراء يكمل بالسعر الأصلي.";
}
async function couponCheck(code,target,extra){
  try{
    const body=Object.assign({code,target,guildId:S.protGuild||""},extra||{});
    const {ok,data}=await api("/api/coupon/check",{method:"POST",body:JSON.stringify(body)});
    if(!ok||!data||!data.id) return {ok:false,error:(data&&data.error)||"request_failed"};
    for(let i=0;i<10;i++){
      await new Promise(r=>setTimeout(r,900));
      try{
        const st=await api("/api/job/"+data.id); const d=st.data||{};
        if(d.status&&d.status!=="pending"&&d.status!=="running"){
          const res=d.result||null;
          const err=d.error||(res&&res.ok===false?(res.error||"failed"):null);
          if(err) return {ok:false,error:err};
          return {ok:true,result:res||{}};
        }
      }catch(_){}
    }
    return {ok:false,error:"timeout"};
  }catch(e){ return {ok:false,error:"network"}; }
}
function bindCpn(root,k,target,extra,rerender){
  if(!root) return;
  root.querySelectorAll('[data-cpn-apply="'+k+'"]').forEach(b=>b.addEventListener("click",async()=>{
    const inp=$("cpn_"+k); const msg=$("cpnmsg_"+k);
    const code=((inp&&inp.value)||"").trim().toUpperCase();
    if(!code){ if(msg) msg.textContent="اكتب الكود أول."; return; }
    b.disabled=true; if(msg) msg.textContent="جاري التحقق…";
    const r=await couponCheck(code,target,extra);
    if(r.ok){
      const res=r.result||{};
      CPN[k]={code:String(res.code||code),type:String(res.type||"percent"),value:Number(res.value)||0,
        listPrice:(res.listPrice!=null?Number(res.listPrice):null),
        price:(res.price!=null?Number(res.price):null),
        remaining:(res.remaining!=null?Number(res.remaining):null)};
    } else if(/unknown|bad_kind|unsupported|not_implemented|invalid_kind|request_failed|timeout|network/i.test(String(r.error))){
      CPN[k]={code,unverified:true};
    } else {
      delete CPN[k];
      if(msg){ msg.textContent=cpnErrMsg(r.error); b.disabled=false; return; }
    }
    if(rerender) rerender();
  }));
  root.querySelectorAll('[data-cpn-rm="'+k+'"]').forEach(b=>b.addEventListener("click",()=>{ delete CPN[k]; if(rerender) rerender(); }));
}
function mountCpn(root,k,target,extra,upd){
  const re=()=>{ const box=root.querySelector("#cpnbox_"+k); if(box) box.innerHTML=cpnBlockHTML(k); bindCpn(root,k,target,extra,re); if(upd) upd(); };
  bindCpn(root,k,target,extra,re); if(upd) upd();
  return re;
}
function openBuyConfirm(k,o){
  o=o||{};
  const unit=o.unit||'<span class="diamond"></span>';
  $("modal").innerHTML=`
    <h3>${o.title||"تأكيد الشراء"}</h3>
    ${o.sub?`<div class="sub">${o.sub}</div>`:""}
    ${o.lines||""}
    <div id="cpnPrice_${k}"></div>
    <div id="cpnbox_${k}">${cpnBlockHTML(k)}</div>
    <div class="actions">
      <button class="btn btn-ghost" data-close>${t("cancel")}</button>
      <button class="btn btn-primary" id="ok_${k}">${o.confirmLabel||"تأكيد الشراء"}</button>
    </div>`;
  $("modalWrap").classList.add("on");
  const upd=()=>{
    const el=$("cpnPrice_"+k);
    if(el){
      const st=CPN[k];
      if(st&&st.code&&!st.unverified&&st.price!=null&&st.listPrice!=null){
        el.innerHTML=`<div class="kv"><span>قبل الخصم</span><b>${fmt(st.listPrice)}${unit}</b></div><div class="kv"><span>بعد الخصم</span><b style="color:var(--gold)">${fmt(st.price)}${unit}</b></div>`;
      } else el.innerHTML="";
    }
    if(o.onUpdate){ try{ o.onUpdate(); }catch(_){} }
  };
  mountCpn($("modal"),k,o.target,o.extra,upd);
  const ok=$("ok_"+k);
  if(ok) ok.addEventListener("click",()=>{ if(o.onConfirm) o.onConfirm(ok); });
}

async function loadXpShop(){
  try{ const r=await xpJob("xp_shop"); if(r.ok&&r.result) S.xpShop=r.result; }catch(e){}
  return S.xpShop||null;
}
function curUnit(it){
  const c=(it&&it.currency)||"xp";
  if(c==="diamonds") return '<span class="diamond"></span>';
  return "XP";
}
function ticketsToolsHTML(isPrem){
  try{
    const lockB=`<span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span>`;
    const dis=isPrem?"":"disabled";
    return `
  <section class="card pad" id="secTk" style="margin-bottom:12px${isPrem?"":";border-color:rgba(255,211,92,.35)"}">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">أدوات التذاكر</b>${isPrem?"":lockB}</div>
    ${isPrem?"":`<div style="font-size:12px;color:var(--muted);margin-top:8px;line-height:1.9">هذي الأدوات لأصحاب البريميوم فقط. تقدر تشوفها — بس الأزرار تتوقف لين تشترك.</div>`}
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end;${isPrem?"":"opacity:.55"}">
      <div><div class="lbl">قناة الدعم المخصصة (تنبيه فوري للتذاكر)</div><select class="inp" id="tkPrioCh" ${dis}><option value="">-</option>${featChs((S.tkCfg&&S.tkCfg.priorityChannelId)||"")}</select></div>
      <button class="btn btn-ghost sm" id="tkPrioBtn" ${dis}>حفظ القناة</button>
      <button class="btn btn-ghost sm" id="tkExportBtn" ${dis}>تصدير CSV</button>
      <div><div class="lbl">مدة الاحتفاظ (٠–٩٠ يوم)</div><input class="inp" id="tkRetDays" type="number" min="0" max="90" value="90" style="max-width:110px" ${dis}></div>
      <button class="btn btn-ghost sm" id="tkRetBtn" ${dis}>حفظ المدة</button>
      <div><div class="lbl">حذف المغلق الأقدم من (يوم)</div><input class="inp" id="tkPruneDays" type="number" min="1" max="90" value="90" style="max-width:110px" ${dis}></div>
      <button class="btn btn-ghost sm" id="tkPruneBtn" ${dis}>حذف القديم</button>
      ${isPrem?"":`<a class="btn btn-ghost sm" href="#/premium" style="width:auto">${t("prot_locked_cta")}</a>`}
    </div>
    <div style="font-size:11.5px;color:var(--muted);margin-top:8px;line-height:1.8">التصدير ينزّل ملف CSV للتذاكر. الحذف يخفي التذاكر المغلقة القديمة ولا يحذف شي من القنوات.</div>
  </section>`;
  }catch(e){ return ""; }
}
async function loadTkCfg(){
  if(!S.protGuild) return null;
  try{
    const {ok,data}=await api("/api/feat/ticket-config?guild="+encodeURIComponent(S.protGuild));
    if(ok&&data&&data.config) S.tkCfg=data.config;
  }catch(e){}
  return S.tkCfg||null;
}
async function loadJobs(){
  if(!S.protGuild) return;
  const [s,a]=await Promise.all([featJob("sched_list"),featJob("ar_list")]);
  if(s&&s.ok&&s.result) S.sched=s.result;
  if(a&&a.ok&&a.result) S.ar=a.result;
}
function jobErrMsg(e){
  if(e==="premium_required") return "هذي الميزة لأصحاب البريميوم فقط — شوف باقات البريميوم";
  if(e==="limit") return "وصلت حد الباقة المجانية";
  if(e==="timeout") return "البوت ما رد بالوقت المتوقع، جرّب مرة ثانية";
  if(e==="forbidden") return "ما عندك صلاحية إدارة في هذا السيرفر";
  return e?("خطأ: "+e):t("err_generic");
}
function featJobsHTML(isPrem){
  try{
    const lockB=`<span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span>`;
    const note=`<div style="font-size:12px;color:var(--muted);margin-top:8px;line-height:1.9">هذي الميزة لأصحاب البريميوم فقط. تقدر تشوف الحالة — بس التعديل يتوقف لين تشترك.</div>`;
    const dis=isPrem?"":"disabled";
    const sched=S.sched, ar=S.ar;
    const sItems=((sched&&sched.items)||[]).map(it=>{
      const hh=String(Number(it.hour)||0).padStart(2,"0"), mm=String(Number(it.minute)||0).padStart(2,"0");
      const wd=(it.weekday===null||it.weekday===undefined||it.weekday==="")?"كل يوم":("يوم "+it.weekday);
      return `<div class="kv"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(String(it.content||"").slice(0,70))} · ${hh}:${mm} · ${esc(String(wd))}</span><button class="btn btn-ghost sm" data-sched-del="${esc(String(it.id||""))}">حذف</button></div>`;
    }).join("")||`<div style="font-size:12px;color:var(--muted)">ما فيه رسائل مجدولة بعد.</div>`;
    const aItems=((ar&&ar.items)||[]).map(it=>`<div class="kv"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">ردًا على «${esc(String(it.trigger||"").slice(0,40))}»: ${esc(String(it.reply||"").slice(0,40))}</span><button class="btn btn-ghost sm" data-ar-del="${esc(String(it.id||""))}">حذف</button></div>`).join("")||`<div style="font-size:12px;color:var(--muted)">ما فيه ردود أو أوامر مخصصة بعد.</div>`;
    const arNum=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
    const sCount=((sched&&sched.items)||[]).length;
    const sAtLimit=!isPrem&&sCount>=1;
    const sLim=isPrem?"بلا حدود":("الباقة المجانية: ١ رسالة · "+(sAtLimit?"وصلت الحد":"المتبقي "+arNum(Math.max(0,1-sCount))));
    const arCount=((ar&&ar.items)||[]).length;
    const arAtLimit=!isPrem&&arCount>=1;
    const aLim=isPrem?"بلا حدود":("الباقة المجانية: ١ رد · "+(arAtLimit?"وصلت الحد":"المتبقي "+arNum(Math.max(0,1-arCount))));
    return `
  <section class="card pad" id="secSched" style="margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">رسائل مجدولة</b>${isPrem?`<span style="font-size:10.5px;font-weight:800;color:var(--neon);border:1px solid rgba(0,255,94,.45);border-radius:20px;padding:2px 9px">بلا حدود</span>`:`<span style="font-size:10.5px;font-weight:800;color:#7dd3fc;border:1px solid rgba(125,211,252,.4);border-radius:20px;padding:2px 9px">مجاني: ١ رسالة</span>`}</div>
    <div style="font-size:11.5px;color:var(--muted);margin-top:6px">${esc(sLim)}</div>
    <div style="margin-top:10px;display:flex;flex-direction:column;gap:6px">${sItems}</div>
    ${sAtLimit?`<div style="font-size:11.5px;color:#ffd35c;margin-top:8px">احذف رسالة قديمة أول عشان تضيف رسالة جديدة. البريميوم يضيف بلا حدود.</div>`:""}
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end;${sAtLimit?"opacity:.55":""}">
      <div><div class="lbl">القناة</div><select class="inp" id="schedCh" ${sAtLimit?"disabled":""}><option value="">-</option>${featChs("")}</select></div>
      <div style="flex:2;min-width:180px"><div class="lbl">النص</div><input class="inp" id="schedText" maxlength="1500" placeholder="الرسالة اللي ترسل كل يوم" ${sAtLimit?"disabled":""}></div>
      <div><div class="lbl">الساعة</div><input class="inp" id="schedHour" type="number" min="0" max="23" value="12" style="max-width:80px" ${sAtLimit?"disabled":""}></div>
      <div><div class="lbl">الدقيقة</div><input class="inp" id="schedMin" type="number" min="0" max="59" value="0" style="max-width:80px" ${sAtLimit?"disabled":""}></div>
      <div><div class="lbl">التكرار</div><select class="inp" id="schedDay" ${sAtLimit?"disabled":""}><option value="">كل يوم</option><option value="0">الأحد</option><option value="1">الاثنين</option><option value="2">الثلاثاء</option><option value="3">الأربعاء</option><option value="4">الخميس</option><option value="5">الجمعة</option><option value="6">السبت</option></select></div>
      <button class="btn btn-primary sm" id="schedAddBtn" ${sAtLimit?"disabled":""}>إضافة</button>
      ${isPrem?"":`<a class="btn btn-ghost sm" href="#/premium" style="width:auto">بلا حدود مع البريميوم</a>`}
    </div>
  </section>
  <section class="card pad" id="secAr" style="margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">ردود وأوامر مخصصة</b>${isPrem?`<span style="font-size:10.5px;font-weight:800;color:var(--neon);border:1px solid rgba(0,255,94,.45);border-radius:20px;padding:2px 9px">بلا حدود</span>`:`<span style="font-size:10.5px;font-weight:800;color:#7dd3fc;border:1px solid rgba(125,211,252,.4);border-radius:20px;padding:2px 9px">مجاني: ١ رد</span>`}</div>
    <div style="font-size:11.5px;color:var(--muted);margin-top:6px">${esc(aLim)}</div>
    <div style="margin-top:10px;display:flex;flex-direction:column;gap:6px">${aItems}</div>
    ${arAtLimit?`<div style="font-size:11.5px;color:#ffd35c;margin-top:8px">احذف رد قديم أول عشان تضيف رد جديد. البريميوم يضيف بلا حدود.</div>`:""}
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end;${arAtLimit?"opacity:.55":""}">
      <div style="flex:1;min-width:150px"><div class="lbl">لو أحد كتب</div><input class="inp" id="arTrigger" maxlength="200" placeholder="مثال: السلام عليكم" ${arAtLimit?"disabled":""}></div>
      <div style="flex:2;min-width:180px"><div class="lbl">البوت يرد</div><input class="inp" id="arReply" maxlength="1500" placeholder="وعليكم السلام" ${arAtLimit?"disabled":""}></div>
      <div><div class="lbl">طريقة المطابقة</div><select class="inp" id="arMode" ${arAtLimit?"disabled":""}><option value="exact">مطابقة تامة</option><option value="contains">رد إذا احتوت الرسالة على النص</option></select></div>
      <button class="btn btn-primary sm" id="arAddBtn" ${arAtLimit?"disabled":""}>إضافة</button>
      ${isPrem?"":`<a class="btn btn-ghost sm" href="#/premium" style="width:auto">بلا حدود مع البريميوم</a>`}
    </div>
  </section>`;
  }catch(e){ return ""; }
}
function embedCardHTML(){
  try{
    return `
  <section class="card pad" id="secEmbed" style="margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">إرسال إيمبد</b><span style="font-size:10.5px;font-weight:800;color:#7dd3fc;border:1px solid rgba(125,211,252,.4);border-radius:20px;padding:2px 9px">متاح للكل</span></div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div><div class="lbl">القناة</div><select class="inp" id="emCh"><option value="">-</option>${featChs("")}</select></div>
      <div style="flex:2;min-width:170px"><div class="lbl">العنوان</div><input class="inp" id="emTitle" maxlength="256" placeholder="عنوان الإيمبد"></div>
      <div style="width:110px"><div class="lbl">اللون</div><input class="inp" id="emColor" value="#00ff5e" placeholder="#00ff5e"></div>
    </div>
    <div style="margin-top:8px"><div class="lbl">الوصف</div><textarea class="inp" id="emDesc" rows="3" maxlength="4000" placeholder="نص الإيمبد"></textarea></div>
    <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:2;min-width:170px"><div class="lbl">صورة (رابط)</div><input class="inp" id="emImg" placeholder="https://..."></div>
      <div style="flex:2;min-width:170px"><div class="lbl">تذييل</div><input class="inp" id="emFoot" maxlength="200" placeholder="اختياري"></div>
      <button class="btn btn-primary sm" id="emSendBtn">إرسال</button>
    </div>
  </section>`;
  }catch(e){ return ""; }
}
function bindJobs(){
  const sb=$("schedAddBtn");
  if(sb) sb.addEventListener("click", async ()=>{
    const ch=($("schedCh")||{}).value||"";
    const content=(($("schedText")||{}).value||"").trim();
    if(!ch||!content){ toast("اختر القناة واكتب النص",true); return; }
    const isP=!!(S.me&&S.me.premium&&S.me.premium.active);
    if(!isP && ((S.sched&&S.sched.items)||[]).length>=1){ toast("احذف رسالة قديمة أول عشان تضيف رسالة جديدة",true); return; }
    const hour=Math.min(23,Math.max(0,Math.trunc(Number(($("schedHour")||{}).value)||0)));
    const minute=Math.min(59,Math.max(0,Math.trunc(Number(($("schedMin")||{}).value)||0)));
    const wdv=($("schedDay")||{}).value;
    sb.disabled=true;
    const r=await featJob("sched_add",{channelId:ch,content,hour,minute,weekday:wdv===""?null:Number(wdv)});
    sb.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    if(r.result) S.sched=r.result;
    const rl2=await featJob("sched_list"); if(rl2.ok&&rl2.result) S.sched=rl2.result;
    toast(t("saved")); $("view").innerHTML=viewFeat(); bindFeat();
  });
  const ab=$("arAddBtn");
  if(ab) ab.addEventListener("click", async ()=>{
    const trigger=(($("arTrigger")||{}).value||"").trim();
    const reply=(($("arReply")||{}).value||"").trim();
    const mode=(($("arMode")||{}).value||"exact");
    if(!trigger||!reply){ toast("اكتب الكلمة والرد",true); return; }
    const isP=!!(S.me&&S.me.premium&&S.me.premium.active);
    if(!isP && ((S.ar&&S.ar.items)||[]).length>=1){ toast("احذف رد قديم أول عشان تضيف رد جديد",true); return; }
    if(ab.dataset.busy==="1") return;
    ab.dataset.busy="1";
    ab.disabled=true;
    const r=await featJob("ar_add",{trigger,reply,exact:mode==="exact",mode});
    ab.disabled=false; ab.dataset.busy="";
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    if(r.result&&Array.isArray(r.result.items)) S.ar=r.result;
    else { const rl=await featJob("ar_list"); if(rl.ok&&rl.result) S.ar=rl.result; }
    toast(t("saved")); $("view").innerHTML=viewFeat(); bindFeat();
  });
  document.querySelectorAll("[data-sched-del]").forEach(b=>b.addEventListener("click", async ()=>{
    const id=b.getAttribute("data-sched-del"); if(!id) return;
    b.disabled=true; const r=await featJob("sched_remove",{id}); b.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    const rl=await featJob("sched_list"); if(rl.ok&&rl.result) S.sched=rl.result;
    $("view").innerHTML=viewFeat(); bindFeat();
  }));
  document.querySelectorAll("[data-ar-del]").forEach(b=>b.addEventListener("click", async ()=>{
    const id=b.getAttribute("data-ar-del"); if(!id) return;
    b.disabled=true; const r=await featJob("ar_remove",{id}); b.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    const rl=await featJob("ar_list"); if(rl.ok&&rl.result) S.ar=rl.result;
    $("view").innerHTML=viewFeat(); bindFeat();
  }));
  const eb=$("emSendBtn");
  if(eb) eb.addEventListener("click", async ()=>{
    const ch=($("emCh")||{}).value||"";
    const title=(($("emTitle")||{}).value||"").trim();
    const desc=(($("emDesc")||{}).value||"").trim();
    if(!ch||(!title&&!desc)){ toast("اختر القناة واكتب عنوان أو وصف",true); return; }
    const embed={title,description:desc,color:(($("emColor")||{}).value||"").trim(),image:(($("emImg")||{}).value||"").trim(),footer:(($("emFoot")||{}).value||"").trim()};
    eb.disabled=true;
    const r=await featJob("embed_send",{channelId:ch,embed});
    eb.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    toast("انرسل الإيمبد");
  });
  const tx=$("tkExportBtn");
  if(tx) tx.addEventListener("click", async ()=>{
    tx.disabled=true;
    const r=await featJob("ticket_export",{});
    tx.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    const csv=(r.result&&r.result.csv)||"";
    if(!csv){ toast("ما فيه تذاكر للتصدير",true); return; }
    try{
      const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});
      const a=document.createElement("a");
      a.href=URL.createObjectURL(blob);
      a.download="tickets-"+new Date().toISOString().slice(0,10)+".csv";
      document.body.appendChild(a); a.click(); a.remove();
      toast("نزل الملف · "+((r.result&&r.result.count)||0)+" تذكرة");
    }catch(e){ toast(t("err_generic"),true); }
  });
  const tr=$("tkRetBtn");
  if(tr) tr.addEventListener("click", async ()=>{
    const days=Math.min(90,Math.max(0,Math.trunc(Number(($("tkRetDays")||{}).value)||0)));
    tr.disabled=true; const r=await featJob("ticket_retention",{days}); tr.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    toast("انحفظت المدة: "+((r.result&&r.result.retentionDays)||days)+" يوم");
  });
  const pb=$("tkPrioBtn");
  if(pb) pb.addEventListener("click", async ()=>{
    const ch=($("tkPrioCh")||{}).value||"";
    pb.disabled=true;
    let cfg=S.tkCfg;
    if(!cfg) cfg=await loadTkCfg();
    if(!cfg) cfg={};
    if(!Array.isArray(cfg.types)) cfg.types=[];
    if(!cfg.guildId) cfg.guildId=S.protGuild;
    const next=Object.assign({},cfg,{priorityChannelId:ch||null,guildId:cfg.guildId||S.protGuild});
    const r=await featJob("ticket_config",{config:next});
    pb.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    S.tkCfg=(r.result&&r.result.config)||next;
    toast(ch?"انحفظت قناة الدعم المخصصة":"انشالت قناة الدعم المخصصة");
    $("view").innerHTML=viewFeat(); bindFeat();
  });
  const tp=$("tkPruneBtn");
  if(tp) tp.addEventListener("click", async ()=>{
    const days=Math.min(90,Math.max(1,Math.trunc(Number(($("tkPruneDays")||{}).value)||90)));
    if(!confirm("حذف التذاكر المغلقة الأقدم من "+days+" يوم؟ ما يمكن الرجوع.")) return;
    tp.disabled=true; const r=await featJob("ticket_prune",{days}); tp.disabled=false;
    if(!r.ok){ toast(jobErrMsg(r.error),true); return; }
    toast("انحذفت "+((r.result&&r.result.pruned)||0)+" تذكرة");
  });
}
function remindersCardHTML(){
  const list=(S.reminders||[]);
  const now=Date.now();
  function left(at){ var m=Math.max(0,Math.round((at-now)/60000)); if(m<60) return m+" دقيقة"; var h=Math.floor(m/60); if(h<24) return h+" ساعة"; return Math.floor(h/24)+" يوم"; }
  const rows=list.length? list.map(x=>`<div style="display:flex;gap:8px;align-items:flex-start;justify-content:space-between;border:1px solid rgba(255,255,255,.10);border-radius:12px;padding:10px;margin-top:8px">
    <div style="min-width:0;flex:1">
      <b style="font-size:13px">${esc(x.text||"")}</b>
      <div style="font-size:11px;color:var(--muted);margin-top:4px">بعد ${left(Number(x.at)||0)} · القناة: ${esc(((S.prot&&S.prot.channels)||[]).filter(c=>String(c.id)===String(x.channelId)).map(c=>"# "+(c.name||""))[0]||x.channelId||"—")} · <@${esc(x.userId||"")}></div>
    </div>
    <button class="btn btn-ghost sm" type="button" data-rem-del="${Number(x.id)||0}" style="width:auto">حذف</button>
  </div>`).join("") : `<div style="font-size:12px;color:var(--muted);margin-top:10px">ما فيه تذكيرات قادمة.</div>`;
  return `<section class="card pad" id="secRem" style="margin-bottom:12px">
    <b style="font-size:14px">التذكيرات</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">البوت يرسل التذكير في القناة اللي تختارها بعد المدة المحددة.</div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:2;min-width:160px"><div class="lbl">نص التذكير</div><input class="inp" id="rmText" maxlength="400" placeholder="مثال: مراجعة الطلبات"></div>
      <div style="flex:1;min-width:100px"><div class="lbl">بعد كم دقيقة</div><input class="inp" id="rmMin" type="number" min="1" max="43200" value="60"></div>
      <div style="flex:2;min-width:150px"><div class="lbl">القناة</div><select class="inp" id="rmCh"><option value="">-</option>${featChs("")}</select></div>
      <button class="btn btn-primary sm" type="button" id="rmAdd" style="width:auto">إضافة التذكير</button>
    </div>
    <div id="rmMsg" style="font-size:11.5px;color:var(--muted);margin-top:8px"></div>
    ${rows}
  </section>`;
}
async function loadReminders(){
  if(!S.protGuild) return;
  try{
    const r=await api("/api/reminders?guild="+encodeURIComponent(S.protGuild));
    if(r.ok && r.data && Array.isArray(r.data.reminders)) S.reminders=r.data.reminders;
  }catch(_){}
}
function bindReminders(){
  const add=$("rmAdd"); if(!add) return;
  add.onclick=async()=>{
    const text=($("rmText")||{}).value||"";
    const minutes=Number(($("rmMin")||{}).value||0);
    const channelId=($("rmCh")||{}).value||"";
    const msg=$("rmMsg");
    if(!text.trim()){ if(msg) msg.textContent="اكتب نص التذكير."; return; }
    if(!channelId){ if(msg) msg.textContent="اختر القناة."; return; }
    if(!minutes||minutes<1){ if(msg) msg.textContent="حدد المدة بالدقائق."; return; }
    add.disabled=true; if(msg) msg.textContent="جارٍ الحفظ…";
    const r=await api("/api/reminders",{method:"POST",body:JSON.stringify({guild:S.protGuild,action:"add",text:text.trim(),minutes,channelId})});
    if(!r.ok){ add.disabled=false; if(msg) msg.textContent=(r.status===403?"ما تملك صلاحية الإدارة في هذا السيرفر.":"فشل الحفظ ("+r.status+")"); return; }
    if(msg) msg.textContent="تم الحفظ — التذكير بيوصل بعد "+minutes+" دقيقة.";
    setTimeout(async()=>{ await loadReminders(); if(currentRoute==="feat"){ $("view").innerHTML=viewFeat(); bindFeat(); } else { add.disabled=false; } },5000);
  };
  document.querySelectorAll("[data-rem-del]").forEach(b=>{
    b.onclick=async()=>{
      const id=Number(b.getAttribute("data-rem-del")); const msg=$("rmMsg");
      b.disabled=true; if(msg) msg.textContent="جارٍ الحذف…";
      const r=await api("/api/reminders",{method:"POST",body:JSON.stringify({guild:S.protGuild,action:"del",id})});
      if(!r.ok){ b.disabled=false; if(msg) msg.textContent=(r.status===403?"ما تملك صلاحية الإدارة في هذا السيرفر.":"فشل الحذف ("+r.status+")"); return; }
      if(msg) msg.textContent="تم الحذف";
      setTimeout(async()=>{ await loadReminders(); if(currentRoute==="feat"){ $("view").innerHTML=viewFeat(); bindFeat(); } },5000);
    };
  });
}

function tagsCardHTML(){
  const list=(S.tags||[]);
  const rows=list.length? list.map(x=>`<div style="display:flex;gap:8px;align-items:flex-start;justify-content:space-between;border:1px solid rgba(255,255,255,.10);border-radius:12px;padding:10px;margin-top:8px">
    <div style="min-width:0;flex:1">
      <b style="font-size:13px">?${esc(x.name)}</b>
      <div style="font-size:11.5px;color:var(--muted);white-space:pre-wrap;word-break:break-word;max-height:64px;overflow:hidden">${esc((x.content||"").slice(0,200))}</div>
      <div style="font-size:10.5px;color:var(--muted);margin-top:4px">استُخدم ${Number(x.uses)||0} مرة</div>
    </div>
    <button class="btn btn-ghost sm" type="button" data-tag-del="${esc(x.name)}" style="width:auto">حذف</button>
  </div>`).join("") : `<div style="font-size:12px;color:var(--muted);margin-top:10px">ما فيه وسوم بعد — أضف أول وسم من فوق.</div>`;
  return `<section class="card pad" id="secTags" style="margin-bottom:12px">
    <b style="font-size:14px">الوسوم</b>
    <div style="font-size:11.5px;color:var(--muted);margin-top:6px;line-height:1.9">اكتب ?اسم الوسم في ديسكورد ويطلع المحتوى. الحد ٢٥ وسم للمجاني و٥٠٠ للبريميوم.</div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div style="flex:1;min-width:120px"><div class="lbl">اسم الوسم</div><input class="inp" id="tgName" placeholder="rules" maxlength="32"></div>
      <div style="flex:2;min-width:180px"><div class="lbl">المحتوى</div><textarea class="inp" id="tgBody" rows="2" maxlength="1800" placeholder="النص اللي يطلع عند ?rules"></textarea></div>
      <button class="btn btn-primary sm" type="button" id="tgAdd" style="width:auto">إضافة الوسم</button>
    </div>
    <div id="tgMsg" style="font-size:11.5px;color:var(--muted);margin-top:8px"></div>
    ${rows}
  </section>`;
}
async function loadTags(){
  if(!S.protGuild) return;
  try{
    const r=await api("/api/tags?guild="+encodeURIComponent(S.protGuild));
    if(r.ok && r.data && Array.isArray(r.data.tags)) S.tags=r.data.tags;
  }catch(_){}
}
function bindTags(){
  const add=$("tgAdd"); if(!add) return;
  add.onclick=async()=>{
    const name=($("tgName")||{}).value||"";
    const content=($("tgBody")||{}).value||"";
    const msg=$("tgMsg");
    if(!name.trim()||!content.trim()){ if(msg) msg.textContent="اكتب اسم الوسم والمحتوى."; return; }
    add.disabled=true; if(msg) msg.textContent="جارٍ الحفظ…";
    const r=await api("/api/tags",{method:"POST",body:JSON.stringify({guild:S.protGuild,action:"add",name:name.trim(),content:content.trim()})});
    if(!r.ok){ add.disabled=false; if(msg) msg.textContent=(r.status===403?"ما تملك صلاحية الإدارة في هذا السيرفر.":"فشل الحفظ ("+r.status+")"); return; }
    if(msg) msg.textContent="تم الحفظ — يظهر في ديسكورد خلال ثوانٍ.";
    if($("tgName")) $("tgName").value="";
    if($("tgBody")) $("tgBody").value="";
    setTimeout(async()=>{ await loadTags(); if(currentRoute==="feat"){ $("view").innerHTML=viewFeat(); bindFeat(); } else { add.disabled=false; } },5000);
  };
  document.querySelectorAll("[data-tag-del]").forEach(b=>{
    b.onclick=async()=>{
      const name=b.getAttribute("data-tag-del"); const msg=$("tgMsg");
      b.disabled=true; if(msg) msg.textContent="جارٍ الحذف…";
      const r=await api("/api/tags",{method:"POST",body:JSON.stringify({guild:S.protGuild,action:"del",name})});
      if(!r.ok){ b.disabled=false; if(msg) msg.textContent=(r.status===403?"ما تملك صلاحية الإدارة في هذا السيرفر.":"فشل الحذف ("+r.status+")"); return; }
      if(msg) msg.textContent="تم الحذف";
      setTimeout(async()=>{ await loadTags(); if(currentRoute==="feat"){ $("view").innerHTML=viewFeat(); bindFeat(); } },5000);
    };
  });
}

function viewFeat(){
  const fmAll=((S.feat&&S.feat.settings)||{}).forms||{};
  const fmType=S.fmType||"application";
  const fm=fmAll[fmType]||{on:false,title:"",questions:[],channel:"",review:"",role:"",acceptMsg:"",rejectMsg:""};
  const gid=S.protGuild||"";
  const head=`<div class="head"><div><h2>${t("nav_feat")}</h2><p>${t("feat_sub")}</p></div>${guildTargetChip()}</div>`;
  if(!token()) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px">${t("needs_login")}</p><a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a></div>`;
  if(!gid) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("pick_from_servers")}</p><a class="btn btn-primary" href="#/servers">${t("nav_servers")}</a></div>`;
  const picker="";
  if(S.featErr) return head+picker+`<div class="card empty" style="text-align:center;padding:22px">
    <p style="color:#ff9b9b;font-size:13px;margin:0 0 8px">ما عندك صلاحية إدارة في هذا السيرفر (تحتاج Administrator أو Manage Server).</p>
    <p style="color:var(--muted);font-size:12px;margin:0 0 14px">تقدر تستخدم «تذاكري» وتفتح تذاكرك، وتعبّي الاستمارات من روابطها أو من ديسكورد.</p>
    <a class="btn btn-primary" href="#/tickets">تذاكري</a>
    <a class="btn btn-ghost" href="#/servers">تغيير السيرفر</a>
  </div>`;
  const F=S.feat;
  if(!F||!F.settings) return head+picker+'<div class="list">'+'<div class="skel" style="height:200px"></div>'+'</div>';
  const isPrem=!!(S.me&&S.me.premium&&S.me.premium.active);
  const sbCh0=String(((F.settings.starboard||{}).channel)||"");
  const sbChName=(((S.prot&&S.prot.channels)||[]).find(c=>String(c.id)===sbCh0)||{}).name||"";
  const st=F.settings, sb=st.starboard||{}, sg=st.suggestions||{}, iv=st.invites||{}, ct=st.counter||{}, ap=st.applications||{}, so=st.social||{};
  return head+picker+`
  <section class="card pad" id="secSb" style="margin-bottom:12px">
    <b style="font-size:14px">الستار بورد</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="sbOn" ${sb.on?"checked":""}> تشغيل</label>
      <div style="flex:2;min-width:160px"><label class="lbl">القناة</label><select class="inp" id="sbCh"><option value="">-</option>${featChs(sb.channel)}</select></div>
      <div style="flex:1;min-width:110px"><label class="lbl">أقل تفاعلات</label><input class="inp" id="sbMin" type="number" min="1" value="${sb.min||3}"></div>
      <div style="flex:1;min-width:150px"><label class="lbl">إيموجي التفاعل</label><input class="inp" id="sbEmoji" value="${esc(sb.emoji||"⭐")}" placeholder="نجمة أو promobot_star"></div>
    </div>
    <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
      <button class="btn btn-ghost sm" type="button" data-sb-emoji="⭐">نجمة</button>
      <button class="btn btn-ghost sm" type="button" data-sb-emoji="promobot_star">نجمة التطبيق</button>
      <button class="btn btn-ghost sm" type="button" data-sb-emoji="🔥">نار</button>
    </div>
    <div style="font-size:11.5px;color:var(--muted);margin-top:10px;line-height:1.9">
      الحالة الحالية: ${sb.on?"مفعّل":"متوقف"} · القناة: ${sbChName?("# "+esc(sbChName)):"غير محددة"} · أقل تفاعلات: ${Number(sb.min)||3} · الإيموجي: ${esc(sb.emoji||"⭐")}<br>
      البوت يحذف رسالة الستار بورد تلقائياً إذا نزل عدد التفاعلات تحت الحد — هذا السلوك ثابت في البوت وما له مفتاح تشغيل/إيقاف.
    </div>
  </section>
  <section class="card pad" id="secSg" style="margin-bottom:12px">
    <b style="font-size:14px">الاقتراحات</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="sgOn" ${sg.on?"checked":""}> تشغيل</label>
      <div style="flex:2;min-width:160px"><label class="lbl">قناة الاقتراحات</label><select class="inp" id="sgCh"><option value="">-</option>${featChs(sg.channel)}</select></div>
    </div>
  </section>
  <section class="card pad" id="secIv" style="margin-bottom:12px">
    <b style="font-size:14px">متتبع الدعوات</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="ivOn" ${iv.on?"checked":""}> تشغيل</label>
      <div style="flex:2;min-width:160px"><label class="lbl">قناة إعلان الدخول</label><select class="inp" id="ivCh"><option value="">-</option>${featChs(iv.channel)}</select></div>
    </div>
  </section>
  <section class="card pad" id="secCt" style="margin-bottom:12px">
    <b style="font-size:14px">عدّاد الأعضاء</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="ctOn" ${ct.on?"checked":""}> تشغيل</label>
      <div style="flex:2;min-width:160px"><label class="lbl">قناة صوتية</label><select class="inp" id="ctCh"><option value="">-</option>${featVc(ct.channel)}</select></div>
      <div style="flex:2;min-width:160px"><label class="lbl">الصيغة (n = الرقم)</label><input class="inp" id="ctFmt" value="${esc(ct.format||"الأعضاء: {n}")}"></div>
    </div>
  </section>
  <section class="card pad" style="margin-bottom:12px">
  <section class="card pad" id="secTv" style="margin-bottom:12px${isPrem?"":";border-color:rgba(255,211,92,.35)"}">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <b style="font-size:14px">قنوات صوت مؤقتة</b>
      ${isPrem?"":`<span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span>`}
    </div>
    ${isPrem?"":`<div style="font-size:12px;color:var(--muted);margin-top:8px;line-height:1.9">هذي الميزة لأصحاب البريميوم فقط. إعداداتك الحالية محفوظة كما هي وما تنمسح، وتقدر تشوفها — بس التعديل يتوقف لين تشترك.</div>`}
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end;${isPrem?"":"opacity:.55"}">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="tvOn" ${(st.tempVoice&&st.tempVoice.on)?"checked":""} ${isPrem?"":"disabled"}> تشغيل</label>
      <div><div class="lbl">قناة اللوبي الصوتية</div><select class="inp" id="tvLobby" ${isPrem?"":"disabled"}><option value="">-</option>${featVc(st.tempVoice&&st.tempVoice.lobby)}</select></div>
      <div><div class="lbl">حد الأعضاء (0 = بلا حد)</div><input class="inp" id="tvLimit" type="number" min="0" max="99" value="${Number((st.tempVoice&&st.tempVoice.limit)||0)}" style="max-width:120px" ${isPrem?"":"disabled"} /></div>
      ${isPrem?"":`<a class="btn btn-ghost sm" href="#/premium" style="width:auto">${t("prot_locked_cta")}</a>`}
    </div>
  </section>
  ${tagsCardHTML()}
  ${remindersCardHTML()}
  ${featJobsHTML(isPrem)}
  ${embedCardHTML()}
  ${ticketsToolsHTML(isPrem)}
  <section class="card pad" id="secSo" style="margin-bottom:12px">
    <b style="font-size:14px">تنبيهات يوتيوب</b>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted)"><input type="checkbox" id="soOn" ${so.on?"checked":""}> تشغيل</label>
      <div><div class="lbl">قناة الإعلان</div><select class="inp" id="soCh"><option value="">-</option>${featChs(so.channel)}</select></div>
    </div>
    <div style="margin-top:10px"><div class="lbl">رابط قناة يوتيوب (سطر لكل قناة)</div>
      <textarea class="inp" id="soSrc" rows="3" placeholder="https://www.youtube.com/@handle">${(so.sources||[]).map(x=>esc(x.url||x.id)).join("\n")}</textarea>
      <div style="font-size:11px;color:var(--muted);margin-top:6px">يقبل youtube.com/@handle أو youtube.com/channel/UC... أو /c/ أو /user/</div></div>
  </section>
  ${fmEditorHTML(fm, fmType)}
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:14px">تصدير البيانات (CSV)</b>
    <div class="tk-actions" style="margin-top:10px">
      <button class="btn btn-ghost" id="exEco">الاقتصاد</button>
      <button class="btn btn-ghost" id="exTk">التذاكر</button>
      <button class="btn btn-ghost" id="exCs">سجل الحالات</button>
    </div>
  </section>
  <div class="tk-actions"><button class="btn btn-primary" id="featSave">${t("save_btn")}</button></div>`;
}
async function loadFeat(){
  await ensureGuilds();
  const gid=S.protGuild||"";
  if(!gid) return;
  try{ const r=await api("/api/feat/settings?guild="+encodeURIComponent(gid)); S.feat={settings:(r.data&&r.data.settings)||{}}; S.featErr=r.ok?null:((r.data&&r.data.error)||"forbidden"); }
  catch(e){ S.feat={settings:{}}; S.featErr="network"; }
  try{ const {data:p}=await api("/api/protect/"+gid); if(p) S.prot=p; }catch(_){}
  try{
    const {data:a}=await api("/api/perm/audit?guild="+encodeURIComponent(gid));
    let audit=(a&&a.audit)||null;
    if(!audit || !Array.isArray(audit.roles) || !audit.roles.length){
      const {data:r}=await api("/api/perm/run",{method:"POST",body:JSON.stringify({guild:gid})});
      if(r&&r.id){
        for(let i=0;i<12;i++){ await new Promise(z=>setTimeout(z,1500)); const st=await api("/api/job/"+r.id); if(st.data&&st.data.status&&st.data.status!=="pending") break; }
        const {data:a2}=await api("/api/perm/audit?guild="+encodeURIComponent(gid));
        audit=(a2&&a2.audit)||audit;
      }
    }
    S.meta=audit||{};
    if(!S.prot||!((S.prot.channels||[]).length)) S.prot=Object.assign({},S.prot||{},{channels:(audit&&audit.textChannels)||[]});
  }catch(_){ S.meta=S.meta||{}; }
}
function bindFeat(){
  bindJobs();
  bindTags();
  bindReminders();
  const gs=$("featGuild");
  if(gs) gs.addEventListener("change", async ()=>{
    S.protGuild=gs.value||"";
    try{ if(S.protGuild) localStorage.setItem(GUILD_KEY,S.protGuild); else localStorage.removeItem(GUILD_KEY); }catch(_){}
    S.feat=null; S.prot=null; S.tags=null; S.reminders=null;
    $("view").innerHTML=viewFeat();
    await loadFeat();
    if(currentRoute==="feat"){ $("view").innerHTML=viewFeat(); bindFeat(); }
  });
  const dl=async(path,name)=>{
    try{
      const tk=token();
      const r=await fetch(API+path,{headers:tk?{Authorization:"Bearer "+tk}:{}});
      if(!r.ok){ toast(t("err_generic"),true); return; }
      const blob=await r.blob();
      const a=document.createElement("a");
      a.href=URL.createObjectURL(blob); a.download=name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),4000);
      toast(t("saved"));
    }catch(e){ toast(t("err_generic"),true); }
  };
  const gidNow=S.protGuild||"";
  const e1=$("exEco"), e2=$("exTk"), e3=$("exCs");
  if(e1) e1.addEventListener("click",()=>dl("/api/export/economy","economy.csv"));
  if(e2) e2.addEventListener("click",()=>dl("/api/export/tickets?guild="+encodeURIComponent(gidNow),"tickets.csv"));
  if(e3) e3.addEventListener("click",()=>dl("/api/export/cases?guild="+encodeURIComponent(gidNow),"cases.csv"));
  const fts=$("fmType");
  if(fts) fts.addEventListener("change", ()=>{
    // نحفظ القيم الحالية للنوع الظاهر قبل التبديل
    S.fmType=fts.value||"application";
    const all=((S.feat&&S.feat.settings)||{}).forms||{};
    $("view").innerHTML=viewFeat(); bindFeat();
  });
  const tplSel=$("fmTpl");
  if(tplSel) tplSel.addEventListener("change", ()=>{
    const t=FORM_TPLS[tplSel.value]; if(!t) return;
    const qs=$("fmQs"); if(qs) qs.value=t.q.join("\n");
    toast("تم تعبئة أسئلة القالب — احفظ لتطبيقه");
  });
  document.querySelectorAll("[data-sb-emoji]").forEach(b=>b.addEventListener("click", ()=>{
    const inp=$("sbEmoji"); if(inp){ inp.value=b.dataset.sbEmoji; toast("تم اختيار الإيموجي — احفظ لتطبيقه"); }
  }));
  const btn=$("featSave");
  if(btn) btn.addEventListener("click", async ()=>{
    const gid=S.protGuild||""; if(!gid) return;
    const patch={
      starboard:{on:$("sbOn").checked,channel:$("sbCh").value||"",min:Number($("sbMin").value||3),emoji:(($("sbEmoji")||{}).value||"").trim()||"⭐"},
      suggestions:{on:$("sgOn").checked,channel:$("sgCh").value||""},
      invites:{on:$("ivOn").checked,channel:$("ivCh").value||""},
      counter:{on:$("ctOn").checked,channel:$("ctCh").value||"",format:$("ctFmt").value||"الأعضاء: {n}"},
      forms:{[S.fmType||"application"]:fmPatchFromDOM()},
      tempVoice:{on:!!($("tvOn")||{}).checked,lobby:($("tvLobby")||{}).value||"",limit:Number(($("tvLimit")||{}).value||0)},
      social:{on:!!($("soOn")||{}).checked,channel:($("soCh")||{}).value||"",sources:(($("soSrc")||{}).value||"").split("\n").map(x=>x.trim()).filter(Boolean).slice(0,5).map(u=>({type:"yt",url:u,channel:($("soCh")||{}).value||""}))}
    };
    btn.disabled=true; const old=btn.textContent; btn.textContent=t("saving");
    try{
      const {data}=await api("/api/feat/save",{method:"POST",body:JSON.stringify({guild:gid,patch})});
      if(data&&data.error==="bad_yt_url"){
        toast("رابط قناة يوتيوب غير صالح: "+(data.url||"")+" — تأكد إنه رابط قناة صحيح",true);
        btn.disabled=false; btn.textContent=old; return;
      }
      if(data&&data.error){ toast(t("err_generic"),true); btn.disabled=false; btn.textContent=old; return; }
      let featConfirmed=false;
      if(data&&data.id){ for(let i=0;i<20;i++){ await new Promise(r=>setTimeout(r,1500)); const st=await api("/api/admin/jobs"); const row=((st.data&&st.data.jobs)||[]).find(x=>x.id===data.id); if(row&&row.status!=="pending"){ featConfirmed=true; break; } } }
      applyFeatPatchLocal(patch);
      toast(t("saved"));
      if(featConfirmed){ await loadFeat(); }
    }catch(e){ toast(t("err_generic"),true); }
    btn.disabled=false; btn.textContent=old;
  });
}

function viewProtection(){
  const me=S.me||{}; const active=!!(me.premium&&me.premium.active);
  const gid=S.protGuild||"";
  const head=`<div class="head"><div><h2>${t("prot_title")}</h2><p>${t("prot_how")}</p></div>${guildTargetChip()}</div>`;
  if(!active){
    return head+`
    <section class="card pad gold-card fade" style="text-align:center">
      <div style="margin-bottom:10px;color:#ffd35c">${SVG.shield}</div>
      <h3 style="margin:0 0 8px;color:#ffd35c">${t("prot_locked")}</h3>
      <p style="color:var(--muted);font-size:13px;line-height:1.9;margin:0 0 18px">${t("prot_locked_sub")}</p>
      <a class="btn gold-btn" href="#/premium">${t("prot_locked_cta")}</a>
    </section>`;
  }
  if(!gid){
    if(S.needsLogin) return head+`<div class="card empty" style="text-align:center">
      <p style="margin:0 0 14px;color:var(--muted);font-size:13px;line-height:1.9">${t("needs_login")}</p>
      <a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a>
    </div>`;
    return head+`<div class="card empty">${t("pick_server")}</div>`;
  }
  const P=S.prot;
  if(!P) return '<div class="list">'+'<div class="skel" style="height:260px"></div>'+'</div>';
  if(!P.has_bot) return head+`<div class="card empty">${t("no_bot_guild")}</div>`;

  const st=P.state||{};
  const ch=(P.channels||[]).map(c=>`<option value="${c.id}"># ${c.name}</option>`).join("");
  const rl=(P.roles||[]).map(r=>`<option value="${r.id}">@ ${r.name}</option>`).join("");
  const ah=st.antihacks||null;
  const ab=st.antiban||null;
  const bots=st.antibots==="on";
  const rOn=st.roles_status==="on", rLimit=st.roles_limit||3;
  const mOn=st.rooms_status==="on", mLimit=st.rooms_limit||3;

  const sel=(id, opts, cur, emptyLabel)=>`<select class="inp" id="${id}"><option value="">${emptyLabel||t("choose")}</option>${opts.replace('value="'+cur+'"','value="'+cur+'" selected')}</select>`;
  const selFixed=(id,opts,cur,emptyLabel)=>{
    const body=(opts||"").split("</option>").filter(Boolean).map(o=>{
      if(cur && o.includes('value="'+cur+'"')) return o+" selected</option>";
      return o+"</option>";
    }).join("");
    return `<select class="inp" id="${id}"><option value="">${emptyLabel||t("choose")}</option>${body}</select>`;
  };

  return head+`
  <section class="card pad fade" style="margin-bottom:10px">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
      <b style="font-size:15px">${t("ah_title")}</b>
      <span class="tag ${ah?"bot":"muted"}" style="margin-inline-start:auto">${ah?t("ah_on"):t("ah_off")}</span>
    </div>
    <label class="lbl">${t("ah_channel")}</label>
    ${selFixed("ah_channel",ch,ah?ah.channelId:"")}
    <label class="lbl">${t("ah_action")}</label>
    <div class="chips" id="ah_action">
      ${["ban","kick","timeout"].map(a=>`<button class="chip ${ah&&ah.action===a?"on":""}" data-val="${a}">${a}</button>`).join("")}
    </div>
    <label class="lbl">${t("ah_role")} <span style="opacity:.6">(${t("optional")})</span></label>
    ${selFixed("ah_role",rl,ah&&ah.roleId?ah.roleId:"")}
    <label class="lbl">${t("ah_timeout")}</label>
    <input class="inp" id="ah_timeout" type="number" min="1" max="40320" value="${ah&&ah.timeoutMinutes?ah.timeoutMinutes:1440}" />
    <div style="display:flex;gap:8px;margin-top:14px">
      <button class="btn btn-primary sm" data-save="antihacks" style="flex:1">${t("ah_enable")}</button>
      <button class="btn btn-ghost sm" data-save="antihacks_off" style="flex:1">${t("ah_disable")}</button>
    </div>
  </section>

  <section class="card pad fade" style="margin-bottom:10px">
    <div style="display:flex;align-items:center;gap:10px">
      <b style="font-size:15px">${t("ab_title")}</b>
      <span style="margin-inline-start:auto">${toggleHtml("ab_sw", ab && ab.status==="on")}</span>
    </div>
    <label class="lbl">${t("ab_limit")}</label>
    <input class="inp" id="ab_limit" type="number" min="1" max="1000" value="${ab&&ab.limit?ab.limit:3}" />
    <button class="btn btn-ghost sm" data-save="antiban" style="margin-top:12px;width:100%">${t("save_btn")}</button>
  </section>

  <section class="card pad fade" style="margin-bottom:10px">
    <div style="display:flex;align-items:center;gap:10px">
      <b style="font-size:15px">${t("bots_title")}</b>
      <span style="margin-inline-start:auto">${toggleHtml("bots_sw", bots)}</span>
    </div>
    <button class="btn btn-ghost sm" data-save="antibots" style="margin-top:12px;width:100%">${t("save_btn")}</button>
  </section>

  <section class="card pad fade" style="margin-bottom:10px">
    <div style="display:flex;align-items:center;gap:10px">
      <b style="font-size:15px">${t("roles_title")}</b>
      <span style="margin-inline-start:auto">${toggleHtml("roles_sw", rOn)}</span>
    </div>
    <label class="lbl">${t("ab_limit")}</label>
    <input class="inp" id="roles_limit" type="number" min="1" max="1000" value="${rLimit}" />
    <button class="btn btn-ghost sm" data-save="roles" style="margin-top:12px;width:100%">${t("save_btn")}</button>
  </section>

  <section class="card pad fade" style="margin-bottom:10px">
    <div style="display:flex;align-items:center;gap:10px">
      <b style="font-size:15px">${t("rooms_title")}</b>
      <span style="margin-inline-start:auto">${toggleHtml("rooms_sw", mOn)}</span>
    </div>
    <label class="lbl">${t("ab_limit")}</label>
    <input class="inp" id="rooms_limit" type="number" min="1" max="1000" value="${mLimit}" />
    <button class="btn btn-ghost sm" data-save="rooms" style="margin-top:12px;width:100%">${t("save_btn")}</button>
  </section>

  <section class="card pad fade" style="margin-bottom:10px">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
      <b style="font-size:15px">${t("log_title")}</b>
      <span class="tag ${st.log_channel?"bot":"muted"}" style="margin-inline-start:auto">${st.log_channel?("Log "+t("ah_on")):t("log_none")}</span>
    </div>
    <label class="lbl">${t("log_channel")}</label>
    ${selFixed("log_channel",ch,st.log_channel||"")}
    <button class="btn btn-ghost sm" data-save="log" style="margin-top:12px;width:100%">${t("save_btn")}</button>
  </section>`;
}

function viewManage(){
  const isP=!!(S.me&&S.me.premium&&S.me.premium.active);
  const head=`<div class="head"><div><h2>${t("manage_title")}</h2><p>${t("manage_sub")}</p></div></div>`;
  if(!isP) return head+`<section class="card pad" style="border-color:rgba(255,211,92,.35)">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">${t("manage_title")}</b><span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span></div>
    <div style="font-size:12px;color:var(--muted);margin-top:8px;line-height:1.9">إدارة الاشتراك وإلغاء التجديد والاسترداد لأصحاب البريميوم فقط. تقدر تشوف الصفحة — بس الأزرار تتوقف لين تشترك.</div>
    <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
      <button class="btn btn-ghost sm" disabled style="opacity:.55;cursor:not-allowed">${t("cancel_sub")}</button>
      <a class="btn gold-btn sm" href="#/premium" style="width:auto">${t("prot_locked_cta")}</a>
    </div>
  </section>`;
  const q=S.quote;
  if(!q) return '<div class="list">'+'<div class="skel" style="height:200px"></div>'+'</div>';
  if(!q.eligible) return head+`<div class="card empty">${t("refund_none")}</div>`;
  return head+`
  <section class="card pad fade">
    <div class="kv"><span>${t("until")}</span><b>${dateStr(q.expires_at)}</b></div>
    <div class="kv"><span>${t("days_left")}</span><b>${fmt(q.days_left)}</b></div>
    <div class="kv"><span>${t("refund_amount")}</span><b class="ok">${fmt(q.amount)}<span class="diamond"></span></b></div>
    <div style="margin-top:16px">
      <button class="btn btn-ghost" id="cancelSubBtn" style="border-color:rgba(255,93,93,.4);color:#ff9b9b">${t("cancel_sub")}</button>
    </div>
  </section>`;
}

const TOP_TYPES=["diamonds","rep","premium","xp"];
function topUnit(type){ return type==="rep" ? "Rep" : type==="premium" ? t("top_days") : type==="xp" ? "XP" : ""; }

/* ---------------- legal pages ---------------- */
const LEGAL_TODO_AR=[
  "البريد الرسمي للتواصل والدعم والاسترجاع: promobotsupport@gmail.com",
  "المشغّل: PromoBot — مطوّر مستقل.",
  "الدفع والاسترجاع: التفاصيل الكاملة في بند «سياسة الدفع والاسترجاع»."
];
const LEGAL_TODO_EN=[
  "Official email for contact, support and refunds: promobotsupport@gmail.com",
  "Operator: PromoBot, operated by an independent developer.",
  "Payments and refunds: full details in the \"Payments and refunds\" section."
];
const LEGAL={
  privacy:{
    ar:{
      title:"سياسة الخصوصية",
      intro:"هذي الصفحة تشرح بالضبط أي بيانات يحفظها PromoBot (البوت والموقع)، ووين تنحفظ، وليش، وكم تبقى، وكيف تنحذف. كتبناها من الممارسة الفعلية للكود، مو من نموذج جاهز.",
      sections:[
        {h:"من نحن",p:"PromoBot بوت ديسكورد مع لوحة تحكم على الويب. الخدمة يشغّلها PromoBot — مطوّر مستقل، وتُستضاف على خدمات خارجية مذكورة تحت."},
        {h:"أي بيانات نحفظها",p:"• هوية ديسكورد: معرّف المستخدم، الاسم المعروض، رابط الصورة الرمزية، ومعرّف السيرفر.\n• بيانات الاقتصاد: رصيد الدايموند، وقت استلام المكافأة اليومية، التحويلات، المشتريات، الأكواد المستردة، نقاط الريب، وتاريخ انتهاء البريميوم.\n• التذاكر: نص الرسائل والمرفقات داخل التذكرة، الترانسكربت، التقييم، وقائمة الحظر (البلاك ليست).\n• إعدادات السيرفر: إمبدات الترحيب والمغادرة، الرتب التلقائية، إعدادات التذاكر واللوحة، المنتجات والبائعين، وتعديل الأوامر لكل سيرفر.\n• بيانات تقنية: جلسة الدخول (توكن OAuth)، وأوقات الإنشاء والتحديث، وسجل أحداث الحماية."},
        {h:"وين تنحفظ",p:"• قاعدة بيانات البوت على سيرفر الاستضافة (st.db) — المصدر الأساسي.\n• نسخة مرآة في Cloudflare D1 يشغّلها الوركر (promobot.mohammed3032011q.workers.dev) عشان تعمل اللوحة.\n• الموقع نفسه ملفات ثابتة على GitHub Pages — ما فيها بيانات مستخدمين.\n• خطوط الصفحات تُحمّل من Google Fonts، وهذا الطلب يوصل جوجل بدون أي بيانات حساب."},
        {h:"ليش نحفظها",p:"كل نوع بيانات مربوط بميزة: الرصيد للاقتصاد، الإعدادات لتشغيل السيرفر، التذاكر للسجل والدعم، والجلسة لتبقى مسجّل دخول في اللوحة. ما نستخدم البيانات لإعلانات ولا نبيعها."},
        {h:"كم تبقى",p:"ما فيه حذف تلقائي حالياً: البيانات تبقى لين تنحذف. لو طلبت حذف بياناتك، ننفذها بعد التأكد من ملكية الحساب. إزالة البوت من السيرفر توقف جمع بيانات جديدة، لكن ما تحذف الموجود تلقائياً."},
        {h:"مشاركة البيانات",p:"ما نبيع البيانات ولا نشاركها لأغراض تسويقية. تشارك فقط مع مزوّدي الخدمة الضروريين: ديسكورد (واجهة البوت وتسجيل الدخول)، Cloudflare (الاستضافة وقاعدة البيانات)، GitHub Pages (ملفات الموقع)، Google Fonts (ملفات الخطوط). وقد تُطلب بيانات من السلطات إذا طلبها القانون."},
        {h:"ملفات المتصفح (localStorage)",p:"الموقع يحفظ في متصفحك: توكن الجلسة (promobot_token)، السيرفر المختار (promobot_guild)، واللغة (promobot_lang). ما فيه كوكيز إعلانية ولا أدوات تتبع. تسجيل الخروج يمسح التوكن."},
        {h:"حقوقك",p:"تقدر تطلب: نسخة من بياناتك، تصحيحها، أو حذفها. وتقدر تسحب البوت من سيرفرك في أي وقت. الطلبات تُرسل على promobotsupport@gmail.com."},
        {h:"الأمان",p:"التوكنات والأسرار تبقى على السيرفر ولا تُنشر في الكود ولا في الشات. الاتصال بديسكورد يتم عبر OAuth الرسمي. مع ذلك، ما فيه نظام بدون مخاطر — لا ترسل معلومات حساسة داخل التذاكر."},
        {h:"الأطفال",p:"الخدمة للأعمار ١٣ سنة وأكثر، حسب شروط ديسكورد نفسها."},
        {h:"تغييرات السياسة",p:"أي تغيير مهم ينشر في هذي الصفحة مع تحديث التاريخ، ونذكرها في سجل التحديثات."},
        {h:"التواصل",p:"لأي طلب يتعلق ببياناتك أو خصوصيتك: promobotsupport@gmail.com. نرد على الطلبات، وننفذ الحذف بعد التأكد من ملكية الحساب."}
      ]
    },
    en:{
      title:"Privacy Policy",
      intro:"This page explains exactly what PromoBot (the bot and the site) stores, where, why, for how long, and how it is deleted. It is written from what the code actually does, not from a template.",
      sections:[
        {h:"Who we are",p:"PromoBot is a Discord bot with a web dashboard. The service is operated by PromoBot, an independent developer, and hosted on the external services listed below."},
        {h:"What we store",p:"• Discord identity: user ID, display name, avatar URL, and guild ID.\n• Economy data: diamond balance, daily reward timestamps, transfers, purchases, redeemed codes, reputation points, and premium expiry.\n• Tickets: message text and attachments inside a ticket, transcripts, ratings, and blacklist entries.\n• Server settings: welcome and leave embeds, auto roles, ticket and panel settings, products and sellers, and per-server command overrides.\n• Technical data: the login session (OAuth token), created/updated timestamps, and protection event logs."},
        {h:"Where it is stored",p:"• The bot's database on its hosting server (st.db) — the source of truth.\n• A mirror copy in Cloudflare D1 behind the Worker (promobot.mohammed3032011q.workers.dev) so the dashboard works.\n• The site itself is static files on GitHub Pages — no user data there.\n• Page fonts load from Google Fonts, a request that reaches Google without any account data."},
        {h:"Why we store it",p:"Each kind of data belongs to a feature: balance for the economy, settings to run your server, tickets for history and support, the session to keep you signed in. We do not use it for advertising and do not sell it."},
        {h:"How long it stays",p:"There is no automatic purge today: data stays until it is deleted. If you ask for deletion, we carry it out after confirming you own the account. Removing the bot from a server stops new data collection but does not delete what already exists."},
        {h:"Sharing",p:"We do not sell or share data for marketing. It is shared only with the providers needed to run the service: Discord (bot API and login), Cloudflare (hosting and database), GitHub Pages (site files), Google Fonts (font files). Data may also be disclosed if the law requires it."},
        {h:"Browser storage",p:"The site keeps in your browser: the session token (promobot_token), the selected server (promobot_guild), and the language (promobot_lang). No advertising cookies and no trackers. Signing out clears the token."},
        {h:"Your rights",p:"You can ask for a copy of your data, a correction, or deletion. You can also remove the bot from your server at any time. Send requests to promobotsupport@gmail.com."},
        {h:"Security",p:"Tokens and secrets stay on the server and are never committed to code or posted in chat. Discord access uses the official OAuth flow. No system is risk-free, so do not post sensitive information inside tickets."},
        {h:"Children",p:"The service is for users 13 and older, following Discord's own terms."},
        {h:"Changes",p:"Any material change is published on this page with an updated date and noted in the changelog."},
        {h:"Contact",p:"For any request about your data or privacy: promobotsupport@gmail.com. We answer requests and carry out deletion after confirming account ownership."}
      ]
    }
  },
  terms:{
    ar:{
      title:"شروط الخدمة",
      intro:"باستخدامك PromoBot أو لوحة التحكم فإنك توافق على هذي الشروط. إذا ما توافق، لا تستخدم الخدمة.",
      sections:[
        {h:"الخدمة",p:"PromoBot بوت ديسكورد مع لوحة تحكم ويب. الخدمة مجانية أساساً، وفيه باقات بريميوم اختيارية تضيف ميزات. البوت يحتاج صلاحيات في سيرفرك حسب الميزات اللي تفعّلها."},
        {h:"مسؤوليتك كأدمن",p:"أنت مسؤول عن السيرفر وإعداداته: الرتب التلقائية، إمبدات الترحيب، إعدادات التذاكر، والأوامر. تأكد إن عندك الصلاحية لتغيير هذي الإعدادات، وإن استخدامك ما يخالف قوانين سيرفرك أو شروط ديسكورد."},
        {h:"الاستخدام المقبول",p:"ممنوع: استخدام البوت في مضايقة أو إزعاج أو محتوى غير قانوني، محاولة اختراق الخدمة أو استغلال ثغراتها، إغراق الأوامر أو الواجهة بطلبات آلية، أو بيع الوصول للخدمة بطرق مضللة."},
        {h:"الاقتصاد والدايموند",p:"الدايموند والريب وأي نقاط داخل البوت ليس لها قيمة نقدية ولا تُصرف ولا تُنقل خارج البوت. قد نصحح أو نصفر أي رصيد وصل من استغلال ثغرة أو تلاعب."},
        {h:"البريميوم",p:"البريميوم ميزات إضافية لمدة محددة (أيام). تفعيله ومدته يظهران في الموقع والبوت قبل الشراء. تفاصيل الدفع والاسترجاع في بند «سياسة الدفع والاسترجاع» تحت."},
        {h:"التوفر والتغييرات",p:"نسعى إن الخدمة تشتغل باستمرار لكن ما نضمن وقت تشغيل محدد. قد نضيف أو نغيّر أو نوقف ميزة، ونذكر التغييرات المهمة في سجل التحديثات."},
        {h:"البيانات والخصوصية",p:"معالجة البيانات مشروحة في سياسة الخصوصية، وهي جزء من هذي الشروط."},
        {h:"إيقاف الوصول",p:"قد نوقف أو نحد وصول أي حساب أو سيرفر يخالف هذي الشروط أو يسيء استخدام الخدمة."},
        {h:"حدود المسؤولية",p:"الخدمة تُقدَّم كما هي. ما نتحمل مسؤولية أي خسارة ناتجة عن استخدام البوت أو توقفه، مثل فقدان رصيد أو إعدادات. احتفظ بنسخة من أي شي مهم."},
        {h:"سياسة الدفع والاسترجاع",p:"• البريميوم ميزات رقمية تُفعّل على السيرفرات، وتُشترى عبر بوت ديسكورد أو الموقع.\n• الأسعار والمدة تظهر قبل إتمام الشراء.\n• المبالغ غير قابلة للاسترجاع بعد التفعيل، إلا في حالة خلل تقني من جانبنا لم نتمكن من إصلاحه، أو خصم مكرر بالخطأ — يُراجع خلال ٧ أيام من العملية.\n• الشراء عبر ديسكورد أو أي وسيلة دفع يخضع كذلك لشروط وسيلة الدفع نفسها.\n• إلغاء التجديد (لو كان الاشتراك متكرراً) يوقف التجديد القادم ولا يلغي المدة الحالية.\n• لطلب استرجاع: promobotsupport@gmail.com مع رقم العملية."},
        {h:"المشغّل والتواصل",p:"PromoBot — مطوّر مستقل.\nالبريد الرسمي للدعم والاسترجاع والاستفسارات: promobotsupport@gmail.com"},
        {h:"القانون الواجب التطبيق",p:"تُطبَّق الأنظمة المعمول بها في بلد إقامة المشغّل. أي خلاف يُحاول حله ودياً أولاً عبر promobotsupport@gmail.com قبل أي إجراء آخر."},
        {h:"تغييرات الشروط",p:"أي تعديل ينشر في هذي الصفحة مع تحديث التاريخ، والاستمرار في الاستخدام بعد التعديل يعني الموافقة."}
      ]
    },
    en:{
      title:"Terms of Service",
      intro:"By using PromoBot or its dashboard you agree to these terms. If you do not agree, do not use the service.",
      sections:[
        {h:"The service",p:"PromoBot is a Discord bot with a web dashboard. The core service is free, with optional premium plans that add features. The bot needs permissions in your server according to the features you enable."},
        {h:"Your responsibility as an admin",p:"You are responsible for your server and its settings: auto roles, welcome embeds, ticket settings, and commands. Make sure you have permission to change those settings, and that your use does not break your server's rules or Discord's terms."},
        {h:"Acceptable use",p:"Not allowed: harassment, spam, illegal content, attempting to break or exploit the service, flooding commands or the dashboard with automated requests, or reselling access in misleading ways."},
        {h:"Economy and diamonds",p:"Diamonds, reputation and any in-bot points have no cash value and cannot be cashed out or moved outside the bot. We may correct or reset any balance obtained through an exploit or manipulation."},
        {h:"Premium",p:"Premium is extra features for a fixed period (days). Activation and duration are shown on the site and in the bot before purchase. Payment and refund details are in the \"Payments and refunds\" section below."},
        {h:"Availability and changes",p:"We aim to keep the service running but do not guarantee a specific uptime. Features may be added, changed or removed, and material changes are noted in the changelog."},
        {h:"Data and privacy",p:"Data handling is described in the Privacy Policy, which is part of these terms."},
        {h:"Suspension",p:"We may suspend or limit access for any account or server that breaks these terms or abuses the service."},
        {h:"Limitation of liability",p:"The service is provided as is. We are not liable for any loss caused by using or losing access to the bot, such as a lost balance or settings. Keep a copy of anything important."},
        {h:"Payments and refunds",p:"• Premium is digital features activated on servers, bought through the Discord bot or the site.\n• Prices and duration are shown before the purchase is completed.\n• Amounts are not refundable after activation, except for a technical fault on our side that we could not fix, or an accidental duplicate charge — reviewed within 7 days of the transaction.\n• Purchases through Discord or any payment method are also subject to that payment method's own terms.\n• Cancelling renewal (where a subscription is recurring) stops the next renewal and does not end the current period.\n• To request a refund: promobotsupport@gmail.com with the transaction ID."},
        {h:"Operator and contact",p:"PromoBot, operated by an independent developer.\nOfficial email for support, refunds and questions: promobotsupport@gmail.com"},
        {h:"Governing law",p:"The laws applicable in the operator's country of residence apply. Any dispute is first handled amicably through promobotsupport@gmail.com before any other step."},
        {h:"Changes to these terms",p:"Updates are published on this page with a new date, and continued use after a change means you accept it."}
      ]
    }
  }
};

/* ---------------- docs / premium / changelog ---------------- */
function cmdUsage(c){
  const opts=(c.options||[]).filter(o=>o.type!==1&&o.type!==2);
  const parts=opts.map(o=>`${o.name}:${o.required?"":"?"}${o.name}`);
  return `/${c.name}${parts.length?" "+opts.map(o=>`<${o.name}>`).join(" "):""}`;
}

/* ---- app.81d8f2cf-3.js ---- */
function viewDocs(){
  const head=`<div class="head"><div><h2>${t("docs_title")}</h2><p>${t("docs_sub")}</p></div></div>`;
  if(!S.cmds) return head+'<div class="list"><div class="skel" style="height:240px"></div></div>';
  const list=S.cmds.list||[];
  if(!list.length) return head+`<div class="card empty">${t("cmds_empty")}</div>`;
  const cats={};
  list.forEach(c=>{ const k=cmdCat(c); (cats[k]=cats[k]||[]).push(c); });
  const order=["General","Currency","Modarator","Premium"];
  const keys=Object.keys(cats).sort((a,b)=>{const ia=order.indexOf(a),ib=order.indexOf(b);return (ia<0?99:ia)-(ib<0?99:ib)||a.localeCompare(b);});
  const groups=keys.map(k=>`<section class="card pad fade" style="margin-bottom:12px">
    <div class="cmds-group-head"><b>${esc(cmdCatLabel(k))}</b><span>${cats[k].length}</span></div>
    ${cats[k].map(c=>`<div class="doc-cmd">
      <code>/${esc(c.name)}</code>
      <p class="cmd-desc" style="margin:4px 0 0">${esc(c.description||"")}</p>
      ${(c.options&&c.options.length)?`<p class="doc-opt">${c.options.filter(o=>o.type!==1&&o.type!==2).map(o=>`<code>${esc(o.name)}</code>${o.required?"":"?"}${o.description?" — "+esc(o.description):""}`).join(" · ")}</p>`:""}
    </div>`).join("")}
  </section>`).join("");
  return head+`<div class="card pad fade" style="margin-bottom:12px"><p style="margin:0;color:var(--muted);font-size:12px;line-height:1.9">${t("docs_note")}</p></div>`+groups;
}
function viewPremiumCompare(){
  const head=`<div class="head"><div><h2>${t("cmp_title")}</h2><p>${t("cmp_sub")}</p></div></div>`;
  const rows=[
    [t("cmp_tax"),"5%","2%"],
    [t("cmp_xp"),t("cmp_xp_free"),t("cmp_xp_prem")],
    [t("cmp_rep"),t("cmp_no"),t("cmp_yes")],
    [t("cmp_tempch"),t("cmp_no"),t("cmp_yes")],
    [t("cmp_temprank"),t("cmp_no"),t("cmp_yes")],
    [t("cmp_roles"),t("cmp_no"),t("cmp_yes")],
    [t("cmp_support"),t("cmp_basic"),t("cmp_prio")]
  ];
  const body=rows.map(([k,f,p])=>`<tr><td>${esc(k)}</td><td class="${/^(لا|No)$/.test(f)?"no":""}">${esc(f)}</td><td class="${/^(لا|No)$/.test(p)?"no":"yes"}">${esc(p)}</td></tr>`).join("");
  return head+`
  <section class="card pad fade" style="margin-bottom:12px">
    <table class="cmp"><thead><tr><th></th><th>${t("cmp_free")}</th><th>${t("cmp_prem")}</th></tr></thead><tbody>${body}</tbody></table>
  </section>
  <div class="tk-actions"><a class="btn btn-primary" href="#/premium" style="width:auto;padding:11px 22px;text-decoration:none">${t("cmp_cta")}</a></div>`;
}
const CHANGELOG=[
  {d:"١٧ ديسمبر ٢٠٢٦", ar:["نظام تذاكر كامل: لوحة بأزرار أو قائمة، أنواع، استلام، إغلاق بسبب، ترانسكربت، تقييم، إحصائيات.","صفحة «التحكم»: رتب تلقائية، إمبد ترحيب ومغادرة بمتغيرات، إرسال إمبدات.","صفحة «تعديل الأوامر»: بريفكس موحّد، كلمة نصية لكل أمر، بدون بريفكس، تعطيل.","لوحة المتصدرين بثلاث خانات: الدايموند، الريب، أيام البريميوم.","خطوط جديدة للموقع (Inter + IBM Plex Sans Arabic) وإصلاح عرض الجوال.","صفحات الشروط والخصوصية وتوثيق الأوامر وسجل التحديثات."], en:["Full ticket system: button or dropdown panel, types, claim, close with reason, transcripts, ratings, stats.","Controls page: auto roles, welcome/leave embeds with variables, embed sender.","Command editor: one shared prefix, text word per command, no-prefix, disable.","Leaderboards with three tabs: diamonds, rep, premium days.","New site fonts (Inter + IBM Plex Sans Arabic) and mobile layout fixes.","Terms, Privacy, command docs and this changelog."]},
  {d:"١٦ ديسمبر ٢٠٢٦", ar:["متجر كامل: منتجات بكمية، شراء بالدايموند، ضريبة، مشترياتي، طلبات البائعين.","موقع بدومين مجاني مع تسجيل دخول ديسكورد ولوحة حساب.","مزامنة فورية بين البوت والموقع (صفوف متغيرة فقط)."], en:["Full store: products with stock, buying with diamonds, tax, my purchases, seller applications.","Site on a free domain with Discord login and account dashboard.","Live sync between bot and site (changed rows only)."]}
];
function viewChangelog(){
  const head=`<div class="head"><div><h2>${t("legal_changelog")}</h2><p>${t("log_sub")}</p></div></div>`;
  const key=LANG==="en"?"en":"ar";
  return head+CHANGELOG.map(g=>`<section class="card pad fade" style="margin-bottom:10px">
    <b style="font-size:13.5px;color:var(--neon)">${esc(g.d)}</b>
    ${g[key].map(x=>`<div class="log-item"><span class="log-date">•</span><span style="font-size:12.5px;line-height:1.9">${esc(x)}</span></div>`).join("")}
  </section>`).join("");
}

function viewLegal(kind){
  const L=LEGAL[kind]; if(!L) return "";
  const c=L[LANG==="en"?"en":"ar"];
  const todo=LANG==="en"?LEGAL_TODO_EN:LEGAL_TODO_AR;
  const head=`<div class="head"><div><h2>${esc(c.title)}</h2><p>${t("legal_updated")}</p></div></div>`;
  const intro=`<div class="card pad fade" style="margin-bottom:12px"><p style="margin:0;color:var(--muted);font-size:12.5px;line-height:1.95">${esc(c.intro)}</p></div>`;
  const secs=c.sections.map(x=>`<section class="card pad fade" style="margin-bottom:10px">
    <b style="font-size:13.5px">${esc(x.h)}</b>
    <p style="margin:8px 0 0;color:var(--text);font-size:12.5px;line-height:1.95;white-space:pre-wrap">${esc(x.p)}</p>
  </section>`).join("");
  const fill=`<section class="card pad fade" style="margin-bottom:10px;border-color:rgba(255,211,92,.35)">
    <b style="font-size:13.5px;color:var(--gold)">${t("legal_todo")}</b>
    <ul style="margin:8px 0 0;padding-inline-start:18px;color:var(--muted);font-size:12px;line-height:1.95">${todo.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
  </section>`;
  return head+intro+secs+fill+`<div class="tk-actions"><a class="btn" style="width:auto;padding:10px 18px;text-decoration:none" href="mailto:promobotsupport@gmail.com">promobotsupport@gmail.com</a></div><p class="foot" style="margin-top:16px"><a href="/privacy">${t("legal_privacy")}</a> · <a href="/terms">${t("legal_terms")}</a> · <a href="#/changelog">${t("legal_changelog")}</a></p>`;
}

/* ---------------- نظام التقدّم: الملف العام، الرتب، المتجر ---------------- */
async function loadProfile(id){
  try{
    const res=await fetch(API+"/api/profile/"+encodeURIComponent(id));
    S.profile=res.ok?await res.json():null;
  }catch(e){ S.profile=null; }
  return S.profile;
}
async function loadShop(){
  try{
    const {data}=await api("/api/shop");
    S.shopData=data; S.tiers=data&&data.tiers?data.tiers:TIERS_FALLBACK;
  }catch(e){ S.shopData={catalog:[],balance:0,owned:{},logged:false}; }
  return S.shopData;
}
function bindProgress(){
  const share=$("shareProfile");
  if(share) share.addEventListener("click", async ()=>{
    const url=share.dataset.url;
    try{ await navigator.clipboard.writeText(url); toast(t("pf_copied")); }
    catch(e){ toast(url); }
  });
  document.querySelectorAll("[data-buy]").forEach(b=>b.addEventListener("click", async ()=>{
    if(b.disabled) return;
    b.disabled=true;
    try{
      const {data}=await api("/api/shop/buy",{method:"POST",body:JSON.stringify({itemId:b.dataset.buy})});
      if(!data||!data.id) throw new Error((data&&data.error)||"fail");
      let done=false;
      for(let i=0;i<25;i++){
        await new Promise(r=>setTimeout(r,900));
        const st=await api("/api/job/"+data.id);
        const job=st&&st.data;
        if(job&&job.status&&job.status!=="pending"){
          if(job.status==="done"){ const cat=(S.shopData&&S.shopData.catalog)||[]; const it=cat.find(x=>x.id===b.dataset.buy); toast(tf("sh_bought_item",{n:it?(LANG==="en"?it.en:it.ar):b.dataset.buy})); await loadShop(); $("view").innerHTML=viewShop(); bindProgress(); }
          else { toast(t("sh_fail"),true); b.disabled=false; }
          done=true; break;
        }
      }
      if(!done) b.disabled=false;
    }catch(e){ toast(t("sh_fail"),true); b.disabled=false; }
  }));
  document.querySelectorAll("[data-buy-xp]").forEach(b=>b.addEventListener("click", ()=>{
    if(b.disabled) return;
    const itemId=b.dataset.buyXp;
    const cat=((S.xpShop&&(S.xpShop.items||S.xpShop.catalog))||[]);
    const it=cat.find(x=>String(x.id)===String(itemId))||{};
    delete CPN.xp;
    openBuyConfirm("xp",{
      title:"تأكيد الشراء",
      lines:`<div class="kv"><span>العنصر</span><b>${esc(it.ar||it.en||itemId)}</b></div><div class="kv"><span>السعر</span><b>${fmt(Number(it.cost)||0)} ${curUnit(it)}</b></div>`,
      unit:(it.currency==="diamonds"?'<span class="diamond"></span>':" XP"),
      target:"xp",
      extra:{itemId:String(itemId)},
      confirmLabel:"تأكيد الشراء",
      onConfirm:(btn)=>xpBuy(itemId,btn)
    });
  }));
}
const API_BASE = API;
const TOP_TYPES_XP = "xp";

function xpLevelOf(total){ return Math.min(50, Math.floor(Math.sqrt((Number(total)||0)/50))); }
function xpNeeded(level){ return 50*level*level; }

function tierOfRep(rep, tiers){
  const list=(tiers&&tiers.length)?tiers:TIERS_FALLBACK;
  const n=Number(rep)||0; let idx=-1;
  for(let i=0;i<list.length;i++) if(n>=Number(list[i].at)) idx=i;
  const cur=idx>=0?list[idx]:null, next=idx+1<list.length?list[idx+1]:null;
  const from=cur?Number(cur.at):0, to=next?Number(next.at):null;
  return {cur, next, from, to,
    have: to===null?null:Math.max(0,n-from),
    need: to===null?null:to-from,
    pct: to===null?100:Math.min(100,Math.round(((n-from)/(to-from))*100))};
}
const TIERS_FALLBACK=[
  {key:"trusted",at:10,ar:"موثوق",en:"Trusted",color:"#7dd3fc"},
  {key:"supporter",at:25,ar:"داعم",en:"Supporter",color:"#a78bfa"},
  {key:"ambassador",at:50,ar:"سفير",en:"Ambassador",color:"#f59e0b"},
  {key:"legendary",at:100,ar:"أسطوري",en:"Legendary",color:"#ffd35c"}
];

const PF_CARS = {"car_v1":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 160\" width=\"480\" height=\"160\" fill=\"none\"><defs><g id=\"w\"><circle r=\"22.5\" fill=\"#12151d\"/><path d=\"M-16,-15.6 A22.5,22.5 0 0 1 13,-18.3\" fill=\"none\" stroke=\"#9ff5c3\" stroke-width=\"2.4\" opacity=\".45\" stroke-linecap=\"round\"/><circle r=\"13\" fill=\"#c9d2e2\"/><g stroke=\"#4a5468\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M0,-10.6V10.6M-10.6,0H10.6M-7.5,-7.5L7.5,7.5M7.5,-7.5L-7.5,7.5\"/></g><circle r=\"4.6\" fill=\"#2f3646\"/><circle r=\"4.6\" fill=\"none\" stroke=\"#eef4ff\" stroke-width=\"1.1\"/><circle r=\"13\" fill=\"none\" stroke=\"#f2f7ff\" stroke-width=\"1.4\"/></g><clipPath id=\"cb\"><path d=\"M 104,134 C 92,133 86,127 87,118 C 88,109 94,102 108,98 C 126,93 142,90 158,87 C 170,82 178,74 188,68 C 202,60 216,57 236,57 C 258,57 276,61 290,68 C 302,74 312,80 322,87 C 342,90 362,94 376,100 C 388,105 394,114 390,125 C 389,131 387,134 383,135 L 352,135 A 26,26 0 0 0 300,135 L 160,135 A 26,26 0 0 0 108,135 Z\"/></clipPath></defs><path d=\"M 104,134 C 92,133 86,127 87,118 C 88,109 94,102 108,98 C 126,93 142,90 158,87 C 170,82 178,74 188,68 C 202,60 216,57 236,57 C 258,57 276,61 290,68 C 302,74 312,80 322,87 C 342,90 362,94 376,100 C 388,105 394,114 390,125 C 389,131 387,134 383,135 L 352,135 A 26,26 0 0 0 300,135 L 160,135 A 26,26 0 0 0 108,135 Z\" fill=\"#2fbf71\"/><g clip-path=\"url(#cb)\"><path d=\"M 0,124 C 150,113 320,113 480,124 L 480,160 L 0,160 Z\" fill=\"#2aa05f\"/><path d=\"M 96,101 C 128,94 156,90 180,88\" stroke=\"#9ff5c3\" stroke-width=\"2.2\" opacity=\".35\" fill=\"none\"/><path d=\"M 296,73 C 328,79 356,87 378,99\" stroke=\"#9ff5c3\" stroke-width=\"2.2\" opacity=\".28\" fill=\"none\"/></g><path d=\"M 104,134 C 92,133 86,127 87,118 C 88,109 94,102 108,98 C 126,93 142,90 158,87 C 170,82 178,74 188,68 C 202,60 216,57 236,57 C 258,57 276,61 290,68 C 302,74 312,80 322,87 C 342,90 362,94 376,100 C 388,105 394,114 390,125 C 389,131 387,134 383,135 L 352,135 A 26,26 0 0 0 300,135 L 160,135 A 26,26 0 0 0 108,135 Z\" stroke=\"#9ff5c3\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 194,70 C 206,63 218,59 236,59 C 256,59 272,62 284,68 C 290,71 296,74 300,78 L 288,84 C 268,79 246,77 230,77 C 214,77 200,79 190,82 C 188,77 190,73 194,70 Z\" fill=\"#1b2a38\" stroke=\"#9ff5c3\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M 206,66 C 220,61 232,59 244,59\" stroke=\"#eafff5\" stroke-width=\"1.8\" opacity=\".3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M 226,78 L 224,84\" stroke=\"#2fbf71\" stroke-width=\"3.4\"/><path d=\"M 254,84 L 252,131\" stroke=\"#1f7f4c\" stroke-width=\"2\" opacity=\".7\"/><path d=\"M 218,94 h 14\" stroke=\"#c8ffe0\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M 91,112 C 98,106 108,104 118,103 L 119,110 C 108,110 99,112 92,116 Z\" fill=\"#eafff5\"/><path d=\"M 380,102 C 385,104 388,107 390,111 L 389,118 L 378,113 Z\" fill=\"#ff5d6c\"/><path d=\"M 108,136 A 26,26 0 0 1 160,136 L 156,136 A 22,22 0 0 0 112,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"134\" y=\"131.5\"/><path d=\"M 300,136 A 26,26 0 0 1 352,136 L 348,136 A 22,22 0 0 0 304,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"326\" y=\"131.5\"/></svg>","car_v2":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 160\" width=\"480\" height=\"160\" fill=\"none\"><defs><g id=\"w\"><circle r=\"22.5\" fill=\"#12151d\"/><path d=\"M-16,-15.6 A22.5,22.5 0 0 1 13,-18.3\" fill=\"none\" stroke=\"#b6f6ff\" stroke-width=\"2.4\" opacity=\".45\" stroke-linecap=\"round\"/><circle r=\"13\" fill=\"#c9d2e2\"/><g stroke=\"#4a5468\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M0,-10.6V10.6M-10.6,0H10.6M-7.5,-7.5L7.5,7.5M7.5,-7.5L-7.5,7.5\"/></g><circle r=\"4.6\" fill=\"#2f3646\"/><circle r=\"4.6\" fill=\"none\" stroke=\"#eef4ff\" stroke-width=\"1.1\"/><circle r=\"13\" fill=\"none\" stroke=\"#f2f7ff\" stroke-width=\"1.4\"/></g><clipPath id=\"cb\"><path d=\"M 30,120 C 27,112 30,104 38,101 L 60,98 L 146,76 L 164,62 L 194,55 L 258,55 L 288,62 L 336,76 L 400,88 L 434,94 L 444,104 L 444,120 L 436,132 L 430,136 L 394,136 A 27,27 0 0 0 340,136 L 148,136 A 27,27 0 0 0 94,136 L 40,136 C 33,136 29,129 30,120 Z\"/></clipPath></defs><path d=\"M 30,120 C 27,112 30,104 38,101 L 60,98 L 146,76 L 164,62 L 194,55 L 258,55 L 288,62 L 336,76 L 400,88 L 434,94 L 444,104 L 444,120 L 436,132 L 430,136 L 394,136 A 27,27 0 0 0 340,136 L 148,136 A 27,27 0 0 0 94,136 L 40,136 C 33,136 29,129 30,120 Z\" fill=\"#22d3ee\"/><g clip-path=\"url(#cb)\"><path d=\"M 0,124 C 150,113 320,113 480,124 L 480,160 L 0,160 Z\" fill=\"#1ba9c2\"/><path d=\"M 36,103 L 146,78\" stroke=\"#d9fbff\" stroke-width=\"2.8\" opacity=\".6\" fill=\"none\"/><path d=\"M 288,64 L 400,88\" stroke=\"#d9fbff\" stroke-width=\"2.4\" opacity=\".45\" fill=\"none\"/><path d=\"M 340,84 L 420,94 L 420,100 L 340,89 Z\" fill=\"#0b7f97\" opacity=\".45\"/></g><path d=\"M 30,120 C 27,112 30,104 38,101 L 60,98 L 146,76 L 164,62 L 194,55 L 258,55 L 288,62 L 336,76 L 400,88 L 434,94 L 444,104 L 444,120 L 436,132 L 430,136 L 394,136 A 27,27 0 0 0 340,136 L 148,136 A 27,27 0 0 0 94,136 L 40,136 C 33,136 29,129 30,120 Z\" stroke=\"#b6f6ff\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 168,64 L 196,57 L 256,57 L 284,64 L 272,72 L 196,72 L 172,76 Z\" fill=\"#1b2a38\" stroke=\"#b6f6ff\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M 202,62 L 252,61\" stroke=\"#a8f4ff\" stroke-width=\"1.8\" opacity=\".25\" stroke-linecap=\"round\"/><path d=\"M 216,72 L 214,77\" stroke=\"#22d3ee\" stroke-width=\"3.4\"/><path d=\"M 152,80 L 144,131\" stroke=\"#0b7f97\" stroke-width=\"2\" opacity=\".75\"/><path d=\"M 128,92 l 18,2 -2,10 -16,-2 Z\" fill=\"#0b7f97\" opacity=\".6\"/><path d=\"M 34,106 L 68,99 L 70,106 L 36,113 Z\" fill=\"#eafcff\"/><path d=\"M 428,96 L 442,106 L 441,114 L 426,104 Z\" fill=\"#ff5d6c\"/><path d=\"M 396,90 L 428,96 L 428,101 L 396,95 Z\" fill=\"#0b7f97\" opacity=\".5\"/><path d=\"M 94,136 A 27,27 0 0 1 148,136 L 143,136 A 22,22 0 0 0 99,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"121\" y=\"131.5\"/><path d=\"M 340,136 A 27,27 0 0 1 394,136 L 389,136 A 22,22 0 0 0 345,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"367\" y=\"131.5\"/></svg>","car_v3":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 160\" width=\"480\" height=\"160\" fill=\"none\"><defs><g id=\"w\"><circle r=\"22.5\" fill=\"#12151d\"/><path d=\"M-16,-15.6 A22.5,22.5 0 0 1 13,-18.3\" fill=\"none\" stroke=\"#c3b8ff\" stroke-width=\"2.4\" opacity=\".45\" stroke-linecap=\"round\"/><circle r=\"13\" fill=\"#d7dcea\"/><g stroke=\"#4a5468\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M0,-10.6V10.6M-10.6,0H10.6M-7.5,-7.5L7.5,7.5M7.5,-7.5L-7.5,7.5\"/></g><circle r=\"4.6\" fill=\"#2f3646\"/><circle r=\"4.6\" fill=\"none\" stroke=\"#eef4ff\" stroke-width=\"1.1\"/><circle r=\"13\" fill=\"none\" stroke=\"#f2f7ff\" stroke-width=\"1.4\"/></g><clipPath id=\"cb\"><path d=\"M 52,134 C 42,132 38,126 39,117 C 40,108 48,102 64,99 C 88,95 112,93 134,91 C 142,86 148,76 156,64 C 162,54 172,47 186,45 C 218,41 258,42 284,47 C 306,52 324,62 338,78 L 341,88 C 370,88 400,89 422,91 C 438,93 448,104 446,117 C 445,127 442,133 436,135 L 400,135 A 27,27 0 0 0 346,135 L 154,135 A 27,27 0 0 0 100,135 Z\"/></clipPath></defs><path d=\"M 52,134 C 42,132 38,126 39,117 C 40,108 48,102 64,99 C 88,95 112,93 134,91 C 142,86 148,76 156,64 C 162,54 172,47 186,45 C 218,41 258,42 284,47 C 306,52 324,62 338,78 L 341,88 C 370,88 400,89 422,91 C 438,93 448,104 446,117 C 445,127 442,133 436,135 L 400,135 A 27,27 0 0 0 346,135 L 154,135 A 27,27 0 0 0 100,135 Z\" fill=\"#6a5af0\"/><g clip-path=\"url(#cb)\"><path d=\"M 0,124 C 150,113 320,113 480,124 L 480,160 L 0,160 Z\" fill=\"#5947e0\"/><path d=\"M 46,101 C 92,96 128,93 160,91\" stroke=\"#cbb8ff\" stroke-width=\"2.2\" opacity=\".3\" fill=\"none\"/></g><path d=\"M 52,134 C 42,132 38,126 39,117 C 40,108 48,102 64,99 C 88,95 112,93 134,91 C 142,86 148,76 156,64 C 162,54 172,47 186,45 C 218,41 258,42 284,47 C 306,52 324,62 338,78 L 341,88 C 370,88 400,89 422,91 C 438,93 448,104 446,117 C 445,127 442,133 436,135 L 400,135 A 27,27 0 0 0 346,135 L 154,135 A 27,27 0 0 0 100,135 Z\" stroke=\"#c3b8ff\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 164,62 C 170,54 178,48 190,46 C 218,42 256,43 280,48 C 296,52 308,60 316,70 L 310,82 C 286,74 258,70 232,70 C 206,70 180,72 166,76 Z\" fill=\"#1b2a38\" stroke=\"#e4e6f2\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M 184,56 C 200,48 220,45 240,45\" stroke=\"#cbb8ff\" stroke-width=\"1.8\" opacity=\".26\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M 224,46 L 212,72\" stroke=\"#6a5af0\" stroke-width=\"3.4\"/><path d=\"M 266,70 L 264,132\" stroke=\"#4527a8\" stroke-width=\"2\" opacity=\".65\"/><path d=\"M 240,92 h 16\" stroke=\"#e4e6f2\" stroke-width=\"3.4\" stroke-linecap=\"round\" opacity=\".85\"/><path d=\"M 42,110 C 52,104 64,101 76,100 L 77,107 C 64,107 52,109 43,114 Z\" fill=\"#f2eeff\"/><path d=\"M 430,92 C 437,95 443,99 445,105 L 444,113 L 428,106 Z\" fill=\"#ff5d6c\"/><path d=\"M 140,122 L 366,122\" stroke=\"#e4e6f2\" stroke-width=\"2\" opacity=\".32\" stroke-linecap=\"round\"/><path d=\"M 138,92 L 344,82\" stroke=\"#e4e6f2\" stroke-width=\"2\" opacity=\".4\"/><path d=\"M 350,85 L 424,90\" stroke=\"#e4e6f2\" stroke-width=\"1.8\" opacity=\".35\" stroke-linecap=\"round\"/><path d=\"M 100,136 A 27,27 0 0 1 154,136 L 149,136 A 22,22 0 0 0 105,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"127\" y=\"131.5\"/><path d=\"M 346,136 A 27,27 0 0 1 400,136 L 395,136 A 22,22 0 0 0 351,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"373\" y=\"131.5\"/></svg>","car_v4":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 160\" width=\"480\" height=\"160\" fill=\"none\"><defs><g id=\"w\"><circle r=\"22.5\" fill=\"#12151d\"/><path d=\"M-16,-15.6 A22.5,22.5 0 0 1 13,-18.3\" fill=\"none\" stroke=\"#ffd0a3\" stroke-width=\"2.4\" opacity=\".45\" stroke-linecap=\"round\"/><circle r=\"13\" fill=\"#c9d2e2\"/><g stroke=\"#4a5468\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M0,-10.6V10.6M-10.6,0H10.6M-7.5,-7.5L7.5,7.5M7.5,-7.5L-7.5,7.5\"/></g><circle r=\"4.6\" fill=\"#2f3646\"/><circle r=\"4.6\" fill=\"none\" stroke=\"#eef4ff\" stroke-width=\"1.1\"/><circle r=\"13\" fill=\"none\" stroke=\"#f2f7ff\" stroke-width=\"1.4\"/></g><clipPath id=\"cb\"><path d=\"M 54,134 C 42,133 36,127 36,119 C 36,110 42,105 54,103 L 98,99 C 124,95 142,89 154,80 C 168,68 184,61 208,59 C 238,56 268,59 288,66 C 306,73 322,82 342,90 C 368,94 398,96 418,99 C 434,101 442,110 440,122 C 439,130 436,134 431,136 L 394,136 A 27,27 0 0 0 340,136 L 150,136 A 27,27 0 0 0 96,136 Z\"/></clipPath></defs><path d=\"M 54,134 C 42,133 36,127 36,119 C 36,110 42,105 54,103 L 98,99 C 124,95 142,89 154,80 C 168,68 184,61 208,59 C 238,56 268,59 288,66 C 306,73 322,82 342,90 C 368,94 398,96 418,99 C 434,101 442,110 440,122 C 439,130 436,134 431,136 L 394,136 A 27,27 0 0 0 340,136 L 150,136 A 27,27 0 0 0 96,136 Z\" fill=\"#ff7a1a\"/><g clip-path=\"url(#cb)\"><path d=\"M 0,124 C 150,113 320,113 480,124 L 480,160 L 0,160 Z\" fill=\"#ef6812\"/><path d=\"M 44,104 L 152,82\" stroke=\"#ffd0a3\" stroke-width=\"2.6\" opacity=\".55\" fill=\"none\"/><path d=\"M 288,68 L 380,90\" stroke=\"#ffd0a3\" stroke-width=\"2.4\" opacity=\".45\" fill=\"none\"/><path d=\"M 158,84 L 196,70 L 214,72 L 176,88 Z\" fill=\"#a53d06\" opacity=\".5\"/></g><path d=\"M 54,134 C 42,133 36,127 36,119 C 36,110 42,105 54,103 L 98,99 C 124,95 142,89 154,80 C 168,68 184,61 208,59 C 238,56 268,59 288,66 C 306,73 322,82 342,90 C 368,94 398,96 418,99 C 434,101 442,110 440,122 C 439,130 436,134 431,136 L 394,136 A 27,27 0 0 0 340,136 L 150,136 A 27,27 0 0 0 96,136 Z\" stroke=\"#ffd0a3\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 172,70 C 184,63 198,60 214,60 C 240,58 264,62 282,69 C 294,73 304,79 312,85 L 298,89 C 276,82 250,78 222,78 C 202,78 186,79 174,83 Z\" fill=\"#1b2a38\" stroke=\"#ffd0a3\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M 188,66 C 206,61 226,60 242,61\" stroke=\"#ffc48f\" stroke-width=\"1.8\" opacity=\".26\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M 226,79 L 224,84\" stroke=\"#ff7a1a\" stroke-width=\"3.4\"/><path d=\"M 240,84 L 238,131\" stroke=\"#a53d06\" stroke-width=\"2\" opacity=\".75\"/><path d=\"M 202,92 h 15\" stroke=\"#ffd9b5\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".7\"/><path d=\"M 42,108 C 52,104 62,102 74,102 L 75,108 C 62,109 52,111 43,115 Z\" fill=\"#fff1e2\"/><path d=\"M 422,101 C 429,103 435,107 438,112 L 437,119 L 420,113 Z\" fill=\"#ff5d6c\"/><path d=\"M 400,86 L 409,84 L 410,100 L 402,100 Z\" fill=\"#e2640f\" stroke=\"#ffd0a3\" stroke-width=\"1.4\"/><path d=\"M 430,80 L 439,79 L 440,101 L 432,101 Z\" fill=\"#e2640f\" stroke=\"#ffd0a3\" stroke-width=\"1.4\"/><path d=\"M 455,62 L 466,61 L 467,89 L 456,90 Z\" fill=\"#e2640f\" stroke=\"#ffd0a3\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M 386,74 C 412,69 438,66 461,66 L 462,78 C 438,79 412,83 388,87 Z\" fill=\"#ff7a1a\" stroke=\"#ffd0a3\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 390,76 C 414,71 438,68 458,68\" stroke=\"#fff1e2\" stroke-width=\"1.6\" opacity=\".55\" fill=\"none\"/><path d=\"M 96,136 A 27,27 0 0 1 150,136 L 145,136 A 22,22 0 0 0 101,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"123\" y=\"131.5\"/><path d=\"M 340,136 A 27,27 0 0 1 394,136 L 389,136 A 22,22 0 0 0 345,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"367\" y=\"131.5\"/></svg>","car_v5":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 160\" width=\"480\" height=\"160\" fill=\"none\"><defs><g id=\"w\"><circle r=\"22.5\" fill=\"#12151d\"/><path d=\"M-16,-15.6 A22.5,22.5 0 0 1 13,-18.3\" fill=\"none\" stroke=\"#ffe9a8\" stroke-width=\"2.4\" opacity=\".45\" stroke-linecap=\"round\"/><circle r=\"13\" fill=\"#cfd6e4\"/><g stroke=\"#4a5468\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M0,-10.6V10.6M-10.6,0H10.6M-7.5,-7.5L7.5,7.5M7.5,-7.5L-7.5,7.5\"/></g><circle r=\"4.6\" fill=\"#2f3646\"/><circle r=\"4.6\" fill=\"none\" stroke=\"#eef4ff\" stroke-width=\"1.1\"/><circle r=\"13\" fill=\"none\" stroke=\"#f2f7ff\" stroke-width=\"1.4\"/></g><clipPath id=\"cb\"><path d=\"M 44,134 C 34,132 30,125 31,117 C 32,108 40,102 56,99 C 92,93 136,89 176,86 C 194,83 210,78 224,72 C 234,61 248,54 266,53 C 288,51 308,55 320,63 C 332,71 342,79 352,86 C 380,90 408,93 426,97 C 440,101 446,111 443,122 C 442,129 439,133 434,135 L 398,135 A 27,27 0 0 0 344,135 L 156,135 A 27,27 0 0 0 102,135 Z\"/></clipPath></defs><path d=\"M 44,134 C 34,132 30,125 31,117 C 32,108 40,102 56,99 C 92,93 136,89 176,86 C 194,83 210,78 224,72 C 234,61 248,54 266,53 C 288,51 308,55 320,63 C 332,71 342,79 352,86 C 380,90 408,93 426,97 C 440,101 446,111 443,122 C 442,129 439,133 434,135 L 398,135 A 27,27 0 0 0 344,135 L 156,135 A 27,27 0 0 0 102,135 Z\" fill=\"#f2b632\"/><g clip-path=\"url(#cb)\"><path d=\"M 0,124 C 150,113 320,113 480,124 L 480,160 L 0,160 Z\" fill=\"#e0a52a\"/><path d=\"M 38,105 C 90,96 140,91 178,88\" stroke=\"#ffe9a8\" stroke-width=\"2.6\" opacity=\".45\" fill=\"none\"/><path d=\"M 66,100 L 212,82\" stroke=\"#c98d1e\" stroke-width=\"1.8\" opacity=\".7\" fill=\"none\"/></g><path d=\"M 44,134 C 34,132 30,125 31,117 C 32,108 40,102 56,99 C 92,93 136,89 176,86 C 194,83 210,78 224,72 C 234,61 248,54 266,53 C 288,51 308,55 320,63 C 332,71 342,79 352,86 C 380,90 408,93 426,97 C 440,101 446,111 443,122 C 442,129 439,133 434,135 L 398,135 A 27,27 0 0 0 344,135 L 156,135 A 27,27 0 0 0 102,135 Z\" stroke=\"#ffe9a8\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 230,70 C 240,60 252,56 268,55 C 288,53 304,57 316,64 C 324,69 330,75 336,81 L 322,86 C 302,80 274,77 252,77 C 240,77 232,78 228,79 Z\" fill=\"#1b2a38\" stroke=\"#ffe9a8\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M 244,64 C 258,58 274,56 288,57\" stroke=\"#ffe9a8\" stroke-width=\"1.8\" opacity=\".26\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M 266,77 L 264,83\" stroke=\"#f2b632\" stroke-width=\"3.4\"/><path d=\"M 292,82 L 290,133\" stroke=\"#a9761a\" stroke-width=\"2\" opacity=\".65\"/><path d=\"M 250,93 h 16\" stroke=\"#fff6da\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M 36,110 C 46,105 58,102 70,102 L 71,108 C 58,109 46,111 37,115 Z\" fill=\"#fffbe8\"/><path d=\"M 428,99 C 435,101 441,105 443,110 L 442,117 L 426,112 Z\" fill=\"#ff5d6c\"/><path d=\"M 342,89 C 366,92 394,95 418,97\" stroke=\"#ffe9a8\" stroke-width=\"1.8\" opacity=\".4\" fill=\"none\"/><path d=\"M 46,118 L 150,114\" stroke=\"#fff2c6\" stroke-width=\"1.8\" opacity=\".28\" stroke-linecap=\"round\"/><path d=\"M 102,136 A 27,27 0 0 1 156,136 L 151,136 A 22,22 0 0 0 107,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"129\" y=\"131.5\"/><path d=\"M 344,136 A 27,27 0 0 1 398,136 L 393,136 A 22,22 0 0 0 349,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"371\" y=\"131.5\"/></svg>","car_v6":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 160\" width=\"480\" height=\"160\" fill=\"none\"><defs><g id=\"w\"><circle r=\"22.5\" fill=\"#12151d\"/><path d=\"M-16,-15.6 A22.5,22.5 0 0 1 13,-18.3\" fill=\"none\" stroke=\"#eccfff\" stroke-width=\"2.4\" opacity=\".45\" stroke-linecap=\"round\"/><circle r=\"13\" fill=\"#c9d2e2\"/><g stroke=\"#4a5468\" stroke-width=\"2.6\" stroke-linecap=\"round\"><path d=\"M0,-10.6V10.6M-10.6,0H10.6M-7.5,-7.5L7.5,7.5M7.5,-7.5L-7.5,7.5\"/></g><circle r=\"4.6\" fill=\"#2f3646\"/><circle r=\"4.6\" fill=\"none\" stroke=\"#eef4ff\" stroke-width=\"1.1\"/><circle r=\"13\" fill=\"none\" stroke=\"#f2f7ff\" stroke-width=\"1.4\"/></g><clipPath id=\"cb\"><path d=\"M 32,116 L 42,104 L 70,98 L 144,78 L 164,64 L 196,56 L 250,54 L 286,60 L 322,74 L 392,88 L 430,93 L 446,104 L 448,120 L 440,133 L 434,136 L 396,136 A 27,27 0 0 0 342,136 L 142,136 A 27,27 0 0 0 88,136 L 38,136 L 32,130 Z\"/></clipPath></defs><path d=\"M 32,116 L 42,104 L 70,98 L 144,78 L 164,64 L 196,56 L 250,54 L 286,60 L 322,74 L 392,88 L 430,93 L 446,104 L 448,120 L 440,133 L 434,136 L 396,136 A 27,27 0 0 0 342,136 L 142,136 A 27,27 0 0 0 88,136 L 38,136 L 32,130 Z\" fill=\"#b44df0\"/><g clip-path=\"url(#cb)\"><path d=\"M 0,124 C 150,113 320,113 480,124 L 480,160 L 0,160 Z\" fill=\"#9c39d8\"/><path d=\"M 44,106 L 146,80\" stroke=\"#e9d5ff\" stroke-width=\"2.8\" opacity=\".55\" fill=\"none\"/><path d=\"M 162,72 L 192,62 L 210,64 L 182,76 Z\" fill=\"#7a2fc4\" opacity=\".55\"/></g><path d=\"M 32,116 L 42,104 L 70,98 L 144,78 L 164,64 L 196,56 L 250,54 L 286,60 L 322,74 L 392,88 L 430,93 L 446,104 L 448,120 L 440,133 L 434,136 L 396,136 A 27,27 0 0 0 342,136 L 142,136 A 27,27 0 0 0 88,136 L 38,136 L 32,130 Z\" stroke=\"#eccfff\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M 170,68 L 198,60 L 248,58 L 280,64 L 308,76 L 294,80 L 248,74 L 198,74 L 174,78 Z\" fill=\"#1b2a38\" stroke=\"#e9d5ff\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M 188,66 L 240,64\" stroke=\"#dcc0ff\" stroke-width=\"1.8\" opacity=\".25\" stroke-linecap=\"round\"/><path d=\"M 218,74 L 216,80\" stroke=\"#b44df0\" stroke-width=\"3.4\"/><path d=\"M 250,80 L 248,131\" stroke=\"#7a2fc4\" stroke-width=\"2\" opacity=\".7\"/><path d=\"M 204,88 l 15,1\" stroke=\"#f3e8ff\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\".7\"/><path d=\"M 40,110 L 74,102 L 76,109 L 42,117 Z\" fill=\"#f6ecff\"/><path d=\"M 430,95 L 444,105 L 443,113 L 428,103 Z\" fill=\"#ff5d6c\"/><path d=\"M 338,88 L 402,54 C 406,51 412,52 413,56 L 418,92 L 342,90 Z\" fill=\"#b96ef9\" stroke=\"#e9d5ff\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M 350,84 L 400,57\" stroke=\"#e9d5ff\" stroke-width=\"1.6\" opacity=\".45\"/><path d=\"M 88,136 A 27,27 0 0 1 142,136 L 137,136 A 22,22 0 0 0 93,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"115\" y=\"131.5\"/><path d=\"M 342,136 A 27,27 0 0 1 396,136 L 391,136 A 22,22 0 0 0 347,136 Z\" fill=\"#0c0f14\"/><use href=\"#w\" x=\"369\" y=\"131.5\"/></svg>"};
Object.assign(PF_CARS,{"classic-coupe":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/classic-coupe-ab1b0a7f.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","convertible":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/convertible-e457b5d3.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","electric-coupe":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/electric-coupe-1dde56f7.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","luxury-sedan":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/luxury-sedan-2c40a073.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","luxury-coupe":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/luxury-coupe-6c7d92a8.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","suv":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/suv-a7706a6b.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","electric-gt":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/electric-gt-4929ae9e.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","track-hypercar":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/track-hypercar-308c3bc5.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">","supercar":"<img loading=\"lazy\" decoding=\"async\" src=\"assets/cars/supercar-b6f0b4ad.webp\" alt=\"\" style=\"width:100%;height:auto;display:block\">"});
Object.assign(PF_CARS,{car_v1:'<img loading="lazy" decoding="async" src="assets/cars/coupe-55584354.webp" alt="" style="width:100%;height:auto;display:block">',car_v2:'<img loading="lazy" decoding="async" src="assets/cars/sports-car-f00c0576.webp" alt="" style="width:100%;height:auto;display:block">',car_v3:'<img loading="lazy" decoding="async" src="assets/cars/1990s-sports-car-095397b4.webp" alt="" style="width:100%;height:auto;display:block">',car_v4:'<img loading="lazy" decoding="async" src="assets/cars/muscle-car-1724348b.webp" alt="" style="width:100%;height:auto;display:block">',car_v5:'<img loading="lazy" decoding="async" src="assets/cars/rally-car-28b16b1a.webp" alt="" style="width:100%;height:auto;display:block">',car_v6:'<img loading="lazy" decoding="async" src="assets/cars/limousine-896ddf30.webp" alt="" style="width:100%;height:auto;display:block">'});
function pfCarSVG(id){
  const raw = PF_CARS[id] || PF_CARS.car_v1;
  return raw.replace('width="480" height="160"','width="100%" height="auto"').replace(/id="w"/g,'id="w_'+id+'"').replace(/id="cb"/g,'id="cb_'+id+'"').replace(/href="#w"/g,'href="#w_'+id+'"').replace(/url\(#cb\)/g,'url(#cb_'+id+')');
}
function pfDia(n){return '<span class="diamond" aria-hidden="true"></span>';}
function pfTier(t){const M={"common":["عادي","#8b95a1",""],"uncommon":["غير شائع","#2ecc71","t-uncommon"],"rare":["نادر","#3498db","t-rare"],"epic":["ملحمي","#9b59b6","t-epic"],"legend":["أسطوري","#f1c40f","t-legend"]};return M[t]||M.common;}
function pfCase(slot,item,label,minPrice){
  if(!item){ return `<a href="#/shopd" class="pfcase" style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:104px;text-decoration:none;color:inherit;border-style:dashed;border-color:rgba(255,255,255,.14)"><span style="font-size:20px;color:var(--muted);line-height:1">+</span><span style="font-size:12px;color:var(--muted);margin-top:6px">أضف ${label}</span>${minPrice?`<span style="font-size:11px;color:var(--gold);margin-top:4px">من ${fmt(minPrice)} دايموند</span>`:""}</a>`; }
  const t=pfTier(item.tier);
  return `<div class="pfcase ${t[2]}" style="min-height:104px;display:flex;flex-direction:column;justify-content:flex-end;padding:10px">
    <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:${t[1]}">
      <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.9-5.2 2.9 1-5.9L3.5 9.2l5.9-.8z"/></svg>
    </div>
    <div style="position:relative"><b style="font-size:12.5px">${esc(item.name)}</b><div style="font-size:10.5px;color:${t[1]}">${t[0]}</div></div>
  </div>`;
}
function pfReveal(item){
  const t=pfTier(item&&item.tier);
  const el=document.createElement("div");
  el.style.cssText="position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.82);opacity:0;transition:opacity .25s";
  el.innerHTML='<div style="position:relative;padding:26px 22px;border-radius:22px;border:2px solid '+t[1]+';box-shadow:0 0 60px '+t[1]+'66;text-align:center;overflow:hidden;width:min(300px,86vw);box-sizing:border-box"><div style="font-size:11px;letter-spacing:2px;color:'+t[1]+'">'+t[0]+'</div><div style="font-size:24px;font-weight:900;margin:8px 0 4px">'+esc(item.name)+'</div><div style="font-size:11.5px;color:var(--muted)">أصبح من مقتنياتك</div><div style="position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,.16) 50%,transparent 62%);background-size:260% 100%;animation:pfShimmer 1.6s linear 2"></div></div>';
  document.body.appendChild(el);
  requestAnimationFrame(()=>{el.style.opacity="1";});
  setTimeout(()=>{el.style.opacity="0"; setTimeout(()=>el.remove(),300);}, 2200);
}
function pfIntro(data){
  try{
    if(window.__pfIntro) return; var eq=(data&&data.equipped)||{}; var car=eq.car; if(!car) return;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.__pfIntro=1;
    var tier=pfTier(car.tier), col=(car.id==="car_v5")?"#fbbf24":tier[1];
    var st=document.getElementById("pfIntroCSS");
    if(!st){ st=document.createElement("style"); st.id="pfIntroCSS";
      st.textContent="@keyframes pfDriveIn{0%{transform:translateX(-62%) scale(.88);opacity:0}30%{opacity:1}68%{transform:translateX(0) scale(1)}100%{transform:translateX(4%) scale(1)}}@keyframes pfFadeIn{to{opacity:1}}@keyframes pfDustUp{0%{opacity:0;transform:translate(0,0) scale(.5)}30%{opacity:.85}100%{opacity:0;transform:translate(-46px,-30px) scale(1.5)}}";
      document.head.appendChild(st);
    }
    var wrap=document.createElement("div");
    wrap.style.cssText="position:fixed;inset:0;z-index:9998;overflow:hidden;background:radial-gradient(62% 52% at 50% 48%,rgba(22,22,26,.93),rgba(0,0,0,.96));opacity:0;transition:opacity .3s;cursor:pointer;display:flex;align-items:center;justify-content:center";
    var dust="";
    for(var i=0;i<8;i++){ dust+="<span style=\"position:absolute;left:"+(8+i*11)+"%;bottom:"+(4+(i%3)*9)+"px;width:"+(7+(i%4)*5)+"px;height:"+(7+(i%4)*5)+"px;border-radius:50%;background:rgba(255,255,255,.24);filter:blur(1.5px);opacity:0;animation:pfDustUp .95s ease-out "+(i*0.045)+"s forwards\"></span>"; }
    var html="";
    html+="<div style=\"width:100%;display:flex;flex-direction:column;align-items:center\">";
    html+="<div style=\"font-size:11px;letter-spacing:4px;color:"+col+";margin-bottom:12px;opacity:0;animation:pfFadeIn .5s ease-out .12s forwards\">"+(car.id==="car_v5"?"سرعة الفهد":"ظهور أسطوري")+"</div>";
    html+="<div style=\"position:relative;width:86%;max-width:360px;animation:pfDriveIn 1.15s cubic-bezier(.2,.8,.25,1) forwards\">";
    html+="<div style=\"position:absolute;left:2%;right:2%;bottom:0;height:26px;background:radial-gradient(50% 100% at 50% 100%,rgba(255,255,255,.18),transparent 72%)\"></div>";
    html+="<div style=\"position:relative;color:"+col+";filter:drop-shadow(0 0 16px "+col+"99)\">"+pfCarSVG(car.id||car.name)+"</div>";
    html+=dust;
    html+="</div>";
    html+="<div style=\"margin-top:18px;text-align:center;opacity:0;animation:pfFadeIn .5s ease-out .5s forwards\">";
    html+="<div style=\"font-size:22px;font-weight:900;color:#fff\">"+esc(car.name)+"</div>";
    html+="<div style=\"font-size:11px;color:"+col+";margin-top:5px;letter-spacing:1px\">"+tier[0]+"</div>";
    html+="</div></div>";
    wrap.innerHTML=html;
    wrap.addEventListener("click",function(){wrap.remove();});
    document.body.appendChild(wrap); requestAnimationFrame(function(){wrap.style.opacity="1";});
    setTimeout(function(){wrap.style.opacity="0";},2350);
    setTimeout(function(){wrap.remove();},2750);
  }catch(e){}
}
function pfApplyBg(bg){
  var id=(bg&&bg.id)||"";
  function apply(){
    var av=document.querySelector("#view .ava");
    var head=(av&&av.closest)?av.closest(".card"):null;
    var nodes=[head,document.querySelector("#view .card"),document.getElementById("pfShow")];
    nodes.forEach(function(el){
      if(!el) return;
      el.className=String(el.className||"").replace(/\bpfbg-bg_\d+\b/g,"").replace(/\s+/g," ").trim();
      if(id){ el.classList.add("pfbg"); el.classList.add("pfbg-"+id); }
    });
  }
  apply(); setTimeout(apply,350); setTimeout(apply,1200);
}
function pfApplyFrame(frame){
  var img=document.querySelector("#view .ava");
  if(!img) return;
  img.style.border=""; img.style.boxShadow=""; img.style.padding="";
  var wrap=img.parentElement&&img.parentElement.classList&&img.parentElement.classList.contains("pfavwrap")?img.parentElement:null;
  if(!wrap){ wrap=document.createElement("span"); wrap.className="pfavwrap"; img.parentNode.insertBefore(wrap,img); wrap.appendChild(img); }
  wrap.className="pfavwrap"+((frame&&frame.id)?" pfframe-"+frame.id:"");
}
function pfCarSrc(id){
  try{
    const raw = (typeof PF_CARS!=="undefined" && PF_CARS[id]) ? PF_CARS[id] : "";
    const m = String(raw).match(/src=\\?"([^"\\]+)\\?"/);
    return m ? m[1] : "";
  }catch(_){ return ""; }
}
function pfBadgeSVG(id,size){
  var S=size||34; var b="viewBox=\"0 0 48 48\" width=\""+S+"\" height=\""+S+"\"";
  var M={
   partner:["#8dffd0","#0b6a46","M24 4l17 6v10c0 11-7 19-17 24C14 39 7 31 7 20V10z","M14 25l6.5 6.5L34 17"],
   developer:["#a8d4ff","#123a86","M24 3l18 10.5v21L24 45 6 34.5v-21z","M18 19l-6 5 6 5M30 19l6 5-6 5M27 15l-6 18"],
   founder:["#ffe6a3","#8a5a10","M24 3l18 7v9c0 12-8 20-18 26C14 39 6 31 6 19v-9z","M24 13l3 6.4 7 .9-5.1 4.8 1.3 6.9-6.2-3.4-6.2 3.4 1.3-6.9L14 20.3l7-.9z"],
   verified:["#c9f2ff","#0b6a8f","M24 2l5 4.6 6.6-.5 2 6.3 6 3.2-1.7 6.4 3.3 5.7-5.2 4.1-.5 6.6-6.5 1.6-3.3 5.7-6.2-2.6-6.2 2.6-3.3-5.7-6.5-1.6-.5-6.6L4.8 26l-1.7-6.4 6-3.2 2-6.3 6.6.5z","M15 24l6 6 12-13"],
   staff:["#ffc48f","#8a2416","M24 4l17 6v10c0 11-7 19-17 24C14 39 7 31 7 20V10z","M20 14h8v6h6v8h-6v6h-8v-6h-6v-8h6z"],
   badge_1:["#f0d9a0","#7a5a1e","M12 5h24v30l-12 8-12-8z","M24 12l2.6 5.6 6.1.8-4.5 4.2 1.1 6-5.3-3-5.3 3 1.1-6-4.5-4.2 6.1-.8z"],
   badge_2:["#e9b3ff","#5c1a9e","M24 2l4.4 3.6 5.6-1 2.4 5.2 5.6 1.6.4 5.9 4 4.3-2.9 5.1 1.5 5.7-4.9 3.3-1.9 5.6-5.8-.4-4.4 3.6-4.4-3.6-5.8.4-1.9-5.6-4.9-3.3 1.5-5.7-2.9-5.1 4-4.3.4-5.9 5.6-1.6 2.4-5.2 5.6 1z","M24 13c3.4 5 8.4 6.2 8.4 11.2 0 4.2-3.8 7.3-8.4 7.3s-8.4-3.1-8.4-7.3c0-5 5-6.2 8.4-11.2z"],
   badge_3:["#b6f4ff","#0f5a99","M24 3l5.4 10.9 12 1.7-8.7 8.5 2.1 12-10.8-5.7-10.8 5.7 2.1-12L6.6 15.6l12-1.7z","M18 32l-4.5 13 10.5-5.2L34.5 45 30 32"]
  };
  var d=M[id]||M.badge_1;
  var g="g_"+id;
  var legend=(id==="partner"||id==="developer"||id==="founder"||id==="badge_2"||id==="badge_3");
  var svg="<svg "+b+">";
  svg+="<defs><linearGradient id=\""+g+"\" x1=\"0\" y1=\"0\" x2=\"0.35\" y2=\"1\"><stop offset=\"0\" stop-color=\""+d[0]+"\"/><stop offset=\"0.45\" stop-color=\""+d[1]+"\"/><stop offset=\"0.72\" stop-color=\""+d[0]+"\"/><stop offset=\"1\" stop-color=\""+d[1]+"\"/></linearGradient>";
  svg+="<radialGradient id=\"s_"+id+"\" cx=\"0.35\" cy=\"0.2\" r=\"0.75\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".55\"/><stop offset=\"0.6\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs>";
  svg+="<path d=\""+d[2]+"\" fill=\"url(#"+g+")\" stroke=\"#ffffff\" stroke-opacity=\".75\" stroke-width=\"1.3\"/>";
  svg+="<path d=\""+d[2]+"\" fill=\"url(#s_"+id+")\"/>";
  if(d[3]) svg+="<path d=\""+d[3]+"\" fill=\"none\" stroke=\"#0b1116\" stroke-opacity=\".55\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\""+d[3]+"\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
  if(legend) svg+="<circle cx=\"24\" cy=\"40\" r=\"2.4\" fill=\"#fff\" fill-opacity=\".85\"/>";
  svg+="</svg>";
  return svg;
}
function pfBadgeStrip(list){
  if(!list||!list.length) return "";
  return '<div class="pfbadges">'+list.map(function(b){
    return '<span class="pfbadge '+(b.tier||"")+'" title="'+esc(b.name)+'">'+pfBadgeSVG(b.id)+'<b>'+esc(b.name)+'</b></span>';
  }).join("")+'</div>';
}
function pfApplyFx(fx){
  var img=document.querySelector("#view .ava");
  if(!img) return;
  var wrap=img.parentElement&&img.parentElement.classList&&img.parentElement.classList.contains("pfavwrap")?img.parentElement:null;
  if(!wrap){ wrap=document.createElement("span"); wrap.className="pfavwrap"; img.parentNode.insertBefore(wrap,img); wrap.appendChild(img); }
  var old=wrap.querySelector(".pffx"); if(old) old.remove();
  wrap.className=wrap.className.replace(/\bpffx-fx_\d+\b/g,"").replace(/\s+/g," ").trim();
  if(fx&&fx.id){
    wrap.classList.add("pffx-"+fx.id);
    var d=document.createElement("span"); d.className="pffx";
    d.innerHTML="<i></i><i></i><i></i><i></i><i></i>";
    wrap.appendChild(d);
  }
}
function pfHeaderBadges(list){
  try{
    var host=document.getElementById("pfNameBadges");
    if(!host) return;
    var arr=(list||[]).map(function(b){return {id:b.id,name:(b.name||b.ar||""),tier:(b.tier||"")};});
    if(!arr.length) return; // ما نمسح الشارات اللي انعرضت من بيانات الحساب
    host.innerHTML = pfBadgeStrip(arr);
  }catch(_){}
}
function pfOrganize(){
  try{
    var view=document.getElementById("view");
    if(!view||view.querySelector(".pfsection")) return;
    var kids=Array.prototype.slice.call(view.children);
    if(kids.length<4) return;
    var head=null,show=null,share=null,prog=[],stats=[];
    kids.forEach(function(n){
      if(!n.querySelectorAll) return;
      var t=(n.innerText||"").slice(0,400);
      if(n.querySelector(".ava")) head=n;
      else if(n.id==="pfShow") show=n;
      else if(n.id==="shareProfile"||(n.querySelector&&n.querySelector("#shareProfile"))) share=n;
      else if(t.indexOf("شريط الخبرة")>=0||t.indexOf("التقدّم للرتبة")>=0||t.indexOf("المستوى")>=0) prog.push(n);
      else stats.push(n);
    });
    if(!head) return;
    function sec(title,sub,nodes){
      var list=nodes.filter(Boolean);
      if(!list.length) return null;
      var s=document.createElement("section"); s.className="pfsection";
      s.innerHTML='<div class="pfsecHead"><b>'+title+'</b><i></i>'+(sub?'<span>'+sub+'</span>':'')+'</div>';
      list.forEach(function(n){ s.appendChild(n); });
      return s;
    }
    var a=sec("الهوية","الإطار والتأثير",[head]);
    var b=sec("المعروضات","سيارتك",[show]);
    var c=sec("التقدم","الخبرة والرتبة",prog);
    var d=sec("الإحصائيات","Rep والتذاكر والموسم",stats);
    view.innerHTML="";
    [a,b,c,d].forEach(function(s){ if(s) view.appendChild(s); });
    if(share){ view.appendChild(share); }
  }catch(_){}
}
function pfShowcase(data){
  const eq=(data&&data.equipped)||{};
  const car=eq.car, fx=eq.fx, frame=eq.frame, badge=eq.badge, bg=eq.bg;
  const min=(data&&data.min)||{};
  const ct=car?pfTier(car.tier):null;
  const _meId=String((S.me&&S.me.id)||"");
  const _isOwner=_meId && String((data&&data.id)||"")===_meId;
  const hero=car?`<div class="pfcase ${ct[2]}" style="min-height:150px;padding:10px 10px 0">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:2px 4px">
        <b style="font-size:12px">السيارة المعروضة</b>
        <span style="font-size:10.5px;color:${ct[1]}">${ct[0]}</span>
      </div>
      <div style="position:relative;height:120px;margin-top:2px;color:${ct[1]}">
        <div style="position:absolute;left:50%;bottom:6px;transform:translateX(-50%);width:86%;height:46px;border-radius:50%;background:radial-gradient(50% 60% at 50% 60%,rgba(255,255,255,.14),rgba(255,255,255,.03) 55%,transparent 78%)"></div>
        <span class="pfroad" style="left:4%;right:4%;bottom:14px"></span>
        <span class="pfshadow" style="width:74%;height:14px;bottom:8px"></span>
        <span class="pfcar" style="position:absolute;bottom:18px;left:50%;width:74%;max-width:300px;transform:translateX(-50%)">${pfCarSVG(car.id||car.name)}</span>
        <span class="pfcar" style="position:absolute;bottom:2px;left:50%;width:74%;max-width:300px;transform:translateX(-50%) scaleY(-1);opacity:.16;filter:blur(.6px)">${pfCarSVG(car.id||car.name)}</span>
      </div>
      <div style="text-align:center;padding:6px 0 8px"><b style="font-size:14px">${esc(car.name)}</b></div>
    </div>`:(_isOwner?`<a href="#/shopd" class="pfcase" style="min-height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-decoration:none;color:inherit;border-style:dashed;border-color:rgba(255,255,255,.14)"><span style="font-size:24px;color:var(--muted)">+</span><span style="font-size:12.5px;color:var(--muted);margin-top:6px">اختر سيارتك</span>${min.car?`<span style="font-size:11px;color:var(--gold);margin-top:4px">من ${fmt(min.car)} دايموند</span>`:""}</a>`:"");
  const slotCards=[(fx?pfCase("fx",fx,"تأثير",min.fx):""),(frame?pfCase("frame",frame,"إطار",min.frame):"")].filter(Boolean).join("");
  const badgesHtml=pfBadgeStrip((data&&data.badges&&data.badges.length)?data.badges:(badge?[badge]:[]));
  // ما نعرض صناديق فاضية: القطع المخفية ما تترك أثر
  if(!hero && !slotCards && !badgesHtml) return "";
  return `<section class="card pad fade" id="pfShow" style="margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
      <b style="font-size:13px">المعروضات</b>
      <span style="font-size:11px;color:var(--muted)">${fmt((data&&data.collection)||0)} قطعة في المجموعة</span>
      ${badgesHtml}
    </div>
    ${hero||""}
    ${slotCards?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">${slotCards}</div>`:""}
  </section>`;
}
function pfPreloadCar(carId){
  try{
    if(!carId) return;
    const src=pfCarSrc(carId);
    if(!src||!/\.webp/.test(src)) return;
    if(document.querySelector('link[data-pfpre]')) return;
    const l=document.createElement("link");
    l.rel="preload"; l.as="image"; l.href=src; l.setAttribute("data-pfpre","1");
    document.head.appendChild(l);
  }catch(_){}
}
async function loadShowcase(id){
  try{
    const r=await fetch(API+"/api/profile?id="+encodeURIComponent(id));
    const d=await r.json();
    try{ pfPreloadCar(d&&d.equipped&&d.equipped.car&&(d.equipped.car.id||d.equipped.car.name)); }catch(_){}
    const el=document.getElementById("pfShowSlot");
    if(el) el.innerHTML=pfShowcase(d||{});
    try{ pfIntro(d||{}); }catch(e){}
    try{ pfApplyBg((d&&d.equipped&&d.equipped.bg)||null); }catch(e){}
    try{ pfApplyFrame((d&&d.equipped&&d.equipped.frame)||null); }catch(e){}
    try{ pfApplyFx((d&&d.equipped&&d.equipped.fx)||null); }catch(e){}
    try{ pfHeaderBadges(d&&d.badges); }catch(e){}
    try{ setTimeout(pfOrganize,600); }catch(e){}
    try{ var fr=(d&&d.equipped&&d.equipped.frame)||null; if(fr){ var t=pfTier(fr.tier); var av=document.querySelector("#view .ava"); if(av){  } } var nd=document.getElementById("pfShow"); var hs=document.getElementById("view"); if(nd&&hs&&hs.lastElementChild!==nd) hs.appendChild(nd); }catch(e){}
    try{
      const fr=(d&&d.equipped&&d.equipped.frame)||null;
      if(fr){ const t=pfTier(fr.tier); const av=document.querySelector("#view .ava"); if(av){  } }
      const node=document.getElementById("pfShow"); const host=document.getElementById("view"); if(node&&host) host.appendChild(node); /* shareMove */ try{ var sb=document.getElementById("shareProfile"); if(sb){ var wrap=sb.closest(".tk-actions")||sb; node.parentNode.appendChild(wrap); } }catch(_){ }
    }catch(_){}

  }catch(_){}
}
function viewProfile(){
  const p=S.profile;
  if(!p) return `<div class="card pad" style="margin-bottom:12px"><b style="font-size:13px">المعروضات</b><div style="font-size:11.5px;color:var(--muted);margin-top:6px">بيانات الحساب ما تحمّلت — نعرض المعروضات من السجل العام.</div></div><div id="pfShowSlot"></div><button class="btn btn-ghost" type="button" onclick="location.reload()">أعد المحاولة</button>`;
  const ti=tierOfRep(p.rep, S.tiers);
  const xp=p.xp||{};
  const nameStyle=p.cosmetics&&p.cosmetics.gradient?'background:linear-gradient(90deg,#00ff5e,#7dd3fc);-webkit-background-clip:text;background-clip:text;color:transparent':'';
  const badges=pfBadgeStrip((p.badges||[]).map(function(b){return {id:b.id,name:(b.name||b.ar||""),tier:(b.tier||"")};}));
  const ranks=p.ranks||{};
  const rankRow=(label,obj,unit)=>{
    if(!obj) return "";
    return `<div class="card stat"><div class="k">${esc(label)}</div><div class="v">#${obj.rank}</div><div class="s">${fmt(obj.value)} ${unit||""}</div></div>`;
  };
  const tk=p.tickets||{};
  const shareUrl=`${API_BASE}/u/${p.id}`;
  return `
  <div id="pfShowSlot"></div>
  <section class="card fade" style="padding:20px 18px;margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:14px">
      ${p.avatar?`<img class="ava" style="width:64px;height:64px" src="${esc(p.avatar)}" alt="" />`:`<div class="ava" style="width:64px;height:64px"></div>`}
      <div style="min-width:0;flex:1">
        <div style="font-weight:800;font-size:19px;${nameStyle}">${esc(p.name)}</div>
        <div id="pfNameBadges" style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">${badges||`<span class="tag muted">${t("pf_nobadge")}</span>`}</div>
        <div style="color:var(--muted);font-size:12.5px;direction:ltr;text-align:start;margin-top:6px">ID ${esc(p.id)}</div>
      </div>
    </div>
  </section>

  <div class="grid">
    <div class="card stat"><div class="k">${t("pf_level")}</div><div class="v">${fmt(xp.level||0)}</div><div class="s">${fmt(xp.total||0)} XP</div></div>
    <div class="card stat"><div class="k">${t("pf_rep")}</div><div class="v">${fmt(p.rep||0)}</div><div class="s">${ti.cur?esc(LANG==="en"?ti.cur.en:ti.cur.ar):t("pf_notier")}</div></div>
  </div>

  <section class="card pad fade" style="margin:12px 0">
    <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);margin-bottom:7px">
      <span>${t("pf_xpbar")}</span><span dir="ltr" style="unicode-bidi:isolate">${xp.max?"MAX":`${fmt(xp.total||0)} / ${fmt(xp.nextAt||0)}`}</span>
    </div>
    <div class="pbar"><i style="width:${xp.max?100:(xp.pct||0)}%"></i></div>
    <div style="margin-top:14px;display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);margin-bottom:7px">
      <span>${t("pf_tierbar")}</span><span dir="ltr" style="unicode-bidi:isolate">${ti.next?`${fmt(ti.have)} / ${fmt(ti.need)}`:"MAX"}</span>
    </div>
    <div class="pbar"><i style="width:${ti.pct}%"></i></div>
    ${ti.next?`<div class="hint" style="margin-top:9px">${t("pf_next")} <b>${esc(LANG==="en"?ti.next.en:ti.next.ar)}</b> — ${t("pf_left")} ${fmt(Math.max(0,(ti.to||0)-(p.rep||0)))}</div>`:""}
  </section>

  <div class="grid">
    ${rankRow(t("pf_rank_dia"),ranks.diamonds,"")}
    ${rankRow(t("pf_rank_rep"),ranks.rep,"")}
  </div>
  <div class="grid" style="margin-top:12px">
    ${rankRow(t("pf_rank_xp"),ranks.xp,"XP")}
    <div class="card stat"><div class="k">${t("pf_tickets")}</div><div class="v">${fmt(tk.count||0)}</div><div class="s">${tk.rating?`★ ${tk.rating} · ${fmt(tk.rated||0)} ${t("pf_rated")}`:t("pf_norat")}</div></div>
  </div>

  ${p.season?`<section class="card pad fade" style="margin-top:12px">
    <b style="font-size:13.5px">${t("pf_season")} #${p.season.n}</b>
    <p style="margin:8px 0 0;color:var(--muted);font-size:12.5px;line-height:1.9">${t("pf_season_rep")}: <b style="color:var(--neon)">${fmt(p.season.rep)}</b>${p.season.endsAt?` · ${t("pf_season_ends")} ${dateStr(p.season.endsAt)}`:""}</p>
  </section>`:""}

  <div class="tk-actions" style="margin-top:14px">
    <button class="btn" id="shareProfile" data-url="${esc(shareUrl)}">${t("pf_share")}</button>
  </div>`;
}

function viewRanks(){
  const tiers=S.tiers||TIERS_FALLBACK;
  const perks={
    trusted:[t("rk_p1a"),t("rk_p1b")],
    supporter:[t("rk_p2a"),t("rk_p2b")],
    ambassador:[t("rk_p3a"),t("rk_p3b")],
    legendary:[t("rk_p4a"),t("rk_p4b")]
  };
  const me=S.profile&&S.profile.rep!=null?S.profile.rep:(S.me&&S.me.rep)||0;
  const ti=tierOfRep(me,tiers);
  const rows=tiers.map((x,i)=>{
    const done=Number(me)>=Number(x.at);
    return `<section class="card pad fade" style="margin-bottom:10px;border-color:${done?x.color+'66':'var(--line)'}">
      <div style="display:flex;align-items:center;gap:10px">
        <span class="tag" style="border-color:${x.color}66;color:${x.color}">${esc(LANG==="en"?x.en:x.ar)}</span>
        <span style="color:var(--muted);font-size:12px">${fmt(x.at)} Rep</span>
        ${done?`<span style="margin-inline-start:auto;color:var(--neon);font-size:12px;font-weight:700">${t("rk_have")}</span>`:""}
      </div>
      <ul style="margin:9px 0 0;padding-inline-start:18px;color:var(--text);font-size:12.5px;line-height:1.95">
        ${(perks[x.key]||[]).map(p=>`<li>${esc(p)}</li>`).join("")}
      </ul>
    </section>`;
  }).join("");
  const bar=`<section class="card pad fade" style="margin-bottom:12px">
    <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);margin-bottom:7px">
      <span>${t("rk_progress")}</span><span dir="ltr" style="unicode-bidi:isolate">${ti.next?`${fmt(ti.have)} / ${fmt(ti.need)}`:"MAX"}</span>
    </div>
    <div class="pbar"><i style="width:${ti.pct}%"></i></div>
  </section>`;
  return `<div class="head"><div><h2>${t("rk_title")}</h2><p>${t("rk_sub")}</p></div></div>`+bar+rows;
}

async function xpBuy(itemId, btn){
  const old=btn?btn.textContent:"";
  if(btn){ btn.disabled=true; btn.textContent=t("buying"); }
  try{
    const payload={itemId,requestId:reqId()};
    if(S.protGuild) payload.guildId=S.protGuild;
    const ccx=(CPN.xp&&CPN.xp.code)||"";
    if(ccx) payload.couponCode=ccx;
    const r=await xpJob("xp_buy",payload);
    if(!r.ok){
      if(btn){ btn.disabled=false; btn.textContent=old; }
      const e=r.error;
      toast(e==="insufficient"?"رصيد XP ما يكفي":e==="bad_item"?"هذا العنصر مو من كتالوج XP":jobErrMsg(e),true);
      return;
    }
    const res=r.result||{};
    const cost=Number(res.cost!=null?res.cost:res.price);
    const listc=Number(res.listCost!=null?res.listCost:res.list_cost);
    const dsc=Number(res.discount)||0;
    let m=(("cost" in res)||("price" in res))&&cost===0?"تم الشراء · مجاني بالكوبون":("تم الشراء · "+fmt(cost>=0?cost:0)+" XP");
    if(dsc>0 && isFinite(listc) && listc>cost) m+=" (قبل الخصم "+fmt(listc)+")";
    m+=" · رصيدك الآن "+fmt(Number(res.balance!=null?res.balance:res.balanceAfter)||0)+" XP";
    if(res.replay) m+=" · طلب مكرر";
    toast(m);
    delete CPN.xp;
    $("modalWrap").classList.remove("on");
    await loadXpShop(); await loadShop();
    $("view").innerHTML=viewShop(); bindProgress();
  }catch(e){ toast(t("err_generic"),true); if(btn){ btn.disabled=false; btn.textContent=old; } }
}
function viewShop(){
  const xpS=S.xpShop||null;
  const shop=S.shopData||null;
  if(!shop && !xpS) return `<div class="list">${'<div class="skel" style="height:90px"></div>'.repeat(3)}</div>`;
  const srcItems=(xpS&&xpS.items&&xpS.items.length)?xpS.items:((shop&&shop.catalog)||[]);
  const bal=Number((xpS&&xpS.balance!=null)?xpS.balance:((shop&&shop.balance)||0));
  const diaBal=Number((S.me&&S.me.diamonds)||0);
  const owned=(xpS&&xpS.owned)||(shop&&shop.owned)||{};
  const now=Date.now();
  const couponPct=Number((shop&&shop.coupon)||0);
  const items=srcItems.map(it=>{
    const exp=Number(owned[it.id])||0;
    const isCoupon=it.kind==="coupon";
    const active=isCoupon?(couponPct>0):(exp>now);
    const premOnly=!!it.premium;
    const can=bal>=Number(it.cost)&&!premOnly;
    const state=isCoupon?(active?`<span style="color:var(--neon)">${t("sh_active")} · ${fmt(couponPct)}%</span>`:""):(active?`<span style="color:var(--neon)">${t("sh_active")} ${dateStr(exp)}</span>`:"");
    return `<section class="card pad fade" style="margin-bottom:10px">
      <div style="display:flex;align-items:center;gap:9px">
        <b style="font-size:13.5px">${esc(LANG==="en"?it.en:it.ar)}</b>
        ${premOnly?`<span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span>`:""}
        <span class="tag" style="margin-inline-start:auto">${fmt(it.cost)} ${curUnit(it)}</span>
      </div>
      <div style="color:var(--muted);font-size:12px;margin-top:6px">${it.days?`${t("sh_days")} ${fmt(it.days)}`:t("sh_once")}${state?` · ${state}`:""}</div>
      <div class="tk-actions" style="margin-top:9px">
        <button class="btn ${active?"":"btn-primary"}" data-buy-xp="${esc(it.id)}" ${active||!can?"disabled":""} style="width:auto;padding:9px 16px">${active?t("sh_active"):(premOnly?"بريميوم فقط":(can?t("sh_buy"):t("sh_need")))}</button>
      </div>
    </section>`;
  }).join("");
  const mineList=Object.entries(owned).filter(([,v])=>Number(v)>now).map(([k,v])=>{
    const it=srcItems.find(x=>x.id===k);
    return `<div class="card row" style="margin-bottom:8px"><div class="rname">${esc(it?(LANG==="en"?it.en:it.ar):k)}</div><div class="rsub">${dateStr(Number(v))}</div></div>`;
  });
  if(couponPct>0) mineList.unshift(`<div class="card row" style="margin-bottom:8px"><div class="rname">${t("sh_coupon_item")}</div><div class="rsub">${fmt(couponPct)}%</div></div>`);
  const mine=mineList.join("");
  return `<div class="head"><div><h2>${t("sh_title")}</h2><p>${t("sh_sub")}</p></div></div>
  <section class="card pad fade" style="margin-bottom:12px">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span style="color:var(--muted);font-size:12.5px">${t("sh_balance")}</span>
      <b style="font-size:18px;color:var(--neon)">${fmt(bal)} XP</b>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
      <span style="color:var(--muted);font-size:12.5px">${t("balance")}</span>
      <b style="font-size:18px;color:var(--gold)"><span class="diamond"></span>${fmt(diaBal)}</b>
    </div>
    ${shop&&shop.coupon?`<div class="hint" style="margin-top:8px;color:var(--gold)">${t("sh_coupon")} ${fmt(shop.coupon)}%</div>`:""}
    ${(shop&&shop.logged)?"":`<div class="hint" style="margin-top:8px">${t("sh_login")}</div>`}

  </section>
  ${items}
  <div class="head" style="margin-top:16px"><div><h2>${t("sh_mine")}</h2></div></div>
  ${mine||`<div class="card empty">${t("sh_none")}</div>`}`;
}

async function loadAnalytics(days){
  S.anDays=days||S.anDays||7;
  const r=await featJob("analytics_overview",{days:S.anDays});
  if(r.ok&&r.result) S.anData=r.result;
  S.anErr=r.ok?null:(r.error||"err");
  return S.anData;
}
function anRows(src,keys){
  for(const k of keys){ if(Array.isArray(src&&src[k])) return src[k]; }
  return [];
}
function anBars(rows,labelKeys,valKeys){
  const rowsArr=rows.slice(0,12);
  const val=r=>{ for(const k of valKeys){ if(r&&r[k]!=null&&!isNaN(Number(r[k]))) return Number(r[k]); } return 0; };
  const lab=r=>{ for(const k of labelKeys){ if(r&&r[k]!=null&&String(r[k]).trim()!=="") return String(r[k]); } return "-"; };
  const max=Math.max(1,...rowsArr.map(val));
  return rowsArr.map(r=>{
    const v=val(r), pct=Math.round(v/max*100);
    return `<div style="margin-top:9px"><div style="display:flex;justify-content:space-between;font-size:12px"><span>${esc(lab(r))}</span><b>${fmt(v)}</b></div><div style="height:8px;border-radius:6px;background:rgba(255,255,255,.06);margin-top:4px;overflow:hidden"><div style="height:100%;width:${pct}%;background:var(--neon);opacity:.75"></div></div></div>`;
  }).join("");
}
function viewAnalytics(){
  const isPrem=!!(S.me&&S.me.premium&&S.me.premium.active);
  const head=`<div class="head"><div><h2>التحليلات</h2><p>نمو الأعضاء، أنشط الساعات، وأكثر الأوامر — من بيانات السيرفر.</p></div></div>`;
  if(!token()) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px">${t("needs_login")}</p><a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a></div>`;
  if(!S.protGuild) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("pick_from_servers")}</p><a class="btn btn-primary" href="#/servers">${t("nav_servers")}</a></div>`;
  const lockB=`<span style="font-size:10.5px;font-weight:800;color:#ffd35c;border:1px solid rgba(255,211,92,.45);border-radius:20px;padding:2px 9px;display:inline-flex;align-items:center;gap:4px">${SVG.lock} بريميوم</span>`;
  const days=S.anDays||7;
  const chips=`<div class="tk-actions" style="margin:0 0 12px">${[7,30].map(d=>`<button class="btn ${d===days?"btn-primary":"btn-ghost"} sm" data-an-days="${d}" ${isPrem?"":"disabled"}>${d===7?"٧ أيام":"٣٠ يوم"}</button>`).join("")}</div>`;
  const d=S.anData||{};
  const members=Array.isArray(d.members)?d.members:[];
  const hours=Array.isArray(d.hours)?d.hours:[];
  const cmds=Array.isArray(d.commands)?d.commands:[];
  const growth=(d.growth==null)?null:(typeof d.growth==="object"?(d.growth.count!=null?d.growth.count:null):Number(d.growth));
  const totalMsgs=(d.totalMessages==null)?null:Number(d.totalMessages);
  const stats=`<section class="card pad" style="margin-bottom:12px">
    <div style="display:flex;gap:14px;flex-wrap:wrap">
      <div style="flex:1;min-width:120px"><div class="lbl">نمو الأعضاء</div><b style="font-size:20px;color:var(--neon)">${growth==null?"—":(growth>0?"+":"")+fmt(growth)}</b></div>
      <div style="flex:1;min-width:120px"><div class="lbl">الرسائل</div><b style="font-size:20px">${totalMsgs==null?"—":fmt(totalMsgs)}</b></div>
      <div style="flex:1;min-width:120px"><div class="lbl">آخر الأعضاء</div><b style="font-size:20px">${Array.isArray(d.latestMembers)?fmt(d.latestMembers.length):"—"}</b></div>
    </div>
  </section>`;
  const empty=msg=>`<div class="card empty" style="font-size:12px">${msg}</div>`;
  const pending=!S.anData?`<div class="card empty" style="font-size:12px">${S.anErr?"التحليلات لسا ما تفعلت في البوت — الأرقام تظهر أول ما يتحدث البوت. الفلاتر والبطاقات جاهزة.":"جاري التحميل…"}</div>`:"";
  const body=`
  <section class="card pad" style="margin-bottom:12px${isPrem?"":";border-color:rgba(255,211,92,.35)"}">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">نظرة عامة</b>${isPrem?"":lockB}</div>
    ${isPrem?"":`<div style="font-size:12px;color:var(--muted);margin-top:8px;line-height:1.9">التحليلات لأصحاب البريميوم فقط. تقدر تشوف الصفحة — بس الفلاتر والبيانات تتوقف لين تشترك.</div>`}
    <div style="margin-top:10px">${chips}</div>
    <div style="font-size:11.5px;color:var(--muted)">المدة: ${days===7?"آخر ٧ أيام":"آخر ٣٠ يوم"}</div>
  </section>
  ${pending}
  ${S.anData?stats:""}
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:13.5px">نمو الأعضاء</b>
    ${members.length?anBars(members,["date"],["count"]):empty("ما فيه بيانات نمو بعد.")}
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:13.5px">أنشط الساعات</b>
    ${hours.length?anBars(hours.map(x=>Object.assign({},x,{_l:String(x.hour).padStart(2,"0")+":00"})),["_l"],["count"]):empty("ما فيه بيانات ساعات بعد.")}
  </section>
  <section class="card pad" style="margin-bottom:12px">
    <b style="font-size:13.5px">أكثر الأوامر</b>
    ${cmds.length?anBars(cmds,["name"],["count"]):empty("ما فيه بيانات أوامر بعد.")}
  </section>`;
  return head+body;
}
function bindAnalytics(){
  document.querySelectorAll("[data-an-days]").forEach(b=>b.addEventListener("click", async ()=>{
    if(b.disabled) return;
    S.anDays=Number(b.dataset.anDays)||7;
    $("view").innerHTML=viewAnalytics(); bindAnalytics();
    await loadAnalytics(S.anDays);
    if(currentRoute==="analytics"){ $("view").innerHTML=viewAnalytics(); bindAnalytics(); }
  }));
}
async function loadCoupons(){
  if(!S.protGuild) return null;
  const myId=(S.me&&S.me.id)?String(S.me.id):"";
  const r=await featJob("coupon_list",{actorId:myId});
  if(r.ok&&r.result) S.coupons=r.result;
  S.cpErr=r.ok?null:(r.error||"err");
  return S.coupons;
}
function cpErrMsg(e){
  if(e==="bad_code") return "الكود قصير — ٣ أحرف على الأقل (A-Z 0-9 _ -)";
  if(e==="bad_value") return "قيمة الخصم غير صحيحة (أعلى نسبة ٩٠٪)";
  if(e==="forbidden") return "هذي الصفحة لمالك البوت فقط";
  if(e==="code_exists") return "الكود موجود من قبل";
  if(e==="not_found") return "الكوبون غير موجود";
  if(e==="save_failed") return "ما انحفظ الكوبون، جرّب مرة ثانية";
  if(e==="premium_required") return "هذي الميزة لأصحاب البريميوم فقط";
  if(e==="unknown_kind"||e==="bad_kind") return "البوت لسا ما فعّل الكوبونات — جرّب بعد دقايق";
  return e?("خطأ: "+e):t("err_generic");
}
function couponsPanelHTML(){
  const dis="";
  const items=(S.coupons&&Array.isArray(S.coupons.items))?S.coupons.items:[];
  const rows=items.map(c=>{
    const code=String(c.code||"");
    const val=c.type==="percent"?(fmt(Number(c.value)||0)+"%"):(fmt(Number(c.value)||0)+' <span class="diamond"></span>');
    const uses=(c.uses!=null)?("استخدامات "+fmt(Number(c.uses))):"";
    const used=(c.used!=null)?(" · مستخدم "+fmt(Number(c.used))):((c.remaining!=null)?(" · باقي "+fmt(Number(c.remaining))):"");
    const exp=c.expiresAt?dateStr(Number(c.expiresAt)):"بلا انتهاء";
    return `<div class="card row" style="margin-bottom:6px"><div class="rname" style="min-width:0"><b>${esc(code)}</b><div class="rsub">${val}${uses?" · "+uses:''}${used} · ${exp}</div></div><button class="btn btn-ghost sm" data-cp-del="${esc(code)}" ${dis}>حذف</button></div>`;
  }).join("")||`<div class="card empty" style="font-size:12px">${S.cpErr?cpErrMsg(S.cpErr):"ما فيه كوبونات بعد."}</div>`;
  return `
  <section class="card pad" style="margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:14px">إنشاء كوبون</b><span style="font-size:10.5px;font-weight:800;color:#7dd3fc;border:1px solid rgba(125,211,252,.4);border-radius:20px;padding:2px 9px">مالك البوت</span></div>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:flex-end">
      <div><div class="lbl">الكود</div><input class="inp" id="cpCode" maxlength="32" placeholder="PROMO10" style="max-width:150px" ${dis}></div>
      <div><div class="lbl">النوع</div><select class="inp" id="cpType" ${dis}><option value="percent">نسبة %</option><option value="amount">مبلغ دايموند</option></select></div>
      <div><div class="lbl">القيمة</div><input class="inp" id="cpValue" type="number" min="1" max="90" value="10" style="max-width:110px" ${dis}></div>
      <div><div class="lbl">عدد الاستخدامات</div><input class="inp" id="cpUses" type="number" min="1" value="1" style="max-width:120px" ${dis}></div>
      <div><div class="lbl">ينتهي في</div><input class="inp" id="cpExp" type="date" ${dis}></div>
      <button class="btn btn-primary sm" id="cpCreate" ${dis}>إنشاء</button>
    </div>
  </section>
  <section class="card pad">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><b style="font-size:13.5px">الكوبونات الحالية</b><span style="font-size:11.5px;color:var(--muted)">${fmt(items.length)} كوبون</span></div>
    <div style="margin-top:10px">${rows}</div>
  </section>`;
}
function viewCoupons(){
  const isOwner=!!(S.me&&S.me.is_admin);
  const head=`<div class="head"><div><h2>الكوبونات</h2><p>أكواد خصم للسيرفر — نسبة أو مبلغ دايموند.</p></div></div>`;
  if(!isOwner) return head+`<div class="card empty" style="text-align:center;font-size:12.5px">هذي الصفحة لمالك البوت فقط.</div>`;
  return head+couponsPanelHTML();
}

function bindCoupons(){
  const cb=$("cpCreate");
  if(cb) cb.addEventListener("click", async ()=>{
    if(cb.dataset.busy==="1") return;
    const code=(($("cpCode")||{}).value||"").trim().toUpperCase();
    const type=(($("cpType")||{}).value||"percent");
    const value=Math.max(1,Math.trunc(Number(($("cpValue")||{}).value)||0));
    if(type==="percent" && value>90){ toast("أعلى خصم نسبة ٩٠٪",true); return; }
    const uses=Math.max(1,Math.trunc(Number(($("cpUses")||{}).value)||1));
    const expStr=(($("cpExp")||{}).value||"");
    const expiresAt=expStr?new Date(expStr+"T23:59:59").getTime():0;
    if(code.length<3){ toast("الكود لازم ٣ أحرف على الأقل",true); return; }
    cb.dataset.busy="1"; cb.disabled=true;
    const myId=(S.me&&S.me.id)?String(S.me.id):"";
    const r=await featJob("coupon_create",{actorId:myId,code,type,value,uses,expiresAt});
    cb.dataset.busy=""; cb.disabled=false;
    if(!r.ok){ toast(cpErrMsg(r.error),true); return; }
    toast("انصنع الكوبون "+code);
    await loadCoupons();
    $("view").innerHTML=viewCoupons(); bindCoupons();
  });
  document.querySelectorAll("[data-cp-del]").forEach(b=>b.addEventListener("click", async ()=>{
    const code=b.getAttribute("data-cp-del"); if(!code) return;
    if(!confirm("حذف الكوبون "+code+"؟")) return;
    b.disabled=true;
    const myId=(S.me&&S.me.id)?String(S.me.id):"";
    const r=await featJob("coupon_delete",{actorId:myId,code});
    b.disabled=false;
    if(!r.ok){ toast(cpErrMsg(r.error),true); return; }
    toast("انحذف الكوبون");
    await loadCoupons();
    $("view").innerHTML=viewCoupons(); bindCoupons();
  }));
}
function viewTop(){
  const head=`<div class="head"><div><h2>${t("top_title")}</h2><p>${t("top_sub")}</p></div></div>`;
  const type=S.topType||"diamonds";
  const tabs=`<div class="top-tabs">${TOP_TYPES.map(k=>`<button type="button" data-toptype="${k}" class="${k===type?"on":""}">${t("top_tab_"+k)}</button>`).join("")}</div>`;
  const list=S.topCache&&S.topCache[type];
  if(!list) return head+tabs+`<div class="list">${'<div class="skel"></div>'.repeat(3)}</div>`;
  if(!list.length) return head+tabs+`<div class="card empty">${t("top_empty_"+type)}</div>`;
  const rows=list.map(r=>{
    const cls=r.rank===1?"gold":r.rank===2?"silver":r.rank===3?"bronze":"";
    const ava=r.avatar?`<img class="ava" src="${r.avatar}" alt="" />`:`<div class="ava"></div>`;
    const val=(r.value!=null?r.value:r.diamonds)||0;
    const unit=topUnit(type);
    const inner=`<div class="rank ${cls}">${r.rank}</div>${ava}
      <div class="rname">${r.partner?`<span class="pfem" title="شريك">${pfBadgeSVG("partner",14)}</span>`:""}<span class="${r.premium?"pfnm-gold":""}">${r.name}</span>${r.premium?`<span class="pfcrown" title="${t("premium_active")}"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 18h18M4 8l4 4 4-6 4 6 4-4v8H4z"/></svg></span>`:""}</div>
      <div class="rval">${type==="diamonds"?'<span class="diamond"></span>':""}${fmt(val)}${unit?" "+unit:""}</div>`;
    return r.id?`<a class="card row" href="#/u/${esc(r.id)}" style="text-decoration:none;color:inherit">${inner}</a>`:`<div class="card row">${inner}</div>`;
  }).join("");
  return head+tabs+`<div class="list">${rows}</div>`;
}
async function loadTop(type){
  S.topCache=S.topCache||{};
  if(S.topCache[type]) return;
  try{ const {data}=await api("/api/top?type="+encodeURIComponent(type)); S.topCache[type]=(data&&data.top)||[]; }
  catch(e){ S.topCache[type]=[]; }
}
function bindTop(){
  document.querySelectorAll("[data-toptype]").forEach(b=>b.addEventListener("click", async ()=>{
    S.topType=b.dataset.toptype;
    $("view").innerHTML=viewTop();
    await loadTop(S.topType);
    if(currentRoute==="top"){ $("view").innerHTML=viewTop(); bindTop(); }
  }));
}
function viewTransfers(){
  const head=`<div class="head"><div><h2>${t("tr_title")}</h2><p>${t("tr_sub")}</p></div></div>`;
  if(!S.transfers) return head+`<div class="list">${'<div class="skel"></div>'.repeat(3)}</div>`;
  if(!S.transfers.length) return head+`<div class="card empty">${t("tr_empty")}</div>`;
  const rows=S.transfers.map(x=>{
    const sent=x.kind==="sent";
    const ava=x.other&&x.other.avatar?`<img class="ava" src="${x.other.avatar}" alt="" />`:`<div class="ava"></div>`;
    return `<div class="card row">${ava}
      <div style="min-width:0;flex:1">
        <div class="rname">${sent?t("tr_sent"):t("tr_recv")} ${x.other?x.other.name:""}</div>
        <div class="rsub">${x.reason||""} · ${dateStr(x.ts)}</div>
      </div>
      <div class="rval ${sent?"out":"in"}">${sent?"−":"+"}${fmt(x.amount)}</div>
    </div>`;
  }).join("");
  return head+`<div class="list">${rows}</div>`;
}

/* ---------------- data ---------------- */
async function loadMe(force){
  if(S.me && !force) return S.me;
  try{
    const {ok,data}=await api("/api/me");
    if(ok) S.me=data;
  }catch(e){ S.me=null; }
  paintAuth();
  paintManage();
  paintPremiumLocks();
  if(!S._mePainted){
    S._mePainted=true;
    try{ if(currentRoute==="feat"||currentRoute==="shop"||currentRoute==="manage"||currentRoute==="mod") render(); }catch(_){}
  }
  return S.me;
}

async function loadGuilds(force){
  if(S.guilds && !force) return S.guilds;
  try{
    const {ok,data}=await api("/api/guilds");
    if(data && data.needs_login){ S.needsLogin=true; S.guilds=[]; return S.guilds; }
    if(ok){
      S.needsLogin=false; S.guilds=data.guilds||[];
      if(!S.protGuild || !S.guilds.some(g=>g.id===S.protGuild)){
        const pick=S.guilds.find(g=>g.has_bot&&(g.owner||g.admin)) || S.guilds.find(g=>g.has_bot) || null;
        if(pick) saveGuild(pick.id); else paintManage();
      } else paintManage();
    }
  }catch(e){ S.guilds=[]; }
  return S.guilds;
}

async function loadPublic(){
  try{ const {data}=await api("/api/public"); S.pub=data; }catch(e){ S.pub={stats:null,guilds:[],premium_count:0}; }
  return S.pub;
}


/* ---------------- premium page ---------------- */
let GIFTTARGET=null;

function viewPremium(){
  const me=S.me, prem=(me&&me.premium)||{}, plans=S.plans||[];
  const head=`<div class="head"><div><h2>${t("premium_title")}</h2><p>${t("premium_sub")}</p></div></div>`;
  const status=`
  <section class="card pad fade" style="margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
      <div>
        <div class="k" style="color:var(--muted);font-size:11.5px">${t("current")}</div>
        <div style="font-weight:800;font-size:16px;margin-top:4px" class="${prem.active?"ok":""}">
          ${prem.active?t("premium_active"):t("not_subscribed")}
        </div>
        ${prem.active?`<div style="color:var(--muted);font-size:11.5px;margin-top:4px">${t("until")} ${dateStr(prem.expires_at)}</div>`:""}
      </div>
      <div style="margin-inline-start:auto;text-align:end">
        <div class="k" style="color:var(--muted);font-size:11.5px">${t("your_balance")}</div>
        <div style="font-weight:800;font-size:20px;margin-top:4px"><span class="diamond"></span>${fmt(me?me.diamonds:0)}</div>
      </div>
    </div>
  </section>`;
  const couponPct=Number((S.shopData&&S.shopData.coupon)||0);
  const cards=plans.map(p=>{
    const best=p.id==="3m";
    const pp=couponPct>0?Math.max(1,Math.round(Number(p.price)*(100-couponPct)/100)):Number(p.price);
    return `<div class="card plan ${best?"best":""}" data-plan="${p.id}">
      ${best?`<span class="best-tag">${t("best")}</span>`:""}
      <div class="days">${p.days} ${t("days")}</div>
      <div class="price"><span class="diamond"></span>${fmt(pp)}</div>
      ${couponPct>0?`<div class="per" style="color:var(--gold)">${t("coupon_off").replace("{n}",couponPct)} <s style="opacity:.55">${fmt(p.price)}</s></div>`:""}
      <div class="per">${fmt(Math.round(pp/p.days))} ${t("per_day")}</div>
      ${p.saving>0?`<div class="save">${t("save").replace("{n}",p.saving)}</div>`:""}
    </div>`;
  }).join("");
  const gift=`
  <section class="card pad" style="margin-top:14px">
    <div style="font-weight:800;margin-bottom:6px">${t("gift_title")}</div>
    <div style="font-size:12px;color:var(--muted);margin-bottom:10px">${t("gift_warn")}</div>
    <div class="gift-row">
      <input id="giftId" type="text" inputmode="numeric" autocomplete="off" maxlength="20" placeholder="${t("gift_hint")}">
      <button class="btn btn-primary" id="giftSearch">${t("gift_search")}</button>
    </div>
    <div id="giftBox" style="margin-top:12px"></div>
  </section>`;
  return head+status+`<div class="plans">${cards}</div>`+gift;
}

async function doGiftSearch(){
  const box=$("giftBox"); const raw=($("giftId")&&$("giftId").value||"").trim();
  GIFTTARGET=null;
  if(!box) return;
  if(!/^[0-9]{17,20}$/.test(raw)){ box.innerHTML=`<div class="sub" style="color:var(--danger)">${t("gift_badid")}</div>`; return; }
  box.innerHTML=`<div class="skel" style="height:70px"></div>`;
  let d=null;
  try{ const r=await api("/api/lookup/"+raw); if(r.ok) d=r.data; }catch(_){}
  if(!d||!d.id){ box.innerHTML=`<div class="sub" style="color:var(--danger)">${t("gift_notfound")}</div>`; return; }
  GIFTTARGET=d;
  box.innerHTML=`
    <div class="gift-res">
      <img src="${d.avatar_url}" alt="">
      <div style="flex:1;min-width:0">
        <div style="font-weight:800">${d.display_name}</div>
        <div class="sub" style="font-size:12px">${d.id}</div>
      </div>
    </div>
    <div style="margin-top:10px;font-weight:700">${t("gift_q")}</div>
    <div class="actions" style="margin-top:8px">
      <button class="btn btn-ghost" id="giftCancel">${t("gift_cancel")}</button>
      <button class="btn btn-primary" id="giftConfirm">${t("gift_confirm")}</button>
    </div>`;
}

function showGiftPlans(){
  const box=$("giftBox"); if(!box||!GIFTTARGET) return;
  const plans=S.plans||[];
  box.innerHTML=`<div style="margin-top:10px;font-weight:700">${t("gift_pick")}</div>
    <div class="plans" style="margin-top:8px">${plans.map(p=>`
      <div class="card" style="display:flex;flex-direction:column;gap:6px">
        <b>${p.days} ${t("days")}</b>
        <div style="font-weight:800;color:var(--gold)">${fmt(p.price)}<span class="diamond"></span></div>
        <button class="btn gold-btn" data-gift-plan="${p.id}">${t("gift_for")} ${GIFTTARGET.display_name}</button>
      </div>`).join("")}</div>`;
}

async function openGiftConfirm(planId){
  const plans=S.plans||[]; const p=plans.find(x=>x.id===planId); const target=GIFTTARGET;
  if(!p||!target) return;
  const me=await loadMe(true); if(!me) return;
  if(!S.shopData){ try{ await loadShop(); }catch(_){} }
  const couponPct=Number((S.shopData&&S.shopData.coupon)||0);
  const price=couponPct>0?Math.max(1,Math.round(Number(p.price)*(100-couponPct)/100)):Number(p.price);
  const after=Number(me.diamonds)-price;
  const enough=after>=0;
  const expiry=Date.now()+p.days*86400000;
  $("modal").innerHTML=`
    <h3>${t("gift_final")}</h3>
    <div class="sub">${t("confirm_sub")}</div>
    <div class="kv"><span>${t("gift_for")}</span><b>${target.display_name} (${target.id})</b></div>
    <div class="kv"><span>${t("c_plan")}</span><b>${p.days} ${t("days")}</b></div>
    <div class="kv"><span>${t("c_price")}</span><b>${fmt(price)}<span class="diamond"></span></b></div>
    ${couponPct>0?`<div class="kv"><span style="color:var(--gold)">${t("c_coupon")} ${couponPct}%</span><b style="color:var(--gold)">−${fmt(Number(p.price)-price)}<span class="diamond"></span></b></div>`:""}
    <div class="kv"><span>${t("c_after")}</span><b id="giftAfter" class="${enough?"":"bad"}">${fmt(after)}<span class="diamond"></span></b></div>
    <div class="kv" id="giftInsuf" style="${enough?"display:none":""}"><span style="color:var(--danger)">${t("insufficient")}</span><b></b></div>
    <div id="cpnPrice_gift"></div>
    <div id="cpnbox_gift">${cpnBlockHTML("gift")}</div>
    <div style="font-size:11px;color:var(--muted);margin-top:6px">السعر النهائي يحسبه البوت — لو الكود ينطبق يظهر لك في النتيجة.</div>
    <div class="actions">
      <button class="btn btn-ghost" data-close>${t("cancel")}</button>
      <button class="btn btn-primary" id="giftBuyBtn" ${enough?"":"disabled"}>${t("confirm")}</button>
    </div>`;
  $("modalWrap").classList.add("on");
  mountCpn($("modal"),"gift","premium",{planId:p.id,amount:Number(p.price)},()=>{
    const el=$("cpnPrice_gift"); const st=CPN.gift;
    if(el) el.innerHTML=(st&&st.code&&!st.unverified&&st.price!=null&&st.listPrice!=null)?`<div class="kv"><span>قبل الخصم</span><b>${fmt(st.listPrice)}<span class="diamond"></span></b></div><div class="kv"><span>بعد الخصم</span><b style="color:var(--gold)">${fmt(st.price)}<span class="diamond"></span></b></div>`:"";
    const eff=(st&&st.code&&!st.unverified&&st.price!=null)?Number(st.price):Number(price);
    const afterNow=Number(me.diamonds)-eff;
    const af=$("giftAfter"); if(af){ af.className=afterNow>=0?"":"bad"; af.innerHTML=fmt(afterNow)+'<span class="diamond"></span>'; }
    const ins=$("giftInsuf"); if(ins) ins.style.display=afterNow>=0?"none":"";
    const gb=$("giftBuyBtn"); if(gb) gb.disabled=afterNow<0;
  });
function buyErrMsg(e){
  const x=String(e||"");
  if(x==="insufficient") return "رصيدك ما يكفي لهذي الباقة.";
  if(x==="expired") return "الكوبون منتهي — الشراء يكمل بالسعر الأصلي.";
  if(x==="exhausted"||x==="already_used") return "الكوبون مستخدم من قبل — الشراء يكمل بالسعر الأصلي.";
  if(x==="not_found") return "الكوبون غير موجود — الشراء يكمل بالسعر الأصلي.";
  if(x==="bad_plan") return "الباقة غير معروفة للبوت.";
  if(x==="timeout") return "البوت تأخر في الرد — جرّب بعد شوي.";
  if(x==="not_available") return "المنتج مو متوفر.";
  return "ما صار الشراء: "+(x||"خطأ غير معروف");
}
function giftErrMsg(e){
  if(e==="insufficient") return "رصيدك ما يكفي لهذي الباقة";
  if(e==="same_user") return "ما تقدر تهدي نفسك — استخدم الشراء العادي";
  if(e==="bad_plan") return "الباقة غير صحيحة";
  if(e==="bad_user") return "الحساب غير صحيح";
  if(e==="grant_failed") return "ما تم الإهداء وانرجع المبلغ — جرّب مرة ثانية";
  if(e==="not_found") return "كود الخصم غير موجود";
  if(e==="expired") return "كود الخصم منتهي";
  if(e==="exhausted") return "كود الخصم خلصت استخداماته";
  if(e==="already_used") return "استخدمت هذا الكود من قبل";
  if(e==="wrong_guild") return "الكود ما يخص هذا السيرفر";
  if(e==="premium_required") return "هذي الميزة لأصحاب البريميوم فقط";
  if(e==="unknown_kind"||e==="bad_kind") return "البوت لسا ما فعّل الإهداء — جرّب بعد دقايق";
  return e?("خطأ: "+e):t("err_generic");
}
  const btn=$("giftBuyBtn");
  btn.addEventListener("click", async ()=>{
    if(btn.disabled) return;
    const myId=(S.me&&S.me.id)?String(S.me.id):"";
    const isGift=String(target.id)!==myId;
    btn.disabled=true; btn.textContent=t("buying");
    try{
      if(isGift){
        const cc=(CPN.gift&&CPN.gift.code)||"";
        const payload={toUserId:String(target.id),planId:p.id,requestId:reqId()};
        if(cc) payload.couponCode=cc;
        const r=await xpJob("gift_premium",payload);
        if(!r.ok){ btn.disabled=false; btn.textContent=t("confirm"); toast(giftErrMsg(r.error),true); return; }
        const res=r.result||{};
        $("modalWrap").classList.remove("on");
        const price=Number(res.price)||0, disc=Number(res.discount)||0;
        let msg=price===0?"تم الإهداء · مجاني بالكوبون":("تم الإهداء · "+fmt(price)+" دايموند");
        if(disc>0 && price>0) msg+=" (خصم "+fmt(disc)+")";
        msg+=" · رصيدك الآن "+fmt(Number(res.balanceAfter)||0);
        if(res.expiresAt) msg+=" · ينتهي "+dateStr(Number(res.expiresAt));
        if(res.replay) msg+=" · طلب مكرر، ما انخصم شي";
        toast(msg);
        await loadMe(true); render();
        return;
      }
      const {data}=await api("/api/premium/buy",{method:"POST",body:JSON.stringify({plan:p.id,target_id:target.id,request_id:reqId()})});
      if(data.error==="insufficient"){ toast(t("insufficient"),true); btn.disabled=false; btn.textContent=t("confirm"); return; }
      if(data.error){ toast(t("err_generic"),true); btn.disabled=false; btn.textContent=t("confirm"); return; }
      toast(t("pending"));
      const started=Date.now();
      const timer=setInterval(async()=>{
        try{
          const {data:st}=await api("/api/premium/state");
          if(st && !st.pending && Number(st.last_purchase&&st.last_purchase.created_at)>started-8000){
            clearInterval(timer); $("modalWrap").classList.remove("on");
            const paid=Number(buyInfo.price), lst=Number(buyInfo.listPrice), dsc=Number(buyInfo.discount)||0;
            let m=t("bought");
            if(isFinite(paid)&&paid>=0) m+=" · "+fmt(paid)+(paid===0?" (مجاني بالكوبون)":" دايموند");
            if(dsc>0 && isFinite(lst) && lst>paid) m+=" (قبل الخصم "+fmt(lst)+")";
            toast(m);
            if(buyInfo.couponCode){
              try{ await api("/api/premium/coupon-redeem",{method:"POST",body:JSON.stringify({code:buyInfo.couponCode})}); }catch(_){}
            }
            await loadMe(true); render(); return;
          }
          if(Date.now()-started>30000){ clearInterval(timer); toast(t("err_generic"),true); }
        }catch(_){}
      },1500);
    }catch(err){ toast(t("err_generic"),true); btn.disabled=false; btn.textContent=t("confirm"); }
  });
}

async function loadPlans(){
  if(S.plans) return S.plans;
  try{ const {data}=await api("/api/premium/plans"); S.plans=data.plans||[]; }catch(e){ S.plans=[]; }
  return S.plans;
}

/* ---------------- router ---------------- */
let currentRoute="home";
/* ---------------- tickets ---------------- */
const T_STATUS={open:"tickets_status_open",claimed:"tickets_status_claimed",closed:"tickets_status_closed"};
function tBadge(x){
  const st=(x&&x.status)||"open";
  return `<span class="tk-badge ${esc(st)}">${t(T_STATUS[st]||"tickets_status_open")}</span>`;
}
function tPrio(p){
  const cls=p==="urgent"?"urgent":(p==="high"?"high":(p==="low"?"low":""));
  return `<span class="tk-badge ${cls}">${t("prio_"+(p||"normal"))}</span>`;
}
async function loadTicketsConfig(){
  try{ const {ok,data}=await api("/api/tickets/config"); if(ok&&data) S.tcfg=data; }catch(e){}
  if(!S.tcfg) S.tcfg={types:[],maxOpen:3,cooldownSec:0,is_staff:false,has_guild:false};
}
async function loadMyTickets(){
  try{ const {ok,data}=await api("/api/tickets/mine"); if(ok) S.tickets=data.tickets||[]; }catch(e){ S.tickets=S.tickets||[]; }
}
async function loadTicket(id){
  const prev=S.ticket;
  S.ticket=null;
  let lastErr="";
  for(let attempt=0;attempt<2;attempt++){
    try{
      const {ok,status,data}=await api("/api/tickets/one?id="+encodeURIComponent(id));
      if(ok&&data){ S.ticket=data; S.ticketLoadErr=""; return S.ticket; }
      lastErr=(data&&data.error)||("http_"+status);
      if(status===404||status===403) break; // ما فيه فايدة من التكرار
    }catch(e){ lastErr="network"; }
    await new Promise(r=>setTimeout(r,600));
  }
  S.ticketLoadErr=lastErr;
  S.ticket=prev&&prev.ticket&&String(prev.ticket.id)===String(id)?prev:null;
  return S.ticket;
}
async function loadAdminTickets(){
  const gid=S.protGuild||"";
  S.tkDenied=false; S.tkDenyReason="";
  if(S._tkPrefGid!==gid){ S._tkPrefGid=gid; tkPrefLoad(); }
  try{ await ensureGuilds(); }catch(_){}
  if(S.protGuild && Array.isArray(S.guilds) && S.guilds.length && !S.guilds.some(g=>String(g.id)===String(S.protGuild))){
    S.protGuild=""; try{ localStorage.removeItem(GUILD_KEY); }catch(_){}
    S.tkStaleGuild=true;
  }
  if(!gid){ S.tkAdmin=[]; S.tkStats={}; return; }
  const st=S.tkFilter||"";
  const q=S.tkQuery||"";
  try{
    const {ok,data}=await api("/api/admin/tickets?guild="+encodeURIComponent(gid)+"&status="+encodeURIComponent(st)+"&q="+encodeURIComponent(q));
    if(ok&&data){ S.tkAdmin=data.tickets||[]; S.tkStats=data.stats||{}; }
    else { S.tkAdmin=[]; S.tkStats={}; S.tkDenied=true; S.tkDenyReason=(data&&data.reason)||("http_"+(data&&data.status||"")); }
    if(!S.tkDenied){
      try{ const r=await api("/api/admin/ticket-panel?guild="+encodeURIComponent(gid)); if(r.ok&&r.data&&r.data.panel) S.tkPanel=r.data.panel; else if(r.data&&r.data.reason) S.tkDenyReason=r.data.reason; }catch(_){}
      await loadTkAssets(gid);
      if(S.tkAssetsState==="error"){
        const dg=await tkDiagFetch(gid);
        S.tkDiagHtml=dg?tkDiagHtml(dg):"";
        if(dg&&dg.gate&&dg.gate.reason) S.tkDenyReason=S.tkDenyReason||dg.gate.reason;
      } else { S.tkDiagHtml=""; }
      try{ const tp=await api("/api/admin/ticket-staff-top?guild="+encodeURIComponent(gid)); if(tp.ok&&tp.data) S.tkTopStaff=tp.data; }catch(_){}
    }
  }catch(e){ S.tkAdmin=[]; S.tkStats={}; S.tkDenied=true; }
  try{ paintManage(); }catch(_){}
}
async function loadTkAssets(gid){
  if(!gid){ S.tkAssets=null; return null; }
  S.tkAssetsState="loading"; S.tkAssetsErr="";
  try{
    const r=await api("/api/admin/guild-assets?guildId="+encodeURIComponent(gid));
    if(r.ok&&r.data){ S.tkAssets=r.data; S.tkAssetsFor=String(gid); S.tkAssetsState="ok"; try{ if(String(location.hash||"").indexOf("#/admin/tickets")===0 && typeof viewAdminTickets==="function"){ const _v=document.getElementById("view"); if(_v){ _v.innerHTML=viewAdminTickets(); if(typeof bindAdminTickets==="function") bindAdminTickets(); } } }catch(_){} return S.tkAssets; }
    S.tkAssets=null; S.tkAssetsState="error"; S.tkAssetsErr=(r.data&&r.data.reason)||(r.data&&r.data.error)||"unknown";
  }catch(e){ S.tkAssets=null; S.tkAssetsState="error"; S.tkAssetsErr="network"; }
  return null;
}
async function loadAdminTicketConfig(){
  try{
    const gq=S.protGuild?("?guild="+encodeURIComponent(S.protGuild)):"";
    const {ok,data}=await api("/api/admin/ticket-config"+gq);
    if(ok&&data&&data.config){
      S.tkCfgFull=data.config;
      const gid=S.protGuild||"";
      if(gid && !S.tkAssets){ await loadTkAssets(gid); }
      return data.config;
    }
  }catch(e){}
  S.tkCfgFull={types:[]};
  return S.tkCfgFull;
}
function viewTickets(){
  const head=`<div class="head"><div><h2>${t("tickets_title")}</h2><p>${t("tickets_sub")}</p></div><span class="count">${fmt((S.tickets||[]).length)}</span></div>`;
  if(!S.me) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("needs_login")}</p><a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a></div>`;
  const list=S.tickets||[];
  const btn=`<p style="color:var(--muted);font-size:12px;margin:10px 0 0">${t("tickets_open_from_discord")}</p>`;
  if(!list.length) return head+`<div class="card empty">${t("tickets_empty")}</div>`+btn;
  const rows=list.map(x=>`<a class="card fade" href="#/tickets/${esc(x.id)}" style="display:block;text-decoration:none;color:inherit;margin-bottom:10px">
    <div class="tk-row">
      <div style="min-width:0">
        <div class="tk-t">#${esc(String(x.local_num!=null?x.local_num:x.num))} · ${esc(x.title)}</div>
        <div class="tk-m">${esc(x.type_name)} · ${dateStr(x.updated_at)}${x.claimed_by?` · ${t("tickets_claimed_by")}: ${esc(x.claimed_by)}`:""}${x.unread_user?` · <b style="color:var(--neon)">${fmt(x.unread_user)} ${t("tickets_new_msgs")}</b>`:""}</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${tBadge(x)}${tPrio(x.priority)}</div>
    </div></a>`).join("");
  return head+rows+btn;
}
function viewTicketNew(){
  const head=`<div class="head"><div><h2>${t("tickets_new")}</h2><p>${t("tickets_new_sub")}</p></div></div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  if(!S.tcfg) return head+'<div class="list"><div class="skel" style="height:220px"></div></div>';
  if(!S.tcfg.has_guild && !S.protGuild) return head+`<div class="card empty" style="text-align:center">
    <p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("tickets_pick_server")}</p>
    <a class="btn btn-primary" href="#/servers">${t("nav_servers")}</a></div>`;
  const types=S.tcfg.types||[];
  if(!types.length) return head+`<div class="card empty">${t("tickets_no_types")}</div>`;
  const sel=S.tkType||types[0].id;
  const type=types.find(x=>x.id===sel)||types[0];
  const qs=(type.questions||[]).map((q,i)=>{
    const id="tkq"+i;
    if(q.kind==="select"&&(q.options||[]).length){
      return `<div class="tk-q"><label class="lbl">${esc(q.q)}${q.required===false?"":' <span style="color:var(--danger)">*</span>'}</label>
        <select class="inp" id="${id}" data-q="${esc(q.q)}">${(q.options||[]).map(o=>`<option value="${esc(o)}">${esc(o)}</option>`).join("")}</select></div>`;
    }
    return `<div class="tk-q"><label class="lbl">${esc(q.q)}${q.required===false?"":' <span style="color:var(--danger)">*</span>'}</label>
      <input class="inp" id="${id}" data-q="${esc(q.q)}" autocomplete="off" /></div>`;
  }).join("");
  return head+`
  <section class="card pad fade">
    <b style="font-size:15px">${t("tickets_type")}</b>
    <div class="tk-type" id="tkTypes">${types.map(x=>`<button type="button" data-type="${esc(x.id)}" class="${x.id===type.id?"on":""}">${esc(LANG==="ar"?x.name:(x.nameEn||x.name))}</button>`).join("")}</div>
    ${qs}
    <label class="lbl" style="margin-top:14px">${t("tickets_title_f")}</label>
    <input class="inp" id="tkTitle" autocomplete="off" maxlength="120" />
    <label class="lbl">${t("tickets_desc")}</label>
    <textarea class="inp" id="tkDesc" rows="6" maxlength="2000" placeholder="${esc(t("tickets_desc_ph"))}"></textarea>
    <div class="tk-actions">
      <button class="btn btn-primary" id="tkSend">${t("tickets_send")}</button>
      <a class="btn btn-ghost" href="#/tickets">${t("cancel")}</a>
    </div>
    <p style="color:var(--muted);font-size:12px;margin:12px 0 0">${tf("tickets_limits",{n:S.tcfg.maxOpen||3,c:S.tcfg.cooldownSec||0})}</p>
  </section>`;
}
function tkMsg(x){
  if(x.side==="note") return `<div class="tk-msg staff" style="border-color:#8a6d1f;background:rgba(255,211,92,.08)"><div class="tk-who" style="color:#ffd35c">ملاحظة داخلية · ${esc(x.authorName||"")}</div>${esc(x.body)}</div>`;
  const side=x.side==="staff"?"staff":(x.side==="discord"?"discord":(x.side==="system"?"system":"user"));
  if(side==="system") return `<div class="tk-msg system">${esc(x.body)}</div>`;
  return `<div class="tk-msg ${side}"><div class="tk-who">${esc(x.authorName||"")}${side==="discord"?' · Discord':""}</div>${esc(x.body)}</div>`;
}
function tkPrefKey(){ return "tkflt:"+(S.protGuild||"all"); }
function tkPrefLoad(){
  try{
    const j=JSON.parse(localStorage.getItem(tkPrefKey())||"{}");
    S.tkFilter=j.status||""; S.tkTypeFilter=j.type||""; S.tkOwnerFilter=j.owner||"";
    S.tkQuery=j.q||""; S.tkSort=j.sort||"activity"; S.tkGroup=j.group||"status";
  }catch(_){ S.tkSort=S.tkSort||"activity"; S.tkGroup=S.tkGroup||"status"; }
}
function tkPrefSave(){
  try{ localStorage.setItem(tkPrefKey(), JSON.stringify({status:S.tkFilter||"",type:S.tkTypeFilter||"",owner:S.tkOwnerFilter||"",q:S.tkQuery||"",sort:S.tkSort||"activity",group:S.tkGroup||"status"})); }catch(_){}
}
function tkTypeEmoji(id){
  const ty=((S.tkCfgFull&&S.tkCfgFull.types)||(S.tkCfg&&S.tkCfg.types)||[]).find(x=>String(x.id)===String(id));
  return (ty&&ty.emoji)||"";
}
function tkTypeTags(id){
  const ty=((S.tkCfgFull&&S.tkCfgFull.types)||(S.tkCfg&&S.tkCfg.types)||[]).find(x=>String(x.id)===String(id));
  return (ty&&ty.tags)||[];
}
function tkSortList(list){
  const s=S.tkSort||"activity";
  const pr={urgent:0,high:1,normal:2,low:3};
  return list.slice().sort((a,b)=>{
    if(s==="oldest") return Number(a.created_at||0)-Number(b.created_at||0);
    if(s==="priority") return (pr[a.priority]!=null?pr[a.priority]:9)-(pr[b.priority]!=null?pr[b.priority]:9) || Number(b.updated_at||0)-Number(a.updated_at||0);
    return Number(b.updated_at||0)-Number(a.updated_at||0);
  });
}
function tkGroups(list){
  const g=S.tkGroup||"status";
  if(g==="none") return [{label:"", items:list}];
  if(g==="type"){
    const map={};
    list.forEach(x=>{ const k=x.type_name||"—"; (map[k]=map[k]||[]).push(x); });
    return Object.keys(map).map(k=>({label:k, items:map[k]}));
  }
  const order=[["open",t("tickets_status_open")],["claimed",t("tickets_status_claimed")],["closed",t("tickets_status_closed")]];
  return order.map(([k,lab])=>({label:lab, items:list.filter(x=>x.status===k)})).filter(g=>g.items.length);
}
function tkCounts(all){
  const c={all:0,open:0,claimed:0,closed:0};
  (all||[]).forEach(x=>{ if(!x||x.deleted) return; c.all++; if(c[x.status]!=null) c[x.status]++; });
  return c;
}
function tkFiltered(all){
  const st=S.tkFilter||"";
  const ty=S.tkTypeFilter||"";
  const ow=S.tkOwnerFilter||"";
  const q=(S.tkQuery||"").trim().toLowerCase();
  const list=(all||[]).filter(x=>x&&!x.deleted)
    .filter(x=>!st||x.status===st)
    .filter(x=>!ty||x.type_id===ty)
    .filter(x=>!ow||String(x.claimed_by||"")===ow)
    .filter(x=>!S.tkTag||(tkTypeTags(x.type_id)||[]).includes(S.tkTag))
    .filter(x=>!q||(String(x.title||"")+" "+String(x.num||"")+" "+String(x.local_num||"")+" "+String(x.owner_name||"")).toLowerCase().includes(q));
  return tkSortList(list);
}
function tkItem(x){
  const active=(S.ticket&&S.ticket.ticket&&S.ticket.ticket.id===x.id)?' style="border-color:var(--neon);background:rgba(0,255,94,.06)"':'';
  const num=Number(x.local_num||x.num||0)||0;
  const emo=tkTypeEmoji(x.type_id);
  const lastTxt=x.updated_at?dateStr(x.updated_at):"";
  return `<a class="card fade" href="#/${S.inboxAdmin?"admin/":""}tickets/${esc(x.id)}"${active} data-tkid="${esc(x.id)}" style="display:block;text-decoration:none;color:inherit;margin-bottom:8px">
    <div style="padding:11px 13px">
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start">
        <div style="min-width:0;flex:1">
          <div class="tk-t" style="font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><span style="color:var(--neon)">#${esc(num)}</span> · ${esc(x.title)}</div>
          <div class="tk-m" style="margin-top:4px;display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center">
            <span>${emo?esc(emo)+" ":""}${esc(x.type_name||"")}</span>
            ${(tkTypeTags(x.type_id)||[]).map(g=>`<span style="font-size:10px;padding:1px 7px;border-radius:99px;border:1px solid var(--line);color:var(--muted)">${esc(g)}</span>`).join("")}
            ${S.inboxAdmin?`<span>👤 ${esc(x.owner_name||"")}</span>`:""}
            ${x.claimed_by?`<span>🛡 ${esc(x.claimed_by)}</span>`:`<span style="color:#ffb3b3">بدون مسؤول</span>`}
            <span>💬 ${fmt(Number(x.msgs)||0)}</span>
            <span>${esc(lastTxt)}</span>
          </div>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end;max-width:45%">${tBadge(x)}${tPrio(x.priority)}${x.unread_user?`<span class="tk-badge open">${fmt(x.unread_user)}</span>`:""}</div>
      </div>
    </div></a>`;
}
function viewInbox(admin,bare){
  S.inboxAdmin=!!admin;
  const all=admin?(S.tkAdmin||[]):(S.tickets||[]);
  const counts=tkCounts(all);
  const list=tkFiltered(all);
  const head=bare?"":`<div class="head"><div><h2>${admin?t("tickets_admin"):t("tickets_title")}</h2><p>${admin?t("tickets_admin_sub"):t("tickets_sub")}</p></div><span class="count">${fmt(counts.all)}</span></div>`;
  if(!S.me) return head+`<div class="card empty">${t("needs_login")}</div>`;
  const chips=`<div class="tk-type" id="tkFilters">${["","open","claimed","closed"].map(st=>`<button type="button" data-st="${st}" class="${(S.tkFilter||"")===st?"on":""}">${st?t(T_STATUS[st]):t("tickets_all_status")} <span style="opacity:.7">${fmt(st?counts[st]:counts.all)}</span></button>`).join("")}</div>`;
  const typeSel=`<select class="inp" id="tkTypeFilter" style="margin:10px 0 0"><option value="">${t("tickets_all_types")}</option>${((S.tkCfg&&S.tkCfg.types)||[]).map(ty=>`<option value="${esc(ty.id)}" ${S.tkTypeFilter===ty.id?"selected":""}>${esc(ty.name)}</option>`).join("")}</select>`;
  const owners=[...new Set((all||[]).filter(x=>x&&x.claimed_by).map(x=>x.claimed_by))];
  const ownerSel=`<select class="inp" id="tkOwnerFilter" style="margin:10px 0 0"><option value="">كل المسؤولين</option>${owners.map(o=>`<option value="${esc(o)}" ${S.tkOwnerFilter===o?"selected":""}>${esc(o)}</option>`).join("")}</select>`;
  const allTags=[...new Set(((S.tkCfgFull&&S.tkCfgFull.types)||(S.tkCfg&&S.tkCfg.types)||[]).flatMap(t=>t.tags||[]))];
  const tagSel=allTags.length?`<select class="inp" id="tkTagFilter" style="margin:10px 0 0"><option value="">كل الوسوم</option>${allTags.map(g=>`<option value="${esc(g)}" ${S.tkTag===g?"selected":""}>${esc(g)}</option>`).join("")}</select>`:"";
  const sortSel=`<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
    <select class="inp" id="tkSort" style="margin:0;flex:1;min-width:130px">
      <option value="activity" ${(S.tkSort||"activity")==="activity"?"selected":""}>الأحدث نشاطًا</option>
      <option value="oldest" ${S.tkSort==="oldest"?"selected":""}>الأقدم أولًا</option>
      <option value="priority" ${S.tkSort==="priority"?"selected":""}>الأولوية</option>
    </select>
    <select class="inp" id="tkGroup" style="margin:0;flex:1;min-width:130px">
      <option value="status" ${(S.tkGroup||"status")==="status"?"selected":""}>تجميع: الحالة</option>
      <option value="type" ${S.tkGroup==="type"?"selected":""}>تجميع: النوع</option>
      <option value="none" ${S.tkGroup==="none"?"selected":""}>بدون تجميع</option>
    </select>
  </div>`;
  const search=`<div style="display:flex;gap:8px;margin-top:10px"><input class="inp" id="tkSearch" placeholder="${esc(t("tickets_search"))}" value="${esc(S.tkQuery||"")}" style="margin:0" /><button class="btn btn-ghost sm" id="tkSearchBtn">${t("tickets_search")}</button></div>`;
  const groups=tkGroups(list);
  const groupedHTML=groups.length?groups.map(g=>`<div style="margin-bottom:12px">
      ${g.label?`<div style="display:flex;justify-content:space-between;align-items:center;margin:0 2px 6px"><b style="font-size:12.5px;color:var(--muted)">${esc(g.label)}</b><span style="font-size:11px;color:var(--muted)">${fmt(g.items.length)}</span></div>`:""}
      ${g.items.map(tkItem).join("")}
    </div>`).join(""):`<div class="card empty">${t("tickets_empty")}</div>`;
  const left=`<div class="tk-col"><section class="card pad fade" style="margin-bottom:10px">${chips}${typeSel}${ownerSel}${tagSel}${sortSel}${search}</section><div class="tk-list">${groupedHTML}</div></div>`;
  const fmtDur=(ms)=>{ if(ms==null) return "—"; const m=Math.round(ms/60000); if(m<60) return m+"د"; const h=Math.floor(m/60); return h+"س "+(m%60)+"د"; };
  const st=admin?(S.tkStats||{}):{};
  const statsRow=admin?`<div class="land-stats" style="margin-bottom:10px">
    <div class="card"><b>${fmt(st.total||0)}</b><span>${t("tk_stat_total")}</span></div>
    <div class="card"><b>${fmtDur(st.avg_reply_ms)}</b><span>${t("tk_stat_reply")}</span></div>
    <div class="card"><b>${fmtDur(st.avg_close_ms)}</b><span>${t("tk_stat_close")}</span></div>
    <div class="card"><b>${st.avg_rating!=null?st.avg_rating:"—"}</b><span>${t("tk_stat_rating")}</span></div>
  </div>`:"";
  const pane=`<div class="tk-col tk-pane">${S.ticket?viewTicket(true):`<div class="card empty" style="min-height:240px;display:flex;align-items:center;justify-content:center">${t("tickets_pick_one")}</div>`}</div>`;
  return head+statsRow+`<div class="tk-inbox">${left}${pane}</div>`;
}
function viewTicket(bare){
  const head=bare?"":`<div class="head"><div><h2>${t("tickets_title")}</h2><p>${t("tickets_sub")}</p></div><a class="btn btn-ghost sm" href="#/tickets">${t("tickets_back")}</a></div>`;
  if(!S.ticket) return head+'<div class="list"><div class="skel" style="height:220px"></div></div>';
  const d=S.ticket, x=d.ticket;
  const descBlock=x.desc?`<div style="margin-top:10px"><div class="lbl" style="margin-bottom:4px">وصف التذكرة</div><div style="background:#0e141b;border:1px solid var(--line);border-radius:10px;padding:10px;font-size:12.5px;color:#e6e9ef;white-space:pre-wrap">${esc(x.desc)}</div></div>`:"";
  const answers=(x.answers||[]).map(a=>`<div class="kv"><span>${esc(a.q)}</span><b style="font-weight:600">${esc(a.a||"—")}</b></div>`).join("");
  const thread=(x.transcript||[]).map(tkMsg).join("");
  const closed=x.status==="closed";
  const canReply=!closed;
  const actions=[];
  const canClaim=(d.can_claim!==false);
  const claimRoleNames=(d.claim_roles||[]).map(r=>r.name).filter(Boolean);
  const claimBlockTxt=canClaim?"":("الاستلام متاح فقط لرتب: "+(claimRoleNames.length?claimRoleNames.join("، "):"فريق الدعم"));
  if(d.is_staff && !closed){
    if(!canClaim){
      actions.push(`<button class="btn btn-ghost sm" disabled title="${esc(claimBlockTxt)}" style="opacity:.5;cursor:not-allowed">${t("tickets_claim")}</button>`);
    } else if(!x.claimed_by) actions.push(`<button class="btn btn-primary sm" data-tk="claim">${t("tickets_claim")}</button>`);
    else actions.push(`<button class="btn btn-ghost sm" data-tk="unclaim">${t("tickets_unclaim")}</button>`);
    actions.push(`<select class="inp" id="tkPrio" style="max-width:150px;margin:0">${["low","normal","high","urgent"].map(p=>`<option value="${p}" ${x.priority===p?"selected":""}>${t("prio_"+p)}</option>`).join("")}</select>`);
    actions.push(`<button class="btn btn-ghost sm" data-tk="priority">${t("tickets_set_prio")}</button>`);
    actions.push(`<input class="inp" id="tkAssignId" placeholder="آيدي عضو الفريق للإسناد" style="max-width:190px;margin:0" inputmode="numeric" ${canClaim?"":"disabled"} /><button class="btn btn-ghost sm" data-tk="assign" ${canClaim?"":"disabled"} title="${esc(claimBlockTxt)}" style="${canClaim?"":"opacity:.5;cursor:not-allowed"}">إسناد</button>`);
  }
  if(!closed){
    if(d.is_owner&&!d.is_staff) actions.push(`<button class="btn btn-ghost sm" data-tk="close_request">طلب إغلاق التذكرة</button>`);
    if(d.is_owner||d.is_staff) actions.push(`<button class="btn btn-ghost sm" data-tk="close" style="border-color:rgba(255,93,93,.35);color:#ff9b9b">${t("tickets_close")}</button>`);
  } else {
    if(d.is_owner||d.is_staff) actions.push(`<button class="btn btn-primary sm" data-tk="reopen">${t("tickets_reopen")}</button>`);
  }
  if(d.is_staff && S.me && S.me.is_admin) actions.push(`<button class="btn btn-ghost sm" data-tk="delete" style="border-color:rgba(255,93,93,.35);color:#ff9b9b">${t("tickets_delete")}</button>`);
  const rating=(closed && d.is_owner) ? `<section class="card pad fade" style="margin-top:12px">
      <b style="font-size:14px">${t("tickets_rate")}</b>
      ${x.rating_full?`<p style="color:var(--gold);font-size:13px;margin:8px 0 0">${fmt(x.rating_full.stars)}/5 ${x.rating_full.comment?" · "+esc(x.rating_full.comment):""}</p>`:
      `<div class="tk-stars" id="tkStars" style="margin-top:10px">${[1,2,3,4,5].map(n=>`<button type="button" data-star="${n}">${SVG.star_big}</button>`).join("")}</div>
       <input class="inp" id="tkRateComment" placeholder="${esc(t("tickets_comment"))}" style="margin-top:10px" />
       <div class="tk-actions"><button class="btn btn-primary sm" id="tkRateSend">${t("tickets_rate_send")}</button></div>`}
    </section>` : "";
  const quick=(d.quick_replies||[]).map((q,i)=>`<button type="button" class="mini" data-quick="${i}" title="استُخدم ${fmt(Number(q.uses)||0)} مرة">${esc(q.label)} <span style="opacity:.6">${fmt(Number(q.uses)||0)}</span></button>`).join("");
  const quickBar=quick?`<input class="inp" id="quickSearch" placeholder="ابحث في الردود الجاهزة" style="margin-bottom:8px" /><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px" id="quickWrap">${quick}</div>`:"";
  return head+`
  <section class="card pad fade">
    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
      <div><div style="font-weight:800;font-size:16px">#${esc(Number(x.local_num||x.num)||0)} · ${esc(x.title)}</div>
      <div style="color:var(--muted);font-size:12px;margin-top:6px">${esc(x.type_name)} · ${dateStr(x.created_at)}${x.channel_name?` · القناة: #${esc(x.channel_name)}`:""}${x.claimed_by?` · استلمها: ${esc(x.claimed_by)}`:` · لم تُستلم بعد`}${claimRoleNames.length?` · رتب الاستلام: ${esc(claimRoleNames.join("، "))}`:""}${x.claimed_by?` · ${t("tickets_claimed_by")}: ${esc(x.claimed_by)}`:""}${x.channel?"":` · <span style="color:var(--gold)">${t("tickets_no_channel")}</span>`}</div></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">${tBadge(x)}${tPrio(x.priority)}</div>
    </div>
    ${x.desc?`<div style="margin-top:12px;font-size:13.5px;line-height:1.9;white-space:pre-wrap">${esc(x.desc)}</div>`:""}
    ${descBlock}
    ${answers?`<div style="margin-top:12px">${answers}</div>`:""}
    ${closed&&x.close_reason?`<p style="color:var(--gold);font-size:12.5px;margin:12px 0 0">${t("tickets_close_reason")}: ${esc(x.close_reason)}</p>`:""}
  </section>
  <section class="card pad fade" style="margin-top:12px">
    <div class="tk-thread">${thread||`<div class="sub">${t("tickets_no_msgs")}</div>`}</div>
    ${canReply?`<div style="margin-top:14px">
      ${quickBar}
      <textarea class="inp" id="tkReply" rows="3" placeholder="${esc(t("tickets_reply_ph"))}"></textarea>
      ${d.is_staff?`<label style="display:flex;gap:8px;align-items:center;font-size:12px;color:#ffd35c;margin-top:8px"><input type="checkbox" id="tkNote" /> ملاحظة داخلية للفريق فقط (ما يشوفها العضو)</label>`:""}
      <div class="tk-actions"><button class="btn btn-primary sm" id="tkReplySend">${t("tickets_reply")}</button></div>
    </div>`:`<p style="color:var(--muted);font-size:12.5px;margin:14px 0 0">${t("tickets_closed_note")}</p>`}
    <div class="tk-actions">${actions.join("")}${x.has_transcript?`<a class="btn btn-ghost sm" href="#/tickets/${esc(x.id)}/transcript">${t("tickets_view_transcript")}</a>`:""}<button class="btn btn-ghost sm" id="tkHtmlBtn">تنزيل الأرشيف (HTML)</button></div>
  </section>
  ${rating}`;
}
function viewTranscript(){
  const head=`<div class="head"><div><h2>${t("tickets_transcript")}</h2><p>${t("tickets_transcript_sub")}</p></div><a class="btn btn-ghost sm" href="#/tickets/${S.ticket?esc(S.ticket.ticket.id):""}">${t("tickets_back")}</a></div>`;
  if(!S.transcript) return head+'<div class="list"><div class="skel" style="height:260px"></div></div>';
  const d=S.transcript;
  return head+`<section class="card pad fade">
    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px">
      <div><div style="font-weight:800;font-size:15px">#${esc(Number(d.local_num||d.num)||0)} · ${esc(d.title)}</div>
      <div style="color:var(--muted);font-size:12px;margin-top:5px">${esc(d.type_name||"")} · ${esc(d.owner_name||"")} · ${dateStr(d.created_at)}${d.closed_at?" · "+t("tickets_status_closed"):""}</div></div>
    </div>
    <pre class="tk-trans">${esc(d.text||"")}</pre>
  </section>`;
}
function tkOpts(items, cur, emptyLabel){
  const none=`<option value="">${esc(emptyLabel||"—")}</option>`;
  return none+(items||[]).map(x=>`<option value="${esc(x.id)}" ${String(cur||"")===String(x.id)?"selected":""}>${esc(x.name)}</option>`).join("");
}
/* قائمة منسدلة مخصصة (بديل select الأصلي) */
function ddText(sel){
  const opts=[...sel.options];
  if(sel.multiple){
    const n=[...sel.selectedOptions].length;
    return n?("محدد: "+n):"لم تحدد شيئًا";
  }
  const cur=opts.find(o=>o.value===sel.value);
  return cur?cur.textContent:"اختر…";
}
function ddEnhance(sel){
  if(!sel||sel.dataset.dd||sel.type==="hidden") return;
  sel.dataset.dd="1";
  sel.style.display="none";
  const wrap=document.createElement("div");
  wrap.style.position="relative";
  const btn=document.createElement("button");
  btn.type="button";
  btn.className="inp";
  btn.style.cssText="width:100%;text-align:start;display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;margin:0;transition:border-color .15s,box-shadow .15s";
  btn.onfocus=()=>{ btn.style.borderColor="var(--neon)"; btn.style.boxShadow="0 0 0 3px rgba(0,255,94,.12)"; };
  const lbl=document.createElement("span"); lbl.style.cssText="overflow:hidden;text-overflow:ellipsis;white-space:nowrap";
  const car=document.createElement("span"); car.textContent="▾"; car.style.cssText="color:var(--muted);font-size:11px";
  btn.appendChild(lbl); btn.appendChild(car);
  const panel=document.createElement("div");
  panel.style.cssText="display:none;position:absolute;z-index:60;inset-inline-start:0;inset-inline-end:0;top:calc(100% + 6px);background:#0b1117;border:1px solid rgba(0,255,94,.35);border-radius:14px;padding:8px;box-shadow:0 18px 40px rgba(0,0,0,.65);max-height:260px;overflow:auto;font-family:inherit";
  const search=document.createElement("input");
  search.className="inp"; search.placeholder="بحث…";
  search.style.cssText="margin:0 0 6px;font-size:12px;padding:8px 10px";
  const list=document.createElement("div");
  const paint=()=>{
    lbl.textContent=ddText(sel);
    const q=(search.value||"").trim().toLowerCase();
    list.innerHTML="";
    [...sel.options].forEach(o=>{
      if(q&&!o.textContent.toLowerCase().includes(q)) return;
      const row=document.createElement("button");
      row.type="button";
      const isOn=sel.multiple?o.selected:(o.value===sel.value);
      row.style.cssText="display:flex;align-items:center;gap:8px;width:100%;text-align:start;border:1px solid "+(isOn?"rgba(0,255,94,.45)":"transparent")+";background:"+(isOn?"rgba(0,255,94,.10)":"none")+";color:"+(isOn?"var(--neon)":"#e6e9ef")+";font-family:inherit;font-size:12.5px;padding:9px 10px;border-radius:10px;cursor:pointer";
      row.onmouseenter=()=>{ if(!isOn) row.style.background="rgba(255,255,255,.05)"; };
      row.onmouseleave=()=>{ if(!isOn) row.style.background="none"; };
      if(sel.multiple){
        const cb=document.createElement("input"); cb.type="checkbox"; cb.checked=o.selected; cb.style.cssText="pointer-events:none";
        row.appendChild(cb);
      } else if(o.value===sel.value){
        const tick=document.createElement("span"); tick.innerHTML=SVG.check; tick.style.cssText="color:var(--neon)";
        row.appendChild(tick);
      }
      const tx=document.createElement("span"); tx.textContent=o.textContent||"—"; tx.style.flex="1";
      row.appendChild(tx);
      row.onclick=(e)=>{
        e.preventDefault(); e.stopPropagation();
        if(sel.multiple){ o.selected=!o.selected; paint(); sel.dispatchEvent(new Event("change",{bubbles:true})); }
        else { sel.value=o.value; paint(); close(); sel.dispatchEvent(new Event("change",{bubbles:true})); }
      };
      list.appendChild(row);
    });
  };
  const close=()=>{ panel.style.display="none"; btn.style.borderColor="var(--line)"; btn.style.boxShadow="none"; car.style.color="var(--muted)"; document.removeEventListener("click", onDoc, true); };
  const onDoc=(e)=>{ if(!wrap.contains(e.target)) close(); };
  btn.onclick=(e)=>{
    e.preventDefault(); e.stopPropagation();
    const open=panel.style.display==="none";
    if(open){ panel.style.display="block"; btn.style.borderColor="var(--neon)"; btn.style.boxShadow="0 0 0 3px rgba(0,255,94,.12)"; car.style.color="var(--neon)"; paint(); setTimeout(()=>document.addEventListener("click",onDoc,true),0); search.focus(); }
    else close();
  };
  search.addEventListener("input",paint);
  if(sel.options.length>8) panel.appendChild(search);
  panel.appendChild(list);
  wrap.appendChild(btn); wrap.appendChild(panel);
  sel.parentNode.insertBefore(wrap, sel.nextSibling);
  paint();
}
function ddEnhanceAll(root){
  (root||document).querySelectorAll("select").forEach(sel=>{ if(sel.closest(".dd-wrap")) return; ddEnhance(sel); });
}
function tkAssets(){ return S.tkAssets||{categories:[],channels:[],roles:[]}; }
function tkPanelDef(){
  return S.tkPanel || {mode:"buttons",title:"تذاكر الدعم",description:"اختر نوع التذكرة من الأسفل، وسنفتح لك تذكرة خاصة في هذا السيرفر.",channelId:null,welcome:{on:true,text:"أهلًا {user} 👋\nشكرًا لفتحك تذكرة {type} في {server}.\nفريق الدعم بيوصلك بأسرع وقت. رقم تذكرتك: #{number}"},pingRoles:{on:true,roleIds:[]},types:[{id:"support",name:"دعم عام",emoji:"🎫",description:"استفسار أو مشكلة عامة",order:1,categoryId:null,staffRoleIds:[],enabled:true}]};
}
function tkPanelPreview(){
  const p=tkPanelDef();
  const types=(p.types||[]).filter(x=>x.enabled!==false).sort((a,b)=>(a.order||0)-(b.order||0));
  const idn=p.identity||{};
  const accent=idn.color!=null?"#"+Number(idn.color).toString(16).padStart(6,"0"):"#5865f2";
  const head=`<div style="background:#313338;border-radius:10px;padding:14px;border:1px solid #1e1f22;border-inline-start:4px solid ${accent}">
    <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><span style="width:26px;height:26px;border-radius:50%;background:#5865f2;display:inline-block"></span><b style="color:#fff;font-size:13px">PromoBot <span style="background:#5865f2;color:#fff;font-size:9px;padding:1px 4px;border-radius:3px;vertical-align:middle">APP</span></b></div>
    <div style="color:#f2f3f5;font-weight:700;font-size:15px;margin-bottom:6px">${esc(p.title||"")}</div>
    <div style="color:#dbdee1;font-size:12.5px;line-height:1.8;white-space:pre-wrap;margin-bottom:12px">${esc(p.description||"")}</div>`;
  const body = p.mode==="select"
    ? `<div style="background:#2b2d31;border:1px solid #1e1f22;border-radius:8px;padding:10px 12px;color:#b5bac1;font-size:12.5px">اختر نوع التذكرة… ▾</div>
       <div style="margin-top:8px;display:grid;gap:4px">${types.map(t=>`<div style="color:#dbdee1;font-size:12px"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/></svg> <b>${esc(t.name)}</b>${t.description?` <span style="color:#949ba4">— ${esc(t.description)}</span>`:""}</div>`).join("")}</div>`
    : `<div style="display:flex;flex-wrap:wrap;gap:8px">${types.map((t,i)=>`<span style="background:${i===0?"#5865f2":"#4e5058"};color:#fff;border-radius:4px;padding:7px 12px;font-size:12.5px"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/></svg> ${esc(t.name)}</span>`).join("")}</div>`;
  const welcome = p.welcome && p.welcome.on
    ? `<div style="margin-top:14px;background:#313338;border-radius:10px;padding:12px;border:1px solid #1e1f22">
         <div style="color:#f2f3f5;font-size:12.5px;white-space:pre-wrap;line-height:1.9">${esc(String(p.welcome.text||"").replace("{user}","@العضو").replace("{server}","PromoBot").replace("{type}","دعم عام").replace("{number}","12"))}</div>
         ${p.pingRoles&&p.pingRoles.on?`<div style="margin-top:8px;color:#5865f2;font-size:12px">@فريق الدعم</div>`:""}
       </div>`
    : "";
  const foot=(idn.footer||idn.imageUrl)?`<div style="margin-top:10px;background:#313338;border-radius:10px;padding:10px 12px;border:1px solid #1e1f22">${idn.imageUrl?`<div style="height:60px;border-radius:6px;background:#1e1f22;background-image:url('${esc(idn.imageUrl)}');background-size:cover;background-position:center;margin-bottom:8px"></div>`:""}${idn.footer?`<div style="color:#949ba4;font-size:11px">${esc(idn.footer)}</div>`:""}</div>`:"";
  return head+body+`</div>`+welcome+foot;
}
function viewTkStaffTop(){
  const d=S.tkTopStaff||{top:[],me:null,total:0};
  if(!S.protGuild) return "";
  const me=d.me;
  const rows=(d.top||[]).map((x,i)=>`<div class="card" style="display:flex;align-items:center;gap:10px;padding:9px 11px;margin-bottom:6px;${i===0?"border-color:rgba(255,211,92,.5);background:rgba(255,211,92,.06)":""}">
    <b style="width:22px;color:${i===0?"#ffd35c":"var(--muted)"};font-size:12px">${i+1}</b>
    ${x.avatar?`<img src="${esc(x.avatar)}" alt="" style="width:26px;height:26px;border-radius:50%;object-fit:cover" />`:`<span style="width:26px;height:26px;border-radius:50%;background:#1c2430;display:inline-block"></span>`}
    <button type="button" class="mini" data-staff-filter="${esc(x.name||x.user_id)}" style="flex:1;text-align:start;background:none;border:0;color:inherit;font-size:12.5px;cursor:pointer">${esc(x.name||x.user_id)}</button>
    <span style="font-size:11.5px;color:var(--neon)">${fmt(x.points)} نقطة</span>
    <span style="font-size:11px;color:var(--muted)">${fmt(x.claims)} تذكرة</span>
  </div>`).join("");
  return `<section class="card pad fade" style="margin-top:14px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <b style="font-size:14px">توب ستاف (${fmt(d.total||0)} عضو)</b>
      ${me?`<span style="font-size:11.5px;color:var(--muted)">نقاطك: <b style="color:var(--neon)">${fmt(me.points)}</b> · ترتيبك #${fmt(me.rank)}</span>`:""}
    </div>
    <div style="margin-top:10px">${rows||`<div class="sub" style="font-size:12px">ما فيه نقاط مسجّلة بعد لهذا السيرفر.</div>`}</div>
  </section>`;
}
function viewTkPanel(){
  const p=tkPanelDef();
  const chs=((tkAssets().channels)||[]).filter(c=>c.type==null||[0,5,15].includes(Number(c.type)));
  const roles=(tkAssets().roles)||[];
  const modeBtn=(v,label)=>`<button type="button" class="btn ${p.mode===v?"btn-primary":"btn-ghost"} sm" data-tp-mode="${v}">${label}</button>`;
  const typeRows=(p.types||[]).map((t,i)=>`<div class="card pad" style="margin-bottom:8px" data-tp-type="${i}">
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end">
      <div style="width:70px"><label class="lbl">إيموجي</label><input class="inp" data-tp-f="emoji" value="${esc(t.emoji||"")}" maxlength="8" style="margin:0" /></div>
      <div style="flex:2;min-width:150px"><label class="lbl">الاسم</label><input class="inp" data-tp-f="name" value="${esc(t.name||"")}" maxlength="80" style="margin:0" /></div>
      <div style="width:90px"><label class="lbl">الترتيب</label><input class="inp" data-tp-f="order" type="number" min="1" value="${Number(t.order)||i+1}" style="margin:0" /></div>
      <div style="flex:2;min-width:160px"><label class="lbl">الفئة (category)</label><select class="inp" data-tp-f="categoryId" style="margin:0">${tkOpts(tkAssets().categories,t.categoryId,"— بدون —")}</select></div>
      <button type="button" class="btn btn-ghost sm" data-tp-del="${i}" style="border-color:rgba(255,93,93,.35);color:#ff9b9b">حذف</button>
    </div>
    <label class="lbl" style="margin-top:8px">الوصف (يظهر في القائمة المنسدلة / تحت اللوحة)</label>
    <input class="inp" data-tp-f="description" value="${esc(t.description||"")}" maxlength="120" />
    <label class="lbl">رتب الدعم لهذا النوع (متعددة)</label>
    <select class="inp" data-tp-f="staffRoleIds" multiple size="3">${roles.map(r=>`<option value="${esc(r.id)}" ${(t.staffRoleIds||[]).includes(String(r.id))?"selected":""}>${esc(r.name)}</option>`).join("")}</select>
    <label class="lbl">وسوم النوع (افصل بفاصلة)</label>
    <input class="inp" data-tp-f="tags" value="${esc((t.tags||[]).join(", "))}" placeholder="مثال: دفع, شكوى" maxlength="300" />
    ${(t.tags&&t.tags.length)?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${t.tags.map(g=>`<span style="font-size:11px;padding:3px 8px;border-radius:99px;border:1px solid var(--line);color:var(--muted)">${esc(g)}</span>`).join("")}</div>`:""}
    <label class="lbl" style="margin-top:10px">أسئلة هذا النوع</label>
    <div data-tp-qwrap="${i}">
      ${(t.questions||[]).map((q,qi)=>{
        const kind=(q&&q.kind)||"text"; const opts=(q&&Array.isArray(q.options))?q.options.join(", "):"";
        return `<div data-tp-q="${i}-${qi}" style="border:1px solid var(--line);border-radius:10px;padding:8px;margin-bottom:6px">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <input class="inp" data-tpq-f="q" value="${esc((q&&q.q)||"")}" placeholder="نص السؤال" maxlength="160" style="flex:2;min-width:140px;margin:0" />
            <select class="inp" data-tpq-f="kind" style="width:120px;margin:0">${[["text","نص"],["paragraph","فقرة"],["select","قائمة"],["checkbox","موافقة"]].map(([v,n])=>`<option value="${v}" ${kind===v?"selected":""}>${n}</option>`).join("")}</select>
            <label style="display:flex;gap:6px;align-items:center;font-size:11.5px;color:var(--muted)"><input type="checkbox" data-tpq-f="required" ${(q&&q.required)===false?"":"checked"} /> مطلوب</label>
            <button type="button" class="btn btn-ghost sm" data-tpq-del="${i}-${qi}" style="border-color:rgba(255,93,93,.35);color:#ff9b9b;padding:4px 8px">×</button>
          </div>
          <input class="inp" data-tpq-f="options" value="${esc(opts)}" placeholder="خيارات القائمة (افصل بفاصلة) — تظهر فقط لنوع قائمة" style="margin-top:6px;display:${kind==="select"?"block":"none"}" />
        </div>`;
      }).join("")}
    </div>
    <button type="button" class="btn btn-ghost sm" data-tpq-add="${i}">+ سؤال</button>
  </div>`).join("");
  return `<section class="card pad fade" style="margin-top:18px">
    <b style="font-size:15px">لوحة التذاكر (هذا السيرفر فقط)</b>
    <div class="sub" style="margin:6px 0 12px;font-size:11.5px">شكل لوحة الفتح، ورسالة الترحيب، واستدعاء الرتب، وأنواع التذاكر. الحفظ لا يمسح أي حقل ما عدّلته.</div>
    <label class="lbl">شكل اللوحة</label>
    <div class="tk-actions" style="margin-bottom:10px">${modeBtn("buttons","أزرار")}${modeBtn("select","قائمة منسدلة")}</div>
    <label class="lbl">عنوان اللوحة</label><input class="inp" id="tpTitle" value="${esc(p.title||"")}" maxlength="100" />
    <label class="lbl">وصف اللوحة</label><textarea class="inp" id="tpDesc" rows="2" maxlength="500">${esc(p.description||"")}</textarea>
    ${(!chs.length&&!roles.length)?`<div style="font-size:11.5px;color:#ffb3b3;margin-bottom:6px">قوائم السيرفر ما وصلت (رتب/قنوات).${S.tkAssetsState==="error"?` سبب الرفض: ${esc(S.tkAssetsErr||"غير معروف")}.`:""}${S.tkDenyReason?` (${esc(S.tkDenyReason)})`:""}</div>${S.tkDiagHtml?`<div style="font-size:11.5px;background:#0b1117;border:1px solid var(--line);border-radius:10px;padding:9px;margin-bottom:6px;color:#c9d4e2">${S.tkDiagHtml}</div>`:""}`:""}
    <label class="lbl">قناة نشر اللوحة</label><select class="inp" id="tpChannel">${tkOpts(chs,p.channelId,"— بدون —")}</select>
    <label class="lbl">قناة الأرشيف (HTML عند الإغلاق)</label><select class="inp" id="tpArchive">${tkOpts(chs,(p.settings&&p.settings.archiveChannelId)||"","— بدون — (يستخدم قناة اللوق)")}</select>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <label style="display:flex;gap:8px;align-items:center;font-size:12.5px"><input type="checkbox" id="tpWelcomeOn" ${p.welcome&&p.welcome.on?"checked":""} /> رسالة ترحيب داخل التذكرة</label>
      <textarea class="inp" id="tpWelcomeText" rows="4" maxlength="1500" style="margin-top:8px">${esc((p.welcome&&p.welcome.text)||"")}</textarea>
      <div class="sub" style="font-size:11px;margin-top:6px">متغيرات: {user} العضو · {server} السيرفر · {type} نوع التذكرة · {number} رقم التذكرة</div>
    </div>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <label style="display:flex;gap:8px;align-items:center;font-size:12.5px"><input type="checkbox" id="tpPingOn" ${p.pingRoles&&p.pingRoles.on?"checked":""} /> استدعاء رتبة الفريق عند فتح التذكرة</label>
      <select class="inp" id="tpPingRoles" multiple size="4" style="margin-top:8px">${roles.map(r=>`<option value="${esc(r.id)}" ${(p.pingRoles&&(p.pingRoles.roleIds||[]).includes(String(r.id)))?"selected":""}>${esc(r.name)}</option>`).join("")}</select>
    </div>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <b style="font-size:13px">هوية اللوحة</b>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:flex-end">
        <div style="width:110px"><label class="lbl">اللون</label><input class="inp" id="tpColor" type="color" value="${p.identity&&p.identity.color!=null?"#"+Number(p.identity.color).toString(16).padStart(6,"0"):"#00ff5e"}" style="height:40px;padding:4px" /></div>
        <div style="flex:2;min-width:160px"><label class="lbl">التذييل</label><input class="inp" id="tpFooter" value="${esc((p.identity&&p.identity.footer)||"")}" maxlength="120" placeholder="مثال: PromoBot — دعم ٢٤ ساعة" /></div>
        <div style="flex:2;min-width:180px"><label class="lbl">رابط صورة</label><input class="inp" id="tpImage" value="${esc((p.identity&&p.identity.imageUrl)||"")}" placeholder="https://..." /></div>
      </div>
    </div>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <b style="font-size:13px">طلب الإغلاق والتوزيع</b>
      <label style="display:flex;gap:8px;align-items:center;font-size:12.5px;margin-top:8px"><input type="checkbox" id="tpCrOn" ${(p.settings&&p.settings.closeRequest&&p.settings.closeRequest.on)?"checked":""} /> السماح للعضو بطلب إغلاق التذكرة</label>
      <div style="width:180px;margin-top:8px"><label class="lbl">مهلة الطلب (دقيقة)</label><input class="inp" id="tpCrMin" type="number" min="1" max="1440" value="${Number((p.settings&&p.settings.closeRequest&&p.settings.closeRequest.timeoutMin)||60)}" /></div>
      <label style="display:flex;gap:8px;align-items:center;font-size:12.5px;margin-top:10px"><input type="checkbox" id="tpRrOn" ${(p.settings&&p.settings.roundRobin&&p.settings.roundRobin.on)?"checked":""} /> توزيع دوري على رتب الفريق</label>
      <select class="inp" id="tpRrRoles" multiple size="3" style="margin-top:8px">${roles.map(r=>`<option value="${esc(r.id)}" ${(p.settings&&p.settings.roundRobin&&(p.settings.roundRobin.roleIds||[]).includes(String(r.id)))?"selected":""}>${esc(r.name)}</option>`).join("")}</select>
    </div>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <b style="font-size:13px">تذكيرات</b>
      <label style="display:flex;gap:8px;align-items:center;font-size:12.5px;margin-top:8px"><input type="checkbox" id="tpRemOn" ${(p.settings&&p.settings.remindersOn)?"checked":""} /> تفعيل التذكيرات (تحتاج كرون على البوت)</label>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        <div style="flex:1;min-width:150px"><label class="lbl">تحذير قبل الإغلاق التلقائي (دقيقة)</label><input class="inp" id="tpRemWarn" type="number" min="0" max="1440" value="${Number((p.settings&&p.settings.warnBeforeCloseMin)||0)}" /></div>
        <div style="flex:1;min-width:150px"><label class="lbl">تذكير أول رد (دقيقة)</label><input class="inp" id="tpRemFirst" type="number" min="0" max="1440" value="${Number((p.settings&&p.settings.firstReplyRemindMin)||0)}" /></div>
        <div style="flex:1;min-width:150px"><label class="lbl">تذكير تذكرة راكدة (ساعة)</label><input class="inp" id="tpRemStale" type="number" min="0" max="720" value="${Number((p.settings&&p.settings.staleRemindHours)||0)}" /></div>
      </div>
    </div>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <b style="font-size:13px">أنواع التذاكر</b>
      <div style="margin-top:10px">${typeRows||`<div class="sub" style="font-size:12px">ما فيه أنواع — أضف نوعًا.</div>`}</div>
      <button type="button" class="btn btn-ghost sm" id="tpTypeAdd">+ إضافة نوع</button>
    </div>
    <div style="border-top:1px solid var(--line);margin:12px 0;padding-top:12px">
      <b style="font-size:13px">معاينة حية</b>
      <div style="margin-top:10px">${tkPanelPreview()}</div>
    </div>
    <div class="tk-actions"><button class="btn btn-primary" id="tpSave">حفظ</button><button class="btn btn-ghost" id="tpPublish">نشر / تحديث اللوحة</button><span id="tpOut" style="font-size:12px;color:var(--muted)"></span></div>
  </section>`;
}
function guildAdminSel(){
  const g=(S.guilds||[]).find(x=>String(x.id)===String(S.protGuild||""));
  return !!(g && (g.admin || g.manage));
}
function viewAdminTickets(){
  const head=`<div class="head"><div><h2>${t("tickets_admin")}</h2><p>تذاكر السيرفر المحدد فقط — ${esc((((S.guilds||[]).find(x=>String(x.id)===String(S.protGuild)))||{}).name||"—")}</p></div></div>`;
  if(!S.me) return head+`<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">${t("needs_login")}</p><a class="btn btn-primary" href="${API}/auth?prompt=consent">${t("relogin")}</a></div>`;
  if(!S.protGuild) return head+`<section class="card pad fade">
    <b style="font-size:14px">ما فيه سيرفر محدد الآن</b>
    <div style="font-size:12.5px;color:var(--muted);margin-top:8px;line-height:2">تذاكر الأدمن تعرض تذاكر سيرفر واحد فقط — السيرفر المحدد في الداشبورد. حدّده بهذي الخطوات:</div>
    <div style="margin-top:12px;display:grid;gap:8px">
      <div class="card pad" style="display:flex;gap:10px;align-items:center"><b style="color:var(--neon)">١</b><span style="font-size:12.5px">افتح صفحة «السيرفرات».</span></div>
      <div class="card pad" style="display:flex;gap:10px;align-items:center"><b style="color:var(--neon)">٢</b><span style="font-size:12.5px">اختر سيرفرك واضغط «إدارة».</span></div>
      <div class="card pad" style="display:flex;gap:10px;align-items:center"><b style="color:var(--neon)">٣</b><span style="font-size:12.5px">ارجع إلى «إدارة التذاكر» من القائمة — تظهر تذاكر هذا السيرفر فقط.</span></div>
    </div>
    <div style="margin-top:14px"><a class="btn btn-primary" href="#/servers">اذهب إلى السيرفرات</a></div>
  </section>`;
  if(S.tkDenied) return head+`<div class="card empty" style="text-align:center">
    <p style="color:#ff9b9b;font-size:13px;margin:0 0 8px">ما عندك صلاحية إدارة (Administrator أو Manage Server) في هذا السيرفر.</p>
    ${(()=>{const r=String(S.tkDenyReason||"");const map={owner:"مالك البوت",guild_owner:"مالك السيرفر",oauth_perms:"صلاحية إدارية من ديسكورد (Administrator/Manage Server)",computed_perms:"صلاحية إدارية محسوبة من البوت",no_admin_perms:"حسابك ما عنده Administrator ولا Manage Server في هذا السيرفر",computed_no_perms:"حسابك ما عنده Administrator ولا Manage Server (فحص البوت)",not_in_guild:"حسابك مو عضو في هذا السيرفر",no_oauth_token:"جلسة ديسكورد قديمة — سجّل دخول من جديد"};const txt=map[r]||(r.indexOf("perm_check_failed")===0?"تعذّر فحص الصلاحيات عبر البوت ("+r+")":r?("سبب الرفض: "+r):"تعذّر تحديد سبب الرفض");return `<p style="color:var(--muted);font-size:11px;margin:0 0 12px">${esc(txt)} · الرمز: ${esc(r||"—")}</p>`;})()}
    <a class="btn btn-ghost" href="#/servers">تغيير السيرفر</a></div>`;
  const st=S.tkStats||{};
  const stats=`<div class="land-stats" style="margin-bottom:12px">
    <div class="card"><b>${fmt(st.open||0)}</b><span>${t("tickets_status_open")}</span></div>
    <div class="card"><b>${fmt(st.claimed||0)}</b><span>${t("tickets_status_claimed")}</span></div>
    <div class="card"><b>${fmt(st.closed||0)}</b><span>${t("tickets_status_closed")}</span></div>
  </div>`;
  const filters=`<section class="card pad fade" style="margin-bottom:12px">
    <div class="tk-type" id="tkFilters">${["","open","claimed","closed"].map(s=>`<button type="button" data-st="${s}" class="${(S.tkFilter||"")===s?"on":""}">${s?t(T_STATUS[s]):t("tickets_all_status")}</button>`).join("")}</div>
    <div style="display:flex;gap:8px;margin-top:10px"><input class="inp" id="tkSearch" placeholder="${esc(t("tickets_search"))}" value="${esc(S.tkQuery||"")}" style="margin:0" />
    <button class="btn btn-ghost sm" id="tkSearchBtn">${t("tickets_search")}</button></div>
  </section>`;
  const rows=(S.tkAdmin||[]).map(x=>`<a class="card fade" href="#/tickets/${esc(x.id)}" style="display:block;text-decoration:none;color:inherit;margin-bottom:8px">
    <div class="tk-row"><div style="min-width:0">
      <div class="tk-t">#${esc(x.num)} · ${esc(x.title)}</div>
      <div class="tk-m">${esc(x.owner_name)} (${esc(x.owner_id)}) · ${esc(x.type_name)} · ${dateStr(x.updated_at)}${x.claimed_by?` · ${esc(x.claimed_by)}`:""}${x.deleted?" · "+t("tickets_deleted"):""}</div>
    </div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${tBadge(x)}${tPrio(x.priority)}</div></div></a>`).join("");
  const list=rows||`<div class="card empty">${t("tickets_empty")}</div>`;
  const c=S.tkCfgFull||{types:[]};
  const types=(c.types||[]).map((ty,ti)=>`
    <div class="card pad fade" style="margin-bottom:10px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <b style="font-size:14px">${esc(ty.name||"")}</b>
        <button class="mini" data-deltype="${ti}" style="border-color:rgba(255,93,93,.35);color:#ff9b9b">${t("tickets_remove_type")}</button>
      </div>
      <label class="lbl">${t("tickets_type_name")}</label><input class="inp" data-type-name="${ti}" value="${esc(ty.name||"")}" />
      <label class="lbl">${t("tickets_category_id")}</label><select class="inp" data-type-cat="${ti}">${tkOpts(tkAssets().categories, ty.categoryId, t("tickets_no_category"))}</select>
      <label class="lbl">${t("tickets_staff_role")}</label><select class="inp" data-type-role="${ti}">${tkOpts(tkAssets().roles, ty.staffRoleId, t("tickets_no_role"))}</select>
      <label class="lbl">${t("tickets_type_welcome")}</label><textarea class="inp" data-type-welcome="${ti}" rows="2" placeholder="${esc(t("tickets_type_welcome_ph"))}">${esc(ty.welcome||"")}</textarea>
      <label class="lbl">${t("tickets_panel_label")}</label><input class="inp" data-type-plabel="${ti}" value="${esc(ty.panelLabel||"")}" placeholder="${esc(t("tickets_panel_label_ph"))}" />
      <label class="lbl">${t("tickets_panel_emoji")}</label><input class="inp" data-type-pemoji="${ti}" value="${esc(ty.panelEmoji||"")}" placeholder="🎫" />
      <label class="lbl">${t("tickets_panel_optdesc")}</label><input class="inp" data-type-pdesc="${ti}" value="${esc(ty.panelDesc||"")}" placeholder="${esc(t("tickets_panel_optdesc_ph"))}" />
      <label class="lbl">${t("tickets_default_prio")}</label>
      <select class="inp" data-type-prio="${ti}">${["low","normal","high","urgent"].map(p=>`<option value="${p}" ${ty.defaultPriority===p?"selected":""}>${t("prio_"+p)}</option>`).join("")}</select>
      <label class="lbl">${t("tickets_questions")}</label>
      ${(ty.questions||[]).map((q,qi)=>`<div style="border:1px solid var(--line);border-radius:12px;padding:10px;margin-bottom:8px">
        <div style="display:flex;gap:6px;align-items:center">
          <input class="inp" data-q-label="${ti}-${qi}" value="${esc(q.q||"")}" placeholder="${esc(t("tickets_question"))}" style="margin:0" />
          <button class="mini" data-delq="${ti}-${qi}" style="border-color:rgba(255,93,93,.35);color:#ff9b9b">×</button>
        </div>
        <div style="display:flex;gap:6px;margin-top:8px;align-items:center">
          <select class="inp" data-q-kind="${ti}-${qi}" style="margin:0;max-width:140px">
            <option value="text" ${q.kind!=="select"?"selected":""}>${t("tickets_q_text")}</option>
            <option value="select" ${q.kind==="select"?"selected":""}>${t("tickets_q_select")}</option>
          </select>
          <input class="inp" data-q-opts="${ti}-${qi}" value="${esc((q.options||[]).join(", "))}" placeholder="${esc(t("tickets_q_options"))}" style="margin:0" />
          <label style="display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted);white-space:nowrap"><input type="checkbox" data-q-req="${ti}-${qi}" ${q.required===false?"":"checked"} />${t("tickets_q_required")}</label>
        </div>
      </div>`).join("")}
      <button class="mini" data-addq="${ti}">+ ${t("tickets_add_question")}</button>
    </div>`).join("");
  const assetsState=(S.tkAssetsState||"");
  const ac=(tkAssets().categories||[]).length, ar=(tkAssets().roles||[]).length, ach=(tkAssets().channels||[]).length;
  const assetsBar=`<div class="card pad" style="margin-bottom:10px;font-size:11.5px;color:var(--muted);display:flex;gap:10px;flex-wrap:wrap;align-items:center">
    <span>قوائم السيرفر: الفئات ${fmt(ac)} · الرتب ${fmt(ar)} · القنوات ${fmt(ach)}</span>
    ${assetsState==="loading"?"<span style=\"color:var(--gold)\">جاري تحميل القنوات والرتب…</span>":""}
    ${assetsState==="error"?`<span style="color:#ffb3b3">فشل التحميل (${esc(S.tkAssetsErr||"")})</span>`:""}
    <button type="button" class="btn btn-ghost sm" id="tkAssetsReload">إعادة تحميل القوائم</button>
    <button type="button" class="btn btn-ghost sm" id="tkDiagBtn">فحص القوائم</button>
  </div>
  <pre id="tkDiagOut" style="display:none;white-space:pre-wrap;font-size:11px;line-height:1.8;background:#0b1117;border:1px solid var(--line);border-radius:10px;padding:10px;margin:0 0 10px;color:#c9d4e2;direction:ltr;text-align:left"></pre>`;
  const settings=`<section class="card pad fade" style="margin-top:14px">
    <b style="font-size:15px">${t("tickets_settings")}</b>
    ${assetsBar}
    <p style="color:var(--muted);font-size:12px;margin:8px 0 0">${t("tickets_guild_from_dash")}: <b style="color:var(--neon)">${esc(((S.guilds||[]).find(g=>g.id===S.protGuild)||{}).name || S.protGuild || t("tickets_pick_server_short"))}</b></p>
    ${(c.guildId&&S.protGuild&&String(c.guildId)!==String(S.protGuild))?`<p style="color:var(--gold);font-size:12px;margin:6px 0 0">${t("tickets_guild_switch_warn")}: <b>${esc(((S.guilds||[]).find(g=>g.id===c.guildId)||{}).name||c.guildId)}</b> ← <b>${esc(((S.guilds||[]).find(g=>g.id===S.protGuild)||{}).name||S.protGuild)}</b></p>`:""}
    <label class="lbl">${t("tickets_category_id")}</label><select class="inp" id="tkCfgCat">${tkOpts(tkAssets().categories, c.categoryId, t("tickets_no_category"))}</select>
    <label class="lbl">${t("tickets_staff_role")}</label><select class="inp" id="tkCfgRole">${tkOpts(tkAssets().roles, c.staffRoleId, t("tickets_no_role"))}</select>
    <label class="lbl">${t("tickets_log_channel")}</label><select class="inp" id="tkCfgLog">${tkOpts(tkAssets().channels, c.logChannelId, t("tickets_no_log"))}</select>
    <div style="display:flex;gap:8px">
      <div style="flex:1"><label class="lbl">${t("tickets_max_open")}</label><input class="inp" id="tkCfgMax" type="number" min="1" max="20" value="${Number(c.maxOpen)||3}" /></div>
      <div style="flex:1"><label class="lbl">${t("tickets_cooldown_s")}</label><input class="inp" id="tkCfgCool" type="number" min="0" value="${Number(c.cooldownSec)||0}" /></div>
      <div style="flex:1"><label class="lbl">${t("tickets_autoclose_h")}</label><input class="inp" id="tkCfgAuto" type="number" min="0" value="${Number(c.autoCloseHours)||0}" /></div>
    </div>
    <label class="lbl">${t("tickets_name_pattern")}</label><input class="inp" id="tkCfgName" value="${esc(c.namePattern||"ticket-{number}-{user}-{staff}")}" placeholder="ticket-{number}-{user}-{staff}" />
    <div class="sub" style="font-size:11px;margin-top:4px">متغيرات: {number} رقم التذكرة · {user} اسم صاحب التذكرة · {staff} اسم من استلمها (يمتلئ بعد الاستلام، ويُعاد تسمية القناة عنده). الافتراضي: ticket-{number}-{user}-{staff}</div>
    <label class="lbl">${t("tickets_welcome")}</label><textarea class="inp" id="tkCfgWelcome" rows="3">${esc(c.welcome||"")}</textarea>
    <label class="lbl">${t("tickets_blacklist")}</label><textarea class="inp" id="tkCfgBlack" rows="3" placeholder="${esc(t("tickets_blacklist_hint"))}">${esc((c.blacklist||[]).join("\n"))}</textarea>
    <label class="lbl">${t("tickets_quick_replies")}</label>
    <textarea class="inp" id="tkCfgQuick" rows="4" placeholder="${esc(t("tickets_quick_hint"))}">${esc((c.quickReplies||[]).map(q=>q.label+" | "+q.text).join("\n"))}</textarea>
    <label class="lbl">${t("tickets_panel_style")}</label><select class="inp" id="tkCfgPStyle">
      <option value="embed" ${(c.panelStyle||"embed")==="embed"?"selected":""}>${t("tickets_style_embed")}</option>
      <option value="plain" ${c.panelStyle==="plain"?"selected":""}>${t("tickets_style_plain")}</option>
    </select>
    <div style="display:flex;gap:8px;align-items:flex-end">
      <div><label class="lbl">${t("tickets_panel_color")}</label><input class="inp" id="tkCfgPColor" type="color" value="${esc(c.panelColor||"#00ff5e")}" style="width:90px;padding:4px;height:42px" /></div>
      <div style="flex:1"><label class="lbl">${t("tickets_panel_image")}</label><input class="inp" id="tkCfgPImage" value="${esc(c.panelImage||"")}" placeholder="https://…" /></div>
    </div>
    <div style="display:flex;gap:8px">
      <div style="flex:1"><label class="lbl">${t("tickets_panel_thumb")}</label><input class="inp" id="tkCfgPThumb" value="${esc(c.panelThumb||"")}" placeholder="https://…" /></div>
      <div style="flex:1"><label class="lbl">${t("tickets_panel_footer")}</label><input class="inp" id="tkCfgPFooter" value="${esc(c.panelFooter||"")}" /></div>
    </div>
    <label class="lbl">${t("tickets_panel_channel")}</label><select class="inp" id="tkCfgPanel">${tkOpts(tkAssets().channels, c.panelChannelId, t("tickets_no_panel_channel"))}</select>
    <label class="lbl">${t("tickets_panel_mode")}</label><select class="inp" id="tkCfgMode">
      <option value="buttons" ${(c.panelMode||"buttons")==="buttons"?"selected":""}>${t("tickets_mode_buttons")}</option>
      <option value="select" ${c.panelMode==="select"?"selected":""}>${t("tickets_mode_select")}</option>
    </select>
    <label class="lbl">${t("tickets_panel_title")}</label><input class="inp" id="tkCfgPTitle" value="${esc(c.panelTitle||"")}" />
    <label class="lbl">${t("tickets_panel_desc")}</label><textarea class="inp" id="tkCfgPDesc" rows="3">${esc(c.panelDesc||"")}</textarea>
    <div class="tk-actions"><button class="btn btn-primary sm" id="tkCfgSave">${t("save_btn")}</button><button class="btn btn-ghost sm" id="tkPanelPublish">${t("tickets_publish_panel")}</button><button class="btn btn-ghost sm" id="tkTypeAdd">+ ${t("tickets_add_type")}</button></div>
  </section>`;
  return head+viewTkStaffTop()+viewInbox(true,true)+viewTkPanel()+`<div class="head" style="margin-top:18px"><div><h2>${t("tickets_types")}</h2><p>${t("tickets_types_sub")}</p></div></div>`+types+settings;
}

/* ---- ai5.js ---- */
/* PromoBot ai5 — «إعداد المساعد» (#/ai): أربع بطاقات في صف واحد، حفظ واحد للصفحة،
   وكل رقم من راوته الحقيقي (/api/ai/settings, /api/ai/tiers, /api/ai/channels, /api/ai/memory).
   الأرقام تُعرض بالأرقام العربية مثل صفحة الباقات، والحالة سطر + مفتاح مثل صفحة الستريك. */
(function () {
  if (window.__pbAi5) return;
  window.__pbAi5 = 1;
  var ROOT = "pbAi5Root";
  var GUILDS = null, GID = "", ST = null, TIERS = null, TIER = "free", GATE = null, CHANS = null, USAGE = null, MEM = null;
  var DRAFT = null, BUSY = false;

  function api() {
    try { if (typeof PB_API !== "undefined" && PB_API) return String(PB_API).replace(/\/+$/, ""); } catch (e) {}
    try { if (typeof API !== "undefined" && API) return String(API).replace(/\/+$/, ""); } catch (e) {}
    return "https://promobot.mohammed3032011q.workers.dev";
  }
  function tk() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }
  function en() { try { return String(document.documentElement.getAttribute("lang") || "").indexOf("en") === 0; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  // الأرقام العربية مثل صفحة الباقات
  var ARD = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function d(v) {
    var s = String(v == null ? "" : v);
    if (en()) return s;
    return s.replace(/[0-9]/g, function (c) { return ARD[Number(c)]; });
  }
  function tierName(t) { return t === "premium" ? T("بريميوم", "Premium") : t === "plus" ? T("بلس", "Plus") : T("مجاني", "Free"); }
  function j(p, o) {
    o = o || {};
    o.headers = o.headers || {};
    o.headers.authorization = "Bearer " + tk();
    return fetch(api() + p, o).then(function (r) { return r.json().catch(function () { return {}; }); });
  }
  function curGid() {
    try { var st = localStorage.getItem("promobot_guild"); if (st && /^\d{5,25}$/.test(String(st))) return String(st); } catch (e) {}
    try { var S = window.S || {}; var c = S.protGuild || S.guildId || S.gid || S.current; if (c && typeof c === "object") c = c.id; if (c && /^\d{5,25}$/.test(String(c))) return String(c); } catch (e) {}
    try { var q = new URLSearchParams(String(location.search || "")); var v = q.get("g") || q.get("guild") || q.get("guild_id"); if (v && /^\d{5,25}$/.test(String(v))) return String(v); } catch (e) {}
    try { var h = String(location.hash || "").match(/[?&](?:g|guild|guild_id)=(\d{5,25})/); if (h) return h[1]; } catch (e) {}
    return "";
  }
  function css() {
    if (document.getElementById("pbAi5Css")) return;
    var st = document.createElement("style");
    st.id = "pbAi5Css";
    st.textContent =
      "#" + ROOT + "{display:block}" +
      "#" + ROOT + " .pba5-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;align-items:stretch}" +
      "@media(max-width:1100px){#" + ROOT + " .pba5-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}" +
      "@media(max-width:720px){#" + ROOT + " .pba5-grid{grid-template-columns:1fr}}" +
      "#" + ROOT + " .pba5-card{display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(24,32,26,.97),rgba(13,19,15,.97));border:1px solid rgba(60,220,120,.18);border-radius:16px;padding:15px 16px;min-height:100%}" +
      "#" + ROOT + " .pba5-card.wide{grid-column:1/-1;margin-top:14px}" +
      "#" + ROOT + " .pba5-h{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:800;color:#e6f7ec;margin:0 0 4px}" +
      "#" + ROOT + " .pba5-n{width:20px;height:20px;border-radius:50%;background:rgba(34,224,106,.16);color:#7ff0a8;font-size:11px;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}" +
      "#" + ROOT + " .pba5-sub{font-size:12px;color:#8fa898;line-height:1.75;margin:0 0 10px}" +
      "#" + ROOT + " .pba5-body{flex:1 1 auto}" +
      "#" + ROOT + " label{display:block;font-size:11.5px;color:#a9c3b3;margin:10px 0 4px}" +
      "#" + ROOT + " input[type=text],#" + ROOT + " input[type=url],#" + ROOT + " select{width:100%;background:rgba(9,14,11,.9);border:1px solid rgba(60,220,120,.22);color:#eaf7ee;border-radius:10px;padding:9px 11px;font:inherit;font-size:12.5px;box-sizing:border-box}" +
      "#" + ROOT + " input.lock,#" + ROOT + " select.lock{opacity:.55;cursor:not-allowed}" +
      "#" + ROOT + " .pba5-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px;min-height:26px}" +
      "#" + ROOT + " .pba5-chip{background:rgba(34,224,106,.14);color:#bff7d2;border-radius:999px;padding:4px 10px;font-size:11.5px;display:inline-flex;align-items:center;gap:6px}" +
      "#" + ROOT + " .pba5-chip b{cursor:pointer;color:#8fe0ac;font-weight:700}" +
      "#" + ROOT + " .pba5-tag{font-size:10.5px;padding:2px 8px;border-radius:999px;background:rgba(34,224,106,.16);color:#7ff0a8;white-space:nowrap}" +
      "#" + ROOT + " .pba5-tag.pr{background:rgba(255,205,90,.16);color:#ffd66b}" +
      "#" + ROOT + " .pba5-note{font-size:11px;color:#8fa898;margin-top:8px;line-height:1.7}" +
      "#" + ROOT + " .pba5-state{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:6px 0 2px}" +
      "#" + ROOT + " .pba5-stateTx{font-size:13px;font-weight:800}" +
      "#" + ROOT + " .pba5-sw{position:relative;width:52px;height:28px;border-radius:999px;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.14);cursor:pointer;transition:background .15s;flex:0 0 auto}" +
      "#" + ROOT + " .pba5-sw i{position:absolute;top:3px;inset-inline-start:3px;width:20px;height:20px;border-radius:50%;background:#e6f7ec;transition:inset-inline-start .15s}" +
      "#" + ROOT + " .pba5-sw.on{background:rgba(34,224,106,.55);border-color:rgba(34,224,106,.7)}" +
      "#" + ROOT + " .pba5-sw.on i{inset-inline-start:27px;background:#04140a}" +
      "#" + ROOT + " .pba5-sw.lock{opacity:.5;cursor:not-allowed}" +
      "#" + ROOT + " .pba5-kv{font-size:12px;color:#cfe8d8;line-height:2}" +
      "#" + ROOT + " .pba5-kv b{color:#8fa898;font-weight:600}" +
      "#" + ROOT + " .pba5-savebar{display:flex;align-items:center;gap:12px;margin-top:16px;flex-wrap:wrap}" +
      "#" + ROOT + " .pba5-save{background:#22e06a;color:#04140a;border:0;border-radius:11px;padding:11px 26px;font:inherit;font-size:13px;font-weight:800;cursor:pointer}" +
      "#" + ROOT + " .pba5-save:disabled{opacity:.5;cursor:not-allowed}" +
      "#" + ROOT + " .pba5-msg{font-size:12px}" +
      "#" + ROOT + " .pba5-msg.ok{color:#7ff0a8}#" + ROOT + " .pba5-msg.err{color:#ff9b9b}#" + ROOT + " .pba5-msg.dirty{color:#ffd66b}" +
      "#" + ROOT + " bdi{unicode-bidi:isolate;direction:ltr;display:inline-block}" +
      "html.pba5-ai #ubMirror_end,html.pba5-ai .tk-actions{display:none!important}";
    document.head.appendChild(st);
  }

  function loadTiers(cb) { if (TIERS) return cb(); j("/api/ai/tiers").then(function (x) { TIERS = (x && x.tiers) || null; cb(); }).catch(function () { cb(); }); }
  function loadGuilds(cb) {
    if (GUILDS) return cb();
    if (!GID) GID = curGid();
    j("/api/guilds").then(function (x) {
      var a = x && (x.guilds || x.list || (Array.isArray(x) ? x : null));
      GUILDS = (a || []).map(function (g) { return { id: String(g.id || g.guild_id || ""), name: String(g.name || g.guild_name || "") }; }).filter(function (g) { return g.id; });
      if (GUILDS.length && !GID) GID = String(GUILDS[0].id);
      cb();
    }).catch(function () { GUILDS = []; cb(); });
  }
  function srvName() {
    for (var i = 0; i < (GUILDS || []).length; i++) { if (String(GUILDS[i].id) === String(GID)) return GUILDS[i].name || GID; }
    return GID;
  }
  function chanLabel(id) {
    for (var i = 0; i < (CHANS || []).length; i++) { if (String(CHANS[i].id) === String(id)) return "#" + CHANS[i].name; }
    return T("قناة محذوفة", "deleted channel");
  }
  function tierRow() { return (TIERS && TIERS[TIER]) || null; }
  function modelLabel(id) {
    var v = String(id || "");
    if (/gemini/i.test(v)) return "Gemini (flash)";
    if (/70b/i.test(v)) return "Llama 3.3 70B";
    if (/8b/i.test(v)) return "Llama 8B";
    return v || T("افتراضي", "default");
  }
  function fixedModel() {
    var r = tierRow();
    if (r && r.model_pref) return modelLabel(r.model_pref);
    return TIER === "plus" ? modelLabel("cf-llama-3.3-70b") : modelLabel("gemini-flash");
  }
  function serverCap() {
    if (USAGE && USAGE.cap) return USAGE.cap;
    var r = tierRow();
    if (r && r.server_cap) return r.server_cap;
    return TIER === "premium" ? 1500 : TIER === "plus" ? 1000 : 100;
  }
  function planLimit() { return (GATE && GATE.channels) || 1; }

  function draftFromSt() {
    var s = ST || {};
    return {
      on: s.on === true,
      persona_name: String(s.persona_name || ""),
      persona_avatar: String(s.persona_avatar || ""),
      embed: s.embed === true,
      chat_channels: Array.isArray(s.chat_channels) ? s.chat_channels.map(String) : []
    };
  }
  function dirty() {
    if (!DRAFT || !ST) return false;
    var base = draftFromSt();
    return JSON.stringify(base) !== JSON.stringify(DRAFT);
  }

  function cardState(on, lock) {
    return '<div class="pba5-card">' +
      '<div class="pba5-h"><span class="pba5-n">١</span>' + T("الحالة", "State") + "</div>" +
      '<div class="pba5-sub">' + T("المفتاح الرئيسي. وهو مطفي ما يرد في أي قناة.", "The master switch. While it is off it answers nowhere.") + "</div>" +
      '<div class="pba5-body"><div class="pba5-state">' +
        '<span class="pba5-stateTx" style="color:' + (on ? "#7ff0a8" : "#ffd66b") + '">' + (on ? T("شغّال", "On") : T("مطفي", "Off")) + "</span>" +
        '<button type="button" class="pba5-sw' + (on ? " on" : "") + (lock ? " lock" : "") + '" id="pba5Sw" role="switch" aria-checked="' + (on ? "true" : "false") + '" aria-label="' + T("تشغيل المساعد", "Assistant switch") + '"><i></i></button>' +
      "</div>" +
      '<div class="pba5-note">' + T("الباقة: ", "Plan: ") + tierName(TIER) + " · " + T("النموذج: ", "Model: ") + "<bdi>" + esc(fixedModel()) + "</bdi>" + "</div>" +
      "</div></div>";
  }

  function cardChannels(dr) {
    var sel = dr.chat_channels;
    var opts = (CHANS || []).filter(function (c) { return sel.indexOf(String(c.id)) < 0; }).map(function (c) {
      return '<option value="' + esc(c.id) + '">#' + esc(c.name) + "</option>";
    }).join("");
    var full = sel.length >= planLimit();
    return '<div class="pba5-card">' +
      '<div class="pba5-h"><span class="pba5-n">٢</span>' + T("القنوات", "Channels") + '<span class="pba5-tag' + (TIER === "premium" ? " pr" : "") + '">' + T("باقتك: ", "Plan: ") + tierName(TIER) + "</span></div>" +
      '<div class="pba5-sub">' + T("وين يرد المساعد؟", "Where does it answer?") + "</div>" +
      '<div class="pba5-body">' +
        '<div class="pba5-chips">' + (sel.map(function (id) { return '<span class="pba5-chip"><bdi>' + esc(chanLabel(id)) + '</bdi><b data-rm="' + esc(id) + '">×</b></span>'; }).join("") || '<span class="pba5-sub" style="margin:0">' + T("ما فيه قناة مختارة", "No channel selected") + "</span>") + "</div>" +
        '<label>' + T("أضف قناة", "Add a channel") + "</label>" +
        '<select id="pba5Pick"' + (full ? ' disabled class="lock"' : "") + '><option value="">' + T("اختر قناة", "Pick a channel") + "</option>" + opts + "</select>" +
        '<div class="pba5-note">' + d(sel.length) + " " + T("من ", "of ") + d(planLimit()) + " " + T("قناة مسموحة في باقتك", "channels on your plan") + "</div>" +
      "</div></div>";
  }

  function cardShape(dr, g) {
    var personaLock = !g.persona, embedLock = !g.embed;
    return '<div class="pba5-card">' +
      '<div class="pba5-h"><span class="pba5-n">٣</span>' + T("الشكل", "Shape") + "</div>" +
      '<div class="pba5-sub">' + T("يظهر مع كل رد.", "Shows with every reply.") + "</div>" +
      '<div class="pba5-body">' +
        '<label>' + T("اسم المساعد", "Assistant name") + (personaLock ? '<span class="pba5-tag">' + tierName("plus") + "</span>" : "") + "</label>" +
        '<input type="text" id="pba5Name" value="' + esc(dr.persona_name) + '"' + (personaLock ? ' disabled class="lock"' : "") + ">" +
        '<label>' + T("رابط الصورة", "Avatar link") + "</label>" +
        '<input type="url" id="pba5Ava" value="' + esc(dr.persona_avatar) + '"' + (personaLock ? ' disabled class="lock"' : "") + ">" +
        '<div class="pba5-state" style="margin-top:12px"><span style="font-size:12px;color:#cfe8d8">' + T("الرد داخل إطار", "Reply inside an embed") + (embedLock ? ' <span class="pba5-tag">' + tierName("plus") + "</span>" : "") + "</span>" +
        '<button type="button" class="pba5-sw' + (dr.embed ? " on" : "") + (embedLock ? " lock" : "") + '" id="pba5Emb" role="switch" aria-checked="' + (dr.embed ? "true" : "false") + '" aria-label="' + T("الرد داخل إطار", "Embed") + '"><i></i></button></div>' +
        ((personaLock || embedLock) ? '<div class="pba5-note">' + T("الشخصية والإطار يفتحون مع بلس.", "Persona and embed open with Plus.") + "</div>" : "") +
      "</div></div>";
  }

  function cardUsage(dr) {
    return '<div class="pba5-card">' +
      '<div class="pba5-h"><span class="pba5-n">٤</span>' + T("التشغيل", "Usage") + "</div>" +
      '<div class="pba5-sub">' + T("أرقام من السيرفر نفسه.", "Numbers from the server itself.") + "</div>" +
      '<div class="pba5-body"><div class="pba5-kv">' +
        "<div><b>" + T("السيرفر: ", "Server: ") + "</b>" + esc(srvName()) + "</div>" +
        "<div><b>" + T("القنوات: ", "Channels: ") + "</b>" + (dr.chat_channels.map(function (c) { return "<bdi>" + esc(chanLabel(c)) + "</bdi>"; }).join("، ") || T("ما اخترت شي", "none picked")) + "</div>" +
        "<div><b>" + T("سقف السيرفر: ", "Server cap: ") + "</b>" + d(serverCap()) + T(" رسالة يوميًا", " replies a day") + "</div>" +
        "<div><b>" + T("استخدام اليوم: ", "Used today: ") + "</b>" + d((USAGE && USAGE.calls != null) ? USAGE.calls : 0) + T(" رسالة", " replies") + "</div>" +
      "</div></div></div>";
  }

  function cardMemory() {
    var facts = (MEM && MEM.facts) || [];
    return '<div class="pba5-card wide">' +
      '<div class="pba5-h"><span class="pba5-n">٥</span>' + T("ذاكرة المساعد", "Assistant memory") + "</div>" +
      '<div class="pba5-sub">' + T("اللي يتذكره عنك في هذا السيرفر. تقدر تحذف أي شي.", "What it remembers about you on this server. You can delete any of it.") + "</div>" +
      '<div class="pba5-chips">' + (facts.map(function (f) { return '<span class="pba5-chip">' + esc(f) + '<b data-rmfact="' + esc(f) + '">×</b></span>'; }).join("") || '<span class="pba5-sub" style="margin:0">' + T("ما فيه شي محفوظ عنك", "Nothing stored about you") + "</span>") + "</div>" +
      ((MEM && MEM.summary) ? '<div class="pba5-note">' + T("ملخص المحادثات: ", "Conversation summary: ") + esc(String(MEM.summary).slice(0, 300)) + "</div>" : "") +
      "</div>";
  }

  function html() {
    var g = GATE || {};
    var dr = DRAFT || draftFromSt();
    return '<div class="head"><div><h2>' + T("إعداد المساعد", "Assistant setup") + "</h2><p>" + T("كل شي في الصفحة ينحفظ بزر واحد.", "Everything on the page saves with one button.") + "</p></div></div>" +
      '<div id="' + ROOT + '">' +
      '<div class="pba5-grid">' + cardState(dr.on, false) + cardChannels(dr) + cardShape(dr, g) + cardUsage(dr) + "</div>" +
      cardMemory() +
      '<div class="pba5-savebar"><button class="pba5-save" id="pba5Save">' + T("حفظ التغييرات", "Save changes") + '</button><span class="pba5-msg" id="pba5Msg"></span></div>' +
      "</div>";
  }

  function msg(text, kind) {
    var el = document.getElementById("pba5Msg");
    if (!el) return;
    el.className = "pba5-msg " + (kind || "");
    el.textContent = text;
  }
  function markDirty() { msg(T("فيه تغييرات ما انحفظت.", "Unsaved changes."), "dirty"); }

  function paint() {
    var v = document.getElementById("view");
    setTimeout(hideForeignSave, 0);
    if (!v) return;
    css();
    if (!DRAFT && ST) DRAFT = draftFromSt();
    try { v.innerHTML = html(); bind(); }
    catch (e) { v.innerHTML = '<div class="card pad" style="text-align:center;padding:30px"><p style="color:#ff9b9b;font-size:12px">' + esc(String((e && e.message) || e)) + "</p></div>"; }
  }

  function save() {
    if (BUSY) return;
    var dr = DRAFT || draftFromSt();
    BUSY = true;
    var btn = document.getElementById("pba5Save");
    if (btn) btn.disabled = true;
    msg(T("جارٍ الحفظ…", "Saving…"), "");
    j("/api/ai/save", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ guild_id: GID, patch: dr }) })
      .then(function (x) {
        BUSY = false;
        if (btn) btn.disabled = false;
        if (x && x.error) { msg(T("ما انحفظ: ", "Not saved: ") + String(x.error), "err"); return; }
        if (x && x.settings) { ST = x.settings; if (ST.chat_channels && !Array.isArray(ST.chat_channels)) ST.chat_channels = Object.keys(ST.chat_channels); }
        DRAFT = null;
        msg(T("انحفظ.", "Saved."), "ok");
        reload();
      })
      .catch(function () { BUSY = false; if (btn) btn.disabled = false; msg(T("ما وصل للسيرفر.", "Did not reach the server."), "err"); });
  }

  function bind() {
    var sw = document.getElementById("pba5Sw");
    if (sw) sw.onclick = function () { if (!DRAFT) DRAFT = draftFromSt(); DRAFT.on = !DRAFT.on; paint(); markDirty(); };
    var emb = document.getElementById("pba5Emb");
    if (emb && !emb.classList.contains("lock")) emb.onclick = function () { if (!DRAFT) DRAFT = draftFromSt(); DRAFT.embed = !DRAFT.embed; paint(); markDirty(); };
    var nm = document.getElementById("pba5Name");
    if (nm && !nm.disabled) nm.oninput = function () { if (!DRAFT) DRAFT = draftFromSt(); DRAFT.persona_name = String(nm.value || ""); markDirty(); };
    var av = document.getElementById("pba5Ava");
    if (av && !av.disabled) av.oninput = function () { if (!DRAFT) DRAFT = draftFromSt(); DRAFT.persona_avatar = String(av.value || ""); markDirty(); };
    var pick = document.getElementById("pba5Pick");
    if (pick) pick.onchange = function () {
      var v = String(pick.value || "");
      if (!v) return;
      if (!DRAFT) DRAFT = draftFromSt();
      if (DRAFT.chat_channels.length >= planLimit()) { paint(); return; }
      DRAFT.chat_channels = DRAFT.chat_channels.concat([v]);
      paint(); markDirty();
    };
    Array.prototype.forEach.call(document.querySelectorAll("#" + ROOT + " [data-rm]"), function (b) {
      b.onclick = function () {
        var id = String(b.getAttribute("data-rm"));
        if (!DRAFT) DRAFT = draftFromSt();
        DRAFT.chat_channels = DRAFT.chat_channels.filter(function (x) { return String(x) !== id; });
        paint(); markDirty();
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll("#" + ROOT + " [data-rmfact]"), function (b) {
      b.onclick = function () {
        var f = String(b.getAttribute("data-rmfact"));
        j("/api/ai/memory?guild_id=" + encodeURIComponent(GID), { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ fact: f }) })
          .then(function (x) { MEM = MEM || {}; MEM.facts = (x && x.facts) || []; paint(); })
          .catch(function () {});
      };
    });
    var sv = document.getElementById("pba5Save");
    if (sv) sv.onclick = save;
  }

  function reload() {
    if (!GID) return;
    return Promise.all([
      j("/api/ai/settings?guild_id=" + encodeURIComponent(GID)).then(function (x) {
        ST = (x && x.settings) || {};
        if (ST.chat_channels && !Array.isArray(ST.chat_channels)) ST.chat_channels = Object.keys(ST.chat_channels);
        if (Array.isArray(ST.chat_channels)) ST.chat_channels = ST.chat_channels.map(String);
        TIER = String((x && x.tier) || "free");
        USAGE = (x && x.usage) || null;
        GATE = (x && x.gate) || (TIERS && TIERS[TIER]) || null;
        DRAFT = null;
      }).catch(function () {}),
      j("/api/ai/channels?guild_id=" + encodeURIComponent(GID)).then(function (x) { CHANS = (x && x.channels) || []; }).catch(function () { CHANS = CHANS || []; }),
      j("/api/ai/memory?guild_id=" + encodeURIComponent(GID)).then(function (x) { MEM = { facts: (x && x.facts) || [], summary: (x && x.summary) || "" }; }).catch(function () { MEM = MEM || { facts: [], summary: "" }; })
    ]).then(function () { paint(); });
  }

  function enter() {
    css();
    var sel = curGid();
    if (sel && sel !== GID) { GID = sel; ST = null; CHANS = null; USAGE = null; DRAFT = null; }
    if (!GID) GID = sel;
    var pending = 2;
    function done() { pending -= 1; if (pending <= 0) { reload(); } }
    loadTiers(done);
    loadGuilds(done);
    if (!GID) { paint(); }
  }

  function skeleton() {
    var v = document.getElementById("view");
    if (!v) return;
    css();
    v.innerHTML = '<div class="head"><div><h2>' + T("إعداد المساعد", "Assistant setup") + "</h2><p>" + T("جارٍ التحميل…", "Loading…") + '</p></div></div><div id="' + ROOT + '"></div>';
  }

  window.__pbAiRender = function () {
    var sel = curGid();
    if (sel && sel !== GID) { GID = sel; ST = null; CHANS = null; USAGE = null; DRAFT = null; skeleton(); enter(); return; }
    if (!document.getElementById(ROOT)) { skeleton(); enter(); } else paint();
  };

  // زر حفظ الموقع العائم مكرر علينا: نخفيه على مسار المساعد بس
  function hideForeignSave() {
    try {
      var onAi = String(location.hash || "").indexOf("#/ai") === 0;
      document.documentElement.classList.toggle("pba5-ai", onAi);
    } catch (e) {}
  }

  // الهيدر: القوائم بلغة الصفحة نفسها (عربي في الصفحة العربية)
  function fixHeader() {
    try {
      var ar = !en();
      var m = ar
        ? { hCmds: "الأوامر", hDocs: "الدليل", hPricing: "الأسعار", hContact: "تواصل" }
        : { hCmds: "Commands", hDocs: "Docs", hPricing: "Pricing", hContact: "Contact" };
      Object.keys(m).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.textContent = m[id];
      });
    } catch (e) {}
  }
  try {
    var run = function () { fixHeader(); hideForeignSave(); };
    if (document.readyState === "complete" || document.readyState === "interactive") { [0, 300, 900, 2000].forEach(function (t) { setTimeout(run, t); }); }
    else document.addEventListener("DOMContentLoaded", function () { [0, 300, 900, 2000].forEach(function (t) { setTimeout(run, t); }); });
    window.addEventListener("hashchange", function () { setTimeout(function () { fixHeader(); hideForeignSave(); }, 60); });
  } catch (e) {}

  function bootPaint() {
    try {
      if (String(location.hash || "").indexOf("#/ai") !== 0) return;
      if (document.getElementById(ROOT)) return;
      window.__pbAiRender();
    } catch (_) {}
  }
  try {
    if (document.readyState === "complete" || document.readyState === "interactive") { [0, 150, 500, 1200, 2500].forEach(function (t) { setTimeout(bootPaint, t); }); }
    else window.addEventListener("DOMContentLoaded", function () { [0, 150, 500, 1200, 2500].forEach(function (t) { setTimeout(bootPaint, t); }); });
  } catch (e) {}
  window.addEventListener("storage", function (e) { try { if (e && e.key === "promobot_guild") { GID = ""; DRAFT = null; window.__pbAiRender(); } } catch (_) {} });
  try { setInterval(function () { try { hideForeignSave(); if (location.hash.indexOf("#/ai") !== 0) return; var sel = curGid(); if (sel && sel !== GID) window.__pbAiRender(); } catch (_) {} }, 800); } catch (e) {}
})();

/* ---- streak1.js ---- */
/* PromoBot streak1 — «الستريك» كصفحة حقيقية على مسار #/streak.
   تُرسم من راوتر الموقع نفسه (window.__pbStreakRender) وكل قسم فيها يُحفظ على حدة.
   التصميم على نفس لغة صفحة الباقات: هيرو + شريط + كروت. */
(function () {
  if (window.__pbStreak1) return;
  window.__pbStreak1 = 1;

  var ROOT = "pbStreakRoot";
  var GID = "", ST = null, UP = 0, OV = null, REM = null, CHANS = null, BUSY = false, LOADING = false;

  function api() {
    try { if (typeof PB_API !== "undefined" && PB_API) return String(PB_API).replace(/\/+$/, ""); } catch (e) {}
    try { if (typeof API !== "undefined" && API) return String(API).replace(/\/+$/, ""); } catch (e) {}
    return "https://promobot.mohammed3032011q.workers.dev";
  }
  function tk() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }
  function en() { try { return String(document.documentElement.getAttribute("lang") || "").indexOf("en") === 0; } catch (e) { return false; } }
  function T(a, b) { return en() ? b : a; }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  // الأرقام في النص عربية-هندية مثل صفحة الباقات، وفي الحقول تبقى لاتينية
  function ar(n) { return String(n == null ? "" : n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }

  // الاسم من الـ worker؛ وإذا ما وصل، «عضو» + آخر أربعة أرقام بدل الرقم الكامل
  function who(x) {
    var n = x && x.name ? String(x.name) : "";
    if (n) return n;
    var id = String((x && x.discord_id) || "");
    return T("عضو ", "member ") + (id.length > 4 ? id.slice(-4) : id);
  }

  function j(p, o) {
    o = o || {};
    o.headers = o.headers || {};
    o.headers.authorization = "Bearer " + tk();
    return fetch(api() + p, o).then(function (r) { return r.json().catch(function () { return {}; }); });
  }
  function curGid() {
    try { var st = localStorage.getItem("promobot_guild"); if (st && /^\d{5,25}$/.test(String(st))) return String(st); } catch (e) {}
    try { var S = window.S || {}; var c = S.protGuild || S.guildId || S.gid || S.current; if (c && typeof c === "object") c = c.id; if (c && /^\d{5,25}$/.test(String(c))) return String(c); } catch (e) {}
    return "";
  }

  function css() {
    if (document.getElementById("pbStreakCss")) return;
    var st = document.createElement("style");
    st.id = "pbStreakCss";
    st.textContent =
      "#" + ROOT + "{direction:inherit}" +
      "#" + ROOT + " .pbsHero{background:linear-gradient(180deg,rgba(24,32,26,.96),rgba(12,18,14,.96));border:1px solid rgba(60,220,120,.18);border-radius:20px;padding:18px 20px;margin-bottom:14px}" +
      "#" + ROOT + " .pbsKicker{display:inline-flex;align-items:center;gap:7px;font-size:11.5px;font-weight:800;color:#7ff0a8;background:rgba(34,224,106,.12);border:1px solid rgba(34,224,106,.25);border-radius:999px;padding:4px 11px}" +
      "#" + ROOT + " .pbsTitle{font-size:19px;font-weight:900;color:#eaf7ee;margin:10px 0 6px}" +
      "#" + ROOT + " .pbsLead{font-size:12.5px;color:#8fa898;line-height:1.9;margin:0}" +
      "#" + ROOT + " .pbsCard{background:linear-gradient(180deg,rgba(24,32,26,.96),rgba(14,20,16,.96));border:1px solid rgba(60,220,120,.18);border-radius:18px;padding:16px 18px;margin-bottom:14px}" +
      "#" + ROOT + " .pbsH{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:800;color:#dff3e6;margin-bottom:6px}" +
      "#" + ROOT + " .pbsN{width:22px;height:22px;border-radius:50%;background:rgba(34,224,106,.16);color:#7ff0a8;font-size:11.5px;display:inline-flex;align-items:center;justify-content:center}" +
      "#" + ROOT + " .pbsSub{font-size:12px;color:#8fa898;line-height:1.8;margin-bottom:10px}" +
      "#" + ROOT + " label{display:block;font-size:12px;color:#a9c3b3;margin:10px 0 4px}" +
      "#" + ROOT + " input[type=text],#" + ROOT + " input[type=number],#" + ROOT + " select{width:100%;background:rgba(9,14,11,.9);border:1px solid rgba(60,220,120,.22);color:#eaf7ee;border-radius:10px;padding:9px 11px;font:inherit;font-size:13px}" +
      "#" + ROOT + " .pbsChips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}" +
      "#" + ROOT + " .pbsChip{background:rgba(34,224,106,.14);color:#bff7d2;border-radius:999px;padding:4px 10px;font-size:12px}" +
      "#" + ROOT + " .pbsChip b{cursor:pointer;margin-inline-start:6px;color:#8fe0ac}" +
      "#" + ROOT + " .pbsRow{display:flex;gap:8px;align-items:center;margin-top:12px;flex-wrap:wrap}" +
      "#" + ROOT + " .pbsB1{background:rgba(34,224,106,.14);color:#bff7d2;border:1px solid rgba(34,224,106,.35);border-radius:10px;padding:8px 16px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}" +
      "#" + ROOT + " .pbsB2{background:#22e06a;color:#04140a;border:0;border-radius:10px;padding:9px 18px;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer}" +
      "#" + ROOT + " .pbsB2:disabled,#" + ROOT + " .pbsB1:disabled{opacity:.5;cursor:not-allowed}" +
      "#" + ROOT + " .pbsMsg{font-size:12px;margin-top:8px}" +
      "#" + ROOT + " .pbsMsg.ok{color:#7ff0a8}#" + ROOT + " .pbsMsg.err{color:#ff9b9b}" +
      "#" + ROOT + " .pbsUp{font-size:11px;color:#7f9788;margin-top:6px}" +
      "#" + ROOT + " .pbsChart{display:flex;direction:ltr;align-items:flex-end;gap:3px;height:96px;margin-top:10px}" +
      "#" + ROOT + " .pbsBar{flex:1;background:linear-gradient(180deg,#2ee06a,#12833f);border-radius:3px 3px 0 0;min-height:3px;opacity:.9}" +
      "#" + ROOT + " .pbsBar.zero{background:rgba(60,220,120,.16)}" +
      "#" + ROOT + " .pbsLegend{display:flex;direction:ltr;justify-content:space-between;font-size:10.5px;color:#7f9788;margin-top:6px}" +
      "#" + ROOT + " .pbsList{display:flex;flex-direction:column;gap:6px;margin-top:8px}" +
      "#" + ROOT + " .pbsItem{display:flex;justify-content:space-between;gap:8px;font-size:12.5px;color:#cfe8d8;background:rgba(9,14,11,.55);border:1px solid rgba(60,220,120,.14);border-radius:10px;padding:7px 10px}" +
      "#" + ROOT + " .pbsNum{font-weight:800;color:#7ff0a8}" +
      "#" + ROOT + " .pbsMs{display:flex;gap:6px;align-items:center;margin-top:8px}" +
      "#" + ROOT + " .pbsMs input{flex:1}" +
      "#" + ROOT + " .pbsEmpty{font-size:12px;color:#8fa898;margin-top:8px}";
    document.head.appendChild(st);
  }

  function load() {
    if (!GID || LOADING) return;
    LOADING = true;
    var left = 3;
    function done() { left -= 1; if (left <= 0) { LOADING = false; paint(); } }
    j("/api/streak/settings?guild_id=" + encodeURIComponent(GID)).then(function (x) {
      ST = (x && x.settings) || {};
      UP = Number((x && x.updated_at) || 0);
      if (ST.channels && !Array.isArray(ST.channels)) ST.channels = Object.keys(ST.channels);
      if (Array.isArray(ST.channels)) ST.channels = ST.channels.map(String);
      if (!Array.isArray(ST.reminders)) ST.reminders = ["", "", ""];
      if (!Array.isArray(ST.milestones)) ST.milestones = [];
      done();
    }).catch(function () { done(); });
    j("/api/streak/overview?guild_id=" + encodeURIComponent(GID) + "&days=30").then(function (x) { OV = x || null; done(); }).catch(function () { done(); });
    j("/api/streak/remaining?guild_id=" + encodeURIComponent(GID)).then(function (x) { REM = x || null; done(); }).catch(function () { done(); });
    j("/api/ai/channels?guild_id=" + encodeURIComponent(GID)).then(function (x) { CHANS = (x && x.channels) || []; }).catch(function () { CHANS = CHANS || []; });
  }

  function chLabel(id) {
    for (var i = 0; i < (CHANS || []).length; i++) { if (String(CHANS[i].id) === String(id)) return "#" + (CHANS[i].name || id); }
    return "#" + id;
  }

  function html() {
    var s = ST || {};
    var on = s.on === true;
    var mode = String(s.mode || "activity");
    var chans = Array.isArray(s.channels) ? s.channels : [];
    var rem = Array.isArray(s.reminders) ? s.reminders : ["", "", ""];
    var ms = Array.isArray(s.milestones) ? s.milestones : [];
    var h = "";
    h += '<div id="' + ROOT + '">';
    h += '<div class="pbsHero"><div class="pbsKicker"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px"><path d="M12 3c1.8 3.4 1 5.6-1 7.4C9 12.2 8 14 8 15.8 8 18.7 10 21 12 21s4-2.2 4-5.2c0-4-3-6.6-4-12.8z"></path></svg><span>' + T("الستريك اليومي", "Daily streak") + "</span></div>";
    h += '<h2 class="pbsTitle">' + T("الستريك", "Streak") + "</h2>";
    h += '<p class="pbsLead">' + T("كل عضو يسجّل يومه مرة وحدة. الدرع يحمي سلسلته إذا غاب يومًا، والسعر بالدايموند.", "Each member records one day. A shield protects the streak if they miss a day, priced in diamonds.") + "</p></div>";

    if (!GID) { h += '<div class="pbsCard"><div class="pbsEmpty">' + T("اختر سيرفرًا من أعلى الصفحة أولًا.", "Pick a server at the top first.") + "</div></div>" + "</div>"; return h; }

    // 1 — تشغيل الستريك والوضع
    h += '<div class="pbsCard"><div class="pbsH"><span class="pbsN">1</span>' + T("التشغيل", "Enable") + "</div>";
    h += '<div class="pbsSub">' + T("لما يكون مطفي، ما ينحسب لأحد يوم.", "When off, no day is counted for anyone.") + "</div>";
    h += '<label>' + T("الحالة", "State") + '</label><select id="pbsOn"><option value="1"' + (on ? " selected" : "") + ">" + T("مشغّل", "On") + '</option><option value="0"' + (on ? "" : " selected") + ">" + T("مطفي", "Off") + "</option></select>";
    h += '<label>' + T("شرط احتساب اليوم", "What counts as a day") + '</label><select id="pbsMode">' +
      '<option value="activity"' + (mode === "activity" ? " selected" : "") + ">" + T("أي رسالة", "Any message") + "</option>" +
      '<option value="media"' + (mode === "media" ? " selected" : "") + ">" + T("رسالة فيها مرفق", "A message with an attachment") + "</option>" +
      '<option value="either"' + (mode === "either" ? " selected" : "") + ">" + T("أي من الاثنين", "Either of the two") + "</option></select>";
    {
      h += '<label>' + T("القنوات (فاضية = كل القنوات)", "Channels (empty = every channel)") + '</label><div class="pbsChips">';
      if (!chans.length) h += '<span class="pbsEmpty">' + T("ما فيه قنوات مضافة.", "No channels added.") + "</span>";
      for (var i = 0; i < chans.length; i++) h += '<span class="pbsChip">' + esc(chLabel(chans[i])) + '<b data-pbsdel="' + esc(chans[i]) + '">×</b></span>';
      h += "</div>";
      h += '<div class="pbsRow"><select id="pbsPick"><option value="">' + T("أضف قناة…", "Add a channel…") + "</option>";
      for (var c = 0; c < (CHANS || []).length; c++) {
        var cid = String(CHANS[c].id || "");
        if (!cid || chans.indexOf(cid) >= 0) continue;
        h += '<option value="' + esc(cid) + '">' + esc("#" + (CHANS[c].name || cid)) + "</option>";
      }
      h += "</select></div>";
    }
    h += '<label>' + T("التذكيرات (وقت محلي، اختياري)", "Reminders (local time, optional)") + "</label>";
    for (var r = 0; r < 3; r++) h += '<div class="pbsMs"><input type="text" id="pbsRem' + r + '" placeholder="—" value="' + esc(rem[r] || "") + '"></div>';
    h += '<div class="pbsRow"><button class="pbsB2" id="pbsSaveMain">' + T("حفظ", "Save") + '</button></div><div class="pbsMsg" id="pbsMsgMain"></div>';
    if (UP) h += '<div class="pbsUp">' + T("آخر حفظ: ", "Last saved: ") + esc(new Date(UP * 1000).toLocaleString()) + "</div>";
    h += "</div>";

    // 2 — الدرع
    h += '<div class="pbsCard"><div class="pbsH"><span class="pbsN">2</span>' + T("الدرع", "Shield") + "</div>";
    h += '<div class="pbsSub">' + T("سعر الدرع بالدايموند. الدرع يستهلك نفسه تلقائيًا إذا غاب العضو يومًا واحدًا.", "Shield price in diamonds. A shield is spent automatically if a member misses one day.") + "</div>";
    h += '<label>' + T("السعر", "Price") + '</label><input type="number" id="pbsPrice" min="0" max="100000" value="' + esc(Number(s.shield_price) || 0) + '">';
    h += '<div class="pbsRow"><button class="pbsB2" id="pbsSaveShield">' + T("حفظ السعر", "Save price") + '</button></div><div class="pbsMsg" id="pbsMsgShield"></div></div>';

    // 3 — المحطات
    h += '<div class="pbsCard"><div class="pbsH"><span class="pbsN">3</span>' + T("المحطات", "Milestones") + "</div>";
    h += '<div class="pbsSub">' + T("كل محطة: عدد أيام + رقم الرتبة اللي تنعطى عندها.", "Each milestone: number of days + the role id granted at it.") + "</div>";
    if (!ms.length) h += '<div class="pbsEmpty">' + T("ما فيه محطات.", "No milestones.") + "</div>";
    for (var m = 0; m < ms.length; m++) {
      h += '<div class="pbsMs"><input type="number" min="1" max="3650" id="pbsMsDays' + m + '" value="' + esc(Number(ms[m].days) || 0) + '" placeholder="7"><input type="text" id="pbsMsRole' + m + '" value="' + esc(ms[m].role || "") + '" placeholder="' + T("رقم الرتبة", "role id") + '"><button class="pbsB1" data-pbsmsdel="' + m + '">×</button></div>';
    }
    h += '<div class="pbsRow"><button class="pbsB1" id="pbsMsAdd">' + T("أضف محطة", "Add milestone") + '</button><button class="pbsB2" id="pbsSaveMs">' + T("حفظ المحطات", "Save milestones") + '</button></div><div class="pbsMsg" id="pbsMsgMs"></div></div>';

    // 4 — آخر ٣٠ يوم
    var chart = (OV && OV.chart) || [];
    var max = 1;
    for (var k = 0; k < chart.length; k++) { if (Number(chart[k].count) > max) max = Number(chart[k].count); }
    h += '<div class="pbsCard"><div class="pbsH"><span class="pbsN">4</span>' + T("آخر ٣٠ يوم", "Last 30 days") + "</div>";
    h += '<div class="pbsSub">' + T("عدد الأعضاء اللي سجّلوا كل يوم.", "Members who recorded each day.") + "</div>";
    if (!chart.length) h += '<div class="pbsEmpty">' + T("ما فيه بيانات بعد.", "No data yet.") + "</div>";
    else {
      h += '<div class="pbsChart">';
      for (var b = 0; b < chart.length; b++) {
        var n = Number(chart[b].count) || 0;
        var hh = Math.round((n / max) * 88) + 4;
        h += '<div class="pbsBar' + (n ? "" : " zero") + '" style="height:' + hh + 'px" title="' + esc(ar(n) + " عضوًا") + '"></div>';
      }
      h += "</div>";
      h += '<div class="pbsLegend"><span>' + T("قبل ٣٠ يوم", "30 days ago") + "</span><span>" + T("اليوم", "Today") + "</span></div>";
    }
    h += "</div>";

    // 5 — لوحة المتصدرين + من ما سجّل اليوم
    var board = (OV && OV.leaderboard) || [];
    h += '<div class="pbsCard"><div class="pbsH"><span class="pbsN">5</span>' + T("المتصدرون", "Leaderboard") + "</div>";
    if (!board.length) h += '<div class="pbsEmpty">' + T("ما فيه أحد بعد.", "Nobody yet.") + "</div>";
    else {
      h += '<div class="pbsList">';
      for (var p = 0; p < board.length && p < 10; p++) {
        h += '<div class="pbsItem"><span>' + esc(who(board[p])) + "</span><span>" + T("الحالي ", "now ") + '<b class="pbsNum">' + ar(board[p].current) + "</b> · " + T("الأطول ", "best ") + ar(board[p].longest) + " · " + T("دروع ", "shields ") + ar(board[p].shields) + "</span></div>";
      }
      h += "</div>";
    }
    var left = (REM && REM.remaining) || [];
    h += '<div class="pbsSub" style="margin-top:14px">' + T("ما سجّلوا اليوم", "Not recorded today") + "</div>";
    if (!left.length) h += '<div class="pbsEmpty">' + T("الكل سجّل اليوم.", "Everyone recorded today.") + "</div>";
    else {
      h += '<div class="pbsList">';
      for (var q = 0; q < left.length && q < 10; q++) h += '<div class="pbsItem"><span>' + esc(who(left[q])) + '</span><span class="pbsNum">' + ar(left[q].current) + "</span></div>";
      if (left.length > 10) h += '<div class="pbsEmpty">' + T("وغيرهم ", "and ") + ar(left.length - 10) + T(" عضوًا", " more") + "</div>";
      h += "</div>";
    }
    h += '<div class="pbsRow"><button class="pbsB1" id="pbsReload">' + T("تحديث", "Refresh") + "</button></div></div>";

    h += "</div>";
    return h;
  }

  function msg(id, text, cls) {
    var el = document.getElementById(id);
    if (!el) return;
    el.className = "pbsMsg" + (cls ? " " + cls : "");
    el.textContent = text || "";
  }

  function save(patch, msgId, btn) {
    if (BUSY) return;
    BUSY = true;
    if (btn) btn.disabled = true;
    msg(msgId, T("جارٍ الحفظ…", "Saving…"), "");
    j("/api/streak/save", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ guild_id: GID, patch: patch }) })
      .then(function (x) {
        BUSY = false;
        if (btn) btn.disabled = false;
        if (x && x.error) { msg(msgId, T("ما انحفظ: ", "Not saved: ") + String(x.message || x.error), "err"); return; }
        if (x && x.updated_at) UP = Number(x.updated_at) || UP;
        msg(msgId, T("انحفظ.", "Saved."), "ok");
        load();
      })
      .catch(function () { BUSY = false; if (btn) btn.disabled = false; msg(msgId, T("ما وصل للسيرفر.", "Did not reach the server."), "err"); });
  }

  function bind() {
    var on = document.getElementById("pbsOn");
    var mode = document.getElementById("pbsMode");
    var pick = document.getElementById("pbsPick");
    var add = document.getElementById("pbsMsAdd");
    var saveMain = document.getElementById("pbsSaveMain");
    var saveShield = document.getElementById("pbsSaveShield");
    var saveMs = document.getElementById("pbsSaveMs");
    var reload = document.getElementById("pbsReload");

    if (mode) mode.onchange = function () { if (ST) ST.mode = mode.value; paint(); };
    if (pick) pick.onchange = function () {
      var v = String(pick.value || "");
      if (!v || !ST) return;
      var list = Array.isArray(ST.channels) ? ST.channels.slice() : [];
      if (list.indexOf(v) < 0) list.push(v);
      ST.channels = list;
      paint();
    };
    if (add) add.onclick = function () {
      if (!ST) return;
      var list = Array.isArray(ST.milestones) ? ST.milestones.slice() : [];
      list.push({ days: 0, role: "" });
      ST.milestones = list;
      paint();
    };
    if (reload) reload.onclick = function () { load(); };
    if (saveMain) saveMain.onclick = function () {
      if (!ST) return;
      var rem = [];
      for (var r = 0; r < 3; r++) { var el = document.getElementById("pbsRem" + r); rem.push(el ? String(el.value || "").trim() : ""); }
      save({ on: on && on.value === "1", mode: mode ? mode.value : "activity", channels: Array.isArray(ST.channels) ? ST.channels : [], reminders: rem }, "pbsMsgMain", saveMain);
    };
    if (saveShield) saveShield.onclick = function () {
      var p = document.getElementById("pbsPrice");
      save({ shield_price: Math.max(0, Math.min(100000, Math.trunc(Number(p && p.value) || 0))) }, "pbsMsgShield", saveShield);
    };
    if (saveMs) saveMs.onclick = function () {
      if (!ST) return;
      var out = [];
      var src = Array.isArray(ST.milestones) ? ST.milestones : [];
      for (var i = 0; i < src.length; i++) {
        var d = document.getElementById("pbsMsDays" + i);
        var ro = document.getElementById("pbsMsRole" + i);
        out.push({ days: Math.max(0, Math.trunc(Number(d && d.value) || 0)), role: String((ro && ro.value) || "").replace(/\D/g, "").slice(0, 25) });
      }
      save({ milestones: out }, "pbsMsgMs", saveMs);
    };
    Array.prototype.forEach.call(document.querySelectorAll("[data-pbsdel]"), function (b) {
      b.onclick = function () {
        var id = String(b.getAttribute("data-pbsdel") || "");
        if (!ST || !Array.isArray(ST.channels)) return;
        ST.channels = ST.channels.filter(function (x) { return String(x) !== id; });
        paint();
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-pbsmsdel]"), function (b) {
      b.onclick = function () {
        var i = Number(b.getAttribute("data-pbsmsdel"));
        if (!ST || !Array.isArray(ST.milestones)) return;
        ST.milestones = ST.milestones.filter(function (x, k) { return k !== i; });
        paint();
      };
    });
  }

  function paint() {
    var v = document.getElementById("view");
    if (!v) return;
    css();
    try {
      v.innerHTML = html();
      bind();
    } catch (e) {
      v.innerHTML = '<div class="card pad" style="text-align:center;padding:30px"><p style="color:#ff9b9b;font-size:12px">خطأ في العرض: ' + esc(String((e && e.message) || e)) + "</p></div>";
    }
  }

  function ensureMenu() {
    try {
      if (document.querySelector("[data-pbstreak-menu]")) return;
      var first = document.querySelector(".drawer a.nav-item") || document.querySelector("a.nav-item");
      if (!first) return;
      var a = first.cloneNode(false);
      a.setAttribute("href", "#/streak");
      a.setAttribute("data-pbstreak-menu", "1");
      a.className = first.className.replace(/\bactive\b/g, "").trim();
      a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="width:18px;height:18px"><path d="M12 3c1.8 3.4 1 5.6-1 7.4C9 12.2 8 14 8 15.8 8 18.7 10 21 12 21s4-2.2 4-5.2c0-4-3-6.6-4-12.8z"></path></svg><span>' + T("الستريك", "Streak") + "</span>";
      if (first.parentNode) first.parentNode.insertBefore(a, first.nextSibling);
    } catch (e) {}
  }

  window.__pbStreakRender = function () {
    css();
    ensureMenu();
    var g = curGid();
    if (g !== GID) { GID = g; ST = null; OV = null; REM = null; UP = 0; }
    if (!GID) { paint(); return; }
    paint();
    load();
  };

  try { [80, 400, 1200, 2500].forEach(function (d) { setTimeout(ensureMenu, d); }); } catch (e) {}
})();

/* ---- app4s.js ---- */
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
    view.innerHTML = '<div class="list">'+'<div class="skel" style="height:240px"></div>'+'</div>';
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

/* ---- guestnav1.js ---- */
/* PromoBot — للزائر غير المسجّل: إخفاء «الأوامر» و«الدليل» من الهيدر ومن أي زر يودّي لهما،
   لأنهما ما يفتحان صفحة إلا بعد تسجيل الدخول. المسجّل يشوفها كما هي. */
(function () {
  if (window.__pbGuestNav) return;
  window.__pbGuestNav = 1;

  function tok() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }

  function hide() {
    if (tok()) return;
    if (window.__pbCmdsPublic || window.__pbDocsPublic) { unhideCmds(); return; }
    ["hCmds", "hDocs", "navCmds", "footDocs"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.style.display = "none";
    });
    var links = document.querySelectorAll('a[href="#/cmds"],a[href="#/docs"]');
    for (var i = 0; i < links.length; i++) links[i].style.display = "none";
  }

  function unhideCmds() {
    var ids = ["hCmds", "navCmds"];
    if (window.__pbDocsPublic) ids.push("hDocs", "footDocs");
    ids.forEach(function (id) { var el = document.getElementById(id); if (el) el.style.display = ""; });
    var ls = document.querySelectorAll('a[href="#/cmds"]' + (window.__pbDocsPublic ? ',a[href="#/docs"]' : ''));
    for (var i = 0; i < ls.length; i++) ls[i].style.display = "";
  }

  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(hide, 80); }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", soon);
  else soon();
  document.addEventListener("hashchange", soon);

  var n = 0, iv = setInterval(function () { hide(); if (++n > 30) clearInterval(iv); }, 800);
})();

/* ---- plans1.js ---- */
/* PromoBot — بطاقات الباقات من /api/plans/catalog نفسها: حدود رقمية، توفير السنة،
   الباقة الحالية، والميزة المدفوعة تظهر مقفولة لغير المشترك (ما فيه زر ميت). */
(function () {
  if (window.__pbPlans1) return;
  window.__pbPlans1 = 1;

  var API = "https://promobot.mohammed3032011q.workers.dev";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(s) { return String(s).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function tok() { try { return localStorage.getItem("promobot_token") || ""; } catch (e) { return ""; } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

  var CHECK = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px"><path d="m4 12.5 5.5 5.5L20 6"></path></svg>';
  var LOCK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px"><rect x="4" y="10" width="16" height="10" rx="2"></rect><path d="M8 10V7a4 4 0 0 1 8 0v3"></path></svg>';

  var ORDER = ["free", "plus", "premium"];

  function featsOf(t) {
    var n = Number(t.chat_channels) || 0;
    return [
      { k: "channels", v: n, label: n === 1 ? T("قناة واحدة للمساعد", "1 assistant channel") : T(ar(n) + " قنوات للمساعد", ar(n) + " assistant channels") },
      { k: "model", v: t.model, label: t.model === "small" ? T("موديل صغير", "Small model") : t.model === "big" ? T("موديل كبير", "Large model") : T("أي موديل متاح", "Any model") },
      { k: "replies", v: t.daily_replies, label: t.daily_replies ? T(ar(t.daily_replies) + " رد لكل عضو في اليوم", ar(t.daily_replies) + " replies per member per day") : "" },
      { k: "persona", v: t.persona, label: T("شخصية للمساعد", "Assistant persona") },
      { k: "embed", v: t.embed, label: T("ردود بإيمبد", "Embed replies") },
      { k: "translate", v: t.translate, label: T("ترجمة الردود", "Reply translation") },
      { k: "random_reply", v: t.random_reply, label: T("يرد من نفسه على رسائل عشوائية", "Replies on its own to random messages") },
      { k: "mention_only", v: t.mention_only, label: T("يرد على المنشن فقط", "Replies only when mentioned") },
      { k: "system_prompt", v: t.system_prompt, label: T("برومبت نظام كامل", "Full system prompt") },
      { k: "image", v: t.image, label: T("توليد صور", "Image generation") },
      { k: "tts", v: t.tts, label: T("رد صوتي", "Voice replies") }
    ];
  }

  var state = { cat: null, cur: "free", signed: false, tax: null, prem: null };

  function priceLine(t) {
    var p = t.price;
    if (!p) return { big: T("مجاني", "Free"), small: T("للأبد", "forever"), note: "" };
    var m = Number(p.monthly) || 0, y = Number(p.yearly) || 0;
    var save = (m && y) ? Math.round((1 - y / (m * 12)) * 100) : 0;
    return { big: ar(m), small: T("دايموند / شهر", "diamonds / month"), note: save > 0 ? T("أو " + ar(y) + " في السنة — توفير " + ar(save) + "٪", "or " + y + " a year — save " + save + "%") : "" };
  }

  function countLabel(n) {
    if (isAR()) return n === 1 ? "ميزة واحدة" : n === 2 ? "ميزتان" : n <= 10 ? ar(n) + " ميزات" : ar(n) + " ميزة";
    return n === 1 ? "1 feature" : n + " features";
  }

  function bestTierFor(key, cat) {
    for (var i = 0; i < ORDER.length; i++) {
      var t = cat[ORDER[i]];
      if (t && t[key]) return t.name;
    }
    return "";
  }

  function cardHTML(k, cat, cur, signed) {
    var t = cat[k];
    if (!t) return "";
    var isCur = k === cur;
    var pl = priceLine(t);
    var hot = k === "premium" ? " hot" : "";
    var locksBy = {};
    var feats = featsOf(t).filter(function (f) { return !!f.label; }).map(function (f) {
      if (f.v) return '<li class="ok"><i>' + CHECK + "</i>" + esc(f.label) + "</li>";
      var by = bestTierFor(f.k, cat) || "";
      if (by) locksBy[by] = (locksBy[by] || 0) + 1;
      return '<li class="lock"><i>' + LOCK + "</i>" + esc(f.label) + "</li>";
    }).join("");
    var lockNote = "";
    var parts = [];
    Object.keys(locksBy).forEach(function (by) { parts.push(countLabel(locksBy[by]) + " " + T("يفتحها " + by, "unlocked by " + by)); });
    if (parts.length) lockNote = '<div class="pr-locknote">' + esc(parts.join(T(" · ", " · "))) + "</div>";
    var badge = isCur ? '<span class="pr-cur">' + esc(T("باقتك الحالية", "Your current plan")) + "</span>" : "";
    var cta;
    if (isCur) cta = '<span class="btn-lp ghost pr-cta is-cur">' + esc(T("باقتك الحالية", "Your current plan")) + "</span>";
    else if (k === "free") cta = '<a class="btn-lp ghost pr-cta" href="https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071" target="_blank" rel="noopener">' + esc(T("ابدأ مجانًا", "Start free")) + "</a>";
    else if (signed) cta = '<a class="btn-lp ' + (k === "premium" ? "primary" : "ghost") + ' pr-cta" href="#/assistant">' + esc(T("رقّي السيرفر", "Upgrade the server")) + "</a>";
    else cta = '<a class="btn-lp ' + (k === "premium" ? "primary" : "ghost") + ' pr-cta" href="' + API + '/auth">' + esc(T("سجّل دخولك للترقية", "Sign in to upgrade")) + "</a>";
    return '<div class="pr-card' + hot + '" data-tier="' + k + '" data-h1badge="1">'
      + '<div class="pr-name">' + esc(k === "premium" ? T("برو", "Pro") : t.name) + badge + "</div>"
      + (k === "free"
          ? '<div class="pr-price pr-freeprice">' + esc(pl.big) + "<small>" + esc(pl.small) + "</small></div>"
          : '<div class="pr-price">' + pl.big + "<small> " + esc(pl.small) + "</small></div>")
      + (pl.note ? '<div class="pr-note pr-save">' + esc(pl.note) + "</div>" : "")
      + '<ul class="pr-feats pr-lim">' + feats + "</ul>"
      + lockNote
      + cta
      + "</div>";
  }

  function memberFeats() {
    var out = [];
    var tx = state.tax;
    if (tx) {
      var base = Number(tx.base), prem = Number(tx.premium);
      var pct = function (v) { return v > 0 && v <= 1 ? Math.round(v * 1000) / 10 : v; };
      base = pct(base); prem = pct(prem);
      if (isFinite(base) && isFinite(prem) && base > 0 && prem >= 0 && prem !== base) {
        out.push(T("ضريبة تحويل " + ar(prem) + "٪ بدل " + ar(base) + "٪", "Transfer tax " + prem + "% instead of " + base + "%"));
      }
    }
    out.push(T("معروضات البروفايل: سيارات وإطارات وخلفيات", "Profile showcase: cars, frames, backgrounds"));
    return out;
  }


  /* ==== p2 design system applied to the landing sections (same tokens as #/pricing) ==== */
  var ALIGN_CSS = [
    ".lp-hero{border-radius:20px!important;border:1px solid rgba(255,255,255,.08)!important;padding:22px 20px!important}",
    ".lp-h1{font-size:34px!important;font-weight:800!important;line-height:1.28!important;letter-spacing:-.4px}",
    ".lp-sub{font-size:13px!important;line-height:1.95!important;color:#a1a1aa!important}",
    ".lp-eyebrow,.lp-eyebrow2{border-radius:999px!important;border:1px solid rgba(255,255,255,.08)!important;font-size:11px!important;font-weight:800!important;padding:5px 11px!important}",
    ".lp-sec{border:1px solid rgba(255,255,255,.06)!important;border-radius:18px!important;padding:18px!important;margin:14px 0!important;background:rgba(255,255,255,.015)}",
    ".lp-sec-head{margin:0 0 14px!important}",
    ".lp-h2{font-size:15px!important;font-weight:800!important;line-height:1.6!important}",
    ".lp-lead{font-size:12px!important;color:#a1a1aa!important}",
    ".lp-stat{border-radius:16px!important;border:1px solid rgba(255,255,255,.06)!important;padding:15px!important}",
    ".lp-why-card{border-radius:16px!important;border:1px solid rgba(255,255,255,.06)!important;padding:16px!important}",
    ".lp-how-step{border-radius:16px!important;border:1px solid rgba(255,255,255,.06)!important;padding:16px!important}",
    ".lp-shot-frame{border-radius:20px!important;border:1px solid rgba(255,255,255,.08)!important}",
    ".lp-cta{border-radius:14px!important}",
    ".pb-p2card{border-radius:16px!important;border:1px solid rgba(255,255,255,.06)!important;padding:16px!important;background:rgba(255,255,255,.015)!important}",
    ".pb-p2card input,.pb-p2card select,.pb-p2card textarea{border-radius:14px!important;border-color:rgba(255,255,255,.06)!important}",
    ".dc1-card,.cm1-cmd{border-radius:16px!important;border:1px solid rgba(255,255,255,.06)!important;padding:16px!important;background:rgba(255,255,255,.015)!important}",
    ".dc1-search,.cm1-search{border-radius:14px!important;border:1px solid rgba(255,255,255,.06)!important}",
    ".dc1-tier,.cm1-tier,.dc1-soon,.cm1-soon,.cm1-soon{border-radius:999px!important;border:1px solid rgba(255,255,255,.08)!important;font-size:11px!important;font-weight:800!important;padding:5px 11px!important}",
    ".dc1-cmd{border-radius:10px!important;border:1px solid rgba(255,255,255,.08)!important}",
    ".dc1-empty,.cm1-empty{border-radius:18px!important;border:1px dashed rgba(255,255,255,.08)!important}"
  ].join("");
  function alignDesign() {
    try {
      if (document.getElementById("pbP2Align")) return;
      var st = document.createElement("style");
      st.id = "pbP2Align";
      st.textContent = ALIGN_CSS;
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }


  /* ==== one number system per page: Arabic-Indic digits everywhere, except command codes / bdi / mono ==== */
  var AR_DIGITS = { "0": "٠", "1": "١", "2": "٢", "3": "٣", "4": "٤", "5": "٥", "6": "٦", "7": "٧", "8": "٨", "9": "٩" };
  function skipNode(el) {
    for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
      var tag = n.tagName;
      if (tag === "BDI" || tag === "CODE" || tag === "PRE" || tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "INPUT" || tag === "OPTION") return true;
      if (n.getAttribute && n.getAttribute("dir") === "ltr") return true;
      var cls = String(n.className || "");
      if (/(^|\s)(mono|pb-mono|cm1-name|dc1-cmd|cm1-soon)(\s|$)/.test(cls)) return true;
    }
    return false;
  }
  function toArabicDigits(s) {
    return String(s)
      .replace(/([0-9])(?:(,)([0-9]))/g, function (m, a, c, b) { return AR_DIGITS[a] + "٬" + AR_DIGITS[b]; })
      .replace(/[0-9]/g, function (d) { return AR_DIGITS[d]; });
  }


  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-lb]") : null;
    if (!b) return;
    LB.metric = b.getAttribute("data-lb");
    LB.data = null; LB.err = 0; LB.loading = 0; LB.code = "";
    var box = document.getElementById("pbLbWrap"); if (box) box.remove();
    lbTick();
  });
  var SUPPORT_INVITE = "https://discord.gg/f79FVyQSFj";
  var SUPPORT_MAIL = "promobotsupport@gmail.com";
  function contactPage() {
    try {
      if (location.hash.indexOf("#/contact") !== 0) return;
      var view = document.getElementById("view");
      if (!view) return;
      if (document.getElementById("pbContactRoot")) return;
      var isEn = document.documentElement.lang === "en";
      var T = function (a, b) { return isEn ? b : a; };
      var card = 'border:1px solid rgba(255,255,255,.06);border-radius:18px;padding:18px;background:rgba(255,255,255,.015);margin:0 0 14px';
      var row = 'display:flex;align-items:center;justify-content:space-between;gap:12px;border:1px solid rgba(255,255,255,.06);border-radius:16px;padding:16px;margin:0 0 10px;text-decoration:none;color:inherit';
      var ttl = 'font-size:15px;font-weight:800;margin:0 0 6px';
      var sub = 'font-size:12px;color:#a1a1aa;line-height:1.9;margin:0';
      var btn = 'border-radius:14px;padding:9px 14px;font-size:12px;font-weight:800;background:#22c55e;color:#04170b;text-decoration:none;white-space:nowrap';
      var html = '<div style="' + card + '">'
        + '<div style="' + ttl + '">' + T("تواصل معنا", "Contact us") + '</div>'
        + '<p style="' + sub + '">' + T("الدعم كله عبر سيرفر ديسكورد — أسرع طريق للرد. البريد للحالات اللي تحتاج مرفقات أو متابعة رسمية.", "Support runs through our Discord server — the fastest way to a reply. Email is for cases that need attachments or an official follow-up.") + '</p>'
        + '</div>'
        + '<a style="' + row + '" href="' + SUPPORT_INVITE + '" target="_blank" rel="noopener"><span><b style="font-size:13px;display:block;margin-bottom:4px">' + T("سيرفر الدعم", "Support server") + '</b><span style="font-size:11.5px;color:#a1a1aa"><bdi dir="ltr">discord.gg/f79FVyQSFj</bdi></span></span><span style="' + btn + '">' + T("افتح ديسكورد", "Open Discord") + '</span></a>'
        + '<a style="' + row + '" href="mailto:' + SUPPORT_MAIL + '"><span><b style="font-size:13px;display:block;margin-bottom:4px">' + T("البريد", "Email") + '</b><span style="font-size:11.5px;color:#a1a1aa" dir="ltr">' + SUPPORT_MAIL + '</span></span><span style="' + btn + '">' + T("أرسل بريد", "Send email") + '</span></a>'
        + '<a style="' + row + '" href="#/status"><span><b style="font-size:13px;display:block;margin-bottom:4px">' + T("حالة الخدمة", "Service status") + '</b><span style="font-size:11.5px;color:#a1a1aa">' + T("أرقام البوت الحالية", "live bot numbers") + '</span></span><span style="' + btn + '">' + T("افتح الحالة", "Open status") + '</span></a>';
      view.innerHTML = html;
      view.setAttribute("data-pbcontact", "1");
    } catch (e) {}
  }




  var ASST = { tries: 0 };
  function assistantKeep() {
    try {
      if (String(location.hash || "").indexOf("#/assistant") !== 0) { ASST.tries = 0; return; }
      var v = document.getElementById("view");
      if (!v) return;
      if (document.getElementById("pbAsstRoot") || v.innerText.indexOf("باقات المساعد") > -1) { ASST.tries = 0; return; }
      if (ASST.tries > 5) return;
      ASST.tries++;
      try { window.dispatchEvent(new HashChangeEvent("hashchange")); } catch (e) { window.dispatchEvent(new Event("hashchange")); }
    } catch (e) {}
  }

  /* ==== assistant packages: the top tier is «برو», never «بريميوم» (that name belongs to personal premium) ==== */
  function assistantRename() {
    try {
      var h = String(location.hash || "");
      if (h.indexOf("#/assistant") !== 0) return;
      var v = document.getElementById("view");
      if (!v) return;
      var w = document.createTreeWalker(v, NodeFilter.SHOW_TEXT, null);
      var node, batch = [];
      while ((node = w.nextNode())) {
        var s = node.nodeValue || "";
        if (s.indexOf("بريميوم") < 0 && s.indexOf("Premium") < 0) continue;
        var p = node.parentElement;
        if (p && /^(BDI|CODE|PRE|INPUT|TEXTAREA|SCRIPT|STYLE)$/.test(p.tagName)) continue;
        batch.push(node);
      }
      for (var i = 0; i < batch.length; i++) {
        batch[i].nodeValue = batch[i].nodeValue.replace(/بريميوم/g, "برو").replace(/Premium/g, "Pro");
      }
    } catch (e) {}
  }

  /* ==== assistant settings entry + keep #/assistant alive on a fresh load ==== */
  function aiNav() {
    try {
      var isEn = document.documentElement.lang === "en";
      var pk = document.getElementById("navPkgs") || document.querySelector('a[href="#/assistant"]');
      var a = document.getElementById("pbAiNav");
      if (!a) {
        if (!pk) return;
        a = document.createElement("a");
        a.id = "pbAiNav";
        a.className = "nav-item";
        a.setAttribute("data-nav", "");
        a.href = "#/ai";
        a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3a3 3 0 0 1 3 3v1h2a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h2V6a3 3 0 0 1 3-3z"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/></svg><span></span><span class="ar"></span>';
        pk.parentNode.insertBefore(a, pk);
      }
      var sp = a.querySelectorAll("span");
      var main = isEn ? "Assistant setup" : "إعداد المساعد";
      var sub = isEn ? "Channels and model" : "القنوات والنموذج";
      if (sp[0] && sp[0].textContent !== main) sp[0].textContent = main;
      if (sp[1] && sp[1].textContent !== sub) sp[1].textContent = sub;
      if (String(location.hash || "").indexOf("#/ai") === 0) a.classList.add("active");
      else a.classList.remove("active");
    } catch (e) {}
  }
  try { setInterval(aiNav, 700); } catch (e) {}
  try { setInterval(function () { try { repinStartRoute(); } catch (e) {} try { assistantKeep(); } catch (e) {} try { assistantRename(); } catch (e) {} }, 800); } catch (e) {}
  var REPIN = { done: 0 };
  function repinStartRoute() {
    try {
      if (REPIN.done) return;
      var s = "";
      try { s = sessionStorage.getItem("pbStartHash") || ""; } catch (e) { s = ""; }
      if (s.indexOf("#/assistant") !== 0) { REPIN.done = 1; return; }
      var now = Date.now();
      if (!REPIN.until) REPIN.until = now + 9000;
      if (now > REPIN.until) { REPIN.done = 1; return; }
      if (String(location.hash || "") !== "#/assistant") location.hash = "#/assistant";
    } catch (e) {}
  }




  function lbNav() {
    try {
      if (document.getElementById("pbLbNav")) return;
      var now = Date.now();
      var cached = null;
      try { cached = JSON.parse(sessionStorage.getItem("pbLbOk") || "null"); } catch (e) {}
      if (!cached || now - cached.at > 600000) {
        fetch(API + "/api/public/leaderboard?metric=diamonds&limit=1", { cache: "no-store" })
          .then(function (r) { return r.json(); })
          .then(function (j) { try { sessionStorage.setItem("pbLbOk", JSON.stringify({ ok: !!(j && j.ok === true), at: Date.now() })); } catch (e) {} if (j && j.ok === true) lbNav(); })
          .catch(function () { try { sessionStorage.setItem("pbLbOk", JSON.stringify({ ok: false, at: Date.now() })); } catch (e) {} });
        if (!cached) return;
      }
      if (!cached || !cached.ok) return;
      var bar = document.querySelector("header .nav, header nav, .topbar .links, header");
      if (!bar) return;
      var a = document.createElement("a");
      a.id = "pbLbNav";
      a.href = "#/leaderboard";
      a.textContent = document.documentElement.lang === "en" ? "Leaderboard" : "الليدربورد";
      a.setAttribute("style", "cursor:pointer");
      var anchorEl = document.getElementById("hCmds") || document.getElementById("navCmds");
      if (anchorEl && anchorEl.parentNode) anchorEl.parentNode.insertBefore(a, anchorEl.nextSibling);
      else bar.appendChild(a);
    } catch (e) {}
  }

  function lbCleanup() {
    try {
      var box = document.getElementById("pbLbWrap");
      if (!box) return;
      if (lbTarget()) return;
      box.remove();
      var v = document.getElementById("view");
      if (v) v.style.display = "";
    } catch (e) {}
  }
  function premiumCleanup() {
    try {
      var box = document.getElementById("pbPremWrap");
      if (!box) return;
      if (location.hash.indexOf("#/premium") === 0) return;
      box.remove();
      var v = document.getElementById("view");
      if (v) v.style.display = "";
    } catch (e) {}
  }
  function tagStatusCards() {
    try {
      var h = location.hash;
      if (h.indexOf("#/status") !== 0 && h.indexOf("#/admin") !== 0) return;
      var cs = document.querySelectorAll("#view .card");
      for (var i = 0; i < cs.length; i++) if (cs[i].className.indexOf("pb-p2card") < 0) cs[i].className += " pb-p2card";
    } catch (e) {}
  }

  function normalizeDigits() {
    try {
      if (document.documentElement.lang === "en") return;
      var roots = document.querySelectorAll("#view, .lp, .p2, #pbPremWrap, #pbContactRoot, #pbLbWrap");
      for (var r = 0; r < roots.length; r++) {
        var w = document.createTreeWalker(roots[r], NodeFilter.SHOW_TEXT, null);
        var node, batch = [];
        while ((node = w.nextNode())) {
          if (!/[0-9]/.test(node.nodeValue)) continue;
          if (skipNode(node.parentElement)) continue;
          batch.push(node);
        }
        for (var i = 0; i < batch.length; i++) batch[i].nodeValue = toArabicDigits(batch[i].nodeValue);
      }
    } catch (e) {}
  }


  function diffLink() {
    try {
      if (location.hash.indexOf("#/pricing") !== 0) return;
      if (document.getElementById("pbDiffLink")) return;
      var host = document.querySelector(".p2-plans") || document.querySelector("#p2") || document.querySelector("#lpPricing");
      if (!host) return;
      var isEn = document.documentElement.lang === "en";
      var a = document.createElement("a");
      a.id = "pbDiffLink";
      a.href = "#/premium";
      a.textContent = isEn ? "What is the difference between the packages?" : "شنو الفرق بين الباقات؟";
      a.setAttribute("style", "display:inline-block;margin:12px 0 0;font-size:12px;font-weight:800;color:#22c55e;text-decoration:none;border:1px solid rgba(34,197,94,.35);border-radius:999px;padding:7px 13px");
      host.parentNode.insertBefore(a, host.nextSibling);
    } catch (e) {}
  }

  function diaStrip() {
    var strip = document.querySelector("#lpPricing .lp-dia-strip");
    if (!strip || !state.prem) return;
    var html = state.prem.map(function (p) {
      var save = Number(p.saving) || 0;
      return '<div class="lp-dia-cell"><b>' + ar(p.price) + "</b><span>" + ar(p.days) + " " + esc(T("يوم", "days")) + "</span>"
        + (save > 0 ? '<i class="pr-diasave">' + esc(T("توفير " + ar(save) + "٪", "save " + save + "%")) + "</i>" : "")
        + "</div>";
    }).join("");
    if (strip.getAttribute("data-sig") !== html) { strip.innerHTML = html; strip.setAttribute("data-sig", html); }
  }

  function diaHead() {
    var strip = document.querySelector("#lpPricing .lp-dia-strip");
    if (!strip) return;
    var feats = memberFeats().map(function (f) { return "<li><i>" + CHECK + "</i>" + esc(f) + "</li>"; }).join("");
    var html = "<b>" + esc(T("بريميوم حسابك", "Your account premium")) + "</b>"
      + "<span>" + esc(T("تفتح ميزاتك أنت في كل سيرفر تكون فيه.", "Unlocks your own perks in every server you are in.")) + "</span>"
      + '<ul class="pr-diafeats">' + feats + "</ul>";
    var head = document.querySelector("#lpPricing .pr-diahead");
    if (head) {
      if (head.getAttribute("data-sig") !== html) { head.innerHTML = html; head.setAttribute("data-sig", html); }
      return;
    }
    head = document.createElement("div");
    head.className = "pr-diahead";
    head.innerHTML = html;
    head.setAttribute("data-sig", html);
    strip.parentNode.insertBefore(head, strip);
  }

  function serverLine() {
    var head = document.querySelector("#lpPricing .lp-sec-head");
    if (!head || head.getAttribute("data-pl1srv") === "1") return;
    var line = document.createElement("div");
    line.className = "pr-ownline";
    line.textContent = T("باقة السيرفر — تفتح ميزات هذا السيرفر.", "Server plan — unlocks this server's features.");
    head.appendChild(line);
    head.setAttribute("data-pl1srv", "1");
  }

  function paint() {
    try { serverLine(); } catch (e) {}
    try { alignDesign(); } catch (e) {}
    try { contactPage(); lbTick(); lbNav(); aiNav(); repinStartRoute(); assistantKeep(); assistantRename(); lbCleanup(); premiumCleanup(); tagStatusCards(); normalizeDigits(); setInterval(function () { contactPage(); lbTick(); lbNav(); aiNav(); assistantKeep(); assistantRename(); lbCleanup(); premiumCleanup(); tagStatusCards(); normalizeDigits(); }, 900); } catch (e) {}
    try { diaStrip(); } catch (e) {}
    try { diffLink(); } catch (e) {}
    try { diaHead(); } catch (e) {}
    var cat = state.cat;
    if (!cat) return;
    var hosts = document.querySelectorAll("#lpPricing .pr-grid, #lpPricing .pr-cards");
    if (!hosts.length) return;
    var html = ORDER.map(function (k) { return cardHTML(k, cat, state.cur, state.signed); }).join("");
    for (var i = 0; i < hosts.length; i++) {
      var h = hosts[i];
      if (h.getAttribute("data-pl1") === "1") continue;
      h.innerHTML = html;
      h.setAttribute("data-pl1", "1");
    }
  }

  function style() {
    if (document.getElementById("pbPlans1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbPlans1CSS";
    st.textContent =
      "#lpPricing .pr-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}" +
      "@media(max-width:900px){#lpPricing .pr-grid{grid-template-columns:1fr}}" +
      "#lpPricing .pr-name{display:flex;align-items:center;gap:8px;flex-wrap:wrap}" +
      ".pr-cur{font-size:11px;font-weight:800;padding:4px 9px;border-radius:999px;background:rgba(0,255,94,.12);color:var(--neon,#00ff5e);border:1px solid rgba(0,255,94,.28)}" +
      ".pr-save{color:var(--gold,#ffcc00);font-weight:700}" +
      "#lpPricing .pr-lim li{display:flex;gap:7px;align-items:flex-start;font-size:12.5px;line-height:1.9}" +
      "#lpPricing .pr-lim li.lock{color:var(--muted,#8b93a1);opacity:.85}" +
      "#lpPricing .pr-freeprice{font-size:19px!important;font-weight:800;display:flex;align-items:baseline;gap:7px;margin:6px 0 10px;line-height:1.4}" +
      "#lpPricing .pr-freeprice small{font-size:12px;font-weight:600;color:var(--muted,#8b93a1)}" +
      ".pr-locknote{margin-top:10px;font-size:11.5px;font-weight:700;color:var(--muted,#8b93a1);border-top:1px dashed rgba(255,255,255,.12);padding-top:8px}" +
      "#lpPricing .pr-cta{display:block;width:100%;text-align:center;justify-content:center;margin-top:14px}" +
      "#lpPricing .pr-cta.is-cur{opacity:.75;cursor:default}" +
      ".pr-ownline{margin-top:6px;font-size:12.5px;font-weight:700;color:var(--neon,#00ff5e)}" +
      ".pr-diahead{max-width:760px;margin:40px auto 14px;padding-top:22px;border-top:1px dashed rgba(255,255,255,.22);text-align:center;display:flex;flex-direction:column;gap:6px}" +
      ".pr-diafeats{list-style:none;margin:8px 0 0;padding:0;display:flex;gap:18px;justify-content:center;flex-wrap:wrap}" +
      ".pr-diasave{display:block;margin-top:3px;font-size:10.5px;font-style:normal;font-weight:700;color:var(--gold,#ffcc00)}" +
      ".pr-diafeats li{font-size:12px;color:var(--muted,#8b93a1);display:flex;gap:6px;align-items:center}" +
      ".pr-diahead b{font-size:14px;color:var(--text,#fff)}" +
      ".pr-diahead span{font-size:11.5px;line-height:1.9;color:var(--muted,#8b93a1)}";
    (document.head || document.documentElement).appendChild(st);
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/plans/catalog", { cache: "no-store" });
      var j = await r.json();
      if (!j || !j.tiers) return;
      state.cat = j.tiers;
    } catch (e) { return; }
    try {
      var rp = await fetch(API + "/api/premium/plans", { cache: "no-store" });
      var jp = await rp.json();
      if (jp && Array.isArray(jp.plans) && jp.plans.length) state.prem = jp.plans;
    } catch (e) {}
    try {
      var rt = await fetch(API + "/api/store/tax", { cache: "no-store" });
      var jt = await rt.json();
      if (jt && jt.tax) state.tax = jt.tax;
    } catch (e) {}
    var t = tok();
    state.signed = !!t;
    state.cur = "free";
    if (t) {
      try {
        var r2 = await fetch(API + "/api/plans/state", { headers: { Authorization: "Bearer " + t }, cache: "no-store" });
        var s2 = await r2.json();
        var g = s2 && s2.guild_plan && s2.guild_plan.tier;
        var a = s2 && s2.plan && s2.plan.tier;
        if (g && ORDER.indexOf(g) >= 0) state.cur = g;
        else if (a && ORDER.indexOf(a) >= 0) state.cur = a;
      } catch (e) {}
    }
    style();
    paint();
  }

  var timer = null;
  function soon() { clearTimeout(timer); timer = setTimeout(function () { style(); paint(); }, 150); }

  function boot() {
    load();
    var host = document.getElementById("view");
    if (host && window.MutationObserver) new MutationObserver(soon).observe(host, { childList: true, subtree: true });
    document.addEventListener("hashchange", function () { setTimeout(load, 250); });
    var n = 0, iv = setInterval(function () { soon(); if (++n > 40) clearInterval(iv); }, 700);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* ---- cmds1.js ---- */
/* PromoBot — صفحة الأوامر العامة: تُبنى من GET /api/public/commands،
   وحالة واضحة لما ما يوصل السجل من البوت. */
(function () {
  if (window.__pbCmds1) return;
  window.__pbCmds1 = 1;
  window.__pbCmdsPublic = 1;

  var API = "https://promobot.mohammed3032011q.workers.dev";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(s) { return String(s).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function tierName(v) {
    return v === "premium" ? T("بريميوم", "Premium") : v === "plus" ? T("بلس", "Plus") : T("مجاني", "Free");
  }
  function norm(s) { return String(s == null ? "" : s).replace(/[\s\u200f\u200e]+/g, " ").replace(/[.،,؛;:!?…]+$/g, "").trim(); }
  function hintTxt(c) {
    var h = norm(c.hint), d = norm(c.description_ar);
    if (!h) return "";
    if (!d) return c.hint;
    if (h === d) return "";
    if (d.indexOf(h) === 0 || h.indexOf(d) === 0) return "";
    return c.hint;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

  var CAT = {
    "Applications": "الاستمارات", "Backup": "النسخ الاحتياطي", "Currency": "الاقتصاد",
    "General": "عام", "Levels": "المستويات", "Moderator": "الإشراف", "Modarator": "الإشراف",
    "Premium": "البريميوم", "Streak": "الستريك", "TempVoice": "الصوت المؤقت", "Utility": "أدوات"
  };
  function catLabel(k) {
    var v = String(k || "").trim();
    if (!v) return isAR() ? "عام" : "General";
    return (isAR() && CAT[v]) ? CAT[v] : v;
  }

  var state = { data: null, q: "", at: 0 };

  function style() {
    if (document.getElementById("pbCmds1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbCmds1CSS";
    st.textContent =
      ".cm1-wrap{max-width:960px;margin:0 auto;padding:8px 0 40px}" +
      ".cm1-head h2{font-size:24px;margin:0 0 6px}" +
      ".cm1-head p{color:var(--muted,#8b93a1);font-size:13px;margin:0 0 16px}" +
      ".cm1-search{width:100%;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);color:inherit;font-size:13.5px;margin-bottom:18px}" +
      ".cm1-cat{margin:22px 0 8px;font-size:13px;font-weight:800;color:var(--neon,#00ff5e)}" +
      ".cm1-cmd{border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:11px 13px;margin-bottom:8px;background:rgba(255,255,255,.02)}" +
      ".cm1-name{font-family:ui-monospace,Menlo,monospace;font-size:13px;font-weight:700;color:#fff;display:flex;align-items:center;gap:8px;flex-wrap:wrap}" +
      ".cm1-tier{font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:999px;border:1px solid rgba(255,255,255,.16);color:var(--muted,#8b93a1)}" +
      ".cm1-tier.paid{color:var(--gold,#ffcc00);border-color:rgba(255,204,0,.35)}" +
      ".cm1-desc{font-size:12.5px;line-height:1.9;color:#cfd5df;margin-top:5px}" +
      ".cm1-soon{font-size:10.5px;font-weight:700;color:#ffcc00;margin-top:5px}" +
      ".cm1-hint{font-size:11.5px;line-height:1.85;color:var(--muted,#8b93a1);margin-top:4px}" +
      ".cm1-meta{font-size:11px;color:var(--muted,#8b93a1);margin-top:6px;display:flex;gap:14px;flex-wrap:wrap}" +
      ".cm1-empty{border:1px dashed rgba(255,255,255,.18);border-radius:14px;padding:26px;text-align:center;color:var(--muted,#8b93a1);font-size:13px;line-height:2}";
    (document.head || document.documentElement).appendChild(st);
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    style();
    var d = state.data;
    var head = '<div class="cm1-head"><h2>' + esc(T("أوامر PromoBot", "PromoBot commands")) + "</h2><p>"
      + esc(d && d.count ? T(ar(d.count) + " أمر، مسجّلة من البوت نفسه.", ar(d.count) + " commands, synced from the bot itself.")
        : T("السجل يُرسله البوت عند الإقلاع.", "The bot sends this list when it starts.")) + "</p></div>";
    if (!d || !d.count) {
      view.innerHTML = '<div class="cm1-wrap">' + head
        + '<div class="cm1-empty">' + esc(T("ما وصلت الأوامر بعد.", "The command list has not arrived yet."))
        + "<br>" + esc(T("هذي الصفحة تُبنى من سجل البوت — أول ما يرسله تظهر الأوامر هنا تلقائيًا.", "This page is built from the bot's registry; the commands appear here as soon as it syncs."))
        + "</div></div>";
      return;
    }
    var q = state.q.trim().toLowerCase();
    var rows = d.commands.filter(function (c) {
      if (!q) return true;
      return (c.name + " " + c.description_ar + " " + (c.aliases || []).join(" ") + " " + c.category).toLowerCase().indexOf(q) > -1;
    });
    var byCat = {};
    rows.forEach(function (c) { var k = catLabel(c.category); (byCat[k] = byCat[k] || []).push(c); });
    var body = Object.keys(byCat).map(function (cat) {
      return '<div class="cm1-cat">' + esc(cat) + "</div>" + byCat[cat].map(function (c) {
        var paid = c.tier && c.tier !== "free";
        var tierTxt = tierName(c.tier);
        var nm = (/^[\/!.]/.test(c.name) || !/^[a-z0-9_-]+$/i.test(c.name)) ? c.name : "/" + c.name;
        return '<div class="cm1-cmd"><div class="cm1-name"><bdi dir="ltr">' + esc(nm) + "</bdi>"
          + '<span class="cm1-tier' + (paid ? " paid" : "") + '">' + esc(tierTxt) + "</span></div>"
          + (c.description_ar ? '<div class="cm1-desc">' + esc(c.description_ar) + "</div>" : "")
          + (hintTxt(c) ? '<div class="cm1-hint">' + esc(hintTxt(c)) + "</div>" : "")
          + (c.tier_planned ? '<div class="cm1-soon">' + esc(T("قريبًا: ", "soon: ") + tierName(c.tier_planned)) + "</div>" : "")
          + '<div class="cm1-meta">'
          + (c.usage && String(c.usage).replace(/^[\/!.]/, "").toLowerCase() !== String(c.name).toLowerCase() ? '<span><bdi dir="ltr">' + esc(c.usage) + "</bdi></span>" : "")
          + (c.permissions ? "<span>" + esc(T("يحتاج: ", "needs: ") + c.permissions) + "</span>" : "")
          + ((c.aliases && c.aliases.length) ? "<span>" + esc(T("اختصارات: ", "aliases: ") + c.aliases.join(" · ")) + "</span>" : "")
          + "</div></div>";
      }).join("");
    }).join("");
    if (!rows.length) body = '<div class="cm1-empty">' + esc(T("ما فيه أمر يطابق بحثك.", "No command matches your search.")) + "</div>";
    view.innerHTML = '<div class="cm1-wrap">' + head
      + '<input class="cm1-search" id="cm1q" placeholder="' + esc(T("ابحث باسم الأمر أو وصفه…", "Search a command or its description…")) + '" value="' + esc(state.q) + '" />'
      + body + "</div>";
    var inp = document.getElementById("cm1q");
    if (inp) {
      inp.addEventListener("input", function () { state.q = inp.value; render(); var i2 = document.getElementById("cm1q"); if (i2) { i2.focus(); i2.setSelectionRange(i2.value.length, i2.value.length); } });
    }
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.commands)) state.data = j;
    } catch (e) { state.data = null; }
    render();
  }

  function isCmds() { return String(location.hash || "").replace(/^#/, "").split("?")[0] === "/cmds"; }

  function tick() { if (isCmds()) render(); }

  function boot() {
    if (isCmds()) load();
    document.addEventListener("hashchange", function () { if (isCmds()) load(); });
    var n = 0, iv = setInterval(function () { tick(); if (++n > 40) clearInterval(iv); }, 700);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* ---- docs1.js ---- */
/* PromoBot — صفحة الدليل العامة: تُبنى من GET /api/public/features (نفس إرسال الأوامر). */
(function () {
  if (window.__pbDocs1) return;
  window.__pbDocs1 = 1;
  window.__pbDocsPublic = 1;

  var API = "https://promobot.mohammed3032011q.workers.dev";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(s) { return String(s).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

  var state = { data: null, q: "" };

  function style() {
    if (document.getElementById("pbDocs1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbDocs1CSS";
    st.textContent =
      ".dc1-wrap{max-width:960px;margin:0 auto;padding:8px 0 40px}" +
      ".dc1-head h2{font-size:24px;margin:0 0 6px}" +
      ".dc1-head p{color:var(--muted,#8b93a1);font-size:13px;margin:0 0 16px}" +
      ".dc1-search{width:100%;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);color:inherit;font-size:13.5px;margin-bottom:18px}" +
      ".dc1-card{border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:13px 15px;margin-bottom:10px;background:rgba(255,255,255,.02)}" +
      ".dc1-title{font-size:14px;font-weight:800;color:#fff;display:flex;gap:8px;align-items:center;flex-wrap:wrap}" +
      ".dc1-tier{font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:999px;border:1px solid rgba(255,255,255,.16);color:var(--muted,#8b93a1)}" +
      ".dc1-tier.paid{color:var(--gold,#ffcc00);border-color:rgba(255,204,0,.35)}" +
      ".dc1-soon{font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:999px;border:1px dashed rgba(255,255,255,.28);color:var(--muted,#8b93a1)}" +
      ".dc1-body{font-size:12.5px;line-height:1.95;color:#cfd5df;margin-top:6px}" +
      ".dc1-meta{font-size:11px;color:var(--muted,#8b93a1);margin-top:8px;display:flex;gap:14px;flex-wrap:wrap}" +
      ".dc1-cmd{font-family:ui-monospace,Menlo,monospace;font-size:11.5px;border:1px solid rgba(255,255,255,.14);border-radius:8px;padding:1px 7px}" +
      ".dc1-empty{border:1px dashed rgba(255,255,255,.18);border-radius:14px;padding:26px;text-align:center;color:var(--muted,#8b93a1);font-size:13px;line-height:2}";
    (document.head || document.documentElement).appendChild(st);
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    style();
    var d = state.data;
    var head = '<div class="dc1-head"><h2>' + esc(T("دليل PromoBot", "PromoBot docs")) + "</h2><p>"
      + esc(d && d.count ? T(ar(d.count) + " ميزة، موصوفة من البوت نفسه.", ar(d.count) + " features, described by the bot itself.")
        : T("الوصف يُرسله البوت مع سجل الأوامر.", "The bot sends this with its command registry.")) + "</p></div>";
    if (!d || !d.count) {
      view.innerHTML = '<div class="dc1-wrap">' + head
        + '<div class="dc1-empty">' + esc(T("ما وصل دليل الميزات بعد.", "The feature guide has not arrived yet."))
        + "<br>" + esc(T("نفس الإرسال اللي يجيب الأوامر يجيب الميزات — أول ما يوصل تظهر هنا.", "The same sync that brings the commands brings the features; they appear here once it lands."))
        + "</div></div>";
      return;
    }
    var q = state.q.trim().toLowerCase();
    var rows = d.features.filter(function (f) {
      if (!q) return true;
      return (f.title_ar + " " + f.what_it_does + " " + (f.commands || []).join(" ")).toLowerCase().indexOf(q) > -1;
    });
    var body = rows.map(function (f) {
      var paid = f.tier && f.tier !== "free";
      var tierTxt = f.tier === "premium" ? T("بريميوم", "Premium") : f.tier === "plus" ? T("بلس", "Plus") : T("مجاني", "Free");
      var planned = String(f.tier_planned || "");
      var planTxt = planned === "premium" ? T("بريميوم", "Premium") : planned === "plus" ? T("بلس", "Plus") : "";
      var soon = (planned && planned !== "free" && planned !== String(f.tier || "")) ? '<span class="dc1-soon">' + esc(T("قريبًا", "soon") + (planTxt ? ": " + planTxt : "")) + "</span>" : "";
      return '<div class="dc1-card"><div class="dc1-title">' + esc(f.title_ar || f.key)
        + '<span class="dc1-tier' + (paid ? " paid" : "") + '">' + esc(tierTxt) + "</span>" + soon + "</div>"
        + (f.what_it_does ? '<div class="dc1-body">' + esc(f.what_it_does) + "</div>" : "")
        + '<div class="dc1-meta">'
        + (f.needs ? "<span>" + esc(T("يحتاج: ", "needs: ") + f.needs) + "</span>" : "")
        + (f.limit ? "<span>" + esc(T("الحد: ", "limit: ") + f.limit) + "</span>" : "")
        + ((f.commands && f.commands.length) ? "<span>" + f.commands.map(function (c) { var lab = String(c); if (!/^[\/!.]/.test(lab) && /^[a-z0-9_-]+$/i.test(lab)) lab = "/" + lab; return '<span class="dc1-cmd"><bdi dir="ltr">' + esc(lab) + "</bdi></span>"; }).join(" ") + "</span>" : "")
        + "</div></div>";
    }).join("");
    if (!rows.length) body = '<div class="dc1-empty">' + esc(T("ما فيه ميزة تطابق بحثك.", "No feature matches your search.")) + "</div>";
    view.innerHTML = '<div class="dc1-wrap">' + head
      + '<input class="dc1-search" id="dc1q" placeholder="' + esc(T("ابحث في الميزات…", "Search the features…")) + '" value="' + esc(state.q) + '" />'
      + body + "</div>";
    var inp = document.getElementById("dc1q");
    if (inp) inp.addEventListener("input", function () { state.q = inp.value; render(); var i2 = document.getElementById("dc1q"); if (i2) { i2.focus(); i2.setSelectionRange(i2.value.length, i2.value.length); } });
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/features", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.features)) state.data = j;
    } catch (e) { state.data = null; }
    render();
  }

  function isDocs() { return String(location.hash || "").replace(/^#/, "").split("?")[0] === "/docs"; }

  function boot() {
    if (isDocs()) load();
    document.addEventListener("hashchange", function () { if (isDocs()) load(); });
    var n = 0, iv = setInterval(function () { if (isDocs()) render(); if (++n > 40) clearInterval(iv); }, 700);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* ---- templates1.js ---- */
/* PromoBot — صفحة القوالب: المحتوى من سجل أوامر البوت نفسه (/template). */
(function () {
  if (window.__pbTpl1) return;
  window.__pbTpl1 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var INVITE = "https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(s) { return String(s).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function isTpl() { return String(location.hash || "").replace(/^#/, "").split("?")[0] === "/templates"; }


  try { if (String(location.hash || "").replace(/^#/, "").split("?")[0] === "/templates") window.__pbTplWanted = 1; } catch (e) {}
  var NAMES = [
    { k: "gaming", ar: "قيمنق", en: "Gaming" },
    { k: "community", ar: "مجتمع", en: "Community" },
    { k: "creator", ar: "صانع محتوى", en: "Creator" },
    { k: "store", ar: "متجر", en: "Store" }
  ];
  var ICON = {
    gaming: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="7" width="20" height="10" rx="4"/><path d="M7 10v4M5 12h4M16 11h.01M18.5 13h.01"/></svg>',
    community: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M21 20c0-2.5-1.7-4.6-4-5.2"/></svg>',
    creator: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 10l4.5-2.5v9L15 14z"/><rect x="3" y="6" width="12" height="12" rx="3"/></svg>',
    store: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h16l-1 12H5L4 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>'
  };
  var state = { cmd: null, at: 0 };

  function style() {
    if (document.getElementById("pbTpl1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbTpl1CSS";
    st.textContent =
      ".tp1-wrap{max-width:960px;margin:0 auto;padding:8px 0 40px}" +
      ".tp1-hero{border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:22px 20px;background:rgba(0,255,94,.04);margin-bottom:18px}" +
      ".tp1-hero h2{font-size:26px;margin:0 0 8px}" +
      ".tp1-hero p{color:#cfd5df;font-size:13.5px;line-height:2;margin:0}" +
      ".tp1-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}" +
      "@media(max-width:760px){.tp1-grid{grid-template-columns:1fr}}" +
      ".tp1-card{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px;background:rgba(255,255,255,.02)}" +
      ".tp1-ico{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;color:var(--neon,#00ff5e);border:1px solid rgba(0,255,94,.25);background:rgba(0,255,94,.06);margin-bottom:10px}" +
      ".tp1-name{font-size:15px;font-weight:800;margin-bottom:6px}" +
      ".tp1-sub{font-size:12.5px;color:var(--muted,#8b93a1);line-height:1.9}" +
      ".tp1-steps{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px;margin-top:14px;background:rgba(255,255,255,.02)}" +
      ".tp1-steps h3{font-size:14px;margin:0 0 10px}" +
      ".tp1-step{display:flex;gap:10px;font-size:12.5px;line-height:1.95;color:#cfd5df;margin-bottom:8px}" +
      ".tp1-code{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#fff;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:2px 7px;direction:ltr;display:inline-block}" +
      ".tp1-cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}" +
      ".tp1-btn{display:inline-flex;align-items:center;gap:8px;border-radius:14px;padding:11px 18px;font-size:13px;font-weight:800;text-decoration:none;background:var(--neon,#00ff5e);color:#04170b}" +
      ".tp1-btn.ghost{background:transparent;color:inherit;border:1px solid rgba(255,255,255,.16)}" +
      ".tp1-src{font-size:11px;color:var(--muted,#8b93a1);margin-top:12px}";
    (document.head || document.documentElement).appendChild(st);
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    var host = document.getElementById("pbTplWrap") || document.getElementById("pbVfWrap");
    if (!host) {
      host = document.createElement("div");
      host.id = "pbTplWrap";
      view.parentNode.insertBefore(host, view.nextSibling);
    }
    view.style.display = "none";
    view = host;
    style();
    var c = state.cmd;
    var desc = c && c.description_ar ? c.description_ar : T("قوالب سيرفر جاهزة مع معاينة قبل التطبيق.", "Ready-made server templates with a preview before applying.");
    var html = '<div class="tp1-wrap">'
      + '<div class="tp1-hero"><h2>' + esc(T("القوالب", "Templates")) + "</h2><p>" + esc(desc) + "</p></div>"
      + '<div class="tp1-grid">';
    for (var i = 0; i < NAMES.length; i++) {
      var n = NAMES[i];
      html += '<div class="tp1-card"><div class="tp1-ico">' + ICON[n.k] + "</div>"
        + '<div class="tp1-name">' + esc(T(n.ar, n.en)) + "</div>"
        + '<div class="tp1-sub">' + esc(T("قالب جاهز — عاينه قبل التطبيق.", "A ready template — preview it before applying.")) + "</div></div>";
    }
    html += "</div>"
      + '<div class="tp1-steps"><h3>' + esc(T("كيف تطبّق قالب؟", "How to apply a template?")) + "</h3>"
      + '<div class="tp1-step"><b>١</b><span><span class="tp1-code">/template list</span> ' + esc(T("تعرض القوالب الأربعة.", "lists the four templates.")) + "</span></div>"
      + '<div class="tp1-step"><b>٢</b><span><span class="tp1-code">/template preview</span> ' + esc(T("معاينة القالب قبل أي تغيير.", "preview before anything changes.")) + "</span></div>"
      + '<div class="tp1-step"><b>٣</b><span><span class="tp1-code">/template apply</span> ' + esc(T("يطبّق القالب على السيرفر.", "applies it to the server.")) + "</span></div>"
      + '<div class="tp1-cta"><a class="tp1-btn" href="' + INVITE + '" target="_blank" rel="noopener">' + esc(T("أضف البوت", "Add the bot")) + "</a>"
      + '<a class="tp1-btn ghost" href="#/cmds">' + esc(T("كل الأوامر", "All commands")) + "</a></div>"
      + '<div class="tp1-src">' + esc(T("الوصف مأخوذ من سجل أوامر البوت نفسه.", "The description comes from the bot's own command registry.")) + "</div></div></div>";
    view.innerHTML = html;
    view.setAttribute("data-pbtpl", "1");
    view.setAttribute("data-pbtpl", "1");
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.commands)) {
        for (var i = 0; i < j.commands.length; i++) if (j.commands[i].name === "template") { state.cmd = j.commands[i]; break; }
      }
    } catch (e) {}
    if (isTpl()) render();
  }

  function nav() {
    try {
      if (document.getElementById("pbTplNav")) return;
      var anchor = document.getElementById("navCmds");
      if (!anchor || !anchor.parentNode) return;
      var a = document.createElement("a");
      a.className = "nav-item";
      a.setAttribute("data-nav", "");
      a.id = "pbTplNav";
      a.href = "#/templates";
      a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M9 9v11"/></svg><span></span><span class="ar"></span>';
      var sp = a.querySelectorAll("span");
      if (sp[0]) sp[0].textContent = T("القوالب", "Templates");
      if (sp[1]) sp[1].textContent = T("قوالب سيرفر جاهزة", "Ready-made servers");
      anchor.parentNode.insertBefore(a, anchor.nextSibling);
    } catch (e) {}
  }
  function active() {
    var a = document.getElementById("pbTplNav");
    if (!a) return;
    if (isTpl()) a.classList.add("active"); else a.classList.remove("active");
  }
  var REPIN_UNTIL = Date.now() + 25000; var REPIN_OK = 0; /* REPIN_PAGES2 */
  function repin() {
    try {
      var st = sessionStorage.getItem("pbStartHash") || "";
      if (st.indexOf("#/templates") !== 0) return;
      if (document.querySelector("[data-pbtpl]") && String(location.hash || "") === "#/templates") { REPIN_OK++; if (REPIN_OK >= 3) REPIN_UNTIL = 0; return; }
      if (Date.now() > REPIN_UNTIL) return;
      if (String(location.hash || "") !== "#/templates") location.hash = "#/templates";
    } catch (e) {}
  }
  function tick() {
    repin();
    nav(); active();
    try {
      if (window.__pbTplWanted) {
        try { if (location.hash !== "#/templates") history.replaceState(null, "", "#/templates"); } catch (e) {}
        var host = document.getElementById("pbTplWrap");
        if (!host || !host.getAttribute("data-pbtpl")) render();
      }
    } catch (e) {}
  }

  function cleanup() {
    try {
      var host = document.getElementById("pbTplWrap");
      if (host) host.remove();
      var v = document.getElementById("view");
      if (v) v.style.display = "";
    } catch (e) {}
  }

  function boot() {
    try {
      var st = sessionStorage.getItem("pbStartHash") || "";
      if (st.indexOf("#/templates") === 0) window.__pbTplWanted = 1;
    } catch (e) {}
    document.addEventListener("click", function (e) {
      try {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#/"]') : null;
        if (!a) return;
        var h = a.getAttribute("href") || "";
        if (h.indexOf("#/templates") === 0) { window.__pbTplWanted = 1; return; }
        window.__pbTplWanted = 0; cleanup();
      } catch (_) {}
    }, true);

    load();
    document.addEventListener("hashchange", function () { setTimeout(function () { if (isTpl()) { render(); } }, 120); });
    try { setInterval(tick, 900); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

/* ---- verify1.js ---- */
/* PromoBot — صفحة التحقق: المحتوى من سجل أوامر البوت نفسه (/verify). */
(function () {
  if (window.__pbVf1) return;
  window.__pbVf1 = 1;
  try { if (String(location.hash || "").replace(/^#/, "").split("?")[0] === "/verify") window.__pbVfWanted = 1; } catch (e) {}
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var INVITE = "https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071";
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function isVf() { return String(location.hash || "").replace(/^#/, "").split("?")[0] === "/verify"; }
  var state = { cmd: null };

  function style() {
    if (document.getElementById("pbVf1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbVf1CSS";
    st.textContent =
      ".vf1-wrap{max-width:880px;margin:0 auto;padding:8px 0 40px}" +
      ".vf1-hero{border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:22px 20px;background:rgba(0,255,94,.04);margin-bottom:16px}" +
      ".vf1-hero h2{font-size:26px;margin:0 0 8px}" +
      ".vf1-hero p{color:#cfd5df;font-size:13.5px;line-height:2;margin:0}" +
      ".vf1-card{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px;background:rgba(255,255,255,.02);margin-bottom:12px}" +
      ".vf1-card h3{font-size:14px;margin:0 0 10px}" +
      ".vf1-step{display:flex;gap:10px;font-size:12.5px;line-height:1.95;color:#cfd5df;margin-bottom:8px}" +
      ".vf1-code{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#fff;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:2px 7px;direction:ltr;display:inline-block}" +
      ".vf1-cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}" +
      ".vf1-btn{display:inline-flex;align-items:center;gap:8px;border-radius:14px;padding:11px 18px;font-size:13px;font-weight:800;text-decoration:none;background:var(--neon,#00ff5e);color:#04170b}" +
      ".vf1-btn.ghost{background:transparent;color:inherit;border:1px solid rgba(255,255,255,.16)}" +
      ".vf1-src{font-size:11px;color:var(--muted,#8b93a1);margin-top:12px}";
    (document.head || document.documentElement).appendChild(st);
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    var host = document.getElementById("pbTplWrap") || document.getElementById("pbVfWrap");
    if (!host) {
      host = document.createElement("div");
      host.id = "pbVfWrap";
      view.parentNode.insertBefore(host, view.nextSibling);
    }
    view.style.display = "none";
    view = host;
    style();
    var c = state.cmd;
    var desc = c && c.description_ar ? c.description_ar : T("نظام التحقق بكابتشا محلية (بلا خدمة خارجية).", "A local captcha verification system, with no external service.");
    var html = '<div class="vf1-wrap">'
      + '<div class="vf1-hero"><h2>' + esc(T("التحقق", "Verification")) + "</h2><p>" + esc(desc) + "</p></div>"
      + '<div class="vf1-card"><h3>' + esc(T("التشغيل", "Setup")) + "</h3>"
      + '<div class="vf1-step"><b>١</b><span><span class="vf1-code">/verify setup</span> ' + esc(T("يشغّل التحقق على السيرفر.", "turns verification on for the server.")) + "</span></div>"
      + '<div class="vf1-step"><b>٢</b><span><span class="vf1-code">/verify status</span> ' + esc(T("يعرض حالة التحقق الحالية.", "shows the current verification state.")) + "</span></div>"
      + '<div class="vf1-cta"><a class="vf1-btn" href="' + INVITE + '" target="_blank" rel="noopener">' + esc(T("أضف البوت", "Add the bot")) + "</a>"
      + '<a class="vf1-btn ghost" href="#/cmds">' + esc(T("كل الأوامر", "All commands")) + "</a></div>"
      + '<div class="vf1-src">' + esc(T("الوصف مأخوذ من سجل أوامر البوت نفسه.", "The description comes from the bot's own command registry.")) + "</div></div></div>";
    view.innerHTML = html;
    view.setAttribute("data-pbvf", "1");
    view.setAttribute("data-pbvf", "1");
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.commands)) {
        for (var i = 0; i < j.commands.length; i++) if (j.commands[i].name === "verify") { state.cmd = j.commands[i]; break; }
      }
    } catch (e) {}
    if (isVf()) render();
  }

  function nav() {
    try {
      if (document.getElementById("pbVfNav")) return;
      var anchor = document.getElementById("pbTplNav") || document.getElementById("navCmds");
      if (!anchor || !anchor.parentNode) return;
      var a = document.createElement("a");
      a.className = "nav-item";
      a.setAttribute("data-nav", "");
      a.id = "pbVfNav";
      a.href = "#/verify";
      a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-3z"/><path d="m9 12 2 2 4-4"/></svg><span></span><span class="ar"></span>';
      var sp = a.querySelectorAll("span");
      if (sp[0]) sp[0].textContent = T("التحقق", "Verification");
      if (sp[1]) sp[1].textContent = T("كابتشا محلية", "Local captcha");
      anchor.parentNode.insertBefore(a, anchor.nextSibling);
    } catch (e) {}
  }
  function active() {
    var a = document.getElementById("pbVfNav");
    if (!a) return;
    if (isVf()) a.classList.add("active"); else a.classList.remove("active");
  }
  var REPIN_UNTIL = Date.now() + 25000; var REPIN_OK = 0; /* REPIN_PAGES2 */
  function repin() {
    try {
      var st = sessionStorage.getItem("pbStartHash") || "";
      if (st.indexOf("#/verify") !== 0) return;
      if (document.querySelector("[data-pbvf]") && String(location.hash || "") === "#/verify") { REPIN_OK++; if (REPIN_OK >= 3) REPIN_UNTIL = 0; return; }
      if (Date.now() > REPIN_UNTIL) return;
      if (String(location.hash || "") !== "#/verify") location.hash = "#/verify";
    } catch (e) {}
  }
  function tick() {
    repin();
    nav(); active();
    try {
      if (window.__pbVfWanted) {
        try { if (location.hash !== "#/verify") history.replaceState(null, "", "#/verify"); } catch (e) {}
        var host = document.getElementById("pbVfWrap");
        if (!host || !host.getAttribute("data-pbvf")) render();
      }
    } catch (e) {}
  }

  function cleanup() {
    try {
      var host = document.getElementById("pbVfWrap");
      if (host) host.remove();
      var v = document.getElementById("view");
      if (v) v.style.display = "";
    } catch (e) {}
  }

  function boot() {
    try {
      var st = sessionStorage.getItem("pbStartHash") || "";
      if (st.indexOf("#/verify") === 0) window.__pbVfWanted = 1;
    } catch (e) {}
    document.addEventListener("click", function (e) {
      try {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#/"]') : null;
        if (!a) return;
        var h = a.getAttribute("href") || "";
        if (h.indexOf("#/verify") === 0) { window.__pbVfWanted = 1; return; }
        window.__pbVfWanted = 0; cleanup();
      } catch (_) {}
    }, true);

    load();
    document.addEventListener("hashchange", function () { setTimeout(function () { if (isVf()) render(); }, 120); });
    try { setInterval(tick, 900); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();


  try { if (String(location.hash || "").replace(/^#/, "").split("?")[0] === "/verify") window.__pbVfWanted = 1; } catch (e) {}

/* ---- build1.js ---- */
/* PromoBot — صفحة بناء السيرفر: المحتوى من سجل أوامر البوت نفسه (/build). */
(function () {
  if (window.__pbBd1) return;
  window.__pbBd1 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var INVITE = "https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071";
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  var ROUTE = "/build";
  function isBd() { return String(location.hash || "").replace(/^#/, "").split("?")[0] === ROUTE; }
  try { if (String(location.hash || "").replace(/^#/, "").split("?")[0] === ROUTE) window.__pbBdWanted = 1; } catch (e) {}

  var PARTS = [
    { ar: "أقسام", en: "Categories", ic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>' },
    { ar: "رومات", en: "Channels", ic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 4L8 20M16 4l-2 16M4 9h16M3 15h16"/></svg>' },
    { ar: "رتب", en: "Roles", ic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 4v6c0 4-3 7-7 8-4-1-7-4-7-8V7l7-4z"/><path d="M9 12l2 2 4-4"/></svg>' },
    { ar: "صلاحيات", en: "Permissions", ic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/></svg>' },
    { ar: "إيمبدات", en: "Embeds", ic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 9h7M7 13h10M7 16h5"/></svg>' },
    { ar: "قوانين", en: "Rules", ic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 3h10a2 2 0 0 1 2 2v16H5V5a2 2 0 0 1 2-2z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>' }
  ];
  var TYPES = [
    { ar: "قيمنق", en: "Gaming", k: "gaming" },
    { ar: "مجتمع", en: "Community", k: "community" },
    { ar: "صانع محتوى", en: "Creator", k: "creator" },
    { ar: "متجر", en: "Store", k: "store" }
  ];
  var state = { cmd: null };

  function style() {
    if (document.getElementById("pbBd1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbBd1CSS";
    st.textContent =
      ".bd1-wrap{max-width:960px;margin:0 auto;padding:8px 0 40px}" +
      ".bd1-hero{border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:24px 20px;background:radial-gradient(120% 120% at 100% 0%,rgba(0,255,94,.10),rgba(0,255,94,.02));margin-bottom:18px}" +
      ".bd1-hero h2{font-size:27px;margin:0 0 8px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}" +
      ".bd1-hero p{color:#cfd5df;font-size:13.5px;line-height:2;margin:0}" +
      ".bd1-tag{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#00ff5e;border:1px solid rgba(0,255,94,.3);background:rgba(0,255,94,.08);border-radius:8px;padding:2px 8px;direction:ltr;display:inline-block}" +
      ".bd1-h3{font-size:14px;margin:20px 0 10px;color:#fff}" +
      ".bd1-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}" +
      "@media(max-width:760px){.bd1-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}" +
      ".bd1-card{border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:14px;background:rgba(255,255,255,.02);display:flex;align-items:center;gap:10px}" +
      ".bd1-ico{width:32px;height:32px;border-radius:9px;display:flex;align-items:center;justify-content:center;color:var(--neon,#00ff5e);border:1px solid rgba(0,255,94,.25);background:rgba(0,255,94,.06);flex:0 0 auto}" +
      ".bd1-name{font-size:13.5px;font-weight:800}" +
      ".bd1-steps{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px;margin-top:14px;background:rgba(255,255,255,.02)}" +
      ".bd1-step{display:flex;gap:10px;font-size:12.5px;line-height:1.95;color:#cfd5df;margin-bottom:8px}" +
      ".bd1-step b{color:#00ff5e}" +
      ".bd1-code{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#fff;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:2px 7px;direction:ltr;display:inline-block}" +
      ".bd1-types{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}" +
      ".bd1-type{font-size:12.5px;border:1px solid rgba(0,255,94,.25);color:#dfffe9;background:rgba(0,255,94,.05);border-radius:999px;padding:6px 12px}" +
      ".bd1-cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}" +
      ".bd1-btn{display:inline-flex;align-items:center;gap:8px;border-radius:14px;padding:11px 18px;font-size:13px;font-weight:800;text-decoration:none;background:var(--neon,#00ff5e);color:#04170b}" +
      ".bd1-btn.ghost{background:transparent;color:inherit;border:1px solid rgba(255,255,255,.16)}" +
      ".bd1-src{font-size:11px;color:var(--muted,#8b93a1);margin-top:12px}";
    (document.head || document.documentElement).appendChild(st);
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    var host = document.getElementById("pbBdWrap");
    if (!host) {
      host = document.createElement("div");
      host.id = "pbBdWrap";
      view.parentNode.insertBefore(host, view.nextSibling);
    }
    view.style.display = "none";
    view = host;
    style();
    var c = state.cmd;
    var desc = c && c.description_ar ? c.description_ar : T("يبني سيرفر كامل حسب نوعه.", "Builds a complete server by type.");
    var html = '<div class="bd1-wrap">'
      + '<div class="bd1-hero"><h2>' + esc(T("بناء السيرفر", "Server builder")) + ' <span class="bd1-tag">' + esc(T("بدون أوامر", "No commands")) + '</span></h2><p>' + esc(desc) + "</p></div>"
      + '<div class="bd1-h3">' + esc(T("وش يبني لك؟", "What it builds")) + "</div><div class=\"bd1-grid\">";
    for (var i = 0; i < PARTS.length; i++) {
      html += '<div class="bd1-card"><div class="bd1-ico">' + PARTS[i].ic + '</div><div class="bd1-name">' + esc(T(PARTS[i].ar, PARTS[i].en)) + "</div></div>";
    }
    html += "</div>"
      + '<div class="bd1-h3">' + esc(T("الأنواع", "Types")) + "</div>"
      + '<div class="bd1-types">';
    for (var j = 0; j < TYPES.length; j++) html += '<span class="bd1-type">' + esc(T(TYPES[j].ar, TYPES[j].en)) + "</span>";
    html += "</div>"
      + '<div class="bd1-steps">'
      + '<div class="bd1-step"><b>' + T("١", "1") + '</b><span>' + esc(T("كلّم المساعد في ديسكورد وقل له: ابنِ سيرفر قيمنق.", "Talk to the assistant in Discord and say: build me a gaming server.")) + "</span></div>"
      + '<div class="bd1-step"><b>' + T("٢", "2") + '</b><span>' + esc(T("أرسل له صورة سيرفر يعجبك وقل له: ابنِ مثلها.", "Send it a screenshot of a server you like and say: build one like this.")) + "</span></div>"
      + '<div class="bd1-step"><b>' + T("٣", "3") + '</b><span>' + esc(T("المساعد يبني ويأكد لك.", "The assistant builds it and confirms with you.")) + "</span></div>"
      + '<div class="bd1-cta"><a class="bd1-btn" href="' + INVITE + '" target="_blank" rel="noopener">' + esc(T("أضف البوت", "Add the bot")) + "</a>"
      + '<a class="bd1-btn ghost" href="#/templates">' + esc(T("القوالب", "Templates")) + "</a>"
      + '<a class="bd1-btn ghost" href="#/cmds">' + esc(T("كل الأوامر", "All commands")) + "</a></div>"
      + '<div class="bd1-src">' + esc(T("الوصف مأخوذ من وصف الميزة عند البوت نفسه.", "The description comes from the bot's own feature description.")) + "</div></div></div>";
    view.innerHTML = html;
    view.setAttribute("data-pbbd", "1");
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.commands)) {
        for (var i = 0; i < j.commands.length; i++) if (j.commands[i].name === "build") { state.cmd = j.commands[i]; break; }
      }
    } catch (e) {}
    if (isBd()) render();
  }

  function nav() {
    try {
      if (document.getElementById("pbBdNav")) return;
      var anchor = document.getElementById("pbVfNav") || document.getElementById("navCmds");
      if (!anchor || !anchor.parentNode) return;
      var a = document.createElement("a");
      a.className = "nav-item";
      a.setAttribute("data-nav", "");
      a.id = "pbBdNav";
      a.href = "#" + ROUTE;
      a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg><span></span><span class="ar"></span>';
      var sp = a.querySelectorAll("span");
      if (sp[0]) sp[0].textContent = T("بناء السيرفر", "Build");
      if (sp[1]) sp[1].textContent = T("سيرفر كامل بضغطة", "A full server in one command");
      anchor.parentNode.insertBefore(a, anchor.nextSibling);
    } catch (e) {}
  }
  function active() {
    var a = document.getElementById("pbBdNav");
    if (!a) return;
    if (isBd()) a.classList.add("active"); else a.classList.remove("active");
  }
  function tick() {
    nav(); active();
    try {
      if (window.__pbBdWanted) {
        try { if (location.hash !== "#" + ROUTE) history.replaceState(null, "", "#" + ROUTE); } catch (e) {}
        var host = document.getElementById("pbBdWrap");
        if (!host || !host.getAttribute("data-pbbd")) render();
      }
    } catch (e) {}
  }
  function cleanup() {
    try {
      var host = document.getElementById("pbBdWrap");
      if (host) host.remove();
      var v = document.getElementById("view");
      if (v) v.style.display = "";
    } catch (e) {}
  }
  function boot() {
    try {
      var st = sessionStorage.getItem("pbStartHash") || "";
      if (st.indexOf("#" + ROUTE) === 0) window.__pbBdWanted = 1;
    } catch (e) {}
    document.addEventListener("click", function (e) {
      try {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#/"]') : null;
        if (!a) return;
        var h = a.getAttribute("href") || "";
        if (h.indexOf("#" + ROUTE) === 0) { window.__pbBdWanted = 1; return; }
        window.__pbBdWanted = 0; cleanup();
      } catch (_) {}
    }, true);
    load();
    document.addEventListener("hashchange", function () { setTimeout(function () { if (isBd()) render(); }, 120); });
    try { setInterval(tick, 900); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

/* ---- makeover1.js ---- */
/* PromoBot — صفحة تجميل السيرفر: تقرأ /makeover من سجل أوامر البوت. ما فيه محتوى مخترع. */
(function () {
  if (window.__pbMo1) return;
  window.__pbMo1 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var INVITE = "https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914538071";
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  var ROUTE = "/makeover";
  function isMo() { return String(location.hash || "").replace(/^#/, "").split("?")[0] === ROUTE; }
  try { if (String(location.hash || "").replace(/^#/, "").split("?")[0] === ROUTE) window.__pbMoWanted = 1; } catch (e) {}
  var state = { cmd: null, loaded: false };

  function style() {
    if (document.getElementById("pbMo1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbMo1CSS";
    st.textContent =
      ".mo1-wrap{max-width:900px;margin:0 auto;padding:8px 0 40px}" +
      ".mo1-hero{border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:24px 20px;background:radial-gradient(120% 120% at 100% 0%,rgba(0,255,94,.10),rgba(0,255,94,.02));margin-bottom:16px}" +
      ".mo1-hero h2{font-size:27px;margin:0 0 8px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}" +
      ".mo1-hero p{color:#cfd5df;font-size:13.5px;line-height:2;margin:0}" +
      ".mo1-tag{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#00ff5e;border:1px solid rgba(0,255,94,.3);background:rgba(0,255,94,.08);border-radius:8px;padding:2px 8px;direction:ltr;display:inline-block}" +
      ".mo1-note{border:1px dashed rgba(0,255,94,.28);border-radius:16px;padding:16px;background:rgba(0,255,94,.03);font-size:12.8px;line-height:2;color:#cfd5df}" +
      ".mo1-note b{color:#fff}" +
      ".mo1-steps{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px;margin-top:14px;background:rgba(255,255,255,.02)}" +
      ".mo1-step{display:flex;gap:10px;font-size:12.5px;line-height:1.95;color:#cfd5df;margin-bottom:8px}" +
      ".mo1-step b{color:#00ff5e}" +
      ".mo1-code{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:#fff;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:2px 7px;direction:ltr;display:inline-block}" +
      ".mo1-cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}" +
      ".mo1-btn{display:inline-flex;align-items:center;gap:8px;border-radius:14px;padding:11px 18px;font-size:13px;font-weight:800;text-decoration:none;background:var(--neon,#00ff5e);color:#04170b}" +
      ".mo1-btn.ghost{background:transparent;color:inherit;border:1px solid rgba(255,255,255,.16)}" +
      ".mo1-src{font-size:11px;color:var(--muted,#8b93a1);margin-top:12px}";
    (document.head || document.documentElement).appendChild(st);
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    var host = document.getElementById("pbMoWrap");
    if (!host) {
      host = document.createElement("div");
      host.id = "pbMoWrap";
      view.parentNode.insertBefore(host, view.nextSibling);
    }
    view.style.display = "none";
    view = host;
    style();
    var c = state.cmd;
    var body;
    if (c && c.description_ar) {
      body = '<div class="mo1-steps">'
        + '<div class="mo1-step"><b>١</b><span><span class="mo1-code">' + esc(c.usage || "/makeover") + "</span></span></div>"
        + (c.hint ? '<div class="mo1-step"><b>٢</b><span>' + esc(c.hint) + "</span></div>" : "")
        + '<div class="mo1-step"><b>٣</b><span>' + esc(T("البوت ينفّذ التجميل على السيرفر.", "the bot applies the makeover to the server.")) + "</span></div>"
        + "</div>";
    } else {
      body = '<div class="mo1-note">'
        + esc(T("الأمر /makeover ما وصل سجل أوامر البوت بعد.", "The /makeover command has not reached the bot's command registry yet."))
        + "<br><b>" + esc(T("هذه الصفحة ما تعرض أي تفاصيل مخترعة — أول ما يسجّل البوت الأمر تظهر تفاصيله هنا تلقائيًا.", "Nothing here is invented — the moment the bot registers the command, its details appear here automatically.")) + "</b>"
        + "</div>";
    }
    var html = '<div class="mo1-wrap">'
      + '<div class="mo1-hero"><h2>' + esc(T("تجميل السيرفر", "Server makeover")) + ' <span class="mo1-tag">/makeover</span></h2><p>'
      + esc(c && c.description_ar ? c.description_ar : T("الصفحة تنتظر تسجيل الأمر /makeover في سجل أوامر البوت.", "This page is waiting for /makeover to be registered in the bot's command registry.")) + "</p></div>"
      + body
      + '<div class="mo1-cta"><a class="mo1-btn" href="' + INVITE + '" target="_blank" rel="noopener">' + esc(T("أضف البوت", "Add the bot")) + "</a>"
      + '<a class="mo1-btn ghost" href="#/build">' + esc(T("بناء السيرفر", "Build")) + "</a>"
      + '<a class="mo1-btn ghost" href="#/cmds">' + esc(T("كل الأوامر", "All commands")) + "</a></div>"
      + '<div class="mo1-src">' + esc(T("المحتوى من سجل أوامر البوت نفسه (/makeover).", "Content comes from the bot's own command registry (/makeover).")) + "</div></div>";
    view.innerHTML = html;
    view.setAttribute("data-pbmo", "1");
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.commands)) {
        for (var i = 0; i < j.commands.length; i++) if (j.commands[i].name === "makeover") { state.cmd = j.commands[i]; break; }
      }
    } catch (e) {}
    state.loaded = true;
    if (isMo()) render();
  }

  function nav() {
    return; /* الرابط مخفي من القائمة: الأمر غير مسجّل في البوت بعد */
    try {
      if (document.getElementById("pbMoNav")) return;
      var anchor = document.getElementById("pbBdNav") || document.getElementById("navCmds");
      if (!anchor || !anchor.parentNode) return;
      var a = document.createElement("a");
      a.className = "nav-item";
      a.setAttribute("data-nav", "");
      a.id = "pbMoNav";
      a.href = "#" + ROUTE;
      a.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2 2 0 0 1-2.8 0l-2.2-2.2a2 2 0 0 1 0-2.8l9.4-9.4z"/><path d="M15 3l6 6"/></svg><span></span><span class="ar"></span>';
      var sp = a.querySelectorAll("span");
      if (sp[0]) sp[0].textContent = T("تجميل السيرفر", "Makeover");
      if (sp[1]) sp[1].textContent = T("تحديث الشكل والتنظيم", "Refresh the look");
      anchor.parentNode.insertBefore(a, anchor.nextSibling);
    } catch (e) {}
  }
  function active() {
    var a = document.getElementById("pbMoNav");
    if (!a) return;
    if (isMo()) a.classList.add("active"); else a.classList.remove("active");
  }
  function tick() {
    nav(); active();
    try {
      if (window.__pbMoWanted) {
        try { if (location.hash !== "#" + ROUTE) history.replaceState(null, "", "#" + ROUTE); } catch (e) {}
        var host = document.getElementById("pbMoWrap");
        if (!host || !host.getAttribute("data-pbmo")) render();
      }
    } catch (e) {}
  }
  function cleanup() {
    try {
      var host = document.getElementById("pbMoWrap");
      if (host) host.remove();
      var v = document.getElementById("view");
      if (v) v.style.display = "";
    } catch (e) {}
  }
  function boot() {
    try {
      var st = sessionStorage.getItem("pbStartHash") || "";
      if (st.indexOf("#" + ROUTE) === 0) window.__pbMoWanted = 1;
    } catch (e) {}
    document.addEventListener("click", function (e) {
      try {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#/"]') : null;
        if (!a) return;
        var h = a.getAttribute("href") || "";
        if (h.indexOf("#" + ROUTE) === 0) { window.__pbMoWanted = 1; return; }
        window.__pbMoWanted = 0; cleanup();
      } catch (_) {}
    }, true);
    load();
    document.addEventListener("hashchange", function () { setTimeout(function () { if (isMo()) render(); }, 120); });
    try { setInterval(tick, 900); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

/* ---- home1.js ---- */
/* PromoBot home — أرقام الصفحة عربية، شارة «باقتك الحالية» على بطاقة المجاني،
   وسطر عربي تحت كل لقطة توضيحية. ما يلمس محتوى اللقطات نفسها. */
(function () {
  if (window.__pbHome1) return;
  window.__pbHome1 = 1;

  var AR = "٠١٢٣٤٥٦٧٨٩";
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var CNT = null;
  var SKIP = ".mk,.pb-asm,script,style,svg,input,textarea,select,[data-h1keep]";

  function isAR() {
    try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; }
  }
  function ar(s) { return String(s).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function T(a, e) { return isAR() ? a : e; }

  /* ---------- 1) أرقام عربية داخل الصفحة (بدون اللقطات) ---------- */
  function digits(root) {
    if (!isAR() || !root) return 0;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [], c = 0;
    while ((n = w.nextNode())) list.push(n);
    for (var i = 0; i < list.length; i++) {
      var nd = list[i], p = nd.parentNode;
      if (!p || !p.closest || p.closest(SKIP)) continue;
      var v = nd.nodeValue;
      if (!/[0-9]/.test(v)) continue;
      var nv = ar(v);
      if (nv !== v) { nd.nodeValue = nv; c++; }
    }
    return c;
  }

  /* ---------- عدد الأوامر من السجل المرسل، مو رقم مكتوب ---------- */
  async function loadCount() {
    try {
      var r = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j = await r.json();
      CNT = j && typeof j.count === "number" ? j.count : 0;
    } catch (e) { CNT = null; }
  }
  function applyCount() {
    if (CNT === null) return;
    var stats = [].slice.call(document.querySelectorAll("#view .lp-stats .lp-stat"));
    stats.forEach(function (s) {
      var lab = (s.querySelector("span") || {}).textContent || "";
      if (!/أمر|command/i.test(lab)) return;
      var b = s.querySelector("b");
      if (b) b.textContent = CNT > 0 ? ar(String(CNT)) : "—";
    });
  }

  /* ---------- 2) شارة الباقة الحالية على بطاقة المجاني ---------- */
  function freeBadge() {
    var host = document.getElementById("lpPricing");
    if (!host) return 0;
    var cards = [].slice.call(host.querySelectorAll(".pr-card"));
    if (!cards.length) return 0;
    var free = null;
    cards.forEach(function (c) {
      if (free) return;
      var nm = c.querySelector(".pr-name");
      var txt = nm ? nm.textContent.trim() : "";
      if (!c.classList.contains("hot") && /مجاني|Free/i.test(txt)) free = c;
    });
    if (!free) free = cards[0];
    if (!free || free.getAttribute("data-h1badge") === "1") return 0;
    var pr = free.querySelector(".pr-price");
    if (!pr) return 0;
    pr.innerHTML = '<span class="h1cur">' + T("باقتك الحالية", "Your current plan") + "</span>";
    free.setAttribute("data-h1badge", "1");
    return 1;
  }

  /* ---------- 3) سطر تحت كل لقطة: بالترتيب نفسه اللي تنبني فيه الأقسام ---------- */
  var CAPS = [
    { ar: "هذا شكل قناة التذاكر داخل ديسكورد: العضو يفتح تذكرة، والفريق يستلم ويقفل من نفس اللوحة.",
      en: "What the ticket channel looks like in Discord: a member opens a ticket, the team claims and closes it from the same panel." },
    { ar: "هذا شكل الاستمارة: الأسئلة تنزل للعضو واحدًا بعد واحد، والردود توصل للفريق للتصويت.",
      en: "What a form looks like: questions come one at a time, and answers reach the team for review." },
    { ar: "هذا شكل سجل الحماية: كل حظر وتايم أوت وتحذير يتسجل بالوقت والسبب، تلقائي أو يدوي.",
      en: "What the protection log looks like: every ban, timeout and warning logged with time and reason, automatic or manual." },
    { ar: "هذا شكل المتجر: المنتج وسعره بالدايموند وحالة التوفّر، والشراء يتم داخل السيرفر.",
      en: "What the store looks like: item, diamond price and stock, with buying inside the server." },
    { ar: "هذا شكل الديسكفري: سيرفرات PromoBot مع عدد الأعضاء وحالة التوثيق.",
      en: "What discovery looks like: PromoBot servers with member counts and verification." },
    { ar: "هذا شكل التحليلات: عدد الأعضاء والرسائل اليومية في سيرفرك.",
      en: "What analytics looks like: members and daily messages in your server." }
  ];

  function captions() {
    var chs = document.querySelectorAll("#view .lp-ch");
    var added = 0;
    for (var i = 0; i < chs.length; i++) {
      var ch = chs[i];
      if (ch.getAttribute("data-h1cap") === "1") continue;
      var mk = ch.querySelector(".mk");
      if (!mk) continue;
      var spec = CAPS[i];
      if (!spec) continue;
      var cap = document.createElement("div");
      cap.className = "lp-mk-cap";
      cap.textContent = isAR() ? spec.ar : spec.en;
      if (mk.parentNode) mk.parentNode.insertBefore(cap, mk.nextSibling);
      ch.setAttribute("data-h1cap", "1");
      added++;
    }
    return added;
  }

  /* ---------- style ---------- */
  function style() {
    if (document.getElementById("pbHome1CSS")) return;
    var st = document.createElement("style");
    st.id = "pbHome1CSS";
    st.textContent =
      ".lp-mk-cap{margin:12px 0 0;font-size:12px;line-height:1.95;color:var(--muted,#8b93a1);text-align:center;border-top:1px solid rgba(255,255,255,.07);padding-top:9px}" +
      ".h1cur{display:inline-block;font-size:13px;font-weight:800;padding:7px 14px;border-radius:999px;background:rgba(0,255,94,.12);color:var(--neon,#00ff5e);border:1px solid rgba(0,255,94,.28);line-height:1.2}";
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------- run ---------- */
  function run() {
    var lp = document.querySelector("#view .lp");
    if (!lp) return;
    style();
    try { freeBadge(); } catch (e) {}
    try { captions(); } catch (e) {}
    try { digits(lp); } catch (e) {}
    try { applyCount(); } catch (e) {}
  }

  var timer = null;
  function soon() { clearTimeout(timer); timer = setTimeout(run, 120); }

  function boot() {
    run();
    loadCount().then(function () { run(); });
    var view = document.getElementById("view");
    if (view && window.MutationObserver) {
      new MutationObserver(function () { soon(); }).observe(view, { childList: true, subtree: false });
    }
    document.addEventListener("hashchange", soon);
    var n = 0, iv = setInterval(function () { run(); if (++n > 25) clearInterval(iv); }, 700);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* ---- automsg.js ---- */
/* PromoBot auto-messages: sidebar item + #/automsg */
function amT(a,b){ return (typeof LANG!=="undefined"&&LANG==="en")?b:a; }
var AM={items:null,chans:null,busy:false};
function amNavPaint(){var e=document.getElementById("navAutomsg");if(!e)return;e.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 5h16v11H9l-5 4z"/></svg><span>'+amT("الرسائل التلقائية","Auto messages")+'</span><span class="ar">'+amT("رد تلقائي","Auto reply")+'</span>';}
function amInstallNav(){var e=document.getElementById("navAutomsg");if(!e){var a=document.getElementById("formsSub")||document.getElementById("navForms");if(!a||!a.parentNode)return;e=document.createElement("a");e.className="nav-item";e.id="navAutomsg";e.href="#/automsg";a.parentNode.insertBefore(e,a.nextSibling);}amNavPaint();}
function amNavActive(){var e=document.getElementById("navAutomsg");if(!e)return;var h=(location.hash||"").replace(/^#/,"");if(h.indexOf("/automsg")===0)e.classList.add("active");else e.classList.remove("active");}
function amChansHTML(){
  var l=AM.chans||[];
  if(!l.length)return '<span style="font-size:12px;color:var(--muted)">'+amT("ما لقيت قنوات.","No channels.")+'</span>';
  return l.map(function(c){return '<label style="display:flex;align-items:center;gap:8px;margin:0;font-size:12.5px;padding:6px 8px;border:1px solid var(--line);border-radius:9px;cursor:pointer"><input type="checkbox" value="'+esc(c.id)+'" style="accent-color:var(--neon)"><span>#'+esc(c.name||c.id)+'</span></label>';}).join("");
}
function viewAutomsg(){
  var h='<div class="head"><div><h2>'+amT("الرسائل التلقائية","Auto messages")+'</h2><p>'+amT("رسالة تنزل مع كل رسالة في القنوات المختارة، بدون رد أو منشن.","Posted with every message in the chosen channels.")+'</p></div>'+guildTargetChip()+'</div>';
  if(!S.me)return h+'<div class="card empty">'+t("needs_login")+'</div>';
  if(!S.protGuild)return h+'<div class="card empty" style="text-align:center"><p style="color:var(--muted);font-size:13px;margin:0 0 12px">'+t("tickets_pick_server")+'</p><a class="btn btn-primary" href="#/servers">'+t("nav_servers")+'</a></div>';
  return h+'<div class="card pad fade" style="margin-bottom:12px"><b style="font-size:14px">'+amT("قاعدة جديدة","New rule")+'</b><label class="lbl">'+amT("القنوات","Channels")+'</label><div id="amChans" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:6px;max-height:230px;overflow:auto;border:1px solid var(--line);border-radius:12px;padding:10px">'+amChansHTML()+'</div><label class="lbl">'+amT("النص","Text")+'</label><input class="inp" id="amText" maxlength="1800"><label class="lbl">'+amT("رابط صورة أو فيديو (اختياري)","Media link (optional)")+'</label><input class="inp" id="amMedia" type="url" placeholder="https://..."><label class="lbl">'+amT("التكرار بالثواني (0 = مع كل رسالة)","Repeat seconds (0 = every message)")+'</label><input class="inp" id="amCd" type="number" min="0" max="86400" value="0"><div class="tk-actions" style="margin-top:14px"><button class="btn btn-primary" id="amSave" style="width:auto;padding:11px 24px">'+amT("حفظ القاعدة","Save rule")+'</button><span id="amMsg" style="font-size:12px;color:var(--muted)"></span></div></div><div class="card pad fade"><b style="font-size:14px">'+amT("القواعد الحالية","Current rules")+'</b><div id="amList" style="margin-top:12px"><div class="skel" style="height:76px"></div></div></div>';
}
function amMsg(x,bad){var m=document.getElementById("amMsg");if(m){m.textContent=x||"";m.style.color=bad?"#ff9b9b":"var(--muted)";}}
function amName(id){var l=AM.chans||[];for(var i=0;i<l.length;i++)if(String(l[i].id)===String(id))return "#"+(l[i].name||l[i].id);return "#"+id;}
function amList(){
  var b=document.getElementById("amList");if(!b)return;var it=AM.items||[];
  if(!it.length){b.innerHTML='<div style="font-size:12.5px;color:var(--muted)">'+amT("ما فيه قواعد بعد.","No rules yet.")+'</div>';return;}
  b.innerHTML=it.map(function(r,i){var on=r.on!==false,cd=Number(r.cooldownSec)||0;return '<div style="border:1px solid var(--line);border-radius:13px;padding:12px;margin-bottom:8px"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span style="font-size:11px;font-weight:700;border:1px solid var(--line);border-radius:999px;padding:3px 9px;color:'+(on?"var(--neon)":"var(--muted)")+'">'+(on?"▶ "+amT("مشتغلة","On"):"⏸ "+amT("متوقفة","Paused"))+'</span><span style="font-size:11.5px;color:var(--muted)">'+esc((r.channels||[]).map(amName).join(" "))+'</span></div>'+(r.text?'<div style="margin-top:8px;font-size:13.5px;white-space:pre-wrap">'+esc(r.text)+'</div>':'')+'<div style="margin-top:7px;font-size:11.5px;color:var(--muted)">'+(r.media?esc(r.media)+" · ":"")+amT("التكرار","Repeat")+": "+(cd?cd:amT("كل رسالة","every"))+'</div><div class="tk-actions" style="margin-top:10px"><button class="btn btn-ghost" data-t="'+i+'" style="width:auto">'+(on?amT("إيقاف","Pause"):amT("تشغيل","On"))+'</button><button class="btn btn-ghost" data-d="'+i+'" style="width:auto;color:#ff9b9b">'+amT("حذف","Delete")+'</button></div></div>';}).join("");
  b.querySelectorAll("[data-t]").forEach(function(x){x.onclick=function(){amToggle(Number(x.getAttribute("data-t")),x);};});
  b.querySelectorAll("[data-d]").forEach(function(x){x.onclick=function(){amRemove(Number(x.getAttribute("data-d")),x);};});
}
async function amLoad(){
  var gid=String(S.protGuild||"");
  if(!(S.tkAssets&&String(S.tkAssetsFor||"")===gid)){try{await loadTkAssets(gid);}catch(_){}}
  AM.chans=(S.tkAssets&&S.tkAssets.channels)||[];
  var b=document.getElementById("amChans");if(b)b.innerHTML=amChansHTML();
  var r=await featJob("am_list",{});
  if(!r.ok){var l=document.getElementById("amList");if(l)l.innerHTML='<div style="font-size:12.5px;color:#ff9b9b">'+amT("تعذر التحميل","Load failed")+' '+esc(r.error||"")+'</div>';return;}
  AM.items=(r.result&&r.result.items)||[];amList();
}
async function amSave2(next,note){
  if(AM.busy)return false;AM.busy=true;
  var btn=document.getElementById("amSave"),o=btn?btn.textContent:"";
  if(btn){btn.disabled=true;btn.textContent=amT("جارٍ الحفظ…","Saving…");}
  var r=await featJob("am_save",{items:next});
  AM.busy=false;if(btn){btn.disabled=false;btn.textContent=o;}
  if(!r.ok){amMsg(amT("فشل الحفظ: ","Save failed: ")+(r.error||""),true);return false;}
  AM.items=(r.result&&r.result.items)||next;amList();amMsg(note||amT("تم الحفظ.","Saved."));return true;
}
async function amSaveRule(){
  var ch=Array.prototype.slice.call(document.querySelectorAll("#amChans input:checked")).map(function(x){return x.value;});
  var tE=document.getElementById("amText"),mE=document.getElementById("amMedia"),cE=document.getElementById("amCd");
  var tx=tE?tE.value.trim():"",md=mE?mE.value.trim():"",cd=Math.max(0,Math.min(86400,Number(cE?cE.value:0)||0));
  if(!ch.length)return amMsg(amT("اختر قناة على الأقل.","Pick a channel."),true);
  if(!tx&&!/^https?:\/\//.test(md))return amMsg(amT("لازم نص أو رابط.","Text or link needed."),true);
  var ok=await amSave2((AM.items||[]).concat([{channels:ch,text:tx,media:/^https?:\/\//.test(md)?md:"",on:true,cooldownSec:cd}]),amT("تم حفظ القاعدة.","Rule saved."));
  if(ok){if(tE)tE.value="";if(mE)mE.value="";if(cE)cE.value="0";Array.prototype.slice.call(document.querySelectorAll("#amChans input:checked")).forEach(function(x){x.checked=false;});}
}
async function amToggle(i,b){var it=(AM.items||[]).slice();if(!it[i])return;it[i]=Object.assign({},it[i],{on:it[i].on===false});if(b)b.disabled=true;await amSave2(it,amT("تم التحديث.","Updated."));}
async function amRemove(i,b){var it=(AM.items||[]).slice();if(!it[i])return;it.splice(i,1);if(b)b.disabled=true;await amSave2(it,amT("تم الحذف.","Deleted."));}
function bindAutomsg(){amNavPaint();amNavActive();var s=document.getElementById("amSave");if(!s)return;s.onclick=amSaveRule;amLoad();}
(function(){
  try{amInstallNav();}catch(_){}
  try{if(typeof window.render==="function"&&!window.render.__amW){var o=window.render;var w=function(){var h=(location.hash||"").replace(/^#/,"");if(h.indexOf("/automsg")===0){try{currentRoute="automsg";}catch(_){}var v=document.getElementById("view");if(v)v.innerHTML=viewAutomsg();amInstallNav();amNavActive();try{bindAutomsg();}catch(_){}return;}return o.apply(this,arguments);};w.__amW=1;window.render=w;}}catch(_){}
  try{window.addEventListener("hashchange",amNavActive);}catch(_){}
  try{var p=window.applyLang;if(typeof p==="function"&&!p.__amW){var q=function(){var r=p.apply(this,arguments);try{amNavPaint();}catch(_){}return r;};q.__amW=1;window.applyLang=q;}}catch(_){}
  try{var h=(location.hash||"").replace(/^#/,"");if(h.indexOf("/automsg")===0&&typeof window.render==="function")window.render();}catch(_){}
})();
