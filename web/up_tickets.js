const { e: emoji } = require('../utils/emojis');
// ===== نظام التذاكر (ديسكورد أولاً) =====
// لوحة في قناة → زر/قائمة → Modal بالأسئلة → قناة خاصة للتذكرة،
// مع استلام وإغلاق وإعادة فتح وإضافة عضو، وسجل محادثة يُحفظ ويُرسل لقناة السجل.
// التخزين في st.db (المصدر الوحيد)، والموقع يقرأ من مرآة الوركر ويرد عبر طابور الأوامر.
const { Database } = require('st.db');
const {
  EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, StringSelectMenuBuilder,
  ModalBuilder, TextInputBuilder, TextInputStyle, ChannelType, PermissionFlagsBits, AttachmentBuilder
} = require('discord.js');


const newDb = (name) => new Database(name);
let progress = null;
try { progress = require('../utils/progress'); } catch (e) { console.error('[tickets] progress load failed:', e.message); }
let premium = null;
try { premium = require('../utils/premium'); } catch (e) { console.error('[tickets] premium load failed:', e.message); }


const TICKET_TOPIC = 'promobot-ticket:';
const PRIORITIES = ['low', 'normal', 'high', 'urgent'];
const PRIORITY_AR = { low: 'منخفضة', normal: 'عادية', high: 'مهمة', urgent: 'عاجلة' };
const PRIORITY_COLOR = { low: 0x7e9a88, normal: 0x00ff5e, high: 0xffd35c, urgent: 0xff5d5d };
const STATUS_AR = { open: 'مفتوحة', claimed: 'قيد المعالجة', closed: 'مغلقة' };
const MAX_TRANSCRIPT = 60000;


function toObj(v) {
  if (typeof v === 'string') { try { return JSON.parse(v); } catch (_) { return null; } }
  return v && typeof v === 'object' ? v : null;
}


const DEFAULT_TYPES = [{
  id: 'general', name: 'دعم فني', nameEn: 'Support', categoryId: null, staffRoleId: null,
  defaultPriority: 'normal', autoCloseHours: 0, questions: []
}];


function cleanStr(v, max) { return String(v == null ? '' : v).trim().slice(0, max || 200); }
function isId(v) { return /^[0-9]{5,25}$/.test(String(v || '')); }


// مزايا البريميوم للتذاكر (بدون كسر لو الملف ما تحمّل)
async function premiumPerks(userId) {
  if (!premium || !premium.ticketPerks) return { active: false, priority: null, escalate: false, extraSlots: 0 };
  try { return await premium.ticketPerks(userId); } catch (_) { return { active: false, priority: null, escalate: false, extraSlots: 0 }; }
}


// الأولوية: البريميوم يختار أي أولوية، وغيره حسب مزايا التقدم أو الافتراضي
function resolvePriority(requested, prem, perks, type) {
  const pick = PRIORITIES.includes(requested) ? requested : null;
  if (prem && prem.active) return pick || prem.priority || 'high';
  if (perks && perks.priority) return pick || perks.priority;
  const free = (!pick || pick === 'normal' || pick === 'low') ? pick : null;
  return free || (type && type.defaultPriority) || 'normal';
}


function sanitizeQuestion(q, i) {
  const label = cleanStr(q && (q.q || q.label), 160);
  if (!label) return null;
  const KINDS = ['text', 'paragraph', 'select', 'checkbox'];
  let kind = KINDS.includes(q && q.kind) ? q.kind : 'text';
  const options = Array.isArray(q && q.options) ? q.options.map((o) => cleanStr(o, 80)).filter(Boolean).slice(0, 25) : [];
  if (kind === 'select' && !options.length) kind = 'text';
  return { id: cleanStr((q && q.id) || 'q' + (i + 1), 24), q: label, kind, options, required: !(q && q.required === false) };
}


function sanitizeType(t, i) {
  const name = cleanStr(t && (t.name || t.title), 60);
  if (!name) return null;
  const id = cleanStr((t && t.id) || name, 24).replace(/[^a-zA-Z0-9_-]/g, '') || 'type' + (i + 1);
  return {
    id,
    name,
    nameEn: cleanStr(t && t.nameEn, 60) || name,
    categoryId: isId(t && t.categoryId) ? String(t.categoryId) : null,
    staffRoleId: isId(t && t.staffRoleId) ? String(t.staffRoleId) : null,
    defaultPriority: PRIORITIES.includes(t && t.defaultPriority) ? t.defaultPriority : 'normal',
    autoCloseHours: Math.max(0, Math.min(720, Math.trunc(Number(t && t.autoCloseHours) || 0))),
    welcome: cleanStr(t && t.welcome, 400),
    panelLabel: cleanStr(t && (t.panelLabel || t.name), 80),
    panelEmoji: cleanStr(t && (t.panelEmoji || t.emoji), 64),
    panelDesc: cleanStr(t && (t.panelDesc || t.description), 120),
    emoji: cleanStr(t && (t.emoji || t.panelEmoji), 64),
    description: cleanStr(t && (t.description || t.panelDesc), 120),
    order: Math.trunc(Number(t && t.order) || (i + 1)),
    enabled: !(t && t.enabled === false),
    staffRoleIds: Array.isArray(t && t.staffRoleIds)
      ? t.staffRoleIds.filter(isId).map(String).slice(0, 20)
      : (isId(t && t.staffRoleId) ? [String(t.staffRoleId)] : []),
    tags: Array.isArray(t && t.tags) ? t.tags.map((x) => cleanStr(x, 32)).filter(Boolean).slice(0, 10) : [],
    questions: Array.isArray(t && t.questions) ? t.questions.map(sanitizeQuestion).filter(Boolean).slice(0, 10) : []
  };
}


function idColor(src) {
  const raw = (src && src.identity && src.identity.color != null) ? src.identity.color : (src && src.identityColor);
  const n = Number(raw);
  return (raw === null || raw === undefined || raw === '' || !Number.isFinite(n)) ? null : Math.max(0, Math.min(0xffffff, Math.trunc(n)));
}


function numOr(v, dflt) {
  if (v === null || v === undefined || v === '') return dflt;
  const n = Number(v);
  return Number.isFinite(n) ? n : dflt;
}


function sanitizeConfig(c) {
  const src = toObj(c) || {};
  const types = (Array.isArray(src.types) ? src.types : []).map(sanitizeType).filter(Boolean);
  const out = {
    guildId: isId(src.guildId) ? String(src.guildId) : null,
    categoryId: isId(src.categoryId) ? String(src.categoryId) : null,
    staffRoleId: isId(src.staffRoleId) ? String(src.staffRoleId) : null,
    logChannelId: isId(src.logChannelId) ? String(src.logChannelId) : null,
    ratingsChannelId: isId(src.ratingsChannelId) ? String(src.ratingsChannelId) : null,
    ratingDmOn: src.ratingDmOn === false ? false : true,
    ratingReasonOn: src.ratingReasonOn === false ? false : true,
    priorityChannelId: isId(src.priorityChannelId) ? String(src.priorityChannelId) : null,
    panelChannelId: isId(src.panelChannelId) ? String(src.panelChannelId) : null,
    panelMessageId: isId(src.panelMessageId) ? String(src.panelMessageId) : null,
    panelMode: src.panelMode === 'select' ? 'select' : 'buttons',
    panelStyle: src.panelStyle === 'plain' ? 'plain' : 'embed',
    panelColor: /^#[0-9a-fA-F]{6}$/.test(String(src.panelColor || '')) ? String(src.panelColor) : '#00ff5e',
    panelImage: /^https?:\/\//.test(String(src.panelImage || '')) ? cleanStr(src.panelImage, 1000) : null,
    panelThumb: /^https?:\/\//.test(String(src.panelThumb || '')) ? cleanStr(src.panelThumb, 1000) : null,
    panelFooter: cleanStr(src.panelFooter, 120) || 'PromoBot · نظام التذاكر',
    identityColor: idColor(src),
    identityFooter: cleanStr((src.identity && src.identity.footer) || src.identityFooter, 120) || null,
    identityImage: /^https?:\/\//.test(String((src.identity && src.identity.imageUrl) || src.identityImage || '')) ? cleanStr((src.identity && src.identity.imageUrl) || src.identityImage, 1000) : null,
    closeRequestOn: src.closeRequest ? !!src.closeRequest.on : !!src.closeRequestOn,
    closeRequestTimeoutMin: Math.max(0, Math.min(1440, Math.trunc(Number(((src.closeRequest && src.closeRequest.timeoutMin) != null ? src.closeRequest.timeoutMin : src.closeRequestTimeoutMin)) || 0))),
    roundRobinOn: src.roundRobin ? !!src.roundRobin.on : !!src.roundRobinOn,
    roundRobinRoleIds: Array.isArray(src.roundRobin && src.roundRobin.roleIds)
      ? src.roundRobin.roleIds.filter(isId).map(String).slice(0, 20)
      : (Array.isArray(src.roundRobinRoleIds) ? src.roundRobinRoleIds.filter(isId).map(String).slice(0, 20) : []),
    get identity() { return { color: this.identityColor, footer: this.identityFooter, imageUrl: this.identityImage }; },
    get closeRequest() { return { on: this.closeRequestOn, timeoutMin: this.closeRequestTimeoutMin }; },
    get roundRobin() { return { on: this.roundRobinOn, roleIds: this.roundRobinRoleIds }; },
    panelTitle: cleanStr(src.panelTitle, 120) || 'مركز الدعم الفني',
    panelDesc: cleanStr(src.panelDesc, 1500) || 'اختر نوع الطلب من الأزرار بالأسفل، وبينفتح لك روم خاص مع فريق الدعم.',
    questionsOn: (src.questionsOn === false || src.questionsOn === 'false') ? false : true,
    maxOpen: Math.max(1, Math.min(20, Math.trunc(Number(src.maxOpen) || 3))),
    retentionDays: Math.max(0, Math.min(90, Math.trunc(Number(src.retentionDays) || 0))),
    cooldownSec: Math.max(0, Math.min(86400, Math.trunc(numOr(src.cooldownSec, 60)))),
    autoCloseHours: Math.max(0, Math.min(720, Math.trunc(Number(src.autoCloseHours) || 0))),
    welcome: cleanStr(src.welcome, 400) || 'اكتب مشكلتك بالتفصيل وسيرد عليك الفريق في أقرب وقت.',
    archiveChannelId: isId(src.archiveChannelId) ? String(src.archiveChannelId) : null,
    remindersOn: src.remindersOn === false ? false : true,
    warnBeforeCloseMin: Math.max(0, Math.min(1440, Math.trunc(numOr(src.warnBeforeCloseMin, 60)))),
    firstReplyRemindMin: Math.max(0, Math.min(1440, Math.trunc(numOr(src.firstReplyRemindMin, 60)))),
    staleRemindHours: Math.max(0, Math.min(720, Math.trunc(numOr(src.staleRemindHours, 24)))),
    welcomeOn: src.welcomeOn === false ? false : true,
    welcomeText: cleanStr(src.welcomeText, 1500) || cleanStr(src.welcome, 400) || 'اكتب مشكلتك بالتفصيل وسيرد عليك الفريق في أقرب وقت.',
    pingRoles: {
      on: !!(src.pingRoles && src.pingRoles.on),
      roleIds: Array.isArray(src.pingRoles && src.pingRoles.roleIds) ? src.pingRoles.roleIds.filter(isId).map(String).slice(0, 20) : []
    },
    namePattern: cleanStr(src.namePattern, 60) || 'ticket-{number}-{user}',
    blacklist: Array.isArray(src.blacklist) ? src.blacklist.filter(isId).slice(0, 500) : [],
    quickReplies: Array.isArray(src.quickReplies)
      ? src.quickReplies.map((q) => ({ label: cleanStr(q && q.label, 40), text: cleanStr(q && q.text, 1000) })).filter((q) => q.label && q.text).slice(0, 20)
      : [],
    types: types.length ? types : DEFAULT_TYPES.map(sanitizeType).filter(Boolean)
  };
  try { for (const k of Object.keys(src)) { if (k === 'identity' || k === 'closeRequest' || k === 'roundRobin') continue; if (Object.prototype.hasOwnProperty.call(out, k)) continue; const v = src[k]; if (v === undefined || typeof v === 'function') continue; out[k] = v; } } catch (_) {}
  return out;
}


// براندنغ السيرفر (بريميوم): يطبَّق على بانل التذاكر فقط لو الإعدادات على الافتراضي
async function brandingFor(guildId) {
  if (!isId(guildId)) return null;
  try {
    const feats = require('../utils/features');
    const st = await feats.getSettings(guildId);
    const b = st && st.branding;
    if (!b || typeof b !== 'object') return null;
    return {
      title: cleanStr(b.title, 120) || null,
      color: /^#[0-9a-fA-F]{6}$/.test(String(b.color || '')) ? String(b.color) : null,
      footer: cleanStr(b.footer, 120) || null,
      logo: /^https?:\/\//.test(String(b.logo || '')) ? cleanStr(b.logo, 1000) : null
    };
  } catch (_) { return null; }
}


function applyBranding(cfg, b) {
  if (!b) return cfg;
  const out = { ...cfg };
  if (b.title && out.panelTitle === 'مركز الدعم الفني') out.panelTitle = b.title;
  if (b.color && String(out.panelColor).toLowerCase() === '#00ff5e') out.panelColor = b.color;
  if (b.footer && out.panelFooter === 'PromoBot · نظام التذاكر') out.panelFooter = b.footer;
  if (b.logo && !out.panelImage) out.panelImage = b.logo;
  return out;
}


// إعدادات لكل سيرفر: المفتاح cfg_<guildId>، مع ترحيل تلقائي من الصف العام القديم
const cfgCache = new Map(); // gid -> { at, cfg } كاش قصير لتسريع ضغطة فتح التذكرة
async function readConfig(guildId) {
  const gid = isId(guildId) ? String(guildId) : null;
  if (gid) {
    const hit = cfgCache.get(gid);
    if (hit && (Date.now() - hit.at) < 30000) {
      try { return JSON.parse(JSON.stringify(hit.cfg)); } catch (_) { return hit.cfg; }
    }
  }
  const fresh = await readConfigFresh(guildId);
  if (gid) cfgCache.set(gid, { at: Date.now(), cfg: fresh });
  return fresh;
}


async function readConfigFresh(guildId) {
  const gid = isId(guildId) ? String(guildId) : null;
  try {
    if (gid) {
      const per = toObj(await newDb('ticket_config').get(`cfg_${gid}`));
      if (per) {
        const cfg = sanitizeConfig(per);
        if (!cfg.guildId) cfg.guildId = gid;
        return applyBranding(cfg, await brandingFor(gid));
      }
      const legacy = toObj(await newDb('ticket_config').get('config'));
      if (legacy) {
        const cfg = sanitizeConfig(Object.assign({}, legacy, { guildId: gid }));
        return applyBranding(cfg, await brandingFor(gid));
      }
      return applyBranding(sanitizeConfig({ guildId: gid }), await brandingFor(gid));
    }
    const cfg = sanitizeConfig(toObj(await newDb('ticket_config').get('config')));
    return applyBranding(cfg, await brandingFor(cfg.guildId));
  } catch (e) { return sanitizeConfig({}); }
}


async function writeConfig(cfg) {
  const clean = sanitizeConfig(cfg);
  try { if (clean.guildId) cfgCache.delete(String(clean.guildId)); } catch (_) {}
  const key = clean.guildId ? `cfg_${clean.guildId}` : 'config';
  await newDb('ticket_config').set(key, clean);
  try {
    const rq = (cfg && cfg.types) || [], cq = clean.types || [];
    for (const r of rq) { const c = cq.find((z) => String(z.id) === String(r.id)); if (c && String(r.panelEmoji || '') !== String(c.panelEmoji || '')) console.error('[tickets] truncated-emoji ' + JSON.stringify({ want: String(r.panelEmoji || '').slice(0, 80), got: String(c.panelEmoji || '').slice(0, 80) })); }
  } catch (_) {}
  const back = sanitizeConfig(toObj(await newDb('ticket_config').get(key)));
  if (JSON.stringify(back) !== JSON.stringify(clean)) throw new Error('config_write_failed');
  return clean;

  try { if (typeof cfgCache !== 'undefined' && cfgCache && cfgCache.clear) cfgCache.clear(); } catch (_) {}}


// ترقيم لكل سيرفر على حدة، يبدأ من ١، مع قفل لكل سيرفر يمنع التكرار عند الفتح المتزامن
const numLocks = new Map();

function withGuildLock(gid, fn) {
  const key = String(gid);
  const prev = numLocks.get(key) || Promise.resolve();
  let release;
  const gate = new Promise((r) => { release = r; });
  numLocks.set(key, prev.then(() => gate).catch(() => {}));
  return prev.catch(() => {}).then(async () => {
    try { return await fn(); } finally { release(); }
  });
}

// ترحيل لمرة واحدة: ترقيم تذاكر السيرفر بالترتيب الزمني ١..N، مع حفظ الرقم القديم في oldNum
async function migrateGuildNumbers(gid, client) {
  const all = await listAll();
  const mine = all
    .filter((t) => t && !t.deleted && String(t.guildId) === String(gid))
    .sort((a, b) => (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0));
  let n = 0;
  for (const t of mine) {
    n++;
    if (Number(t.num) !== n) {
      if (!t.oldNum) t.oldNum = Number(t.num) || null;
      t.num = n;
      t.localNum = n;
      await saveTicket(t);
      // (أُزيل تغيير الاسم) اسم القناة يبقى كما أُنشئت — الرقم في قاعدة البيانات فقط
    }
  }
  return n;
}

async function nextNumber(gid, client) {
  const key = 'n_' + String(gid || 'global');
  return withGuildLock(String(gid || 'global'), async () => {
    const db = newDb('ticket_numbers');
    let cur = Number(await db.get(key)) || 0;
    if (!cur) {
      cur = await migrateGuildNumbers(String(gid || 'global'), client);
      await db.set(key, cur);
      if (cur) console.log('[tickets] numbering migrated guild=' + gid + ' count=' + cur);
    }
    const next = cur + 1;
    await db.set(key, next);
    const back = Number(await db.get(key)) || 0;
    if (back !== next) throw new Error('number_write_failed');
    return next;
  });
}


async function listAll() {
  const out = [];
  try {
    for (const r of (await newDb('tickets').all()) || []) {
      const key = String((r && r.ID) || '');
      if (!key.startsWith('ticket_')) continue;
      const t = toObj(r && r.data);
      if (t && t.id) out.push(t);
    }
  } catch (e) { /* ignore */ }
  return out;
}


async function getTicket(id) {
  if (!/^[a-z0-9]{4,40}$/i.test(String(id || ''))) return null;
  const t = toObj(await newDb('tickets').get('ticket_' + id));
  if (t && !Number(t.localNum)) t.localNum = Number(t.num) || 0;
  return t;
}


async function saveTicket(t) {
  if (!t || !t.id) throw new Error('bad_ticket');
  t.updatedAt = Date.now();
  await newDb('tickets').set('ticket_' + t.id, t);
  const back = await getTicket(t.id);
  if (!back || Number(back.updatedAt) !== Number(t.updatedAt)) throw new Error('ticket_write_failed');
  return back;
}


function newId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }


function addEvent(t, kind, byName, extra) {
  t.events = Array.isArray(t.events) ? t.events : [];
  t.events.push(Object.assign({ at: Date.now(), kind, by: byName || null }, extra || {}));
  if (t.events.length > 200) t.events = t.events.slice(-200);
}


function slug(name) {
  const s = String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return s.slice(0, 18) || 'user';
}


function pushMsg(t, side, authorId, authorName, body, extra) {
  t.transcript = Array.isArray(t.transcript) ? t.transcript : [];
  t.transcript.push(Object.assign({ at: Date.now(), side, authorId: String(authorId || ''), authorName: String(authorName || ''), body: String(body || '').slice(0, 4000) }, extra || {}));
  if (t.transcript.length > 400) t.transcript = t.transcript.slice(-400);
}


// ===== ديسكورد =====
async function resolveGuild(client, cfg, t) {
  const gid = (t && t.guildId) || cfg.guildId;
  if (!gid) return null;
  const cached = client.guilds.cache.get(gid);
  if (cached) return cached;
  return await client.guilds.fetch(gid).catch(() => null);
}


async function resolveCategory(guild, type, cfg) {
  const wantId = (type && type.categoryId) || cfg.categoryId;
  if (wantId) {
    const ch = guild.channels.cache.get(wantId);
    if (ch) return ch;
  }
  const name = 'PromoBot Tickets';
  const found = guild.channels.cache.find((c) => c.type === ChannelType.GuildCategory && c.name === name);
  if (found) return found;
  return await guild.channels.create({ name, type: ChannelType.GuildCategory }).catch(() => null);
}


function ticketEmbed(t, cfg) {
  const lines = [
    `**النوع:** ${t.typeName || t.typeId}`,
    `**صاحب التذكرة:** ${t.ownerName || ('<@' + t.ownerId + '>')}`,
    `**الأولوية:** ${PRIORITY_AR[t.priority] || t.priority}`,
    `**الحالة:** ${STATUS_AR[t.status] || t.status}`
  ];
  if (Array.isArray(t.tags) && t.tags.length) lines.push(`**الوسوم:** ${t.tags.join(' · ')}`);
  if (t.ownerPremium) lines.push(`**الباقة:** ${emoji('premium')} بريميوم`);
  const e = new EmbedBuilder()
    .setTitle(`تذكرة #${t.localNum || t.num} — ${t.title}`)
    .setColor(PRIORITY_COLOR[t.priority] || 0x00ff5e)
    .setDescription((String(t.desc || '').trim() || '—').slice(0, 3500))
    .addFields({ name: 'التفاصيل', value: lines.join('\n').slice(0, 1000) });
  const qs = (t.answers || []).map((a) => `**${a.q}**\n${a.a || '—'}`).join('\n\n');
  if (qs) e.addFields({ name: 'أجوبة الأسئلة', value: qs.slice(0, 1000) });
  e.setFooter({ text: `PromoBot · #${t.localNum || t.num}` + (t.ownerSignature ? ` · ${t.ownerSignature}` : '') });
  return e;
}


// أزرار/قائمة رسالة التحكم داخل التذكرة:
// قائمة منسدلة (استلام / إلغاء استلام / إضافة عضو / إزالة عضو) + زر الإغلاق أو إعادة الفتح
function ticketButtons(t) {
  const rows = [];
  const closed = t.status === 'closed';
  if (!closed) {
    const claimed = !!t.claimedBy;
    const menu = new StringSelectMenuBuilder()
      .setCustomId(('tktm_' + t.id).slice(0, 100))
      .setPlaceholder('إجراءات التذكرة')
      .setMinValues(1)
      .setMaxValues(1);
    const opts = [];
    if (!claimed) opts.push({ label: 'استلام', value: 'claim', emoji: '🙋', description: 'خذ التذكرة على مسؤوليتك' });
    if (claimed) opts.push({ label: 'إلغاء استلام', value: 'unclaim', emoji: '↩️', description: 'رجّع التذكرة للفريق' });
    opts.push({ label: 'إضافة عضو', value: 'add', emoji: '➕', description: 'أضف عضواً للتذكرة' });
    opts.push({ label: 'إزالة عضو', value: 'rm', emoji: '➖', description: 'أزل عضواً من التذكرة' });
    opts.push({ label: 'ملاحظة', value: 'note', emoji: '📝', description: 'ملاحظة داخلية للفريق فقط' });
    menu.addOptions(opts.slice(0, 25));
    rows.push(new ActionRowBuilder().addComponents(menu));
    rows.push(new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId(('tkt_closem_' + t.id).slice(0, 100)).setLabel('إغلاق').setEmoji('🔒').setStyle(ButtonStyle.Danger)
    ));
  } else {
    rows.push(new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId(('tkt_closed_' + t.id).slice(0, 100)).setLabel('مغلقة').setEmoji('🔒').setStyle(ButtonStyle.Secondary).setDisabled(true),
      new ButtonBuilder().setCustomId(('tkt_reopen_' + t.id).slice(0, 100)).setLabel('إعادة فتح').setEmoji('🔓').setStyle(ButtonStyle.Success)
    ));
  }
  return rows;
}


function channelName(t, cfg, staffOverride) {
  const pattern = (cfg && cfg.namePattern) || 'ticket-{number}-{user}';
  const rawStaff = staffOverride != null ? String(staffOverride || '') : (t.claimedBy ? String(t.claimedBy.name || '') : '');
  const staffName = rawStaff ? slug(rawStaff) : '';
  const out = String(pattern)
    .replace(/\{number\}/g, String(t.localNum || t.num))
    .replace(/\{user\}/g, slug(t.ownerName))
    .replace(/\{type\}/g, slug(t.typeName))
    .replace(/\{staff\}/g, staffName)
    .replace(/[^\w\-{}.]/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '');
  return (out || ('ticket-' + (t.localNum || t.num))).slice(0, 100);
}


// يعيد تسمية القناة حسب النمط (فقط لو النمط فيه {staff})
async function applyChannelName(client, t, cfg) {
  // [مُعطَّل] تغيير اسم القناة موقوف بقرار المستخدم — الاسم يبقى ticket-<رقم> دائماً
  return null;
}


async function memberOf(guild, id) {
  if (!guild || !isId(id)) return null;
  return guild.members.cache.get(String(id)) || await guild.members.fetch(String(id)).catch(() => null);
}


async function createChannel(client, t, cfg) {
  const guild = await resolveGuild(client, cfg, t);
  if (!guild) throw new Error('guild_not_found');
  const type = (cfg.types || []).find((x) => x.id === t.typeId) || null;
  const category = await resolveCategory(guild, type, cfg);
  const staffRoleId = (type && type.staffRoleId) || cfg.staffRoleId;
  const me = guild.members.me || (await guild.members.fetchMe().catch(() => null));
  const channel = await guild.channels.create({
    name: channelName(t, cfg).slice(0, 90),
    type: ChannelType.GuildText,
    parent: category ? category.id : undefined,
    topic: TICKET_TOPIC + t.id
  });
  const allow = [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory, PermissionFlagsBits.AttachFiles];
  const overwrites = [{ id: guild.roles.everyone.id, type: 0, deny: [PermissionFlagsBits.ViewChannel] }];
  if (me) overwrites.push({ id: me.id, type: 1, allow: allow.concat([PermissionFlagsBits.ManageChannels, PermissionFlagsBits.ManageMessages]) });
  const owner = await memberOf(guild, t.ownerId);
  if (owner) overwrites.push({ id: owner.id, type: 1, allow });
  const roleIds = (type && Array.isArray(type.staffRoleIds) && type.staffRoleIds.length)
    ? type.staffRoleIds.slice(0, 20)
    : (staffRoleId ? [staffRoleId] : []);
  for (const rid of roleIds) {
    const role = guild.roles.cache.get(rid) || await guild.roles.fetch(rid).catch(() => null);
    if (role) overwrites.push({ id: role.id, type: 0, allow: allow.concat([PermissionFlagsBits.ManageMessages]) });
  }
  await channel.permissionOverwrites.set(overwrites).catch((e) => console.error('[tickets] perms:', e.message));
  return channel;
}


async function postTicketCard(channel, t, cfg) {
  // منشن واحد للعضو + منشن رتب فريق الدعم عند فتح التذكرة
  const type = (cfg.types || []).find((x) => x.id === t.typeId) || null;
  const roleIds = (type && Array.isArray(type.staffRoleIds) && type.staffRoleIds.length)
    ? type.staffRoleIds.slice(0, 3)
    : [((type && type.staffRoleId) || t.staffRoleId || cfg.staffRoleId)].filter(Boolean);
  const staffPing = roleIds.map((r) => `<@&${r}>`).join(' ');
  const sent = await channel.send({
    content: `<@${t.ownerId}>${staffPing ? ` · ${staffPing}` : ''}`.slice(0, 1900),
    embeds: [ticketEmbed(t, cfg)],
    components: ticketButtons(t)
  }).catch(() => null);
  if (sent && sent.id) { t.cardMessageId = sent.id; await saveTicket(t).catch(() => {}); }
  return sent;
}


// نص خطأ للمستخدم: بدون أكواد داخلية
function errText(e) {
  const m = String((e && e.message) || '');
  if (m.includes('no_staff_role')) return 'ما عندك صلاحية إغلاق التذاكر.';
  if (m.includes('already_claimed')) return 'التذكرة مستلمة من قبل.';
  if (m.includes('already_closed')) return 'التذكرة مغلقة أصلاً.';
  if (m.includes('not_closed')) return 'التذكرة مو مغلقة.';
  if (m.includes('member_not_found')) return 'ما لقيت هذا العضو في السيرفر.';
  if (m.includes('ticket_not_found')) return 'التذكرة غير موجودة.';
  if (m.includes('cannot_remove_owner')) return 'ما ينفع تشيل صاحب التذكرة.';
  return 'تعذّر تنفيذ العملية، جرّب مرة ثانية.';
}


// ===== التقييم بالخاص (زي لوسيفر) =====
// العضو يقيّم من رسالة خاصة بعد الإغلاق، والقناة تستقبل النتيجة فقط.
function starBar(stars) {
  const n = Math.max(0, Math.min(5, Math.trunc(Number(stars) || 0)));
  return '⭐'.repeat(n) + '☆'.repeat(5 - n);
}

function starStyle(i) {
  if (i <= 2) return ButtonStyle.Danger;
  if (i === 3) return ButtonStyle.Secondary;
  return ButtonStyle.Success;
}

function ratingDmComponents(t, selected) {
  const row = new ActionRowBuilder();
  const sel = Math.trunc(Number(selected) || 0);
  for (let i = 1; i <= 5; i++) {
    const b = new ButtonBuilder()
      .setCustomId(('tkrt_' + i + '_' + t.id).slice(0, 100))
      .setLabel(sel === i ? (String(i) + ' ✓') : String(i))
      .setEmoji(emoji('star'))
      .setStyle(starStyle(i));
    if (sel) b.setDisabled(true);
    row.addComponents(b);
  }
  return [row];
}

function ratingDmEmbed(t, stars, guildName) {
  const n = Math.max(0, Math.min(5, Math.trunc(Number(stars) || 0)));
  return new EmbedBuilder()
    .setColor(n ? (n >= 4 ? 0x00ff5e : (n === 3 ? 0xffd35c : 0xff5d5d)) : 0x00ff5e)
    .setTitle('⭐ شكرًا على تقييمك')
    .setDescription(`**${n ? n + '/5' : '—/5'}**\n${starBar(n)}\nرأيك يساعدنا على تحسين الدعم`)
    .setFooter({ text: `${guildName || 'PromoBot'} · تقييمات التذاكر` });
}

// رسالة قناة التقييمات: سجل فقط، بدون أزرار
function ratingsEmbed(t, guildName) {
  const n = Math.max(0, Math.min(5, Math.trunc(Number(t.rating && t.rating.stars) || 0)));
  const comment = String((t.rating && t.rating.comment) || '').trim();
  const staff = t.claimedBy || t.assignedTo || null;
  return new EmbedBuilder()
    .setColor(0x00ff5e)
    .setTitle(`⭐ تقييم جديد · تذكرة #${t.localNum || t.num}`)
    .setDescription(`${starBar(n)}\n${comment ? '> ' + comment.slice(0, 900) : '> دون تعليق'}`)
    .addFields(
      { name: 'التقييم', value: `${n}/5` },
      { name: 'العضو', value: `<@${t.ownerId}>` },
      { name: 'المسؤول', value: staff && staff.id ? `<@${staff.id}>` : 'لم يُستلم' }
    )
    .setFooter({ text: `${guildName || 'PromoBot'} · تقييمات التذاكر` })
    .setTimestamp();
}

// ===== أرشيف التذاكر: إمبد واحد لكل تذكرة في قناة الأرشيف =====
// الحقول المطلوبة: اسم المستلم، اسم التذكرة، تقييم العضو، سبب التقييم، رابط الأرشيف
function archiveRatingText(t) {
  const n = Math.max(0, Math.min(5, Math.trunc(Number(t && t.rating && t.rating.stars) || 0)));
  if (n) return `${starBar(n)}  ·  ${n}/5`;
  const st = String((t && t.ratingState) || '');
  if (st === 'skipped') return 'لم يقيّم العضو — تخطّى التقييم';
  if (st === 'dm_failed') return 'لم يُقيَّم — تعذّر إرسال طلب التقييم في الخاص';
  if (st === 'off') return 'لم يُقيَّم — طلب التقييم غير مفعّل في هذا السيرفر';
  return 'بانتظار تقييم العضو';
}

function archiveReasonText(t) {
  const c = String((t && t.rating && t.rating.comment) || '').trim();
  if (c) return c.slice(0, 900);
  const st = String((t && t.ratingState) || '');
  if (Number(t && t.rating && t.rating.stars)) return 'لا يوجد سبب مذكور';
  if (st === 'skipped') return 'لا يوجد — تخطّى العضو كتابة السبب';
  if (st === 'dm_failed') return 'لا يوجد — لم يُطلب التقييم';
  if (st === 'off') return 'لا يوجد — التقييم غير مفعّل';
  return 'لا يوجد — بانتظار التقييم';
}

function archiveEmbed(t, guildName, link) {
  const n = Math.max(0, Math.min(5, Math.trunc(Number(t && t.rating && t.rating.stars) || 0)));
  const staff = t.claimedBy || t.assignedTo || null;
  const num = t.localNum || t.num;
  return new EmbedBuilder()
    .setColor(n ? (n >= 4 ? 0x00ff5e : (n === 3 ? 0xffd35c : 0xff5d5d)) : 0x00ff5e)
    .setTitle(`📦 أرشيف تذكرة #${num}`.slice(0, 250))
    .addFields(
      { name: 'اسم المستلم', value: staff && staff.id ? `<@${staff.id}>` : 'لم تُستلم', inline: true },
      { name: 'اسم التذكرة', value: (`#${num} — ${String(t.title || '—')}`).slice(0, 200), inline: true },
      { name: 'تقييم العضو', value: archiveRatingText(t), inline: false },
      { name: 'سبب التقييم', value: archiveReasonText(t), inline: false },
      { name: 'أرشيف التذكرة', value: link ? `[📄 تحميل ملف الأرشيف](${String(link).slice(0, 300)})` : 'الملف مرفق بهذه الرسالة', inline: false }
    )
    .setFooter({ text: `${guildName || 'PromoBot'} · أرشيف التذاكر` })
    .setTimestamp();
}

// يحدّث إمبد الأرشيف في مكانه بعد وصول التقييم أو السبب أو عند تعذّره
async function syncArchive(client, t) {
  try {
    if (!client || !t || !isId(t.archiveChannelId) || !isId(t.archiveMessageId)) return false;
    const ch = await client.channels.fetch(String(t.archiveChannelId)).catch(() => null);
    if (!ch || !ch.isTextBased()) return false;
    const msg = await ch.messages.fetch(String(t.archiveMessageId)).catch(() => null);
    if (!msg) return false;
    const gName = (ch.guild && ch.guild.name) || '';
    const att = (msg.attachments && msg.attachments.first) ? msg.attachments.first() : null;
    const link = t.archiveUrl || (att ? String(att.url) : null);
    await msg.edit({ embeds: [archiveEmbed(t, gName, link)] }).catch(() => null);
    return true;
  } catch (e) { console.error('[tickets] archive sync:', e && e.message); return false; }
}

// ينشر/يعدّل سجل التقييم في قناة التقييمات (أو قناة اللوق لو ما فيه قناة تقييمات)
async function postRatingLog(client, t, cfg) {
  const chId = (cfg && cfg.ratingsChannelId) || (cfg && cfg.logChannelId);
  if (!chId || !client) return null;
  const ch = await client.channels.fetch(chId).catch(() => null);
  if (!ch || !ch.isTextBased()) return null;
  const guild = ch.guild || client.guilds.cache.get(String(t.guildId)) || null;
  const payload = { embeds: [ratingsEmbed(t, guild ? guild.name : '')] };
  if (t.ratingMessageId && String(t.ratingChannelId || chId) === String(ch.id)) {
    const old = await ch.messages.fetch(String(t.ratingMessageId)).catch(() => null);
    if (old) { await old.edit(payload).catch(() => null); return t.ratingMessageId; }
  }
  const sent = await ch.send(payload).catch((e) => { console.error('[tickets] rating log:', e.message); return null; });
  if (sent && sent.id) {
    t.ratingMessageId = sent.id;
    t.ratingChannelId = ch.id;
    await saveTicket(t).catch(() => {});
    return sent.id;
  }
  return null;
}

// ملاحظة فشل الخاص: قناة اللوق + علم على التذكرة (تظهر في صفحة التقييمات)
async function noteRatingFailure(client, cfg, t, reason) {
  const code = String(reason || 'dm_failed').slice(0, 60);
  t.ratingDmFailed = { reason: code, at: Date.now() };
  if (!(t.rating && Number(t.rating.stars))) t.ratingState = 'dm_failed';
  await saveTicket(t).catch(() => {});
  await syncArchive(client, t).catch(() => {});
  const why = code === 'dm_closed' ? 'الخاص مغلق أو الرسائل محجوبة' : (code === 'user_not_found' ? 'تعذّر الوصول للعضو' : 'تعذّر إرسال الرسالة الخاصة');
  await sendLog(client, cfg, {
    embeds: [new EmbedBuilder().setColor(0x97a2bd)
      .setTitle(`تعذّر إرسال التقييم بالخاص · تذكرة #${t.localNum || t.num}`)
      .setDescription(`**العضو:** <@${t.ownerId}>\n**السبب:** ${why}\nلم يُطلب التقييم في قناة التذكرة (بقرار الإدارة).`)
      .setTimestamp()]
  });
  return null;
}

// يرسل للعضو في الخاص: سجل التذكرة (نفس ملف الأرشيف) + بطاقة التقييم
async function sendRatingDm(client, t, cfg, html) {
  if (!client) return false;
  if (cfg && cfg.ratingDmOn === false) return false;
  const guild = client.guilds.cache.get(String(t.guildId)) || await client.guilds.fetch(String(t.guildId)).catch(() => null);
  const gName = guild ? guild.name : 'PromoBot';
  const user = await client.users.fetch(String(t.ownerId)).catch(() => null);
  if (!user) { await noteRatingFailure(client, cfg, t, 'user_not_found'); return false; }
  const file = new AttachmentBuilder(Buffer.from(String(html || ''), 'utf8'), { name: `ticket-${t.localNum || t.num}.html` });
  try {
    const dm = await user.send({
      content: 'شكرًا لتواصلك مع الدعم. سجل تذكرتك مرفق، وتقييمك يساعدنا على تطوير الخدمة.'.slice(0, 1900),
      embeds: [ratingDmEmbed(t, 0, gName)],
      components: ratingDmComponents(t, 0),
      files: [file]
    });
    t.ratingState = 'pending';
    t.ratingDm = { at: Date.now(), messageId: dm.id, channelId: dm.channelId };
    await saveTicket(t).catch(() => {});
    return true;
  } catch (e) {
    const code = (e && (e.code === 50007 || /cannot send messages to this user/i.test(String(e.message || '')))) ? 'dm_closed' : 'dm_failed';
    await noteRatingFailure(client, cfg, t, code);
    return false;
  }
}

// بعد اختيار النجوم: نطلب السبب (اختياري) — مودال أو تخطي، كله داخل الخاص
async function askRatingReason(user, t) {
  try {
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId(('tkrm_' + t.id).slice(0, 100)).setLabel('اكتب السبب').setEmoji('✍️').setStyle(ButtonStyle.Primary),
      new ButtonBuilder().setCustomId(('tkrs_' + t.id).slice(0, 100)).setLabel('تخطي').setEmoji('⏭️').setStyle(ButtonStyle.Secondary)
    );
    await user.send({
      embeds: [new EmbedBuilder().setColor(0x00ff5e).setDescription('تبي تضيف سبباً لتقييمك؟ اكتبه أو اضغط «تخطي».')],
      components: [row]
    });
    return true;
  } catch (_) { return false; }
}


async function sendLog(client, cfg, payload) {
  if (!cfg.logChannelId) return;
  try {
    const ch = await client.channels.fetch(cfg.logChannelId).catch(() => null);
    if (ch && ch.isTextBased()) await ch.send(payload).catch(() => {});
  } catch (_) {}
}


function hexToInt(hex) {
  const m = /^#?([0-9a-fA-F]{6})$/.exec(String(hex || ''));
  return m ? parseInt(m[1], 16) : 0x00ff5e;
}


// في نص الإمبد لازم <:name:id> — كتابة name:id تطلع نص حرفي
try { console.log('[tickets] build=stamp-e2'); } catch (_) {}
let EMOJI_GUILD = null;
function emojiCacheFind(name) {
  try {
    if (!EMOJI_GUILD || !EMOJI_GUILD.emojis || !EMOJI_GUILD.emojis.cache) return null;
    const nm = String(name || '').replace(/^:+/, '').replace(/:+$/, '');
    return EMOJI_GUILD.emojis.cache.find((e) => e && e.name === nm) || null;
  } catch (_) { return null; }
}
function emojiCacheById(id) {
  try {
    if (!EMOJI_GUILD || !EMOJI_GUILD.emojis || !EMOJI_GUILD.emojis.cache) return null;
    return EMOJI_GUILD.emojis.cache.get(String(id)) || null;
  } catch (_) { return null; }
}
function emojiIdOk(id) {
  try {
    if (!EMOJI_GUILD || !EMOJI_GUILD.emojis || !EMOJI_GUILD.emojis.cache) return true;
    return !!EMOJI_GUILD.emojis.cache.get(String(id));
  } catch (_) { return true; }
}
function emojiText(v) {
  const s = String(v == null ? '' : v).trim().replace(/^:+/, '').replace(/:+$/, '');
  const m1 = /^<a?:([A-Za-z0-9_]+):([0-9]{5,25})>$/.exec(s);
  if (m1) { const e = emojiCacheById(m1[2]); if (e) return '<:' + e.name + ':' + e.id + '>'; const e2 = emojiCacheFind(m1[1]); return e2 ? '<:' + e2.name + ':' + e2.id + '>' : ''; }
  const m2 = /^([A-Za-z0-9_]+):([0-9]{5,25})$/.exec(s);
  if (m2) { const e = emojiCacheById(m2[2]); if (e) return '<:' + e.name + ':' + e.id + '>'; const e2 = emojiCacheFind(m2[1]); return e2 ? '<:' + e2.name + ':' + e2.id + '>' : ''; }
  if (/^[A-Za-z0-9_]+$/.test(s)) {
    const e = emojiCacheFind(s);
    if (e) return '<:' + e.name + ':' + e.id + '>';
    return '';
  }
  return s;
}
function buildPanel(cfg) {
  const enabledTypes = (cfg.types || [])
    .filter((x) => x && x.enabled !== false)
    .sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
  const types = enabledTypes.slice(0, 25);
  const label = (x) => (x.panelLabel || x.name || '').slice(0, 80);
  const payload = { components: [] };
  const body = cfg.panelDesc || '';
  if (cfg.panelStyle === 'plain') {
    payload.content = [`**${cfg.panelTitle || 'مركز الدعم الفني'}**`, body].filter(Boolean).join('\n').slice(0, 1900);
  } else {
    const colorInt = cfg.identityColor != null ? cfg.identityColor : hexToInt(cfg.panelColor);
    const embed = new EmbedBuilder().setColor(colorInt).setTitle((cfg.panelTitle || 'مركز الدعم الفني').slice(0, 250));
    if (body) embed.setDescription(body.slice(0, 3500));
    if (types.length) {
      const fieldValue = types.map((x) => `${x.panelEmoji ? emojiText(x.panelEmoji) + ' ' : ''}**${label(x)}**${x.panelDesc ? ' — ' + x.panelDesc : (x.questions && x.questions.length ? ` — ${x.questions.length} أسئلة` : '')}`).join('\n').slice(0, 1000);
      try { console.log('[tickets] embed-field ' + JSON.stringify({ v: String(fieldValue).slice(0, 140), first: String(types[0] && types[0].panelEmoji || '').slice(0, 40) })); } catch (_) {}
      embed.addFields({ name: 'الأقسام', value: fieldValue });
    }
    if (cfg.identityImage) embed.setImage(cfg.identityImage);
    else if (cfg.panelImage) embed.setImage(cfg.panelImage);
    if (cfg.panelThumb) embed.setThumbnail(cfg.panelThumb);
    const footerText = cfg.identityFooter || cfg.panelFooter;
    if (footerText) embed.setFooter({ text: footerText });
    payload.embeds = [embed];
  }
  // أكثر من ٢٥ نوعاً ما ينفع بالأزرار — نستخدم القائمة
  const useSelect = cfg.panelMode === 'select' || enabledTypes.length > 25;
  if (useSelect && types.length) {
    const menu = new StringSelectMenuBuilder()
      .setCustomId('tkselect')
      .setPlaceholder('اختر نوع التذكرة')
      .addOptions(types.slice(0, 25).map((x) => {
        const opt = { label: label(x).slice(0, 100), value: x.id };
        if (x.panelDesc) opt.description = x.panelDesc.slice(0, 100);
        const em = emojiShape(x.panelEmoji);
        if (em) { try { opt.emoji = em; } catch (_) {} }
        return opt;
      }));
    payload.components.push(new ActionRowBuilder().addComponents(menu));
  } else {
    const buttons = types.map((x) => {
      const STYLES = { primary: ButtonStyle.Primary, secondary: ButtonStyle.Secondary, success: ButtonStyle.Success, danger: ButtonStyle.Danger };
      const st = STYLES[String(x.panelStyle || '').toLowerCase()] || ButtonStyle.Success;
      const b = new ButtonBuilder().setCustomId(`tkopen_${x.id}`).setLabel(label(x).slice(0, 80)).setStyle(st);
      const em2 = emojiShape(x.panelEmoji);
      if (em2) { try { b.setEmoji(em2); } catch (_) {} }
      return b;
    });
    for (let i = 0; i < buttons.length; i += 5) payload.components.push(new ActionRowBuilder().addComponents(buttons.slice(i, i + 5)));
  }
  return payload;
}


// ديسكورد يرفض "name:id" الخام في خيار القائمة؛ يحتاج <:name:id> أو إيموجي يونيكود
function emojiShape(v) {
  let s = String(v == null ? '' : v).trim();
  if (!s) return null;
  s = s.replace(/^:+/, '').replace(/:+$/, '');
  const m1 = /^<a?:([A-Za-z0-9_]+):([0-9]{5,25})>$/.exec(s);
  if (m1) { const e = emojiCacheById(m1[2]); if (e) return { name: e.name, id: e.id }; const e2 = emojiCacheFind(m1[1]); return e2 ? { name: e2.name, id: e2.id } : (emojiIdOk(m1[2]) ? { name: m1[1], id: m1[2] } : null); }
  const m2 = /^([A-Za-z0-9_]+):([0-9]{5,25})$/.exec(s);
  if (m2) { const e = emojiCacheById(m2[2]); if (e) return { name: e.name, id: e.id }; const e2 = emojiCacheFind(m2[1]); return e2 ? { name: e2.name, id: e2.id } : (emojiIdOk(m2[2]) ? { name: m2[1], id: m2[2] } : null); }
  if (/^[0-9]{5,25}$/.test(s)) return null;
  if (/^[A-Za-z0-9_]+$/.test(s)) { const e = emojiCacheFind(s); return e ? { name: e.name, id: e.id } : null; }
  return s;
}

async function publishPanel(client, cfg, channelId) {
  const gid = cfg.guildId;
  const channel = await client.channels.fetch(channelId || cfg.panelChannelId).catch(() => null);
  if (!channel || !channel.isTextBased()) throw new Error('panel_channel_not_found');
  EMOJI_GUILD = channel.guild || null;
  let payload = buildPanel(cfg);
  const prevId = cfg.panelMessageId || null;
  let prevMsg = null;
  if (prevId) prevMsg = await channel.messages.fetch(prevId).catch(() => null);
  let msg = null;
  try { msg = await channel.send(payload); }
  catch (e) {
    // إيموجي مرفوض؟ ننشر بدون إيموجي بدل ما نفشل، ونقولها في الإيصال
    try { console.error('[tickets] publish raw: ' + String((e && e.message) || e).slice(0, 300)); } catch (_) {}
    const stripped = JSON.parse(JSON.stringify(payload, (k, v) => (k === 'emoji' ? undefined : v)));
    msg = await channel.send(stripped);
    payload = stripped;
  }
  await writeConfig(Object.assign({}, cfg, { panelChannelId: channel.id, panelMessageId: msg.id, guildId: gid || (channel.guild ? channel.guild.id : null) }));
  // حذف اللوحة السابقة فقط إذا كانت من نشر البوت نفسه، والتأكد بالقراءة
  let prevDeleted = null, prevSkip = null;
  if (prevMsg && String(prevMsg.id) !== String(msg.id)) {
    const mine = client.user && prevMsg.author && String(prevMsg.author.id) === String(client.user.id);
    if (!mine) prevSkip = 'ليست رسالة البوت — ما حذفتها';
    else {
      const del = await prevMsg.delete().then(() => true).catch(() => false);
      const still = await channel.messages.fetch(prevMsg.id).then(() => true).catch(() => false);
      prevDeleted = del && !still;
      if (!prevDeleted) prevSkip = 'ما قدرت أحذف اللوحة القديمة';
    }
  }
  const readNew = await channel.messages.fetch(msg.id).then((m) => !!m).catch(() => false);
  return { channelId: channel.id, messageId: msg.id, prevId, prevDeleted, prevSkip, readNew };
}


// اللوحة تبقى دائمًا: نتأكد أن رسالة اللوحة موجودة وفيها قائمتها/أزرارها
async function ensurePanel(client, cfg, reason) {
  try {
    if (!cfg || !isId(cfg.panelChannelId)) return { skipped: 'no_panel' };
    const channel = await client.channels.fetch(String(cfg.panelChannelId)).catch(() => null);
    if (!channel || !channel.isTextBased()) return { skipped: 'no_channel' };
    EMOJI_GUILD = channel.guild || EMOJI_GUILD;
    const payload = buildPanel(cfg);
    const wantRows = (payload.components || []).length;
    if (!wantRows) return { skipped: 'no_types' };
    const pid = cfg.panelMessageId ? String(cfg.panelMessageId) : '';
    const msg = pid ? await channel.messages.fetch(pid).catch(() => null) : null;
    if (msg) {
      const have = (msg.components || []).length;
      if (have !== wantRows) {
        await msg.edit({ components: payload.components }).catch(() => null);
        const back = await channel.messages.fetch(msg.id).catch(() => null);
        const now = back ? (back.components || []).length : 0;
        try { console.log('[tickets] panel reassert reason=' + reason + ' rows ' + have + '→' + now); } catch (_) {}
        return { messageId: msg.id, before: have, after: now };
      }
      return { messageId: msg.id, ok: true };
    }
    const sent = await channel.send(payload).catch(() => null);
    if (sent) {
      await writeConfig(Object.assign({}, cfg, { panelChannelId: channel.id, panelMessageId: sent.id }));
      try { console.log('[tickets] panel repost reason=' + reason); } catch (_) {}
      return { messageId: sent.id, reposted: true };
    }
    return { failed: true };
  } catch (e) { try { console.error('[tickets] ensurePanel:', e && e.message); } catch (_) {} return { error: String(e && e.message) }; }
}

// ===== سجل التذكرة (HTML) — بتصميم يشبه ديسكورد، ملف واحد بدون أي طلب خارجي =====
function buildTranscriptHtml(t, opts) {
  const forMember = !!(opts && opts.member);
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = t.localNum || t.num || 0;
  const chName = 'ticket-' + num;
  const when = (ms) => {
    const n = Number(ms) || 0;
    if (!n) return '—';
    const d = new Date(n);
    const pad = (x) => String(x).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  };
  const clock = (ms) => {
    const d = new Date(Number(ms) || 0);
    const pad = (x) => String(x).padStart(2, '0');
    return pad(d.getHours()) + ':' + pad(d.getMinutes());
  };
  const fullWhen = (ms) => {
    const n = Number(ms) || 0;
    if (!n) return '—';
    const d = new Date(n);
    const pad = (x) => String(x).padStart(2, '0');
    return d.getFullYear() + '/' + pad(d.getMonth() + 1) + '/' + pad(d.getDate()) + ' · ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  };
  const statusAr = t.status === 'closed' ? 'مغلقة' : (t.claimedBy ? 'قيد المعالجة' : 'مفتوحة');
  const prioAr = { low: 'منخفضة', normal: 'عادية', high: 'مهمة', urgent: 'عاجلة' }[t.priority] || t.priority || '—';
  const palette = ['#5865f2', '#eb459e', '#57f287', '#fee75c', '#ed4245', '#00b0f4', '#f47fff', '#faa61a'];
  const colorOf = (id) => {
    const s = String(id || '0');
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100000;
    return palette[h % palette.length];
  };
  const initial = (name) => {
    const s = String(name || '?').trim();
    return s ? s.slice(0, 1).toUpperCase() : '?';
  };
  const sideClass = (m) => (m.side === 'staff' ? 'staff' : (m.side === 'user' || m.side === 'discord' ? 'user' : (m.side === 'note' ? 'note' : 'sys')));
  const roleName = (m) => (m.side === 'staff' ? 'فريق الدعم' : (m.side === 'user' ? 'العضو' : (m.side === 'discord' ? 'ديسكورد' : '')));

  const list = (t.transcript || []).filter((m) => {
    if (!m) return false;
    if (!forMember) return true;
    if (m.side === 'note') return false;
    if (m.side === 'system' && String(m.body || '').indexOf('أُغلقت التذكرة') === 0) return false;
    return true;
  });

  let rows = '';
  let lastId = null;
  let lastAt = 0;
  for (const m of list) {
    const at = Number(m.at) || 0;
    const same = lastId && String(m.authorId || m.authorName) === String(lastId) && (at - lastAt) < 7 * 60 * 1000 && m.side !== 'system' && m.side !== 'note';
    lastId = (m.side === 'system' || m.side === 'note') ? null : String(m.authorId || m.authorName);
    lastAt = at;
    const body = esc(m.body).replace(/\n/g, '<br>');
    if (m.side === 'system') {
      rows += '<div class="sys"><span class="sysdot"></span><span>' + body + '</span><span class="systime">' + clock(at) + '</span></div>';
      continue;
    }
    if (m.side === 'note') {
      rows += '<div class="msg note"><div class="av" style="background:#faa61a">!</div><div class="body"><div class="line"><span class="name" style="color:#faa61a">' + esc(m.authorName) + '</span><span class="chip">ملاحظة داخلية</span><span class="time">' + clock(at) + '</span></div><div class="txt">' + body + '</div></div></div>';
      continue;
    }
    if (same) {
      rows += '<div class="msg grp"><div class="body grp"><div class="txt">' + body + '</div></div></div>';
      continue;
    }
    rows += '<div class="msg ' + sideClass(m) + '"><div class="av" style="background:' + colorOf(m.authorId) + '">' + esc(initial(m.authorName)) + '</div><div class="body"><div class="line"><span class="name ' + sideClass(m) + '">' + esc(m.authorName) + '</span>' + (m.side === 'staff' ? '<span class="chip staff">فريق</span>' : '') + '<span class="time">' + clock(at) + '</span></div><div class="txt">' + body + '</div></div></div>';
  }

  if (t.status === 'closed') {
    rows += forMember
      ? '<div class="sys close"><span class="sysdot"></span><span>تم إغلاق التذكرة</span><span class="systime">' + clock(t.closedAt) + '</span></div>'
      : '<div class="sys close"><span class="sysdot"></span><span>تم إغلاق التذكرة' + (t.closedBy && t.closedBy.name ? ' بواسطة ' + esc(t.closedBy.name) : '') + (t.closeReason ? ' — السبب: ' + esc(t.closeReason) : '') + '</span><span class="systime">' + clock(t.closedAt) + '</span></div>';
  }

  const answers = (t.answers || []).filter((a) => a && a.q).map((a) => '<div class="fld"><div class="fn">' + esc(a.q) + '</div><div class="fv">' + esc(a.a || '—') + '</div></div>').join('');
  const embed = '<div class="embed" style="border-color:#00ff5e"><div class="etitle">تذكرة #' + esc(num) + ' — ' + esc(t.title) + '</div>'
    + '<div class="edesc">' + esc(String(t.desc || '—')).replace(/\n/g, '<br>') + '</div>'
    + '<div class="fields"><div class="fld"><div class="fn">النوع</div><div class="fv">' + esc(t.typeName || t.typeId || '—') + '</div></div>'
    + '<div class="fld"><div class="fn">صاحب التذكرة</div><div class="fv">' + esc(t.ownerName) + '</div></div>'
    + '<div class="fld"><div class="fn">الأولوية</div><div class="fv">' + esc(prioAr) + '</div></div>'
    + '<div class="fld"><div class="fn">الحالة</div><div class="fv">' + esc(statusAr) + '</div></div>'
    + answers + '</div>'
    + '<div class="efoot">PromoBot · #' + esc(num) + '</div></div>';

  const controls = '<div class="panel"><div class="select"><span>إجراءات التذكرة</span><span class="caret">▾</span></div>'
    + '<div class="btns"><span class="btn danger">🔒 إغلاق</span></div></div>';

  const summary = '<div class="sum">'
    + '<div class="scard"><b>#' + esc(num) + '</b><span>رقم التذكرة</span></div>'
    + '<div class="scard"><b>' + esc(t.typeName || t.typeId || '—') + '</b><span>النوع</span></div>'
    + '<div class="scard"><b>' + esc(t.ownerName || '—') + '</b><span>صاحب التذكرة</span></div>'
    + '<div class="scard"><b>' + esc((t.claimedBy && t.claimedBy.name) || 'لم تُستلم') + '</b><span>المسؤول</span></div>'
    + '<div class="scard"><b>' + esc(fullWhen(t.createdAt)) + '</b><span>وقت الفتح</span></div>'
    + '<div class="scard"><b>' + esc(t.status === 'closed' ? fullWhen(t.closedAt) : '—') + '</b><span>وقت الإغلاق</span></div>'
    + (forMember ? '' : '<div class="scard wide"><b>' + esc(t.closeReason || 'بدون سبب') + '</b><span>سبب الإغلاق (للإدارة)</span></div>')
    + '</div>';

  const count = list.length;

  return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
+ '<title>تذكرة #' + esc(num) + ' — ' + esc(t.title) + '</title><style>'
    + '*{box-sizing:border-box}'
    + 'html{max-width:100%}'
    + 'body{margin:0;max-width:100%;overflow-x:hidden;background:#313338;color:#dbdee1;font:15px/1.55 "Segoe UI",system-ui,-apple-system,"Noto Sans Arabic",Tahoma,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;-webkit-text-size-adjust:100%;text-size-adjust:100%}'
    + '.app{display:flex;min-height:100vh;align-items:stretch;min-width:0}'
    + '.side{width:220px;flex:0 0 220px;min-width:0;background:#2b2d31;padding:14px 10px;border-inline-start:1px solid #1f2023}'
    + '.sname{font-weight:700;font-size:14px;color:#f2f3f5;margin:0 8px 12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}'
    + '.schan{display:flex;gap:8px;align-items:center;padding:6px 8px;border-radius:6px;color:#949ba4;font-size:14px;min-width:0}'
    + '.schan span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.schan.on{background:#404249;color:#f2f3f5}'
    + '.chat{flex:1 1 auto;min-width:0;max-width:100%;display:flex;flex-direction:column}'
    + '.head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid #26272b;background:#313338;position:sticky;top:0;z-index:2}'
    + '.hash{color:#80848e;font-size:22px;font-weight:600;flex:0 0 auto}'
    + '.head h1{font-size:16px;margin:0;color:#f2f3f5;flex:1 1 auto;min-width:0;overflow-wrap:anywhere}'
    + '.badge{flex:0 0 auto;font-size:11px;padding:2px 8px;border-radius:999px;background:#00ff5e1f;color:#00ff5e;border:1px solid #00ff5e44;white-space:nowrap}'
    + '.copybadge{flex:0 0 auto;font-size:11px;padding:2px 8px;border-radius:999px;background:#4e5058;color:#dbdee1;white-space:nowrap}'
    + '.copybadge.mem{background:#5865f222;color:#9fb0ff;border:1px solid #5865f255}'
    + '.topic{padding:6px 16px;color:#949ba4;font-size:12.5px;border-bottom:1px solid #26272b;overflow-wrap:anywhere}'
    + '.sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;padding:14px 16px}'
    + '.scard{background:#2b2d31;border:1px solid #232428;border-radius:8px;padding:8px 10px;min-width:0}'
    + '.scard b{display:block;font-size:13.5px;color:#f2f3f5;font-weight:600;overflow-wrap:anywhere}'
    + '.scard span{display:block;font-size:11px;color:#949ba4;margin-top:2px}'
    + '.scard.wide{grid-column:1/-1}'
    + '.msgs{padding:6px 16px 28px;min-width:0}'
    + '.msg{display:flex;gap:12px;padding:6px 0;border-radius:6px;min-width:0}'
    + '.msg.grp{padding-top:0}'
    + '.body.grp{margin-inline-start:50px;min-width:0}'
    + '.av{width:38px;height:38px;flex:0 0 38px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:15px}'
    + '.av.ghost{background:transparent}'
    + '.body{min-width:0;flex:1 1 auto}'
    + '.line{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;min-width:0}'
    + '.name{font-weight:600;font-size:15px;color:#f2f3f5;min-width:0;overflow-wrap:anywhere}'
    + '.name.staff{color:#00ff5e}'
    + '.name.user{color:#57b6f5}'
    + '.chip{font-size:10px;padding:1px 6px;border-radius:4px;background:#4e5058;color:#dbdee1;white-space:nowrap}'
    + '.chip.staff{background:#00ff5e22;color:#00ff5e}'
    + '.time{font-size:11px;color:#949ba4;white-space:nowrap}'
    + '.txt{white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;color:#dbdee1}'
    + '.gt{display:inline-block;width:0;overflow:hidden;color:transparent}'
    + '.msg.note{background:#faa61a0f;border-inline-start:3px solid #faa61a;padding-inline-start:10px}'
    + '.sys{display:flex;align-items:center;gap:8px;color:#949ba4;font-size:13px;padding:6px 0;justify-content:center;flex-wrap:wrap;text-align:center}'
    + '.sysdot{width:8px;height:8px;border-radius:50%;background:#00ff5e;opacity:.7;flex:0 0 auto}'
    + '.sys.close .sysdot{background:#ed4245}'
    + '.systime{font-size:11px;color:#6d6f78;white-space:nowrap}'
    + '.embed{background:#2b2d31;border-inline-start:4px solid #00ff5e;border-radius:4px;padding:10px 12px;margin:6px 0;max-width:560px;width:100%;min-width:0}'
    + '.etitle{font-weight:600;color:#f2f3f5;margin-bottom:4px;overflow-wrap:anywhere}'
    + '.edesc{font-size:13.5px;color:#dbdee1;overflow-wrap:anywhere}'
    + '.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px 14px;margin-top:8px}'
    + '.fld{min-width:0}'
    + '.fn{font-size:11.5px;color:#949ba4;font-weight:600}'
    + '.fv{font-size:13px;color:#dbdee1;overflow-wrap:anywhere}'
    + '.efoot{margin-top:8px;font-size:11px;color:#949ba4}'
    + '.panel{margin:8px 0 2px}'
    + '.select{max-width:420px;width:100%;background:#2b2d31;border:1px solid #1f2023;border-radius:6px;padding:9px 12px;color:#949ba4;font-size:13.5px;display:flex;justify-content:space-between;align-items:center;gap:8px}'
    + '.btns{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}'
    + '.btn{display:inline-flex;align-items:center;justify-content:center;font-size:13px;padding:7px 14px;border-radius:4px;color:#fff;min-height:34px}'
    + '.btn.danger{background:#da373c}'
    + '.foot{padding:10px 16px;color:#6d6f78;font-size:11px;border-top:1px solid #26272b;overflow-wrap:anywhere}'
    + '@media(max-width:900px){.side{width:180px;flex:0 0 180px}.sum{grid-template-columns:repeat(auto-fit,minmax(140px,1fr))}}'
    + '@media(max-width:720px){.app{display:block}.side{width:auto;flex:none;display:flex;align-items:center;gap:8px;padding:10px 14px;border-inline-start:0;border-bottom:1px solid #1f2023;position:static}.sname{margin:0;flex:1 1 auto}.schan{display:none}.head{padding:10px 14px;position:static}.head h1{font-size:15.5px}.topic{padding:6px 14px}.sum{grid-template-columns:repeat(2,minmax(0,1fr));padding:12px 14px}.msgs{padding:4px 14px 24px}.embed{max-width:none}.fields{grid-template-columns:repeat(auto-fit,minmax(118px,1fr))}.select{max-width:none}.btn{min-height:44px;padding:10px 18px;font-size:14px}.foot{padding:10px 14px}}'
    + '@media(max-width:430px){.av{width:34px;height:34px;flex:0 0 34px;font-size:14px}.msg{gap:10px}.body.grp{margin-inline-start:44px}.msg.note{padding-inline-start:8px}}'
    + '</style></head><body><div class="app">'
    + '<aside class="side"><div class="sname">' + esc(t.guildName || 'PromoBot') + '</div>'
    + '<div class="schan"><span>#</span><span>الدعم الفني</span></div>'
    + '<div class="schan on"><span>#</span><span>' + esc(chName) + '</span></div>'
    + '<div class="schan"><span>#</span><span>سجل التذاكر</span></div></aside>'
    + '<main class="chat"><div class="head"><span class="hash">#</span><h1>' + esc(chName) + '</h1>'
    + '<span class="copybadge' + (forMember ? ' mem' : '') + '">' + (forMember ? 'نسخة العضو' : 'نسخة الإدارة') + '</span>'
    + '<span class="badge">' + esc(statusAr) + '</span></div>'
    + '<div class="topic">' + esc(t.typeName || t.typeId || '') + ' · تذكرة #' + esc(num) + ' · ' + esc(t.ownerName || '') + '</div>'
    + summary
    + '<div class="msgs">'
    + '<div class="msg"><div class="av" style="background:#00ff5e">P</div><div class="body"><div class="line"><span class="name staff">PromoBot</span><span class="chip staff">بوت</span><span class="time">' + clock(t.createdAt) + '</span></div><div class="txt">تم فتح تذكرة جديدة.</div>' + embed + controls + '</div></div>'
    + rows
    + '</div>'
    + '<div class="foot">PromoBot · ' + count + ' رسالة · ' + esc(when(t.createdAt)) + (t.status === 'closed' ? ' → ' + esc(when(t.closedAt)) : '') + '</div>'
    + '</main></div></body></html>';
}


function buildTranscript(t) {
  const lines = [];
  lines.push(`تذكرة #${t.num} — ${t.title}`);
  lines.push(`النوع: ${t.typeName || t.typeId} | الأولوية: ${PRIORITY_AR[t.priority] || t.priority} | الحالة: ${STATUS_AR[t.status] || t.status}`);
  lines.push(`صاحب التذكرة: ${t.ownerName} (${t.ownerId})`);
  lines.push(`فُتحت: ${new Date(t.createdAt).toISOString()}${t.closedAt ? ` | أُغلقت: ${new Date(t.closedAt).toISOString()}` : ''}`);
  if (t.claimedBy) lines.push(`المسؤول: ${t.claimedBy.name} (${t.claimedBy.id})`);
  if (Array.isArray(t.tags) && t.tags.length) lines.push('الوسوم: ' + t.tags.join('، '));
  if (t.closeReason) lines.push(`سبب الإغلاق: ${t.closeReason}`);
  lines.push('');
  if (t.desc) { lines.push('الوصف:'); lines.push(t.desc); lines.push(''); }
  if ((t.answers || []).length) {
    lines.push('الأسئلة:');
    for (const a of t.answers) { lines.push(`س: ${a.q}`); lines.push(`ج: ${a.a || '—'}`); }
    lines.push('');
  }
  lines.push('=== المحادثة ===');
  for (const m of (t.transcript || [])) {
    const d = new Date(m.at).toISOString().slice(0, 19).replace('T', ' ');
    const who = m.side === 'system' ? 'النظام' : `${m.authorName || ''}${m.side === 'discord' ? ' (ديسكورد)' : (m.side === 'staff' ? ' (الفريق)' : '')}`;
    lines.push(`[${d}] ${who}: ${m.body}`);
  }
  if (t.rating) lines.push(`\nالتقييم: ${t.rating.stars}/5 ${t.rating.comment ? '- ' + t.rating.comment : ''}`);
  return lines.join('\n').slice(0, MAX_TRANSCRIPT);
}


// ===== تنفيذ أوامر الموقع =====
// هل العضو من فريق دعم هذا النوع؟ (رتب النوع، أو أدمن، أو مالك البوت، أو صلاحية القناة لو النوع بلا رتب)
async function canHandleTicket(client, guildId, userId, type, cfg, channel) {
  const gid = String(guildId || '');
  if (!isId(userId)) return false;
  let guild = client && client.guilds ? client.guilds.cache.get(gid) : null;
  if (!guild && client) guild = await client.guilds.fetch(gid).catch(() => null);
  if (!guild) return false;
  const member = await guild.members.fetch(String(userId)).catch(() => null);
  if (!member) return false;
  try { if (member.permissions && member.permissions.has('Administrator')) return true; } catch (_) {}
  try {
    const coupon = require('../utils/coupon');
    if (coupon && typeof coupon.isBotOwner === 'function') {
      let isOwner = false;
      try { isOwner = await coupon.isBotOwner(String(userId)); } catch (_) {}
      if (!isOwner) { try { isOwner = await coupon.isBotOwner(client, String(userId)); } catch (_) {} }
      if (isOwner) return true;
    }
  } catch (_) {}
  const roles = (type && Array.isArray(type.staffRoleIds) && type.staffRoleIds.length)
    ? type.staffRoleIds
    : (isId(type && type.staffRoleId) ? [type.staffRoleId] : (cfg && Array.isArray(cfg.roundRobinRoleIds) && cfg.roundRobinRoleIds.length ? [] : []));
  if (roles.length) return roles.some((r) => member.roles.cache.has(String(r)));
  // النوع ما له رتب: نسمح لمن عنده إدارة الرسائل في القناة
  try {
    const ch = channel || (cfg && cfg.panelChannelId ? null : null);
    if (ch && ch.permissionsFor) {
      const perms = ch.permissionsFor(member);
      if (perms && (perms.has('ManageMessages') || perms.has('ManageChannels'))) return true;
    }
  } catch (_) {}
  return false;
}


// صلاحية الإغلاق: أدمنستريتور أو مالك البوت أو رتبة فريق التذاكر للنوع.
// لو ما فيه رتبة فريق مضبوطة أصلاً، نسمح لمن عنده إدارة القناة حتى ما يتعطّل الإغلاق بالسيرفرات الجاهزة.
async function canCloseTicket(client, t, type, cfg, channel, userId) {
  if (!isId(userId)) return false;
  const ok = await canHandleTicket(client, t.guildId, userId, type, cfg, channel);
  if (!ok) return false;
  const roles = (type && Array.isArray(type.staffRoleIds) && type.staffRoleIds.length)
    ? type.staffRoleIds
    : (isId(type && type.staffRoleId) ? [type.staffRoleId] : (isId(cfg && cfg.staffRoleId) ? [cfg.staffRoleId] : []));
  if (roles.length) return true;
  try {
    const guild = client.guilds.cache.get(String(t.guildId)) || await client.guilds.fetch(String(t.guildId)).catch(() => null);
    if (!guild) return false;
    const member = guild.members.cache.get(String(userId)) || await guild.members.fetch(String(userId)).catch(() => null);
    if (!member) return false;
    if (member.permissions && member.permissions.has('Administrator')) return true;
    if (channel && channel.permissionsFor) {
      const perms = channel.permissionsFor(member);
      if (perms && (perms.has('ManageChannels') || perms.has('ManageGuild'))) return true;
    }
  } catch (_) {}
  return false;
}


// نقاط فريق الدعم لكل سيرفر: { staffId: { points, claims, lastAt, name } }
async function readStaffPoints(gid) {
  try { return toObj(await newDb('ticket_staff').get('staffpts_' + String(gid))) || {}; } catch (_) { return {}; }
}

async function awardStaffPoint(gid, staffId, name) {
  const key = 'staffpts_' + String(gid);
  return withGuildLock('pts_' + String(gid), async () => {
    const db = newDb('ticket_staff');
    const map = toObj(await db.get(key)) || {};
    const cur = Object.assign({ points: 0, claims: 0, lastAt: 0, name: '' }, map[staffId] || {});
    cur.points = (Number(cur.points) || 0) + 1;
    cur.claims = (Number(cur.claims) || 0) + 1;
    cur.lastAt = Date.now();
    if (name) cur.name = name;
    map[staffId] = cur;
    await db.set(key, map);
    return cur;
  });
}


const createPending = new Set();

// ينفّذ مسار الفتح مرة واحدة لكل عضو+نوع (يمنع التكرار عند الضغط المتتابع)
async function createTicketLocked(kind, p, ctx, cfg, ownerId) {
  return await runJob('ticket_create__inner', p, ctx);
}

async function runJob(kind, p, ctx) {
  const { client } = ctx;
  let cfg = await readConfig(p && p.guildId);
  // وظائف مربوطة بتذكرة بدون guildId: نجيب إعدادات سيرفر التذكرة نفسها
  if (!isId(p && p.guildId) && p && p.ticketId) {
    try {
      const t0 = await getTicket(String(p.ticketId));
      if (t0 && t0.guildId) cfg = await readConfig(t0.guildId);
    } catch (_) {}
  }


  if (kind === 'ticket_config') {
    const gid = isId(p.guildId) ? String(p.guildId) : cfg.guildId;
    if (!isId(gid)) throw new Error('bad_guild');
    const prev = cfg;
    const incoming = (p.config && typeof p.config === 'object') ? p.config : (p || {});
    const merged = Object.assign({}, prev, incoming);
    merged.guildId = gid;
    // settings الفرعية تتحول لحقول الإعدادات المعروفة
    const st = (incoming && typeof incoming.settings === 'object' && incoming.settings) || null;
    if (st) {
      if (st.maxOpen != null) merged.maxOpen = st.maxOpen;
      if (st.cooldownSec != null) merged.cooldownSec = st.cooldownSec;
      if (st.autoCloseHours != null) merged.autoCloseHours = st.autoCloseHours;
      if (st.logChannelId !== undefined) merged.logChannelId = st.logChannelId;
      if (st.ratingsChannelId !== undefined) merged.ratingsChannelId = isId(st.ratingsChannelId) ? String(st.ratingsChannelId) : null;
      if (st.ratingDmOn != null) merged.ratingDmOn = !!st.ratingDmOn;
      if (st.ratingReasonOn != null) merged.ratingReasonOn = !!st.ratingReasonOn;
      if (st.namePattern != null) merged.namePattern = st.namePattern;
      if (Array.isArray(st.blacklist)) merged.blacklist = st.blacklist;
      if (Array.isArray(st.quickReplies)) merged.quickReplies = st.quickReplies;
      if (st.remindersOn != null) merged.remindersOn = !!st.remindersOn;
      if (st.warnBeforeCloseMin != null) merged.warnBeforeCloseMin = st.warnBeforeCloseMin;
      if (st.firstReplyRemindMin != null) merged.firstReplyRemindMin = st.firstReplyRemindMin;
      if (st.staleRemindHours != null) merged.staleRemindHours = st.staleRemindHours;
      if (st.archiveChannelId !== undefined) merged.archiveChannelId = st.archiveChannelId;
      if (st.closeRequest && typeof st.closeRequest === 'object') merged.closeRequest = st.closeRequest;
      if (st.roundRobin && typeof st.roundRobin === 'object') merged.roundRobin = st.roundRobin;
    }
    if (Array.isArray(incoming.types) && incoming.types.length) {
      merged.types = incoming.types.map((t, i) => Object.assign({}, t, {
        panelLabel: t.name,
        panelEmoji: t.emoji,
        panelDesc: t.description,
        staffRoleId: (Array.isArray(t.staffRoleIds) && t.staffRoleIds[0]) ? t.staffRoleIds[0] : t.staffRoleId
      }));
    }
    if (incoming.identity && typeof incoming.identity === 'object') merged.identity = incoming.identity;
    if (!merged.panelMessageId) merged.panelMessageId = prev.panelMessageId;
    if (!merged.panelChannelId) merged.panelChannelId = prev.panelChannelId;
    // قناة الدعم ذات الأولوية: ميزة بريميوم
    const wantPriority = isId(merged.priorityChannelId) ? String(merged.priorityChannelId) : null;
    if (wantPriority && wantPriority !== prev.priorityChannelId) {
      const premMod = require('../utils/premium');
      const g0 = (ctx && ctx.client) ? ctx.client.guilds.cache.get(gid) : null;
      const active = await premMod.isGuildPremium(g0).catch(() => false);
      if (!active) throw new Error('premium_required');
    }
    const saved = await writeConfig(merged);
    return { guildId: gid, config: saved, types: (saved.types || []).length };
  }


  if (kind === 'ticket_panel') {
    // يقبل الشكل الجديد { guildId, panel } أو القديم { channelId }
    const gid = isId(p.guildId) ? String(p.guildId) : cfg.guildId;
    let next = cfg;
    if (p.panel && typeof p.panel === 'object') {
      const pn = p.panel;
      const types = Array.isArray(pn.types) && pn.types.length
        ? pn.types.map((t, i) => Object.assign({}, t, {
            panelLabel: t.name, panelEmoji: t.emoji, panelDesc: t.description,
            staffRoleId: (Array.isArray(t.staffRoleIds) && t.staffRoleIds[0]) ? t.staffRoleIds[0] : t.staffRoleId
          }))
        : cfg.types;
      next = sanitizeConfig(Object.assign({}, cfg, {
        guildId: gid,
        panelMode: pn.mode === 'select' ? 'select' : 'buttons',
        panelTitle: pn.title != null ? String(pn.title).slice(0, 100) : cfg.panelTitle,
        panelDesc: pn.description != null ? String(pn.description).slice(0, 500) : cfg.panelDesc,
        panelChannelId: isId(pn.channelId) ? String(pn.channelId) : cfg.panelChannelId,
        welcomeOn: pn.welcome && typeof pn.welcome === 'object' ? !!pn.welcome.on : cfg.welcomeOn,
        welcomeText: pn.welcome && typeof pn.welcome === 'object' ? cleanStr(pn.welcome.text, 1500) : cfg.welcomeText,
        pingRoles: pn.pingRoles && typeof pn.pingRoles === 'object'
          ? { on: !!pn.pingRoles.on, roleIds: (Array.isArray(pn.pingRoles.roleIds) ? pn.pingRoles.roleIds.filter(isId).slice(0, 20) : []) }
          : cfg.pingRoles,
        identity: (pn.identity && typeof pn.identity === 'object') ? pn.identity : cfg.identity,
        types
      }));
      if (pn.settings && typeof pn.settings === 'object') {
        const ps = pn.settings;
        if (ps.closeRequest && typeof ps.closeRequest === 'object') next.closeRequest = ps.closeRequest;
        if (ps.roundRobin && typeof ps.roundRobin === 'object') next.roundRobin = ps.roundRobin;
        next = sanitizeConfig(next);
      }
      await writeConfig(next);
    }
    const r = await publishPanel(client, next, p.channelId || next.panelChannelId);
    const enabled = (next.types || []).filter((x) => x && x.enabled !== false).length;
    return Object.assign({}, r, { mode: enabled > 25 ? 'select' : next.panelMode, types: enabled, forcedSelect: enabled > 25 });
  }


  if (kind === 'ticket_create') {
    const ownerId = String(p.ownerId || '');
    if (!isId(ownerId)) throw new Error('bad_owner');
    // قفل فتح لكل عضو+نوع: يمنع ضغطتين متتاليتين من إنشاء قناتين
    const createKey = String(p.guildId || '') + ':' + ownerId + ':' + String(p.typeId || '');
    if (createPending.has(createKey)) throw new Error('duplicate_open');
    createPending.add(createKey);
    try {
      return await createTicketLocked(kind, p, ctx, cfg, ownerId);
    } finally {
      createPending.delete(createKey);
    }
  }
  if (kind === 'ticket_create__inner') {
    const ownerId = String(p.ownerId || '');
    if (!isId(ownerId)) throw new Error('bad_owner');
    const openTypes = (cfg.types || []).filter((x) => x && x.enabled !== false);
    const type = openTypes.find((x) => x.id === String(p.typeId || '')) || openTypes[0];
    if (!type) throw new Error('bad_type');
    const title = cleanStr(p.title, 120);
    const desc = cleanStr(p.desc, 2000);
    if (title.length < 3) throw new Error('title_short');
    if (desc.length < 5) throw new Error('desc_short');
    const answers = Array.isArray(p.answers) ? p.answers.map((a) => ({ q: cleanStr(a && a.q, 160), a: cleanStr(a && a.a, 800) })).filter((a) => a.q) : [];
    const askedOnly = Array.isArray(p.askedLabels) ? p.askedLabels : null;
    for (const q of type.questions || []) {
      if (!q.required) continue;
      if (q.kind === 'select' || q.kind === 'checkbox') continue; // تُسأل بعد الفتح بمكوّنات القناة
      if (askedOnly && !askedOnly.includes(q.q)) continue;
      const got = answers.find((a) => a.q === q.q);
      if (!got || !got.a) throw new Error('answer_required:' + q.q);
    }


    if ((cfg.blacklist || []).includes(ownerId)) throw new Error('blacklisted');
    const perks = progress ? await progress.ticketPerks(ownerId).catch(() => null) : null;
    const prem = await premiumPerks(ownerId);
    const extraSlots = Math.max(Number(perks && perks.extraSlots) || 0, Number(prem.extraSlots) || 0);
    const all = await listAll();
    const tgid = isId(p.guildId) ? String(p.guildId) : String(cfg.guildId);
    const mine = all.filter((t) => t.ownerId === ownerId && !t.deleted && String(t.guildId || cfg.guildId) === tgid);
    if (mine.filter((t) => t.status !== 'closed').length >= cfg.maxOpen + extraSlots) throw new Error('too_many_open');
    const sameType = mine.find((t) => t.typeId === type.id && t.status !== 'closed');
    if (sameType) throw new Error('duplicate_open:' + sameType.id);
    if (cfg.cooldownSec > 0) {
      const last = mine.reduce((m, t) => Math.max(m, Number(t.createdAt) || 0), 0);
      if (last && Date.now() - last < cfg.cooldownSec * 1000) throw new Error('cooldown');
    }


    const localNum = await nextNumber(isId(p.guildId) ? String(p.guildId) : cfg.guildId, client);
    const t = {
      id: newId(),
      num: localNum,
      localNum,
      typeId: type.id,
      typeName: type.name,
      guildId: isId(p.guildId) ? String(p.guildId) : cfg.guildId,
      staffRoleId: type.staffRoleId || (Array.isArray(type.staffRoleIds) && type.staffRoleIds[0]) || cfg.staffRoleId || null,
      ownerId,
      ownerName: cleanStr(p.ownerName, 60) || ownerId,
      title, desc, answers,
      tags: Array.isArray(type.tags) ? type.tags.slice(0, 10) : [],
      status: 'open',
      priority: resolvePriority(p.priority, prem, perks, type),
      ownerPremium: !!prem.active,
      ownerSignature: (perks && perks.signature) || null,
      claimedBy: null,
      channelId: null,
      channelError: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      closedAt: null,
      closedBy: null,
      closeReason: null,
      rating: null,
      deleted: false,
      source: p.source === 'discord' ? 'discord' : 'site',
      transcript: [],
      events: []
    };
    pushMsg(t, 'system', '0', 'PromoBot', `تم فتح التذكرة #${t.num} (${type.name}).`);
    addEvent(t, 'created', t.ownerName, { source: t.source });


    let createdChannel = null;
    try {
      const channel = await createChannel(client, t, cfg);
      createdChannel = channel;
      t.channelId = channel.id;
      const card = await postTicketCard(channel, t, cfg);
      if (!card || !card.id) throw new Error('card_failed');
      // رسالة الترحيب (اختيارية) مع المتغيرات، واستدعاء رتب الفريق لو مفعّل
      // (أُلغي) أسئلة القائمة/التأكيد داخل القناة: قائمة منسدلة وحدة فقط بقناة التذكرة
      // توزيع دوري على فريق الدعم
      try { if (cfg.roundRobinOn) await roundRobinAssign(client, t, cfg); } catch (e) { console.error('[tickets] roundRobin:', e.message); }
      if (cfg.welcomeOn !== false) {
        const fill = (txt) => String(txt || '')
          .split('{user}').join(String(t.ownerName || ''))
          .split('{server}').join(String((client.guilds.cache.get(t.guildId) || {}).name || ''))
          .split('{type}').join(String(t.typeName || ''))
          .split('{number}').join(String(t.num));
        const body = fill(cfg.welcomeText || cfg.welcome).slice(0, 1800);
        const roles = (cfg.pingRoles && cfg.pingRoles.on && Array.isArray(cfg.pingRoles.roleIds))
          ? cfg.pingRoles.roleIds.slice(0, 20).map((r) => `<@&${r}>`).join(' ')
          : '';
        if (body || roles) await channel.send({ content: `${roles ? roles + '\n' : ''}${body}`.slice(0, 1900) }).catch(() => {});
      }
    } catch (e) {
      t.channelError = String(e.message || e).slice(0, 120);
      console.error('[tickets] channel failed:', t.channelError);
      // لا نترك قناة يتيمة: لو انفتحت القناة وما نزلت لوحة التحكم، نحذفها
      if (createdChannel && !t.cardMessageId) {
        try {
          await createdChannel.delete('ticket setup failed');
          t.channelId = null;
          t.channelError = 'setup_failed_channel_removed';
        } catch (e2) { console.error('[tickets] orphan delete failed:', e2.message); }
      }
    }
    await saveTicket(t);
    await sendLog(client, cfg, { embeds: [new EmbedBuilder().setColor(0x00ff5e)
      .setTitle(`تذكرة جديدة #${t.num}`)
      .setDescription(`**النوع:** ${t.typeName}\n**العضو:** ${t.ownerName} (\`${t.ownerId}\`)\n**العنوان:** ${t.title}${t.channelId ? `\n**القناة:** <#${t.channelId}>` : '\n**بدون قناة**'}`)
      .setTimestamp()] });
    // دعم بأولوية: تذكرة البريميوم تنبّه قناة الدعم المخصصة فوراً
    if (prem.active && cfg.priorityChannelId) {
      try {
        const pch = await client.channels.fetch(cfg.priorityChannelId).catch(() => null);
        if (pch && pch.isTextBased()) {
          await pch.send({
            content: `${emoji('premium')} تذكرة بريميوم #${t.num} — ${t.title}\n<#${t.channelId || ''}> · <@${t.ownerId}> · الأولوية: ${PRIORITY_AR[t.priority] || t.priority}`
          }).catch(() => {});
        }
      } catch (_) {}
    }
    return { id: t.id, number: t.num, localNum: t.localNum, num: t.num, channelId: t.channelId, channelError: t.channelError, priorityChannelId: prem.active ? (cfg.priorityChannelId || null) : null };
  }


  if (kind === 'ticket_reply') {
    const t = await getTicket(String(p.ticketId || ''));
    if (!t || t.deleted) throw new Error('ticket_not_found');
    const body = cleanStr(p.body, 4000);
    if (!body) throw new Error('empty_message');
    const side = p.side === 'staff' ? 'staff' : 'user';
    if (t.status === 'closed') throw new Error('ticket_closed');
    if (side === 'user' && String(p.authorId) !== t.ownerId) throw new Error('forbidden');
    pushMsg(t, side, p.authorId, cleanStr(p.authorName, 60), body);
    if (side === 'staff') { t.unreadUser = (Number(t.unreadUser) || 0) + 1; t.staffRepliedAt = t.staffRepliedAt || Date.now(); }
    else t.unreadStaff = (Number(t.unreadStaff) || 0) + 1;
    await saveTicket(t);
    if (t.channelId) {
      const ch = await client.channels.fetch(t.channelId).catch(() => null);
      if (ch && ch.isTextBased()) {
        const who = side === 'staff' ? `**${cleanStr(p.authorName, 60) || 'الفريق'}** (من الموقع)` : `**${cleanStr(p.authorName, 60) || 'العضو'}** (من الموقع)`;
        await ch.send({ content: `${who}\n${body}`.slice(0, 1900) }).catch(() => {});
      }
    }
    return { id: t.id, number: t.num, localNum: t.localNum, at: t.updatedAt };
  }


  if (kind === 'ticket_escalate') {
    const t = await getTicket(String(p.ticketId || ''));
    if (!t || t.deleted) throw new Error('ticket_not_found');
    if (String(p.actorId || '') === String(t.ownerId)) {
      const prem = await premiumPerks(t.ownerId);
      if (!prem.escalate) throw new Error('premium_required');
    }
    t.priority = 'high';
    t.escalated = { by: String(p.actorId || ''), name: cleanStr(p.actorName, 60), at: Date.now(), note: cleanStr(p.note, 300) };
    if (t.status === 'open') t.status = 'claimed';
    addEvent(t, 'escalated', t.escalated.name);
    pushMsg(t, 'system', '0', 'PromoBot', 'تم تصعيد التذكرة للأولوية العالية' + (t.escalated.note ? ': ' + t.escalated.note : ''));
    await saveTicket(t);
    try {
      const cfg2 = await readConfig(t.guildId);
      const chId = cfg2.escalateChannel;
      if (chId && client) {
        const ch = client.channels.cache.get(chId);
        if (ch) await ch.send({ content: `تصعيد تذكرة <#${t.channelId || ''}> بواسطة <@${p.actorId}>` }).catch(() => {});
      }
    } catch (_) {}
    return { id: t.id, number: t.num, localNum: t.localNum, priority: t.priority, escalated: t.escalated };
  }


  if (kind === 'ticket_claim' || kind === 'ticket_unclaim') {
    const t = await getTicket(String(p.ticketId || ''));
    if (!t || t.deleted) throw new Error('ticket_not_found');
    {
      const typeC = (cfg.types || []).find((x) => x.id === t.typeId) || null;
      const chC = t.channelId ? await client.channels.fetch(t.channelId).catch(() => null) : null;
      const okStaff = await canHandleTicket(client, t.guildId, String(p.staffId || ''), typeC, cfg, chC);
      if (!okStaff) throw new Error('no_staff_role');
    }
    if (kind === 'ticket_claim') {
      if (t.claimedBy) throw new Error('already_claimed');
      t.claimedBy = { id: String(p.staffId || ''), name: cleanStr(p.staffName, 60), at: Date.now() };
      if (t.status === 'open') t.status = 'claimed';
      // نقطة واحدة لكل تذكرة: أول استلام فقط
      if (!t.pointAwarded) {
        t.pointAwarded = true;
        try { t.pointsFor = await awardStaffPoint(t.guildId, t.claimedBy.id, t.claimedBy.name); } catch (e) { console.error('[tickets] point:', e.message); }
      }
      addEvent(t, 'claimed', t.claimedBy.name);
      pushMsg(t, 'system', '0', 'PromoBot', `استلم التذكرة: ${t.claimedBy.name}`);
    } else {
      addEvent(t, 'unclaimed', cleanStr(p.staffName, 60));
      pushMsg(t, 'system', '0', 'PromoBot', 'تم إلغاء الاستلام');
      t.claimedBy = null;
      if (t.status === 'claimed') t.status = 'open';
    }
    await saveTicket(t);
    const renamed = await applyChannelName(client, t, cfg).catch(() => null);
    const pts = t.pointsFor || ((await readStaffPoints(t.guildId))[String(p.staffId || '')] || null);
    return { id: t.id, number: t.num, localNum: t.localNum, claimedBy: t.claimedBy, points: pts ? Number(pts.points) || 0 : 0, channelName: renamed };
  }


  if (kind === 'ticket_addmember') {
    const t = await getTicket(String(p.ticketId || ''));
    if (!t || t.deleted) throw new Error('ticket_not_found');
    const userId = String(p.userId || '');
    if (!isId(userId)) throw new Error('bad_user');
    if (!t.channelId) throw new Error('no_channel');
    const ch = await client.channels.fetch(t.channelId).catch(() => null);
    if (!ch) throw new Error('no_channel');
    const m = await memberOf(ch.guild, userId);
    if (!m) throw new Error('member_not_found');
    await ch.permissionOverwrites.edit(m, { ViewChannel: true, SendMessages: true, ReadMessageHistory: true });
    t.members = Array.isArray(t.members) ? t.members : [];
    if (!t.members.includes(userId)) t.members.push(userId);
    addEvent(t, 'member_added', cleanStr(p.actorName, 60), { userId });
    pushMsg(t, 'system', '0', 'PromoBot', `أُضيف عضو: <@${userId}>`);
    await saveTicket(t);
    await ch.send({ content: `أُضيف <@${userId}> إلى التذكرة.` }).catch(() => {});
    return { id: t.id, number: t.num, localNum: t.localNum, userId };
  }


  if (kind === 'ticket_removemember') {
    const t = await getTicket(String(p.ticketId || ''));
    if (!t || t.deleted) throw new Error('ticket_not_found');
    const userId = String(p.userId || '');
    if (!isId(userId)) throw new Error('bad_user');
    if (userId === t.ownerId) throw new Error('cannot_remove_owner');
    if (!t.channelId) throw new Error('no_channel');
    const ch = await client.channels.fetch(t.channelId).catch(() => null);
    if (!ch) throw new Error('no_channel');
    await ch.permissionOverwrites.delete(userId).catch(() => {});
    t.members = (t.members || []).filter((x) => x !== userId);
    addEvent(t, 'member_removed', cleanStr(p.actorName, 60), { userId });
    pushMsg(t, 'system', '0', 'PromoBot', `أُزيل عضو: <@${userId}>`);
    await saveTicket(t);
    await ch.send({ content: `أُزيل <@${userId}> من التذكرة.` }).catch(() => {});
    return { id: t.id, number: t.num, localNum: t.localNum, userId };
  }


  if (kind === 'ticket_priority') {
    const t = await getTicket(String(p.ticketId || ''));
    if (!t || t.deleted) throw new Error('ticket_not_found');
    if (!PRIORITIES.includes(p.priority)) throw new Error('bad_priority');
    if (String(p.actorId || '') === String(t.ownerId)) {
      const prem = await premiumPerks(t.ownerId);
      if (!prem.active) throw new Error('premium_required');
    }
    t.priority = p.priority;
    addEvent(t, 'priority', cleanStr(p.actorName, 60), { to: p.priority });
    await saveTicket(t);
    return { id: t.id, number: t.num, localNum: t.localNum, priority: t.priority };
  }


  if (kind === 'ticket_export') {
    const prem = require('../utils/premium');
    const gid = String(p.guildId || '');
    const guild = ctx && ctx.client ? (ctx.client.guilds.cache.get(gid) || null) : null;
    const active = await prem.isGuildPremium(guild).catch(() => false);
    if (!active) throw new Error('premium_required');
    const all = (await listAll()).filter((x) => !x.deleted && (!gid || String(x.guildId || '') === gid));
    const esc = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const head = ['num', 'type', 'ownerId', 'ownerName', 'status', 'priority', 'createdAt', 'closedAt', 'title'];
    const rows = all.map((x) => [x.num, x.typeName || x.typeId, x.ownerId, x.ownerName, x.status, x.priority, new Date(Number(x.createdAt) || 0).toISOString(), x.closedAt ? new Date(Number(x.closedAt)).toISOString() : '', x.title].map(esc).join(','));
    const csv = [head.map(esc).join(',')].concat(rows).join('\n');
    return { ok: true, count: all.length, csv };
  }


  if (kind === 'ticket_retention') {
    const prem = require('../utils/premium');
    const gid = String(p.guildId || '');
    const guild = ctx && ctx.client ? (ctx.client.guilds.cache.get(gid) || null) : null;
    const active = await prem.isGuildPremium(guild).catch(() => false);
    if (!active) throw new Error('premium_required');
    const cfg = await readConfig(gid);
    cfg.retentionDays = Math.max(0, Math.min(90, Math.trunc(Number(p.days) || 0)));
    await writeConfig(cfg);
    return { ok: true, retentionDays: cfg.retentionDays };
  }


  if (kind === 'ticket_prune') {
    const prem = require('../utils/premium');
    const gid = String(p.guildId || '');
    const guild = ctx && ctx.client ? (ctx.client.guilds.cache.get(gid) || null) : null;
    const active = await prem.isGuildPremium(guild).catch(() => false);
    if (!active) throw new Error('premium_required');
    const cfg = await readConfig(gid);
    const days = Math.max(1, Math.min(90, Math.trunc(Number(p.days) || cfg.retentionDays || 90)));
    const cut = Date.now() - days * 86400000;
    const all = await listAll();
    let pruned = 0;
    for (const x of all) {
      if (x.deleted) continue;
      if (gid && String(x.guildId || '') !== gid) continue;
      if (x.status !== 'closed') continue;
      if ((Number(x.closedAt) || 0) > cut) continue;
      x.deleted = true;
      await saveTicket(x);
      pruned++;
    }
    return { ok: true, pruned, days };
  }


  if (kind === 'ticket_staff_top') {
    const gid = isId(p.guildId) ? String(p.guildId) : cfg.guildId;
    if (!isId(gid)) throw new Error('bad_guild');
    const map = await readStaffPoints(gid);
    const all = Object.keys(map).map((id) => ({
      staffId: id,
      name: map[id].name || id,
      points: Number(map[id].points) || 0,
      claims: Number(map[id].claims) || 0,
      lastAt: Number(map[id].lastAt) || 0
    })).sort((a, b) => (b.points - a.points) || (b.claims - a.claims) || (a.lastAt - b.lastAt));
    const top = all.slice(0, 10).map((r, i) => Object.assign({ rank: i + 1 }, r));
    let me = null;
    if (isId(p.staffId)) {
      const idx = all.findIndex((r) => r.staffId === String(p.staffId));
      me = idx >= 0 ? Object.assign({ rank: idx + 1 }, all[idx]) : { staffId: String(p.staffId), rank: 0, points: 0, claims: 0 };
    }
    return { guildId: gid, top, me, total: all.length };
  }


  if (kind === 'ticket_note') {
    const t = await getTicket(String(p.ticketId || ''));
    if (!t || t.deleted) throw new Error('ticket_not_found');
    const body = cleanStr(p.body, 2000);
    if (!body) throw new Error('empty_note');
    const author = cleanStr(p.authorName, 60) || 'الفريق';
    pushMsg(t, 'note', String(p.authorId || ''), author, body);
    addEvent(t, 'note', author);
    await saveTicket(t);
    // الملاحظة الداخلية ما تنرسل للعضو ولا لقناة التذكرة — للوق فقط
    const cfgN = await readConfig(t.guildId);
    await sendLog(client, cfgN, {
      embeds: [new EmbedBuilder().setColor(0x5865f2)
        .setTitle(`ملاحظة داخلية · تذكرة #${t.num}`)
        .setDescription(`${body.slice(0, 3500)}\n\n**بواسطة:** ${author}`)
        .setTimestamp()]
    });
    return { id: t.id, number: t.num, localNum: t.localNum, note: true };
  }


  if (kind === 'ticket_assign') {
    const t = await getTicket(String(p.ticketId || ''));
    if (!t || t.deleted) throw new Error('ticket_not_found');
    const staffId = String(p.staffId || '');
    if (!isId(staffId)) throw new Error('bad_staff');
    {
      const typeA = (cfg.types || []).find((x) => x.id === t.typeId) || null;
      const chA = t.channelId ? await client.channels.fetch(t.channelId).catch(() => null) : null;
      const okTarget = await canHandleTicket(client, t.guildId, staffId, typeA, cfg, chA);
      if (!okTarget) throw new Error('no_staff_role');
    }
    const staffName = cleanStr(p.staffName, 60) || staffId;
    const actorName = cleanStr(p.actorName, 60) || 'الفريق';
    t.assignedTo = { id: staffId, name: staffName, at: Date.now(), by: String(p.actorId || ''), byName: actorName };
    if (!t.claimedBy) t.claimedBy = { id: staffId, name: staffName, at: Date.now() };
    if (t.status === 'open') t.status = 'claimed';
    addEvent(t, 'assigned', actorName, { to: staffId });
    pushMsg(t, 'system', '0', 'PromoBot', `أُسندت التذكرة إلى ${staffName} بواسطة ${actorName}`);
    await saveTicket(t);
    if (t.channelId) {
      const ch = await client.channels.fetch(t.channelId).catch(() => null);
      if (ch && ch.isTextBased()) {
        await ch.permissionOverwrites.edit(staffId, {
          ViewChannel: true, SendMessages: true, ReadMessageHistory: true, ManageMessages: true, AttachFiles: true
        }).catch((e) => console.error('[tickets] assign perms:', e.message));
        await ch.send({ content: `أُسندت التذكرة إلى <@${staffId}> بواسطة **${actorName}**.` }).catch(() => {});
      }
    }
    const renamedA = await applyChannelName(client, t, cfg).catch(() => null);
    return { id: t.id, number: t.num, localNum: t.localNum, assignedTo: staffId, status: t.status, channelName: renamedA };
  }


  if (kind === 'ticket_close_request') {
    const t = await getTicket(String(p.ticketId || ''));
    if (!t || t.deleted) throw new Error('ticket_not_found');
    if (t.status === 'closed') throw new Error('already_closed');
    const timeoutMin = Math.max(0, Math.min(1440, Math.trunc(Number(p.timeoutMin != null ? p.timeoutMin : cfg.closeRequestTimeoutMin) || 0)));
    t.closeRequest = {
      at: Date.now(),
      by: { id: String(p.actorId || ''), name: cleanStr(p.actorName, 60) || 'الفريق' },
      timeoutMin
    };
    addEvent(t, 'close_request', t.closeRequest.by.name, { timeoutMin });
    await saveTicket(t);
    if (t.channelId) {
      const ch = await client.channels.fetch(t.channelId).catch(() => null);
      if (ch && ch.isTextBased()) {
        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId(('tkrq_yes_' + t.id).slice(0, 100)).setLabel('موافق، أغلق').setStyle(ButtonStyle.Success),
          new ButtonBuilder().setCustomId(('tkrq_no_' + t.id).slice(0, 100)).setLabel('لا، خلّها مفتوحة').setStyle(ButtonStyle.Secondary)
        );
        await ch.send({
          content: `<@${t.ownerId}> الفريق يطلب إغلاق التذكرة #${t.localNum || t.num}${timeoutMin ? ` — بتنغلق تلقائياً بعد ${timeoutMin} دقيقة إذا ما رديت` : ''}.`.slice(0, 1900),
          components: [row]
        }).catch(() => {});
      }
    }
    return { id: t.id, number: t.num, localNum: t.localNum, status: t.status, timeoutMin };
  }


  if (kind === 'ticket_close') {
    const t = await getTicket(String(p.ticketId || ''));
    if (!t || t.deleted) throw new Error('ticket_not_found');
    if (t.status === 'closed') throw new Error('already_closed');
    // الصلاحية: رتبة فريق التذاكر أو أدمنستريتور فقط (وقبول صاحب التذكرة لطلب الإغلاق، والنظام)
    const actorIdC = String(p.actorId || '');
    if (isId(actorIdC)) {
      const ownerAccept = p.ownerAccepted === true && actorIdC === String(t.ownerId);
      if (!ownerAccept) {
        const typeC = (cfg.types || []).find((x) => x.id === t.typeId) || null;
        const chC = t.channelId ? await client.channels.fetch(t.channelId).catch(() => null) : null;
        const okStaff = await canCloseTicket(client, t, typeC, cfg, chC, actorIdC);
        if (!okStaff) throw new Error('no_staff_role');
      }
    }
    t.status = 'closed';
    t.closedAt = Date.now();
    t.closedBy = { id: String(p.actorId || ''), name: cleanStr(p.actorName, 60) };
    t.closeReason = cleanStr(p.reason, 300) || null;
    addEvent(t, 'closed', t.closedBy.name, { reason: t.closeReason });
    pushMsg(t, 'system', '0', 'PromoBot', `أُغلقت التذكرة${t.closeReason ? ': ' + t.closeReason : ''}`);
    t.transcriptText = buildTranscript(t);
    await saveTicket(t);
    // سجل HTML واحد: يروح للأرشيف وقناة اللوق وقناة التذكرة والخاص — نفس الملف بالضبط
    let html = null;
    let htmlMember = null;
    try { html = buildTranscriptHtml(t); } catch (e) { console.error('[tickets] html build:', e.message); }
    try { htmlMember = buildTranscriptHtml(t, { member: true }); } catch (e) { console.error('[tickets] html member build:', e.message); }
    if (html) {
      try {
        const archId = isId(cfg.archiveChannelId) ? String(cfg.archiveChannelId) : null;
        const targets = [archId, cfg.logChannelId, t.channelId].filter((x, i, a) => isId(x) && a.indexOf(x) === i);
        const sentTo = [];
        for (const cid of targets) {
          const ach = await client.channels.fetch(cid).catch(() => null);
          if (!ach || !ach.isTextBased()) { console.error('[tickets] archive target unavailable:', cid); continue; }
          const isArchive = !!(archId && String(cid) === String(archId));
          const gName = (ach.guild && ach.guild.name) || '';
          const fileOut = new AttachmentBuilder(Buffer.from(html, 'utf8'), { name: `ticket-${t.localNum || t.num}.html` });
          const payload = isArchive
            ? { embeds: [archiveEmbed(t, gName, null)], files: [fileOut] }
            : { content: `أرشيف تذكرة #${t.localNum || t.num} — ${t.ownerName}`.slice(0, 1900), files: [fileOut] };
          const sent = await ach.send(payload).catch((e) => { console.error('[tickets] archive send:', cid, e.message); return null; });
          if (sent && sent.id) {
            sentTo.push(cid);
            if (isArchive) {
              // قناة الأرشيف: إمبد واحد ثابت نحدّثه لاحقاً عند وصول التقييم
              t.archiveMessageId = sent.id;
              t.archiveChannelId = String(cid);
              const att = (sent.attachments && sent.attachments.first) ? sent.attachments.first() : null;
              t.archiveUrl = att ? String(att.url) : null;
              await saveTicket(t).catch(() => {});
              if (t.archiveUrl) await sent.edit({ embeds: [archiveEmbed(t, gName, t.archiveUrl)] }).catch(() => null);
            } else if (!t.archiveMessageId) {
              t.archiveMessageId = sent.id;
              t.archiveChannelId = cid;
              await saveTicket(t).catch(() => {});
            }
          }
        }
        if (!sentTo.length) console.error('[tickets] archive failed: no channel available');
      } catch (e) { console.error('[tickets] archive failed:', e.message); }
    }
    const stClose = await applyTicketState(client, t, cfg, 'closed');
    // التقييم بالخاص: سجل التذكرة + بطاقة النجوم. لا شيء في قناة التذكرة.
    let dmSent = false;
    if (htmlMember) {
      try { dmSent = await sendRatingDm(client, t, cfg, htmlMember); } catch (e) { console.error('[tickets] rating dm:', e.message); }
    }
    if (!dmSent) {
      if (cfg.ratingDmOn === false) t.ratingState = 'off';
      else if (!(t.rating && Number(t.rating.stars))) t.ratingState = 'dm_failed';
      await saveTicket(t).catch(() => {});
      await syncArchive(client, t).catch(() => {});
    }
    const file = new AttachmentBuilder(Buffer.from(t.transcriptText, 'utf8'), { name: `ticket-${t.num}.txt` });
    await sendLog(client, cfg, {
      embeds: [new EmbedBuilder().setColor(0xffd35c)
        .setTitle(`إغلاق تذكرة #${t.num}`)
        .setDescription(`**العضو:** ${t.ownerName}\n**بواسطة:** ${t.closedBy.name}${t.closeReason ? `\n**السبب:** ${t.closeReason}` : ''}${dmSent ? '' : '\n**التقييم:** لم يُرسل بالخاص'}`)
        .setTimestamp()],
      files: [file]
    });
    return { id: t.id, number: t.num, localNum: t.localNum, status: t.status, state: stClose, ratingDm: dmSent };
  }


  if (kind === 'ticket_reopen') {
    const t = await getTicket(String(p.ticketId || ''));
    if (!t || t.deleted) throw new Error('ticket_not_found');
    if (t.status !== 'closed') throw new Error('not_closed');
    t.status = t.claimedBy ? 'claimed' : 'open';
    t.closedAt = null;
    addEvent(t, 'reopened', cleanStr(p.actorName, 60));
    pushMsg(t, 'system', '0', 'PromoBot', 'أُعيد فتح التذكرة');
    t.transcriptText = null;
    await saveTicket(t);
    const stOpen = await applyTicketState(client, t, cfg, 'open');
    return { id: t.id, number: t.num, localNum: t.localNum, status: t.status, state: stOpen, channelName: stOpen && stOpen.renamed };
  }


  if (kind === 'ticket_rate') {
    try {
    const t = await getTicket(String(p.ticketId || ''));
    if (!t || t.deleted) throw new Error('ticket_not_found');
    if (String(p.ownerId || '') !== String(t.ownerId)) throw new Error('forbidden');
    if (t.status !== 'closed') throw new Error('not_closed');
    const hasStars = p.stars != null && String(p.stars) !== '';
    const stars = hasStars ? Math.max(0, Math.min(5, Math.trunc(Number(p.stars) || 0))) : (Number(t.rating && t.rating.stars) || 0);
    if (!stars) throw new Error('bad_rating');
    const comment = p.comment != null ? cleanStr(p.comment, 500) : String((t.rating && t.rating.comment) || '');
    t.rating = { stars, comment, at: Date.now() };
    t.ratingState = 'rated';
    t.ratingDmFailed = null;
    addEvent(t, 'rated', t.ownerName, { stars });
    await saveTicket(t);
    const msgId = await postRatingLog(client, t, cfg).catch(() => null);
    await syncArchive(client, t).catch(() => {});
    console.log('[tickets] rate ok ticket=' + t.id + ' stars=' + stars + ' reason=' + (comment ? 'y' : 'n') + ' log=' + (msgId ? 'sent' : 'failed'));
    return { id: t.id, number: t.num, localNum: t.localNum, rating: t.rating, ratingMessageId: msgId };
    } catch (e) {
      console.error('[tickets] rate failed ticket=' + String(p.ticketId || '') + ' stars=' + String(p.stars) + ': ' + ((e && e.message) || e));
      throw e;
    }
  }


  if (kind === 'ticket_delete') {
    const t = await getTicket(String(p.ticketId || ''));
    if (!t) throw new Error('ticket_not_found');
    t.deleted = true;
    t.deletedAt = Date.now();
    addEvent(t, 'deleted', cleanStr(p.actorName, 60));
    await saveTicket(t);
    if (t.channelId) {
      const ch = await client.channels.fetch(t.channelId).catch(() => null);
      if (ch) await ch.delete().catch(() => {});
    }
    return { id: t.id, number: t.num, localNum: t.localNum, deleted: true };
  }


  throw new Error('unknown_ticket_kind');
}


// أوامر الفريق: تعيين قناة التقييمات، ونشر لوحة التذاكر — من داخل القناة نفسها
function cmdKey(text) {
  let t = String(text || '').trim();
  if (t.startsWith('!')) t = t.slice(1);
  t = t.replace(/[\u064B-\u065F\u0670\u0640]/g, '');
  t = t.replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  t = t.replace(/\u06CC/g, 'ي').replace(/\u06A9/g, 'ك').replace(/\u0649/g, 'ي');
  t = t.replace(/[^0-9a-zA-Z\u0600-\u06FF]+/g, ' ').trim().toLowerCase();
  return t;
}

const RATINGS_KEYS = new Set(['تقييمات', 'التقييمات', 'ratings', 'ratings channel', 'rating']);
const ARCHIVE_KEYS = new Set(['ارشيف', 'الارشيف', 'ارشفه', 'archive', 'archive channel', 'ticket archive']);
const POINTS_KEYS = new Set(['نقاط', 'النقاط', 'نقاط الاستلام', 'استلام', 'افضل فريق', 'points', 'staff points', 'top staff']);
const PANEL_KEYS = new Set(['لوحه', 'اللوحه', 'لوحة', 'اللوحة', 'panel', 'ticket panel']);

async function staffOrAdmin(client, message, cfg) {
  const member = message.member || (message.guild && message.guild.members ? await message.guild.members.fetch(message.author.id).catch(() => null) : null);
  if (!member) return false;
  try { if (member.permissions && member.permissions.has('Administrator')) return true; } catch (_) {}
  try { if (member.permissions && member.permissions.has('ManageGuild')) return true; } catch (_) {}
  const roles = new Set();
  for (const ty of (cfg.types || [])) {
    if (Array.isArray(ty.staffRoleIds)) ty.staffRoleIds.forEach((r) => roles.add(String(r)));
    if (ty.staffRoleId) roles.add(String(ty.staffRoleId));
  }
  if (cfg.staffRoleId) roles.add(String(cfg.staffRoleId));
  if (member.roles && member.roles.cache) {
    for (const rid of roles) { if (member.roles.cache.has(rid)) return true; }
  }
  return false;
}

// رد مضمون: نرسل في القناة أولاً، والرد على الرسالة كخطة بديلة (reply يفشل بصمت أحياناً)
async function say(message, text) {
  try {
    if (message.channel && typeof message.channel.send === 'function') { await message.channel.send({ content: text }); return true; }
  } catch (e) { console.error('[tickets] say send failed:', e && e.message); }
  try { await message.channel.send({ content: text, reply: { messageReference: message.id, failIfNotExists: false } }); return true; } catch (e) { console.error('[tickets] say reply failed:', e && e.message); }
  return false;
}

async function handleTicketStaffCommands(client, message, ctx) {
  const raw = String(message.content || '').trim();
  if (!raw.startsWith('!')) return false;
  const key = cmdKey(raw);
  const isRatings = RATINGS_KEYS.has(key) || key.indexOf('تقييم') >= 0 || key.indexOf('rating') >= 0;
  const isPanel = PANEL_KEYS.has(key) || key.indexOf('لوح') >= 0 || key.indexOf('panel') >= 0;
  const isArchive = ARCHIVE_KEYS.has(key) || key.indexOf('ارشيف') >= 0 || key.indexOf('archive') >= 0;
  const isPoints = POINTS_KEYS.has(key) || key.indexOf('نقاط') >= 0 || key.indexOf('points') >= 0;
  const isQuestions = /(^|\s)(اسئله|الاسئله|اسئلة|questions)(\s|$)/.test(key);
  if (!isRatings && !isPanel && !isArchive && !isPoints && !isQuestions) return false;
  const gid = message.guild ? String(message.guild.id) : '';
  if (!gid) return false;
  if (String(message.channel.topic || '').startsWith(TICKET_TOPIC)) return false;
  console.log('[tickets] staff cmd gid=' + gid + ' user=' + (message.author && message.author.id) + ' key=' + key + ' raw=' + JSON.stringify(raw));
  try {
    const cfg = await readConfig(gid);
    if (!(await staffOrAdmin(client, message, cfg))) {
      await say(message, 'هذا الأمر لفريق التذاكر أو الإدارة.');
      return true;
    }
    if (isQuestions) {
      const tokens = raw.replace(/^!/, '').trim().split(/\s+/).filter(Boolean);
      const rest = tokens.slice(1);
      const act = cmdKey(rest[0] || '');
      const types = (cfg.types || []).filter((x) => x && x.enabled !== false);
      const norm = (v) => String(v == null ? '' : v).replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
      const isOn = ['تشغيل', 'on', 'فعل', 'تفعيل'].indexOf(act) >= 0;
      const isOff = ['ايقاف', 'off', 'الغاء', 'اطفاء'].indexOf(act) >= 0;
      if (isOn || isOff) {
        const next = Object.assign({}, cfg, { questionsOn: isOn });
        await writeConfig(next);
        await say(message, isOn ? 'تم: أسئلة التذكرة مفعّلة — المودال بيسأل الأسئلة المحددة.' : 'تم: أسئلة التذكرة موقوفة — المودال بيسأل العنوان والوصف فقط.');
        return true;
      }
      if (!types.length) { await say(message, 'ما فيه أقسام مفعّلة في هذا السيرفر.'); return true; }
      const typeIdx = Number(rest[0]) ? Number(rest[0]) - 1 : -1;
      if (!act || act === 'عرض' || act === 'list' || act === '') {
        const lines = [];
        types.forEach((ty, i) => {
          const qs = Array.isArray(ty.questions) ? ty.questions : [];
          lines.push('**' + (i + 1) + ') ' + String(ty.panelLabel || ty.name || '') + '** — ' + qs.length + ' سؤال');
          qs.forEach((q, j) => lines.push('   ' + (j + 1) + '. ' + String(q.q || '').slice(0, 80)));
        });
        lines.push('');
        lines.push('الحالة: ' + (cfg.questionsOn === false ? 'موقوفة' : 'مفعّلة'));
        lines.push('الأوامر: !اسئلة اضافة <رقم القسم> <نص> · تعديل <قسم> <رقم> <نص> · حذف <قسم> <رقم> · ترتيب <قسم> <رقم> <الموضع> · ايقاف / تشغيل');
        await say(message, lines.join('\n').slice(0, 1900));
        return true;
      }
      const ty = types[typeIdx >= 0 ? typeIdx : 0];
      if (!ty) { await say(message, 'رقم القسم غير موجود.'); return true; }
      const qs = Array.isArray(ty.questions) ? ty.questions.slice() : [];
      const saveTypes = async (nextQs) => {
        const nextTypes = (cfg.types || []).map((x) => (x && x.id === ty.id ? Object.assign({}, x, { questions: nextQs }) : x));
        await writeConfig(Object.assign({}, cfg, { types: nextTypes }));
      };
      const qText = rest.slice(typeIdx >= 0 ? 2 : 1).join(' ').trim();
      if (act === 'اضافه' || act === 'اضف' || act === 'add') {
        if (!qText) { await say(message, 'اكتب نص السؤال بعد رقم القسم.'); return true; }
        if (qs.length >= 3) { await say(message, 'الحد ٣ أسئلة في المودال (ديسكورد يسمح بـ٥ حقول، منها العنوان والوصف).'); return true; }
        qs.push({ q: qText.slice(0, 160), kind: 'text', required: false });
        await saveTypes(qs);
        await say(message, 'تمت إضافة السؤال: ' + qText.slice(0, 80));
        return true;
      }
      if (act === 'تعديل' || act === 'عدل' || act === 'edit') {
        const qi = Number(rest[1]) - 1;
        const text = rest.slice(2).join(' ').trim();
        if (!(qi >= 0) || !qs[qi] || !text) { await say(message, 'الصيغة: !اسئلة تعديل <رقم القسم> <رقم السؤال> <النص>'); return true; }
        qs[qi] = Object.assign({}, qs[qi], { q: text.slice(0, 160) });
        await saveTypes(qs);
        await say(message, 'تم تعديل السؤال ' + (qi + 1) + '.');
        return true;
      }
      if (act === 'حذف' || act === 'احذف' || act === 'delete' || act === 'remove') {
        const qi = Number(rest[1]) - 1;
        if (!(qi >= 0) || !qs[qi]) { await say(message, 'الصيغة: !اسئلة حذف <رقم القسم> <رقم السؤال>'); return true; }
        const gone = qs.splice(qi, 1)[0];
        await saveTypes(qs);
        await say(message, 'تم حذف السؤال: ' + String((gone && gone.q) || '').slice(0, 80));
        return true;
      }
      if (act === 'ترتيب' || act === 'رتب' || act === 'reorder' || act === 'move') {
        const qi = Number(rest[1]) - 1;
        const to = Number(rest[2]) - 1;
        if (!(qi >= 0) || !(to >= 0) || !qs[qi] || to >= qs.length) { await say(message, 'الصيغة: !اسئلة ترتيب <رقم القسم> <رقم السؤال> <الموضع الجديد>'); return true; }
        const moved = qs.splice(qi, 1)[0];
        qs.splice(to, 0, moved);
        await saveTypes(qs);
        await say(message, 'تم ترتيب الأسئلة.');
        return true;
      }
      await say(message, 'أمر غير معروف. اكتب !اسئلة لعرض القائمة والأوامر.');
      return true;
    }
    const target = (message.mentions && message.mentions.channels && message.mentions.channels.size)
      ? message.mentions.channels.first()
      : message.channel;
    if (!target || !target.isTextBased || !target.isTextBased()) {
      await say(message, 'اختر قناة كتابية.');
      return true;
    }
    if (isPoints) {
      const map = await readStaffPoints(gid);
      const all = Object.keys(map).map((id) => ({
        staffId: id,
        name: map[id].name || id,
        points: Number(map[id].points) || 0,
        claims: Number(map[id].claims) || 0
      })).sort((a, b) => (b.points - a.points) || (b.claims - a.claims)).slice(0, 10);
      const gName = (message.guild && message.guild.name) || 'PromoBot';
      const body = all.length
        ? all.map((r, i) => `${['🥇', '🥈', '🥉'][i] || `${i + 1}.`} <@${r.staffId}> — **${r.points}** نقطة`).join('\n')
        : 'ما فيه استلامات مسجّلة في هذا السيرفر بعد.';
      await message.channel.send({
        embeds: [new EmbedBuilder()
          .setColor(0x00ff5e)
          .setTitle('🏆 نقاط الاستلام — هذا السيرفر')
          .setDescription(body.slice(0, 3500))
          .setFooter({ text: `${gName} · النقاط تُحسب لكل سيرفر لحاله` })
          .setTimestamp()]
      }).catch(() => null);
    } else if (isArchive) {
      cfg.archiveChannelId = String(target.id);
      await writeConfig(cfg);
      await say(message, `تم: أرشيف التذاكر ينزل في <#${target.id}> من الآن — كل تذكرة تنقفل يجيها إمبد فيه المستلم والتقييم والسبب ورابط الأرشيف.`);
    } else if (isRatings) {
      cfg.ratingsChannelId = String(target.id);
      await writeConfig(cfg);
      await say(message, `تم: تقييمات التذاكر تنزل في <#${target.id}> من الآن.`);
    } else {
      const r = await publishPanel(client, cfg, String(target.id));
      const enabled = (cfg.types || []).filter((x) => x && x.enabled !== false).length;
      await say(message, `تم نشر لوحة التذاكر في <#${r.channelId}>${enabled ? '' : ' — ما فيه أقسام مفعّلة، فعّلها من اللوحة.'}`);
    }
    if (typeof ctx.syncNow === 'function') ctx.syncNow();
    return true;
  } catch (e) {
    console.error('[tickets] staff cmd failed:', e && e.message);
    await say(message, 'تعذّر تنفيذ الأمر، جرّب مرة ثانية.');
    return true;
  }
}


// ===== رسائل ديسكورد داخل التذكرة =====
async function onMessage(client, message, ctx) {
  try {
    if (!message || !message.channel) return;
    if (message.author && message.author.bot) return;
    if (message.guild && await handleTicketStaffCommands(client, message, ctx)) return;
    const topic = String(message.channel.topic || '');
    if (!topic.startsWith(TICKET_TOPIC)) return;
    const id = topic.slice(TICKET_TOPIC.length).trim();
    const t = await getTicket(id);
    if (!t || t.deleted) return;
    const body = String(message.content || '').trim();
    const attach = message.attachments && message.attachments.size ? [...message.attachments.values()].map((a) => a.url).join(' ') : '';
    if (!body && !attach) return;
    // chatclose-v1: موظف يكتب جملة إغلاق داخل قناة التذكرة
    try {
      const _k = cmdKey(body);
      const _ask = /^(اقفل|اغلق|اقفلو|اغلقو|اقفلها|اغلقها|تم الاغلاق|تم اقفال|close)( |$)/.test(_k);
      if (_ask && t.status !== "closed" && message.guild) {
        const _cfg = await readConfig(message.guild.id).catch(() => null);
        // chatclose-v2
        let _ok = _cfg ? await staffOrAdmin(client, message, _cfg).catch(() => false) : false;
        if (!_ok && t.claimedBy && String(t.claimedBy.id) === String(message.author.id)) _ok = true;
        try { console.log("[chatclose] ask=" + _ask + " ok=" + _ok + " status=" + t.status + " member=" + (message.member ? "y" : "n") + " perms=" + (message.member && message.member.permissions ? "y" : "n")); } catch (_) {}
        if (_ok) {
          const _name = (message.member && (message.member.displayName || (message.member.user && message.member.user.username))) || (message.author && message.author.username) || "discord";
          pushMsg(t, "discord", message.author.id, _name, body.slice(0, 4000));
          await saveTicket(t).catch(() => {});
          await message.channel.send({ content: "تم إغلاق التذكرة من المحادثة." }).catch(() => {});
          await runJob("ticket_close", { ticketId: t.id, actorId: message.author.id, actorName: _name, reason: "من المحادثة" }, ctx);
          await refreshCard(client, t.id);
          if (typeof ctx.syncNow === "function") ctx.syncNow();
          return;
        }
      }
    } catch (_) {}

    const name = (message.member && (message.member.displayName || (message.member.user && message.member.user.username))) || (message.author && message.author.username) || 'discord';
    pushMsg(t, 'discord', message.author.id, name, (body + (attach ? (body ? '\n' : '') + attach : '')).slice(0, 4000));
    t.unreadUser = (Number(t.unreadUser) || 0) + 1;
    await saveTicket(t);
    if (typeof ctx.syncNow === 'function') ctx.syncNow();
  } catch (e) {
    console.error('[tickets] message:', e.message);
  }
}


// ===== لوحة ديسكورد: أزرار/قائمة/Modal =====
function openModal(type, cfg) {
  const modal = new ModalBuilder().setCustomId(`tkmodal_${type.id}`).setTitle(`تذكرة: ${type.name}`.slice(0, 45));
  const title = new TextInputBuilder().setCustomId('f_title').setLabel('عنوان التذكرة').setStyle(TextInputStyle.Short).setMaxLength(100).setRequired(true);
  const desc = new TextInputBuilder().setCustomId('f_desc').setLabel('اشرح مشكلتك').setStyle(TextInputStyle.Paragraph).setMaxLength(1000).setRequired(true);
  modal.addComponents(new ActionRowBuilder().addComponents(title), new ActionRowBuilder().addComponents(desc));
  // المودال يحمل text/paragraph فقط (سقف ديسكورد ٥ حقول، منها عنوان ووصف)
  const qs = (cfg && cfg.questionsOn === false) ? [] : (type.questions || []).filter((q) => q.kind === 'text' || q.kind === 'paragraph').slice(0, 3);
  for (let i = 0; i < qs.length; i++) {
    const q = qs[i];
    const input = new TextInputBuilder()
      .setCustomId('f_q' + i)
      .setLabel(q.q.slice(0, 45))
      .setStyle(q.kind === 'paragraph' || q.q.length > 40 ? TextInputStyle.Paragraph : TextInputStyle.Short)
      .setRequired(q.required !== false)
      .setMaxLength(500);
    modal.addComponents(new ActionRowBuilder().addComponents(input));
  }
  return { modal, asked: qs };
}


async function onInteractionInner(client, interaction, ctx) {
  if (!interaction) return false;
  const cid = String(interaction.customId || '');


  // أزرار ولوحة
  if (interaction.isButton && interaction.isButton()) {
    if (cid.startsWith('tkrq_yes_') || cid.startsWith('tkrq_no_')) {
      await interaction.deferReply({ ephemeral: true }).catch(() => {});
      const yes = cid.startsWith('tkrq_yes_');
      const ticketId = cid.replace(/^tkrq_(yes|no)_/, '');
      const who = interaction.user ? interaction.user.id : '';
      const t = await getTicket(ticketId);
      if (!t || t.deleted) { await interaction.editReply({ content: 'التذكرة غير موجودة.' }).catch(() => {}); return true; }
      if (who !== t.ownerId) { await interaction.editReply({ content: 'هذا الطلب لصاحب التذكرة فقط.' }).catch(() => {}); return true; }
      if (yes) {
        await interaction.editReply({ content: 'تم، بنغلق التذكرة الآن.' }).catch(() => {});
        await runJob('ticket_close', { ticketId, actorId: who, actorName: (interaction.user && interaction.user.username) || 'العضو', reason: 'طلب إغلاق مقبول', ownerAccepted: true }, { client }).catch((e) => console.error('[tickets] close request accept:', e.message));
      } else {
        const t2 = await getTicket(ticketId);
        if (t2) { t2.closeRequest = null; await saveTicket(t2); }
        await interaction.editReply({ content: 'تمام، التذكرة بتظل مفتوحة.' }).catch(() => {});
        if (interaction.message) await interaction.message.edit({ components: [] }).catch(() => {});
      }
      return true;
    }
    if (cid.startsWith('tkrt_')) {
      // نأكد التفاعل أولاً (٣ ثوانٍ) قبل أي قراءة من المخزن
      await interaction.deferUpdate().catch(() => {});
      const parts = cid.split('_');
      const stars = Math.trunc(Number(parts[1]) || 0);
      const ticketId = parts.slice(2).join('_');
      const t = await getTicket(ticketId);
      if (!t || t.deleted) { await interaction.followUp({ content: 'التذكرة غير موجودة.', ephemeral: true }).catch(() => {}); return true; }
      if (String(interaction.user.id) !== String(t.ownerId)) { await interaction.followUp({ content: 'التقييم لصاحب التذكرة فقط.', ephemeral: true }).catch(() => {}); return true; }
      if (t.status !== 'closed') { await interaction.followUp({ content: 'التقييم يكون بعد إغلاق التذكرة.', ephemeral: true }).catch(() => {}); return true; }
      try {
        await runJob('ticket_rate', { ticketId: t.id, ownerId: t.ownerId, stars }, ctx);
        const t2 = (await getTicket(t.id)) || t;
        const guild = client.guilds.cache.get(String(t2.guildId)) || null;
        const gName = guild ? guild.name : 'PromoBot';
        if (interaction.message) {
          await interaction.message.edit({ embeds: [ratingDmEmbed(t2, stars, gName)], components: ratingDmComponents(t2, stars) }).catch(() => {});
        }
        const cfgR = await readConfig(t2.guildId);
        if (cfgR.ratingReasonOn !== false) await askRatingReason(interaction.user, t2);
        if (typeof ctx.syncNow === 'function') ctx.syncNow();
      } catch (e) {
        console.error('[tickets] rate:', e.message);
        await interaction.followUp({ content: 'تعذّر حفظ التقييم، جرّب مرة ثانية.', ephemeral: true }).catch(() => {});
      }
      return true;
    }
    if (cid.startsWith('tkrm_')) {
      const ticketId = cid.slice(5);
      const t = await getTicket(ticketId);
      if (!t || t.deleted) { await interaction.reply({ content: 'التذكرة غير موجودة.', ephemeral: true }).catch(() => {}); return true; }
      if (String(interaction.user.id) !== String(t.ownerId)) { await interaction.reply({ content: 'التقييم لصاحب التذكرة فقط.', ephemeral: true }).catch(() => {}); return true; }
      const modal = new ModalBuilder().setCustomId(('tkrm_' + t.id).slice(0, 100)).setTitle('سبب التقييم');
      modal.addComponents(new ActionRowBuilder().addComponents(
        new TextInputBuilder().setCustomId('f_reason').setLabel('سبب التقييم (اختياري)').setStyle(TextInputStyle.Paragraph).setRequired(false).setMaxLength(500)
      ));
      await interaction.showModal(modal).catch(() => {});
      return true;
    }
    if (cid.startsWith('tkrs_')) {
      const ticketId = cid.slice(5);
      await interaction.update({ embeds: [new EmbedBuilder().setColor(0x00ff5e).setDescription('تم، شكرًا لك 🌿')], components: [] }).catch(() => {});
      try {
        const tSkip = await getTicket(ticketId);
        if (tSkip && !tSkip.deleted && String(interaction.user.id) === String(tSkip.ownerId)) {
          const hasStars = Number(tSkip.rating && tSkip.rating.stars) || 0;
          tSkip.ratingState = hasStars ? 'rated' : 'skipped';
          if (!hasStars) tSkip.ratingSkippedAt = Date.now();
          await saveTicket(tSkip);
          await syncArchive(client, tSkip).catch(() => {});
          if (typeof ctx.syncNow === 'function') ctx.syncNow();
        }
      } catch (e) { console.error('[tickets] skip:', e && e.message); }
      return true;
    }
    if (cid.startsWith('tkopen_')) {
      const gidOpen = String(interaction.guildId || '');
      const cached = gidOpen ? cfgCache.get(gidOpen) : null;
      if (cached && cached.cfg) {
        const cfgC = cached.cfg;
        const typeC = (cfgC.types || []).find((x) => x.id === cid.slice(7));
        if (!typeC) { await interaction.reply({ content: 'هذا القسم غير موجود.', ephemeral: true }).catch(() => {}); return true; }
        const { modal: modalC } = openModal(typeC, cfgC);
        await interaction.showModal(modalC).catch(() => {});
        return true;
      }
      const cfg = await readConfig(interaction.guildId);
      const type = (cfg.types || []).find((x) => x.id === cid.slice(7));
      if (!type) { await interaction.reply({ content: 'هذا القسم غير موجود.', ephemeral: true }).catch(() => {}); return true; }
      const { modal } = openModal(type, cfg);
      await interaction.showModal(modal).catch(() => {});
      return true;
    }
    if (cid.startsWith('tkt_')) {
      const parts = cid.split('_');
      const action = parts[1];
      const ticketId = parts.slice(2).join('_');
      const staffName = (interaction.member && (interaction.member.displayName || (interaction.member.user && interaction.member.user.username))) || interaction.user.username;
      try {
        if (action === 'claim') {
          await interaction.deferReply({ ephemeral: true }).catch(() => {});
          const claimRes = await runJob('ticket_claim', { ticketId, staffId: interaction.user.id, staffName }, ctx).catch(() => null);
          const myPts = claimRes && claimRes.points != null ? Number(claimRes.points) || 0 : null;
          await interaction.editReply({ content: `تم استلام التذكرة بواسطة ${staffName}.` + (myPts != null ? `\n🏆 نقاطك في هذا السيرفر: **${myPts}**` : '') }).catch(() => {});
          await refreshCard(client, ticketId);
          if (typeof ctx.syncNow === 'function') ctx.syncNow();
          return true;
        }
        if (action === 'close') {
          await interaction.deferReply({ ephemeral: true }).catch(() => {});
          await runJob('ticket_close', { ticketId, actorId: interaction.user.id, actorName: staffName, reason: 'من ديسكورد' }, ctx);
          await interaction.editReply({ content: 'تم إغلاق التذكرة.' }).catch(() => {});
          if (typeof ctx.syncNow === 'function') ctx.syncNow();
          return true;
        }
        if (action === 'reopen') {
          await interaction.deferReply({ ephemeral: true }).catch(() => {});
          let note = 'تم إعادة فتح التذكرة.';
          try {
            const res = await Promise.race([
              runJob('ticket_reopen', { ticketId, actorId: interaction.user.id, actorName: staffName }, ctx),
              new Promise((_, rej) => { const t = setTimeout(() => rej(new Error('timeout')), 9000); if (t.unref) t.unref(); })
            ]);
            if (res && res.channelName === null) note = 'تم إعادة فتح التذكرة، لكن تعذّر تغيير اسم القناة — جرّب مرة ثانية أو غيّره يدوياً.';
          } catch (e) {
            note = (e && e.message === 'timeout')
              ? 'تم إرسال طلب إعادة الفتح لكن التحديث تأخر — تحقق من اسم القناة والأزرار.'
              : ('تعذّر إعادة فتح التذكرة: ' + ((e && e.message) || 'خطأ غير معروف'));
          }
          await interaction.editReply({ content: note }).catch(() => {});
          if (typeof ctx.syncNow === 'function') ctx.syncNow();
          return true;
        }
        if (action === 'rm') {
          const modal = new ModalBuilder().setCustomId(`tkrmm_${ticketId}`).setTitle('إزالة عضو من التذكرة');
          modal.addComponents(new ActionRowBuilder().addComponents(
            new TextInputBuilder().setCustomId('f_user').setLabel('آي دي العضو').setStyle(TextInputStyle.Short).setRequired(true).setMaxLength(25)
          ));
          await interaction.showModal(modal).catch(() => {});
          return true;
        }
        if (action === 'closem') {
          const modal = new ModalBuilder().setCustomId(`tkclosem_${ticketId}`).setTitle('إغلاق التذكرة');
          modal.addComponents(new ActionRowBuilder().addComponents(
            new TextInputBuilder().setCustomId('f_reason').setLabel('سبب الإغلاق').setStyle(TextInputStyle.Paragraph).setRequired(false).setMaxLength(300)
          ));
          await interaction.showModal(modal).catch(() => {});
          return true;
        }
        if (action === 'star') {
          await interaction.deferUpdate().catch(() => {});
          const stars = Math.trunc(Number(parts[2]) || 0);
          const tid = parts.slice(3).join('_');
          try {
            const t = await getTicket(tid);
            if (!t) { await interaction.editReply({ content: 'التذكرة غير موجودة.' }).catch(() => {}); return true; }
            if (String(interaction.user.id) !== t.ownerId) { await interaction.editReply({ content: 'التقييم لصاحب التذكرة فقط.' }).catch(() => {}); return true; }
            await runJob('ticket_rate', { ticketId: tid, ownerId: t.ownerId, stars }, ctx);
            await interaction.editReply({ content: `تم حفظ تقييمك: ${stars}/5 — شكراً لك.`, components: [] }).catch(() => {});
            if (typeof ctx.syncNow === 'function') ctx.syncNow();
          } catch (e) {
            await interaction.editReply({ content: 'تعذّر حفظ التقييم: ' + ((e && e.message) || 'خطأ') }).catch(() => {});
          }
          return true;
        }
        if (action === 'add') {
          const modal = new ModalBuilder().setCustomId(`tkaddm_${ticketId}`).setTitle('إضافة عضو للتذكرة');
          modal.addComponents(new ActionRowBuilder().addComponents(
            new TextInputBuilder().setCustomId('f_user').setLabel('آي دي العضو').setStyle(TextInputStyle.Short).setRequired(true).setMaxLength(25)
          ));
          await interaction.showModal(modal).catch(() => {});
          return true;
        }
      } catch (e) {
        const _m = { content: errText(e) };
        if (interaction.deferred || interaction.replied) await interaction.editReply(_m).catch(() => {});
        else await interaction.reply(Object.assign({ ephemeral: true }, _m)).catch(() => {});
        return true;
      }
    }
    return false;
  }


  // قائمة اختيار النوع
  if (interaction.isStringSelectMenu && interaction.isStringSelectMenu()) {
    if (cid.startsWith('tkq_')) {
      const rest = cid.slice(4);
      const sep = rest.indexOf('_');
      const ticketId = sep > 0 ? rest.slice(0, sep) : rest;
      const qid = sep > 0 ? rest.slice(sep + 1) : '';
      const t = await getTicket(ticketId);
      if (!t || t.deleted) { await interaction.reply({ content: 'التذكرة غير موجودة.', ephemeral: true }).catch(() => {}); return true; }
      const val = Array.isArray(interaction.values) ? interaction.values.join('، ') : '';
      t.answers = Array.isArray(t.answers) ? t.answers : [];
      const cfgQ = await readConfig(t.guildId);
      const typeQ = (cfgQ.types || []).find((x) => x.id === t.typeId);
      const qDef = typeQ ? (typeQ.questions || []).find((q) => q.id === qid) : null;
      const label = qDef ? qDef.q : qid;
      const found = t.answers.find((a) => a.q === label);
      if (found) found.a = val; else t.answers.push({ q: label, a: val });
      pushMsg(t, 'user', interaction.user ? interaction.user.id : t.ownerId, (interaction.user && interaction.user.username) || t.ownerName, `${label}: ${val}`);
      await saveTicket(t);
      await interaction.reply({ content: 'تم تسجيل إجابتك.', ephemeral: true }).catch(() => {});
      return true;
    }
    if (cid.startsWith('tktm_')) {
      const ticketId = cid.slice(5);
      const action = String((interaction.values && interaction.values[0]) || '');
      // الإجراءات اللي تفتح مودال: نفتحها فوراً قبل أي قراءة (نافذة الـ٣ ثواني)
      if (action === 'add' || action === 'rm') {
        const isAdd = action === 'add';
        const modal = new ModalBuilder().setCustomId(((isAdd ? 'tkaddm_' : 'tkrmm_') + ticketId).slice(0, 100)).setTitle(isAdd ? 'إضافة عضو للتذكرة' : 'إزالة عضو من التذكرة');
        modal.addComponents(new ActionRowBuilder().addComponents(
          new TextInputBuilder().setCustomId('f_user').setLabel('آي دي العضو').setStyle(TextInputStyle.Short).setRequired(true).setMaxLength(25)
        ));
        await interaction.showModal(modal).catch(() => {});
        return true;
      }
      if (action === 'note') {
        const modal = new ModalBuilder().setCustomId(('tknt_' + ticketId).slice(0, 100)).setTitle('ملاحظة داخلية');
        modal.addComponents(new ActionRowBuilder().addComponents(
          new TextInputBuilder().setCustomId('f_note').setLabel('الملاحظة (لا تظهر للعضو)').setStyle(TextInputStyle.Paragraph).setRequired(true).setMaxLength(1000)
        ));
        await interaction.showModal(modal).catch(() => {});
        return true;
      }
      await interaction.deferReply({ ephemeral: true }).catch(() => {});
      const t = await getTicket(ticketId);
      if (!t || t.deleted) { await interaction.editReply({ content: 'التذكرة غير موجودة.' }).catch(() => {}); return true; }
      if (t.status === 'closed') { await interaction.editReply({ content: 'التذكرة مغلقة.' }).catch(() => {}); return true; }
      const cfgM = await readConfig(t.guildId);
      const typeM = (cfgM.types || []).find((x) => x.id === t.typeId) || null;
      const chM = t.channelId ? await client.channels.fetch(t.channelId).catch(() => null) : null;
      const okStaff = await canHandleTicket(client, t.guildId, interaction.user.id, typeM, cfgM, chM);
      const staffNameM = (interaction.member && (interaction.member.displayName || (interaction.member.user && interaction.member.user.username))) || (interaction.user && interaction.user.username) || 'الفريق';
      if (!okStaff) { await interaction.reply({ content: 'هذي الإجراءات لفريق التذاكر فقط.', ephemeral: true }).catch(() => {}); return true; }
      if (action === 'claim' || action === 'unclaim') {
        try {
          await runJob(action === 'claim' ? 'ticket_claim' : 'ticket_unclaim', { ticketId: t.id, staffId: interaction.user.id, staffName: staffNameM }, ctx);
          await interaction.editReply({ content: action === 'claim' ? `تم استلام التذكرة بواسطة ${staffNameM}.` : 'تم إلغاء الاستلام، رجعت التذكرة للفريق.' }).catch(() => {});
          await resetCard(client, t.id);
          if (typeof ctx.syncNow === 'function') ctx.syncNow();
        } catch (e) {
          const msg = String((e && e.message) || '');
          const out = errText(e);
          await interaction.editReply({ content: out }).catch(() => {});
        }
        return true;
      }
      if (action === 'add') {
        const modal = new ModalBuilder().setCustomId(('tkaddm_' + t.id).slice(0, 100)).setTitle('إضافة عضو للتذكرة');
        modal.addComponents(new ActionRowBuilder().addComponents(
          new TextInputBuilder().setCustomId('f_user').setLabel('آي دي العضو').setStyle(TextInputStyle.Short).setRequired(true).setMaxLength(25)
        ));
        await interaction.showModal(modal).catch(() => {});
        return true;
      }
      if (action === 'rm') {
        const modal = new ModalBuilder().setCustomId(('tkrmm_' + t.id).slice(0, 100)).setTitle('إزالة عضو من التذكرة');
        modal.addComponents(new ActionRowBuilder().addComponents(
          new TextInputBuilder().setCustomId('f_user').setLabel('آي دي العضو').setStyle(TextInputStyle.Short).setRequired(true).setMaxLength(25)
        ));
        await interaction.showModal(modal).catch(() => {});
        return true;
      }
      await interaction.reply({ content: 'إجراء غير معروف.', ephemeral: true }).catch(() => {});
      return true;
    }
    if (cid !== 'tkselect') return false;
    const cfg = await readConfig(interaction.guildId);
    const type = (cfg.types || []).find((x) => x.id === interaction.values[0]);
    if (!type) { await interaction.reply({ content: 'هذا القسم غير موجود.', ephemeral: true }).catch(() => {}); return true; }
    const { modal } = openModal(type, cfg);
    await interaction.showModal(modal).catch(() => {});
    return true;
  }


  // إرسال الـModal (فتح تذكرة)
  if (interaction.isModalSubmit && interaction.isModalSubmit()) {
    const cfg = await readConfig(interaction.guildId);
    if (cid.startsWith('tkclosem_')) {
      const ticketId = cid.slice(9);
      const staffName = (interaction.member && (interaction.member.displayName || (interaction.member.user && interaction.member.user.username))) || interaction.user.username;
      let reason = '';
      try { reason = String(interaction.fields.getTextInputValue('f_reason') || '').trim(); } catch (_) {}
      // نأكد التفاعل فوراً: الإغلاق ياخذ أكثر من ٣ ثواني (قفل الروم + الأرشفة) فينتهي التوكن
      await interaction.deferReply({ ephemeral: true }).catch(() => {});
      try {
        await runJob('ticket_close', { ticketId, actorId: interaction.user.id, actorName: staffName, reason }, ctx);
        await interaction.editReply({ content: 'تم إغلاق التذكرة.' }).catch(() => {});
        try { await ensurePanel(client, await readConfig(interaction.guildId), 'ticket_close'); } catch (_) {}
        if (typeof ctx.syncNow === 'function') ctx.syncNow();
      } catch (e) {
        await interaction.editReply({ content: errText(e) }).catch(() => {});
      }
      return true;
    }
    if (cid.startsWith('tkrmm_')) {
      const ticketId = cid.slice(6);
      const staffName = (interaction.member && (interaction.member.displayName || (interaction.member.user && interaction.member.user.username))) || interaction.user.username;
      await interaction.deferReply({ ephemeral: true }).catch(() => {});
      try {
        const userId = String(interaction.fields.getTextInputValue('f_user') || '').replace(/[^0-9]/g, '');
        await runJob('ticket_removemember', { ticketId, userId, actorName: staffName }, ctx);
        await resetCard(client, ticketId);
        await interaction.editReply({ content: `أُزيل <@${userId}> من التذكرة.` }).catch(() => {});
        if (typeof ctx.syncNow === 'function') ctx.syncNow();
      } catch (e) {
        await interaction.editReply({ content: errText(e) }).catch(() => {});
      }
      return true;
    }
    if (cid.startsWith('tkrm_')) {
      const ticketId = cid.slice(5);
      const t = await getTicket(ticketId);
      if (!t || t.deleted) { await interaction.reply({ content: 'التذكرة غير موجودة.', ephemeral: true }).catch(() => {}); return true; }
      if (String(interaction.user.id) !== String(t.ownerId)) { await interaction.reply({ content: 'التقييم لصاحب التذكرة فقط.', ephemeral: true }).catch(() => {}); return true; }
      let reason = '';
      try { reason = String(interaction.fields.getTextInputValue('f_reason') || '').trim(); } catch (_) {}
      await interaction.deferReply({ ephemeral: true }).catch(() => {});
      try {
        if (reason) await runJob('ticket_rate', { ticketId: t.id, ownerId: t.ownerId, stars: (t.rating && t.rating.stars) || 0, comment: reason }, ctx);
        await interaction.editReply({ content: reason ? 'شكرًا لك، وصلنا سبب تقييمك.' : 'التقييم محفوظ، شكرًا لك.' }).catch(() => {});
        if (typeof ctx.syncNow === 'function') ctx.syncNow();
      } catch (e) { await interaction.editReply({ content: 'تعذّر حفظ السبب.' }).catch(() => {}); }
      return true;
    }
    if (cid.startsWith('tknt_')) {
      const ticketId = cid.slice(5);
      const staffNameN = (interaction.member && (interaction.member.displayName || (interaction.member.user && interaction.member.user.username))) || interaction.user.username;
      let body = '';
      try { body = String(interaction.fields.getTextInputValue('f_note') || '').trim(); } catch (_) {}
      await interaction.deferReply({ ephemeral: true }).catch(() => {});
      try {
        await runJob('ticket_note', { ticketId, body, authorId: interaction.user.id, authorName: staffNameN }, ctx);
        await resetCard(client, ticketId);
        await interaction.editReply({ content: 'تم حفظ الملاحظة — للفريق فقط، ما تنرسل للعضو.' }).catch(() => {});
        if (typeof ctx.syncNow === 'function') ctx.syncNow();
      } catch (e) {
        await interaction.editReply({ content: errText(e) }).catch(() => {});
      }
      return true;
    }
    if (cid.startsWith('tkaddm_')) {
      const ticketId = cid.slice(7);
      const staffName = (interaction.member && (interaction.member.displayName || (interaction.member.user && interaction.member.user.username))) || interaction.user.username;
      await interaction.deferReply({ ephemeral: true }).catch(() => {});
      try {
        const userId = String(interaction.fields.getTextInputValue('f_user') || '').replace(/[^0-9]/g, '');
        await runJob('ticket_addmember', { ticketId, userId, actorName: staffName }, ctx);
        await resetCard(client, ticketId);
        await interaction.editReply({ content: `أُضيف <@${userId}> إلى التذكرة.` }).catch(() => {});
        if (typeof ctx.syncNow === 'function') ctx.syncNow();
      } catch (e) {
        await interaction.editReply({ content: errText(e) }).catch(() => {});
      }
      return true;
    }
    if (!cid.startsWith('tkmodal_')) return false;
    console.log('[tickets] tkmodal reached cid=' + cid + ' user=' + (interaction.user && interaction.user.id) + ' guild=' + interaction.guildId);
    const type = (cfg.types || []).find((x) => x.id === cid.slice(8));
    if (!type) { await interaction.reply({ content: 'هذا القسم غير موجود.', ephemeral: true }).catch(() => {}); return true; }
    const asked = (type.questions || []).slice(0, 3);
    const answers = [];
    for (let i = 0; i < asked.length; i++) {
      let val = '';
      try { val = String(interaction.fields.getTextInputValue('f_q' + i) || '').trim(); } catch (_) { val = ''; }
      if (val) answers.push({ q: asked[i].q, a: val });
    }
    const ownerName = (interaction.member && (interaction.member.displayName || (interaction.member.user && interaction.member.user.username))) || interaction.user.username;
    await interaction.deferReply({ ephemeral: true }).catch(() => {});
    try {
      const r = await runJob('ticket_create', {
        ownerId: interaction.user.id,
        ownerName,
        typeId: type.id,
        guildId: interaction.guildId,
        title: String(interaction.fields.getTextInputValue('f_title') || '').trim(),
        desc: String(interaction.fields.getTextInputValue('f_desc') || '').trim(),
        answers,
        askedLabels: asked.map((q) => q.q),
        source: 'discord'
      }, ctx);
      await interaction.editReply({ content: `تم فتح تذكرتك #${r.num}${r.channelId ? ` — <#${r.channelId}>` : ''}` }).catch(async () => {
        await interaction.followUp({ content: `تم فتح تذكرتك #${r.num}${r.channelId ? ` — <#${r.channelId}>` : ''}`, ephemeral: true }).catch(() => {});
      });
      try { await ensurePanel(client, await readConfig(interaction.guildId), 'ticket_create'); } catch (_) {}
      if (typeof ctx.syncNow === 'function') ctx.syncNow();
    } catch (e) {
      const msg = String(e.message || e);
      const map = {
        too_many_open: `وصلت الحد الأقصى للتذاكر المفتوحة (${cfg.maxOpen}).`,
        cooldown: 'انتظر قليلاً قبل فتح تذكرة جديدة.',
        title_short: 'العنوان قصير جداً.',
        desc_short: 'الوصف قصير جداً.'
      };
      let out = map[msg];
      if (!out && msg.startsWith('duplicate_open')) {
        const dupId = msg.split(':')[1];
        let dupCh = null;
        try { const dup = dupId ? await getTicket(dupId) : null; dupCh = dup && dup.channelId ? dup.channelId : null; } catch (_) {}
        out = dupCh ? `عندك تذكرة مفتوحة من نفس النوع: <#${dupCh}>` : 'عندك تذكرة مفتوحة من نفس النوع — افتحها من قناتك.';
      }
      if (!out && msg.startsWith('answer_required')) out = 'أكمل الأسئلة المطلوبة.';
      if (!out && msg.includes('no_staff_role')) out = 'ما عندك رتبة فريق هذا النوع.';
      const line = out || 'تعذّر فتح التذكرة، جرّب مرة ثانية.';
      await interaction.editReply({ content: line }).catch(async () => {
        await interaction.followUp({ content: line, ephemeral: true }).catch(() => {});
      });
    }
    return true;
  }
  return false;
}


// تذكيرات التذاكر: رد أول للفريق، خمول، وقبل الإغلاق التلقائي — تُنادى كل ٥ دقائق
async function tickReminders(client) {
  if (!client || !client.guilds) return 0;
  let sent = 0;
  let all = [];
  try { all = await listAll(); } catch (_) { return 0; }
  const now = Date.now();
  for (const t of all) {
    try {
      if (!t || t.deleted || t.status === 'closed' || !t.channelId) continue;
      const cfg = await readConfig(t.guildId);
      const ch = await client.channels.fetch(t.channelId).catch(() => null);
      if (!ch || !ch.isTextBased()) continue;

      // (أُلغي) الإغلاق التلقائي عند انتهاء مهلة طلب الإغلاق — التذكرة تبقى مفتوحة، والإغلاق يدوي فقط
      if (cfg.remindersOn === false) continue;
      const type = (cfg.types || []).find((x) => x.id === t.typeId) || null;
      const staffRoles = (type && Array.isArray(type.staffRoleIds) && type.staffRoleIds.length)
        ? type.staffRoleIds.slice(0, 20)
        : (cfg.staffRoleId ? [cfg.staffRoleId] : []);
      const staffPing = staffRoles.map((r) => `<@&${r}>`).join(' ');
      const created = Number(t.createdAt) || 0;
      const lastAct = Number(t.updatedAt) || created;

      // ١) ما فيه رد من الفريق خلال firstReplyRemindMin
      if (cfg.firstReplyRemindMin > 0 && !Number(t.staffRepliedAt) && created && now - created >= cfg.firstReplyRemindMin * 60000) {
        const lastAt = Number(t.remFirstReplyAt) || 0;
        if (now - lastAt >= cfg.firstReplyRemindMin * 60000) {
          await ch.send({ content: `${staffPing} تذكرة #${t.num} ما أحد رد عليها من ${cfg.firstReplyRemindMin} دقيقة.`.slice(0, 1900) }).catch(() => {});
          t.remFirstReplyAt = now;
          await saveTicket(t);
          sent++;
        }
      }

      // ٢) خمول: آخر نشاط أقدم من staleRemindHours
      if (cfg.staleRemindHours > 0 && lastAct && now - lastAct >= cfg.staleRemindHours * 3600000) {
        const lastAt = Number(t.remStaleAt) || 0;
        if (now - lastAt >= cfg.staleRemindHours * 3600000) {
          await ch.send({ content: `${staffPing} تذكرة #${t.num} بدون نشاط من ${cfg.staleRemindHours} ساعة — تبي إغلاق؟`.slice(0, 1900) }).catch(() => {});
          t.remStaleAt = now;
          await saveTicket(t);
          sent++;
        }
      }

      // ٣) قبل الإغلاق التلقائي بـwarnBeforeCloseMin
      if (cfg.autoCloseHours > 0 && cfg.warnBeforeCloseMin > 0 && created) {
        const due = created + cfg.autoCloseHours * 3600000;
        if (now >= due - cfg.warnBeforeCloseMin * 60000 && now < due && !Number(t.remWarnAt)) {
          await ch.send({ content: `<@${t.ownerId}> تذكرة #${t.num} بتنغلق تلقائياً بعد ${cfg.warnBeforeCloseMin} دقيقة إذا ما صار نشاط.` }).catch(() => {});
          t.remWarnAt = now;
          await saveTicket(t);
          sent++;
        }
      }
    } catch (e) { console.error('[tickets] reminder:', e.message); }
  }
  if (sent) console.log('[tickets] reminders sent', sent);
  return sent;
}


// توزيع دوري: يختار عضو من رتب الدعم بالتناوب ويسنده
async function roundRobinAssign(client, t, cfg) {
  const roles = (cfg.roundRobinRoleIds || []).slice(0, 20);
  if (!roles.length || !client) return null;
  const gid = String(t.guildId || '');
  const idx = await withGuildLock('rr_' + gid, async () => {
    const db = newDb('ticket_numbers');
    const key = 'rr_' + gid;
    const cur = Number(await db.get(key)) || 0;
    await db.set(key, cur + 1);
    return cur;
  });
  const guild = client.guilds.cache.get(gid) || await client.guilds.fetch(gid).catch(() => null);
  if (!guild) return null;
  let pool = [];
  try {
    const fetched = await guild.members.fetch({ limit: 200 });
    pool = fetched.filter((m) => !m.user.bot && roles.some((r) => m.roles.cache.has(r))).map((m) => m.id);
  } catch (_) {
    pool = guild.members.cache.filter((m) => !m.user.bot && roles.some((r) => m.roles.cache.has(r))).map((m) => m.id);
  }
  if (!pool.length) { console.log('[tickets] roundRobin: ما فيه عضو بالرتب المحددة guild=' + gid); return null; }
  const pick = pool[idx % pool.length];
  const member = await guild.members.fetch(pick).catch(() => null);
  const name = member ? (member.displayName || member.user.username) : pick;
  t.assignedTo = { id: pick, name, at: Date.now(), by: 'roundRobin', byName: 'التوزيع الدوري' };
  if (!t.claimedBy) t.claimedBy = { id: pick, name, at: Date.now() };
  if (t.status === 'open') t.status = 'claimed';
  addEvent(t, 'assigned', 'التوزيع الدوري', { to: pick });
  pushMsg(t, 'system', '0', 'PromoBot', `أُسندت التذكرة تلقائياً إلى ${name} (توزيع دوري)`);
  await saveTicket(t);
  if (t.channelId) {
    const ch = await client.channels.fetch(t.channelId).catch(() => null);
    if (ch && ch.isTextBased()) {
      await ch.permissionOverwrites.edit(pick, { ViewChannel: true, SendMessages: true, ReadMessageHistory: true, ManageMessages: true, AttachFiles: true }).catch(() => {});
      await ch.send({ content: `أُسندت التذكرة تلقائياً إلى <@${pick}> (توزيع دوري).` }).catch(() => {});
    }
  }
  return pick;
}


// قفل الروم بعد الإغلاق: @everyone وصاحب التذكرة ممنوعين، وفريق التذاكر + رتب الإدارة مسموحين
async function lockChannel(client, ch, t, cfg) {
  const guild = ch.guild;
  const allow = { ViewChannel: true, SendMessages: true, ReadMessageHistory: true, AttachFiles: true };
  try { await ch.permissionOverwrites.edit(guild.roles.everyone.id, { ViewChannel: false, SendMessages: false }, { reason: 'ticket closed' }); } catch (_) {}
  try { await ch.permissionOverwrites.edit(String(t.ownerId), { ViewChannel: false, SendMessages: false }, { reason: 'ticket closed' }); } catch (_) {}
  const type = (cfg.types || []).find((x) => x.id === t.typeId) || null;
  const staffRoles = new Set([].concat(
    (type && Array.isArray(type.staffRoleIds)) ? type.staffRoleIds : [],
    (type && isId(type.staffRoleId)) ? [type.staffRoleId] : [],
    Array.isArray(cfg.roundRobinRoleIds) ? cfg.roundRobinRoleIds : []
  ));
  for (const rid of staffRoles) {
    try { await ch.permissionOverwrites.edit(String(rid), allow, { reason: 'ticket closed' }); } catch (_) {}
  }
  // (أُزيلت حلقة منح كل رتب الأدمن: كانت تستهلك حد تعديلات الصلاحيات وتعلّق الإغلاق)
}


// فتح الروم عند إعادة الفتح: نرجّع صلاحيات صاحب التذكرة
function withTimeout(p, ms, fallback) {
  return Promise.race([
    Promise.resolve(p).catch(() => fallback),
    new Promise((resolve) => { const t = setTimeout(() => resolve(fallback), ms); if (t.unref) t.unref(); })
  ]);
}



// مصدر الحالة الوحيد: الاسم + الأزرار + الرسالة النظامية + الصلاحيات (غير حاجبة)
async function applyTicketState(client, t, cfg, state) {
  const closed = String(state) === 'closed';
  const out = { state: closed ? 'closed' : 'open', renamed: null, buttons: false, system: false, perms: 'scheduled' };
  if (!client || !t || !t.channelId) { out.error = 'no_channel'; return out; }
  const ch = await client.channels.fetch(t.channelId).catch(() => null);
  if (!ch) { out.error = 'channel_missing'; return out; }

  // ١) لا تغيير لاسم القناة إطلاقاً (بقرار المستخدم): الاسم يبقى ticket-<رقم> من الإنشاء للحذف
  out.renamed = 'disabled';

  // ٢) رسالة تحكم واحدة فقط: نجدها ونعدّلها في مكانها، ولو ما فيه ننشئ واحدة
  try {
    let card = null;
    if (t.cardMessageId) card = await withTimeout(ch.messages.fetch(String(t.cardMessageId)).catch(() => null), 4000, null);
    if (!card) {
      const recent = await withTimeout(ch.messages.fetch({ limit: 50 }).catch(() => null), 4000, null);
      if (recent && recent.find) card = recent.find((m) => m.author && m.author.id === client.user.id && m.components && m.components.length) || null;
    }
    if (card) {
      const ok = await withTimeout(card.edit({ components: ticketButtons(t) }).then(() => true).catch(() => false), 4000, false);
      if (ok) { out.buttons = true; if (t.cardMessageId !== card.id) { t.cardMessageId = card.id; await saveTicket(t).catch(() => {}); } }
    } else {
      const made = await withTimeout(ch.send({ content: '🎫 لوحة التذكرة', components: ticketButtons(t) }).catch(() => null), 5000, null);
      if (made && made.id) { out.buttons = true; t.cardMessageId = made.id; await saveTicket(t).catch(() => {}); }
    }
  } catch (e) { console.error('[tickets] card update:', e.message); }

  // ٣) الرسالة النظامية — نص فقط بدون أزرار (الأزرار مكانها رسالة التحكم وحدها)
  try {
    const text = closed
      ? `تم إغلاق التذكرة${t.closeReason ? ` — السبب: ${t.closeReason}` : ''}. السجل محفوظ ويُفتح من الموقع — والقناة صارت لفريق التذاكر.`
      : 'أُعيد فتح التذكرة.';
    out.system = !!(await withTimeout(ch.send({ content: text }).catch(() => null), 5000, null));
  } catch (_) {}

  // ٤) الصلاحيات — غير حاجبة: لا تفشل العملية لو تأخرت أو رفضها ديسكورد (حد ~٢ تعديل/١٠ دقائق)
  try {
    const permTask = (closed ? lockChannel(client, ch, t, cfg) : unlockChannel(client, ch, t));
    Promise.resolve(withTimeout(permTask, 8000, null)).then((r) => {
      if (r === null) console.error('[tickets] perms deferred/failed:', t.channelId, closed ? 'lock' : 'unlock');
    }).catch((e) => console.error('[tickets] perms:', e && e.message));
    out.perms = 'async';
  } catch (e) { console.error('[tickets] perms start:', e.message); }

  return out;
}


async function unlockChannel(client, ch, t) {
  try { await ch.permissionOverwrites.edit(ch.guild.roles.everyone.id, { ViewChannel: null, SendMessages: null }, { reason: 'ticket reopened' }); } catch (_) {}
  try {
    await ch.permissionOverwrites.edit(String(t.ownerId), {
      ViewChannel: true, SendMessages: true, ReadMessageHistory: true, AttachFiles: true
    }, { reason: 'ticket reopened' });
  } catch (_) {}
}


// يعيد بناء مكوّنات البطاقة من الصفر حتى ترجع القائمة لحالتها (الاختيار الأخير يعلق لو المكوّنات نفسها)
async function resetCard(client, ticketId) {
  try {
    const t = await getTicket(ticketId);
    if (!t || !t.channelId || !client) return;
    const ch = await client.channels.fetch(t.channelId).catch(() => null);
    if (!ch) return;
    const msgs = await ch.messages.fetch({ limit: 20 }).catch(() => null);
    const card = msgs ? msgs.find((x) => x.author && x.author.id === client.user.id && x.components && x.components.length) : null;
    if (!card) return;
    await card.edit({ components: [] }).catch(() => {});
    await new Promise((r) => setTimeout(r, 300));
    await card.edit({ components: ticketButtons(t) }).catch(() => {});
  } catch (_) {}
}


async function refreshCard(client, ticketId) {
  try {
    const t = await getTicket(ticketId);
    if (!t || !t.channelId) return;
    const ch = await client.channels.fetch(t.channelId).catch(() => null);
    if (!ch) return;
    const m = await ch.messages.fetch({ limit: 20 }).catch(() => null);
    const card = m ? m.find((x) => x.author && x.author.id === client.user.id && x.components && x.components.length) : null;
    if (card) await card.edit({ components: ticketButtons(t) }).catch(() => {});
  } catch (_) {}
}


async function onInteraction(client, interaction, ctx) {
  const r = await onInteractionInner(client, interaction, ctx);
  try {
    const cid = String((interaction && interaction.customId) || "");
    const pre = ["tkt_", "tktm_", "tknt_", "tkclosem_", "tkaddm_", "tkrmm_"];
    let hit = false;
    for (const p of pre) { if (cid.indexOf(p) === 0) { hit = true; break; } }
    if (hit) {
      const tid = cid.split("_").pop();
      let ok = tid.length >= 8 && tid.length <= 16;
      for (let i = 0; ok && i < tid.length; i++) { const ch = tid[i]; if (!((ch >= "a" && ch <= "z") || (ch >= "0" && ch <= "9"))) ok = false; }
      if (ok) setTimeout(() => { refreshCard(client, tid).catch(() => {}); }, 700);
    }
  } catch (_) {}
  return r;
}

module.exports = {
  readConfig, writeConfig, listAll, getTicket, saveTicket, runJob, tickReminders, nextNumber,
  onMessage, onInteraction, sanitizeConfig, publishPanel, buildPanel, buildTranscript, PRIORITIES
};

