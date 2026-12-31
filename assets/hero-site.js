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
    if(!document.getElementById("pbLd2Hero")) view.innerHTML = '<div class="list">'+'<div class="skel" style="height:240px"></div>'+'</div>';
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


/* ---- landing16.js ---- */
/* PromoBot — واجهة الزائر غير المسجّل (landing). أيقونات SVG فقط، بلا إيموجي. */
(function () {
  if (window.__pbLd2) return;
  window.__pbLd2 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var INVITE = "https://discord.com/oauth2/authorize?client_id=1331885689821990942&scope=bot%20applications.commands&permissions=1099914406999";
  var GAMES_DATA = {};
  function isAR() { try { return (document.documentElement.lang || "ar") !== "en"; } catch (e) { return true; } }
  function T(a, e) { return isAR() ? a : e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  var ARD = "٠١٢٣٤٥٦٧٨٩";
  function toLatin(s) { return String(s || "").replace(/[٠-٩]/g, function (d) { return String(ARD.indexOf(d)); }).replace(/[^0-9]/g, ""); }
  function fmt(n) { n = String(n == null ? "" : n).replace(/[^0-9]/g, ""); if (!n) return "—"; var x = Number(n); if (!isFinite(x)) return n; return x.toLocaleString("en-US"); }
  var SKIP = { CODE: 1, PRE: 1, SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1 };
  function latinize(root, force) {
    try {
      if (!root) return;
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var n, list = [];
      while ((n = walker.nextNode())) {
        if (n.nodeValue && /[٠-٩]/.test(n.nodeValue)) {
          var p = n.parentNode;
          if (p && SKIP[p.tagName]) continue;
          if (!force && p && p.closest && p.closest('[dir="ltr"], .mono, bdi')) continue;
          list.push(n);
        }
      }
      for (var i = 0; i < list.length; i++) list[i].nodeValue = list[i].nodeValue.replace(/[٠-٩]/g, function (d) { return String(ARD.indexOf(d)); }).replace(/٬/g, ",");
    } catch (e) {}
  }
  function grabStats() {
    var out = { guilds: null, members: null };
    try {
      var v = document.getElementById("view");
      var t = v ? (v.innerText || "") : "";
      var g = t.match(/([\d٠-٩][\d٠-٩,٬]*)\s*سيرفر/) || t.match(/([\d٠-٩][\d٠-٩,٬]*)\s*servers/i);
      var m = t.match(/([\d٠-٩][\d٠-٩,٬]*)\s*عضو/) || t.match(/([\d٠-٩][\d٠-٩,٬]*)\s*members/i);
      if (g) out.guilds = toLatin(g[1]);
      if (m) out.members = toLatin(m[1]);
    } catch (e) {}
    return out;
  }
  function isGuest() { try { return !localStorage.getItem("promobot_token"); } catch (e) { return true; } }
  function isHome() { var h = String(location.hash || "").replace(/^#/, "").split("?")[0]; return h === "" || h === "/"; }

  var IC = {
    ticket: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"/><path d="M12 6v12"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    form: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    store: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 8h16l-1 12H5L4 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>',
    gem: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 3h12l3 6-9 12L3 9l3-6z"/><path d="M3 9h18M9 3l3 6 3-6M12 9v12"/></svg>',
    globe: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
    tpl: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M9 9v11"/></svg>',
    build: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>'
  };
  var state = { feats: null, stats: null, loaded: false };
  var TICKN = 0;

  function style() {
    try {
      var olds = document.querySelectorAll("style");
      for (var q = 0; q < olds.length; q++) {
        var tx = olds[q].textContent || "";
        if (tx.indexOf(".ld2-hero") >= 0 || tx.indexOf(".ld2-sec") >= 0) { if (olds[q].parentNode) olds[q].parentNode.removeChild(olds[q]); }
      }
    } catch (e) {}
    var st = document.createElement("style");
    st.id = "pbLd2CSS";
    st.textContent =
      ".ld2{max-width:1120px;margin:0 auto;padding:6px 14px 118px;font-family:inherit}" +
      "#pbLd2Hero,#pbLd2Hero *{font-family:inherit!important}" +
      "#ld2Sticky{font-family:inherit!important}" +
      ".ld2-tab{font-family:inherit!important}" +
      ".ld2-hero{position:relative;overflow:hidden;border:1px solid rgba(0,255,94,.14);border-radius:26px;padding:44px 30px 34px;background:radial-gradient(90% 130% at 85% -10%,rgba(0,255,94,.16),rgba(0,255,94,0) 60%),linear-gradient(180deg,rgba(255,255,255,.03),rgba(255,255,255,0))}" +
      "@media(max-width:760px){.ld2-hero{padding:30px 18px 24px;border-radius:20px}}" +
      ".ld2-eyebrow{display:inline-flex!important;align-items:center;gap:8px!important;font-size:12px;font-weight:800;color:#bfffdb;border:1px solid rgba(0,255,94,.3);background:rgba(0,255,94,.08);border-radius:999px;padding:6px 12px}" +
      ".ld2-dot{width:7px;height:7px;border-radius:50%;background:#00ff5e;box-shadow:0 0 0 4px rgba(0,255,94,.15)}" +
      ".ld2 h1{font-size:46px;line-height:1.18;margin:18px 0 12px;font-weight:900;letter-spacing:-.5px}" +
      ".ld2 h1 em{font-style:normal;color:#00ff5e}" +
      "@media(max-width:760px){.ld2 h1{font-size:30px}}" +
      ".ld2-sub{color:#c6ccd6;font-size:15px;line-height:2;max-width:640px;margin:0 0 22px}" +
      "@media(max-width:760px){.ld2-sub{font-size:13.5px}}" +
      ".ld2-cta{display:flex!important;gap:10px!important;flex-wrap:wrap;align-items:center}" +
      ".ld2-btn{display:inline-flex!important;align-items:center;gap:8px!important;border-radius:14px;padding:13px 22px;font-size:14px;font-weight:900;text-decoration:none;background:var(--neon,#00ff5e);color:#04170b;box-shadow:0 10px 30px rgba(0,255,94,.22)}" +
      ".ld2-btn.ghost{background:transparent;color:#e9eef5;border:1px solid rgba(255,255,255,.16);box-shadow:none}" +
      ".ld2-trust{display:flex!important;gap:14px!important;flex-wrap:wrap;margin-top:18px;color:#8f97a5;font-size:12px}" +
      ".ld2-trust span{display:inline-flex!important;align-items:center;gap:6px!important}" +
      ".ld2-trust svg{width:14px;height:14px;color:#00ff5e}" +
      ".ld2-stats{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important;margin-top:26px}" +
      "@media(max-width:760px){.ld2-stats{gap:8px!important}}" +
      ".ld2-stat{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px 14px;background:rgba(255,255,255,.02);text-align:center}" +
      ".ld2-stat b{display:block!important;font-size:26px;font-weight:900;color:#fff}" +
      "@media(max-width:760px){.ld2-stat b{font-size:19px}}" +
      ".ld2-stat i{font-style:normal;font-size:11.5px;color:#8f97a5}" +
      ".ld2-sec{margin-top:46px}" +
      ".ld2-h2{font-size:24px;font-weight:900;margin:0 0 6px}" +
      "@media(max-width:760px){.ld2-h2{font-size:19px}}" +
      ".ld2-p{color:#8f97a5;font-size:13px;margin:0 0 18px;line-height:1.9}" +
      ".ld2-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important}" +
      "@media(max-width:900px){.ld2-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}" +
      "@media(max-width:560px){.ld2-grid{grid-template-columns:1fr!important}}" +
      ".ld2-card{border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:18px;background:rgba(255,255,255,.02);transition:.18s}" +
      ".ld2-card:hover{border-color:rgba(0,255,94,.35);transform:translateY(-2px)}" +
      ".ld2-ic{width:38px;height:38px;border-radius:12px;display:flex!important;align-items:center;justify-content:center;color:#00ff5e;border:1px solid rgba(0,255,94,.25);background:rgba(0,255,94,.07);margin-bottom:12px!important}" +
      ".ld2-t{font-size:14.5px;font-weight:900;margin-bottom:6px!important}" +
      ".ld2-d{font-size:12.5px;color:#a9b1bf;line-height:1.95}" +
      ".ld2-tpl{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:10px!important}" +
      "@media(max-width:760px){.ld2-tpl{grid-template-columns:repeat(2,minmax(0,1fr))!important}}" +
      ".ld2-tplc{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px 14px;background:rgba(255,255,255,.02);display:flex!important;align-items:center;gap:10px!important;text-decoration:none;color:inherit}" +
      ".ld2-tplc:hover{border-color:rgba(0,255,94,.35)}" +
      ".ld2-cta2{margin-top:44px;border:1px solid rgba(0,255,94,.18);border-radius:22px;padding:30px 24px;text-align:center;background:radial-gradient(80% 120% at 50% 0%,rgba(0,255,94,.12),rgba(0,0,0,0))}" +
      ".ld2-glow{position:absolute;inset:auto -10% -40% -10%;height:320px;background:radial-gradient(60% 100% at 50% 0%,rgba(0,255,94,.20),rgba(0,255,94,0));filter:blur(30px);pointer-events:none}" +
      ".ld2-rev{opacity:0;transform:translateY(14px);transition:opacity .5s ease,transform .5s ease}" +
      ".ld2-rev.on{opacity:1;transform:none}" +
      "@media(prefers-reduced-motion:reduce){.ld2-rev{opacity:1;transform:none;transition:none}.ld2-tabdot,.ld2-typing span{animation:none!important}}" +
      ".ld2-steps3{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important}" +
      "@media(max-width:760px){.ld2-steps3{grid-template-columns:1fr!important}}" +
      ".ld2-step3{border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:18px;background:rgba(255,255,255,.02);position:relative}" +
      ".ld2-num{width:30px;height:30px;border-radius:50%;display:flex!important;align-items:center;justify-content:center;font-weight:900;font-size:13px;color:#04170b;background:#00ff5e;margin-bottom:10px!important}" +
      ".ld2-tk{border:1px solid rgba(255,255,255,.08);border-radius:18px;overflow:hidden;background:#0d1117}" +
      ".ld2-tkbar{display:flex!important;align-items:center;gap:8px!important;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.07);font-size:12px;color:#9aa3b2}" +
      ".ld2-tkbar i{width:8px;height:8px;border-radius:50%;background:#2f3542;display:inline-block!important;font-style:normal}" +
      ".ld2-tabs{display:flex!important;gap:6px!important;padding:10px 14px 0;flex-wrap:wrap}" +
      ".ld2-tab{font-size:11.5px;font-weight:800;border:1px solid rgba(255,255,255,.1);border-radius:999px;padding:6px 12px;color:#9aa3b2;background:transparent;cursor:pointer}" +
      ".ld2-tab.act{color:#04170b;background:#00ff5e;border-color:#00ff5e}" +
      ".ld2-tkbody{padding:14px}" +
      ".ld2-msg{display:flex!important;gap:10px!important;margin-bottom:12px!important}" +
      ".ld2-av{width:32px;height:32px;border-radius:50%;background:rgba(0,255,94,.15);border:1px solid rgba(0,255,94,.35);display:flex!important;align-items:center;justify-content:center;color:#00ff5e;font-weight:900;font-size:12px;flex:0 0 auto}" +
      ".ld2-mn{font-size:12.5px;font-weight:800;color:#fff;margin-bottom:2px!important}" +
      ".ld2-mn span{font-size:10px;color:#00ff5e;background:rgba(0,255,94,.12);border-radius:5px;padding:1px 5px;margin-inline-start:6px}" +
      ".ld2-mt{font-size:12.5px;color:#c9d0da;line-height:1.9}" +
      ".ld2-embed{border-inline-start:3px solid #00ff5e;background:rgba(255,255,255,.03);border-radius:8px;padding:10px 12px;margin-top:4px}" +
      ".ld2-embed b{display:block!important;font-size:12.5px;color:#fff;margin-bottom:4px!important}" +
      ".ld2-typing{display:inline-flex!important;gap:3px!important;align-items:center}" +
      ".ld2-typing span{width:5px;height:5px;border-radius:50%;background:#00ff5e;opacity:.4;animation:ld2ty 1.1s infinite}" +
      ".ld2-typing span:nth-child(2){animation-delay:.18s}.ld2-typing span:nth-child(3){animation-delay:.36s}" +
      "@keyframes ld2ty{0%,60%,100%{opacity:.25;transform:translateY(0)}30%{opacity:1;transform:translateY(-2px)}}" +
      ".ld2-why{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}" +
      "@media(max-width:760px){.ld2-why{grid-template-columns:1fr!important}}" +
      ".ld2-whyc{display:flex!important;gap:10px!important;align-items:flex-start;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:14px;background:rgba(255,255,255,.02)}" +
      ".ld2-whyc b{font-size:13px;display:block!important;margin-bottom:3px!important}" +
      ".ld2-whyc span{font-size:12px;color:#a9b1bf;line-height:1.85}" +
      ".ld2-sticky{position:fixed;inset-inline-start:50%;transform:translateX(-50%) translateY(90px);bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:60;display:inline-flex!important;align-items:center;gap:8px!important;border-radius:14px;padding:10px 18px;font-size:13px;font-weight:900;background:#00ff5e;color:#04170b;text-decoration:none;box-shadow:0 14px 40px rgba(0,255,94,.3);opacity:0;transition:.25s}" +
      ".ld2-sticky.on{opacity:1;transform:translateX(-50%) translateY(0)}" +
      "@media(max-width:460px){.ld2-sticky{padding:7px 13px!important;font-size:11.5px!important;border-radius:11px!important;bottom:calc(12px + env(safe-area-inset-bottom,0px))!important;box-shadow:0 10px 26px rgba(0,255,94,.26)!important}}" +
      "@media(prefers-reduced-motion:reduce){.ld2-sticky{transition:none}}" +
      ".ld2-grp{margin-bottom:22px!important}" +
      ".ld2-grph{display:flex!important;align-items:center;gap:10px!important;margin:0 0 10px}" +
      ".ld2-gico{width:30px;height:30px;border-radius:9px;display:flex!important;align-items:center;justify-content:center;color:#00ff5e;border:1px solid rgba(0,255,94,.25);background:rgba(0,255,94,.07)}" +
      ".ld2-gico svg{width:18px;height:18px}" +
      ".ld2-grpt{font-size:14.5px;font-weight:900}" +
      ".ld2-morebtn{margin-top:8px;font-size:12px;font-weight:800;color:#00ff5e;background:transparent;border:1px solid rgba(0,255,94,.28);border-radius:999px;padding:6px 12px;cursor:pointer}" +
      ".ld2-rest{margin-top:10px;font-size:11.5px;color:#8f97a5;line-height:1.9}" +
      ".ld2-gv{display:grid!important;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr)!important;gap:16px!important;align-items:start!important}" +
      "@media(max-width:820px){.ld2-gv{grid-template-columns:1fr!important}}" +
      ".ld2-gvimg{border:1px solid rgba(255,255,255,.09);border-radius:18px;overflow:hidden;background:#0a0e12;display:flex!important;align-items:center!important;justify-content:center!important;min-height:260px}" +
      ".ld2-gvimg img{width:100%;max-width:100%;max-height:460px;height:auto;object-fit:contain;display:block}" +
      ".ld2-gvside{display:flex!important;flex-direction:column!important;gap:12px;align-items:flex-start!important}" +
      ".ld2-gvtabs{display:flex!important;flex-wrap:wrap!important;gap:6px}" +
      ".ld2-gvdesc{margin:0;font-size:13px;color:#a9b1bf;line-height:1.95;border-inline-start:3px solid rgba(0,255,94,.45);padding-inline-start:10px;min-height:52px}" +
      ".ld2-fxtabs{display:flex!important;flex-wrap:wrap!important;gap:6px}" +
      ".ld2-gmore{margin-top:16px}" +
      ".ld2-chip{display:inline-block!important;font-size:11px;font-weight:800;color:#c9d0da;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);border-radius:999px;padding:2px 9px;margin-inline-start:6px;margin-top:4px}" +
      "@media(max-width:760px){.ld2-grp{margin-bottom:26px!important;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,.06)}.ld2-grp:last-child{border-bottom:0}}" +
      ".ld2-cta2 h3{font-size:22px;margin:0 0 8px;font-weight:900}" +
      ".ld2-cta2 p{color:#a9b1bf;font-size:13px;margin:0 0 18px}";
    (document.head || document.documentElement).appendChild(st);
  }

  function tkRow(o) {
    var bd = o.badge ? '<span style="font-size:9.5px;font-weight:900;color:#04170b;background:' + (o.badgeBg || "#00ff5e") + ';border-radius:4px;padding:1px 5px">' + esc(o.badge) + "</span>" : "";
    return '<div style="display:flex;gap:11px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.055)">'
      + '<div style="flex:0 0 38px;width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;color:#fff;background:' + o.bg + '">' + esc(o.init) + "</div>"
      + '<div style="min-width:0;flex:1">'
      + '<div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">'
      + '<b style="font-size:13.5px;font-weight:800;color:' + (o.nameColor || "#f2f3f5") + '">' + esc(o.name) + "</b>" + bd
      + '<span style="font-size:10.5px;color:#949ba4">' + o.time + "</span></div>"
      + '<div style="font-size:12.5px;line-height:1.9;color:#dbdee1;margin-top:4px">' + o.text + "</div>"
      + (o.embed || "") + "</div></div>";
  }
  function tkEmbed(title, line, stars) {
    return '<div style="margin-top:9px;border-inline-start:3px solid #00ff5e;background:rgba(255,255,255,.035);border-radius:8px;padding:10px 12px">'
      + '<b style="display:block;font-size:12.5px;color:#fff;margin-bottom:4px">' + title + "</b>"
      + '<div style="font-size:11.5px;color:#b5bac1;line-height:1.85">' + line + "</div>" + (stars || "") + "</div>";
  }
  function tkNum(m) { return '<span dir="ltr" data-h1keep="1" style="font-variant-numeric:tabular-nums">' + m + "</span>"; }
  function tkHtml(i) {
    var st = '<svg viewBox="0 0 24 24" width="13" height="13" fill="#00ff5e" stroke="none"><path d="M12 2l3 6.5 7 .9-5 4.8 1.2 7L12 17.8 5.8 21.2 7 14.2 2 9.4l7-.9L12 2z"/></svg>';
    var stars = '<div style="display:flex;gap:3px;margin-top:6px">' + st + st + st + st + st + "</div>";
    var MEM = { init: T("م", "M"), name: T("عضو", "Member"), bg: "#5865f2", time: tkNum("12:04") };
    var BOT = { init: "P", name: "PromoBot", badge: "BOT", bg: "#00a838", nameColor: "#00ff5e" };
    var STAFF = { init: T("س", "S"), name: T("سارة", "Sara"), badge: "STAFF", badgeBg: "#f0b232", bg: "#f0b232", nameColor: "#f0b232" };
    function mk(base, extra) { var o = {}; for (var k in base) o[k] = base[k]; for (var k2 in extra) o[k2] = extra[k2]; return o; }
    if (i === 1) {
      return tkRow(mk(BOT, { time: tkNum("12:06"), text: esc(T("تم استلام التذكرة بواسطة سارة.", "Ticket claimed by Sara.")) }))
        + tkRow(mk(STAFF, { time: tkNum("12:07"), text: esc(T("استلمت التذكرة، أطّلع على الطلب الحين وأرد عليك.", "Claimed this ticket, checking your order now and I'll get back to you.")) }));
    }
    if (i === 2) {
      return tkRow(mk(STAFF, { time: tkNum("12:11"), text: esc(T("انحلت المشكلة، أقفل التذكرة.", "All sorted, closing the ticket.")) }))
        + tkRow(mk(BOT, { time: tkNum("12:12"), text: esc(T("أُغلقت التذكرة. قيّم الخدمة من الخاص.", "Ticket closed. Rate the service in DM.")), embed: tkEmbed(esc(T("تقييم 5/5", "Rated 5/5")), esc(T("شكرًا لك، تقييمك يوصل للإدارة.", "Thanks, your rating goes to the team.")), stars) }));
    }
    return tkRow(mk(MEM, { time: tkNum("12:04"), text: esc(T("أبغى مساعدة بخصوص الشراء.", "I need help with a purchase.")) }))
      + tkRow(mk(BOT, { time: tkNum("12:04"), text: esc(T("فتحت لك قناة خاصة. اكتب مشكلتك وفريق الدعم يوصلك.", "Opened a private channel for you. Describe the issue and support will reach you.")), embed: tkEmbed(esc(T("تذكرة", "Ticket")) + " #" + tkNum("0142"), esc(T("النوع: شراء · الأولوية: عادية · الحالة: مفتوحة", "Type: purchase · Priority: normal · Status: open"))) }));
  }

  function bind(root) {
    try {
      var reduce = false;
      try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
      var els = root.querySelectorAll(".ld2-rev");
      if (reduce || !("IntersectionObserver" in window)) {
        for (var i = 0; i < els.length; i++) els[i].classList.add("on");
      } else {
        var io = new IntersectionObserver(function (entries) {
          for (var k = 0; k < entries.length; k++) {
            if (entries[k].isIntersecting) {
              (function (el, idx) { setTimeout(function () { el.classList.add("on"); }, (idx % 3) * 90); })(entries[k].target, k);
              io.unobserve(entries[k].target);
            }
          }
        }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
        for (var j = 0; j < els.length; j++) io.observe(els[j]);
      }
      var moreBtns = root.querySelectorAll(".ld2-morebtn");
      for (var b = 0; b < moreBtns.length; b++) {
        moreBtns[b].addEventListener("click", function () {
          try {
            var g = this.getAttribute("data-more");
            var cards = root.querySelectorAll('.ld2-more[data-grp="' + g + '"]');
            for (var c = 0; c < cards.length; c++) cards[c].style.display = "";
            this.style.display = "none";
          } catch (e) {}
        });
      }
      try {
        var fxr = root.querySelector("#ld2Fx");
        if (fxr) {
          fxPaint();
          fxr.addEventListener("click", function (ev) {
            var t2 = ev.target;
            while (t2 && t2 !== fxr && !t2.getAttribute) t2 = t2.parentNode;
            if (!t2 || !t2.getAttribute) return;
            var f = t2.getAttribute("data-fx");
            if (f !== null && f !== undefined && f !== "" && t2.className && String(t2.className).indexOf("ld2-fxtab") >= 0) { FXS.cur = Number(f); fxPaint(); return; }
            var a = t2.getAttribute("data-fx");
            if (a) fxAct(a, t2);
          });
          var prot = fxr.querySelectorAll("[data-p]");
          for (var pp = 0; pp < prot.length; pp++) prot[pp].addEventListener("click", function () { fxAct("prot", this); });
        }
      } catch (e) {}
      var gs = root.querySelector("#ld2Games");
      if (gs) {
        ensureGames();
        try {
          if ("IntersectionObserver" in window) {
            var gio = new IntersectionObserver(function (en) {
              for (var q = 0; q < en.length; q++) if (en[q].isIntersecting) { ensureGames(); gio.unobserve(en[q].target); }
            }, { rootMargin: "300px" });
            gio.observe(gs);
          }
        } catch (e) {}
        var gtabs = root.querySelectorAll(".ld2-gtab");
        for (var gt = 0; gt < gtabs.length; gt++) {
          (function (n) { gtabs[n].addEventListener("click", function () { ensureGames(); paintStage(n); }); })(gt);
        }
        paintStage(0);
        setTimeout(function () { try { paintStage(curStage); } catch (e) {} }, 1500);
      }
      var body = root.querySelector("#ld2TkBody");
      var tabs = root.querySelectorAll(".ld2-tab");
      var idx = 0;
      function show(n) {
        idx = n;
        if (body) body.innerHTML = tkHtml(n);
        for (var t = 0; t < tabs.length; t++) {
          var on = t === n;
          tabs[t].classList.toggle("act", on);
          tabs[t].style.background = on ? "#00ff5e" : "transparent";
          tabs[t].style.borderColor = on ? "#00ff5e" : "rgba(255,255,255,.1)";
          tabs[t].style.color = on ? "#04170b" : "#b5bac1";
        }
      }
      for (var t2 = 0; t2 < tabs.length; t2++) {
        (function (n) { tabs[n].addEventListener("click", function () { try { clearInterval(window.__ld2Tk); } catch (e) {} show(n); }); })(t2);
      }
      if (body) {
        show(0);
        try { clearInterval(window.__ld2Tk); } catch (e) {}
        window.__ld2Tk = setInterval(function () { try { show((idx + 1) % 3); } catch (e) {} }, 4200);
      }
    } catch (e) {}
  }

  function sticky() {
    try {
      if (document.getElementById("ld2Sticky")) return;
      var a = document.createElement("a");
      a.id = "ld2Sticky";
      a.className = "ld2-sticky";
      a.style.fontFamily = "inherit";
      a.href = INVITE;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = T("أضف البوت", "Add the bot");
      document.body.appendChild(a);
      window.__stk = (window.__stk || 0) + 1;
      function coversText() {
        var bad = false;
        try {
          var w = a.offsetWidth, h = a.offsetHeight;
          if (!w || !h) return false;
          var left = (window.innerWidth - w) / 2;
          var bottom = window.innerHeight - 20;
          var top = bottom - h;
          var pts = [[left + 6, top + 6], [left + w - 6, top + 6], [left + 6, bottom - 6], [left + w - 6, bottom - 6], [left + w / 2, top + h / 2], [left + w / 2, top + 5], [left + w / 2, bottom - 5]];
          a.style.visibility = "hidden";
          for (var i = 0; i < pts.length; i++) {
            var cr = document.caretRangeFromPoint ? document.caretRangeFromPoint(pts[i][0], pts[i][1]) : null;
            var node = cr && cr.startContainer;
            if (!node || node.nodeType !== 3 || !node.nodeValue || !node.nodeValue.replace(/\s+/g, "").length) continue;
            var el = node.parentElement;
            if (!el || el.closest("#ld2Sticky")) continue;
            var cs = getComputedStyle(el);
            if (cs.visibility === "hidden" || cs.display === "none" || parseFloat(cs.opacity) === 0) continue;
            bad = true; break;
          }
        } catch (e) { bad = false; }
        a.style.visibility = "";
        return bad;
      }
      var queued = 0;
      function overTicket() {
        try {
          var r = a.getBoundingClientRect();
          if (!r.width) return false;
          var box = document.querySelector("#pbShow .ld2-sec, #ld2TkBody");
          if (!box) return false;
          var b = box.getBoundingClientRect();
          return !(b.bottom < r.top - 8 || b.top > r.bottom + 8 || b.right < r.left - 8 || b.left > r.right + 8);
        } catch (e) { return false; }
      }
      function upd() {
        queued = 0;
        window.__stkUpd = (window.__stkUpd || 0) + 1;
        try {
          var docH = document.documentElement.scrollHeight;
          var nearEnd = (window.scrollY + window.innerHeight) > (docH - 320);
          var show = window.scrollY > 620 && !nearEnd && isGuest() && isHome() && dirUp;
          if (show && cardHit) { show = false; a.setAttribute("data-hc", "card"); }
          else if (show && overTicket()) { show = false; a.setAttribute("data-hc", "ticket"); }
          else a.setAttribute("data-hc", show ? "shown" : "off");
          a.classList.toggle("on", show);
        } catch (e) {}
      }
      var cardHit = false;
      var visMap = null;
      var io = null;
      function observeCards() {
        try {
          if (!("IntersectionObserver" in window)) return;
          if (io) { try { io.disconnect(); } catch (e) {} }
          visMap = new Map();
          var bh = (a.offsetHeight || 46) + 34;
          var topM = Math.max(0, Math.round(window.innerHeight - bh));
          io = new IntersectionObserver(function (entries) {
            for (var i = 0; i < entries.length; i++) visMap.set(entries[i].target, entries[i].isIntersecting);
            var any = false;
            visMap.forEach(function (v) { if (v) any = true; });
            cardHit = any;
            onScroll();
          }, { root: null, rootMargin: "-" + topM + "px 0px 0px 0px", threshold: 0 });
          var cards = document.querySelectorAll("#ld2Games .gg, #ld2Games .gm-wrap, #ld2Fx2 .fxc-card, #ld2Fx2 .fxc-cats, .ld2-step3, .ld2-whyc");
          for (var c = 0; c < cards.length; c++) io.observe(cards[c]);
        } catch (e) {}
      }
      var lastY = 0, dirUp = true;
      function onScroll() {
        try {
          var y = window.scrollY || window.pageYOffset || 0;
          if (y > lastY + 6) dirUp = false;
          else if (y < lastY - 6) dirUp = true;
          lastY = y;
        } catch (e) {}
        if (queued) return;
        queued = 1;
        if (window.requestAnimationFrame) requestAnimationFrame(upd); else setTimeout(upd, 80);
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", function () { onScroll(); observeCards(); }, { passive: true });
      setTimeout(function () { observeCards(); upd(); }, 600);
      setTimeout(function () { observeCards(); upd(); }, 2200);
    } catch (e) {}
  }

  var GROUPS = [
    { k: "support", ar: "التذاكر والدعم", en: "Tickets and support", ic: "ticket", keys: ["tickets", "applications", "reports", "reminders"] },
    { k: "admin", ar: "الحماية والإدارة", en: "Protection and admin", ic: "shield", keys: ["protection", "joinGate", "invites", "afk"] },
    { k: "community", ar: "المجتمع والتفاعل", en: "Community and engagement", ic: "users", keys: ["welcome", "reactionRoles", "starboard", "giveaways", "levels", "birthdays", "achievements", "suggestions", "games"] },
    { k: "economy", ar: "الاقتصاد والمتجر", en: "Economy and store", ic: "store", keys: ["store", "streak"] },
    { k: "site", ar: "الإحصاء واللوحة", en: "Stats and dashboard", ic: "chart", keys: ["statsChannels", "counter", "voicePanel", "tempVoice", "autorespond", "scheduled", "boosts", "aiAssistant"] }
  ];
  var ICONS2 = { users: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M21 20c0-2.5-1.7-4.6-4-5.2"/></svg>' };

  function shortLine(txt) {
    var t = String(txt || "").replace(/\s+/g, " ").trim();
    var cut = t.split(/[\u2014\u0614]/)[0];
    if (cut.length > 78) cut = cut.slice(0, 76).replace(/\s+\S*$/, "") + "\u2026";
    return cut || t.slice(0, 78);
  }

  function featGroups() {
    var f = state.feats || [];
    if (!f.length) return '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("وش يسوي لك", "What it does for you")) + '</h2><p class="ld2-p">' + esc(T("جارٍ التحميل…", "Loading…")) + "</p></section>";
    var byKey = {};
    for (var i = 0; i < f.length; i++) byKey[f[i].key] = f[i];
    var html = '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("وش يسوي لك", "What it does for you")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("مجمّعة حسب الاستخدام — من سجل ميزات البوت نفسه.", "Grouped by what you need — straight from the bot's own feature registry.")) + "</p>";
    for (var g = 0; g < GROUPS.length; g++) {
      var grp = GROUPS[g];
      var items = [];
      for (var k = 0; k < grp.keys.length; k++) if (byKey[grp.keys[k]]) items.push(byKey[grp.keys[k]]);
      if (!items.length) continue;
      var icon = ICONS2[grp.ic] || IC[grp.ic] || IC.bolt;
      html += '<div class="ld2-grp"><div class="ld2-grph"><div class="ld2-gico">' + icon + "</div><div class=\"ld2-grpt\">" + esc(T(grp.ar, grp.en)) + "</div></div><div class=\"ld2-grid\">";
      var rest = [];
      for (var m = 0; m < items.length; m++) {
        if (m < 3) {
          html += '<div class="ld2-card ld2-rev"><div class="ld2-t">' + esc(items[m].title_ar || items[m].key) + '</div><div class="ld2-d">' + esc(shortLine(items[m].what_it_does)) + "</div></div>";
        } else { rest.push(items[m]); }
      }
      html += "</div>";
      if (rest.length) {
        html += '<div class="ld2-rest">' + esc(T("أيضًا", "Also")) + ": ";
        for (var r = 0; r < rest.length; r++) html += '<span class="ld2-chip">' + esc(rest[r].title_ar || rest[r].key) + "</span>";
        html += "</div>";
      }
      html += "</div>";
    }
    return html + "</section>";
  }

  var GM_PHASES = [
    { ar: "اللوبي", en: "Lobby" },
    { ar: "الليل", en: "Night" },
    { ar: "النهار", en: "Day" },
    { ar: "التصويت", en: "Vote" },
    { ar: "النتيجة", en: "Result" }
  ];
  var GM_NAMES = [["محمد", "Mohammed"], ["سالم", "Salem"], ["نورة", "Noura"], ["يوسف", "Yousef"], ["مريم", "Mariam"], ["خالد", "Khalid"]];
  var GM_ROLES = [["مافيا", "Mafia"], ["مواطن", "Citizen"], ["مواطن", "Citizen"], ["محقق", "Detective"], ["مواطن", "Citizen"], ["مواطن", "Citizen"]];
  var GM_VOTES = [3, 1, 2, 0, 4, 0];
  var GM = { ph: 0, left: 8, target: 2, t: null };

  function gmLine() {
    var L = [
      ["ستة لاعبين على الطاولة — اكتب .join في الروم والبوت يوزّع الأدوار.", "Six players at the table — type .join and the bot deals the roles."],
      ["المافيا اختارت ضحيتها بالسر… والمدينة نايمة.", "The mafia picked its target in secret… the town sleeps."],
      ["المدينة صحيت — ناقشوا وحدّدوا المشتبه فيهم.", "The town wakes — debate and name your suspects."],
      ["تصويت سري جارٍ — العدّ ظاهر بدون أسماء.", "A secret ballot runs — the tally shows without names."],
      ["المدينة فازت — وكل الأدوار انكشفت على الطاولة.", "The town wins — every role is revealed at the table."]
    ];
    return T(L[GM.ph][0], L[GM.ph][1]);
  }
  function gmMaxV() { var m = 1; for (var i = 0; i < GM.votes.length; i++) if (GM.votes[i] > m) m = GM.votes[i]; return m; }
  function gmPaint(host) {
    try {
      var chip = host.querySelector("#gmChip");
      if (chip) chip.textContent = T(GM_PHASES[GM.ph].ar, GM_PHASES[GM.ph].en);
      var wr = host.querySelector("#gmWrap");
      if (wr) wr.className = "gm-wrap" + (GM.ph === 1 ? " gm-night" : GM.ph === 2 ? " gm-day" : GM.ph === 3 ? " gm-vote" : GM.ph === 4 ? " gm-result" : "");
      var tm = host.querySelector("#gmTimer");
      if (tm) tm.textContent = "0" + GM.left;
      var pl = host.querySelector("#gmPlayers");
      if (pl) {
        pl.style.setProperty("display", "grid", "important");
        pl.style.setProperty("grid-template-columns", window.innerWidth < 430 ? "repeat(2,1fr)" : "repeat(3,1fr)", "important");
        pl.style.setProperty("gap", "8px", "important");
        var mx = gmMaxV(), html = "";
        for (var i = 0; i < GM_NAMES.length; i++) {
          var dead = GM.ph >= 3 && i === GM.target;
          var tgt = GM.ph === 1 && i === GM.target;
          var revealed = GM.ph === 4;
          var votes = GM.ph >= 3 ? GM.votes[i] : 0;
          var ini = T(GM_NAMES[i][0], GM_NAMES[i][1]).slice(0, 1);
          var stTxt = dead ? T("خارج", "Out") : (tgt ? T("مستهدف", "Target") : (votes ? T("أصوات " + votes, votes + " votes") : T("حي", "Alive")));
          var votable = GM.ph === 3 && !dead;
          var tag = votable ? "button" : "div";
          html += "<" + tag + ' class="gm-p' + (dead ? " dead" : "") + (tgt ? " target" : "") + (votable ? " votable" : "") + '"'
            + (votable ? ' type="button" data-gmp="' + i + '" aria-label="' + esc(T("صوّت لـ ", "Vote for ") + T(GM_NAMES[i][0], GM_NAMES[i][1])) + '"' : "")
            + ">"
            + '<div class="gm-av">' + esc(ini) + "</div>"
            + '<div style="flex:1;min-width:0">'
            + '<div class="gm-nm">' + esc(T(GM_NAMES[i][0], GM_NAMES[i][1])) + "</div>"
            + '<div class="gm-role' + (revealed ? " rev" : "") + '"' + (revealed ? ' style="animation-delay:' + (i * 110) + 'ms"' : "") + ">" + esc(revealed ? T(GM_ROLES[i][0], GM_ROLES[i][1]) : T("لاعب", "Player")) + "</div>"
            + (votes ? '<div class="gm-bar"><i style="width:' + Math.round((votes / mx) * 100) + '%"></i></div>' : "")
            + (GM.ph === 3 && votes ? '<i class="gm-vb" style="animation-delay:' + (i * 40) + 'ms">' + votes + "</i>" : "")
            + "</div>"
            + '<span class="gm-st' + (tgt ? " tgt" : "") + (dead ? " out" : "") + '">' + esc(stTxt) + "</span>"
            + "</" + tag + ">";
        }
        pl.innerHTML = html;
        if (GM.ph !== 4) {
          var rr = pl.querySelectorAll(".gm-role");
          for (var q = 0; q < rr.length; q++) { rr[q].textContent = T("لاعب", "Player"); rr[q].className = "gm-role"; rr[q].removeAttribute("style"); }
        }
      }
      var lg = host.querySelector("#gmLog");
      if (lg) {
        var lines = GM.log.length ? GM.log.slice(-3) : [gmLine()];
        var lh = "";
        for (var q = 0; q < lines.length; q++) lh += '<div class="gm-l2" style="animation-delay:' + (q * 70) + 'ms">' + esc(lines[q]) + "</div>";
        lg.innerHTML = lh;
      }
      var bs = host.querySelectorAll(".gm-b");
      for (var k = 0; k < bs.length; k++) bs[k].className = "gm-b" + (Number(bs[k].getAttribute("data-gm")) === GM.ph ? " on" : "");
    } catch (e) {}
  }
  function gmStep(host) {
    GM.left--;
    if (GM.left <= 0) {
      GM.ph = (GM.ph + 1) % GM_PHASES.length;
      GM.left = 8;
      if (GM.ph === 3) GM.votes = GM_VOTES.slice(0);
      GM.log.push(gmLine());
      if (GM.log.length > 8) GM.log.shift();
    }
    gmPaint(host);
  }
  function gmInit(host) {
    try {
      if (!host) return;
      var wrap = host.querySelector("#gmWrap");
      if (!wrap) return;
      if (GM.t) { clearInterval(GM.t); GM.t = null; }
      GM.ph = 0; GM.left = 8;
      GM.votes = GM_VOTES.slice(0);
      GM.log = [gmLine()];
      gmPaint(host);
      wrap.addEventListener("click", function (e) {
        var t = e.target && e.target.closest ? e.target.closest(".gm-b, [data-gmp]") : null;
        if (!t) return;
        var b = t.getAttribute("data-gm");
        if (b !== null && b !== undefined) {
          GM.ph = Number(b) || 0;
          GM.left = 8;
          if (GM.ph === 3) GM.votes = GM_VOTES.slice(0);
          GM.log.push(gmLine());
          if (GM.log.length > 8) GM.log.shift();
          gmPaint(host);
          return;
        }
        var pi = t.getAttribute("data-gmp");
        if (pi !== null && pi !== undefined && GM.ph === 3) {
          var i = Number(pi);
          if (i === GM.target) return;
          GM.votes[i] = Math.min(9, (GM.votes[i] || 0) + 1);
          GM.log.push(T("صوت لـ ", "Vote for ") + T(GM_NAMES[i][0], GM_NAMES[i][1]) + " — " + GM.votes[i]);
          if (GM.log.length > 8) GM.log.shift();
          gmPaint(host);
        }
      });
      GM.t = setInterval(function () { gmStep(host); }, 1000);
      window.addEventListener("resize", function () { try { gmPaint(host); } catch (e) {} }, { passive: true });
    } catch (e) {}
  }

  var GG = [
    { k: "press", ar: "الضغط", en: "Press", cmd: "/press", line: ["رد فعلك السريع — خمس جولات.", "Your fastest reaction — five rounds."] },
    { k: "speed", ar: "السرعة", en: "Speed", cmd: "/speed", line: ["أول من يكتب الكلمة يفوز بالجولة.", "First to type the word wins the round."] },
    { k: "xo", ar: "إكس أو", en: "Tic-tac-toe", cmd: "/xo", line: ["طاولة بأزرار، بدون أي رسوم.", "A button board, no fees."] },
    { k: "connect4", ar: "كونكت 4", en: "Connect 4", cmd: "/connect4", line: ["أربعة على التوالي — ضد لاعب أو البوت.", "Four in a row — against a player or the bot."] },
    { k: "roulette", ar: "روليت", en: "Roulette", cmd: "/roulette", line: ["دوران على الحظ بلا أي رهان.", "A spin of luck, no betting."] },
    { k: "dice", ar: "نرد", en: "Dice", cmd: "/dice", line: ["كل لاعب يرمي بنفسه، بلا رهان.", "Everyone rolls their own, no bets."] }
  ];
  var GGS = {
    press: { st: 0, t0: 0, best: 0, n: 0, tm: null },
    speed: { on: false, t0: 0, w: "", n: 0 },
    xo: { b: ["", "", "", "", "", "", "", "", ""], busy: false },
    c4: { b: ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""], busy: false },
    rl: { deg: 0, val: "", spin: false },
    dice: { v: [5, 2, 6], rolling: false }
  };
  var GG_WORDS = [["سريع", "fast"], ["قناة", "channel"], ["رتبة", "role"], ["سيرفر", "server"], ["تذكرة", "ticket"], ["نقاط", "points"]];
  var GG_FACES = { 1: "28% 28%,28% 72%", 2: "", 3: "" };
  function ggNum(v) { return '<bdi dir="ltr" data-h1keep="1">' + esc(String(v)) + "</bdi>"; }
  function ggW(k) {
    if (k === "press") {
      return '<div class="gg-body gg-b2"><button class="gg-pbtn" type="button" data-gg="press" aria-label="' + esc(T("اضغط للبدء", "Tap to start")) + '">'
        + '<span class="gg-ring"></span><b class="gg-pv" id="ggPTxt" data-h1keep="1" dir="ltr">' + esc(T("ابدأ", "Start")) + "</b></button>"
        + '<div class="gg-dots" id="ggPDots"><i></i><i></i><i></i><i></i><i></i></div>'
        + '<div class="gg-who" id="ggPRes" aria-live="polite">' + esc(T("خمس جولات", "Five rounds")) + "</div></div>";
    }
    if (k === "speed") {
      return '<div class="gg-body gg-b2 gg-sp"><div class="gg-sw" id="ggSW">' + esc(T("—", "—")) + '</div>'
        + '<input class="gg-in" id="ggSI" type="text" autocomplete="off" spellcheck="false" placeholder="' + esc(T("اكتب الكلمة", "Type the word")) + '" />'
        + '<div class="gg-who" id="ggSH" aria-live="polite">' + esc(T("اضغط ابدأ", "Tap start")) + "</div>"
        + '<button class="gg-mini" type="button" data-gg="speed">' + esc(T("ابدأ", "Start")) + "</button></div>";
    }
    if (k === "xo") {
      var cs = "";
      for (var i = 0; i < 9; i++) cs += '<button class="c" type="button" data-cell="' + i + '"></button>';
      return '<div class="gg-body gg-b2"><div class="gg-xo2" data-gg="xo">' + cs + "</div>"
        + '<div class="gg-who" id="ggXSt" aria-live="polite">' + esc(T("دورك — أنت X", "Your turn — you are X")) + "</div>"
        + '<button class="gg-mini" type="button" data-gg="xors">' + esc(T("جولة جديدة", "New round")) + "</button></div>";
    }
    if (k === "connect4") {
      var c4 = "";
      for (var j = 0; j < 42; j++) c4 += '<button class="c" type="button" data-cell="' + j + '"></button>';
      return '<div class="gg-body gg-b2"><div class="gg-c42" data-gg="c4">' + c4 + "</div>"
        + '<div class="gg-who" id="ggC4St" aria-live="polite">' + esc(T("دورك — أحمر", "Your turn — red")) + "</div>"
        + '<button class="gg-mini" type="button" data-gg="c4rs">' + esc(T("جولة جديدة", "New round")) + "</button></div>";
    }
    if (k === "roulette") {
      return '<div class="gg-body gg-b2"><div class="gg-w2"><div class="gg-wheel2" id="ggW2"><span></span></div><b class="gg-rv" id="ggRRes" data-h1keep="1" dir="ltr">—</b></div>'
        + '<button class="gg-mini" type="button" data-gg="roulette">' + esc(T("دور", "Spin")) + "</button></div>";
    }
    return '<div class="gg-body gg-b2"><div class="gg-dice2" id="ggD2"><i class="f5"></i><i class="f2"></i><i class="f6"></i></div>'
      + '<button class="gg-mini" type="button" data-gg="dice">' + esc(T("ارمِ", "Roll")) + "</button>"
      + '<div class="gg-who" id="ggDRes" aria-live="polite">5 · 2 · 6</div></div>';
  }
  function ggXoWin(b) {
    var L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    for (var i = 0; i < L.length; i++) { var a = L[i]; if (b[a[0]] && b[a[0]] === b[a[1]] && b[a[1]] === b[a[2]]) return b[a[0]]; }
    return b.indexOf("") < 0 ? "d" : "";
  }
  function ggXoBot(b) {
    var L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    function tryWin(p) {
      for (var i = 0; i < L.length; i++) {
        var a = L[i], m = [], e = -1;
        for (var j = 0; j < 3; j++) { if (b[a[j]] === p) m.push(a[j]); else if (b[a[j]] === "") e = a[j]; }
        if (m.length === 2 && e >= 0) return e;
      }
      return -1;
    }
    var w = tryWin("O"); if (w >= 0) return w;
    var bl = tryWin("X"); if (bl >= 0) return bl;
    if (b[4] === "") return 4;
    var cor = [0, 2, 6, 8], free = [];
    for (var c = 0; c < 4; c++) if (b[cor[c]] === "") free.push(cor[c]);
    if (free.length) return free[Math.floor(Math.random() * free.length)];
    var any = [];
    for (var q = 0; q < 9; q++) if (b[q] === "") any.push(q);
    return any.length ? any[Math.floor(Math.random() * any.length)] : -1;
  }
  function ggC4Win(b, p) {
    for (var r = 0; r < 6; r++) for (var c = 0; c < 7; c++) {
      var i = r * 7 + c;
      if (b[i] !== p) continue;
      if (c <= 3 && b[i + 1] === p && b[i + 2] === p && b[i + 3] === p) return true;
      if (r <= 2 && b[i + 7] === p && b[i + 14] === p && b[i + 21] === p) return true;
      if (r <= 2 && c <= 3 && b[i + 8] === p && b[i + 16] === p && b[i + 24] === p) return true;
      if (r <= 2 && c >= 3 && b[i + 6] === p && b[i + 12] === p && b[i + 18] === p) return true;
    }
    return false;
  }
  function ggC4Drop(b, col) {
    for (var r = 5; r >= 0; r--) { var i = r * 7 + col; if (b[i] === "") return i; }
    return -1;
  }
  function ggC4Bot(b) {
    for (var c = 0; c < 7; c++) { var i = ggC4Drop(b, c); if (i >= 0) { b[i] = "y"; if (ggC4Win(b, "y")) { b[i] = ""; return c; } b[i] = ""; } }
    for (var c2 = 0; c2 < 7; c2++) { var i2 = ggC4Drop(b, c2); if (i2 >= 0) { b[i2] = "r"; var w = ggC4Win(b, "r"); b[i2] = ""; if (w) return c2; } }
    var order = [3, 2, 4, 1, 5, 0, 6];
    for (var k = 0; k < order.length; k++) if (ggC4Drop(b, order[k]) >= 0) return order[k];
    return -1;
  }
  function ggPaintXo(grid) {
    var st = GGS.xo, btns = grid.querySelectorAll(".c");
    for (var i = 0; i < btns.length; i++) {
      var v = st.b[i];
      btns[i].textContent = v;
      btns[i].className = "c" + (v === "X" ? " x" : v === "O" ? " o" : "");
      btns[i].setAttribute("aria-label", v || T("فارغ", "empty"));
    }
    var el = document.getElementById("ggXSt");
    if (el) {
      var w = ggXoWin(st.b);
      el.textContent = w === "X" ? T("فزت — ثلاث على التوالي", "You won — three in a row") : w === "O" ? T("البوت فاز — جرّب مرة ثانية", "Bot won — try again") : w === "d" ? T("تعادل", "Draw") : T("دورك — أنت X", "Your turn — you are X");
    }
  }
  function ggPaintC4(grid) {
    var st = GGS.c4, btns = grid.querySelectorAll(".c");
    for (var i = 0; i < btns.length; i++) {
      var v = st.b[i];
      btns[i].className = "c" + (v === "r" ? " r" : v === "y" ? " y" : "");
    }
    var el = document.getElementById("ggC4St");
    if (el) {
      if (ggC4Win(st.b, "r")) el.textContent = T("فزت — أربعة على التوالي", "You won — four in a row");
      else if (ggC4Win(st.b, "y")) el.textContent = T("البوت فاز — جرّب مرة ثانية", "Bot won — try again");
      else if (st.b.indexOf("") < 0) el.textContent = T("تعادل — الطاولة امتلت", "Draw — board is full");
      else el.textContent = T("دورك — أحمر", "Your turn — red");
    }
  }
  function ggInit(host) {
    try {
      if (window.__ggDoc) return;
      window.__ggDoc = 1;
      var RM = false;
      try { RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
      function pressStep(btn) {
        var st = GGS.press, txt = btn.querySelector(".gg-pv"), res = document.getElementById("ggPRes");
        if (st.st === 0) {
          st.st = 1; st.n = st.n >= 5 ? 1 : st.n + 1;
          btn.className = "gg-pbtn wait";
          if (txt) txt.textContent = T("انتظر…", "Wait…");
          var dots = document.querySelectorAll("#ggPDots i");
          for (var d = 0; d < dots.length; d++) dots[d].className = d < st.n - 1 ? "on" : "";
          if (res) res.textContent = T("جولة " + st.n + " من 5", "Round " + st.n + " of 5");
          var delay = RM ? 900 : 700 + Math.random() * 1600;
          st.tm = setTimeout(function () {
            st.st = 2; st.t0 = (window.performance && performance.now ? performance.now() : Date.now());
            btn.className = "gg-pbtn go";
            if (txt) txt.textContent = T("اضغط!", "Tap!");
          }, delay);
          return;
        }
        if (st.st === 2) {
          var now = (window.performance && performance.now ? performance.now() : Date.now());
          var ms = Math.max(80, Math.round(now - st.t0));
          st.st = 0;
          btn.className = "gg-pbtn";
          if (txt) txt.textContent = (ms / 1000).toFixed(2);
          var dots2 = document.querySelectorAll("#ggPDots i");
          for (var d2 = 0; d2 < dots2.length; d2++) dots2[d2].className = d2 < st.n ? "on" : "";
          if (!st.best || ms < st.best) st.best = ms;
          if (res) res.textContent = T("أفضل نتيجة: ", "Best: ") + (st.best / 1000).toFixed(2) + T(" ث", "s");
        }
      }
      function speedStart(inp, btn) {
        var st = GGS.speed, w = GG_WORDS[Math.floor(Math.random() * GG_WORDS.length)];
        st.on = true; st.w = T(w[0], w[1]); st.t0 = (window.performance && performance.now ? performance.now() : Date.now());
        var wEl = document.getElementById("ggSW"); if (wEl) wEl.textContent = st.w;
        if (inp) { inp.value = ""; inp.disabled = false; inp.focus(); }
        var h = document.getElementById("ggSH"); if (h) h.textContent = T("اكتبها الآن", "Type it now");
        if (btn) btn.textContent = T("من جديد", "Again");
      }
      function speedInput(inp) {
        var st = GGS.speed; if (!st.on) return;
        var val = String(inp.value || "").trim();
        if (!val || val !== st.w) return;
        var now = (window.performance && performance.now ? performance.now() : Date.now());
        var ms = Math.max(120, Math.round(now - st.t0));
        st.on = false; st.n++;
        inp.disabled = true;
        var h = document.getElementById("ggSH");
        if (h) h.textContent = T("صحيح في ", "Correct in ") + (ms / 1000).toFixed(2) + T(" ث · جولات: ", "s · rounds: ") + st.n;
      }
      document.addEventListener("click", function (e) {
        try {
          var t = e.target && e.target.closest ? e.target.closest("[data-gg], [data-cell]") : null;
          if (!t || !t.closest || !t.closest(".gg-grid")) return;
          var cell = t.getAttribute("data-cell");
          if (cell !== null && cell !== undefined) {
            var par = t.parentNode, kind = par.getAttribute("data-gg");
            if (kind === "xo") {
              var i = Number(cell), st = GGS.xo;
              if (st.busy || st.b[i] || ggXoWin(st.b)) return;
              st.b[i] = "X"; ggPaintXo(par);
              if (ggXoWin(st.b)) return;
              st.busy = true;
              setTimeout(function () { var m = ggXoBot(st.b); if (m >= 0) st.b[m] = "O"; st.busy = false; ggPaintXo(par); }, RM ? 120 : 320);
            } else if (kind === "c4") {
              var idx = Number(cell), col = idx % 7, s2 = GGS.c4;
              if (s2.busy || ggC4Win(s2.b, "r") || ggC4Win(s2.b, "y")) return;
              var slot = ggC4Drop(s2.b, col); if (slot < 0) return;
              s2.b[slot] = "r"; ggPaintC4(par);
              if (ggC4Win(s2.b, "r")) return;
              s2.busy = true;
              setTimeout(function () { var bc = ggC4Bot(s2.b); if (bc >= 0) { var s3 = ggC4Drop(s2.b, bc); if (s3 >= 0) s2.b[s3] = "y"; } s2.busy = false; ggPaintC4(par); }, RM ? 150 : 380);
            }
            return;
          }
          var g = t.getAttribute("data-gg");
          if (g === "press") { pressStep(t); return; }
          if (g === "speed") { speedStart(document.getElementById("ggSI"), t); return; }
          if (g === "xors") { GGS.xo.b = ["", "", "", "", "", "", "", "", ""]; GGS.xo.busy = false; ggPaintXo(document.querySelector(".gg-xo2")); return; }
          if (g === "c4rs") { GGS.c4.b = []; for (var q = 0; q < 42; q++) GGS.c4.b.push(""); GGS.c4.busy = false; ggPaintC4(document.querySelector(".gg-c42")); return; }
          if (g === "roulette") {
            var st4 = GGS.rl, wheel = document.getElementById("ggW2"), rv = document.getElementById("ggRRes");
            if (st4.spin) return;
            st4.spin = true;
            st4.deg += 900 + Math.floor(Math.random() * 1440);
            if (wheel) { wheel.style.transition = RM ? "none" : "transform 2.4s cubic-bezier(.12,.72,.06,1)"; wheel.style.transform = "rotate(" + st4.deg + "deg)"; }
            if (rv) rv.textContent = "…";
            setTimeout(function () { st4.spin = false; var v = Math.floor(Math.random() * 37); st4.val = v; if (rv) rv.textContent = String(v); }, RM ? 200 : 2500);
            return;
          }
          if (g === "dice") {
            var st5 = GGS.dice, box = document.getElementById("ggD2"), res = document.getElementById("ggDRes");
            if (st5.rolling) return;
            st5.rolling = true;
            var ticks = RM ? 1 : 10, k = 0;
            var ds = box ? box.querySelectorAll("i") : [];
            var iv = setInterval(function () {
              k++;
              for (var z = 0; z < ds.length; z++) { var f = 1 + Math.floor(Math.random() * 6); ds[z].className = "f" + f; }
              if (k >= ticks) {
                clearInterval(iv);
                st5.v = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)];
                for (var z2 = 0; z2 < ds.length; z2++) ds[z2].className = "f" + st5.v[z2];
                st5.rolling = false;
                if (res) res.textContent = st5.v.join(" · ") + "  =  " + (st5.v[0] + st5.v[1] + st5.v[2]);
              }
            }, 70);
            return;
          }
        } catch (err) {}
      });
      document.addEventListener("click", function (e) {
        try {
          var b = e.target && e.target.closest ? e.target.closest("[data-play]") : null;
          if (b) { e.preventDefault(); hallOpen(b.getAttribute("data-play")); return; }
          var c = e.target && e.target.closest ? e.target.closest(".gg") : null;
          if (c && e.target.closest(".gg-body") === null) { hallOpen(c.getAttribute("data-game")); }
        } catch (err) {}
      });
      document.addEventListener("input", function (e) { if (e.target && e.target.id === "ggSI") speedInput(e.target); });
      document.addEventListener("keydown", function (e) { if (e.target && e.target.id === "ggSI" && e.key === "Enter") { e.preventDefault(); speedInput(e.target); } });
    } catch (e) {}
  }
  /* ===== قاعة الألعاب: نافذة ملء الشاشة + محرّك لعب حقيقي ===== */
  var HALL = { k: null, open: false, muted: true, actx: null, st: null };
  function hSound(kind) {
    try {
      if (HALL.muted) return;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!HALL.actx) HALL.actx = new AC();
      var ctx = HALL.actx;
      if (ctx.state === "suspended") ctx.resume();
      var t = ctx.currentTime;
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      var f = kind === "win" ? 660 : kind === "lose" ? 180 : kind === "tick" ? 440 : 320;
      o.type = kind === "win" ? "triangle" : "sine";
      o.frequency.setValueAtTime(f, t);
      if (kind === "win") o.frequency.exponentialRampToValueAtTime(f * 1.6, t + 0.18);
      if (kind === "lose") o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.22);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.09, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
      o.start(t); o.stop(t + 0.3);
    } catch (e) {}
  }
  function hBest(k) { try { return Number(localStorage.getItem("pbBest_" + k) || 0) || 0; } catch (e) { return 0; } }
  function hSetBest(k, v) { try { if (!hBest(k) || v > hBest(k)) localStorage.setItem("pbBest_" + k, String(v)); } catch (e) {} }
  var HALL_NAMES = [["محمد", "Mohammed"], ["نورة", "Noura"], ["سالم", "Salem"], ["مريم", "Mariam"], ["خالد", "Khalid"], ["يوسف", "Yousef"], ["ليان", "Layan"], ["فهد", "Fahd"], ["سارة", "Sara"], ["عبدالله", "Abdullah"]];
  function hallCss() {
    var R = [
      ".ph-bg{position:fixed;inset:0;z-index:90;background:radial-gradient(120% 90% at 50% 0%,rgba(0,255,94,.13),rgba(4,10,8,.98) 60%),#050a08;display:flex;flex-direction:column;opacity:0;pointer-events:none;transition:opacity .3s;overflow:hidden}",
      ".ph-bg.on{opacity:1;pointer-events:auto}",
      ".ph-bg:before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(0,255,94,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,94,.07) 1px,transparent 1px);background-size:46px 46px;mask-image:radial-gradient(80% 60% at 50% 100%,#000,transparent 78%);-webkit-mask-image:radial-gradient(80% 60% at 50% 100%,#000,transparent 78%);pointer-events:none;animation:phGrid 11s ease-in-out infinite}",
      ".ph-bg:after{content:'';position:absolute;inset:auto 0 -30% 0;height:60%;background:radial-gradient(closest-side,rgba(0,255,94,.18),transparent);pointer-events:none;animation:phBreathe 8s ease-in-out infinite}",
      "@keyframes phGrid{0%,100%{opacity:.5;background-position:0 0,0 0}50%{opacity:1;background-position:0 -9px,9px 0}}",
      "@keyframes phBreathe{0%,100%{opacity:.55;transform:scale(.95)}50%{opacity:1;transform:scale(1.07)}}",
      ".ph-halos{position:absolute;inset:0;overflow:hidden;pointer-events:none}",
      ".ph-halos i{position:absolute;display:block;border-radius:50%;background:radial-gradient(closest-side,rgba(0,255,94,.2),transparent 72%);animation:phDrift 26s ease-in-out infinite}",
      ".ph-halos i:nth-child(1){width:52vw;height:52vw;top:-16%;left:-10%}",
      ".ph-halos i:nth-child(2){width:44vw;height:44vw;bottom:-18%;right:-8%;background:radial-gradient(closest-side,rgba(0,194,255,.15),transparent 72%);animation-duration:36s;animation-delay:-9s}",
      ".ph-halos i:nth-child(3){width:34vw;height:34vw;top:36%;left:44%;animation-duration:46s;animation-delay:-18s;opacity:.85}",
      "@keyframes phDrift{0%{transform:translate3d(0,0,0) scale(1)}33%{transform:translate3d(4vw,-3vh,0) scale(1.14)}66%{transform:translate3d(-3vw,3vh,0) scale(.92)}100%{transform:translate3d(0,0,0) scale(1)}}",
      ".ph-dust{position:absolute;inset:0;overflow:hidden;pointer-events:none}",
      ".ph-dust i{position:absolute;bottom:-12px;width:3px;height:3px;border-radius:50%;background:rgba(0,255,94,.6);box-shadow:0 0 8px rgba(0,255,94,.7);animation:phRise linear infinite}",
      "@keyframes phRise{0%{transform:translateY(0) scale(.7);opacity:0}10%{opacity:.85}70%{opacity:.45}100%{transform:translateY(-96vh) scale(1.15);opacity:0}}",
      ".ph-top{position:relative;z-index:2;display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid rgba(255,255,255,.08);background:rgba(6,12,10,.72);backdrop-filter:blur(8px)}",
      ".ph-t{font-size:16px;font-weight:900;color:#eef3f8}",
      ".ph-cmd{font-size:11px;font-weight:800;color:#00ff5e;background:rgba(0,255,94,.12);border:1px solid rgba(0,255,94,.25);border-radius:6px;padding:2px 7px}",
      ".ph-x,.ph-snd{margin-inline-start:auto;font-family:inherit;font-size:12.5px;font-weight:800;color:#c9d0da;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:8px 12px;cursor:pointer}",
      ".ph-snd{margin-inline-start:0}",
      ".ph-x:hover,.ph-snd:hover{border-color:rgba(0,255,94,.5);color:#fff}",
      ".ph-x:focus-visible,.ph-snd:focus-visible{outline:2px solid #00ff5e;outline-offset:2px}",
      ".ph-body{position:relative;z-index:1;flex:1;display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:26px;padding:22px 28px 30px;overflow:auto;align-items:center}",
      ".ph-main{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;min-width:0}",
      ".ph-side{align-self:center;display:flex;flex-direction:column;gap:12px;padding:18px;border-radius:18px;background:linear-gradient(180deg,rgba(0,255,94,.08),rgba(255,255,255,.02));border:1px solid rgba(0,255,94,.16);box-shadow:0 22px 55px rgba(0,0,0,.4)}",
      ".ph-pname{font-size:19px;font-weight:900;color:#eef3f8}",
      ".ph-pcmd{align-self:flex-start;font-size:11px;font-weight:800;color:#00ff5e;background:rgba(0,255,94,.12);border:1px solid rgba(0,255,94,.25);border-radius:6px;padding:2px 7px}",
      ".ph-pdesc{margin:0;font-size:12.5px;line-height:1.8;color:#9aa4b2}",
      ".ph-pbest{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.08);font-size:12px;font-weight:800;color:#9aa4b2}",
      ".ph-pbest b{font-size:19px;color:#00ff5e;font-variant-numeric:tabular-nums}",
      ".ph-plog{border-top:1px solid rgba(255,255,255,.08);padding-top:10px}",
      ".ph-plh{font-size:11px;font-weight:800;color:#6f7a88;margin-bottom:7px}",
      ".ph-plog ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px}",
      ".ph-li{display:flex;align-items:center;gap:9px;font-size:12.5px;font-weight:800;color:#c9d0da}",
      ".ph-ln{width:18px;height:18px;border-radius:50%;display:grid;place-items:center;font-size:10px;color:#04170b;background:rgba(0,255,94,.75);flex:0 0 auto}",
      ".ph-lempty{color:#5d6675;font-weight:700}",
      ".ph-score{display:flex;gap:9px;flex-wrap:wrap;justify-content:center}",
      ".ph-s{font-size:13px;font-weight:800;color:#9aa4b2;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:7px 13px}",
      ".ph-s b{font-size:15.5px;color:#00ff5e;font-variant-numeric:tabular-nums;margin-inline-start:6px}",
      ".ph-stage{width:100%;max-width:min(100%,62vw);display:flex;flex-direction:column;align-items:center;gap:16px}",
      ".ph-msg{font-size:13.5px;font-weight:800;color:#c9d0da;min-height:22px;text-align:center}"

      ,".ph-btn{font-family:inherit;font-size:16px;font-weight:900;color:#04170b;background:#00ff5e;border:0;border-radius:12px;padding:14px 30px;cursor:pointer;transition:transform .15s,box-shadow .25s}",
      ".ph-btn:hover{box-shadow:0 10px 28px rgba(0,255,94,.35)}",
      ".ph-btn:active{transform:scale(.97)}",
      ".ph-btn:focus-visible{outline:2px solid #00ff5e;outline-offset:3px}",
      ".ph-big{width:200px;height:200px;border-radius:50%;border:3px solid rgba(0,255,94,.5);background:radial-gradient(circle at 50% 40%,rgba(0,255,94,.18),rgba(0,255,94,.03));display:grid;place-items:center;cursor:pointer;font-family:inherit;font-size:28px;font-weight:900;color:#00ff5e;transition:transform .12s,border-color .25s,box-shadow .25s}",
      ".ph-big.go{border-color:#00ff5e;box-shadow:0 0 52px rgba(0,255,94,.55);background:radial-gradient(circle at 50% 40%,rgba(0,255,94,.42),rgba(0,255,94,.08))}",
      ".ph-big:active{transform:scale(.96)}",
      ".ph-in{width:100%;max-width:360px;font-family:inherit;font-size:19px;font-weight:800;text-align:center;color:#eef3f8;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:13px;outline:none}",
      ".ph-in:focus{border-color:rgba(0,255,94,.6);box-shadow:0 0 0 4px rgba(0,255,94,.12)}",
      ".ph-word{font-size:clamp(26px,3vw,38px);font-weight:900;color:#fff;letter-spacing:.5px}",
      ".ph-xo{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:10px!important;width:min(100%,560px,62vh)!important}",
      ".ph-xo button{width:100%;aspect-ratio:1;border-radius:16px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);font-family:inherit;font-size:clamp(30px,4vw,54px);font-weight:900;color:#7d8794;cursor:pointer;display:grid;place-items:center;transition:background .2s,color .2s,transform .12s}",
      ".ph-xo button:hover{background:rgba(255,255,255,.08)}",
      ".ph-xo button.x{color:#00ff5e;background:rgba(0,255,94,.14);border-color:rgba(0,255,94,.4);text-shadow:0 0 22px rgba(0,255,94,.6)}",
      ".ph-xo button.o{color:#00c2ff;background:rgba(0,194,255,.14);border-color:rgba(0,194,255,.4);text-shadow:0 0 22px rgba(0,194,255,.6)}",
      ".ph-xo button:focus-visible{outline:2px solid #00ff5e;outline-offset:2px}",
      ".ph-c4{display:grid!important;grid-template-columns:repeat(7,1fr)!important;gap:6px!important;width:min(100%,700px,66vh)!important;padding:12px;border-radius:18px;background:rgba(0,194,255,.06);border:1px solid rgba(0,194,255,.18)}",
      ".ph-c4 button{width:100%;aspect-ratio:1;border-radius:50%;border:0;padding:0;cursor:pointer;background:rgba(255,255,255,.08);transition:background .2s,transform .2s,box-shadow .3s}",
      ".ph-c4 button.r{background:#ff5a5a;box-shadow:0 0 16px rgba(255,90,90,.6);animation:phDrop .3s ease-out}",
      ".ph-c4 button.y{background:#ffd166;box-shadow:0 0 16px rgba(255,209,102,.55);animation:phDrop .3s ease-out}",
      "@keyframes phDrop{from{transform:translateY(-18px);opacity:.4}to{transform:none;opacity:1}}",
      ".ph-wheel{width:clamp(260px,26vw,420px);height:clamp(260px,26vw,420px);border-radius:50%;background:repeating-conic-gradient(from 0deg,#00ff5e 0 9deg,#16202a 9deg 18deg);position:relative;box-shadow:inset 0 0 0 5px rgba(0,0,0,.4),0 24px 60px rgba(0,0,0,.5)}",
      ".ph-wheel:after{content:'';position:absolute;top:-11px;left:50%;transform:translateX(-50%);border-left:11px solid transparent;border-right:11px solid transparent;border-top:16px solid #00ff5e;filter:drop-shadow(0 0 7px rgba(0,255,94,.9))}",
      ".ph-wheel span{position:absolute;inset:32%;border-radius:50%;background:#070d0a;display:grid;place-items:center;font-size:clamp(30px,4vw,46px);font-weight:900;color:#eef3f8;box-shadow:0 0 0 2px rgba(255,255,255,.12)}",
      ".ph-dice{display:flex;gap:20px}",
      ".ph-dice i{width:clamp(90px,9vw,150px);height:clamp(90px,9vw,150px);border-radius:16px;background:#e7ecf3;position:relative;display:block;box-shadow:0 14px 30px rgba(0,0,0,.45)}",
      ".ph-dice i:after{content:'';position:absolute;inset:0;border-radius:16px;background-repeat:no-repeat;background-position:center;background-size:74% 74%}"

      ,".ph-dice i.f1:after{background-image:radial-gradient(circle at 50% 50%,#04170b 13%,transparent 13.6%)}",
      ".ph-dice i.f2:after{background-image:radial-gradient(circle at 30% 30%,#04170b 12.5%,transparent 13.1%),radial-gradient(circle at 70% 70%,#04170b 12.5%,transparent 13.1%)}",
      ".ph-dice i.f3:after{background-image:radial-gradient(circle at 28% 28%,#04170b 12%,transparent 12.6%),radial-gradient(circle at 50% 50%,#04170b 12%,transparent 12.6%),radial-gradient(circle at 72% 72%,#04170b 12%,transparent 12.6%)}",
      ".ph-dice i.f4:after{background-image:radial-gradient(circle at 28% 28%,#04170b 11.5%,transparent 12.1%),radial-gradient(circle at 72% 28%,#04170b 11.5%,transparent 12.1%),radial-gradient(circle at 28% 72%,#04170b 11.5%,transparent 12.1%),radial-gradient(circle at 72% 72%,#04170b 11.5%,transparent 12.1%)}",
      ".ph-dice i.f5:after{background-image:radial-gradient(circle at 26% 26%,#04170b 11%,transparent 11.6%),radial-gradient(circle at 74% 26%,#04170b 11%,transparent 11.6%),radial-gradient(circle at 50% 50%,#04170b 11%,transparent 11.6%),radial-gradient(circle at 26% 74%,#04170b 11%,transparent 11.6%),radial-gradient(circle at 74% 74%,#04170b 11%,transparent 11.6%)}",
      ".ph-dice i.f6:after{background-image:radial-gradient(circle at 28% 26%,#04170b 10.5%,transparent 11.1%),radial-gradient(circle at 28% 50%,#04170b 10.5%,transparent 11.1%),radial-gradient(circle at 28% 74%,#04170b 10.5%,transparent 11.1%),radial-gradient(circle at 72% 26%,#04170b 10.5%,transparent 11.1%),radial-gradient(circle at 72% 50%,#04170b 10.5%,transparent 11.1%),radial-gradient(circle at 72% 74%,#04170b 10.5%,transparent 11.1%)}",
      ".ph-flash{position:absolute;inset:0;pointer-events:none;opacity:0;z-index:3}",
      ".ph-flash.win{animation:phWin .8s ease-out}",
      ".ph-flash.lose{animation:phLose .8s ease-out}",
      "@keyframes phWin{0%{opacity:1;background:radial-gradient(circle at 50% 45%,rgba(0,255,94,.42),transparent 62%)}100%{opacity:0}}",
      "@keyframes phLose{0%{opacity:1;background:radial-gradient(circle at 50% 45%,rgba(255,80,80,.38),transparent 62%)}100%{opacity:0}}",
      ".ph-stage.shake{animation:phShake .42s cubic-bezier(.36,.07,.19,.97)}",
      "@keyframes phShake{10%,90%{transform:translateX(-3px)}20%,80%{transform:translateX(5px)}30%,50%,70%{transform:translateX(-8px)}40%,60%{transform:translateX(8px)}}",
      ".ph-fin{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}",
      ".ph-fint{font-size:clamp(26px,3.6vw,42px);font-weight:900;color:#00ff5e;text-shadow:0 0 34px rgba(0,255,94,.5);line-height:1.2}",
      ".ph-finv{font-size:clamp(15px,1.6vw,21px);font-weight:900;color:#eef3f8}",
      ".ph-finb{font-size:12.5px;font-weight:800;color:#9aa4b2;margin-bottom:10px}",
      "@media(max-width:880px){.ph-body{grid-template-columns:1fr;gap:16px;padding:16px 14px 26px;align-items:start}.ph-main{order:1}.ph-side{order:2;width:100%}.ph-stage{max-width:100%}.ph-halos i:nth-child(1){width:95vw;height:95vw}}",
      "@media(max-width:430px){.ph-xo{gap:7px!important}.ph-c4{gap:4px!important;padding:8px!important}.ph-dice{gap:12px}.ph-big{width:150px;height:150px;font-size:23px}.ph-t{font-size:14px}}",
      "@media(prefers-reduced-motion:reduce){.ph-halos i,.ph-dust i,.ph-bg:before,.ph-bg:after{animation:none!important}.ph-bg,.ph-c4 button.r,.ph-c4 button.y,.ph-flash.win,.ph-flash.lose,.ph-stage.shake{transition:none;animation:none}}"
    ];
    return "<style>" + R.join("") + "</style>";
  }
  function hallHtml() {
    var dust = "";
    for (var i = 0; i < 16; i++) {
      dust += '<i style="left:' + (2 + Math.round(Math.random() * 96)) + '%;animation-duration:' + (9 + Math.round(Math.random() * 9)) + 's;animation-delay:-' + Math.round(Math.random() * 12) + 's"></i>';
    }
    return hallCss()
      + '<div class="ph-bg" id="phBg" role="dialog" aria-modal="true" aria-label="' + esc(T("قاعة الألعاب", "Game hall")) + '">'
      + '<div class="ph-halos" aria-hidden="true"><i></i><i></i><i></i></div>'
      + '<div class="ph-dust" aria-hidden="true">' + dust + "</div>"
      + '<div class="ph-flash" id="phFlash"></div>'
      + '<div class="ph-top"><span class="ph-t" id="phTitle">' + esc(T("لعبة", "Game")) + '</span><span class="ph-cmd" id="phCmd">/press</span>'
      + '<button class="ph-snd" id="phSnd" type="button" aria-pressed="false">' + esc(T("الصوت: مكتوم", "Sound: off")) + "</button>"
      + '<button class="ph-x" id="phX" type="button">' + esc(T("إغلاق", "Close")) + "</button></div>"
      + '<div class="ph-body"><div class="ph-main"><div class="ph-score" id="phScore"></div><div class="ph-stage" id="phStage"></div><div class="ph-msg" id="phMsg" aria-live="polite"></div></div><aside class="ph-side" id="phSide"></aside></div></div>';
  }
  function hallMount(host) {
    try {
      if (document.getElementById("phBg")) return;
      var d = document.createElement("div");
      d.innerHTML = hallHtml();
      while (d.firstChild) document.body.appendChild(d.firstChild);
      var bg = document.getElementById("phBg");
      bg.addEventListener("click", function (e) {
        if (e.target === bg) hallClose();
        var x = e.target.closest ? e.target.closest("#phX") : null;
        if (x) hallClose();
        var s = e.target.closest ? e.target.closest("#phSnd") : null;
        if (s) {
          HALL.muted = !HALL.muted;
          s.textContent = HALL.muted ? T("الصوت: مكتوم", "Sound: off") : T("الصوت: مفعّل", "Sound: on");
          s.setAttribute("aria-pressed", HALL.muted ? "false" : "true");
          if (!HALL.muted) hSound("tick");
        }
        var ag = e.target.closest ? e.target.closest('[data-ph="again"]') : null;
        if (ag) hallOpen(HALL.k);
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && HALL.open) hallClose(); });
    } catch (e) {}
  }
  function hallClose() {
    try {
      HALL.open = false;
      var bg = document.getElementById("phBg");
      if (bg) bg.className = "ph-bg";
      document.documentElement.style.overflow = "";
    } catch (e) {}
  }
  function hallScore(parts) {
    var el = document.getElementById("phScore");
    if (!el) return;
    var h = "";
    for (var i = 0; i < parts.length; i++) h += '<span class="ph-s">' + esc(parts[i][0]) + "<b>" + esc(parts[i][1]) + "</b></span>";
    el.innerHTML = h;
  }
  function hallPanel() {
    var el = document.getElementById("phSide");
    if (!el) return;
    var m = HALL_META[HALL.k];
    if (!m) return;
    var st = HALL.st || { best: 0, log: [] };
    var log = st.log || [], rows = "";
    for (var i = 0; i < log.length; i++) rows += '<li class="ph-li"><span class="ph-ln">' + (i + 1) + '</span><span>' + esc(log[i]) + "</span></li>";
    if (!rows) rows = '<li class="ph-li ph-lempty">' + esc(T("ما فيه نتائج بعد", "No results yet")) + "</li>";
    el.innerHTML = '<div class="ph-pname">' + esc(T(m.ar, m.en)) + "</div>"
      + '<div class="ph-pcmd">' + esc(m.cmd) + "</div>"
      + '<p class="ph-pdesc">' + esc(T(m.d[0], m.d[1])) + "</p>"
      + '<div class="ph-pbest"><span>' + esc(T("أفضل نتيجة", "Best score")) + "</span><b>" + esc(String(st.best || 0)) + "</b></div>"
      + '<div class="ph-plog"><div class="ph-plh">' + esc(T("آخر الجولات", "Last rounds")) + "</div><ul>" + rows + "</ul></div>";
  }
  function hallLog(t) {
    try {
      var st = HALL.st;
      if (!st) return;
      st.log = st.log || [];
      st.log.unshift(t);
      if (st.log.length > 3) st.log.length = 3;
      hallPanel();
    } catch (e) {}
  }
  function hallMsg(t) { var m = document.getElementById("phMsg"); if (m) m.textContent = t; }
  function hallStage(html) { var s = document.getElementById("phStage"); if (s) s.innerHTML = html; }
  function hallFlash(kind) {
    try {
      var f = document.getElementById("phFlash");
      if (f) { f.className = "ph-flash " + kind; setTimeout(function () { f.className = "ph-flash"; }, 820); }
      var s = document.getElementById("phStage");
      if (s) {
        s.classList.remove("shake");
        void s.offsetWidth;
        s.classList.add("shake");
        setTimeout(function () { s.classList.remove("shake"); }, 470);
      }
    } catch (e) {}
  }

  try { window.__hallMount = hallMount; window.__hallOpen = hallOpen; } catch (e) {}
  var HALL_META = {
    press: { ar: "الضغط", en: "Press", cmd: "/press", rounds: 5, d: ["اضغط أول ما يتحول الزر للأخضر، ونقاطك على سرعة ردك.", "Tap the moment it turns green. Your score is your reaction speed."] },
    speed: { ar: "السرعة", en: "Speed", cmd: "/speed", rounds: 5, d: ["تطلع كلمة وتكتبها بأسرع ما تقدر، والمتوسط يحدد نتيجتك.", "A word appears. Type it fast; your average sets the score."] },
    xo: { ar: "إكس أو", en: "Tic-tac-toe", cmd: "/xo", rounds: 3, d: ["ثلاث جولات ضد بوت يفوز إن قدر ويسد عليك.", "Three rounds against a bot that wins when it can and blocks you."] },
    connect4: { ar: "كونكت 4", en: "Connect 4", cmd: "/connect4", rounds: 3, d: ["أربع حبات على خط واحد تفوز. ترص أحمر والبوت أصفر.", "Four in a row wins. You drop red, the bot drops yellow."] },
    roulette: { ar: "روليت", en: "Roulette", cmd: "/roulette", rounds: 5, d: ["خمس لفات، ومجموع الأرقام اللي تطلع هو نقاطك.", "Five spins. The numbers you land on add up to your score."] },
    dice: { ar: "نرد", en: "Dice", cmd: "/dice", rounds: 5, d: ["خمس رميات بثلاث حجارة، ومجموع العيون هو نقاطك.", "Five rolls of three dice. The pips add up to your score."] }
  };
  function hallOpen(k) {
    try {
      if (!HALL_META[k]) return;
      hallMount();
      HALL.k = k; HALL.open = true;
      var bg = document.getElementById("phBg");
      if (!bg) return;
      bg.className = "ph-bg on";
      try { document.documentElement.style.overflow = "hidden"; } catch (e) {}
      var m = HALL_META[k];
      var t = document.getElementById("phTitle"); if (t) t.textContent = T(m.ar, m.en);
      var c = document.getElementById("phCmd"); if (c) c.textContent = m.cmd;
      HALL.st = { round: 1, rounds: m.rounds, score: 0, best: hBest(k), acc: 0, t0: 0, phase: 0, board: null, busy: false, log: [] };
      hallScore([[T("الجولة", "Round"), "1/" + m.rounds], [T("النقاط", "Score"), "0"], [T("أفضل", "Best"), String(HALL.st.best)]]);
      hallMsg("");
      hallPanel();
      if (k === "press") hallPress();
      else if (k === "speed") hallSpeed();
      else if (k === "xo") hallXo();
      else if (k === "connect4") hallC4();
      else if (k === "roulette") hallRoulette();
      else hallDice();
    } catch (e) {}
  }
  function hallTick() {
    var m = HALL_META[HALL.k], st = HALL.st;
    hallScore([[T("الجولة", "Round"), Math.min(st.round, st.rounds) + "/" + m.rounds], [T("النقاط", "Score"), String(st.score)], [T("أفضل", "Best"), String(st.best)]]);
  }
  function hallDone(label, val) {
    var st = HALL.st;
    if (st.score > st.best) { st.best = st.score; hSetBest(HALL.k, st.score); }
    hallTick();
    hallPanel();
    hallStage('<div class="ph-fin"><div class="ph-fint">' + esc(label) + "</div>"
      + '<div class="ph-finv">' + esc(val) + "</div>"
      + '<div class="ph-finb">' + esc(T("أفضل نتيجة", "Best score")) + ": " + esc(String(st.best)) + "</div>"
      + '<button class="ph-btn" data-ph="again" type="button">' + esc(T("العب مرة ثانية", "Play again")) + "</button></div>");
  }
  /* ---- الضغط ---- */
  function hallPress() {
    var st = HALL.st;
    hallStage('<button class="ph-big" id="phPress" type="button">' + esc(T("ابدأ", "Start")) + "</button>");
    var b = document.getElementById("phPress");
    if (!b) return;
    st.phase = 0;
    b.addEventListener("click", function () {
      if (st.phase === 0) {
        st.phase = 1;
        b.className = "ph-big";
        b.textContent = T("انتظر…", "Wait…");
        hallMsg(T("لا تضغط قبل الأخضر", "Don't tap before green"));
        var delay = 700 + Math.random() * 1900;
        setTimeout(function () {
          if (!HALL.open) return;
          st.phase = 2;
          st.t0 = (window.performance && performance.now ? performance.now() : Date.now());
          b.className = "ph-big go";
          b.textContent = T("اضغط!", "Tap!");
          hallMsg(T("الآن!", "Now!"));
          hSound("tick");
        }, delay);
        return;
      }
      if (st.phase === 1) { hallMsg(T("بدري! انتظر الأخضر", "Too early! wait for green")); hSound("lose"); return; }
      if (st.phase === 2) {
        var ms = Math.max(80, Math.round((window.performance && performance.now ? performance.now() : Date.now()) - st.t0));
        var pts = Math.max(1, Math.round((2000 - ms) / 100));
        st.score += pts;
        st.round++;
        hSound("win");
        if (st.round > st.rounds) { hallDone(T("خلصت الجولات", "Rounds done"), T("نقاطك: ", "Your score: ") + st.score); return; }
        hallTick();
        hallLog((ms / 1000).toFixed(2) + T(" ث", "s"));
        hallMsg((ms / 1000).toFixed(2) + T(" ث", "s") + " · " + T("الجولة ", "Round ") + st.round);
        st.phase = 0;
        b.className = "ph-big";
        b.textContent = (ms / 1000).toFixed(2);
      }
    });
  }
  /* ---- السرعة ---- */
  function hallSpeed() {
    var st = HALL.st;
    hallStage('<div class="ph-word" id="phWord">—</div><input class="ph-in" id="phIn" type="text" autocomplete="off" spellcheck="false" placeholder="' + esc(T("اكتب الكلمة", "Type the word")) + '" /><button class="ph-btn" id="phStart" type="button">' + esc(T("ابدأ", "Start")) + "</button>");
    var inp = document.getElementById("phIn"), word = document.getElementById("phWord"), btn = document.getElementById("phStart");
    st.acc = 0;
    function start() {
      var w = GG_WORDS[Math.floor(Math.random() * GG_WORDS.length)];
      st.w = T(w[0], w[1]);
      st.t0 = (window.performance && performance.now ? performance.now() : Date.now());
      st.phase = 1;
      if (word) word.textContent = st.w;
      if (inp) { inp.value = ""; inp.disabled = false; inp.focus(); }
      hallMsg(T("اكتبها بأسرع ما تقدر", "Type it fast"));
    }
    if (btn) btn.addEventListener("click", start);
    if (inp) inp.addEventListener("input", function () {
      if (st.phase !== 1) return;
      if (String(inp.value || "").trim() !== st.w) return;
      var ms = Math.max(120, Math.round((window.performance && performance.now ? performance.now() : Date.now()) - st.t0));
      st.acc += ms;
      st.score = Math.max(0, Math.round(100000 / Math.max(400, st.acc)));
      st.round++;
      st.phase = 0;
      inp.disabled = true;
      hSound("win");
      hallTick();
      if (st.round > st.rounds) { hallDone(T("خلصت الكلمات", "Words done"), T("متوسط ", "Average ") + (st.acc / st.rounds / 1000).toFixed(2) + T(" ث للكلمة", "s per word")); return; }
      hallLog((ms / 1000).toFixed(2) + T(" ث", "s"));
      hallMsg((ms / 1000).toFixed(2) + T(" ث · الجولة ", "s · round ") + st.round);
      start();
    });
  }
  /* ---- إكس أو ---- */
  function hallXo() {
    var st = HALL.st;
    st.board = ["", "", "", "", "", "", "", "", ""];
    st.busy = false;
    var cs = "";
    for (var i = 0; i < 9; i++) cs += '<button type="button" data-xc="' + i + '"></button>';
    hallStage('<div class="ph-xo" id="phXo">' + cs + "</div>");
    paintXo();
    var box = document.getElementById("phXo");
    if (box) box.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-xc]") : null;
      if (!b || st.busy) return;
      var i2 = Number(b.getAttribute("data-xc"));
      if (st.board[i2] || ggXoWin(st.board)) return;
      st.board[i2] = "X"; paintXo(); hSound("tick");
      if (ggXoWin(st.board)) return finishXo();
      st.busy = true;
      setTimeout(function () {
        if (!HALL.open) return;
        var mv = ggXoBot(st.board); if (mv >= 0) st.board[mv] = "O";
        st.busy = false; paintXo();
        if (ggXoWin(st.board)) finishXo();
      }, 340);
    });
  }
  function paintXo() {
    var st = HALL.st, box = document.getElementById("phXo");
    if (!box) return;
    var bs = box.querySelectorAll("[data-xc]");
    for (var i = 0; i < bs.length; i++) { var v = st.board[i]; bs[i].textContent = v; bs[i].className = v === "X" ? "x" : v === "O" ? "o" : ""; }
    var w = ggXoWin(st.board);
    if (w === "X") hallMsg(T("فزت الجولة", "You won the round"));
    else if (w === "O") hallMsg(T("البوت فاز الجولة", "Bot won the round"));
    else if (w === "d") hallMsg(T("تعادل", "Draw"));
    else hallMsg(T("دورك — أنت X", "Your turn — you are X"));
  }
  function finishXo() {
    var st = HALL.st, w = ggXoWin(st.board);
    if (w === "X") { st.score += 3; hSound("win"); hallFlash("win"); }
    else if (w === "O") { hSound("lose"); hallFlash("lose"); }
    hallLog(w === "X" ? T("فوز", "Win") : w === "O" ? T("خسارة", "Loss") : T("تعادل", "Draw"));
    st.round++; hallTick();
    if (st.round > st.rounds) { hallDone(T("خلصت الجولات", "Rounds done"), T("نقاطك: ", "Your score: ") + st.score); return; }
    setTimeout(function () { if (HALL.open && HALL.k === "xo") hallXo(); }, 900);
  }
  /* ---- كونكت 4 ---- */
  function hallC4() {
    var st = HALL.st;
    st.board = []; for (var i = 0; i < 42; i++) st.board.push("");
    st.busy = false;
    var cs = "";
    for (var j = 0; j < 42; j++) cs += '<button type="button" data-cc="' + j + '"></button>';
    hallStage('<div class="ph-c4" id="phC4">' + cs + "</div>");
    paintC4();
    var box = document.getElementById("phC4");
    if (box) box.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-cc]") : null;
      if (!b || st.busy) return;
      if (ggC4Win(st.board, "r") || ggC4Win(st.board, "y")) return;
      var col = Number(b.getAttribute("data-cc")) % 7;
      var slot = ggC4Drop(st.board, col); if (slot < 0) return;
      st.board[slot] = "r"; paintC4(); hSound("tick");
      if (ggC4Win(st.board, "r")) return finishC4();
      st.busy = true;
      setTimeout(function () {
        if (!HALL.open) return;
        var bc = ggC4Bot(st.board);
        if (bc >= 0) { var s2 = ggC4Drop(st.board, bc); if (s2 >= 0) st.board[s2] = "y"; }
        st.busy = false; paintC4();
        if (ggC4Win(st.board, "y")) finishC4();
      }, 420);
    });
  }
  function paintC4() {
    var st = HALL.st, box = document.getElementById("phC4");
    if (!box) return;
    var bs = box.querySelectorAll("[data-cc]");
    for (var i = 0; i < bs.length; i++) { var v = st.board[i]; bs[i].className = v === "r" ? "r" : v === "y" ? "y" : ""; }
    if (ggC4Win(st.board, "r")) hallMsg(T("فزت!", "You won!"));
    else if (ggC4Win(st.board, "y")) hallMsg(T("البوت فاز", "Bot won"));
    else hallMsg(T("دورك — أحمر", "Your turn — red"));
  }
  function finishC4() {
    var st = HALL.st;
    if (ggC4Win(st.board, "r")) { st.score += 5; hSound("win"); hallFlash("win"); }
    else { hSound("lose"); hallFlash("lose"); }
    hallLog(ggC4Win(st.board, "r") ? T("فوز", "Win") : T("خسارة", "Loss"));
    st.round++; hallTick();
    if (st.round > st.rounds) { hallDone(T("خلصت الجولات", "Rounds done"), T("نقاطك: ", "Your score: ") + st.score); return; }
    setTimeout(function () { if (HALL.open && HALL.k === "connect4") hallC4(); }, 1100);
  }
  /* ---- روليت ---- */
  function hallRoulette() {
    var st = HALL.st;
    hallStage('<div class="ph-wheel" id="phW"><span id="phWN">—</span></div><button class="ph-btn" id="phSpin" type="button">' + esc(T("دور", "Spin")) + "</button>");
    var w = document.getElementById("phW"), n = document.getElementById("phWN"), b = document.getElementById("phSpin");
    if (b) b.addEventListener("click", function () {
      if (st.busy) return;
      st.busy = true;
      var deg = 900 + Math.floor(Math.random() * 1600);
      if (w) { w.style.transition = "transform 2.6s cubic-bezier(.12,.72,.06,1)"; w.style.transform = "rotate(" + deg + "deg)"; }
      if (n) n.textContent = "…";
      hallMsg(T("تدور…", "Spinning…"));
      setTimeout(function () {
        if (!HALL.open) return;
        var v = Math.floor(Math.random() * 37);
        st.busy = false;
        if (n) n.textContent = String(v);
        st.score += v; st.round++;
        hSound(v % 2 === 0 ? "win" : "tick");
        hallTick();
        if (st.round > st.rounds) { hallDone(T("خلصت اللفات", "Spins done"), T("مجموع الأرقام: ", "Numbers total: ") + st.score); return; }
        hallLog(String(v));
        hallMsg(T("طلع ", "Landed ") + v);
      }, 2700);
    });
  }
  /* ---- نرد ---- */
  function hallDice() {
    var st = HALL.st;
    hallStage('<div class="ph-dice" id="phD"><i class="f5"></i><i class="f2"></i><i class="f6"></i></div><button class="ph-btn" id="phRoll" type="button">' + esc(T("ارمِ", "Roll")) + "</button>");
    var box = document.getElementById("phD"), b = document.getElementById("phRoll");
    if (b) b.addEventListener("click", function () {
      if (st.busy) return;
      st.busy = true;
      var ds = box ? box.querySelectorAll("i") : [], k = 0;
      var iv = setInterval(function () {
        k++;
        for (var z = 0; z < ds.length; z++) ds[z].className = "f" + (1 + Math.floor(Math.random() * 6));
        if (k >= 10) {
          clearInterval(iv);
          var v = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)];
          for (var z2 = 0; z2 < ds.length; z2++) ds[z2].className = "f" + v[z2];
          var sum = v[0] + v[1] + v[2];
          st.score += sum; st.round++; st.busy = false;
          hSound(sum >= 11 ? "win" : "tick");
          hallTick();
          if (st.round > st.rounds) { hallDone(T("خلصت الرميات", "Rolls done"), T("مجموع النقاط: ", "Total: ") + st.score); return; }
          hallLog(String(sum));
          hallMsg(v.join(" · ") + "  =  " + sum);
        }
      }, 65);
    });
  }

  function ggCards() {
    var out = "";
    for (var i = 0; i < GG.length; i++) {
      out += '<article class="gg" data-game="' + esc(GG[i].k) + '">'
        + '<div class="gg-h"><b>' + esc(T(GG[i].ar, GG[i].en)) + "</b>"
        + '<button class="gg-play" type="button" data-play="' + esc(GG[i].k) + '">' + esc(T("العب", "Play")) + "</button>"
        + '<code>' + esc(GG[i].cmd) + "</code></div>"
        + '<p class="gg-p">' + esc(T(GG[i].line[0], GG[i].line[1])) + "</p>"
        + ggW(GG[i].k)
        + "</article>";
    }
    return out;
  }
  var GG_CSS = "<style>"
    + ".gg-grid{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:12px!important;margin-top:14px!important}"
    + "@media(max-width:820px){.gg-grid{grid-template-columns:repeat(2,1fr)!important}}"
    + "@media(max-width:460px){.gg-grid{grid-template-columns:1fr!important}}"
    + ".gg{border:1px solid rgba(255,255,255,.07);border-radius:16px;background:linear-gradient(180deg,#141a21,#0b1014);padding:13px;transition:transform .35s,border-color .35s,box-shadow .35s;position:relative;overflow:hidden}"
    + ".gg:hover{transform:translateY(-3px);border-color:rgba(0,255,94,.35);box-shadow:0 14px 34px rgba(0,0,0,.35)}"
    + ".gg-h{display:flex;align-items:center;gap:8px}"
    + ".gg-h b{font-size:13px;font-weight:900;color:#eef3f8}"
    + ".gg-h code{margin-inline-start:auto;font-family:inherit;font-size:10px;font-weight:800;color:#00ff5e;background:rgba(0,255,94,.1);border:1px solid rgba(0,255,94,.22);border-radius:6px;padding:1px 6px}"
    + ".gg-p{font-size:11px;color:#8f99a7;line-height:1.7;margin:6px 0 10px}"
    + ".gg-body{height:96px;border-radius:12px;background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.05);display:grid;place-items:center;position:relative;overflow:hidden}"
    + ".gg-press{position:relative;width:56px;height:56px;display:grid;place-items:center}"
    + ".gg-press span{position:absolute;inset:0;border-radius:50%;border:2px solid rgba(0,255,94,.55);animation:ggRing 1.8s ease-out infinite}"
    + "@keyframes ggRing{0%{transform:scale(.75);opacity:.9}100%{transform:scale(1.25);opacity:0}}"
    + ".gg-press b{font-size:12px;font-weight:900;color:#00ff5e;font-variant-numeric:tabular-nums}"
    + ".gg-dots{position:absolute;bottom:8px;display:flex;gap:4px}"
    + ".gg-dots i{width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.15)}"
    + ".gg-dots i.on{background:#00ff5e;box-shadow:0 0 8px rgba(0,255,94,.7)}"
    + ".gg-word{font-size:13px;font-weight:900;color:#eef3f8;margin-bottom:8px}"
    + ".gg-track{width:78%;display:flex;gap:6px;align-items:center}"
    + ".gg-track i{height:6px;border-radius:4px;background:linear-gradient(90deg,#00ff5e,#00c2ff);display:block}"
    + ".gg-track i.a{width:62%;animation:ggGrow 1.6s ease-in-out infinite alternate}"
    + ".gg-track i.b{width:34%;background:rgba(255,255,255,.12)}"
    + "@keyframes ggGrow{from{width:38%}to{width:74%}}"
    + ".gg-who{font-size:10px;color:#8f99a7;margin-top:8px}"
    + ".gg-xo{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:4px!important}"
    + ".gg-xo i{width:24px;height:24px;display:grid;place-items:center;border-radius:6px;background:rgba(255,255,255,.04);font-size:12px;font-weight:900;font-style:normal;color:#7d8794}"
    + ".gg-xo i.x{color:#00ff5e;background:rgba(0,255,94,.12)}"
    + ".gg-xo i.o{color:#00c2ff;background:rgba(0,194,255,.12)}"
    + ".gg-c4{display:grid!important;grid-template-columns:repeat(7,1fr)!important;gap:3px!important}"
    + ".gg-c4 i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.07);display:block}"
    + ".gg-c4 i.r{background:#ff5a5a;box-shadow:0 0 8px rgba(255,90,90,.5)}"
    + ".gg-c4 i.y{background:#ffd166}"
    + ".gg-wheel{width:52px;height:52px;border-radius:50%;background:conic-gradient(#00ff5e 0 45deg,rgba(255,255,255,.08) 45deg 90deg,#00ff5e 90deg 135deg,rgba(255,255,255,.08) 135deg 180deg,#00ff5e 180deg 225deg,rgba(255,255,255,.08) 225deg 270deg,#00ff5e 270deg 315deg,rgba(255,255,255,.08) 315deg 360deg);animation:ggSpin 6s linear infinite;position:relative}"
    + ".gg-wheel span{position:absolute;inset:16px;border-radius:50%;background:#0b1014}"
    + "@keyframes ggSpin{to{transform:rotate(360deg)}}"
    + ".gg-res{position:absolute;font-size:12px;font-weight:900;color:#eef3f8}"
    + ".gg-dice{display:flex;gap:8px}"
    + ".gg-dice i{width:26px;height:26px;border-radius:7px;background:#e7ecf3;display:block;position:relative;animation:ggTumble 2.4s ease-in-out infinite}"
    + ".gg-dice i:nth-child(2){animation-delay:.3s}.gg-dice i:nth-child(3){animation-delay:.6s}"
    + "@keyframes ggTumble{0%,70%,100%{transform:rotate(0)}80%{transform:rotate(18deg)}90%{transform:rotate(-12deg)}}"
    + ".gg-dice i:after{content:\"\";position:absolute;inset:0;border-radius:7px;background-repeat:no-repeat;background-position:center;background-size:70% 70%}"
    + ".gg-dice i.d5:after{background-image:radial-gradient(circle at 26% 26%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 74% 26%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 50% 50%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 26% 74%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 74% 74%,#04170b 2.4px,transparent 2.6px)}"
    + ".gg-dice i.d2:after{background-image:radial-gradient(circle at 30% 30%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 70% 70%,#04170b 2.4px,transparent 2.6px)}"
    + ".gg-dice i.d6:after{background-image:radial-gradient(circle at 28% 26%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 28% 50%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 28% 74%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 72% 26%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 72% 50%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 72% 74%,#04170b 2.2px,transparent 2.4px)}"
    + ".gg-body.gg-b2{height:auto;min-height:122px;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px}"
    + ".gg-pbtn{position:relative;width:58px;height:58px;border-radius:50%;border:2px solid rgba(0,255,94,.5);background:rgba(0,255,94,.07);cursor:pointer;display:grid;place-items:center;transition:transform .15s,border-color .25s,background .25s;font-family:inherit;padding:0}"
    + ".gg-pbtn:active{transform:scale(.94)}"
    + ".gg-pbtn.wait{border-color:rgba(255,209,102,.6);background:rgba(255,209,102,.08)}"
    + ".gg-pbtn.go{border-color:#00ff5e;background:rgba(0,255,94,.22);box-shadow:0 0 22px rgba(0,255,94,.45)}"
    + ".gg-ring{position:absolute;inset:-2px;border-radius:50%;border:2px solid rgba(0,255,94,.35);opacity:0}"
    + ".gg-pbtn.go .gg-ring{animation:ggRing2 .9s ease-out infinite;opacity:1}"
    + "@keyframes ggRing2{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.45);opacity:0}}"
    + ".gg-pv{font-size:12px;font-weight:900;color:#00ff5e;font-variant-numeric:tabular-nums}"
    + ".gg-sw{font-size:13px;font-weight:900;color:#eef3f8;letter-spacing:.2px}"
    + ".gg-in{width:100%;max-width:190px;font-family:inherit;font-size:12px;font-weight:700;text-align:center;color:#eef3f8;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:9px;padding:6px 9px;outline:none}"
    + ".gg-in:focus{border-color:rgba(0,255,94,.6);box-shadow:0 0 0 3px rgba(0,255,94,.12)}"
    + ".gg-mini{font-family:inherit;font-size:11px;font-weight:900;color:#04170b;background:#00ff5e;border:0;border-radius:8px;padding:5px 12px;cursor:pointer;transition:transform .15s,box-shadow .25s}"
    + ".gg-mini:hover{box-shadow:0 6px 18px rgba(0,255,94,.3)}"
    + ".gg-mini:active{transform:scale(.96)}"
    + ".gg-xo2{display:grid!important;grid-template-columns:repeat(3,26px)!important;gap:4px!important}"
    + ".gg-xo2 .c{width:26px;height:26px;border-radius:7px;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.04);color:#7d8794;font-family:inherit;font-size:12px;font-weight:900;cursor:pointer;display:grid;place-items:center;padding:0;transition:background .2s,color .2s,transform .12s}"
    + ".gg-xo2 .c:hover{background:rgba(255,255,255,.09)}"
    + ".gg-xo2 .c.x{color:#00ff5e;background:rgba(0,255,94,.14);border-color:rgba(0,255,94,.35)}"
    + ".gg-xo2 .c.o{color:#00c2ff;background:rgba(0,194,255,.14);border-color:rgba(0,194,255,.35)}"
    + ".gg-c42{display:grid!important;grid-template-columns:repeat(7,1fr)!important;gap:3px!important}"
    + ".gg-c42 .c{width:10px;height:10px;border-radius:50%;border:0;padding:0;cursor:pointer;background:rgba(255,255,255,.08);transition:background .2s,transform .2s,box-shadow .3s}"
    + ".gg-c42 .c:hover{background:rgba(255,255,255,.2)}"
    + ".gg-c42 .c.r{background:#ff5a5a;box-shadow:0 0 9px rgba(255,90,90,.5);animation:ggDrop .28s ease-out}"
    + ".gg-c42 .c.y{background:#ffd166;box-shadow:0 0 9px rgba(255,209,102,.45);animation:ggDrop .28s ease-out}"
    + "@keyframes ggDrop{from{transform:translateY(-9px);opacity:.35}to{transform:none;opacity:1}}"
    + ".gg-w2{display:flex;align-items:center;gap:12px}"
    + ".gg-wheel2{width:54px;height:54px;border-radius:50%;background:repeating-conic-gradient(from 0deg,#00ff5e 0 9deg,#16202a 9deg 18deg);position:relative;will-change:transform;box-shadow:inset 0 0 0 2px rgba(0,0,0,.35),0 6px 18px rgba(0,0,0,.35)}"
    + ".gg-wheel2:after{content:\"\";position:absolute;top:-5px;left:50%;transform:translateX(-50%);border-left:5px solid transparent;border-right:5px solid transparent;border-top:7px solid #00ff5e;filter:drop-shadow(0 0 4px rgba(0,255,94,.8))}"
    + ".gg-wheel2 span{position:absolute;inset:17px;border-radius:50%;background:#0b1014;box-shadow:0 0 0 1px rgba(255,255,255,.1)}"
    + ".gg-rv{font-size:15px;font-weight:900;color:#eef3f8;font-variant-numeric:tabular-nums;min-width:26px;text-align:center}"
    + ".gg-rv{font-size:15px;font-weight:900;color:#eef3f8;font-variant-numeric:tabular-nums}"
    + ".gg-dice2{display:flex;gap:8px}"
    + ".gg-dice2 i{width:24px;height:24px;border-radius:6px;background:#e7ecf3;display:block;position:relative}"
    + ".gg-dice2 i:after{content:\"\";position:absolute;inset:0;border-radius:6px;background-repeat:no-repeat;background-position:center;background-size:72% 72%}"
    + ".gg-dice2 i.f1:after{background-image:radial-gradient(circle at 50% 50%,#04170b 2.6px,transparent 2.8px)}"
    + ".gg-dice2 i.f2:after{background-image:radial-gradient(circle at 30% 30%,#04170b 2.4px,transparent 2.6px),radial-gradient(circle at 70% 70%,#04170b 2.4px,transparent 2.6px)}"
    + ".gg-dice2 i.f3:after{background-image:radial-gradient(circle at 28% 28%,#04170b 2.3px,transparent 2.5px),radial-gradient(circle at 50% 50%,#04170b 2.3px,transparent 2.5px),radial-gradient(circle at 72% 72%,#04170b 2.3px,transparent 2.5px)}"
    + ".gg-dice2 i.f4:after{background-image:radial-gradient(circle at 28% 28%,#04170b 2.3px,transparent 2.5px),radial-gradient(circle at 72% 28%,#04170b 2.3px,transparent 2.5px),radial-gradient(circle at 28% 72%,#04170b 2.3px,transparent 2.5px),radial-gradient(circle at 72% 72%,#04170b 2.3px,transparent 2.5px)}"
    + ".gg-dice2 i.f5:after{background-image:radial-gradient(circle at 26% 26%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 74% 26%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 50% 50%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 26% 74%,#04170b 2.2px,transparent 2.4px),radial-gradient(circle at 74% 74%,#04170b 2.2px,transparent 2.4px)}"
    + ".gg-dice2 i.f6:after{background-image:radial-gradient(circle at 28% 26%,#04170b 2.1px,transparent 2.3px),radial-gradient(circle at 28% 50%,#04170b 2.1px,transparent 2.3px),radial-gradient(circle at 28% 74%,#04170b 2.1px,transparent 2.3px),radial-gradient(circle at 72% 26%,#04170b 2.1px,transparent 2.3px),radial-gradient(circle at 72% 50%,#04170b 2.1px,transparent 2.3px),radial-gradient(circle at 72% 74%,#04170b 2.1px,transparent 2.3px)}"
    + ".gg :focus-visible,.gg-pbtn:focus-visible,.gg-mini:focus-visible,.gg-xo2 .c:focus-visible,.gg-c42 .c:focus-visible,.gg-in:focus-visible{outline:2px solid #00ff5e;outline-offset:2px}"
    + "@media(prefers-reduced-motion:reduce){.gg-pbtn.go .gg-ring,.gg-c42 .c.r,.gg-c42 .c.y{animation:none}.gg-wheel2{transition:none!important}}"
    + ".gg-play{font-family:inherit;font-size:10px;font-weight:900;color:#04170b;background:#00ff5e;border:0;border-radius:999px;padding:3px 10px;cursor:pointer;margin-inline-start:auto;transition:transform .15s,box-shadow .25s}"
    + ".gg-play:hover{box-shadow:0 6px 18px rgba(0,255,94,.35)}"
    + ".gg-play:focus-visible{outline:2px solid #00ff5e;outline-offset:2px}"
    + ".gg-h code{margin-inline-start:6px}"
    + "@media(prefers-reduced-motion:reduce){.gg-press span,.gg-wheel,.gg-dice i,.gg-track i.a{animation:none}}"
    + "</style>";

  var GM_CSS = "<style>"
    + ".gm-wrap{position:relative;border:1px solid rgba(255,255,255,.08);border-radius:18px;background:linear-gradient(180deg,#151b22,#0c1116);padding:16px;overflow:hidden}"
    + ".gm-wrap:before{content:\"\";position:absolute;inset:-40% 40% 60% -20%;background:radial-gradient(closest-side,rgba(0,255,94,.16),transparent);pointer-events:none}"
    + ".gm-head{display:flex;align-items:center;gap:9px;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,.06);position:relative}"
    + ".gm-dot{width:8px;height:8px;border-radius:50%;background:#00ff5e;box-shadow:0 0 12px #00ff5e;animation:gmPulse 1.6s infinite}"
    + "@keyframes gmPulse{0%,100%{opacity:1}50%{opacity:.35}}"
    + ".gm-chip{font-size:11px;font-weight:800;color:#04170b;background:#00ff5e;border-radius:999px;padding:3px 10px;transition:.3s}"
    + ".gm-timer{margin-inline-start:auto;font-variant-numeric:tabular-nums;font-weight:900;font-size:13px;color:#9aa4b2;background:rgba(255,255,255,.06);border-radius:8px;padding:3px 9px}"
    + ".gm-players{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important;margin:14px 0!important}"
    + "@media(max-width:430px){.gm-players{grid-template-columns:repeat(2,1fr)!important}}"
    + ".gm-p{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 11px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);transition:opacity .5s,filter .5s,border-color .5s,box-shadow .5s,transform .5s}"
    + ".gm-p.dead{opacity:.32;filter:grayscale(1)}"
    + ".gm-p.target{border-color:#ff4d4d;background:rgba(255,60,60,.10);box-shadow:inset 0 0 0 1px #ff4d4d,0 0 22px rgba(255,60,60,.55);animation:gmGlow 1.4s ease-in-out infinite}"
    + "@keyframes gmGlow{0%,100%{box-shadow:inset 0 0 0 1px #ff4d4d,0 0 12px rgba(255,60,60,.4)}50%{box-shadow:inset 0 0 0 1px #ff4d4d,0 0 26px rgba(255,60,60,.75)}}"
    + ".gm-st{flex:0 0 auto;font-size:9.5px;font-weight:900;color:#8b95a3;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:999px;padding:2px 7px;white-space:nowrap}"
    + ".gm-st.tgt{color:#ffd7d7;background:rgba(255,60,60,.18);border-color:rgba(255,80,80,.55)}"
    + ".gm-st.out{color:#8b95a3;background:transparent}"
    + ".gm-av{width:30px;height:30px;flex:0 0 auto;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:900;color:#04170b;background:linear-gradient(135deg,#00ff5e,#00c2ff)}"
    + ".gm-nm{font-size:12px;font-weight:800;color:#e7ecf3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
    + ".gm-role{font-size:10px;color:#8b95a3}"
    + ".gm-bar{height:3px;border-radius:2px;background:rgba(255,255,255,.08);margin-top:4px;overflow:hidden}"
    + ".gm-bar i{display:block;height:100%;background:#00ff5e;transition:width .6s}"
    + ".gm-phases{display:flex;gap:6px;flex-wrap:wrap;position:relative}"
    + ".gm-b{font-family:inherit;font-size:11.5px;font-weight:800;border-radius:9px;padding:7px 12px;cursor:pointer;border:1px solid rgba(255,255,255,.12);background:transparent;color:#c9d0da;transition:.25s}"
    + ".gm-b:hover{border-color:rgba(0,255,94,.5);color:#fff}"
    + ".gm-b.on{background:#00ff5e;border-color:#00ff5e;color:#04170b;box-shadow:0 6px 20px rgba(0,255,94,.25)}"
    + ".gm-log{margin-top:12px;font-size:12.5px;color:#b9c2cf;min-height:38px;line-height:1.75;border-inline-start:2px solid rgba(0,255,94,.45);padding-inline-start:10px;transition:.3s}"
    + ".gm-wrap{transition:background .8s,box-shadow .8s}"
    + ".gm-wrap.gm-night{background:linear-gradient(180deg,#0a0f14,#060a0d);box-shadow:inset 0 0 90px rgba(0,40,90,.45)}"
    + ".gm-wrap.gm-night .gm-p{filter:brightness(.55) saturate(.6)}"
    + ".gm-wrap.gm-day{background:linear-gradient(180deg,#1a222a,#0d1319);box-shadow:inset 0 0 80px rgba(0,255,94,.10)}"
    + ".gm-wrap.gm-vote{box-shadow:inset 0 0 70px rgba(0,255,94,.12)}"
    + ".gm-wrap.gm-result{box-shadow:inset 0 0 80px rgba(0,194,255,.12)}"
    + ".gm-vb{position:absolute;top:-7px;inset-inline-end:8px;min-width:20px;height:20px;border-radius:999px;background:#00ff5e;color:#04170b;font-size:10.5px;font-weight:900;font-style:normal;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,255,94,.5);animation:gmVb .45s cubic-bezier(.2,.7,.2,1) both}"
    + "@keyframes gmVb{from{opacity:0;transform:translateY(6px) scale(.7)}to{opacity:1;transform:none}}"
    + ".gm-p{position:relative}"
    + ".gm-p.votable{cursor:pointer;font-family:inherit;text-align:start;width:100%;transition:border-color .25s,transform .18s,background .25s}"
    + ".gm-p.votable:hover{border-color:rgba(0,255,94,.5);transform:translateY(-2px);background:rgba(0,255,94,.06)}"
    + ".gm-p.votable:active{transform:scale(.985)}"
    + ".gm-p.votable:focus-visible{outline:2px solid #00ff5e;outline-offset:2px}"
    + ".gm-role.rev{color:#00ff5e;font-weight:800;animation:gmRev .45s cubic-bezier(.2,.7,.2,1) both}"
    + "@keyframes gmRev{from{opacity:0;transform:translateY(6px) scale(.94)}to{opacity:1;transform:none}}"
    + ".gm-l2{animation:gmFade .4s ease both}"
    + "@keyframes gmFade{from{opacity:0;transform:translateX(6px)}to{opacity:1;transform:none}}"
    + "@media(prefers-reduced-motion:reduce){.gm-role.rev,.gm-l2{animation:none}.gm-p.target{animation:none}}"
    + "</style>";

  function gamesSection() {
    var btns = "";
    for (var i = 0; i < GM_PHASES.length; i++) btns += '<button class="gm-b" data-gm="' + i + '">' + esc(T(GM_PHASES[i].ar, GM_PHASES[i].en)) + "</button>";
    return GM_CSS + GG_CSS
      + '<section class="ld2-sec" id="ld2Games"><h2 class="ld2-h2">' + esc(T("الألعاب داخل البوت", "Games inside the bot")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("المافيا وغيرها — ألعاب جماعية تشتغل بالبوت نفسه، بدون أي إضافة أو بوت ثاني. جرّب الجولة من هنا.", "Mafia and more — group games that run on the bot itself, no extra app or second bot. Play a round from here.")) + "</p>"
      + '<div class="gm-wrap" id="gmWrap">'
      + '<div class="gm-head"><span class="gm-dot"></span><b style="font-size:13px">' + esc(T("مافيا", "Mafia")) + '</b><span class="gm-chip" id="gmChip"></span><span class="gm-timer" id="gmTimer">08</span></div>'
      + '<div class="gm-players" id="gmPlayers"></div>'
      + '<div class="gm-phases" id="gmPhases">' + btns + "</div>"
      + '<div class="gm-log" id="gmLog"></div>'
      + "</div>"
      + '<div class="gg-grid">' + ggCards() + "</div>"
      + "</section>";
  }


  var FX = [
    { k: "tickets", ar: "التذاكر", en: "Tickets", link: "#/tickets" },
    { k: "protect", ar: "الحماية", en: "Protection", link: "#/mod" },
    { k: "giveaway", ar: "الهدايا", en: "Giveaways", link: "#/cmds" },
    { k: "levels", ar: "المستويات", en: "Levels", link: "#/cmds" },
    { k: "roles", ar: "الأدوار التفاعلية", en: "Reaction roles", link: "#/cmds" },
    { k: "auto", ar: "الرسائل التلقائية", en: "Auto replies", link: "#/cmds" }
  ];
  var FXS = { cur: 0, gv: 0, gvDone: false, xp: 40, lvl: 1, roles: {}, prot: { spam: 1, links: 1, raid: 1 }, auto: -1, menu: false, tstage: 0 };
  var FONTI = "font-family:inherit";

  function fxBtn(label, act, on) {
    return '<button data-fx="' + act + '" style="' + FONTI + ';font-size:12px;font-weight:800;border-radius:8px;padding:7px 13px;cursor:pointer;border:1px solid ' + (on ? "#00ff5e" : "rgba(255,255,255,.12)") + ';background:' + (on ? "#00ff5e" : "transparent") + ';color:' + (on ? "#04170b" : "#c9d0da") + '">' + esc(label) + "</button>";
  }
  function fxRow(left, right) {
    return '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)">' + left + right + "</div>";
  }
  function fxPill(on) {
    return '<span style="display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:800;color:' + (on ? "#00ff5e" : "#8f97a5") + '"><span style="width:34px;height:18px;border-radius:999px;background:' + (on ? "rgba(0,255,94,.35)" : "rgba(255,255,255,.1)") + ';display:inline-flex;align-items:center;justify-content:' + (on ? "flex-end" : "flex-start") + ';padding:2px"><span style="width:14px;height:14px;border-radius:50%;background:' + (on ? "#00ff5e" : "#6b7280") + ';display:block"></span></span>' + (on ? esc(T("مفعّل", "On")) : esc(T("موقوف", "Off"))) + "</span>";
  }
  function fxBody(k) {
    if (k === "tickets") {
      var st = FXS.tstage;
      var line = st === 0 ? T("تذكرة مفتوحة — بانتظار الاستلام", "Ticket open — waiting to be claimed") : st === 1 ? T("استلمها سارة · قيد المعالجة", "Claimed by Sara · in progress") : T("مغلقة · التقييم أُرسل بالخاص", "Closed · rating sent in DM");
      var rows = '<div style="display:flex;gap:10px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.055)"><div style="width:32px;height:32px;border-radius:50%;background:#5865f2;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:12px;color:#fff">' + esc(T("م", "M")) + '</div><div><b style="font-size:12.5px;color:#f2f3f5">' + esc(T("عضو", "Member")) + '</b><div style="font-size:12px;color:#dbdee1;margin-top:3px">' + esc(T("أبغى مساعدة بخصوص الشراء.", "I need help with a purchase.")) + "</div></div></div>"
        + '<div style="display:flex;gap:10px;padding:8px 0"><div style="width:32px;height:32px;border-radius:50%;background:#00a838;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:12px;color:#fff">P</div><div><b style="font-size:12.5px;color:#00ff5e">PromoBot</b><div style="font-size:12px;color:#dbdee1;margin-top:3px">' + esc(line) + "</div></div></div>";
      var menu = FXS.menu ? '<div style="margin-top:8px;border:1px solid rgba(255,255,255,.1);border-radius:10px;background:#2b2d31;padding:6px">'
        + [T("إغلاق التذكرة", "Close ticket"), T("إضافة عضو", "Add member"), T("تحويل للدعم الفني", "Transfer to tech support")].map(function (x) { return '<div style="font-size:12px;color:#c9d0da;padding:6px 8px;border-radius:6px">' + esc(x) + "</div>"; }).join("") + "</div>" : "";
      return rows + menu;
    }
    if (k === "protect") {
      var tg = function (pk) { return '<button data-fx="prot" data-p="' + pk + '" style="' + FONTI + ';background:transparent;border:0;cursor:pointer;padding:0">' + fxPill(FXS.prot[pk]) + "</button>"; };
      return fxRow('<span style="font-size:12.5px;color:#dbdee1">' + esc(T("مكافحة السبام", "Anti-spam")) + "</span>", tg("spam"))
        + fxRow('<span style="font-size:12.5px;color:#dbdee1">' + esc(T("منع الروابط", "Link filter")) + "</span>", tg("links"))
        + fxRow('<span style="font-size:12.5px;color:#dbdee1">' + esc(T("حماية الغارات", "Raid shield")) + "</span>", tg("raid"))
        + '<div style="margin-top:10px;font-size:11.5px;color:#8f97a5">' + esc(T("آخر إجراء: حظر تلقائي لعضو أرسل 6 رسائل متكررة.", "Last action: auto-banned a member after 6 repeated messages.")) + "</div>";
    }
    if (k === "giveaway") {
      var win = FXS.gvDone ? '<div style="margin-top:10px;border:1px solid rgba(0,255,94,.35);background:rgba(0,255,94,.07);border-radius:10px;padding:10px 12px;font-size:12.5px;color:#bfffdb">' + esc(T("الفائز: محمد · نيترو شهر", "Winner: Mohammed · 1 month Nitro")) + "</div>" : "";
      return '<div style="font-size:13px;font-weight:900;color:#fff;margin-bottom:4px">' + esc(T("نيترو شهر", "1 month Nitro")) + "</div>"
        + '<div style="font-size:11.5px;color:#8f97a5">' + esc(T("ينتهي بعد 3 أيام · شرط: عضو في السيرفر", "Ends in 3 days · requirement: server member")) + "</div>"
        + '<div style="margin-top:10px;font-size:12.5px;color:#dbdee1">' + esc(T("المشاركون", "Entries")) + ": <b dir=\"ltr\" data-h1keep=\"1\">" + fmt(FXS.gv) + "</b></div>" + win;
    }
    if (k === "levels") {
      var pct = Math.min(100, FXS.xp);
      return '<div style="display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#dbdee1"><span>' + esc(T("المستوى", "Level")) + " <b dir=\"ltr\" data-h1keep=\"1\">" + fmt(FXS.lvl) + '</b></span><span dir="ltr" data-h1keep="1">' + fmt(FXS.xp) + " / 100 XP</span></div>"
        + '<div style="height:8px;border-radius:999px;background:rgba(255,255,255,.09);margin-top:8px;overflow:hidden"><div style="height:100%;width:' + pct + '%;background:#00ff5e"></div></div>'
        + '<div style="margin-top:10px;font-size:11.5px;color:#8f97a5">' + esc(T("كل رسالة تزيد XP · الرتب تُمنح تلقائيًا.", "Every message adds XP · roles are granted automatically.")) + "</div>";
    }
    if (k === "roles") {
      var names = [[T("قيمنق", "Gaming"), 0], [T("مجتمع", "Community"), 1], [T("إشعارات", "Notifications"), 2]];
      var picked = 0; for (var rk in FXS.roles) if (FXS.roles[rk]) picked++;
      return '<div style="display:flex;gap:8px;flex-wrap:wrap">' + names.map(function (n) {
        var on = !!FXS.roles[n[1]];
        return '<button data-fx="role" data-r="' + n[1] + '" style="' + FONTI + ';font-size:12px;font-weight:800;border-radius:999px;padding:7px 13px;cursor:pointer;border:1px solid ' + (on ? "#00ff5e" : "rgba(255,255,255,.12)") + ';background:' + (on ? "rgba(0,255,94,.14)" : "transparent") + ';color:' + (on ? "#bfffdb" : "#c9d0da") + '">' + (on ? "✓ " : "") + esc(n[0]) + "</button>";
      }).join("") + "</div>"
        + '<div style="margin-top:10px;font-size:11.5px;color:#8f97a5">' + esc(T("مختار", "Selected")) + ': <b dir="ltr" data-h1keep="1">' + fmt(picked) + "</b></div>";
    }
    var Q = [[T("السلام عليكم", "hello"), T("وعليكم السلام، حيّاك 👋", "Hey, welcome aboard 👋")],
             [T("سعر البريميوم", "premium price"), T("البريميوم بالدايموند، بدون بطاقة.", "Premium runs on diamonds, no card.")],
             [T("أبغى دعم", "support"), T("افتح تذكرة من قناة الدعم وأوصلك.", "Open a ticket in the support channel and I'll be there.")]];
    var rep = FXS.auto >= 0 ? '<div style="margin-top:10px;background:rgba(0,255,94,.07);border:1px solid rgba(0,255,94,.3);border-radius:10px;padding:10px 12px"><b style="font-size:11.5px;color:#00ff5e">PromoBot</b><div style="font-size:12px;color:#dbdee1;margin-top:3px">' + esc(Q[FXS.auto][1]) + "</div></div>" : "";
    return '<div style="display:flex;gap:8px;flex-wrap:wrap">' + Q.map(function (q, i) { return '<button data-fx="auto" data-a="' + i + '" style="' + FONTI + ';font-size:11.5px;font-weight:800;border-radius:8px;padding:6px 11px;cursor:pointer;border:1px solid rgba(255,255,255,.12);background:transparent;color:#c9d0da">' + esc(T("جرّب: ", "Try: ") + q[0]) + "</button>"; }).join("") + "</div>" + rep;
  }
  function fxFooter(k) {
    if (k === "tickets") return fxBtn(T("فتح", "Open"), "t0", FXS.tstage === 0) + fxBtn(T("استلام", "Claim"), "t1", FXS.tstage === 1) + fxBtn(T("إغلاق", "Close"), "t2", FXS.tstage === 2) + fxBtn(T("قائمة", "Menu"), "menu", FXS.menu);
    if (k === "giveaway") return fxBtn(T("شارك", "Join"), "gjoin", false) + fxBtn(T("اسحب الفائز", "Draw winner"), "gdraw", false);
    if (k === "levels") return fxBtn(T("أرسل رسالة", "Send a message"), "xp", false);
    return "";
  }
  function fxPaint() {
    try {
      var k = FX[FXS.cur].k;
      var b = document.getElementById("ld2FxBody"), f = document.getElementById("ld2FxFoot");
      if (b) b.innerHTML = fxBody(k);
      if (f) f.innerHTML = fxFooter(k);
      var tabs = document.querySelectorAll(".ld2-fxtab");
      for (var i = 0; i < tabs.length; i++) {
        var on = Number(tabs[i].getAttribute("data-fx")) === FXS.cur;
        tabs[i].style.background = on ? "#00ff5e" : "transparent";
        tabs[i].style.color = on ? "#04170b" : "#b5bac1";
        tabs[i].style.borderColor = on ? "#00ff5e" : "rgba(255,255,255,.1)";
      }
      var lnk = document.getElementById("ld2FxLink");
      if (lnk) lnk.setAttribute("href", FX[FXS.cur].link);
      latinize(document.getElementById("ld2Fx"), true);
    } catch (e) {}
  }
  function fxAct(a, el) {
    try {
      if (a === "t0") { FXS.tstage = 0; FXS.menu = false; }
      else if (a === "t1") { FXS.tstage = 1; FXS.menu = false; }
      else if (a === "t2") { FXS.tstage = 2; FXS.menu = false; }
      else if (a === "menu") { FXS.menu = !FXS.menu; }
      else if (a === "gjoin") { if (!FXS.gvDone) FXS.gv = Math.min(999, FXS.gv + 1); }
      else if (a === "gdraw") { FXS.gvDone = true; }
      else if (a === "xp") { FXS.xp += 15; if (FXS.xp >= 100) { FXS.xp = FXS.xp - 100; FXS.lvl += 1; } }
      else if (a === "role") { var r = el.getAttribute("data-r"); FXS.roles[r] = !FXS.roles[r]; }
      else if (a === "auto") { FXS.auto = Number(el.getAttribute("data-a")); }
      else if (a === "prot") { var pk = el.getAttribute("data-p"); FXS.prot[pk] = FXS.prot[pk] ? 0 : 1; }
      fxPaint();
    } catch (e) {}
  }
  var FXC = [
    { ar: "التذاكر", en: "Tickets", ic: "ticket",
      line: ["تذكرة تُفتح برسالة واحدة، وقناة خاصة تُنشأ وحدها.", "A ticket opens from one message and a private channel appears."],
      tags: ["#0142", "شراء", "مفتوحة"] },
    { ar: "الحماية", en: "Protection", ic: "shield",
      line: ["سبام وروابط ودعوات — البوت يحجب قبل ما يوصل.", "Spam, links and invites — blocked before they land."],
      tags: ["سبام", "روابط", "ريد"] },
    { ar: "الهدايا", en: "Giveaways", ic: "gift",
      line: ["سحب بضغطة، عدّاد يتحرك، وفائز يُعلن تلقائيًا.", "One-tap draws, a live counter and an automatic winner."],
      tags: ["سحب", "فائز"] },
    { ar: "المستويات", en: "Levels", ic: "chart",
      line: ["خبرة تزيد مع كل رسالة ورتبة تُمنح وحدها.", "XP grows with every message and roles unlock by themselves."],
      tags: ["XP", "رتبة"] },
    { ar: "الأدوار التفاعلية", en: "Reaction roles", ic: "users",
      line: ["العضو يختار أدواره بضغطة، بدون طلب من الإدارة.", "Members pick their roles with a tap, no admin needed."],
      tags: ["أدوار", "ضغطة"] },
    { ar: "الرسائل التلقائية", en: "Auto replies", ic: "bolt",
      line: ["ردود جاهزة على الكلمات المفتاحية — على مدار الساعة.", "Canned replies on keywords, around the clock."],
      tags: ["رد", "كلمة"] },
    { ar: "الاقتراحات", en: "Suggestions", ic: "chart",
      line: ["اقتراح يصوّت عليه الأعضاء، والقرار يظهر بلوحة.", "Members vote on suggestions, results on a board."],
      tags: ["تصويت", "قرار"] },
    { ar: "النماذج", en: "Forms", ic: "ticket",
      line: ["فورم تقديم بخطوات، والإدارة تراجع بضغطة.", "A step-by-step form the team reviews in one tap."],
      tags: ["تقديم", "مراجعة"] },
    { ar: "ستار بورد", en: "Starboard", ic: "star",
      line: ["نجوم على الرسائل المميزة، والمنشور يُثبَّت وحده.", "Stars on standout messages, pinned automatically."],
      tags: ["نجوم", "تثبيت"] },
    { ar: "لوق الأحداث", en: "Audit logs", ic: "logs",
      line: ["كل حدث يُسجَّل: تعديل، حذف، دخول وخروج.", "Every event logged: edits, deletes, joins and leaves."],
      tags: ["سجل", "حدث"] },
    { ar: "التحقق", en: "Verification", ic: "shield",
      line: ["بوابة تحقق قبل أي وصول — ضد الحسابات الوهمية.", "A gate before access — keeps throwaway accounts out."],
      tags: ["بوابة", "حماية"] },
    { ar: "الكوبونات", en: "Coupons", ic: "gift",
      line: ["كود خصم يُصدر ويُستهلك تلقائيًا — مرة لكل عضو.", "Discount codes issued and redeemed once per member."],
      tags: ["كود", "خصم"] },
    { ar: "المتجر", en: "Shop", ic: "store",
      line: ["سلع ورتب بسعر بالدايموند، والشراء بضغطة.", "Items and roles priced in diamonds, bought in one tap."],
      tags: ["سعر", "شراء"] }
  ];
  function fxcWidget(i) {
    if (i === 0) return '<div class="fxc-w"><div class="fxc-bub a">أبغى مساعدة بخصوص الشراء</div><div class="fxc-bub b"><b>PromoBot</b> فتحت لك قناة خاصة · <span class="fxc-pill">#0142</span></div><div class="fxc-row"><span class="fxc-chip on">فتح تذكرة</span><span class="fxc-chip">استلام</span><span class="fxc-chip">إغلاق</span></div></div>';
    if (i === 1) return '<div class="fxc-w"><div class="fxc-shield"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#00ff5e" stroke-width="1.6"><path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-3z"/></svg><i class="fxc-scan"></i></div><div class="fxc-row"><span class="fxc-chip on">سبام <b data-count="124">124</b></span><span class="fxc-chip on">روابط <b data-count="68">68</b></span><span class="fxc-chip on">ريد <b data-count="9">9</b></span></div></div>';
    if (i === 2) return '<div class="fxc-w"><div class="fxc-give"><b>هدية نيترو</b><span class="fxc-timer">04:12</span></div><div class="fxc-bar"><i style="--w:78%"></i></div><div class="fxc-row"><span class="fxc-chip on"><b data-count="128">128</b> مشارك</span><span class="fxc-chip">سحب</span></div></div>';
    if (i === 3) return '<div class="fxc-w"><div class="fxc-give"><b>المستوى 7</b><span class="fxc-timer">1,240 XP</span></div><div class="fxc-bar"><i style="--w:64%"></i></div><div class="fxc-row"><span class="fxc-chip on">+15 XP</span><span class="fxc-chip">رتبة جديدة</span></div></div>';
    if (i === 4) return '<div class="fxc-w"><div class="fxc-row"><span class="fxc-chip t1 on">لاعب</span><span class="fxc-chip t2">مصمم</span><span class="fxc-chip t3 on">تنبيهات</span></div><div class="fxc-bub b">اخترت أدوارك — تم.</div></div>';
    if (i === 5) return '<div class="fxc-w"><div class="fxc-bub a">متى البوت يفتح تذاكر؟</div><div class="fxc-bub b"><b>PromoBot</b> على مدار الساعة — اكتب <span class="fxc-pill">.ticket</span> في أي وقت.</div><div class="fxc-dots3"><i></i><i></i><i></i></div></div>';
    if (i === 6) return '<div class="fxc-w"><div class="fxc-give"><b>' + esc(T("اقتراح: قناة فعاليات", "Suggestion: events channel")) + '</b><span class="fxc-timer">+24</span></div><div class="fxc-bar"><i style="--w:72%"></i></div><div class="fxc-row"><span class="fxc-chip on">' + esc(T("موافق", "Agree")) + '</span><span class="fxc-chip">' + esc(T("معارض", "Against")) + '</span></div></div>';
    if (i === 7) return '<div class="fxc-w"><div class="fxc-row"><span class="fxc-chip on">' + esc(T("الاسم", "Name")) + '</span><span class="fxc-chip on">' + esc(T("الخبرة", "Experience")) + '</span><span class="fxc-chip on">' + esc(T("السبب", "Reason")) + '</span></div><div class="fxc-bub b">' + esc(T("تم إرسال النموذج — رقم #318", "Form sent — case #318")) + '</div></div>';
    if (i === 8) return '<div class="fxc-w"><div class="fxc-bub a">' + esc(T("أفضل قناة للأسئلة؟", "Best channel for questions?")) + '</div><div class="fxc-row"><span class="fxc-chip on"><b data-count="42">42</b> نجمة</span><span class="fxc-chip">' + esc(T("مثبّت", "Pinned")) + '</span></div></div>';
    if (i === 9) return '<div class="fxc-w"><div class="fxc-logline"><b>' + esc(T("تعديل", "Edit")) + '</b><span>#general · 12:04</span></div><div class="fxc-logline"><b>' + esc(T("حذف", "Delete")) + '</b><span>#rules · 12:07</span></div><div class="fxc-logline"><b>' + esc(T("دخول", "Join")) + '</b><span>@noura · 12:09</span></div></div>';
    if (i === 10) return '<div class="fxc-w"><div class="fxc-bub b">' + esc(T("اضغط للتحقق من حسابك", "Tap to verify your account")) + '</div><div class="fxc-row"><span class="fxc-chip on">' + esc(T("تم التحقق", "Verified")) + '</span><span class="fxc-chip">' + esc(T("رتبة العضو", "Member role")) + '</span></div></div>';
    if (i === 11) return '<div class="fxc-w"><div class="fxc-give"><b>' + esc(T("كود خصم", "Coupon code")) + '</b><span class="fxc-timer">-20%</span></div><div class="fxc-row"><span class="fxc-chip on"><b>PROMO20</b></span><span class="fxc-chip">' + esc(T("استُخدم", "Used")) + '</span></div></div>';
    return '<div class="fxc-w"><div class="fxc-logline"><b>' + esc(T("رتبة VIP", "VIP role")) + '</b><span>500</span></div><div class="fxc-logline"><b>' + esc(T("لون الاسم", "Name color")) + '</b><span>120</span></div><div class="fxc-row"><span class="fxc-chip on">' + esc(T("شراء", "Buy")) + '</span></div></div>';
  }
  var FXC_CSS = "<style>"
    + ".fxc-track{display:flex!important;gap:14px!important;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;padding:8px 2px 14px;scrollbar-width:none;-webkit-overflow-scrolling:touch}"
    + ".fxc-track::-webkit-scrollbar{display:none}"
    + ".fxc-card{flex:0 0 min(88%,430px);scroll-snap-align:center;border:1px solid rgba(255,255,255,.08);border-radius:18px;background:linear-gradient(180deg,#151b22,#0b1015);padding:16px;transition:border-color .4s;position:relative;overflow:hidden}"
    + ".fxc-card:before{content:\"\";position:absolute;inset:-50% 55% 60% -20%;background:radial-gradient(closest-side,rgba(0,255,94,.14),transparent);pointer-events:none}"
    + ".fxc-card.in{animation:fxcIn .6s cubic-bezier(.2,.7,.2,1) both}"
    + "@keyframes fxcIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}"
    + ".fxc-card:hover{border-color:rgba(0,255,94,.35)}"
    + ".fxc-h{display:flex;align-items:center;gap:8px;position:relative}"
    + ".fxc-h b{font-size:14px;font-weight:900;color:#eef3f8}"
    + ".fxc-h span{margin-inline-start:auto;font-size:10.5px;font-weight:800;color:#00ff5e;background:rgba(0,255,94,.12);border:1px solid rgba(0,255,94,.25);border-radius:999px;padding:2px 8px}"
    + ".fxc-p{font-size:12px;color:#9aa4b2;margin:8px 0 12px;line-height:1.8;position:relative}"
    + ".fxc-w{border:1px solid rgba(255,255,255,.07);border-radius:14px;background:#11171d;padding:12px;position:relative}"
    + ".fxc-bub{font-size:11.5px;line-height:1.7;border-radius:12px;padding:8px 10px;margin-bottom:6px;max-width:92%}"
    + ".fxc-bub.a{background:rgba(255,255,255,.05);color:#c9d0da;border-start-start-radius:4px}"
    + ".fxc-bub.b{background:rgba(0,255,94,.10);color:#dff7e8;border:1px solid rgba(0,255,94,.18);margin-inline-start:auto;border-start-end-radius:4px}"
    + ".fxc-bub b{color:#00ff5e}"
    + ".fxc-pill{font-family:inherit;font-size:10.5px;font-weight:900;color:#04170b;background:#00ff5e;border-radius:6px;padding:1px 6px}"
    + ".fxc-row{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}"
    + ".fxc-chip{font-size:10.5px;font-weight:800;color:#c9d0da;border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:4px 9px;transition:.3s}"
    + ".fxc-chip.on{color:#04170b;background:#00ff5e;border-color:#00ff5e}"
    + ".fxc-chip b{font-variant-numeric:tabular-nums}"
    + ".fxc-shield{position:relative;width:56px;height:56px;display:grid;place-items:center;margin:2px auto 8px;border-radius:16px;background:rgba(0,255,94,.08);border:1px solid rgba(0,255,94,.2);overflow:hidden}"
    + ".fxc-scan{position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,#00ff5e,transparent);animation:fxcScan 2.2s linear infinite}"
    + "@keyframes fxcScan{0%{top:-4px;opacity:0}20%{opacity:1}100%{top:100%;opacity:0}}"
    + ".fxc-give{display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#e7ecf3;margin-bottom:8px}"
    + ".fxc-timer{font-variant-numeric:tabular-nums;font-size:11px;font-weight:900;color:#00ff5e;background:rgba(0,255,94,.1);border-radius:6px;padding:2px 7px}"
    + ".fxc-bar{height:6px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden}"
    + ".fxc-bar i{display:block;height:100%;width:var(--w,60%);background:linear-gradient(90deg,#00ff5e,#00c2ff);transition:width 1.1s cubic-bezier(.2,.7,.2,1)}"
    
    + ".fxc-logline{display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#b9c2cf;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.05)}"
    + ".fxc-logline b{font-weight:800;color:#e7ecf3}"
    + ".fxc-logline span{color:#8b95a3;font-variant-numeric:tabular-nums}"
    + ".fxc-dots3{display:flex;gap:4px;margin-top:6px}"
    + ".fxc-dots3 i{width:5px;height:5px;border-radius:50%;background:#00ff5e;animation:fxcBlink 1.2s infinite}"
    + ".fxc-dots3 i:nth-child(2){animation-delay:.2s}.fxc-dots3 i:nth-child(3){animation-delay:.4s}"
    + "@keyframes fxcBlink{0%,100%{opacity:.25}50%{opacity:1}}"
    + ".fxc-nav{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:6px}"
    + ".fxc-nav i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.18);transition:.3s}"
    + ".fxc-nav i.on{width:20px;border-radius:3px;background:#00ff5e;box-shadow:0 0 12px rgba(0,255,94,.6)}"
    + ".fxc-cats{display:flex!important;gap:7px!important;flex-wrap:wrap;margin:2px 0 12px;justify-content:center}"
    + ".fxc-cat{font-family:inherit;font-size:11.5px;font-weight:800;color:#c9d0da;background:transparent;border:1px solid rgba(255,255,255,.12);border-radius:999px;padding:5px 13px;cursor:pointer;transition:background .25s,color .25s,border-color .25s,transform .18s}"
    + ".fxc-cat:hover{border-color:rgba(0,255,94,.45);color:#fff;transform:translateY(-1px)}"
    + ".fxc-cat.on{background:#00ff5e;border-color:#00ff5e;color:#04170b}"
    + ".fxc-ba{font-family:inherit;font-size:10px;font-weight:900;color:#c9d0da;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:3px 9px;cursor:pointer;transition:.25s}"
    + ".fxc-ba:hover{border-color:rgba(0,255,94,.5);color:#fff}"
    + ".fxc-ba.on{background:rgba(0,255,94,.16);border-color:rgba(0,255,94,.5);color:#00ff5e}"
    + ".fxc-bw{position:relative}"
    + ".fxc-before{display:none;border:1px dashed rgba(255,255,255,.16);border-radius:14px;background:rgba(255,255,255,.02);padding:12px;font-size:11.5px;line-height:1.8;color:#9aa4b2;min-height:84px}"
    + ".fxc-before b{display:block;color:#e7ecf3;font-size:11.5px;margin-bottom:5px}"
    + ".fxc-card.ba .fxc-w{display:none}"
    + ".fxc-card.ba .fxc-before{display:block;animation:fxcFade .35s ease both}"
    + "@keyframes fxcFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}"
    + ".fxc-track:focus-visible{outline:2px solid rgba(0,255,94,.6);outline-offset:4px;border-radius:14px}"
    + ".fxc-cat:focus-visible,.fxc-ba:focus-visible{outline:2px solid #00ff5e;outline-offset:2px}"
    + "@media(prefers-reduced-motion:reduce){.fxc-card.in{animation:none}.fxc-scan,.fxc-dots3 i{animation:none}}"
    + "</style>";
  var FXC_CATS = [
    { k: "all", ar: "الكل", en: "All" },
    { k: "mod", ar: "إدارة", en: "Admin" },
    { k: "engage", ar: "تفاعل", en: "Engage" },
    { k: "eco", ar: "اقتصاد", en: "Economy" },
    { k: "sec", ar: "حماية", en: "Security" }
  ];
  var FXC_CAT = ["mod", "sec", "engage", "engage", "engage", "mod", "engage", "mod", "engage", "mod", "sec", "eco", "eco"];
  var FXB = [
    ["رسالة خاصة لكل طلب، وتذكرة تُنسى أيام.", "A DM per request, tickets forgotten for days."],
    ["السبام والروابط تنزل قبل ما تشوفها.", "Spam and links land before anyone sees them."],
    ["سحب يدوي بالرد على الرسائل، وفائز بالحظ.", "Manual draws by replying, winner by luck."],
    ["مستويات بملف إكسل وتحديث يدوي.", "Levels in a spreadsheet, updated by hand."],
    ["كل عضو يطلب دوره من الإدارة وينتظر.", "Every member asks an admin for a role."],
    ["ردود متكررة تكتبها كل مرة من جديد.", "The same replies typed again and again."],
    ["اقتراحات ضايعة بين الرسائل بدون تصويت.", "Suggestions lost between messages, no vote."],
    ["نماذج جوجل وروابط خارجية بلا متابعة.", "Google Forms and external links, untracked."],
    ["نجوم يدوية، والمنشور يضيع بعد ساعة.", "Manual stars, the post is gone in an hour."],
    ["ما تعرف مين حذف ولا مين عدّل.", "No idea who deleted or edited what."],
    ["حسابات وهمية تدخل وتخرب السيرفر.", "Throwaway accounts join and wreck the server."],
    ["أكواد خصم بالخاص وتكرار بلا حد.", "Coupon codes in DMs, reused without limit."],
    ["شراء بالرسائل وتحويل يدوي بلا سجل.", "Purchases by DM, manual transfer, no record."]
  ];
  
  function fxTr() { return document.getElementById("fxcTrack"); }
  function fxCards() { var t = fxTr(); return t ? t.querySelectorAll(".fxc-card") : []; }
  function fxVis() { var a = fxCards(), o = []; for (var i = 0; i < a.length; i++) if (a[i].style.display !== "none") o.push(a[i]); return o; }
  function fxPad() {
    try {
      var t = fxTr(); if (!t) return;
      var a = fxCards();
      var tw = t.clientWidth || 320;
      var cw = Math.min(Math.round(tw * 0.88), 430);
      for (var i = 0; i < a.length; i++) {
        a[i].style.setProperty("flex", "0 0 " + cw + "px", "important");
        a[i].style.setProperty("max-width", cw + "px", "important");
        a[i].style.setProperty("width", cw + "px", "important");
      }
      t.style.setProperty("padding-inline", Math.max(0, Math.round((tw - cw) / 2)) + "px", "important");
    } catch (e) {}
  }
  function fxPaintNav() {
    try {
      var nav = document.getElementById("fxcNav"); if (!nav) return;
      var v = fxVis(), t = fxTr(); if (!t || !v.length) return;
      var tr = t.getBoundingClientRect(), cx = tr.left + tr.width / 2, best = 0, bd = 1e9;
      for (var i = 0; i < v.length; i++) { var r = v[i].getBoundingClientRect(); var d = Math.abs((r.left + r.width / 2) - cx); if (d < bd) { bd = d; best = i; } }
      var dots = nav.querySelectorAll("i");
      for (var n = 0; n < dots.length; n++) dots[n].className = n === best ? "on" : "";
    } catch (e) {}
  }
  function fxDots() {
    try {
      var nav = document.getElementById("fxcNav"); if (!nav) return;
      var v = fxVis(), h = "";
      for (var i = 0; i < v.length; i++) h += "<i" + (i === 0 ? ' class="on"' : "") + "></i>";
      nav.innerHTML = h;
    } catch (e) {}
  }
  function fxGo(i) {
    try {
      var v = fxVis(); if (!v.length) return;
      if (i < 0) i = 0; if (i > v.length - 1) i = v.length - 1;
      var rm = false; try { rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
      v[i].scrollIntoView({ behavior: rm ? "auto" : "smooth", inline: "center", block: "nearest" });
    } catch (e) {}
  }
  function fxCat(k) {
    try {
      var a = fxCards();
      for (var i = 0; i < a.length; i++) a[i].style.display = (k === "all" || a[i].getAttribute("data-cat") === k) ? "" : "none";
      var chips = document.querySelectorAll(".fxc-cat");
      for (var c = 0; c < chips.length; c++) {
        var on = chips[c].getAttribute("data-cat") === k;
        chips[c].className = "fxc-cat" + (on ? " on" : "");
        chips[c].setAttribute("aria-pressed", on ? "true" : "false");
      }
      fxPad(); fxDots(); fxGo(0); fxPaintNav();
    } catch (e) {}
  }
  function fxCarousel(host) {
    try {
      var track = fxTr();
      if (track && !track.__fxb) {
        track.__fxb = 1;
        track.addEventListener("scroll", function () { if (window.requestAnimationFrame) requestAnimationFrame(fxPaintNav); else fxPaintNav(); }, { passive: true });
        track.addEventListener("keydown", function (e) {
          var v = fxVis(); if (!v.length) return;
          var i = 0;
          for (var k = 0; k < v.length; k++) if (v[k].className.indexOf("cur") >= 0) i = k;
          if (e.key === "ArrowRight") { e.preventDefault(); fxGo(i + (isAR() ? -1 : 1)); }
          else if (e.key === "ArrowLeft") { e.preventDefault(); fxGo(i + (isAR() ? 1 : -1)); }
        });
        var down = false, sx = 0, sl = 0, moved = 0;
        track.addEventListener("pointerdown", function (e) {
          if (e.pointerType === "touch") return;
          down = true; sx = e.clientX; sl = track.scrollLeft; moved = 0;
          track.style.scrollSnapType = "none"; track.style.cursor = "grabbing";
        });
        window.addEventListener("pointermove", function (e) {
          if (!down) return;
          var dx = e.clientX - sx; moved = Math.abs(dx);
          track.scrollLeft = sl - dx;
        });
        window.addEventListener("pointerup", function () {
          if (!down) return;
          down = false; track.style.cursor = ""; track.style.scrollSnapType = "";
          if (moved > 8) fxPaintNav();
        });
      }
      if (!window.__fxDoc) {
        window.__fxDoc = 1;
        document.addEventListener("click", function (e) {
          try {
            var c = e.target && e.target.closest ? e.target.closest(".fxc-cat") : null;
            if (c && c.getAttribute("data-cat")) { fxCat(c.getAttribute("data-cat")); return; }
            var b = e.target && e.target.closest ? e.target.closest("[data-ba]") : null;
            if (b) {
              var card = b.closest(".fxc-card"); if (!card) return;
              var on = card.classList.toggle("ba");
              b.textContent = on ? T("بعد", "After") : T("قبل", "Before");
              b.setAttribute("aria-pressed", on ? "true" : "false");
              b.className = "fxc-ba" + (on ? " on" : "");
            }
          } catch (err) {}
        });
        window.addEventListener("resize", fxPad, { passive: true });
      }
      fxPad();
      fxPaintNav();
    } catch (e) {}
  }
  function heroHtml() {
    var f = state.feats || [];
    var s2 = state.stats || { guilds: null, members: null, cmds: null };
    if (s2.cmds == null && state.cmds != null) s2.cmds = state.cmds;
    var TPL = [["قيمنق", "Gaming"], ["مجتمع", "Community"], ["صانع محتوى", "Creator"], ["متجر", "Store"]];
    var tplHtml = "";
    for (var j = 0; j < TPL.length; j++) {
      tplHtml += '<a class="ld2-tplc" href="#/templates"><div class="ld2-ic" style="margin:0">' + IC.tpl + "</div><div><div class=\"ld2-t\">" + esc(T(TPL[j][0], TPL[j][1])) + "</div><div class=\"ld2-d\">" + esc(T("قالب جاهز", "Ready template")) + "</div></div></a>";
    }
    var featHtml = "";
    for (var i = 0; i < f.length && i < 6; i++) {
      var it = f[i];
      var icon = [IC.ticket, IC.shield, IC.form, IC.chart, IC.store, IC.bolt][i] || IC.bolt;
      featHtml += '<div class="ld2-card ld2-rev"><div class="ld2-ic">' + icon + "</div>"
        + '<div class="ld2-t">' + esc(it.title_ar || it.key) + "</div>"
        + '<div class="ld2-d">' + esc(String(it.what_it_does || "").slice(0, 130)) + "</div></div>";
    }
    var num = function (v) { return '<bdi dir="ltr" data-h1keep="1" style="font-variant-numeric:tabular-nums">' + fmt(v) + "</bdi>"; };
    return '<div class="ld2-hero"><div class="ld2-glow"></div>'
      + '<span class="ld2-eyebrow"><span class="ld2-dot"></span>' + esc(T("بوت ديسكورد عربي متكامل", "A complete Arabic-first Discord bot")) + "</span>"
      + "<h1>" + esc(T("أدر", "Run")) + " <span style=\"color:#00ff5e\">" + esc(T("سيرفرك", "your server")) + "</span> " + esc(T("كله من مكان واحد", "from one place")) + "</h1>"
      + '<p class="ld2-sub">' + esc(T("تذاكر، استمارات، حماية، متجر، تحليلات وقوالب جاهزة — عربي وإنجليزي، سريع وبلا تعقيد. تفتح البوت وتشتغل من الموقع على طول.", "Tickets, forms, protection, a store, analytics and ready templates — Arabic and English, fast and simple. Add the bot and run everything from the site.")) + "</p>"
      + '<div class="ld2-cta">'
      + '<a class="ld2-btn" href="' + INVITE + '" target="_blank" rel="noopener">' + esc(T("أضف البوت", "Add the bot")) + "</a>"
      + '<a class="ld2-btn ghost" href="#/pricing">' + esc(T("الأسعار", "Pricing")) + "</a>"
      + '<a class="ld2-btn ghost" href="#/cmds">' + esc(T("كل الأوامر", "All commands")) + "</a></div>"
      + '<div class="ld2-trust">'
      + "<span>" + IC.gem + esc(T("البريميوم بالدايموند", "Premium with diamonds")) + "</span>"
      + "<span>" + IC.globe + esc(T("عربي وإنجليزي", "Arabic and English")) + "</span>"
      + "<span>" + IC.shield + esc(T("بياناتك عندك", "Your data stays yours")) + "</span></div>"
      + '<div class="ld2-stats">'
      + '<div class="ld2-stat"><b>' + num(s2.guilds) + "</b><i>" + esc(T("سيرفر", "servers")) + "</i></div>"
      + '<div class="ld2-stat"><b>' + num(s2.members) + "</b><i>" + esc(T("عضو", "members")) + "</i></div>"
      + '<div class="ld2-stat"><b>' + num(s2.cmds) + "</b><i>" + esc(T("أمر", "commands")) + "</i></div>"
      + "</div></div>"
      + '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("شوفه وهو يشتغل", "See it working")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("نافذة تذاكر مثل اللي يشوفها أعضاؤك داخل ديسكورد.", "A ticket view like the one your members see inside Discord.")) + "</p>"
      + '<div style="border:1px solid rgba(255,255,255,.1);border-radius:16px;overflow:hidden;background:#313338;box-shadow:0 22px 60px rgba(0,0,0,.45);text-align:start;max-width:760px;margin:0 auto">'
      + '<div style="display:flex;align-items:center;gap:8px;padding:0 14px;height:46px;background:#2b2d31;border-bottom:1px solid rgba(0,0,0,.35)">'
      + '<span style="display:inline-flex;color:#949ba4"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span>'
      + '<b style="font-size:13.5px;font-weight:800;color:#f2f3f5">' + esc(T("تذكرة", "ticket")) + "-" + tkNum("0142") + '</b>'
      + '<span style="font-size:10.5px;color:#949ba4;border:1px solid rgba(255,255,255,.12);border-radius:6px;padding:1px 6px">' + esc(T("قناة خاصة", "private channel")) + '</span>'
      + '<span style="margin-inline-start:auto;font-size:11px;color:#949ba4">' + esc(T("عضوين", "2 members")) + '</span></div>'
      + '<div id="ld2TkBody" style="padding:12px 16px 4px"></div>'
      + '<div style="display:flex;gap:6px;flex-wrap:wrap;padding:10px 12px;background:#2b2d31;border-top:1px solid rgba(0,0,0,.35)">'
      + '<button class="ld2-tab" data-tk="0" style="font-size:11.5px;font-weight:800;border-radius:8px;padding:6px 12px;cursor:pointer;font-family:inherit;border:1px solid rgba(255,255,255,.1);background:transparent;color:#b5bac1">' + esc(T("فتح تذكرة", "Open a ticket")) + '</button>'
      + '<button class="ld2-tab" data-tk="1" style="font-size:11.5px;font-weight:800;border-radius:8px;padding:6px 12px;cursor:pointer;font-family:inherit;border:1px solid rgba(255,255,255,.1);background:transparent;color:#b5bac1">' + esc(T("استلام", "Claim")) + '</button>'
      + '<button class="ld2-tab" data-tk="2" style="font-size:11.5px;font-weight:800;border-radius:8px;padding:6px 12px;cursor:pointer;font-family:inherit;border:1px solid rgba(255,255,255,.1);background:transparent;color:#b5bac1">' + esc(T("إغلاق وتقييم", "Close and rate")) + '</button></div></div></section>'
      + gamesSection()
      
      + '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("كيف يشتغل", "How it works")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("ثلاث خطوات وخلاص.", "Three steps and you are done.")) + "</p>"
      + '<div class="ld2-steps3">'
      + '<div class="ld2-step3"><div class="ld2-num">1</div><div class="ld2-t">' + esc(T("أضف البوت", "Add the bot")) + '</div><div class="ld2-d">' + esc(T("اختر سيرفرك ووافق على الصلاحيات.", "Pick your server and approve the permissions.")) + "</div></div>"
      + '<div class="ld2-step3"><div class="ld2-num">2</div><div class="ld2-t">' + esc(T("اختر سيرفرك", "Pick your server")) + '</div><div class="ld2-d">' + esc(T("سجّل دخول واختر السيرفر من قائمتك.", "Sign in and pick the server from your list.")) + "</div></div>"
      + '<div class="ld2-step3"><div class="ld2-num">3</div><div class="ld2-t">' + esc(T("اضبط كل شي من الموقع", "Set everything from the site")) + '</div><div class="ld2-d">' + esc(T("تذاكر، رتب، إمبدات، حماية — بدون حفظ أوامر.", "Tickets, roles, embeds, protection — no command memorising.")) + "</div></div>"
      + "</div></section>"
      + '<section class="ld2-sec ld2-rev"><h2 class="ld2-h2">' + esc(T("ليش PromoBot", "Why PromoBot")) + "</h2>"
      + '<div class="ld2-why">'
      + '<div class="ld2-whyc"><div class="ld2-ic" style="margin:0">' + IC.globe + "</div><div><b>" + esc(T("عربي أولًا", "Arabic first")) + "</b><span>" + esc(T("القوائم والرسائل عربية، والموقع عربي وإنجليزي.", "Menus and messages in Arabic, and the site in Arabic and English.")) + "</span></div></div>"
      + '<div class="ld2-whyc"><div class="ld2-ic" style="margin:0">' + IC.gem + "</div><div><b>" + esc(T("بريميوم بالدايموند", "Premium with diamonds")) + "</b><span>" + esc(T("بدون بطاقة وبدون تجديد تلقائي.", "No card, no auto-renewal.")) + "</span></div></div>"
      + '<div class="ld2-whyc"><div class="ld2-ic" style="margin:0">' + IC.tpl + "</div><div><b>" + esc(T("قوالب سيرفر", "Server templates")) + "</b><span>" + esc(T("قيمنق، مجتمع، صانع محتوى، متجر — بمعاينة قبل التطبيق.", "Gaming, community, creator, store — previewed before applying.")) + "</span></div></div>"
      + '<div class="ld2-whyc"><div class="ld2-ic" style="margin:0">' + IC.bolt + "</div><div><b>" + esc(T("إعداد من الموقع", "Configured from the site")) + "</b><span>" + esc(T("كل شي بأزرار ولوحات، بدون حفظ أوامر.", "Everything in buttons and panels, no commands to memorise.")) + "</span></div></div>"
      + "</div></section>"
      + featGroups()
      + '<section class="ld2-sec"><h2 class="ld2-h2">' + esc(T("قوالب سيرفر جاهزة", "Ready-made server templates")) + "</h2>"
      + '<p class="ld2-p">' + esc(T("اختر نوع سيرفرك والبوت يبني الأقسام والرومات والرتب — ومعاينة قبل أي تغيير.", "Pick your server type and the bot builds the sections, channels and roles — with a preview before anything changes.")) + "</p>"
      + '<div class="ld2-tpl">' + tplHtml + "</div></section>";
  }

  function render() {
    var view = document.getElementById("view");
    if (!view) return;
    if (document.getElementById("pbLd2Hero")) return;
    if (!state.stats) { var gs = grabStats(); if (gs.guilds || gs.members) state.stats = { guilds: gs.guilds, members: gs.members, cmds: state.cmds }; }
    style();
    var h1 = view.querySelector("h1");
    var box = document.createElement("div");
    box.id = "pbLd2Hero";
    box.innerHTML = heroHtml();
    // hide the site's own guest home block so nothing stacks or leaks a half-clipped number
    try {
      var legacy = view.querySelectorAll(".lp,.lv7,.lwrap");
      for (var z = 0; z < legacy.length; z++) legacy[z].style.display = "none";
      if (h1) { var lpHost = h1.closest ? h1.closest(".lp") : null; if (lpHost) lpHost.style.display = "none"; }
    } catch (e) {}
    view.insertBefore(box, view.firstChild);
    box.setAttribute("data-pbld", "1");
    window.__pbR = (window.__pbR || 0) + 1;
    try { bind(box); } catch (e) { window.__pbE1 = String(e && (e.message || e)); }
    try { gmInit(box); } catch (e) { window.__pbE2 = String(e && (e.message || e)); }
    try { ggInit(box); } catch (e) { window.__pbE3 = String(e && (e.message || e)); }
    try { fxCarousel(box); } catch (e) { window.__pbE4 = String(e && (e.message || e)); }
    try { hallMount(box); } catch (e) {}
    sticky();
    latinize(view, true);
  }

  function readStats() {
    try {
      var v = document.getElementById("view");
      if (!v) return;
      var nums = (v.innerText || "").match(/[\d٠-٩,٬]{1,9}/g) || [];
      return nums;
    } catch (e) { return []; }
  }

  async function load() {
    try {
      var r = await fetch(API + "/api/public/features", { cache: "no-store" });
      var j = await r.json();
      if (j && Array.isArray(j.features)) state.feats = j.features;
    } catch (e) {}
    try {
      var r2 = await fetch(API + "/api/public/commands", { cache: "no-store" });
      var j2 = await r2.json();
      if (j2 && Array.isArray(j2.commands)) state.cmds = j2.commands.length;
    } catch (e) {}
    try {
      var r3 = await fetch(API + "/api/public", { cache: "no-store" });
      var j3 = await r3.json();
      if (j3 && j3.stats) { state.stats = { guilds: j3.stats.guilds, members: j3.stats.members, cmds: state.cmds }; }
    } catch (e) {}
    state.loaded = true;
    try { var h = document.getElementById("pbLd2Hero"); if (h) { h.innerHTML = heroHtml(); bind(h); } latinize(document.getElementById("view"), true); } catch (e) {}
    if (isGuest() && isHome()) render();
  }

  function hdrFix() {
    try {
      if (document.getElementById("pbLd2Hdr")) return;
      var st = document.createElement("style");
      st.id = "pbLd2Hdr";
      st.textContent = "@media(max-width:560px){#loginTop{width:auto!important;min-width:0!important;padding:0 10px!important;gap:0!important;border-radius:10px!important;display:inline-flex!important;align-items:center!important}"
        + "#loginTop span{display:inline!important;font-size:11.5px!important;font-weight:800!important;white-space:nowrap;color:#e7ecf3}"
        + "#loginTop svg{width:15px!important;height:15px!important;margin-inline-end:5px!important;flex:0 0 auto}"
        + ".lang-wrap{display:inline-flex!important;align-items:center!important;margin-inline-start:6px!important}"
        + "#langPill{display:inline-flex!important;min-width:42px!important;justify-content:center!important;font-weight:900!important;border:1px solid rgba(255,255,255,.14)!important}}";
      document.head.appendChild(st);
    } catch (e) {}
  }
  function fixLogin() {
    try {
      var lt = document.getElementById("loginTop");
      if (!lt) return;
      var short = T("دخول", "Sign in");
      var sp = lt.querySelector("span");
      if (sp && window.innerWidth < 560) { if (sp.textContent !== short) sp.textContent = short; sp.style.display = "inline"; }
      if (window.innerWidth >= 520) return;
      for (var i = 0; i < lt.childNodes.length; i++) {
        var nd = lt.childNodes[i];
        if (nd.nodeType === 3 && (nd.nodeValue || "").replace(/\s+/g, "").length > 0) {
          if ((nd.nodeValue || "").replace(/\s+/g, "") !== short) nd.nodeValue = " " + short;
          return;
        }
      }
    } catch (e) {}
  }
  function tick() {
    try {
      if (!isGuest() || !isHome()) return;
      hdrFix();
      fixLogin();
      if (!document.getElementById("pbLd2Hero")) render();
      else { TICKN++; if (TICKN % 2 === 0) latinize(document.getElementById("view"), true); }
    } catch (e) {}
  }
  function boot() {
    fixLogin();
    load();
    try { setInterval(tick, 1200); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();


/* ---- feat-all.js ---- */
/* PromoBot - features section (after the hero). Green #00E356, SVG only, no emoji. */
(function () {
  if (window.__pbFeat1) return;
  window.__pbFeat1 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var C = "#00E356";

  function ic(p) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="' + C + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>";
  }
  var IC = {
    ticket: ic('<path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M12 6v12"/>'),
    shield: ic('<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>'),
    form: ic('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h5"/>'),
    level: ic('<path d="M4 18h3v-4H4zM10.5 18h3V9h-3zM17 18h3V5h-3z"/>'),
    store: ic('<path d="M4 9h16l-1.5 10H5.5z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>'),
    chart: ic('<path d="M4 19h16"/><path d="M7 16V9M12 16V5M17 16v-4"/>')
  };

  var CARDS = [
    { i: "ticket", t: "\u0627\u0644\u062a\u0630\u0627\u0643\u0631", d: "\u062a\u0630\u0643\u0631\u0629 \u0628\u0631\u0633\u0627\u0644\u0629 \u0648\u0627\u062d\u062f\u0629\u060c \u0642\u0646\u0627\u0629 \u062e\u0627\u0635\u0629 \u062a\u0646\u0641\u062a\u062d \u0648\u062d\u062f\u0647\u0627\u060c \u0627\u0633\u062a\u0644\u0627\u0645 \u0648\u0625\u063a\u0644\u0627\u0642 \u0648\u062a\u0642\u064a\u064a\u0645.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>\u0627\u0644\u064a\u0648\u0645 \u0661\u0662:\u0664\u0660</span></div><div class="pbfm-e"><b>\u062a\u0630\u0643\u0631\u0629 #0142</b><p>\u0642\u0646\u0627\u0629 \u062e\u0627\u0635\u0629 \u0644\u0643 \u0648\u0644\u0644\u0641\u0631\u064a\u0642. \u0627\u0643\u062a\u0628 \u0633\u0624\u0627\u0644\u0643 \u0648\u0628\u064a\u0648\u0635\u0644\u0643 \u0631\u062f.</p><div class="pbfm-b"><span>\u0627\u0633\u062a\u0644\u0627\u0645</span><span>\u0625\u063a\u0644\u0627\u0642</span></div></div>' },
    { i: "shield", t: "\u0627\u0644\u062d\u0645\u0627\u064a\u0629", d: "\u0633\u0628\u0627\u0645 \u0648\u0631\u0648\u0627\u0628\u0637 \u0648\u062f\u0639\u0648\u0627\u062a \u062a\u0646\u062d\u062c\u0628 \u0642\u0628\u0644 \u0645\u0627 \u062a\u0648\u0635\u0644\u060c \u0648\u0633\u062c\u0644 \u0628\u0643\u0644 \u062d\u0627\u0644\u0629.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>log</span></div><div class="pbfm-e"><b>\u062d\u062c\u0628 \u062a\u0644\u0642\u0627\u0626\u064a</b><p>\u0663 \u0631\u0633\u0627\u0626\u0644 \u0641\u064a\u0647\u0627 \u0631\u0648\u0627\u0628\u0637 \u2014 \u0627\u0646\u062d\u062c\u0628\u062a \u0642\u0628\u0644 \u0627\u0644\u0646\u0634\u0631.</p></div>' },
    { i: "form", t: "\u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0631\u0627\u062a", d: "\u0623\u0633\u0626\u0644\u0629 \u0644\u0643\u0644 \u0646\u0648\u0639\u060c \u0648\u0627\u0644\u0631\u062f\u0648\u062f \u062a\u0648\u0635\u0644 \u0645\u0631\u062a\u0628\u0629 \u062f\u0627\u062e\u0644 \u0642\u0646\u0627\u0629 \u0627\u0644\u0625\u062f\u0627\u0631\u0629.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>forms</span></div><div class="pbfm-e"><b>\u0631\u062f \u062c\u062f\u064a\u062f</b><p>\u0627\u0644\u0627\u0633\u0645: \u0633\u0627\u0631\u0629 \u00b7 \u0627\u0644\u0646\u0648\u0639: \u0634\u0631\u0627\u0643\u0629 \u00b7 \u00ab\u062c\u0627\u0647\u0632\u064a\u0646 \u0646\u0628\u062f\u0623\u00bb.</p></div>' },
    { i: "level", t: "\u0627\u0644\u0645\u0633\u062a\u0648\u064a\u0627\u062a \u0648\u0627\u0644\u0633\u062a\u0631\u064a\u0643", d: "\u062e\u0628\u0631\u0629 \u0645\u0646 \u0627\u0644\u0634\u0627\u062a \u0648\u0627\u0644\u0635\u0648\u062a\u060c \u0631\u062a\u0628 \u062a\u0644\u0642\u0627\u0626\u064a\u0629\u060c \u0648\u062a\u0648\u0628 \u064a\u062a\u062d\u0633\u0628 \u0644\u062d\u0638\u064a\u0627\u064b.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>/top</span></div><div class="pbfm-e"><b>\u0627\u0644\u0645\u062a\u0635\u062f\u0631\u0648\u0646</b><p>\u0661) \u0644\u064a\u0646\u0627 \u2014 \u0661\u0662\u0664\u0660 \u062e\u0628\u0631\u0629 \u00b7 \u0662) \u0639\u0645\u0631 \u2014 \u0669\u0668\u0660</p></div>' },
    { i: "store", t: "\u0627\u0644\u0645\u062a\u062c\u0631", d: "\u0645\u0646\u062a\u062c\u0627\u062a \u0648\u0623\u0643\u0648\u0627\u062f \u0648\u062a\u0633\u0644\u064a\u0645 \u062a\u0644\u0642\u0627\u0626\u064a\u060c \u0648\u0627\u0644\u0631\u0635\u064a\u062f \u064a\u062a\u062e\u0635\u0645 \u0645\u0646 \u0646\u0641\u0633 \u0627\u0644\u062d\u0633\u0627\u0628.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>store</span></div><div class="pbfm-e"><b>\u0637\u0644\u0628 \u0645\u0643\u062a\u0645\u0644</b><p>\u062a\u0645 \u062e\u0635\u0645 \u0665\u0660 \u062f\u0627\u064a\u0645\u0648\u0646\u062f \u0648\u062a\u0633\u0644\u064a\u0645 \u0627\u0644\u0643\u0648\u062f.</p></div>' },
    { i: "chart", t: "\u0627\u0644\u062a\u062d\u0644\u064a\u0644\u0627\u062a", d: "\u0623\u0631\u0642\u0627\u0645 \u0633\u064a\u0631\u0641\u0631\u0643 \u062a\u062a\u062d\u062f\u0651\u062b \u0644\u062d\u0638\u064a\u0627\u064b: \u0623\u0639\u0636\u0627\u0621\u060c \u0631\u0633\u0627\u0626\u0644\u060c \u062a\u0641\u0627\u0639\u0644.",
      m: '<div class="pbfm-h"><b>PromoBot</b><span>analytics</span></div><div class="pbfm-e"><b>\u0627\u0644\u064a\u0648\u0645</b><p>+\u0664\u0668 \u0639\u0636\u0648 \u00b7 \u0661\u0662\u0663\u0660 \u0631\u0633\u0627\u0644\u0629 \u00b7 \u0630\u0631\u0648\u0629 \u0662\u0661:\u0660\u0660</p></div>' }
  ];

  function css() {
    if (document.getElementById("pbftCss")) return;
    var s = document.createElement("style");
    s.id = "pbftCss";
    s.textContent = [
      "#pbftSec{max-width:1080px;margin:34px auto 8px;padding:0 14px;font-family:inherit;color:#e8f5ec}",
      "#pbftSec .pbft-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:800;letter-spacing:.3px;color:" + C + ";background:rgba(0,227,86,.09);border:1px solid rgba(0,227,86,.25);padding:6px 12px;border-radius:999px}",
      "#pbftSec h2{font-size:30px;line-height:1.25;margin:14px 0 8px;font-weight:900}",
      "#pbftSec .pbft-sub{margin:0 0 20px;color:#9fb3a8;font-size:14px;line-height:1.8;max-width:640px}",
      "#pbftSec .pbft-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}",
      "@media(max-width:860px){#pbftSec .pbft-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
      "@media(max-width:560px){#pbftSec .pbft-grid{grid-template-columns:1fr}#pbftSec h2{font-size:24px}}",
      "#pbftSec .pbft-c{background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.012));border:1px solid rgba(255,255,255,.09);border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:10px}",
      "#pbftSec .pbft-ic{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(0,227,86,.12);border:1px solid rgba(0,227,86,.28)}",
      "#pbftSec .pbft-t{font-weight:900;font-size:16px}",
      "#pbftSec .pbft-d{color:#9fb3a8;font-size:13px;line-height:1.75;margin:0}",
      "#pbftSec .pbfm{background:#0d1117;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:10px;font-size:11.5px;color:#c8d3ce}",
      "#pbftSec .pbfm-h{display:flex;justify-content:space-between;color:#8b98a5;font-size:10.5px;margin-bottom:6px}",
      "#pbftSec .pbfm-h b{color:" + C + "}",
      "#pbftSec .pbfm-e{border-right:3px solid " + C + ";background:rgba(0,227,86,.06);border-radius:8px;padding:8px 10px}",
      "#pbftSec .pbfm-e b{display:block;font-size:11.5px;margin-bottom:3px}",
      "#pbftSec .pbfm-e p{margin:0;color:#9fb3a8;line-height:1.7}",
      "#pbftSec .pbfm-b{display:flex;gap:6px;margin-top:8px}",
      "#pbftSec .pbfm-b span{background:rgba(88,101,242,.25);border:1px solid rgba(88,101,242,.5);color:#cdd3ff;border-radius:6px;padding:3px 9px;font-size:10.5px}",
      "#pbftSec .pbft-strip{margin-top:16px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;justify-content:space-between;border:1px solid rgba(0,227,86,.22);background:rgba(0,227,86,.06);border-radius:16px;padding:12px 16px}",
      "#pbftSec .pbft-nums{display:flex;gap:18px;flex-wrap:wrap;font-size:13px;color:#cfe6d8}",
      "#pbftSec .pbft-nums b{color:#fff;font-weight:900}",
      "#pbftSec .pbft-go{color:#04170b;background:" + C + ";border-radius:10px;padding:8px 14px;font-weight:900;font-size:13px;text-decoration:none}"
    ].join("");
    document.head.appendChild(s);
  }

  function html(nums) {
    var cards = CARDS.map(function (c) {
      return '<div class="pbft-c"><div class="pbft-ic">' + IC[c.i] + "</div>" +
        '<div class="pbft-t">' + c.t + "</div>" +
        '<p class="pbft-d">' + c.d + "</p>" +
        '<div class="pbfm">' + c.m + "</div></div>";
    }).join("");
    var n = nums || {};
    var strip = '<div class="pbft-strip"><div class="pbft-nums">' +
      "<span><b>" + (n.cmds || "\u2014") + "</b> \u0623\u0645\u0631 \u062c\u0627\u0647\u0632</span>" +
      "<span><b>" + (n.guilds || "\u2014") + "</b> \u0633\u064a\u0631\u0641\u0631</span>" +
      "<span>\u0639\u0631\u0628\u064a \u0648\u0625\u0646\u062c\u0644\u064a\u0632\u064a</span></div>" +
      '<a class="pbft-go" href="#/cmds">\u0643\u0644 \u0627\u0644\u0623\u0648\u0627\u0645\u0631</a></div>';
    return '<section id="pbftSec"><span class="pbft-eyebrow">\u0627\u0644\u0645\u0645\u064a\u0632\u0627\u062a</span>' +
      "<h2>\u0643\u0644 \u0634\u064a \u0645\u0646 \u0627\u0644\u0645\u0648\u0642\u0639\u060c \u0648\u0623\u062b\u0631\u0647 \u064a\u0628\u064a\u0646 \u062f\u0627\u062e\u0644 \u0633\u064a\u0631\u0641\u0631\u0643</h2>" +
      '<p class="pbft-sub">\u0645\u0648 \u0642\u0627\u0626\u0645\u0629 \u0623\u0648\u0627\u0645\u0631. \u0643\u0644 \u0645\u064a\u0632\u0629 \u062a\u062d\u062a \u062a\u0634\u0648\u0641 \u0634\u0643\u0644\u0647\u0627 \u0627\u0644\u062d\u0642\u064a\u0642\u064a \u062f\u0627\u062e\u0644 \u062f\u064a\u0633\u0643\u0648\u0631\u062f \u0642\u0628\u0644 \u0645\u0627 \u062a\u0634\u063a\u0651\u0644\u0647\u0627\u060c \u0648\u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0641\u0648\u0642 \u0645\u0646 \u0627\u0644\u0628\u0648\u062a \u0645\u0628\u0627\u0634\u0631\u0629.</p>' +
      '<div class="pbft-grid">' + cards + "</div>" + strip + "</section>";
  }

  function place(nums) {
    var hero = document.getElementById("pbLd2Hero");
    if (!hero) return;
    var sec = document.getElementById("pbftSec");
    if (sec) { if (nums) { var st = sec.querySelector(".pbft-strip"); if (st) st.outerHTML = html(nums).match(/<div class="pbft-strip">[\s\S]*?<\/div><\/section>/)[0].replace("</section>", ""); } return; }
    css();
    var d = document.createElement("div");
    d.innerHTML = html(nums);
    hero.parentNode.insertBefore(d.firstChild, hero.nextSibling);
  }

  function boot() {
    var guest = false;
    try { guest = !localStorage.getItem("promobot_token"); } catch (e) { guest = true; }
    var h = String(location.hash || "").replace(/^#/, "").split("?")[0];
    if (!guest || (h !== "" && h !== "/")) return;
    place(null);
    fetch(API + "/api/public", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      var s = (j && j.stats) || {};
      place({ guilds: s.guilds || null, cmds: window.__pbCmds || null });
    }).catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 900); });
  else setTimeout(boot, 900);
  setInterval(function () {
    try {
      var guest = !localStorage.getItem("promobot_token");
      var h = String(location.hash || "").replace(/^#/, "").split("?")[0];
      if (guest && (h === "" || h === "/") && document.getElementById("pbLd2Hero") && !document.getElementById("pbftSec")) boot();
    } catch (e) {}
  }, 1500);
})();

/* PromoBot - keeps the features section right under the hero. */
(function () {
  if (window.__pbFeat2) return;
  window.__pbFeat2 = 1;
  function order() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec || !hero.parentNode) return;
    if (hero.parentNode !== sec.parentNode) return;
    var s = hero.nextElementSibling, target = null;
    while (s) {
      if (s !== sec && s.tagName === "SECTION") { target = s; break; }
      s = s.nextElementSibling;
    }
    if (!target) return;
    // is target already after sec? then nothing to do
    var pos = target.compareDocumentPosition(sec);
    if (pos & Node.DOCUMENT_POSITION_PRECEDING) return;
    target.parentNode.insertBefore(sec, target);
  }
  setInterval(function () { try { order(); } catch (e) {} }, 1000);
})();

/* PromoBot - keeps the features section directly under the hero, fills the real command count. */
(function () {
  if (window.__pbFeat3) return;
  window.__pbFeat3 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var cmds = null;
  function fix() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec || hero.parentNode !== sec.parentNode) return;
    if (hero.nextElementSibling !== sec) hero.parentNode.insertBefore(sec, hero.nextElementSibling);
    var go = sec.querySelector(".pbft-go");
    if (go && go.style.display === "none") go.style.display = "";
    if (cmds != null) {
      var b = sec.querySelector(".pbft-nums b");
      if (b && b.textContent.trim() === "\u2014") b.textContent = cmds.toLocaleString("en-US");
    }
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 900);
  fetch(API + "/api/public/commands", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
    if (j && typeof j.count === "number") cmds = j.count;
    else if (j && j.commands) cmds = j.commands.length;
    try { fix(); } catch (e) {}
  }).catch(function () {});
})();

/* PromoBot - pins the features section right after the hero and shows its link. */
(function () {
  if (window.__pbFeat4) return;
  window.__pbFeat4 = 1;
  function fix() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec || !hero.parentNode) return;
    var go = sec.querySelector(".pbft-go");
    if (go && (go.style.display === "none" || go.style.visibility === "hidden")) { go.style.display = ""; go.style.visibility = ""; }
    if (hero.nextElementSibling !== sec) {
      try { hero.parentNode.insertBefore(sec, hero.nextElementSibling); } catch (e) {}
    }
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 700);
  try { fix(); } catch (e) {}
})();

/* PromoBot - place the features section directly under the hero card. */
(function () {
  if (window.__pbFeat5) return;
  window.__pbFeat5 = 1;
  function fix() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec) return;
    var card = hero.querySelector(".ld2-hero");
    if (!card) return;
    if (sec.parentNode === hero && card.nextElementSibling === sec) return;
    try { hero.insertBefore(sec, card.nextElementSibling); } catch (e) {}
    var go = sec.querySelector(".pbft-go");
    if (go && go.style.display === "none") go.style.display = "";
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 600);
  try { fix(); } catch (e) {}
})();

/* PromoBot - pin the features section under the hero card with a wrapper + MutationObserver. */
(function () {
  if (window.__pbFeat6) return;
  window.__pbFeat6 = 1;
  function place() {
    var hero = document.getElementById("pbLd2Hero");
    var sec = document.getElementById("pbftSec");
    if (!hero || !sec) return;
    var card = hero.querySelector(".ld2-hero");
    if (!card) return;
    var wrap = document.getElementById("pbFeatWrap");
    if (!wrap) { wrap = document.createElement("div"); wrap.id = "pbFeatWrap"; }
    if (sec.parentNode !== wrap) wrap.appendChild(sec);
    if (card.nextElementSibling !== wrap) hero.insertBefore(wrap, card.nextElementSibling);
    var go = sec.querySelector(".pbft-go");
    if (go && go.style.display === "none") go.style.display = "";
  }
  function watch() {
    var hero = document.getElementById("pbLd2Hero");
    if (!hero || hero.__pbObs) return;
    try {
      hero.__pbObs = new MutationObserver(function () { try { place(); } catch (e) {} });
      hero.__pbObs.observe(hero, { childList: true });
    } catch (e) {}
  }
  setInterval(function () { try { place(); watch(); } catch (e) {} }, 800);
  try { place(); watch(); } catch (e) {}
})();

/* PromoBot - put the features eyebrow badge on the same row as the heading. */
(function () {
  if (window.__pbFeat7) return;
  window.__pbFeat7 = 1;
  function fix() {
    var sec = document.getElementById("pbftSec");
    if (!sec || sec.querySelector(".pbft-head")) return;
    var eb = sec.querySelector(".pbft-eyebrow");
    var h2 = sec.querySelector("h2");
    if (!eb || !h2) return;
    var row = document.createElement("div");
    row.className = "pbft-head";
    sec.insertBefore(row, eb);
    row.appendChild(eb);
    row.appendChild(h2);
    if (!document.getElementById("pbftHeadCss")) {
      var st = document.createElement("style");
      st.id = "pbftHeadCss";
      st.textContent = "#pbftSec .pbft-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 10px}" +
        "#pbftSec .pbft-head h2{margin:0!important}" +
        "#pbftSec .pbft-head .pbft-eyebrow{margin:0}";
      document.head.appendChild(st);
    }
  }
  setInterval(function () { try { fix(); } catch (e) {} }, 500);
  try { fix(); } catch (e) {}
})();

/* PromoBot - numbers never block the page: 3s timeout, cached last-good values, never zero. */
(function () {
  if (window.__pbFeat8) return;
  window.__pbFeat8 = 1;
  var API = "https://promobot.mohammed3032011q.workers.dev";
  var KEY = "pbStatsLast";
  function cached() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || "null"); return (v && v.guilds > 0 && v.members > 0) ? v : null; } catch (e) { return null; }
  }
  function setNum(el, v) {
    if (v == null || !isFinite(v) || Number(v) <= 0) return;
    var t = Number(v).toLocaleString("en-US");
    if (el.textContent.trim() !== t) el.textContent = t;
  }
  function paint(s) {
    if (!s) return;
    var nodes = [].slice.call(document.querySelectorAll("#pbLd2Hero bdi")).slice(0, 3);
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var p = el.parentElement;
      var ctx = (p ? p.textContent : "") + (p && p.parentElement ? p.parentElement.textContent : "");
      if (ctx.indexOf("\u0623\u0645\u0631") >= 0) setNum(el, s.cmds);
      else if (ctx.indexOf("\u0639\u0636\u0648") >= 0) setNum(el, s.members);
      else if (ctx.indexOf("\u0633\u064a\u0631\u0641\u0631") >= 0) setNum(el, s.guilds);
    }
  }
  function fromCache() { var c = cached(); if (c) paint(c); }
  function timed(url) {
    var ctl = window.AbortController ? new AbortController() : null;
    var t = ctl ? setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 3000) : null;
    return fetch(url, { cache: "no-store", signal: ctl ? ctl.signal : undefined }).then(function (r) {
      if (t) clearTimeout(t);
      return r.json();
    }, function (e) { if (t) clearTimeout(t); throw e; });
  }
  /* __pbStaleGuard: cached numbers only after the API fails, and only if younger than 10 minutes */
  setTimeout(function () { try { var c = cached(); if (c && (Date.now() - (c.at || 0)) < 600000) paint(c); } catch (e) {} }, 3000);
  timed(API + "/api/public").then(function (j) {
    var s = (j && j.stats) || {};
    var g = Number(s.guilds) || 0, m = Number(s.members) || 0;
    if (g > 0 && m > 0) {
      var prev = cached() || {};
      var next = { guilds: g, members: m, cmds: prev.cmds || null, at: Date.now() };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
      paint(next);
    }
  }).catch(function () {});
  timed(API + "/api/public/commands").then(function (j) {
    var n = (j && typeof j.count === "number") ? j.count : (j && j.commands ? j.commands.length : 0);
    if (n > 0) {
      var prev = cached() || {};
      var next = { guilds: prev.guilds || null, members: prev.members || null, cmds: n, at: prev.at || Date.now() };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
      paint(next);
    }
  }).catch(function () {});
})();

