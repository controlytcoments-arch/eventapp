import { supabase, signInWithGoogle, callServerApi } from './supabaseClient.js';

// SVG Vector Icons (0 Emojis)
const I = {
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>',
  ticket:'<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M13 6v12"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M2 20c0-3 3-5 7-5s7 2 7 5"/><circle cx="17" cy="9" r="2.5"/>',
  bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  star:'<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  mapPin:'<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash:'<polyline points="3 6 5 6 21 6"/><path d="M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  printer:'<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  lock:'<rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  crown:'<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  qr:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/>',
  send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  megaphone:'<path d="m3 11 18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><circle cx="12" cy="17" r=".5"/>',
  refresh:'<path d="M23 4v6h-6"/><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
  badge:'<path d="M12 2 9 5H5v4l-3 3 3 3v4h4l3 3 3-3h4v-4l3-3-3-3V5h-4z"/><polyline points="9 12 11 14 15 10"/>',
  ban:'<circle cx="12" cy="12" r="9"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/>',
  msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  sliders:'<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="8" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
  life:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m4.9 4.9 4.3 4.3M14.8 14.8l4.3 4.3M19.1 4.9l-4.3 4.3M9.2 14.8l-4.3 4.3"/>',
  dollar:'<line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
};
const ic = (n, s = 15, fill = 'none') => `<svg class="ico" viewBox="0 0 24 24" width="${s}" height="${s}" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||''}</svg>`;

const PERM_DEFS = [
  ['create_events','Events erstellen'],['manage_all_events','Alle Events verwalten'],['feature_events','Highlights pinnen'],
  ['moderate_comments','Moderation (Kommentare/Chat)'],['checkin_tickets','Tickets einchecken'],['confirm_payments','Zahlungen bestätigen'],
  ['export_data','Daten/CSV exportieren'],['ban_users','User sperren/bannen'],['mute_users','User stummschalten'],
  ['send_announcements','Ankündigungen senden'],['manage_roles','Rollen & Rechte verwalten'],['manage_support','Support-Desk'],
  ['manage_memberships','Memberships freigeben'],['manage_paywall','Paywall steuern'],['view_audit_logs','Audit-Logs'],
  ['manage_settings','System-Einstellungen'],['manage_polls','Umfragen'],['manage_blacklists','Wortfilter/Blacklist'],
];
const CATEGORIES = ['Alle','Musik','Tech','Sport','Food','Workshop','Community','Gaming','Fitness','Business','Kunst'];
const GRADIENTS = { Musik:'linear-gradient(135deg,#6d28d9,#ec4899)',Tech:'linear-gradient(135deg,#0f172a,#4f46e5)',Sport:'linear-gradient(135deg,#059669,#0ea5e9)',Food:'linear-gradient(135deg,#ea580c,#eab308)',Workshop:'linear-gradient(135deg,#2563eb,#14b8a6)',Community:'linear-gradient(135deg,#be185d,#6366f1)',Gaming:'linear-gradient(135deg,#4c1d95,#06b6d4)',Fitness:'linear-gradient(135deg,#15803d,#84cc16)',Business:'linear-gradient(135deg,#1e293b,#0284c7)',Kunst:'linear-gradient(135deg,#9d174d,#f59e0b)' };
const PRESETS = [{label:'Standard',url:'',style:'linear-gradient(135deg,#4f46e5,#06b6d4)'},{label:'Konzert',url:'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=80'},{label:'Tech',url:'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80'},{label:'Food',url:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80'},{label:'Sport',url:'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=80'},{label:'Workshop',url:'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=80'}];
const ACCENTS = [['indigo','#4f46e5'],['emerald','#059669'],['rose','#e11d48'],['amber','#d97706'],['cyan','#0284c7']];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const safeUrl = (r) => { const s = String(r ?? '').trim(); return /^https?:\/\//i.test(s) ? s.replace(/["'()\r\n]/g,'') : ''; };
const fmtDate = (iso) => { const d=new Date(iso); return Number.isNaN(d.getTime())?'-':d.toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}); };
const fmtPrice = (c) => Number(c)>0?(Number(c)/100).toFixed(2).replace('.',',')+' EUR':'Kostenlos';
const monthShort = (iso) => new Date(iso).toLocaleString('de-DE',{month:'short'}).replace('.','');
const dayNum = (iso) => String(new Date(iso).getDate()).padStart(2,'0');
const coverStyle = (ev) => { const u=safeUrl(ev?.image_url); return u?`background-image:url('${esc(u)}')`:`background:${GRADIENTS[ev?.category]||GRADIENTS.Community}`; };
const parseEuro = (r) => { const c=String(r??'0').trim().replace(/\s+/g,'').replace(',','.'); return c===''?0:Number(c); };
const fmtErr = (e) => { const m=e?.message||String(e||'Fehler'); return /row-level security/i.test(m)?'Keine Server-Berechtigung (RLS).':m; };

const state = {
  view:'events', q:'', cat:'Alle', sort:'date', ticketTab:'active', adminTab:'overview',
  userQ:'', userRoleF:'all', logQ:'', supFilter:'open',
  user:null, profile:null, roles:[], plans:[], myMemReqs:[], settings:{maintenance_mode:false,registration_open:true,bookings_open:true,paywall_enabled:true,banner_text:'',paywall_message:'',payment_instructions:''},
  events:[], counts:{}, ratings:{}, publicProfiles:{}, myBookings:[], myFavs:new Set(), notifications:[], announcements:[], staffRows:[],
  myTickets:[], openTicketId:null, admin:{profiles:[],reports:[],logs:[],memReqs:[],payments:[],tickets:[],words:[]},
  openEventId:null, detailTab:'info', attRows:[], attEventId:null, attQ:'', rtOn:false, loadSeq:0, saving:false,
};

if (localStorage.getItem('ea_dark')==='1') document.body.classList.add('dark');
document.body.dataset.accent = localStorage.getItem('ea_accent') || 'indigo';

// Exakte Permission-Berechnung (spiegelt Supabase has_perm + custom_roles!)
const isBannedNow = (p = state.profile) => !!(p && p.is_banned && (!p.banned_until || new Date(p.banned_until).getTime() > Date.now()));
const roleDefaultPerm = (roleSlug, perm) => {
  if (roleSlug === 'owner') return true;
  const r = state.roles.find(x => x.slug === roleSlug);
  return r?.permissions?.[perm] === true;
};
const hasPerm = (perm, p = state.profile) => {
  if (!p || isBannedNow(p)) return false;
  if (p.role === 'owner') return true;
  if (p.permissions?.[perm] === true) return true;
  if (p.permissions?.[perm] === false) return false;
  return roleDefaultPerm(p.role, perm);
};
const hasAnyAdminPerm = () => ['manage_roles','ban_users','moderate_comments','view_audit_logs','send_announcements','manage_support','manage_memberships','manage_paywall','manage_settings','manage_blacklists','confirm_payments'].some(k => hasPerm(k));
const canOpenStudio = () => hasPerm('create_events') || hasPerm('manage_all_events') || state.staffRows.length > 0;
const isManager = (ev) => hasPerm('manage_all_events') || (state.user && ev?.created_by === state.user.id) || state.staffRows.some(s => s.event_id===ev?.id && s.role==='editor');
const isScanner = (ev) => isManager(ev) || state.staffRows.some(s => s.event_id===ev?.id);
const planRank = (slug) => state.plans.find(p => p.slug === (slug||'free'))?.rank ?? 0;
const userHasMembership = (reqTier) => {
  if (!reqTier || reqTier==='free') return true;
  if (!state.profile) return false;
  if (['owner','admin','co_admin'].includes(state.profile.role)) return true;
  if (state.profile.membership_expires_at && new Date(state.profile.membership_expires_at).getTime() <= Date.now()) return false;
  return planRank(state.profile.membership_tier) >= planRank(reqTier);
};

const viewEl = document.getElementById('view');
const modalRoot = document.getElementById('modal-root');

function toast(msg, type='') {
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.innerHTML = `${ic(type==='err'?'alert':type==='ok'?'check':'bell',14)}<span>${esc(msg)}</span>`;
  document.getElementById('toast-root').appendChild(el);
  setTimeout(()=>el.remove(), type==='err'?5000:3000);
}
const closeModal = () => { modalRoot.innerHTML=''; state.openEventId=null; state.openTicketId=null; };
const openModal = (h) => { modalRoot.innerHTML = `<div class="modal-backdrop" data-close="1"><div class="modal-panel"><div class="grab"></div>${h}</div></div>`; };
const showErr = (id,m) => { const b=document.getElementById(id); if(b){b.innerHTML=`${ic('alert',14)}<span>${esc(m)}</span>`;b.classList.remove('hidden');} };
const hideErr = (id) => { const b=document.getElementById(id); if(b){b.innerHTML='';b.classList.add('hidden');} };
document.addEventListener('keydown', e => { if(e.key==='Escape' && modalRoot.innerHTML) closeModal(); });

function renderBannedOverlay() {
  let old = document.getElementById('banned-overlay');
  if (!isBannedNow()) { if (old) old.remove(); return false; }
  const p = state.profile;
  if (!old) { old = document.createElement('div'); old.id = 'banned-overlay'; old.className = 'banned-screen'; document.body.appendChild(old); }
  const appeal = state.myTickets.find(t => t.category==='appeal' && t.status!=='closed');
  old.innerHTML = `<div class="banned-card stack">
    <div style="color:#ef4444">${ic('ban',52)}</div>
    <h1 style="margin:0;font-size:1.5rem">Dein Konto wurde gesperrt</h1>
    <div class="small muted">${p.banned_until?`Sperre aktiv bis: <strong>${fmtDate(p.banned_until)}</strong>`:'Dauerhafte Sperre'}</div>
    <div class="card pad" style="background:rgba(239,68,68,.12);border-color:rgba(239,68,68,.4);text-align:left">
      <div class="xs muted">BEGRÜNDUNG</div>
      <div class="small" style="margin-top:.2rem">${esc(p.ban_reason||'Verstoß gegen die Nutzungsbedingungen.')}</div>
    </div>
    ${appeal?`<div class="alert">${ic('msg',15)}<span>Dein Einspruch ist offen (Status: <strong>${esc(appeal.status)}</strong>).</span></div><button class="btn btn-primary" type="button" data-action="open-ticket" data-id="${appeal.id}">${ic('msg',15)} Einspruch-Chat öffnen</button>`:`
      <form id="appeal-form" class="stack" style="text-align:left" novalidate>
        <label class="xs muted">Einspruch / Nachricht an das Team<textarea class="input" name="body" rows="3" placeholder="Erkläre kurz, warum dein Konto wieder freigegeben werden soll..."></textarea></label>
        <button class="btn btn-primary" type="submit">${ic('send',15)} Einspruch einreichen</button>
      </form>
    `}
    <button class="btn btn-ghost" type="button" data-action="logout">${ic('logout',15)} Ausloggen</button>
  </div>`;
  return true;
}

function updateChrome() {
  // Nav dynamisch: Admin & Studio NUR sichtbar, wenn User die Rechte hat!
  const items = [['events','Events','calendar'],['bookings','Tickets','ticket'],['support','Support','life']];
  if (canOpenStudio()) items.push(['manage','Studio','plus']);
  if (hasAnyAdminPerm()) items.push(['admin','Admin','shield']);
  items.push(['profile','Profil','user']);
  if (state.view==='admin' && !hasAnyAdminPerm()) state.view = 'events';
  if (state.view==='manage' && !canOpenStudio()) state.view = 'events';

  const ng = document.getElementById('nav-grid');
  ng.style.gridTemplateColumns = `repeat(${items.length}, 1fr)`;
  ng.innerHTML = items.map(([k,l,icon])=>`<button class="nav-btn ${state.view===k?'active':''}" type="button" data-nav="${k}">${ic(icon,19)}<span>${l}</span></button>`).join('');
  document.getElementById('btn-notif').innerHTML = `${ic('bell',17)}<span id="notif-dot" class="badge-dot hidden">0</span>`;

  const lp = document.getElementById('live-pill');
  lp.classList.toggle('on', state.rtOn);
  lp.querySelector('span:last-child').textContent = state.rtOn ? 'Live' : 'Sync';

  const rp = document.getElementById('role-pill'), ab = document.getElementById('btn-auth'), dot = document.getElementById('notif-dot');
  if (state.user) {
    rp.textContent = state.profile?.role || 'user'; rp.classList.remove('hidden');
    ab.textContent = (state.profile?.display_name || state.user.email).split(/[\s@]/)[0];
    const unread = state.notifications.filter(n=>!n.is_read).length;
    dot.textContent = unread; dot.classList.toggle('hidden', unread===0);
  } else {
    rp.classList.add('hidden'); ab.textContent = 'Login'; dot.classList.add('hidden');
  }

  const bs = [];
  if (state.settings?.maintenance_mode) bs.push(`<div class="sys-banner critical">${ic('alert',14)}<span>Wartungsmodus aktiv</span></div>`);
  if (state.settings?.banner_text) bs.push(`<div class="sys-banner">${ic('megaphone',14)}<span>${esc(state.settings.banner_text)}</span></div>`);
  state.announcements.filter(a=>a.is_active).slice(0,2).forEach(a => bs.push(`<div class="sys-banner ${esc(a.level)}">${ic('megaphone',14)}<span><strong>${esc(a.title)}:</strong> ${esc(a.body)}</span></div>`));
  document.getElementById('banner-root').innerHTML = bs.join('');
}

let rtCh = null, rtTm = null;
const schedReload = () => { clearTimeout(rtTm); rtTm = setTimeout(() => loadData(true), 220); };
function initRealtime() {
  if (rtCh) return;
  rtCh = supabase.channel('ea-v3-live')
    .on('postgres_changes',{event:'*',schema:'public',table:'events'},schedReload)
    .on('postgres_changes',{event:'*',schema:'public',table:'bookings'},schedReload)
    .on('postgres_changes',{event:'*',schema:'public',table:'profiles'},schedReload)
    .on('postgres_changes',{event:'*',schema:'public',table:'custom_roles'},schedReload)
    .on('postgres_changes',{event:'*',schema:'public',table:'membership_plans'},schedReload)
    .on('postgres_changes',{event:'*',schema:'public',table:'membership_requests'},schedReload)
    .on('postgres_changes',{event:'*',schema:'public',table:'notifications'},schedReload)
    .on('postgres_changes',{event:'*',schema:'public',table:'announcements'},schedReload)
    .on('postgres_changes',{event:'*',schema:'public',table:'app_settings'},schedReload)
    .on('postgres_changes',{event:'*',schema:'public',table:'reports'},schedReload)
    .on('postgres_changes',{event:'*',schema:'public',table:'support_tickets'},schedReload)
    .on('postgres_changes',{event:'*',schema:'public',table:'support_messages'},()=>{ if(state.openTicketId) refreshTicketChat(state.openTicketId); schedReload(); })
    .on('postgres_changes',{event:'*',schema:'public',table:'event_messages'},()=>{ if(state.openEventId && state.detailTab==='chat') refreshEventChat(state.openEventId); })
    .subscribe(st => { state.rtOn = st==='SUBSCRIBED'; updateChrome(); });
}

async function loadData(silent = false) {
  const seq = ++state.loadSeq;
  if (!silent && !state.events.length) viewEl.innerHTML = `<div class="grid-cards">${'<div class="skeleton"></div>'.repeat(3)}</div>`;
  try {
    const { data:{ session } } = await supabase.auth.getSession();
    if (seq !== state.loadSeq) return;
    const user = session?.user || null;

    const [evR, cntR, ratR, ppR, rlR, mpR, anR, stR] = await Promise.all([
      supabase.from('events').select('*').order('starts_at',{ascending:true}),
      supabase.rpc('get_event_counts'),
      supabase.rpc('get_event_ratings'),
      supabase.from('public_profiles').select('*'),
      supabase.from('custom_roles').select('*').order('rank',{ascending:false}),
      supabase.from('membership_plans').select('*').order('rank',{ascending:true}),
      supabase.from('announcements').select('*').order('created_at',{ascending:false}),
      supabase.from('app_settings').select('*').eq('id',1).maybeSingle(),
    ]);
    if (seq !== state.loadSeq) return;
    state.user = user;
    state.events = evR.data || [];
    state.counts = Object.fromEntries((cntR.data||[]).map(c=>[c.event_id,c]));
    state.ratings = Object.fromEntries((ratR.data||[]).map(r=>[r.event_id,r]));
    state.publicProfiles = Object.fromEntries((ppR.data||[]).map(p=>[p.id,p]));
    state.roles = rlR.data || [];
    state.plans = mpR.data || [];
    state.announcements = anR.data || [];
    if (stR.data) state.settings = stR.data;

    if (user) {
      const [pr, bk, fv, nf, stf, tk, mr] = await Promise.all([
        supabase.from('profiles').select('*').eq('id',user.id).maybeSingle(),
        supabase.from('bookings').select('*').eq('user_id',user.id).order('created_at',{ascending:false}),
        supabase.from('favorites').select('event_id').eq('user_id',user.id),
        supabase.from('notifications').select('*').eq('user_id',user.id).order('created_at',{ascending:false}),
        supabase.from('event_staff').select('*').eq('user_id',user.id),
        supabase.from('support_tickets').select('*').eq('user_id',user.id).order('updated_at',{ascending:false}),
        supabase.from('membership_requests').select('*').eq('user_id',user.id).order('created_at',{ascending:false}),
      ]);
      if (seq !== state.loadSeq) return;
      state.profile = pr.data || null;
      state.myBookings = bk.data || [];
      state.myFavs = new Set((fv.data||[]).map(f=>f.event_id));
      state.notifications = nf.data || [];
      state.staffRows = stf.data || [];
      state.myTickets = tk.data || [];
      state.myMemReqs = mr.data || [];

      if (hasAnyAdminPerm()) {
        const [ap, rp, al, amr, apy, atk, abw] = await Promise.all([
          hasPerm('manage_roles')||hasPerm('ban_users') ? supabase.from('profiles').select('*').order('created_at',{ascending:false}) : {data:[]},
          hasPerm('moderate_comments') ? supabase.from('reports').select('*').order('created_at',{ascending:false}) : {data:[]},
          hasPerm('view_audit_logs') ? supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(100) : {data:[]},
          hasPerm('manage_memberships') ? supabase.from('membership_requests').select('*').order('created_at',{ascending:false}) : {data:[]},
          hasPerm('confirm_payments')||hasPerm('manage_all_events') ? supabase.rpc('get_all_pending_payments') : {data:[]},
          hasPerm('manage_support') ? supabase.from('support_tickets').select('*').order('updated_at',{ascending:false}) : {data:[]},
          hasPerm('manage_blacklists')||hasPerm('moderate_comments') ? supabase.from('blocked_words').select('*').order('created_at',{ascending:false}) : {data:[]},
        ]);
        if (seq !== state.loadSeq) return;
        state.admin = { profiles:ap.data||[], reports:rp.data||[], logs:al.data||[], memReqs:amr.data||[], payments:apy.data||[], tickets:atk.data||[], words:abw.data||[] };
      }
    } else {
      state.profile=null; state.myBookings=[]; state.myFavs=new Set(); state.notifications=[]; state.staffRows=[]; state.myTickets=[]; state.myMemReqs=[];
    }
    initRealtime();
  } catch(err) { console.error(err); if(!silent) toast(fmtErr(err),'err'); }
  finally {
    if (seq === state.loadSeq) {
      updateChrome();
      if (renderBannedOverlay()) return;
      if (!silent || !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)) render(true);
    }
  }
}

const bookedOf = (id) => Number(state.counts[id]?.booked_seats||0);
const dlFile = (n,c,m) => { const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([c],{type:m})); a.download=n; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1500); };
function drawQR(text, sz=150) {
  let seed=0; for(let i=0;i<text.length;i++) seed=(seed*31+text.charCodeAt(i))>>>0;
  const n=15,s=10,size=n*s; let r='';
  const c=(x,y)=>`<rect x="${x*s}" y="${y*s}" width="${3*s}" height="${3*s}" fill="#0f172a"/><rect x="${(x+.6)*s}" y="${(y+.6)*s}" width="${1.8*s}" height="${1.8*s}" fill="#fff"/><rect x="${(x+1)*s}" y="${(y+1)*s}" width="${s}" height="${s}" fill="#0f172a"/>`;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){if((x<4&&y<4)||(x>n-5&&y<4)||(x<4&&y>n-5))continue;seed=(seed*1664525+1013904223)>>>0;if((seed>>>24)&1)r+=`<rect x="${x*s}" y="${y*s}" width="${s}" height="${s}" fill="#0f172a"/>`;}
  return `<svg viewBox="0 0 ${size} ${size}" width="${sz}" height="${sz}"><rect width="${size}" height="${size}" fill="#fff"/>${r}${c(0,0)}${c(n-3,0)}${c(0,n-3)}</svg>`;
}

// =========================================================
// VIEWS
// =========================================================
function renderEvents(noAnim=false) {
  let list = [...state.events];
  if (state.cat!=='Alle') list = list.filter(e=>e.category===state.cat);
  if (state.q.trim()) { const q=state.q.toLowerCase(); list=list.filter(e=>`${e.title} ${e.location} ${e.city||''} ${e.description}`.toLowerCase().includes(q)); }
  if (state.sort==='popular') list.sort((a,b)=>bookedOf(b.id)-bookedOf(a.id));
  else if (state.sort==='price') list.sort((a,b)=>a.price_cents-b.price_cents);
  else list.sort((a,b)=>a.starts_at.localeCompare(b.starts_at));
  const feat = state.events.find(e=>e.is_featured && e.status==='published') || state.events.find(e=>e.status==='published');
  const fUrl = safeUrl(feat?.image_url);

  viewEl.innerHTML = `<div class="${noAnim?'':'view-enter'}">
    ${feat?`<div class="hero ${fUrl?'has-img':''}" style="${fUrl?`background-image:url('${esc(fUrl)}')`:''}">
      <span class="hero-kicker">${ic('crown',12)} Highlight</span>
      <h2>${esc(feat.title)}</h2>
      <div class="small" style="opacity:.9;margin-bottom:.75rem">${fmtDate(feat.starts_at)} · ${esc(feat.city||feat.location)} · ${fmtPrice(feat.price_cents)}</div>
      <div class="row wrap-row">
        <button class="btn btn-primary btn-sm" type="button" data-action="detail" data-id="${feat.id}">${ic('ticket',14)} Öffnen</button>
        <button class="btn btn-ghost btn-sm" style="background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.25)" type="button" data-action="open-plans">${ic('crown',14)} Memberships</button>
      </div>
    </div>`:''}
    <div class="stack" style="margin-bottom:1rem">
      <div class="row wrap-row">
        <div class="search-bar" style="flex:1;min-width:200px"><span class="s-ico">${ic('search',16)}</span><input class="input" id="search-input" placeholder="Events suchen..." value="${esc(state.q)}"></div>
        <select id="sort-select" style="width:auto"><option value="date" ${state.sort==='date'?'selected':''}>Datum</option><option value="popular" ${state.sort==='popular'?'selected':''}>Beliebt</option><option value="price" ${state.sort==='price'?'selected':''}>Preis</option></select>
        <button class="btn btn-ghost btn-sm" type="button" data-action="open-plans">${ic('crown',14)} Pläne</button>
      </div>
      <div class="chip-row">${CATEGORIES.map(c=>`<button type="button" class="chip ${state.cat===c?'active':''}" data-action="cat" data-val="${c}">${c}</button>`).join('')}</div>
    </div>
    <div class="grid-cards">${list.map(ev=>{
      const b=bookedOf(ev.id), free=Math.max(0,ev.capacity-b), locked=ev.is_paywall && !userHasMembership(ev.required_membership) && !isManager(ev), fav=state.myFavs.has(ev.id);
      return `<article class="card event-card" data-action="detail" data-id="${ev.id}">
        <div class="cover ${locked?'locked':''}" style="${coverStyle(ev)}">
          <div class="row between"><div class="date-badge"><span class="m">${monthShort(ev.starts_at)}</span><span class="d">${dayNum(ev.starts_at)}</span></div>
            <button class="fav-btn ${fav?'on':''}" type="button" data-action="fav" data-id="${ev.id}">${ic('heart',15,fav?'currentColor':'none')}</button></div>
          <div class="row wrap-row">
            <span class="tag">${esc(ev.category)}</span>
            ${ev.is_paywall?`<span class="tag tag-lock">${ic('lock',11)} ${esc(ev.required_membership)}</span>`:''}
            ${ev.price_cents===0?'<span class="tag tag-free">Gratis</span>':''}
          </div>
        </div>
        <div class="pad stack" style="gap:.38rem;flex:1">
          <div class="xs muted">${fmtDate(ev.starts_at)}</div>
          <h3 style="margin:0;font-size:1rem">${esc(ev.title)}</h3>
          <div class="small muted">${ic('mapPin',12)} ${esc(ev.city||ev.location)}</div>
          <div class="row between small" style="margin-top:auto;padding-top:.4rem"><strong>${fmtPrice(ev.price_cents)}</strong><span class="muted">${locked?'Gesperrt (Membership)':free>0?`${free} frei`:'Warteliste'}</span></div>
        </div>
      </article>`;
    }).join('')||'<div class="card pad muted">Keine Events gefunden.</div>'}</div>
  </div>`;
}

function renderBookings(noAnim=false) {
  if (!state.user) { viewEl.innerHTML=`<div class="card pad stack" style="text-align:center;padding:2rem"><h2>Tickets</h2><button class="btn btn-primary" style="align-self:center" type="button" data-action="open-login">Einloggen</button></div>`; return; }
  const active = state.myBookings.filter(b=>b.status!=='cancelled');
  const canc = state.myBookings.filter(b=>b.status==='cancelled');
  const list = state.ticketTab==='active'?active:canc;
  viewEl.innerHTML = `<div class="${noAnim?'':'view-enter'}">
    <div class="row between wrap-row" style="margin-bottom:1rem"><h2 style="margin:0">Meine Tickets</h2>
      <div class="tabs"><button class="${state.ticketTab==='active'?'active':''}" type="button" data-action="ttab" data-val="active">Aktiv (${active.length})</button><button class="${state.ticketTab==='cancelled'?'active':''}" type="button" data-action="ttab" data-val="cancelled">Storniert (${canc.length})</button></div>
    </div>
    <div class="stack">${list.map(b=>{
      const ev=state.events.find(e=>e.id===b.event_id); if(!ev) return '';
      return `<div class="card pad row wrap-row between">
        <div>
          <div class="row wrap-row"><strong>${esc(ev.title)}</strong><span class="status-pill s-${b.status}">${esc(b.status)}</span>${b.payment_status==='unpaid'?'<span class="status-pill s-unpaid">Unbezahlt</span>':''}</div>
          <div class="xs muted">${fmtDate(ev.starts_at)} · ${b.seats}x ${esc(b.tier_name||'Standard')} · ${fmtPrice(b.total_cents)} · <code>${esc(b.ticket_code)}</code></div>
        </div>
        <div class="row">
          ${b.status==='confirmed'?`<button class="btn btn-primary btn-sm" type="button" data-action="qr" data-id="${b.id}">${ic('qr',14)} Ticket</button>`:''}
          ${b.status!=='cancelled'?`<button class="btn btn-danger btn-sm" type="button" data-action="cancel-bk" data-id="${b.id}">Storno</button>`:''}
        </div>
      </div>`;
    }).join('')||'<div class="card pad muted">Keine Buchungen.</div>'}</div>
  </div>`;
}

function renderSupport(noAnim=false) {
  if (!state.user) { viewEl.innerHTML=`<div class="card pad stack" style="text-align:center;padding:2rem"><h2>Support-Center</h2><p class="muted">Melde dich an, um mit dem Team live zu chatten.</p><button class="btn btn-primary" style="align-self:center" type="button" data-action="open-login">Einloggen</button></div>`; return; }
  viewEl.innerHTML = `<div class="${noAnim?'':'view-enter'} stack">
    <div class="row between"><h2 style="margin:0">Support-Chat</h2><button class="btn btn-primary btn-sm" type="button" data-action="new-ticket">${ic('plus',14)} Neues Ticket</button></div>
    <div class="stack">${state.myTickets.map(t=>`<div class="card pad row between wrap-row" style="cursor:pointer" data-action="open-ticket" data-id="${t.id}">
      <div><div class="row wrap-row"><strong>${esc(t.subject)}</strong><span class="status-pill s-${t.status}">${esc(t.status)}</span><span class="tag tag-soft">${esc(t.category)}</span></div>
      <div class="xs muted">Aktualisiert: ${fmtDate(t.updated_at)}</div></div>
      <button class="btn btn-ghost btn-sm" type="button" data-action="open-ticket" data-id="${t.id}">${ic('msg',14)} Chat öffnen</button>
    </div>`).join('')||'<div class="card pad muted" style="text-align:center">Noch keine Support-Anfragen.</div>'}</div>
  </div>`;
}

function renderManage(noAnim=false) {
  if (!canOpenStudio()) { state.view='events'; return renderEvents(); }
  const mine = state.events.filter(e=>isScanner(e));
  viewEl.innerHTML = `<div class="${noAnim?'':'view-enter'}">
    <div class="row between wrap-row" style="margin-bottom:1rem"><h2 style="margin:0">Event-Studio</h2>${hasPerm('create_events')?`<button class="btn btn-primary" type="button" data-action="new-event">${ic('plus',15)} Neues Event</button>`:''}</div>
    <div class="stack">${mine.map(ev=>{
      const b=bookedOf(ev.id), mgr=isManager(ev);
      return `<div class="card pad stack">
        <div class="row between wrap-row"><div><strong>${esc(ev.title)}</strong> <span class="status-pill s-${ev.status}">${esc(ev.status)}</span> ${ev.is_paywall?`<span class="tag tag-lock">${ic('lock',11)} ${esc(ev.required_membership)}</span>`:''}<div class="xs muted">${fmtDate(ev.starts_at)} · ${b}/${ev.capacity} Plätze</div></div></div>
        <div class="row wrap-row">
          <button class="btn btn-primary btn-sm" type="button" data-action="attendees" data-id="${ev.id}">${ic('users',13)} Teilnehmer &amp; Check-in</button>
          ${mgr?`<button class="btn btn-ghost btn-sm" type="button" data-action="edit-event" data-id="${ev.id}">${ic('edit',13)} Bearbeiten</button><button class="btn btn-danger btn-sm" type="button" data-action="del-event" data-id="${ev.id}">${ic('trash',13)}</button>`:''}
        </div>
      </div>`;
    }).join('')||'<div class="card pad muted">Noch keine Events.</div>'}</div>
  </div>`;
}

function renderAdmin(noAnim=false) {
  if (!hasAnyAdminPerm()) { state.view='events'; return renderEvents(); }
  const a = state.admin;
  const openTickets = a.tickets.filter(t=>t.status!=='closed');
  const pendMem = a.memReqs.filter(m=>m.status==='pending');
  const openReps = a.reports.filter(r=>r.status==='open');
  const users = a.profiles.filter(p=>(state.userRoleF==='all'||p.role===state.userRoleF)&&(!state.userQ||`${p.display_name} ${p.role}`.toLowerCase().includes(state.userQ.toLowerCase())));

  const tabs = [['overview','Übersicht']];
  if (hasPerm('manage_roles')||hasPerm('ban_users')) tabs.push(['users','User & Rechte']);
  if (hasPerm('manage_roles')) tabs.push(['roles','Rollen-Editor']);
  if (hasPerm('confirm_payments')||hasPerm('manage_all_events')) tabs.push(['payments',`Zahlungen (${a.payments.length})`]);
  if (hasPerm('manage_memberships')||hasPerm('manage_paywall')) tabs.push(['members',`Memberships (${pendMem.length})`]);
  if (hasPerm('manage_support')) tabs.push(['support',`Support (${openTickets.length})`]);
  if (hasPerm('moderate_comments')||hasPerm('manage_blacklists')) tabs.push(['mod',`Moderation (${openReps.length})`]);
  if (hasPerm('send_announcements')) tabs.push(['announce','Ankündigungen']);
  if (hasPerm('manage_settings')) tabs.push(['settings','System']);
  if (hasPerm('view_audit_logs')) tabs.push(['logs','Audit-Log']);

  viewEl.innerHTML = `<div class="${noAnim?'':'view-enter'}">
    <div class="row between wrap-row" style="margin-bottom:.85rem"><h2 style="margin:0">Admin-Cockpit</h2>
      ${hasPerm('export_data')?`<button class="btn btn-ghost btn-sm" type="button" data-action="backup">${ic('download',13)} JSON-Backup</button>`:''}
    </div>
    <div class="tabs" style="margin-bottom:1rem">${tabs.map(([k,l])=>`<button class="${state.adminTab===k?'active':''}" type="button" data-action="atab" data-val="${k}">${l}</button>`).join('')}</div>
    ${state.adminTab==='overview' ? `<div class="stack">
      <div class="grid-kpi">
        <div class="card pad"><div class="xs muted">Benutzer</div><div class="kpi-val">${a.profiles.length}</div></div>
        <div class="card pad"><div class="xs muted">Events</div><div class="kpi-val">${state.events.length}</div></div>
        <div class="card pad"><div class="xs muted">Offene Zahlungen</div><div class="kpi-val">${a.payments.length}</div></div>
        <div class="card pad"><div class="xs muted">Offene Support-Tickets</div><div class="kpi-val">${openTickets.length}</div></div>
      </div>
      <div class="grid-kpi">
        <div class="card pad"><div class="xs muted">Gesperrte User</div><div class="kpi-val">${a.profiles.filter(p=>isBannedNow(p)).length}</div></div>
        <div class="card pad"><div class="xs muted">Membership-Anträge</div><div class="kpi-val">${pendMem.length}</div></div>
        <div class="card pad"><div class="xs muted">Offene Meldungen</div><div class="kpi-val">${openReps.length}</div></div>
        <div class="card pad"><div class="xs muted">Custom Rollen</div><div class="kpi-val">${state.roles.length}</div></div>
      </div>
      <div class="card pad stack"><h3 style="margin:0">Rollenverteilung</h3>
        ${state.roles.map(r=>{ const cnt=a.profiles.filter(p=>p.role===r.slug).length; const pct=a.profiles.length?Math.round(cnt/a.profiles.length*100):0; return `<div class="bar-row"><span style="width:110px"><strong>${esc(r.label)}</strong></span><div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${esc(r.color)}"></div></div><span class="xs muted" style="width:40px;text-align:right">${cnt}</span></div>`; }).join('')}
      </div>
    </div>` : state.adminTab==='users' ? `<div class="card pad stack">
      <div class="row wrap-row">
        <input class="input" id="user-q" placeholder="User suchen..." value="${esc(state.userQ)}" style="flex:1;min-width:180px">
        <select id="user-role-f" style="width:auto"><option value="all">Alle Rollen</option>${state.roles.map(r=>`<option value="${r.slug}" ${state.userRoleF===r.slug?'selected':''}>${esc(r.label)}</option>`).join('')}</select>
      </div>
      <div class="table-wrap"><table><thead><tr><th>Name</th><th>Rolle</th><th>Membership</th><th>Status</th><th></th></tr></thead><tbody>
        ${users.map(p=>`<tr>
          <td><strong>${esc(p.display_name)}</strong> ${p.is_verified?`<span style="color:var(--accent)">${ic('badge',12)}</span>`:''}</td>
          <td><span class="tag tag-soft">${esc(p.role)}</span></td>
          <td class="xs">${esc(p.membership_tier||'free')}</td>
          <td>${isBannedNow(p)?'<span class="status-pill s-cancelled">Gesperrt</span>':'<span class="status-pill s-published">Aktiv</span>'}</td>
          <td><button class="btn btn-primary btn-sm" type="button" data-action="edit-user" data-id="${p.id}">${ic('sliders',12)} Verwalten</button></td>
        </tr>`).join('')}
      </tbody></table></div>
    </div>` : state.adminTab==='roles' ? `<div class="stack">
      <div class="row between"><h3 style="margin:0">Rollen &amp; Standardrechte</h3><button class="btn btn-primary btn-sm" type="button" data-action="new-role">${ic('plus',13)} Neue Rolle</button></div>
      <div class="grid-cards">${state.roles.map(r=>`<div class="card pad stack">
        <div class="row between"><div class="row"><span style="width:12px;height:12px;border-radius:999px;background:${esc(r.color)}"></span><strong>${esc(r.label)}</strong></div><span class="xs muted">Rang ${r.rank}</span></div>
        <div class="xs muted">${esc(r.description||r.slug)} · ${r.slug==='owner'?'Alle Rechte':Object.values(r.permissions||{}).filter(Boolean).length+' Rechte'}</div>
        <div class="row"><button class="btn btn-ghost btn-sm" type="button" data-action="edit-role" data-slug="${esc(r.slug)}">${ic('edit',12)} Bearbeiten</button>${!r.is_system?`<button class="btn btn-danger btn-sm" type="button" data-action="del-role" data-slug="${esc(r.slug)}">${ic('trash',12)}</button>`:''}</div>
      </div>`).join('')}</div>
    </div>` : state.adminTab==='payments' ? `<div class="card pad stack">
      <h3 style="margin:0">Offene Zahlungen (${a.payments.length})</h3>
      <div class="table-wrap"><table><thead><tr><th>Event</th><th>User</th><th>Code</th><th>Summe</th><th></th></tr></thead><tbody>
        ${a.payments.map(p=>`<tr><td>${esc(p.event_title)}</td><td>${esc(p.display_name||'User')}</td><td><code>${esc(p.ticket_code)}</code></td><td><strong>${fmtPrice(p.total_cents)}</strong></td><td><button class="btn btn-ok btn-sm" type="button" data-action="mark-paid" data-id="${p.id}">Als bezahlt</button></td></tr>`).join('')||'<tr><td colspan="5" class="muted">Keine offenen Zahlungen.</td></tr>'}
      </tbody></table></div>
    </div>` : state.adminTab==='members' ? `<div class="stack">
      <div class="card pad stack"><h3 style="margin:0">Manuelle Membership-Anträge (${pendMem.length})</h3>
        ${a.memReqs.map(m=>{
          const u=a.profiles.find(x=>x.id===m.user_id), pl=state.plans.find(x=>x.id===m.plan_id);
          return `<div class="row between wrap-row" style="border-bottom:1px solid var(--border);padding:.45rem 0">
            <div><strong>${esc(u?.display_name||m.user_id)}</strong> → <span class="tag tag-soft">${esc(pl?.name||'?')}</span> <span class="status-pill s-${m.status}">${esc(m.status)}</span><div class="xs muted">${esc(m.payment_note||'Kein Hinweis')}</div></div>
            ${m.status==='pending'?`<div class="row wrap-row">
              <button class="btn btn-ok btn-sm" type="button" data-action="rev-mem" data-id="${m.id}" data-ok="1" data-days="30">30 Tage</button>
              <button class="btn btn-ok btn-sm" type="button" data-action="rev-mem" data-id="${m.id}" data-ok="1" data-days="365">1 Jahr</button>
              <button class="btn btn-primary btn-sm" type="button" data-action="rev-mem" data-id="${m.id}" data-ok="1" data-days="0">Unbegrenzt</button>
              <button class="btn btn-danger btn-sm" type="button" data-action="rev-mem" data-id="${m.id}" data-ok="0" data-days="0">Ablehnen</button>
            </div>`:''}
          </div>`;
        }).join('')||'<div class="small muted">Keine Anträge.</div>'}
      </div>
      <div class="card pad stack"><div class="row between"><h3 style="margin:0">Pläne verwalten</h3><button class="btn btn-primary btn-sm" type="button" data-action="new-plan">${ic('plus',13)} Plan</button></div>
        <div class="grid-cards">${state.plans.map(pl=>`<div class="plan-card"><div class="row between"><strong>${esc(pl.name)}</strong><strong>${fmtPrice(pl.price_cents)}</strong></div><div class="xs muted">Slug: ${esc(pl.slug)} · Rang ${pl.rank} · ${pl.is_active?'Aktiv':'Aus'}</div><button class="btn btn-ghost btn-sm" type="button" data-action="edit-plan" data-id="${pl.id}">Bearbeiten</button></div>`).join('')}</div>
      </div>
    </div>` : state.adminTab==='support' ? `<div class="card pad stack">
      <div class="row between wrap-row"><h3 style="margin:0">Support-Desk</h3>
        <div class="row">${['open','in_progress','waiting','closed','all'].map(s=>`<button class="chip ${state.supFilter===s?'active':''}" type="button" data-action="supf" data-val="${s}">${s}</button>`).join('')}</div>
      </div>
      ${a.tickets.filter(t=>state.supFilter==='all'||t.status===state.supFilter).map(t=>`<div class="row between wrap-row" style="border-bottom:1px solid var(--border);padding:.5rem 0">
        <div><strong>${esc(t.subject)}</strong> <span class="status-pill s-${t.status}">${esc(t.status)}</span> <span class="status-pill s-${t.priority}">${esc(t.priority)}</span> <span class="tag tag-soft">${esc(t.category)}</span><div class="xs muted">Von: ${esc(a.profiles.find(p=>p.id===t.user_id)?.display_name||t.user_id)} · ${fmtDate(t.updated_at)}</div></div>
        <button class="btn btn-primary btn-sm" type="button" data-action="open-ticket" data-id="${t.id}">${ic('msg',13)} Antworten</button>
      </div>`).join('')||'<div class="small muted">Keine Tickets in diesem Filter.</div>'}
    </div>` : state.adminTab==='mod' ? `<div class="stack">
      <div class="card pad stack"><h3 style="margin:0">Meldungen (${openReps.length})</h3>
        ${a.reports.map(r=>`<div class="row between wrap-row" style="border-bottom:1px solid var(--border);padding:.4rem 0"><div><span class="status-pill s-${r.status}">${esc(r.status)}</span> <strong>${esc(r.target_type)}</strong><div class="xs muted">${esc(r.reason)}</div></div>${r.status==='open'?`<div class="row"><button class="btn btn-ok btn-sm" type="button" data-action="res-rep" data-id="${r.id}" data-st="resolved">${ic('check',13)}</button><button class="btn btn-ghost btn-sm" type="button" data-action="res-rep" data-id="${r.id}" data-st="dismissed">${ic('x',13)}</button></div>`:''}</div>`).join('')||'<div class="small muted">Keine Meldungen.</div>'}
      </div>
      <div class="card pad stack"><h3 style="margin:0">Wortfilter / Blacklist</h3>
        <form id="bw-form" class="row" novalidate><input class="input" name="word" placeholder="Gesperrtes Wort..."><button class="btn btn-primary btn-sm" type="submit">Hinzufügen</button></form>
        <div class="row wrap-row">${a.words.map(w=>`<span class="tag tag-soft">${esc(w.word)} <button class="link-btn" type="button" data-action="del-bw" data-id="${w.id}">${ic('x',11)}</button></span>`).join('')||'<span class="xs muted">Leer</span>'}</div>
      </div>
    </div>` : state.adminTab==='announce' ? `<div class="stack">
      <form id="ann-form" class="card pad stack" novalidate><h3 style="margin:0">Neue Ankündigung</h3><input class="input" name="title" placeholder="Titel"><textarea class="input" name="body" rows="2" placeholder="Text..."></textarea><div class="row"><select name="level" style="width:140px"><option value="info">Info</option><option value="warn">Warnung</option><option value="critical">Kritisch</option></select><button class="btn btn-primary" type="submit">Veröffentlichen</button></div></form>
      <div class="card pad stack">${state.announcements.map(x=>`<div class="row between wrap-row"><div><strong>${esc(x.title)}</strong> <span class="status-pill s-${x.is_active?'published':'draft'}">${x.is_active?'An':'Aus'}</span><div class="xs muted">${esc(x.body)}</div></div><div class="row"><button class="btn btn-ghost btn-sm" type="button" data-action="tog-ann" data-id="${x.id}" data-on="${x.is_active}">${x.is_active?'Aus':'An'}</button><button class="btn btn-danger btn-sm" type="button" data-action="del-ann" data-id="${x.id}">${ic('trash',12)}</button></div></div>`).join('')}</div>
    </div>` : state.adminTab==='settings' ? `<form id="sys-form" class="card pad stack" novalidate>
      <h3 style="margin:0">System &amp; Paywall</h3>
      <label class="toggle"><input type="checkbox" name="maintenance_mode" ${state.settings.maintenance_mode?'checked':''}> Wartungsmodus</label>
      <label class="toggle"><input type="checkbox" name="registration_open" ${state.settings.registration_open?'checked':''}> Registrierung offen</label>
      <label class="toggle"><input type="checkbox" name="bookings_open" ${state.settings.bookings_open?'checked':''}> Buchungen weltweit erlauben</label>
      <label class="toggle"><input type="checkbox" name="paywall_enabled" ${state.settings.paywall_enabled!==false?'checked':''}> Paywall global aktiv</label>
      <label class="xs muted">Globaler Banner-Text<input class="input" name="banner_text" value="${esc(state.settings.banner_text||'')}"></label>
      <label class="xs muted">Paywall-Hinweistext<textarea class="input" name="paywall_message" rows="2">${esc(state.settings.paywall_message||'')}</textarea></label>
      <label class="xs muted">Zahlungshinweise (für kostenpflichtige Events &amp; Memberships)<textarea class="input" name="payment_instructions" rows="2">${esc(state.settings.payment_instructions||'')}</textarea></label>
      <button class="btn btn-primary" type="submit">Speichern</button>
    </form>` : `<div class="card pad stack">
      <div class="row"><input class="input" id="log-q" placeholder="Audit-Log filtern..." value="${esc(state.logQ)}"><button class="btn btn-ghost btn-sm" type="button" data-action="csv-logs">${ic('download',13)} CSV</button></div>
      <div class="table-wrap"><table><thead><tr><th>Zeit</th><th>Aktion</th><th>Ziel</th></tr></thead><tbody>
        ${a.logs.filter(l=>!state.logQ||`${l.action} ${l.target_type}`.toLowerCase().includes(state.logQ.toLowerCase())).map(l=>`<tr><td class="xs muted">${fmtDate(l.created_at)}</td><td><code>${esc(l.action)}</code></td><td class="xs muted">${esc(l.target_type)}</td></tr>`).join('')}
      </tbody></table></div>
    </div>`}
  </div>`;
}

function renderProfile(noAnim=false) {
  const dark=document.body.classList.contains('dark'), curA=document.body.dataset.accent||'indigo';
  const prefs = `<div class="card pad stack"><h3 style="margin:0">Design</h3><div class="row between"><span class="small">Modus</span><button class="btn btn-ghost btn-sm" type="button" data-action="toggle-dark">${ic(dark?'sun':'moon',14)} ${dark?'Light':'Dark'}</button></div><div class="row between"><span class="small">Akzent</span><div class="row">${ACCENTS.map(([k,hex])=>`<button class="accent-dot ${curA===k?'active':''}" style="background:${hex}" type="button" data-action="accent" data-val="${k}"></button>`).join('')}</div></div></div>`;
  if (!state.user) { viewEl.innerHTML=`<div class="stack"><div class="card pad stack" style="text-align:center;padding:2rem"><h2>Profil</h2><button class="btn btn-primary" style="align-self:center" type="button" data-action="open-login">Einloggen</button></div>${prefs}</div>`; return; }
  const p = state.profile || {display_name:state.user.email,bio:'',role:'user',membership_tier:'free'};
  viewEl.innerHTML = `<div class="stack ${noAnim?'':'view-enter'}">
    <div class="card pad stack">
      <div class="row">${safeUrl(p.avatar_url)?`<img class="avatar" src="${esc(safeUrl(p.avatar_url))}">`:`<div class="avatar">${esc((p.display_name||'U')[0].toUpperCase())}</div>`}
        <div><div class="row"><h2 style="margin:0">${esc(p.display_name)}</h2>${p.is_verified?`<span style="color:var(--accent)">${ic('badge',17)}</span>`:''}</div><div class="xs muted">${esc(state.user.email)}</div>
          <div class="row wrap-row" style="margin-top:.25rem"><span class="status-pill s-published">${esc(p.role)}</span><span class="tag tag-soft">${ic('crown',11)} ${esc(p.membership_tier||'free')}${p.membership_expires_at?' bis '+new Date(p.membership_expires_at).toLocaleDateString('de-DE'):''}</span></div>
        </div>
      </div>
      <div class="row wrap-row"><button class="btn btn-primary btn-sm" type="button" data-action="open-plans">${ic('crown',14)} Membership-Pläne</button><button class="btn btn-ghost btn-sm" type="button" data-action="new-ticket">${ic('life',14)} Support kontaktieren</button></div>
      <form id="profile-form" class="stack" novalidate>
        <input class="input" name="name" value="${esc(p.display_name)}" placeholder="Name">
        <textarea class="input" name="bio" rows="2" placeholder="Bio">${esc(p.bio||'')}</textarea>
        <input class="input" name="avatar" placeholder="Avatar URL (https://...)" value="${esc(p.avatar_url||'')}">
        <button class="btn btn-primary" type="submit">Speichern</button>
      </form>
      <div class="row wrap-row"><button class="btn btn-ghost btn-sm" type="button" data-action="logout">${ic('logout',13)} Ausloggen</button><button class="btn btn-danger btn-sm" type="button" data-action="delete-account">${ic('trash',13)} Account löschen</button></div>
    </div>${prefs}
  </div>`;
}

function render(noAnim=false) {
  updateChrome();
  if (renderBannedOverlay()) return;
  if (state.view==='events') renderEvents(noAnim);
  else if (state.view==='bookings') renderBookings(noAnim);
  else if (state.view==='support') renderSupport(noAnim);
  else if (state.view==='manage') renderManage(noAnim);
  else if (state.view==='admin') renderAdmin(noAnim);
  else renderProfile(noAnim);
}

// =========================================================
// MODALS (3-STATE RECHTE, CUSTOM ROLES, MEMBERSHIPS/PAYWALL, SUPPORT CHAT, EVENTS)
// =========================================================
function openAuthModal(tab='login') {
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">${tab==='login'?'Login':'Registrieren'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div>
    <button class="btn btn-google" type="button" data-action="google-login">Mit Google fortfahren</button>
    <div class="xs muted" style="text-align:center;margin:.7rem 0">oder per E-Mail</div>
    <div class="tabs" style="margin-bottom:.7rem"><button class="${tab==='login'?'active':''}" type="button" data-action="auth-tab" data-val="login">Login</button><button class="${tab==='register'?'active':''}" type="button" data-action="auth-tab" data-val="register">Registrieren</button></div>
    <div id="auth-err" class="alert alert-err hidden" style="margin-bottom:.6rem"></div>
    ${tab==='login'?`<form id="login-form" class="stack" novalidate><input class="input" name="email" type="email" placeholder="E-Mail"><input class="input" name="password" type="password" placeholder="Passwort"><button class="btn btn-primary" type="submit">Einloggen</button></form>`
      :`<form id="register-form" class="stack" novalidate><input class="input" name="name" placeholder="Name"><input class="input" name="email" type="email" placeholder="E-Mail"><input class="input" name="password" type="password" placeholder="Passwort (min. 8 Zeichen)"><button class="btn btn-primary" type="submit">Account anlegen</button></form>`}`);
}

function openPlansModal() {
  const cur = state.profile?.membership_tier || 'free';
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">Membership-Pläne</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div>
    <div class="alert" style="margin-bottom:.85rem">${ic('dollar',15)}<span>${esc(state.settings.payment_instructions||'Freischaltung erfolgt nach manueller Prüfung durch das Admin-Team.')}</span></div>
    <div class="grid-2">${state.plans.filter(p=>p.is_active).map(pl=>{
      const pend = state.myMemReqs.find(r=>r.plan_id===pl.id && r.status==='pending');
      return `<div class="plan-card ${cur===pl.slug?'current':''}">
        <div class="row between"><strong style="color:${esc(pl.badge_color)}">${esc(pl.name)}</strong><strong>${fmtPrice(pl.price_cents)}</strong></div>
        <div class="xs muted">${esc(pl.description)} · ${pl.duration_days>=3650?'Dauerhaft':pl.duration_days+' Tage'}</div>
        <ul style="margin:.25rem 0;padding-left:1.1rem;font-size:.78rem">${(pl.perks||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
        ${cur===pl.slug?'<span class="status-pill s-approved" style="align-self:flex-start">Aktueller Plan</span>'
          :pend?'<span class="status-pill s-pending" style="align-self:flex-start">Wartet auf Freigabe</span>'
          :pl.slug==='free'?''
          :`<button class="btn btn-primary btn-sm" type="button" data-action="req-plan" data-id="${pl.id}">Manuell anfragen</button>`}
      </div>`;
    }).join('')}</div>`);
}

function openAdminUserModal(uid) {
  const p = state.admin.profiles.find(x=>x.id===uid); if (!p) return;
  const bannedUntil = p.banned_until ? new Date(new Date(p.banned_until).getTime()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16) : '';
  const mutedUntil = p.muted_until ? new Date(new Date(p.muted_until).getTime()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16) : '';
  // FIX: 3-State Select! Standard (Role) = null (nicht überschreiben!), Erlaubt = true, Verweigert = false!
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">Rechte &amp; Kontrolle: ${esc(p.display_name)}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div>
    <form id="admin-user-form" data-id="${p.id}" class="stack" novalidate>
      <div class="grid-2">
        <label class="xs muted">Rolle<select name="role">${state.roles.map(r=>`<option value="${r.slug}" ${p.role===r.slug?'selected':''}>${esc(r.label)} (${r.slug})</option>`).join('')}</select></label>
        <label class="xs muted">Max. Events<input class="input" name="max_events" type="number" min="0" value="${p.max_events??10}"></label>
      </div>
      <div class="row wrap-row">
        <label class="toggle"><input type="checkbox" name="is_verified" ${p.is_verified?'checked':''}> Verifiziert</label>
        <label class="toggle"><input type="checkbox" name="is_banned" ${p.is_banned?'checked':''}> Gesperrt (zeigt Banned-Screen!)</label>
      </div>
      <div class="grid-2">
        <label class="xs muted">Gesperrt bis (leer = dauerhaft)<input class="input" name="banned_until" type="datetime-local" value="${bannedUntil}"></label>
        <label class="xs muted">Stummgeschaltet bis<input class="input" name="muted_until" type="datetime-local" value="${mutedUntil}"></label>
      </div>
      <input class="input" name="ban_reason" placeholder="Sperrgrund (sieht der gesperrte User)" value="${esc(p.ban_reason||'')}">
      <div class="xs muted"><strong>Einzelrechte (3-Stufen – verhindert versehentliches Löschen anderer Rechte!):</strong></div>
      <div class="perm-grid">${PERM_DEFS.map(([k,l])=>{
        const ov = p.permissions?.[k];
        const def = roleDefaultPerm(p.role, k);
        return `<div class="perm-row"><span>${l}<br><span class="xs muted">Rolle: ${def?'Ja':'Nein'}</span></span>
          <select name="perm_${k}">
            <option value="inherit" ${ov===undefined?'selected':''}>Standard</option>
            <option value="true" ${ov===true?'selected':''}>Erlaubt</option>
            <option value="false" ${ov===false?'selected':''}>Verweigert</option>
          </select></div>`;
      }).join('')}</div>
      <div class="card pad stack" style="background:var(--surface-2)">
        <div class="xs muted">Membership direkt zuweisen</div>
        <div class="row wrap-row">
          <select id="grant-tier" style="width:150px">${state.plans.map(pl=>`<option value="${pl.slug}" ${p.membership_tier===pl.slug?'selected':''}>${esc(pl.name)}</option>`).join('')}</select>
          <select id="grant-days" style="width:130px"><option value="30">30 Tage</option><option value="90">90 Tage</option><option value="365">1 Jahr</option><option value="0">Unbegrenzt</option></select>
          <button class="btn btn-ok btn-sm" type="button" data-action="grant-mem" data-id="${p.id}">Zuweisen</button>
        </div>
      </div>
      <label class="xs muted">Interne Admin-Notiz<textarea class="input" name="admin_notes" rows="2">${esc(p.admin_notes||'')}</textarea></label>
      <div id="au-err" class="alert alert-err hidden"></div>
      <button class="btn btn-primary" type="submit">${ic('check',15)} Speichern</button>
    </form>`);
}

function openRoleModal(role = null) {
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">${role?'Rolle bearbeiten':'Neue Rolle'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div>
    <form id="role-form" data-edit="${role?'1':''}" class="stack" novalidate>
      <div class="grid-2">
        <label class="xs muted">Slug (a-z, _)<input class="input" name="slug" value="${esc(role?.slug||'')}" ${role?'readonly':''} placeholder="z.B. event_helper"></label>
        <label class="xs muted">Anzeigename<input class="input" name="label" value="${esc(role?.label||'')}"></label>
      </div>
      <div class="grid-2">
        <label class="xs muted">Rang (0-99)<input class="input" name="rank" type="number" value="${role?.rank??15}"></label>
        <label class="xs muted">Farbe<input class="input" name="color" type="color" value="${esc(role?.color||'#4f46e5')}" style="height:42px;padding:4px"></label>
      </div>
      <input class="input" name="description" placeholder="Beschreibung" value="${esc(role?.description||'')}">
      <div class="perm-grid">${PERM_DEFS.map(([k,l])=>`<label class="toggle perm-row"><span>${l}</span><input type="checkbox" name="rp_${k}" ${role?.permissions?.[k]?'checked':''}></label>`).join('')}</div>
      <button class="btn btn-primary" type="submit">Rolle speichern</button>
    </form>`);
}

function openPlanModal(pl = null) {
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">${pl?'Plan bearbeiten':'Neuer Membership-Plan'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div>
    <form id="plan-form" data-id="${pl?.id||''}" class="stack" novalidate>
      <div class="grid-2">
        <label class="xs muted">Slug<input class="input" name="slug" value="${esc(pl?.slug||'')}" placeholder="z.B. gold"></label>
        <label class="xs muted">Name<input class="input" name="name" value="${esc(pl?.name||'')}"></label>
      </div>
      <input class="input" name="description" placeholder="Beschreibung" value="${esc(pl?.description||'')}">
      <div class="grid-2">
        <label class="xs muted">Preis (EUR)<input class="input" name="price" value="${pl?(pl.price_cents/100).toFixed(2).replace('.',','):'9,90'}"></label>
        <label class="xs muted">Laufzeit (Tage)<input class="input" name="duration_days" type="number" value="${pl?.duration_days||30}"></label>
      </div>
      <div class="grid-2">
        <label class="xs muted">Rang<input class="input" name="rank" type="number" value="${pl?.rank||1}"></label>
        <label class="xs muted">Farbe<input class="input" name="badge_color" type="color" value="${esc(pl?.badge_color||'#4f46e5')}" style="height:42px;padding:4px"></label>
      </div>
      <label class="xs muted">Vorteile (1 pro Zeile)<textarea class="input" name="perks" rows="3">${esc((pl?.perks||[]).join('\n'))}</textarea></label>
      <label class="toggle"><input type="checkbox" name="is_active" ${pl?.is_active!==false?'checked':''}> Plan aktiv sichtbar</label>
      <button class="btn btn-primary" type="submit">Plan speichern</button>
    </form>`);
}

async function refreshTicketChat(tid) {
  const box = document.getElementById('sup-msgs'); if (!box) return;
  const { data } = await supabase.from('support_messages').select('*').eq('ticket_id',tid).order('created_at',{ascending:true});
  box.innerHTML = (data||[]).map(m=>`<div class="chat-msg ${m.is_internal?'internal':m.is_staff?'staff':''}">
    <div class="row between"><strong class="xs">${esc(state.publicProfiles[m.sender_id]?.display_name||'User')} ${m.is_internal?'(Intern)':m.is_staff?'(Support)':''}</strong><span class="xs muted">${fmtDate(m.created_at)}</span></div>
    <div class="small">${esc(m.body)}</div>
  </div>`).join('')||'<div class="xs muted">Noch keine Nachrichten.</div>';
  box.scrollTop = box.scrollHeight;
}

async function openTicketModal(tid) {
  const t = state.myTickets.find(x=>x.id===tid) || state.admin.tickets.find(x=>x.id===tid);
  if (!t) return;
  state.openTicketId = tid;
  const staff = hasPerm('manage_support');
  openModal(`<div class="row between" style="margin-bottom:.65rem"><div><h3 style="margin:0">${esc(t.subject)}</h3><div class="xs muted">${esc(t.category)} · ${esc(t.priority)} · ${esc(t.status)}</div></div><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div>
    ${staff?`<div class="row wrap-row" style="margin-bottom:.65rem">
      <select id="tk-status" data-id="${t.id}" style="width:auto"><option value="open" ${t.status==='open'?'selected':''}>open</option><option value="in_progress" ${t.status==='in_progress'?'selected':''}>in_progress</option><option value="waiting" ${t.status==='waiting'?'selected':''}>waiting</option><option value="closed" ${t.status==='closed'?'selected':''}>closed</option></select>
      <select id="tk-prio" data-id="${t.id}" style="width:auto"><option value="low" ${t.priority==='low'?'selected':''}>low</option><option value="normal" ${t.priority==='normal'?'selected':''}>normal</option><option value="high" ${t.priority==='high'?'selected':''}>high</option><option value="urgent" ${t.priority==='urgent'?'selected':''}>urgent</option></select>
      <button class="btn btn-ghost btn-sm" type="button" data-action="canned" data-msg="Vielen Dank! Wir prüfen dein Anliegen und melden uns gleich.">Baustein: Prüfen</button>
    </div>`:''}
    <div id="sup-msgs" class="chat-box" style="margin-bottom:.65rem"></div>
    <form id="sup-msg-form" data-id="${t.id}" class="stack" novalidate>
      <textarea class="input" name="body" rows="2" placeholder="Nachricht schreiben..."></textarea>
      <div class="row between wrap-row">
        ${staff?`<label class="toggle"><input type="checkbox" name="is_internal"> Interne Team-Notiz (unsichtbar für User)</label>`:'<span></span>'}
        <button class="btn btn-primary btn-sm" type="submit">${ic('send',14)} Senden</button>
      </div>
    </form>`);
  await refreshTicketChat(tid);
}

async function refreshEventChat(evId) {
  const box=document.getElementById('ev-chat'); if(!box) return;
  const {data}=await supabase.from('event_messages').select('*').eq('event_id',evId).order('created_at',{ascending:true}).limit(80);
  box.innerHTML=(data||[]).map(m=>`<div class="chat-msg"><div class="row between"><strong class="xs">${esc(state.publicProfiles[m.user_id]?.display_name||'User')}</strong>${hasPerm('moderate_comments')?`<button class="link-btn" type="button" data-action="del-msg" data-id="${m.id}">${ic('trash',12)}</button>`:''}</div><div class="small">${esc(m.body)}</div></div>`).join('')||'<div class="xs muted">Leer</div>';
  box.scrollTop=box.scrollHeight;
}

async function openDetailModal(evId) {
  const ev = state.events.find(e=>e.id===evId); if(!ev) return;
  state.openEventId = evId;
  const locked = ev.is_paywall && !userHasMembership(ev.required_membership) && !isManager(ev);
  const myB = state.myBookings.find(b=>b.event_id===evId && b.status!=='cancelled');
  const free = Math.max(0, ev.capacity - bookedOf(evId));
  openModal(`<div class="cover ${locked?'locked':''}" style="${coverStyle(ev)};border-radius:1rem;height:165px;margin-bottom:.8rem">
    <div class="row between"><span class="tag">${esc(ev.category)}</span><button class="fav-btn" type="button" data-close="1">${ic('x',15)}</button></div>
    <h2 style="margin:0">${esc(ev.title)}</h2>
  </div>
  ${locked ? `<div class="paywall-box stack">
    <div style="color:#d97706">${ic('crown',34)}</div>
    <h3 style="margin:0">Exklusives Mitglieder-Event</h3>
    <div class="small muted">${esc(state.settings.paywall_message)}<br>Benötigter Plan: <strong>${esc(ev.required_membership.toUpperCase())}</strong></div>
    <button class="btn btn-primary" style="align-self:center" type="button" data-action="open-plans">${ic('crown',15)} Membership anfragen</button>
  </div>` : `<div class="stack">
    <div class="tabs"><button class="${state.detailTab==='info'?'active':''}" type="button" data-action="dtab" data-val="info">Info &amp; Buchung</button><button class="${state.detailTab==='chat'?'active':''}" type="button" data-action="dtab" data-val="chat">Chat</button></div>
    ${state.detailTab==='info'?`
      <div class="small muted">${fmtDate(ev.starts_at)} · ${esc(ev.location)}</div>
      <p style="margin:0;white-space:pre-line">${esc(ev.description)}</p>
      ${myB?`<div class="card pad row between" style="background:var(--surface-3)"><span><strong>${esc(myB.status)}</strong> · ${myB.seats}x · ${fmtPrice(myB.total_cents)}</span>${myB.status==='confirmed'?`<button class="btn btn-primary btn-sm" type="button" data-action="qr" data-id="${myB.id}">QR-Ticket</button>`:''}</div>`
        :`<form id="book-form" class="card pad stack" style="background:var(--surface-2)" novalidate>
          <div class="row between"><strong>${fmtPrice(ev.price_cents)}</strong><span class="xs muted">${free>0?free+' frei':'Warteliste'}</span></div>
          <div class="grid-2"><input class="input" name="seats" type="number" min="1" max="${ev.max_per_user||10}" value="1"><input class="input" name="promo" placeholder="Rabattcode"></div>
          <div id="book-err" class="alert alert-err hidden"></div>
          <button id="book-btn" class="btn btn-primary" type="button" data-action="book" data-id="${ev.id}">${ic('ticket',14)} ${ev.price_cents>0?'Reservieren (Zahlung danach)':'Jetzt buchen'}</button>
        </form>`}
    `:`<div class="stack"><div id="ev-chat" class="chat-box"></div>${state.user?`<form id="ev-chat-form" data-id="${ev.id}" class="row" novalidate><input class="input" name="body" placeholder="Nachricht..."><button class="btn btn-primary btn-sm" type="submit">${ic('send',14)}</button></form>`:''}</div>`}
  </div>`}`);
  if (!locked && state.detailTab==='chat') await refreshEventChat(evId);
}

function openEventEditor(ev=null) {
  const dt = ev ? new Date(new Date(ev.starts_at).getTime()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16) : new Date(Date.now()+3*86400000-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16);
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">${ev?'Event bearbeiten':'Neues Event'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div>
    <form id="event-form" class="stack" novalidate>
      <input type="hidden" name="id" value="${esc(ev?.id||'')}">
      <input class="input" name="title" placeholder="Titel" value="${esc(ev?.title||'')}">
      <div class="preset-grid">${PRESETS.map(p=>`<button type="button" class="preset-dot" data-preset-url="${esc(p.url)}" style="${p.url?`background-image:url('${esc(p.url)}')`:`background:${p.style}`}"></button>`).join('')}</div>
      <input class="input" name="image_url" placeholder="Cover URL (optional)" value="${esc(ev?.image_url||'')}">
      <textarea class="input" name="description" rows="3" placeholder="Beschreibung">${esc(ev?.description||'')}</textarea>
      <div class="grid-2"><select name="category">${CATEGORIES.slice(1).map(c=>`<option ${(ev?.category||'Tech')===c?'selected':''}>${c}</option>`).join('')}</select><select name="status"><option value="published" ${(!ev||ev.status==='published')?'selected':''}>published</option><option value="draft" ${ev?.status==='draft'?'selected':''}>draft</option><option value="paused" ${ev?.status==='paused'?'selected':''}>paused</option><option value="cancelled" ${ev?.status==='cancelled'?'selected':''}>cancelled</option></select></div>
      <div class="grid-2"><input class="input" name="location" placeholder="Location" value="${esc(ev?.location||'')}"><input class="input" name="startsAt" type="datetime-local" value="${dt}"></div>
      <div class="grid-2"><input class="input" name="capacity" type="number" min="1" value="${ev?.capacity||50}"><input class="input" name="price" placeholder="Preis EUR" value="${ev?(ev.price_cents/100).toFixed(2).replace('.',','):'0'}"></div>
      <div class="card pad stack" style="background:var(--surface-2)">
        <label class="toggle"><input type="checkbox" name="is_paywall" ${ev?.is_paywall?'checked':''}> Paywall aktiv (nur für Mitglieder)</label>
        <label class="xs muted">Benötigter Plan<select name="required_membership">${state.plans.map(pl=>`<option value="${pl.slug}" ${(ev?.required_membership||'free')===pl.slug?'selected':''}>${esc(pl.name)}</option>`).join('')}</select></label>
        ${hasPerm('feature_events')?`<label class="toggle"><input type="checkbox" name="is_featured" ${ev?.is_featured?'checked':''}> Highlight auf Startseite</label>`:''}
      </div>
      <div id="ev-err" class="alert alert-err hidden"></div>
      <button id="ev-save" class="btn btn-primary" type="button" data-action="save-event">${ic('check',15)} Speichern</button>
    </form>`);
}

async function openAttendeesModal(evId) {
  const { data, error } = await supabase.rpc('get_event_attendees_v2',{p_event_id:evId});
  if (error) return toast(fmtErr(error),'err');
  openModal(`<div class="row between" style="margin-bottom:.7rem"><h3 style="margin:0">Teilnehmer &amp; Check-in</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div>
    <div class="table-wrap"><table><thead><tr><th>Name</th><th>Code</th><th>Summe</th><th>Status</th><th></th></tr></thead><tbody>
      ${(data||[]).map(b=>`<tr><td>${esc(b.display_name||'User')}</td><td><code>${esc(b.ticket_code)}</code></td><td>${fmtPrice(b.total_cents)}</td><td>${b.checked_in_at?'<span class="status-pill s-approved">Drin</span>':`<span class="status-pill s-${b.status}">${esc(b.status)}</span>`}</td><td><div class="row">
        ${b.status==='awaiting_payment'?`<button class="btn btn-ok btn-sm" type="button" data-action="mark-paid" data-id="${b.id}" data-ev="${evId}">Bezahlt</button>`:''}
        ${b.status==='confirmed'&&!b.checked_in_at?`<button class="btn btn-ok btn-sm" type="button" data-action="qchk" data-ev="${evId}" data-code="${esc(b.ticket_code)}">${ic('check',12)}</button>`:''}
      </div></td></tr>`).join('')||'<tr><td colspan="5" class="muted">Keine Buchungen.</td></tr>'}
    </tbody></table></div>`);
}

// =========================================================
// EVENTS & HANDLERS
// =========================================================
document.getElementById('bottomnav').addEventListener('click', e => { const b=e.target.closest('[data-nav]'); if(!b) return; state.view=b.dataset.nav; render(); scrollTo({top:0,behavior:'smooth'}); });
document.getElementById('btn-auth').addEventListener('click', () => state.user?(state.view='profile',render()):openAuthModal('login'));
document.getElementById('btn-notif').addEventListener('click', async () => {
  if (!state.user) return openAuthModal('login');
  await supabase.from('notifications').update({is_read:true}).eq('user_id',state.user.id).eq('is_read',false);
  state.notifications.forEach(n=>n.is_read=true); updateChrome();
  openModal(`<div class="row between" style="margin-bottom:.7rem"><h3 style="margin:0">Benachrichtigungen</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div><div class="stack">${state.notifications.map(n=>`<div class="card pad" style="background:var(--surface-2)"><strong>${esc(n.title)}</strong><div class="xs muted">${esc(n.body)}</div></div>`).join('')||'<div class="small muted">Leer</div>'}</div>`);
});
document.body.addEventListener('input', e => {
  if (e.target.id==='search-input') { state.q=e.target.value; renderEvents(true); const x=document.getElementById('search-input'); if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length);} }
  if (e.target.id==='user-q') { state.userQ=e.target.value; renderAdmin(true); const x=document.getElementById('user-q'); if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length);} }
  if (e.target.id==='log-q') { state.logQ=e.target.value; renderAdmin(true); const x=document.getElementById('log-q'); if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length);} }
});
document.body.addEventListener('change', async e => {
  if (e.target.id==='sort-select') { state.sort=e.target.value; renderEvents(true); }
  if (e.target.id==='user-role-f') { state.userRoleF=e.target.value; renderAdmin(true); }
  if (e.target.id==='tk-status') { await supabase.from('support_tickets').update({status:e.target.value,updated_at:new Date().toISOString()}).eq('id',e.target.dataset.id); toast('Status gespeichert','ok'); await loadData(true); }
  if (e.target.id==='tk-prio') { await supabase.from('support_tickets').update({priority:e.target.value,updated_at:new Date().toISOString()}).eq('id',e.target.dataset.id); toast('Priorität gespeichert','ok'); await loadData(true); }
});

document.body.addEventListener('click', async e => {
  if (e.target.dataset.close) return closeModal();
  if (e.target.dataset.presetUrl!==undefined) { const f=document.getElementById('event-form'); if(f) f.elements.image_url.value=e.target.dataset.presetUrl; return; }
  const el=e.target.closest('[data-action]'); if(!el) return;
  const a=el.dataset.action, id=el.dataset.id;
  if (a==='fav') e.stopPropagation();
  try {
    if (a==='cat') { state.cat=el.dataset.val; renderEvents(true); }
    else if (a==='ttab') { state.ticketTab=el.dataset.val; renderBookings(true); }
    else if (a==='atab') { state.adminTab=el.dataset.val; renderAdmin(true); }
    else if (a==='dtab') { state.detailTab=el.dataset.val; await openDetailModal(state.openEventId); }
    else if (a==='supf') { state.supFilter=el.dataset.val; renderAdmin(true); }
    else if (a==='open-login') openAuthModal('login');
    else if (a==='auth-tab') openAuthModal(el.dataset.val);
    else if (a==='google-login') await signInWithGoogle();
    else if (a==='open-plans') openPlansModal();
    else if (a==='detail') { state.detailTab='info'; await openDetailModal(id); }
    else if (a==='fav') {
      if (!state.user) return openAuthModal('login');
      if (state.myFavs.has(id)) { await supabase.from('favorites').delete().eq('user_id',state.user.id).eq('event_id',id); state.myFavs.delete(id); }
      else { await supabase.from('favorites').insert({user_id:state.user.id,event_id:id}); state.myFavs.add(id); }
      render(true);
    }
    else if (a==='book') {
      if (!state.user) return openAuthModal('login');
      const f=document.getElementById('book-form'); const d=Object.fromEntries(new FormData(f).entries());
      const { data, error } = await supabase.rpc('book_event_v2',{p_event_id:id,p_seats:Number(d.seats)||1,p_promo_code:d.promo||null});
      if (error) return showErr('book-err', fmtErr(error));
      toast(data.status==='awaiting_payment'?'Reserviert - Zahlung offen':data.status==='confirmed'?`Gebucht: ${data.ticket_code}`:'Warteliste','ok');
      await loadData(true); await openDetailModal(id);
    }
    else if (a==='qr') {
      const b=state.myBookings.find(x=>x.id===id); if(b) openModal(`<div class="stack" style="align-items:center;text-align:center"><div class="row between" style="width:100%"><h3 style="margin:0">Ticket</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div><div class="qr-box">${drawQR(b.ticket_code)}</div><code style="font-size:1.1rem;font-weight:900">${esc(b.ticket_code)}</code></div>`);
    }
    else if (a==='cancel-bk') { if(!confirm('Stornieren?')) return; const{error}=await supabase.rpc('cancel_booking',{p_booking_id:id}); if(error) throw error; toast('Storniert','ok'); await loadData(true); }
    else if (a==='new-event') openEventEditor(null);
    else if (a==='edit-event') openEventEditor(state.events.find(x=>x.id===id));
    else if (a==='save-event') {
      if (state.saving) return;
      const f=document.getElementById('event-form'); const d=Object.fromEntries(new FormData(f).entries());
      if (!d.title?.trim()||d.title.trim().length<3) return showErr('ev-err','Titel min. 3 Zeichen.');
      if (!d.location?.trim()) return showErr('ev-err','Location angeben.');
      const payload={title:d.title.trim(),description:d.description||'',category:d.category,status:d.status,location:d.location.trim(),starts_at:new Date(d.startsAt).toISOString(),capacity:Math.max(1,Number(d.capacity)||50),price_cents:Math.max(0,Math.round(parseEuro(d.price)*100)),image_url:safeUrl(d.image_url)||null,is_paywall:!!f.elements.is_paywall?.checked,required_membership:d.required_membership||'free',...(hasPerm('feature_events')?{is_featured:!!f.elements.is_featured?.checked}:{})};
      state.saving=true;
      try {
        const {data,error}=d.id?await supabase.from('events').update(payload).eq('id',d.id).select():await supabase.from('events').insert({...payload,created_by:state.user.id}).select();
        if(error) return showErr('ev-err',fmtErr(error));
        if(!data?.length) return showErr('ev-err','Nichts gespeichert.');
        closeModal(); toast('Event gespeichert','ok'); await loadData(true);
      } finally { state.saving=false; }
    }
    else if (a==='del-event') { if(!confirm('Event löschen?')) return; await supabase.from('events').delete().eq('id',id); toast('Gelöscht','ok'); await loadData(true); }
    else if (a==='attendees') await openAttendeesModal(id);
    else if (a==='qchk') { const{error}=await supabase.rpc('checkin_ticket',{p_event_id:el.dataset.ev,p_ticket_code:el.dataset.code}); if(error) throw error; toast('Eingecheckt','ok'); await openAttendeesModal(el.dataset.ev); }
    else if (a==='mark-paid') { const ref=prompt('Zahlungsreferenz (optional):')||''; const{error}=await supabase.rpc('mark_booking_paid',{p_booking_id:id,p_ref:ref}); if(error) throw error; toast('Als bezahlt markiert','ok'); await loadData(true); if(el.dataset.ev) await openAttendeesModal(el.dataset.ev); }
    else if (a==='edit-user') openAdminUserModal(id);
    else if (a==='grant-mem') {
      const tier=document.getElementById('grant-tier').value, days=Number(document.getElementById('grant-days').value);
      const {error}=await supabase.rpc('grant_membership',{p_user_id:id,p_tier:tier,p_days:days});
      if(error) throw error; toast('Membership zugewiesen','ok'); closeModal(); await loadData(true);
    }
    else if (a==='req-plan') {
      if (!state.user) return openAuthModal('login');
      const note=prompt('Optionaler Zahlungs-/Kontakt-Hinweis für den Admin:')||'';
      const {error}=await supabase.from('membership_requests').insert({user_id:state.user.id,plan_id:id,status:'pending',payment_note:note});
      if(error) throw error; toast('Anfrage gesendet (wartet auf Admin-Freigabe)','ok'); await loadData(true); openPlansModal();
    }
    else if (a==='rev-mem') {
      const ok=el.dataset.ok==='1', days=Number(el.dataset.days);
      const note=ok?'':(prompt('Grund (optional):')||'');
      const {error}=await supabase.rpc('review_membership_request',{p_req_id:id,p_approve:ok,p_days:days,p_admin_note:note});
      if(error) throw error; toast(ok?'Membership freigegeben':'Abgelehnt','ok'); await loadData(true);
    }
    else if (a==='new-role') openRoleModal(null);
    else if (a==='edit-role') openRoleModal(state.roles.find(r=>r.slug===el.dataset.slug));
    else if (a==='del-role') { if(!confirm('Rolle löschen?')) return; const{error}=await supabase.from('custom_roles').delete().eq('slug',el.dataset.slug); if(error) throw error; toast('Gelöscht'); await loadData(true); }
    else if (a==='new-plan') openPlanModal(null);
    else if (a==='edit-plan') openPlanModal(state.plans.find(p=>p.id===id));
    else if (a==='new-ticket') {
      openModal(`<div class="row between" style="margin-bottom:.7rem"><h3 style="margin:0">Neues Support-Ticket</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div>
        <form id="ticket-form" class="stack" novalidate>
          <input class="input" name="subject" placeholder="Betreff">
          <div class="grid-2"><select name="category"><option value="general">Allgemein</option><option value="payment">Zahlung</option><option value="event">Event</option><option value="account">Account</option><option value="bug">Bug</option></select><select name="priority"><option value="normal">Normal</option><option value="high">Hoch</option><option value="low">Niedrig</option></select></div>
          <textarea class="input" name="body" rows="3" placeholder="Beschreibe dein Anliegen..."></textarea>
          <button class="btn btn-primary" type="submit">${ic('send',14)} Ticket erstellen</button>
        </form>`);
    }
    else if (a==='open-ticket') await openTicketModal(id);
    else if (a==='canned') { const ta=document.querySelector('#sup-msg-form textarea'); if(ta) ta.value=el.dataset.msg; }
    else if (a==='res-rep') { await supabase.from('reports').update({status:el.dataset.st,resolved_by:state.user.id}).eq('id',id); toast('Aktualisiert','ok'); await loadData(true); }
    else if (a==='del-bw') { await supabase.from('blocked_words').delete().eq('id',id); await loadData(true); }
    else if (a==='tog-ann') { await supabase.from('announcements').update({is_active:el.dataset.on!=='true'}).eq('id',id); await loadData(true); }
    else if (a==='del-ann') { await supabase.from('announcements').delete().eq('id',id); await loadData(true); }
    else if (a==='del-msg') { await supabase.from('event_messages').delete().eq('id',id); await refreshEventChat(state.openEventId); }
    else if (a==='backup') dlFile('eventapp-backup.json', JSON.stringify({events:state.events,profiles:state.admin.profiles,roles:state.roles,plans:state.plans,reports:state.admin.reports,logs:state.admin.logs},null,2),'application/json');
    else if (a==='csv-logs') dlFile('audit-logs.csv', ['Zeit;Aktion;Ziel', ...state.admin.logs.map(l=>`${l.created_at};${l.action};${l.target_type}`)].join('\n'),'text/csv');
    else if (a==='toggle-dark') { document.body.classList.toggle('dark'); localStorage.setItem('ea_dark',document.body.classList.contains('dark')?'1':'0'); render(true); }
    else if (a==='accent') { document.body.dataset.accent=el.dataset.val; localStorage.setItem('ea_accent',el.dataset.val); render(true); }
    else if (a==='logout') { await supabase.auth.signOut(); state.view='events'; await loadData(true); }
    else if (a==='delete-account') { if(!confirm('Account löschen?')) return; await callServerApi('/delete-account',{method:'POST'}); await supabase.auth.signOut(); await loadData(true); }
  } catch (err) { toast(fmtErr(err),'err'); }
});

document.body.addEventListener('submit', async e => {
  e.preventDefault();
  const f=e.target, d=Object.fromEntries(new FormData(f).entries());
  try {
    if (f.id==='login-form') { const{error}=await supabase.auth.signInWithPassword({email:d.email.trim(),password:d.password}); if(error) return showErr('auth-err',fmtErr(error)); closeModal(); await loadData(true); }
    else if (f.id==='register-form') { const{error}=await supabase.auth.signUp({email:d.email.trim(),password:d.password,options:{data:{display_name:d.name.trim()}}}); if(error) return showErr('auth-err',fmtErr(error)); closeModal(); toast('Account erstellt','ok'); await loadData(true); }
    else if (f.id==='profile-form') { const{error}=await supabase.from('profiles').update({display_name:d.name.trim(),bio:d.bio||'',avatar_url:safeUrl(d.avatar)||null}).eq('id',state.user.id); if(error) throw error; toast('Gespeichert','ok'); await loadData(true); }
    else if (f.id==='ev-chat-form') { if(!d.body?.trim()) return; const{error}=await supabase.from('event_messages').insert({event_id:f.dataset.id,user_id:state.user.id,body:d.body.trim()}); if(error) throw error; f.reset(); await refreshEventChat(f.dataset.id); }
    else if (f.id==='appeal-form') {
      if(!d.body?.trim()) throw new Error('Bitte Nachricht eingeben.');
      const {data:tk,error}=await supabase.from('support_tickets').insert({user_id:state.user.id,subject:'Einspruch gegen Kontosperre',category:'appeal',priority:'high',status:'open'}).select().single();
      if(error) throw error;
      await supabase.from('support_messages').insert({ticket_id:tk.id,sender_id:state.user.id,body:d.body.trim(),is_staff:false,is_internal:false});
      toast('Einspruch gesendet','ok'); await loadData(true);
    }
    else if (f.id==='ticket-form') {
      if(!d.subject?.trim()||!d.body?.trim()) throw new Error('Betreff & Text erforderlich.');
      const {data:tk,error}=await supabase.from('support_tickets').insert({user_id:state.user.id,subject:d.subject.trim(),category:d.category,priority:d.priority,status:'open'}).select().single();
      if(error) throw error;
      await supabase.from('support_messages').insert({ticket_id:tk.id,sender_id:state.user.id,body:d.body.trim(),is_staff:false,is_internal:false});
      closeModal(); toast('Ticket erstellt','ok'); await loadData(true); await openTicketModal(tk.id);
    }
    else if (f.id==='sup-msg-form') {
      if(!d.body?.trim()) return;
      const staff=hasPerm('manage_support');
      const {error}=await supabase.from('support_messages').insert({ticket_id:f.dataset.id,sender_id:state.user.id,body:d.body.trim(),is_staff:staff,is_internal:staff&&!!f.elements.is_internal?.checked});
      if(error) throw error;
      await supabase.from('support_tickets').update({updated_at:new Date().toISOString()}).eq('id',f.dataset.id);
      f.reset(); await refreshTicketChat(f.dataset.id);
    }
    else if (f.id==='admin-user-form') {
      // NUR explizit geänderte Rechte speichern (kein Löschen anderer Rollenrechte!)
      const perms = {};
      PERM_DEFS.forEach(([k]) => {
        const val = f.elements[`perm_${k}`]?.value;
        if (val === 'true') perms[k] = true;
        else if (val === 'false') perms[k] = false;
      });
      const toIso = (v) => v && !Number.isNaN(new Date(v).getTime()) ? new Date(v).toISOString() : null;
      const {error}=await supabase.rpc('admin_update_user',{
        p_user_id:f.dataset.id, p_role:d.role, p_permissions:perms,
        p_is_banned:!!f.elements.is_banned?.checked, p_banned_until:toIso(d.banned_until),
        p_ban_reason:d.ban_reason||'', p_muted_until:toIso(d.muted_until),
        p_is_verified:!!f.elements.is_verified?.checked, p_max_events:Number(d.max_events)||0, p_admin_notes:d.admin_notes||'',
      });
      if(error) return showErr('au-err',fmtErr(error));
      closeModal(); toast('Rechte sauber gespeichert','ok'); await loadData(true);
    }
    else if (f.id==='role-form') {
      const slug=(d.slug||'').trim().toLowerCase().replace(/[^a-z0-9_]/g,'');
      if(!slug||!d.label?.trim()) throw new Error('Slug & Name nötig.');
      const perms={}; PERM_DEFS.forEach(([k])=>{ if(f.elements[`rp_${k}`]?.checked) perms[k]=true; });
      const {error}=await supabase.from('custom_roles').upsert({slug,label:d.label.trim(),rank:Number(d.rank)||0,color:d.color||'#4f46e5',description:d.description||'',permissions:perms});
      if(error) throw error; closeModal(); toast('Rolle gespeichert','ok'); await loadData(true);
    }
    else if (f.id==='plan-form') {
      const payload={slug:d.slug.trim().toLowerCase(),name:d.name.trim(),description:d.description||'',price_cents:Math.max(0,Math.round(parseEuro(d.price)*100)),duration_days:Number(d.duration_days)||30,rank:Number(d.rank)||1,badge_color:d.badge_color||'#4f46e5',perks:String(d.perks||'').split('\n').map(x=>x.trim()).filter(Boolean),is_active:!!f.elements.is_active?.checked};
      const {error}=f.dataset.id?await supabase.from('membership_plans').update(payload).eq('id',f.dataset.id):await supabase.from('membership_plans').insert(payload);
      if(error) throw error; closeModal(); toast('Plan gespeichert','ok'); await loadData(true);
    }
    else if (f.id==='bw-form') { if(!d.word?.trim()) return; const{error}=await supabase.from('blocked_words').insert({word:d.word.trim().toLowerCase(),created_by:state.user.id}); if(error) throw error; f.reset(); await loadData(true); }
    else if (f.id==='ann-form') { if(!d.title?.trim()) throw new Error('Titel nötig.'); await supabase.from('announcements').insert({title:d.title.trim(),body:d.body||'',level:d.level,is_active:true,created_by:state.user.id}); f.reset(); toast('Ankündigung live','ok'); await loadData(true); }
    else if (f.id==='sys-form') {
      await supabase.from('app_settings').update({maintenance_mode:!!f.elements.maintenance_mode?.checked,registration_open:!!f.elements.registration_open?.checked,bookings_open:!!f.elements.bookings_open?.checked,paywall_enabled:!!f.elements.paywall_enabled?.checked,banner_text:d.banner_text||'',paywall_message:d.paywall_message||'',payment_instructions:d.payment_instructions||''}).eq('id',1);
      toast('Gespeichert','ok'); await loadData(true);
    }
  } catch (err) { toast(fmtErr(err),'err'); }
});

supabase.auth.onAuthStateChange(ev => { if(ev==='SIGNED_IN'||ev==='SIGNED_OUT') loadData(true); });
loadData();
