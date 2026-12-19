
import { supabase, signInWithGoogle, callServerApi } from './supabaseClient.js';

// SVG Vector Icons (keine Emojis!)
const I = {
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>',
  ticket:'<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M13 6v12"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M2 20c0-3 3-5 7-5s7 2 7 5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 15c2.5 0 5 1.3 5 4"/>',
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
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  qr:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/>',
  send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  megaphone:'<path d="m3 11 18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><circle cx="12" cy="17" r=".5"/>',
  refresh:'<path d="M23 4v6h-6"/><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
  badge:'<path d="M12 2 9 5H5v4l-3 3 3 3v4h4l3 3 3-3h4v-4l3-3-3-3V5h-4z"/><polyline points="9 12 11 14 15 10"/>',
  pin:'<path d="M12 17v5"/><path d="M9 10.8V4h6v6.8l2 2.2v2H7v-2z"/>',
  ban:'<circle cx="12" cy="12" r="9"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/>',
  video:'<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  poll:'<rect x="3" y="4" width="18" height="4" rx="1"/><rect x="3" y="10" width="12" height="4" rx="1"/><rect x="3" y="16" width="15" height="4" rx="1"/>',
  sliders:'<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="8" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
  msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
};
const ic = (name, sz = 16, fill = 'none') => `<svg class="ico" viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name] || ''}</svg>`;

const ROLES = ['user','vip','moderator','organizer','co_admin','admin','owner'];
const PERM_DEFS = [
  ['create_events','Events erstellen'],
  ['manage_all_events','Alle Events verwalten'],
  ['moderate_comments','Kommentare & Chat moderieren'],
  ['checkin_tickets','Tickets einchecken'],
  ['export_data','Daten/CSV exportieren'],
  ['ban_users','User sperren/bannen'],
  ['send_announcements','Ankündigungen senden'],
  ['manage_roles','Rollen & Rechte verwalten'],
  ['view_audit_logs','Audit-Logs einsehen'],
  ['manage_polls','Umfragen verwalten'],
];
const CATEGORIES = ['Alle','Musik','Tech','Sport','Food','Workshop','Community','Gaming','Fitness','Business','Kunst'];
const GRADIENTS = {
  Musik:'linear-gradient(135deg,#6d28d9,#ec4899)',Tech:'linear-gradient(135deg,#0f172a,#4f46e5)',
  Sport:'linear-gradient(135deg,#059669,#0ea5e9)',Food:'linear-gradient(135deg,#ea580c,#eab308)',
  Workshop:'linear-gradient(135deg,#2563eb,#14b8a6)',Community:'linear-gradient(135deg,#be185d,#6366f1)',
  Gaming:'linear-gradient(135deg,#4c1d95,#06b6d4)',Fitness:'linear-gradient(135deg,#15803d,#84cc16)',
  Business:'linear-gradient(135deg,#1e293b,#0284c7)',Kunst:'linear-gradient(135deg,#9d174d,#f59e0b)',
};
const PRESETS = [
  {label:'Standard',url:'',style:'linear-gradient(135deg,#4f46e5,#06b6d4)'},
  {label:'Konzert',url:'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=80'},
  {label:'Tech',url:'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80'},
  {label:'Food',url:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80'},
  {label:'Sport',url:'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=80'},
  {label:'Workshop',url:'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=80'},
];
const ACCENTS = [['indigo','#4f46e5'],['emerald','#059669'],['rose','#e11d48'],['amber','#d97706'],['cyan','#0284c7'],['slate','#334155']];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const safeUrl = (r) => { const s = String(r ?? '').trim(); return /^https?:\/\//i.test(s) ? s.replace(/["'()\r\n]/g,'') : ''; };
const fmtDate = (iso) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? '-' : d.toLocaleString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}); };
const fmtPrice = (c) => Number(c) > 0 ? (Number(c)/100).toFixed(2).replace('.',',') + ' EUR' : 'Kostenlos';
const monthShort = (iso) => new Date(iso).toLocaleString('de-DE',{month:'short'}).replace('.','');
const dayNum = (iso) => String(new Date(iso).getDate()).padStart(2,'0');
const countdown = (iso) => {
  const diff = new Date(iso).getTime() - Date.now();
  if (Number.isNaN(diff)) return '';
  if (diff < -7200000) return 'Beendet';
  if (diff < 0) return 'Live';
  const h = Math.floor(diff/3600000);
  if (h < 1) return `In ${Math.max(1,Math.floor(diff/60000))} Min.`;
  if (h < 24) return `In ${h} Std.`;
  const d = Math.floor(h/24);
  return d === 1 ? 'Morgen' : `In ${d} Tagen`;
};
const coverStyle = (ev) => { const u = safeUrl(ev?.image_url); return u ? `background-image:url('${esc(u)}')` : `background:${GRADIENTS[ev?.category]||GRADIENTS.Community}`; };
const parseEuro = (r) => { const c = String(r??'0').trim().replace(/\s+/g,'').replace(',','.'); return c===''?0:Number(c); };
const fmtErr = (e) => {
  const m = e?.message || String(e || 'Fehler');
  if (/row-level security/i.test(m)) return 'Keine Server-Berechtigung (RLS). Prüfe deine Rolle/Rechte.';
  if (/book_event_v2/i.test(m) && /function/i.test(m)) return 'Bitte erst das SQL-Upgrade (upgrade_v2.sql) in Supabase ausführen.';
  return m;
};

const state = {
  view:'events', q:'', cat:'Alle', format:'all', priceF:'all', timeF:'all', tagF:'', sort:'date',
  verifiedOnly:false, availOnly:false, layout:'grid', orgFilter:null,
  ticketTab:'upcoming', adminTab:'users', evFormTab:'basic', detailTab:'info',
  userSearch:'', logSearch:'', attQ:'', attStatus:'all', attEventId:null, attRows:[],
  user:null, profile:null, profileMissing:false, settings:{maintenance_mode:false,registration_open:true,bookings_open:true,banner_text:''},
  events:[], counts:{}, ratings:{}, publicProfiles:{}, myBookings:[], myFavs:new Set(), myFollows:new Set(),
  notifications:[], announcements:[], staffRows:[],
  admin:{profiles:[],reports:[],logs:[]},
  recent:JSON.parse(localStorage.getItem('ea_recent')||'[]'),
  openEventId:null, realtimeOn:false, loadSeq:0, saving:false, deepDone:false,
};

// Theme prefs
if (localStorage.getItem('ea_dark')==='1') document.body.classList.add('dark');
if (localStorage.getItem('ea_compact')==='1') document.body.classList.add('compact');
if (localStorage.getItem('ea_nomotion')==='1') document.body.classList.add('no-motion');
document.body.dataset.accent = localStorage.getItem('ea_accent') || 'indigo';

// Client-seitige Spiegelung der Server-Rechte (echte Sperre bleibt in Supabase!)
function hasPerm(perm) {
  const p = state.profile;
  if (!p || p.is_banned) return false;
  if (p.role === 'owner') return true;
  if (p.permissions?.[perm] === true) return true;
  if (p.permissions?.[perm] === false) return false;
  if (p.role === 'admin') return perm !== 'manage_owners';
  if (p.role === 'co_admin') return ['create_events','manage_all_events','moderate_comments','checkin_tickets','export_data','ban_users','send_announcements','manage_roles','view_audit_logs','manage_polls'].includes(perm);
  if (p.role === 'organizer') return ['create_events','checkin_tickets','export_data','manage_polls'].includes(perm);
  if (p.role === 'moderator') return ['moderate_comments','ban_users','view_audit_logs'].includes(perm);
  return false;
}
const isManager = (ev) => hasPerm('manage_all_events') || (state.user && ev?.created_by === state.user.id) || state.staffRows.some(s => s.event_id === ev?.id && s.user_id === state.user?.id && s.role === 'editor');
const isScanner = (ev) => isManager(ev) || state.staffRows.some(s => s.event_id === ev?.id && s.user_id === state.user?.id);

const viewEl = document.getElementById('view');
const modalRoot = document.getElementById('modal-root');

function toast(msg, type = '') {
  const root = document.getElementById('toast-root');
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.innerHTML = `${ic(type==='err'?'alert':type==='ok'?'check':'bell',15)}<span>${esc(msg)}</span>`;
  root.appendChild(el);
  setTimeout(() => el.remove(), type==='err'?5000:3000);
}
const closeModal = () => { modalRoot.innerHTML = ''; state.openEventId = null; };
const openModal = (html) => { modalRoot.innerHTML = `<div class="modal-backdrop" data-close="1"><div class="modal-panel"><div class="grab"></div>${html}</div></div>`; };
const showErr = (id, msg) => { const b = document.getElementById(id); if (b) { b.innerHTML = `${ic('alert',15)}<span>${esc(msg)}</span>`; b.classList.remove('hidden'); } };
const hideErr = (id) => { const b = document.getElementById(id); if (b) { b.innerHTML = ''; b.classList.add('hidden'); } };

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalRoot.innerHTML) closeModal();
  if (e.key === '/' && !modalRoot.innerHTML && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
    const s = document.getElementById('search-input'); if (s) { e.preventDefault(); s.focus(); }
  }
});

function renderNav() {
  const items = [['events','Events','calendar'],['bookings','Tickets','ticket'],['manage','Studio','plus'],['admin','Admin','shield'],['profile','Profil','user']];
  document.getElementById('nav-grid').innerHTML = items.map(([k,l,icon]) => `<button class="nav-btn ${state.view===k?'active':''}" type="button" data-nav="${k}">${ic(icon,20)}<span>${l}</span></button>`).join('');
  document.getElementById('btn-notif').innerHTML = `${ic('bell',18)}<span id="notif-dot" class="badge-dot hidden">0</span>`;
}

function updateChrome() {
  renderNav();
  const pill = document.getElementById('role-pill');
  const authBtn = document.getElementById('btn-auth');
  const dot = document.getElementById('notif-dot');
  const livePill = document.getElementById('live-pill');
  livePill.classList.toggle('on', state.realtimeOn);
  livePill.querySelector('span:last-child').textContent = state.realtimeOn ? 'Live' : 'Sync';

  if (state.user) {
    pill.textContent = state.profile?.is_banned ? 'GESPERRT' : (state.profile?.role || 'profil fehlt');
    pill.classList.remove('hidden');
    authBtn.textContent = (state.profile?.display_name || state.user.email || 'Profil').split(/[\s@]/)[0];
    const unread = state.notifications.filter(n => !n.is_read).length;
    dot.textContent = unread; dot.classList.toggle('hidden', unread === 0);
  } else {
    pill.classList.add('hidden'); authBtn.textContent = 'Login'; dot.classList.add('hidden');
  }

  const banners = [];
  if (state.settings?.maintenance_mode) banners.push(`<div class="sys-banner critical">${ic('alert',14)}<span>Wartungsmodus aktiv – nur Admins haben vollen Zugriff.</span></div>`);
  if (state.settings?.banner_text) banners.push(`<div class="sys-banner">${ic('megaphone',14)}<span>${esc(state.settings.banner_text)}</span></div>`);
  state.announcements.filter(a => a.is_active).slice(0,2).forEach(a => {
    banners.push(`<div class="sys-banner ${esc(a.level)}">${ic('megaphone',14)}<span><strong>${esc(a.title)}:</strong> ${esc(a.body)}</span></div>`);
  });
  document.getElementById('banner-root').innerHTML = banners.join('');
}

let rtChannel = null;
let rtTimer = null;
function scheduleRefresh() {
  clearTimeout(rtTimer);
  rtTimer = setTimeout(() => loadData(true), 220);
}
function initRealtime() {
  if (rtChannel) return;
  rtChannel = supabase.channel('eventapp-live')
    .on('postgres_changes', { event:'*', schema:'public', table:'events' }, scheduleRefresh)
    .on('postgres_changes', { event:'*', schema:'public', table:'bookings' }, scheduleRefresh)
    .on('postgres_changes', { event:'*', schema:'public', table:'comments' }, () => { if (state.openEventId && state.detailTab==='reviews') refreshDetailModal(state.openEventId); scheduleRefresh(); })
    .on('postgres_changes', { event:'*', schema:'public', table:'event_messages' }, () => { if (state.openEventId && state.detailTab==='chat') refreshDetailChat(state.openEventId); })
    .on('postgres_changes', { event:'*', schema:'public', table:'event_polls' }, () => { if (state.openEventId && state.detailTab==='polls') refreshDetailPolls(state.openEventId); })
    .on('postgres_changes', { event:'*', schema:'public', table:'event_poll_votes' }, () => { if (state.openEventId && state.detailTab==='polls') refreshDetailPolls(state.openEventId); })
    .on('postgres_changes', { event:'*', schema:'public', table:'notifications' }, scheduleRefresh)
    .on('postgres_changes', { event:'*', schema:'public', table:'profiles' }, scheduleRefresh)
    .on('postgres_changes', { event:'*', schema:'public', table:'announcements' }, scheduleRefresh)
    .on('postgres_changes', { event:'*', schema:'public', table:'app_settings' }, scheduleRefresh)
    .on('postgres_changes', { event:'*', schema:'public', table:'reports' }, scheduleRefresh)
    .subscribe((status) => {
      state.realtimeOn = status === 'SUBSCRIBED';
      updateChrome();
    });
}

async function loadData(silent = false) {
  const seq = ++state.loadSeq;
  if (!silent && !state.events.length) viewEl.innerHTML = `<div class="grid-cards">${'<div class="skeleton"></div>'.repeat(3)}</div>`;
  try {
    const { data:{ session } } = await supabase.auth.getSession();
    if (seq !== state.loadSeq) return;
    const user = session?.user || null;

    const [evR, cntR, ratR, ppR, annR, setR] = await Promise.all([
      supabase.from('events').select('*').order('starts_at',{ascending:true}),
      supabase.rpc('get_event_counts'),
      supabase.rpc('get_event_ratings'),
      supabase.from('public_profiles').select('*'),
      supabase.from('announcements').select('*').order('created_at',{ascending:false}),
      supabase.from('app_settings').select('*').eq('id',1).maybeSingle(),
    ]);
    if (seq !== state.loadSeq) return;
    state.user = user;
    state.events = evR.data || [];
    state.counts = Object.fromEntries((cntR.data||[]).map(c => [c.event_id, c]));
    state.ratings = Object.fromEntries((ratR.data||[]).map(r => [r.event_id, r]));
    state.publicProfiles = Object.fromEntries((ppR.data||[]).map(p => [p.id, p]));
    state.announcements = annR.data || [];
    if (setR.data) state.settings = setR.data;
    state.profileMissing = false;

    if (user) {
      const [pr, bk, fv, fl, nf, st] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
        supabase.from('bookings').select('*').eq('user_id', user.id).order('created_at',{ascending:false}),
        supabase.from('favorites').select('event_id').eq('user_id', user.id),
        supabase.from('follows').select('organizer_id').eq('follower_id', user.id),
        supabase.from('notifications').select('*').eq('user_id', user.id).order('created_at',{ascending:false}),
        supabase.from('event_staff').select('*').eq('user_id', user.id),
      ]);
      if (seq !== state.loadSeq) return;
      state.profile = pr.data || null;
      state.profileMissing = !state.profile;
      state.myBookings = bk.data || [];
      state.myFavs = new Set((fv.data||[]).map(f => f.event_id));
      state.myFollows = new Set((fl.data||[]).map(f => f.organizer_id));
      state.notifications = nf.data || [];
      state.staffRows = st.data || [];

      if (hasPerm('manage_roles') || hasPerm('ban_users') || hasPerm('moderate_comments') || hasPerm('view_audit_logs')) {
        const [ap, rp, al] = await Promise.all([
          supabase.from('profiles').select('*').order('created_at',{ascending:false}),
          supabase.from('reports').select('*').order('created_at',{ascending:false}),
          supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(80),
        ]);
        if (seq !== state.loadSeq) return;
        state.admin = { profiles: ap.data||[], reports: rp.data||[], logs: al.data||[] };
      }
    } else {
      state.profile = null; state.myBookings = []; state.myFavs = new Set(); state.myFollows = new Set(); state.notifications = []; state.staffRows = [];
    }
    initRealtime();
  } catch (err) {
    console.error(err);
    if (!silent) toast(fmtErr(err),'err');
  } finally {
    if (seq === state.loadSeq) {
      updateChrome();
      if (!silent || !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)) render(true);
      if (!state.deepDone) {
        const did = new URLSearchParams(window.location.search).get('event');
        if (did && state.events.some(e => e.id === did)) { state.deepDone = true; openDetailModal(did); history.replaceState({},'',window.location.pathname); }
      }
    }
  }
}

const bookedOf = (id) => Number(state.counts[id]?.booked_seats || 0);
const wlOf = (id) => Number(state.counts[id]?.waitlist_seats || 0);

function drawQR(text, sz = 160) {
  let seed = 0; for (let i=0;i<text.length;i++) seed = (seed*31 + text.charCodeAt(i))>>>0;
  const n=15, s=10, size=n*s; let rects='';
  const c = (x,y) => `<rect x="${x*s}" y="${y*s}" width="${3*s}" height="${3*s}" fill="#0f172a"/><rect x="${(x+.6)*s}" y="${(y+.6)*s}" width="${1.8*s}" height="${1.8*s}" fill="#fff"/><rect x="${(x+1)*s}" y="${(y+1)*s}" width="${s}" height="${s}" fill="#0f172a"/>`;
  for (let y=0;y<n;y++) for (let x=0;x<n;x++) {
    if ((x<4&&y<4)||(x>n-5&&y<4)||(x<4&&y>n-5)) continue;
    seed = (seed*1664525+1013904223)>>>0;
    if ((seed>>>24)&1) rects += `<rect x="${x*s}" y="${y*s}" width="${s}" height="${s}" fill="#0f172a"/>`;
  }
  return `<svg id="qr-svg" viewBox="0 0 ${size} ${size}" width="${sz}" height="${sz}" xmlns="http://www.w3.org/2000/svg"><rect width="${size}" height="${size}" fill="#fff"/>${rects}${c(0,0)}${c(n-3,0)}${c(0,n-3)}</svg>`;
}
function downloadFile(name, content, mime) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([content],{type:mime})); a.download = name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1500);
}
function downloadQRPng(code) {
  const svg = document.getElementById('qr-svg'); if (!svg) return;
  const img = new Image();
  img.onload = () => {
    const cv = document.createElement('canvas'); cv.width = 480; cv.height = 540;
    const ctx = cv.getContext('2d'); ctx.fillStyle='#fff'; ctx.fillRect(0,0,480,540);
    ctx.drawImage(img,40,30,400,400); ctx.fillStyle='#0f172a'; ctx.font='bold 34px monospace'; ctx.textAlign='center'; ctx.fillText(code,240,490);
    const a = document.createElement('a'); a.download = `ticket-${code}.png`; a.href = cv.toDataURL('image/png'); a.click();
    toast('Ticket als PNG gespeichert','ok');
  };
  img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(new XMLSerializer().serializeToString(svg))));
}
function exportICS(ev) {
  const p = (d) => new Date(d).toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  const end = ev.ends_at ? new Date(ev.ends_at) : new Date(new Date(ev.starts_at).getTime()+7200000);
  downloadFile((ev.title||'event').toLowerCase().replace(/[^a-z0-9]+/gi,'-')+'.ics',
    ['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT',`DTSTART:${p(ev.starts_at)}`,`DTEND:${p(end)}`,`SUMMARY:${ev.title}`,`LOCATION:${ev.location}`,`DESCRIPTION:${(ev.description||'').replace(/\r?\n/g,' ')}`,'END:VEVENT','END:VCALENDAR'].join('\r\n'),
    'text/calendar;charset=utf-8');
  toast('Kalender-Datei (.ics) erstellt','ok');
}
async function shareEvent(ev) {
  const url = `${location.origin}${location.pathname}?event=${ev.id}`;
  if (navigator.share) { try { await navigator.share({title:ev.title,text:ev.subtitle||ev.title,url}); return; } catch(e){ if(e?.name==='AbortError') return; } }
  try { await navigator.clipboard.writeText(url); toast('Link kopiert','ok'); } catch { prompt('Link kopieren:', url); }
}
async function exportCSV(ev) {
  const { data, error } = await supabase.rpc('get_event_attendees_v2', { p_event_id: ev.id });
  if (error) return toast(fmtErr(error),'err');
  const lines = ['Code;Name;Tier;Plaetze;SummeEUR;Status;Promo;CheckIn;Notiz;Antwort'];
  (data||[]).forEach(b => lines.push(`${b.ticket_code};"${(b.display_name||'').replace(/"/g,'""')}";"${b.tier_name}";${b.seats};${(b.total_cents/100).toFixed(2)};${b.status};${b.promo_code||''};${b.checked_in_at||''};"${(b.note||'').replace(/"/g,'""')}";"${(b.custom_answer||'').replace(/"/g,'""')}"`));
  downloadFile(`teilnehmer-${ev.id}.csv`, lines.join('\n'), 'text/csv;charset=utf-8');
  toast('CSV exportiert','ok');
}

function getFilteredEvents() {
  let list = state.events.filter(e => e.visibility !== 'unlisted' || isManager(e));
  if (state.orgFilter) list = list.filter(e => e.created_by === state.orgFilter);
  if (state.cat !== 'Alle') list = list.filter(e => e.category === state.cat);
  if (state.format !== 'all') list = list.filter(e => e.format === state.format);
  if (state.priceF === 'free') list = list.filter(e => e.price_cents === 0);
  if (state.priceF === 'paid') list = list.filter(e => e.price_cents > 0);
  if (state.tagF) list = list.filter(e => (e.tags||[]).includes(state.tagF));
  if (state.availOnly) list = list.filter(e => e.capacity - bookedOf(e.id) > 0);
  if (state.verifiedOnly) list = list.filter(e => state.publicProfiles[e.created_by]?.is_verified);
  if (state.q.trim()) {
    const q = state.q.toLowerCase();
    list = list.filter(e => `${e.title} ${e.subtitle||''} ${e.location} ${e.city||''} ${e.description} ${(e.tags||[]).join(' ')} ${e.category}`.toLowerCase().includes(q));
  }
  const now = Date.now();
  if (state.timeF === 'today') {
    const t = new Date().toDateString(); list = list.filter(e => new Date(e.starts_at).toDateString() === t);
  } else if (state.timeF === 'week') {
    list = list.filter(e => { const d = new Date(e.starts_at).getTime() - now; return d >= 0 && d <= 7*86400000; });
  } else if (state.timeF === 'upcoming') list = list.filter(e => new Date(e.starts_at).getTime() >= now);
  else if (state.timeF === 'past') list = list.filter(e => new Date(e.starts_at).getTime() < now);

  if (state.sort === 'date') list.sort((a,b) => a.starts_at.localeCompare(b.starts_at));
  else if (state.sort === 'popular') list.sort((a,b) => bookedOf(b.id) - bookedOf(a.id));
  else if (state.sort === 'price_asc') list.sort((a,b) => a.price_cents - b.price_cents);
  else if (state.sort === 'price_desc') list.sort((a,b) => b.price_cents - a.price_cents);
  else if (state.sort === 'new') list.sort((a,b) => (b.created_at||'').localeCompare(a.created_at||''));
  else if (state.sort === 'rating') list.sort((a,b) => Number(state.ratings[b.id]?.avg_rating||0) - Number(state.ratings[a.id]?.avg_rating||0));
  return list;
}

function renderCard(ev, idx = 0) {
  const b = bookedOf(ev.id), free = Math.max(0, ev.capacity - b), pct = ev.capacity ? Math.min(100, Math.round(b/ev.capacity*100)) : 0;
  const r = state.ratings[ev.id], fav = state.myFavs.has(ev.id), org = state.publicProfiles[ev.created_by];
  if (state.layout === 'list') {
    return `<article class="card event-list-card" style="animation-delay:${Math.min(idx*35,280)}ms" data-action="detail" data-id="${ev.id}">
      <div class="date-badge" style="background:var(--surface-3)"><span class="m">${monthShort(ev.starts_at)}</span><span class="d" style="color:var(--text)">${dayNum(ev.starts_at)}</span></div>
      <div style="flex:1;min-width:0">
        <div class="row wrap-row"><strong>${esc(ev.title)}</strong>${ev.is_featured?`<span class="tag tag-hot">Highlight</span>`:''}${ev.status!=='published'?`<span class="status-pill s-${ev.status}">${esc(ev.status)}</span>`:''}</div>
        <div class="xs muted">${ic('mapPin',12)} ${esc(ev.city||ev.location)} · ${ic('clock',12)} ${countdown(ev.starts_at)}</div>
      </div>
      <div style="text-align:right"><strong>${fmtPrice(ev.price_cents)}</strong><div class="xs muted">${ev.show_remaining?(free>0?free+' frei':'Warteliste'):''}</div></div>
    </article>`;
  }
  return `<article class="card event-card" style="animation-delay:${Math.min(idx*40,320)}ms" data-action="detail" data-id="${ev.id}">
    <div class="cover" style="${coverStyle(ev)}">
      <div class="row between">
        <div class="date-badge"><span class="m">${monthShort(ev.starts_at)}</span><span class="d">${dayNum(ev.starts_at)}</span></div>
        <button class="fav-btn ${fav?'on':''}" type="button" data-action="fav" data-id="${ev.id}" aria-label="Merken">${ic('heart',16,fav?'currentColor':'none')}</button>
      </div>
      <div class="row wrap-row">
        <span class="tag">${esc(ev.category)}</span>
        ${ev.format!=='in_person'?`<span class="tag">${ic('video',11)} ${esc(ev.format)}</span>`:''}
        ${ev.price_cents===0?'<span class="tag tag-free">Gratis</span>':''}
        ${free===0?'<span class="tag tag-full">Warteliste</span>':pct>=80?'<span class="tag tag-hot">Fast voll</span>':''}
        ${ev.status!=='published'?`<span class="status-pill s-${ev.status}">${esc(ev.status)}</span>`:''}
      </div>
    </div>
    <div class="pad stack" style="gap:.42rem;flex:1">
      <div class="xs" style="color:var(--accent);font-weight:800;text-transform:uppercase">${countdown(ev.starts_at)} · ${fmtDate(ev.starts_at)}</div>
      <h3 style="margin:0;font-size:1.02rem;line-height:1.25">${esc(ev.title)}</h3>
      ${ev.subtitle?`<div class="xs muted">${esc(ev.subtitle)}</div>`:''}
      <div class="small muted row" style="gap:.3rem">${ic('mapPin',13)}<span>${esc(ev.city||ev.location)}</span></div>
      <div class="xs muted row" style="gap:.25rem"><span>${esc(org?.display_name||'Veranstalter')}</span>${org?.is_verified?`<span style="color:var(--accent)">${ic('badge',13)}</span>`:''}${r?`· ${ic('star',12,'#f59e0b')} ${r.avg_rating}`:''}</div>
      <div style="margin-top:auto;padding-top:.4rem" class="stack" >
        ${ev.show_remaining?`<div class="progress"><span style="width:${pct}%"></span></div>`:''}
        <div class="row between small"><strong>${fmtPrice(ev.price_cents)}</strong><span class="muted">${ev.show_remaining?(free>0?`${free} / ${ev.capacity} frei`:`${wlOf(ev.id)} WL`):''}</span></div>
      </div>
    </div>
  </article>`;
}

function renderEventsResults() {
  const box = document.getElementById('events-results'); if (!box) return;
  const list = getFilteredEvents();
  const clearBtn = document.getElementById('search-clear-btn');
  if (clearBtn) clearBtn.classList.toggle('hidden', !state.q);
  box.innerHTML = list.length
    ? `<div class="${state.layout==='grid'?'grid-cards':'stack'}">${list.map((e,i)=>renderCard(e,i)).join('')}</div>`
    : `<div class="card pad stack" style="text-align:center;padding:2.2rem 1rem"><div>${ic('calendar',36)}</div><strong>Keine passenden Events gefunden</strong><div class="row" style="justify-content:center"><button class="btn btn-ghost btn-sm" type="button" data-action="reset-filters">${ic('refresh',14)} Filter zurücksetzen</button>${hasPerm('create_events')?`<button class="btn btn-primary btn-sm" type="button" data-action="new-event">${ic('plus',14)} Event erstellen</button>`:''}</div></div>`;
}

function renderEvents(noAnim = false) {
  const feat = state.events.find(e => e.is_featured && e.status==='published') || state.events.find(e => e.status==='published' && new Date(e.starts_at).getTime() > Date.now());
  const fUrl = safeUrl(feat?.image_url);
  const recEvents = state.recent.map(id => state.events.find(e => e.id === id)).filter(Boolean).slice(0,4);
  viewEl.innerHTML = `<div class="${noAnim?'':'view-enter'}">
    ${state.profileMissing?`<div class="alert alert-err" style="margin-bottom:1rem">${ic('alert',18)}<span>Profil fehlt in <code>public.profiles</code>. Bitte SQL-Upgrade ausführen.</span></div>`:''}
    ${state.profile?.is_banned?`<div class="alert alert-err" style="margin-bottom:1rem">${ic('ban',18)}<span>Dein Konto wurde gesperrt${state.profile.ban_reason?': '+esc(state.profile.ban_reason):'.'}</span></div>`:''}
    ${feat ? `<div class="hero ${fUrl?'has-img':''}" style="${fUrl?`background-image:url('${esc(fUrl)}')`:''}">
      <span class="hero-kicker">${ic('clock',12)} Highlight · ${countdown(feat.starts_at)}</span>
      <h2>${esc(feat.title)}</h2>
      <div class="small" style="opacity:.92;margin-bottom:.85rem">${fmtDate(feat.starts_at)} · ${esc(feat.city||feat.location)} · ${fmtPrice(feat.price_cents)}</div>
      <div class="row wrap-row">
        <button class="btn btn-primary btn-sm" type="button" data-action="detail" data-id="${feat.id}">${ic('ticket',15)} Details &amp; Buchen</button>
        <button class="btn btn-ghost btn-sm" style="background:rgba(255,255,255,.16);color:#fff;border-color:rgba(255,255,255,.28)" type="button" data-action="share" data-id="${feat.id}">${ic('share',14)} Teilen</button>
      </div>
    </div>` : `<div class="hero"><span class="hero-kicker">EventApp Live</span><h2>Events entdecken, buchen &amp; steuern</h2><div class="small" style="opacity:.9;margin-bottom:.8rem">Realtime-Synchronisation · Granulare Rechte · Digitale QR-Tickets</div><div class="row">${hasPerm('create_events')?`<button class="btn btn-primary btn-sm" type="button" data-action="new-event">${ic('plus',15)} Event erstellen</button>`:!state.user?`<button class="btn btn-primary btn-sm" type="button" data-action="open-login">Einloggen</button>`:''}</div></div>`}
    <div class="stack" style="margin-bottom:1rem">
      <div class="row">
        <div class="search-bar" style="flex:1">
          <span class="s-ico">${ic('search',17)}</span>
          <input class="input" id="search-input" type="search" placeholder="Suchen (Titel, Stadt, Tags)..." value="${esc(state.q)}">
          <button id="search-clear-btn" class="search-clear ${state.q?'':'hidden'}" type="button" data-action="clear-q" aria-label="Leeren">${ic('x',14)}</button>
        </div>
        <button class="btn btn-ghost" style="min-height:46px;padding:0 .75rem" type="button" data-action="toggle-layout" aria-label="Ansicht">${ic(state.layout==='grid'?'list':'grid',18)}</button>
      </div>
      <div class="chip-row">${CATEGORIES.map(c => `<button type="button" class="chip ${state.cat===c?'active':''}" data-action="cat" data-val="${c}">${c}</button>`).join('')}</div>
      <div class="row wrap-row between">
        <div class="chip-row">
          ${[['all','Jederzeit'],['today','Heute'],['week','7 Tage'],['upcoming','Demnächst'],['past','Vergangen']].map(([k,l]) => `<button type="button" class="chip ${state.timeF===k?'active':''}" data-action="timef" data-val="${k}">${l}</button>`).join('')}
          <button type="button" class="chip ${state.availOnly?'active':''}" data-action="toggle-avail">Nur frei</button>
          <button type="button" class="chip ${state.verifiedOnly?'active':''}" data-action="toggle-ver">${ic('badge',12)} Verifiziert</button>
        </div>
        <div class="row">
          <select id="format-select" style="width:auto;padding:.35rem .6rem;font-size:.78rem"><option value="all" ${state.format==='all'?'selected':''}>Alle Formate</option><option value="in_person" ${state.format==='in_person'?'selected':''}>Vor Ort</option><option value="online" ${state.format==='online'?'selected':''}>Online</option><option value="hybrid" ${state.format==='hybrid'?'selected':''}>Hybrid</option></select>
          <select id="price-select" style="width:auto;padding:.35rem .6rem;font-size:.78rem"><option value="all" ${state.priceF==='all'?'selected':''}>Alle Preise</option><option value="free" ${state.priceF==='free'?'selected':''}>Gratis</option><option value="paid" ${state.priceF==='paid'?'selected':''}>Bezahlt</option></select>
          <select id="sort-select" style="width:auto;padding:.35rem .6rem;font-size:.78rem"><option value="date" ${state.sort==='date'?'selected':''}>Datum</option><option value="popular" ${state.sort==='popular'?'selected':''}>Beliebt</option><option value="new" ${state.sort==='new'?'selected':''}>Neu</option><option value="rating" ${state.sort==='rating'?'selected':''}>Bewertung</option><option value="price_asc" ${state.sort==='price_asc'?'selected':''}>Preis auf</option><option value="price_desc" ${state.sort==='price_desc'?'selected':''}>Preis ab</option></select>
        </div>
      </div>
      ${state.orgFilter||state.tagF?`<div class="row wrap-row">${state.orgFilter?`<span class="status-pill s-confirmed">Veranstalter: ${esc(state.publicProfiles[state.orgFilter]?.display_name||'')}</span>`:''}${state.tagF?`<span class="status-pill s-confirmed">Tag: ${esc(state.tagF)}</span>`:''}<button class="link-btn small" type="button" data-action="reset-filters">Zurücksetzen</button></div>`:''}
    </div>
    <div id="events-results"></div>
    ${recEvents.length?`<div style="margin-top:1.5rem"><div class="xs muted" style="text-transform:uppercase;font-weight:800;margin-bottom:.5rem">Zuletzt angesehen</div><div class="chip-row">${recEvents.map(e=>`<button class="chip" type="button" data-action="detail" data-id="${e.id}">${esc(e.title)}</button>`).join('')}</div></div>`:''}
  </div>`;
  renderEventsResults();
}

function renderBookings(noAnim = false) {
  if (!state.user) {
    viewEl.innerHTML = `<div class="card pad stack ${noAnim?'':'view-enter'}" style="text-align:center;padding:2.5rem 1rem"><div>${ic('ticket',38)}</div><h2 style="margin:0">Tickets &amp; Merkliste</h2><p class="muted">Melde dich an, um Buchungen und QR-Tickets zu verwalten.</p><button class="btn btn-primary" style="align-self:center" type="button" data-action="open-login">Einloggen</button></div>`;
    return;
  }
  const now = Date.now();
  const upcoming = state.myBookings.filter(b => b.status !== 'cancelled' && (!state.events.find(e=>e.id===b.event_id) || new Date(state.events.find(e=>e.id===b.event_id).starts_at).getTime() >= now-7200000));
  const past = state.myBookings.filter(b => b.status !== 'cancelled' && state.events.find(e=>e.id===b.event_id) && new Date(state.events.find(e=>e.id===b.event_id).starts_at).getTime() < now-7200000);
  const cancelled = state.myBookings.filter(b => b.status === 'cancelled');
  const favs = state.events.filter(e => state.myFavs.has(e.id));
  const list = state.ticketTab==='upcoming'?upcoming:state.ticketTab==='past'?past:state.ticketTab==='cancelled'?cancelled:[];

  viewEl.innerHTML = `<div class="${noAnim?'':'view-enter'}">
    <div class="row between wrap-row" style="margin-bottom:1rem"><h2 style="margin:0">Tickets &amp; Merkliste</h2></div>
    <div class="tabs" style="margin-bottom:1rem">
      <button class="${state.ticketTab==='upcoming'?'active':''}" type="button" data-action="ttab" data-val="upcoming">Aktiv (${upcoming.length})</button>
      <button class="${state.ticketTab==='past'?'active':''}" type="button" data-action="ttab" data-val="past">Vergangen (${past.length})</button>
      <button class="${state.ticketTab==='cancelled'?'active':''}" type="button" data-action="ttab" data-val="cancelled">Storniert (${cancelled.length})</button>
      <button class="${state.ticketTab==='favs'?'active':''}" type="button" data-action="ttab" data-val="favs">Merkliste (${favs.length})</button>
    </div>
    ${state.ticketTab==='favs'
      ? (favs.length?`<div class="grid-cards">${favs.map(renderCard).join('')}</div>`:`<div class="card pad muted" style="text-align:center">Keine Favoriten gespeichert.</div>`)
      : (list.length?`<div class="stack">${list.map(b => {
          const ev = state.events.find(e=>e.id===b.event_id); if(!ev) return '';
          return `<div class="card pad row wrap-row between">
            <div class="row" style="flex:1;min-width:220px;align-items:flex-start">
              <div class="date-badge" style="background:var(--surface-3)"><span class="m">${monthShort(ev.starts_at)}</span><span class="d" style="color:var(--text)">${dayNum(ev.starts_at)}</span></div>
              <div>
                <div class="row wrap-row"><strong>${esc(ev.title)}</strong><span class="status-pill s-${b.status}">${esc(b.status)}</span>${b.checked_in_at?'<span class="status-pill s-approved">Eingecheckt</span>':''}</div>
                <div class="xs muted">${fmtDate(ev.starts_at)} · ${esc(ev.location)}</div>
                <div class="small">${b.seats}x ${esc(b.tier_name||'Standard')} · ${fmtPrice(b.total_cents)} · <code>${esc(b.ticket_code)}</code></div>
              </div>
            </div>
            <div class="row wrap-row">
              ${b.status==='confirmed'?`<button class="btn btn-primary btn-sm" type="button" data-action="qr" data-id="${b.id}">${ic('qr',14)} Ticket</button><button class="btn btn-ghost btn-sm" type="button" data-action="regen-code" data-id="${b.id}" title="Neuer Ticket-Code">${ic('refresh',14)}</button>`:''}
              <button class="btn btn-ghost btn-sm" type="button" data-action="ics" data-id="${ev.id}">.ics</button>
              ${b.status!=='cancelled'?`<button class="btn btn-danger btn-sm" type="button" data-action="cancel-booking" data-id="${b.id}">${ic('x',14)} Storno</button>`:''}
            </div>
          </div>`;
        }).join('')}</div>`:`<div class="card pad muted" style="text-align:center">Keine Einträge in dieser Ansicht.</div>`)}
  </div>`;
}

function renderManage(noAnim = false) {
  if (!state.user) {
    viewEl.innerHTML = `<div class="card pad stack ${noAnim?'':'view-enter'}" style="text-align:center;padding:2.5rem 1rem"><div>${ic('lock',38)}</div><h2 style="margin:0">Event-Studio</h2><p class="muted">Bitte melde dich an.</p><button class="btn btn-primary" style="align-self:center" type="button" data-action="open-login">Login</button></div>`;
    return;
  }
  if (!hasPerm('create_events') && !hasPerm('manage_all_events') && !state.staffRows.length) {
    viewEl.innerHTML = `<div class="card pad stack ${noAnim?'':'view-enter'}" style="text-align:center;padding:2.5rem 1rem">
      <div>${ic('lock',40)}</div>
      <h2 style="margin:0">Kein Zugriff auf Event-Erstellung</h2>
      <p class="muted">Events können nur von berechtigten Rollen erstellt werden. Rechte werden ausschließlich manuell durch Admins oder den Owner vergeben (keine Selbst-Anträge möglich).</p>
      <span class="status-pill s-draft" style="align-self:center">Deine Rolle: ${esc(state.profile?.role||'user')}</span>
    </div>`;
    return;
  }
  const mine = state.events.filter(e => isScanner(e));
  const totalG = mine.reduce((s,e)=>s+bookedOf(e.id),0);
  const totalC = mine.reduce((s,e)=>s+e.capacity,0);
  const rev = mine.reduce((s,e)=>s+bookedOf(e.id)*e.price_cents,0);
  viewEl.innerHTML = `<div class="${noAnim?'':'view-enter'}">
    <div class="row between wrap-row" style="margin-bottom:1rem">
      <div><h2 style="margin:0">Event-Studio</h2><div class="small muted">Rolle: ${esc((state.profile?.role||'').toUpperCase())} · Limit: ${hasPerm('manage_all_events')?'Unbegrenzt':`${state.events.filter(e=>e.created_by===state.user.id).length} / ${state.profile?.max_events??10}`}</div></div>
      ${hasPerm('create_events')?`<button class="btn btn-primary" type="button" data-action="new-event">${ic('plus',16)} Neues Event</button>`:''}
    </div>
    <div class="grid-kpi" style="margin-bottom:1rem">
      <div class="card pad"><div class="xs muted">Events</div><div class="kpi-val">${mine.length}</div></div>
      <div class="card pad"><div class="xs muted">Buchungen</div><div class="kpi-val">${totalG}</div></div>
      <div class="card pad"><div class="xs muted">Auslastung</div><div class="kpi-val">${totalC?Math.round(totalG/totalC*100):0}%</div></div>
      <div class="card pad"><div class="xs muted">Umsatz (ca.)</div><div class="kpi-val">${fmtPrice(rev)}</div></div>
    </div>
    <div class="stack">${mine.map(ev => {
      const b = bookedOf(ev.id), pct = ev.capacity?Math.min(100,Math.round(b/ev.capacity*100)):0, mgr = isManager(ev);
      return `<div class="card pad stack">
        <div class="row between wrap-row">
          <div class="row" style="flex:1;min-width:220px">
            <div style="width:54px;height:54px;border-radius:12px;flex-shrink:0;background-size:cover;background-position:center;${coverStyle(ev)}"></div>
            <div><div class="row wrap-row"><strong>${esc(ev.title)}</strong><span class="status-pill s-${ev.status}">${esc(ev.status)}</span><span class="tag tag-soft">${esc(ev.visibility)}</span></div><div class="xs muted">${fmtDate(ev.starts_at)} · ${esc(ev.city||ev.location)}</div></div>
          </div>
          <div style="text-align:right"><strong>${b}/${ev.capacity}</strong><div class="xs muted">${pct}% · ${wlOf(ev.id)} WL</div></div>
        </div>
        <div class="progress"><span style="width:${pct}%"></span></div>
        <div class="row wrap-row">
          <button class="btn btn-primary btn-sm" type="button" data-action="attendees" data-id="${ev.id}">${ic('users',14)} Teilnehmer &amp; Check-in</button>
          ${mgr?`
            <button class="btn btn-ghost btn-sm" type="button" data-action="edit-event" data-id="${ev.id}">${ic('edit',14)} Bearbeiten</button>
            <button class="btn btn-ghost btn-sm" type="button" data-action="staff" data-id="${ev.id}">${ic('shield',14)} Team</button>
            <button class="btn btn-ghost btn-sm" type="button" data-action="broadcast" data-id="${ev.id}">${ic('megaphone',14)} Nachricht</button>
            <button class="btn btn-ghost btn-sm" type="button" data-action="dup-event" data-id="${ev.id}">${ic('copy',14)} Kopie</button>
            <button class="btn btn-ghost btn-sm" type="button" data-action="csv" data-id="${ev.id}">${ic('download',14)} CSV</button>
            <button class="btn btn-danger btn-sm" type="button" data-action="del-event" data-id="${ev.id}">${ic('trash',14)}</button>
          `:''}
        </div>
      </div>`;
    }).join('') || `<div class="card pad muted" style="text-align:center">Noch keine Events im Studio.</div>`}</div>
  </div>`;
}

function renderAdmin(noAnim = false) {
  const allowed = hasPerm('manage_roles') || hasPerm('ban_users') || hasPerm('moderate_comments') || hasPerm('view_audit_logs') || hasPerm('send_announcements');
  if (!allowed) {
    viewEl.innerHTML = `<div class="card pad stack ${noAnim?'':'view-enter'}" style="text-align:center;padding:2.5rem 1rem"><div>${ic('shield',40)}</div><h2 style="margin:0">Admin-Bereich geschützt</h2><p class="muted">Dir fehlen die erforderlichen Verwaltungsrechte.</p></div>`;
    return;
  }
  const openReps = state.admin.reports.filter(r => r.status === 'open');
  const users = state.admin.profiles.filter(p => !state.userSearch || `${p.display_name} ${p.role}`.toLowerCase().includes(state.userSearch.toLowerCase()));
  const logs = state.admin.logs.filter(l => !state.logSearch || `${l.action} ${l.target_type}`.toLowerCase().includes(state.logSearch.toLowerCase()));

  viewEl.innerHTML = `<div class="${noAnim?'':'view-enter'}">
    <div class="row between wrap-row" style="margin-bottom:1rem"><h2 style="margin:0">Admin &amp; Rechte-Center</h2><button class="btn btn-ghost btn-sm" type="button" data-action="export-backup">${ic('download',14)} JSON-Backup</button></div>
    <div class="grid-kpi" style="margin-bottom:1rem">
      <div class="card pad"><div class="xs muted">Benutzer</div><div class="kpi-val">${state.admin.profiles.length}</div></div>
      <div class="card pad"><div class="xs muted">Events</div><div class="kpi-val">${state.events.length}</div></div>
      <div class="card pad"><div class="xs muted">Gesperrt</div><div class="kpi-val">${state.admin.profiles.filter(p=>p.is_banned).length}</div></div>
      <div class="card pad"><div class="xs muted">Meldungen</div><div class="kpi-val">${openReps.length}</div></div>
    </div>
    <div class="tabs" style="margin-bottom:1rem">
      <button class="${state.adminTab==='users'?'active':''}" type="button" data-action="atab" data-val="users">User &amp; Rechte</button>
      <button class="${state.adminTab==='reports'?'active':''}" type="button" data-action="atab" data-val="reports">Meldungen (${openReps.length})</button>
      <button class="${state.adminTab==='announce'?'active':''}" type="button" data-action="atab" data-val="announce">Ankündigungen</button>
      <button class="${state.adminTab==='settings'?'active':''}" type="button" data-action="atab" data-val="settings">System</button>
      <button class="${state.adminTab==='logs'?'active':''}" type="button" data-action="atab" data-val="logs">Audit-Log</button>
    </div>
    ${state.adminTab==='users' ? `<div class="card pad stack">
      <input class="input" id="user-search" placeholder="User suchen..." value="${esc(state.userSearch)}">
      <div class="table-wrap"><table><thead><tr><th>Name</th><th>Rolle</th><th>Status</th><th>Limit</th><th></th></tr></thead><tbody>
        ${users.map(p => `<tr>
          <td><strong>${esc(p.display_name)}</strong> ${p.is_verified?`<span style="color:var(--accent)">${ic('badge',13)}</span>`:''}</td>
          <td><span class="tag tag-soft">${esc(p.role)}</span></td>
          <td>${p.is_banned?'<span class="status-pill s-cancelled">Gesperrt</span>':'<span class="status-pill s-published">Aktiv</span>'}</td>
          <td>${p.max_events??10}</td>
          <td><button class="btn btn-primary btn-sm" type="button" data-action="edit-user" data-id="${p.id}">${ic('sliders',13)} Rechte</button></td>
        </tr>`).join('')}
      </tbody></table></div>
    </div>` : state.adminTab==='reports' ? `<div class="card pad stack">
      ${state.admin.reports.map(r => `<div class="row between wrap-row" style="border-bottom:1px solid var(--border);padding:.5rem 0">
        <div><span class="status-pill s-${r.status}">${esc(r.status)}</span> <strong>${esc(r.target_type)}</strong><div class="small muted">${esc(r.reason)}</div></div>
        ${r.status==='open'?`<div class="row"><button class="btn btn-ok btn-sm" type="button" data-action="resolve-rep" data-id="${r.id}" data-st="resolved">${ic('check',14)}</button><button class="btn btn-ghost btn-sm" type="button" data-action="resolve-rep" data-id="${r.id}" data-st="dismissed">${ic('x',14)}</button></div>`:''}
      </div>`).join('') || '<div class="muted small">Keine Meldungen vorhanden.</div>'}
    </div>` : state.adminTab==='announce' ? `<div class="stack">
      <form id="ann-form" class="card pad stack" novalidate>
        <h3 style="margin:0">Neue globale Ankündigung</h3>
        <input class="input" name="title" placeholder="Titel">
        <textarea class="input" name="body" rows="2" placeholder="Nachricht an alle Nutzer..."></textarea>
        <div class="row"><select name="level" style="width:150px"><option value="info">Info</option><option value="warn">Warnung</option><option value="critical">Kritisch</option></select><button class="btn btn-primary" type="submit">${ic('megaphone',15)} Senden</button></div>
      </form>
      <div class="card pad stack">${state.announcements.map(a => `<div class="row between wrap-row"><div><strong>${esc(a.title)}</strong> <span class="status-pill s-${a.is_active?'published':'draft'}">${a.is_active?'Aktiv':'Inaktiv'}</span><div class="xs muted">${esc(a.body)}</div></div><div class="row"><button class="btn btn-ghost btn-sm" type="button" data-action="toggle-ann" data-id="${a.id}" data-on="${a.is_active}">${a.is_active?'Aus':'An'}</button><button class="btn btn-danger btn-sm" type="button" data-action="del-ann" data-id="${a.id}">${ic('trash',13)}</button></div></div>`).join('') || '<div class="small muted">Keine Ankündigungen.</div>'}</div>
    </div>` : state.adminTab==='settings' ? `<form id="sys-form" class="card pad stack" novalidate>
      <h3 style="margin:0">Globale System-Einstellungen</h3>
      <label class="toggle"><input type="checkbox" name="maintenance_mode" ${state.settings.maintenance_mode?'checked':''}> Wartungsmodus</label>
      <label class="toggle"><input type="checkbox" name="registration_open" ${state.settings.registration_open?'checked':''}> Registrierung offen</label>
      <label class="toggle"><input type="checkbox" name="bookings_open" ${state.settings.bookings_open?'checked':''}> Buchungen weltweit erlauben</label>
      <label class="small muted">Globaler Banner-Text (leer = aus)<input class="input" name="banner_text" value="${esc(state.settings.banner_text||'')}"></label>
      <button class="btn btn-primary" type="submit">${ic('check',15)} Speichern</button>
    </form>` : `<div class="card pad stack">
      <input class="input" id="log-search" placeholder="Audit-Log filtern..." value="${esc(state.logSearch)}">
      <div class="table-wrap"><table><thead><tr><th>Zeit</th><th>Aktion</th><th>Ziel</th></tr></thead><tbody>
        ${logs.map(l => `<tr><td class="xs muted">${new Date(l.created_at).toLocaleString('de-DE')}</td><td><code>${esc(l.action)}</code></td><td class="xs muted">${esc(l.target_type)}</td></tr>`).join('') || '<tr><td colspan="3" class="muted">Keine Einträge.</td></tr>'}
      </tbody></table></div>
    </div>`}
  </div>`;
}

function renderProfile(noAnim = false) {
  const dark = document.body.classList.contains('dark');
  const compact = document.body.classList.contains('compact');
  const nomotion = document.body.classList.contains('no-motion');
  const curA = document.body.dataset.accent || 'indigo';
  const prefs = `<div class="card pad stack">
    <h3 style="margin:0">Darstellung &amp; App-Einstellungen</h3>
    <div class="row between"><span class="small">Farbschema</span><button class="btn btn-ghost btn-sm" type="button" data-action="toggle-dark">${ic(dark?'sun':'moon',14)} ${dark?'Light':'Dark'} Mode</button></div>
    <div class="row between"><span class="small">Akzentfarbe</span><div class="row">${ACCENTS.map(([k,hex])=>`<button class="accent-dot ${curA===k?'active':''}" style="background:${hex}" type="button" data-action="accent" data-val="${k}"></button>`).join('')}</div></div>
    <label class="toggle"><input type="checkbox" id="toggle-compact" ${compact?'checked':''}> Kompakte Kartenansicht</label>
    <label class="toggle"><input type="checkbox" id="toggle-nomotion" ${nomotion?'checked':''}> Animationen reduzieren</label>
  </div>`;
  if (!state.user) {
    viewEl.innerHTML = `<div class="stack ${noAnim?'':'view-enter'}"><div class="card pad stack" style="text-align:center;padding:2rem"><h2 style="margin:0">Profil</h2><button class="btn btn-primary" style="align-self:center" type="button" data-action="open-login">Login / Registrieren</button></div>${prefs}</div>`;
    return;
  }
  const p = state.profile || {display_name:state.user.email,bio:'',role:'user',avatar_url:'',is_verified:false};
  viewEl.innerHTML = `<div class="stack ${noAnim?'':'view-enter'}">
    <div class="card pad stack">
      <div class="row">
        ${safeUrl(p.avatar_url)?`<img class="avatar" src="${esc(safeUrl(p.avatar_url))}" alt="Avatar">`:`<div class="avatar">${esc((p.display_name||'U')[0].toUpperCase())}</div>`}
        <div><div class="row"><h2 style="margin:0">${esc(p.display_name)}</h2>${p.is_verified?`<span style="color:var(--accent)">${ic('badge',18)}</span>`:''}</div><div class="small muted">${esc(state.user.email)}</div><span class="status-pill s-published">${esc((p.role||'user').toUpperCase())}</span></div>
      </div>
      <div class="xs muted">Du folgst ${state.myFollows.size} Veranstaltern · ${state.myFavs.size} Favoriten · ${state.myBookings.filter(b=>b.status==='confirmed').length} aktive Tickets</div>
      <form id="profile-form" class="stack" novalidate>
        <label class="small muted">Anzeigename<input class="input" name="name" value="${esc(p.display_name)}"></label>
        <label class="small muted">Bio<textarea class="input" name="bio" rows="2">${esc(p.bio||'')}</textarea></label>
        <label class="small muted">Avatar-URL<input class="input" name="avatar" type="text" placeholder="https://..." value="${esc(p.avatar_url||'')}"></label>
        <div id="prof-err" class="alert alert-err hidden"></div>
        <button class="btn btn-primary" type="submit">${ic('check',15)} Speichern</button>
      </form>
      <div class="row wrap-row">
        <button class="btn btn-ghost btn-sm" type="button" data-action="logout">${ic('logout',14)} Ausloggen</button>
        <button class="btn btn-danger btn-sm" type="button" data-action="delete-account">${ic('trash',14)} Account löschen</button>
      </div>
    </div>
    ${prefs}
  </div>`;
}

function render(noAnim = false) {
  updateChrome();
  if (state.view==='events') renderEvents(noAnim);
  else if (state.view==='bookings') renderBookings(noAnim);
  else if (state.view==='manage') renderManage(noAnim);
  else if (state.view==='admin') renderAdmin(noAnim);
  else renderProfile(noAnim);
}

// =========================================================
// MODALS: AUTH, EVENT DETAIL (+CHAT/POLLS/REVIEWS), EDITOR, ADMIN USER, STAFF, ATTENDEES
// =========================================================
function openAuthModal(tab='login') {
  openModal(`
    <div class="row between" style="margin-bottom:.8rem"><h3 style="margin:0">${tab==='login'?'Einloggen':'Registrieren'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div>
    <button class="btn btn-google" type="button" data-action="google-login">Mit Google fortfahren</button>
    <div class="xs muted" style="text-align:center;margin:.75rem 0">oder per E-Mail</div>
    <div class="tabs" style="margin-bottom:.75rem">
      <button class="${tab==='login'?'active':''}" type="button" data-action="auth-tab" data-val="login">Login</button>
      <button class="${tab==='register'?'active':''}" type="button" data-action="auth-tab" data-val="register">Registrieren</button>
    </div>
    <div id="auth-err" class="alert alert-err hidden" style="margin-bottom:.6rem"></div>
    ${tab==='login'?`<form id="login-form" class="stack" novalidate><input class="input" name="email" type="email" placeholder="E-Mail"><input class="input" name="password" type="password" placeholder="Passwort"><button class="btn btn-primary" type="submit">Einloggen</button></form>`
      :state.settings.registration_open===false?`<div class="alert">Registrierung ist aktuell geschlossen.</div>`:`<form id="register-form" class="stack" novalidate><input class="input" name="name" placeholder="Name"><input class="input" name="email" type="email" placeholder="E-Mail"><input class="input" name="password" type="password" placeholder="Passwort (min. 8 Zeichen)"><button class="btn btn-primary" type="submit">Account anlegen</button></form>`}`);
}

async function refreshDetailChat(evId) {
  const box = document.getElementById('chat-list'); if (!box) return;
  const { data } = await supabase.from('event_messages').select('*').eq('event_id', evId).order('created_at',{ascending:true}).limit(100);
  const ev = state.events.find(e=>e.id===evId);
  box.innerHTML = (data||[]).map(m => `<div class="chat-msg ${m.is_pinned?'pinned':''}">
    <div class="row between"><strong class="xs">${esc(state.publicProfiles[m.user_id]?.display_name||'User')} ${m.is_pinned?ic('pin',11):''}</strong>
      <div class="row">
        <span class="xs muted">${new Date(m.created_at).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})}</span>
        ${isManager(ev)||hasPerm('moderate_comments')?`<button class="link-btn" type="button" data-action="pin-msg" data-id="${m.id}" data-pin="${!m.is_pinned}">${ic('pin',12)}</button>`:''}
        ${state.user&&(m.user_id===state.user.id||isManager(ev)||hasPerm('moderate_comments'))?`<button class="link-btn" type="button" data-action="del-msg" data-id="${m.id}">${ic('trash',12)}</button>`:''}
      </div>
    </div>
    <div class="small">${esc(m.body)}</div>
  </div>`).join('') || '<div class="xs muted">Noch keine Nachrichten im Event-Chat.</div>';
  box.scrollTop = box.scrollHeight;
}

async function refreshDetailPolls(evId) {
  const box = document.getElementById('polls-list'); if (!box) return;
  const [pR, vR] = await Promise.all([
    supabase.from('event_polls').select('*').eq('event_id', evId).order('created_at',{ascending:false}),
    supabase.from('event_poll_votes').select('*'),
  ]);
  const polls = pR.data || [], votes = vR.data || [];
  box.innerHTML = polls.map(poll => {
    const pv = votes.filter(v => v.poll_id === poll.id);
    const myV = state.user ? pv.find(v => v.user_id === state.user.id)?.option_index : undefined;
    const opts = Array.isArray(poll.options) ? poll.options : [];
    return `<div class="card pad stack" style="background:var(--surface-2)">
      <div class="row between"><strong>${esc(poll.question)}</strong><span class="xs muted">${pv.length} Stimmen</span></div>
      ${opts.map((opt, idx) => {
        const cnt = pv.filter(v => v.option_index === idx).length;
        const pct = pv.length ? Math.round(cnt/pv.length*100) : 0;
        return `<button class="poll-opt ${myV===idx?'voted':''}" type="button" data-action="vote-poll" data-poll="${poll.id}" data-idx="${idx}"><div class="fill" style="width:${pct}%"></div><span>${esc(opt)}</span><span>${pct}% (${cnt})</span></button>`;
      }).join('')}
    </div>`;
  }).join('') || '<div class="xs muted">Noch keine Umfragen.</div>';
}

async function refreshDetailModal(eventId) {
  const ev = state.events.find(e => e.id === eventId); if (!ev) return;
  state.openEventId = eventId;
  const free = Math.max(0, ev.capacity - bookedOf(ev.id));
  const myB = state.myBookings.find(b => b.event_id === ev.id && b.status !== 'cancelled');
  const org = state.publicProfiles[ev.created_by];
  const following = state.myFollows.has(ev.created_by);
  const tiers = Array.isArray(ev.ticket_tiers) ? ev.ticket_tiers : [];
  const agenda = Array.isArray(ev.agenda) ? ev.agenda : [];
  const faq = Array.isArray(ev.faq) ? ev.faq : [];
  let comments = [];
  if (state.detailTab === 'reviews') {
    const { data } = await supabase.from('comments').select('*').eq('event_id', eventId).order('created_at',{ascending:false});
    comments = data || [];
  }

  openModal(`
    <div class="cover" style="${coverStyle(ev)};border-radius:1.05rem;height:175px;margin-bottom:.85rem">
      <div class="row between"><span class="tag">${esc(ev.category)} · ${countdown(ev.starts_at)}</span><button class="fav-btn" type="button" data-close="1">${ic('x',16)}</button></div>
      <div><h2 style="margin:0">${esc(ev.title)}</h2>${ev.subtitle?`<div class="small" style="opacity:.9">${esc(ev.subtitle)}</div>`:''}</div>
    </div>
    <div class="tabs" style="margin-bottom:.85rem">
      <button class="${state.detailTab==='info'?'active':''}" type="button" data-action="dtab" data-val="info">Info &amp; Buchung</button>
      ${agenda.length||faq.length?`<button class="${state.detailTab==='program'?'active':''}" type="button" data-action="dtab" data-val="program">Programm</button>`:''}
      ${ev.chat_enabled!==false?`<button class="${state.detailTab==='chat'?'active':''}" type="button" data-action="dtab" data-val="chat">Chat</button>`:''}
      <button class="${state.detailTab==='polls'?'active':''}" type="button" data-action="dtab" data-val="polls">Umfragen</button>
      ${ev.comments_enabled!==false?`<button class="${state.detailTab==='reviews'?'active':''}" type="button" data-action="dtab" data-val="reviews">Reviews</button>`:''}
    </div>
    ${state.detailTab==='info' ? `<div class="stack">
      <div class="small muted stack" style="gap:.25rem">
        <div class="row">${ic('calendar',14)} ${fmtDate(ev.starts_at)}${ev.ends_at?` bis ${fmtDate(ev.ends_at)}`:''}</div>
        <div class="row">${ic('mapPin',14)} ${esc(ev.address||ev.location)}${ev.city?`, ${esc(ev.city)}`:''}</div>
        <div class="row between wrap-row">
          <span class="row">${ic('user',14)} <button class="link-btn" type="button" data-action="filter-org" data-id="${ev.created_by}">${esc(org?.display_name||'Veranstalter')}</button> ${org?.is_verified?`<span style="color:var(--accent)">${ic('badge',13)}</span>`:''}</span>
          ${state.user&&ev.created_by!==state.user.id?`<button class="btn btn-ghost btn-sm" type="button" data-action="follow" data-id="${ev.created_by}">${following?'Folge ich':'Folgen'}</button>`:''}
        </div>
      </div>
      <div class="row wrap-row">
        <span class="tag tag-soft">${esc(ev.format)}</span>
        <span class="tag tag-soft">${esc(ev.language||'Deutsch')}</span>
        ${ev.age_limit>0?`<span class="tag tag-soft">ab ${ev.age_limit} J.</span>`:''}
        ${ev.dresscode?`<span class="tag tag-soft">Dresscode: ${esc(ev.dresscode)}</span>`:''}
        ${(ev.tags||[]).map(t=>`<button class="tag tag-soft" style="border:none;cursor:pointer" type="button" data-action="tagf" data-val="${esc(t)}">#${esc(t)}</button>`).join('')}
      </div>
      <p style="margin:0;white-space:pre-line;line-height:1.5">${esc(ev.description)}</p>
      ${safeUrl(ev.stream_url)?`<a class="btn btn-ghost btn-sm" href="${esc(safeUrl(ev.stream_url))}" target="_blank" rel="noopener">${ic('video',14)} Zum Stream / Meeting</a>`:''}
      ${ev.status!=='published'?`<div class="alert">${ic('alert',15)} Event-Status: <strong>${esc(ev.status)}</strong></div>`
        : myB ? `<div class="card pad row between wrap-row" style="background:var(--surface-3)">
            <span><strong>${esc(myB.status)}</strong> · ${myB.seats}x ${esc(myB.tier_name||'Standard')} (${fmtPrice(myB.total_cents)})</span>
            ${myB.status==='confirmed'?`<button class="btn btn-primary btn-sm" type="button" data-action="qr" data-id="${myB.id}">${ic('qr',14)} QR-Ticket</button>`:''}
          </div>`
        : `<form id="book-form" data-id="${ev.id}" class="card pad stack" style="background:var(--surface-2)" novalidate>
            <div class="row between"><strong>Tickets sichern</strong><span class="xs muted">${ev.show_remaining?(free>0?`${free} frei`:'Warteliste aktiv'):''}</span></div>
            <div class="grid-2">
              <label class="xs muted">Anzahl (max. ${ev.max_per_user||10})<input class="input" name="seats" type="number" min="1" max="${ev.max_per_user||10}" value="1"></label>
              ${tiers.length?`<label class="xs muted">Kategorie<select name="tier">${tiers.map(t=>`<option value="${esc(t.name)}">${esc(t.name)} (${fmtPrice(t.price_cents)})</option>`).join('')}</select></label>`:`<div><div class="xs muted">Preis / Ticket</div><strong>${fmtPrice(ev.price_cents)}</strong></div>`}
            </div>
            <div class="grid-2">
              <input class="input" name="promo" placeholder="Rabattcode (optional)">
              ${ev.visibility==='invite_only'?`<input class="input" name="invite" placeholder="Einladungscode">`:`<input class="input" name="note" placeholder="Notiz (optional)">`}
            </div>
            ${ev.custom_question?`<label class="xs muted">${esc(ev.custom_question)}<input class="input" name="answer" placeholder="Deine Antwort"></label>`:''}
            <div id="book-err" class="alert alert-err hidden"></div>
            <button id="book-btn" class="btn ${free>0?'btn-primary':'btn-warn'}" type="button" data-action="submit-book" data-id="${ev.id}">${ic('ticket',15)} ${ev.require_approval?'Buchung anfragen':free>0?'Jetzt buchen':'Auf Warteliste'}</button>
          </form>`}
      ${ev.cancellation_policy?`<div class="xs muted"><strong>Stornierung:</strong> ${esc(ev.cancellation_policy)}</div>`:''}
      <div class="row wrap-row">
        <button class="btn btn-ghost btn-sm" type="button" data-action="ics" data-id="${ev.id}">${ic('calendar',13)} .ics</button>
        <button class="btn btn-ghost btn-sm" type="button" data-action="share" data-id="${ev.id}">${ic('share',13)} Teilen</button>
        <button class="btn btn-ghost btn-sm" type="button" data-action="report" data-type="event" data-id="${ev.id}">${ic('flag',13)} Melden</button>
        ${isManager(ev)?`<button class="btn btn-ghost btn-sm" type="button" data-action="edit-event" data-id="${ev.id}">${ic('edit',13)} Bearbeiten</button>`:''}
      </div>
    </div>` : state.detailTab==='program' ? `<div class="stack">
      ${agenda.length?`<h4 style="margin:0">Programm / Agenda</h4>${agenda.map(a=>`<div class="card pad row" style="background:var(--surface-2)"><code style="font-weight:800">${esc(a.time)}</code><div><strong>${esc(a.title)}</strong>${a.speaker?`<div class="xs muted">${esc(a.speaker)}</div>`:''}</div></div>`).join('')}`:''}
      ${faq.length?`<h4 style="margin:.5rem 0 0">FAQ</h4>${faq.map(f=>`<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}`:''}
    </div>` : state.detailTab==='chat' ? `<div class="stack">
      <div id="chat-list" class="chat-box"></div>
      ${state.user?`<form id="chat-form" data-id="${ev.id}" class="row" novalidate><input class="input" name="body" placeholder="Nachricht schreiben..."><button class="btn btn-primary btn-sm" type="submit">${ic('send',15)}</button></form>`:`<div class="xs muted">Bitte einloggen zum Chatten.</div>`}
    </div>` : state.detailTab==='polls' ? `<div class="stack">
      ${isManager(ev)||hasPerm('manage_polls')?`<form id="poll-form" data-id="${ev.id}" class="card pad stack" style="background:var(--surface-2)" novalidate><input class="input" name="question" placeholder="Neue Umfrage-Frage..."><input class="input" name="options" placeholder="Optionen mit Komma trennen (z.B. Ja, Nein, Vielleicht)"><button class="btn btn-primary btn-sm" type="submit">${ic('poll',14)} Umfrage starten</button></form>`:''}
      <div id="polls-list" class="stack"></div>
    </div>` : `<div class="stack">
      ${state.user?`<form id="comment-form" data-id="${ev.id}" class="stack" novalidate>
        <select name="rating" style="width:140px"><option value="5">5 / 5 Sterne</option><option value="4">4 / 5 Sterne</option><option value="3">3 / 5 Sterne</option><option value="2">2 / 5 Sterne</option><option value="1">1 / 5 Sterne</option></select>
        <div class="row"><input class="input" name="body" placeholder="Bewertung schreiben..."><button class="btn btn-primary btn-sm" type="submit">Posten</button></div>
      </form>`:'<div class="xs muted">Bitte einloggen zum Bewerten.</div>'}
      ${comments.map(c => `<div class="card pad" style="background:var(--surface-2)">
        <div class="row between"><strong class="small">${esc(state.publicProfiles[c.user_id]?.display_name||'User')} · ${c.rating}/5 ${ic('star',12,'#f59e0b')}</strong>
          <div class="row">
            <button class="link-btn" type="button" data-action="report" data-type="comment" data-id="${c.id}">${ic('flag',12)}</button>
            ${state.user&&(c.user_id===state.user.id||hasPerm('moderate_comments'))?`<button class="link-btn" type="button" data-action="del-comment" data-id="${c.id}" data-ev="${ev.id}">${ic('trash',12)}</button>`:''}
          </div>
        </div>
        <div class="small" style="margin-top:.25rem">${esc(c.body)}</div>
      </div>`).join('') || '<div class="xs muted">Noch keine Bewertungen.</div>'}
    </div>`}
  `);
  if (state.detailTab==='chat') await refreshDetailChat(eventId);
  if (state.detailTab==='polls') await refreshDetailPolls(eventId);
}

async function openDetailModal(eventId) {
  state.detailTab = 'info';
  state.recent = [eventId, ...state.recent.filter(x => x !== eventId)].slice(0,6);
  localStorage.setItem('ea_recent', JSON.stringify(state.recent));
  await refreshDetailModal(eventId);
}

function openEventEditor(ev = null) {
  const toLocal = (iso, fallbackDays = 3) => {
    const d = iso ? new Date(iso) : new Date(Date.now() + fallbackDays*86400000);
    if (Number.isNaN(d.getTime())) return '';
    return new Date(d.getTime() - d.getTimezoneOffset()*60000).toISOString().slice(0,16);
  };
  const tiersStr = (ev?.ticket_tiers||[]).map(t=>`${t.name}|${((t.price_cents||0)/100).toFixed(2)}`).join('\n');
  const promosStr = (ev?.promo_codes||[]).map(p=>`${p.code}|${p.percent}`).join('\n');
  const agendaStr = (ev?.agenda||[]).map(a=>`${a.time}|${a.title}|${a.speaker||''}`).join('\n');
  const faqStr = (ev?.faq||[]).map(f=>`${f.q}|${f.a}`).join('\n');

  openModal(`
    <div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">${ev?'Event bearbeiten':'Neues Event erstellen'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div>
    <form id="event-form" class="stack" novalidate>
      <input type="hidden" name="id" value="${esc(ev?.id||'')}">
      <div class="tabs" style="margin-bottom:.25rem">
        ${[['basic','Basis'],['place','Ort & Zeit'],['tickets','Tickets & Promo'],['content','Agenda & FAQ'],['opts','Optionen']].map(([k,l])=>`<button type="button" class="${k==='basic'?'active':''}" data-evtab="${k}">${l}</button>`).join('')}
      </div>
      <div data-evpanel="basic" class="stack">
        <div id="ev-preview" class="cover" style="${coverStyle(ev||{category:'Tech'})};border-radius:.9rem;height:115px"><span class="tag" id="prev-cat">${esc(ev?.category||'Tech')}</span><strong id="prev-title">${esc(ev?.title||'Dein Event-Titel')}</strong></div>
        <label class="xs muted">Titel (min. 3 Zeichen)<input class="input" name="title" value="${esc(ev?.title||'')}"></label>
        <label class="xs muted">Untertitel / Tagline<input class="input" name="subtitle" value="${esc(ev?.subtitle||'')}"></label>
        <div class="preset-grid">${PRESETS.map(p=>`<button type="button" class="preset-dot ${(ev?.image_url||'')===p.url?'active':''}" data-preset-url="${esc(p.url)}" title="${esc(p.label)}" style="${p.url?`background-image:url('${esc(p.url)}')`:`background:${p.style}`}"></button>`).join('')}</div>
        <input class="input" name="image_url" placeholder="Eigene Cover-Bild-URL (https://...)" value="${esc(ev?.image_url||'')}">
        <label class="xs muted">Beschreibung<textarea class="input" name="description" rows="3">${esc(ev?.description||'')}</textarea></label>
        <div class="grid-2">
          <label class="xs muted">Kategorie<select name="category">${CATEGORIES.slice(1).map(c=>`<option ${(ev?.category||'Tech')===c?'selected':''}>${c}</option>`).join('')}</select></label>
          <label class="xs muted">Status<select name="status"><option value="published" ${(!ev||ev.status==='published')?'selected':''}>Veröffentlicht</option><option value="draft" ${ev?.status==='draft'?'selected':''}>Entwurf</option><option value="paused" ${ev?.status==='paused'?'selected':''}>Pausiert</option><option value="cancelled" ${ev?.status==='cancelled'?'selected':''}>Abgesagt</option></select></label>
        </div>
        <label class="xs muted">Tags (Komma-getrennt)<input class="input" name="tags" placeholder="Party, Live, Networking" value="${esc((ev?.tags||[]).join(', '))}"></label>
      </div>
      <div data-evpanel="place" class="stack hidden">
        <div class="grid-2">
          <label class="xs muted">Format<select name="format"><option value="in_person" ${ev?.format==='in_person'?'selected':''}>Vor Ort</option><option value="online" ${ev?.format==='online'?'selected':''}>Online</option><option value="hybrid" ${ev?.format==='hybrid'?'selected':''}>Hybrid</option></select></label>
          <label class="xs muted">Stadt<input class="input" name="city" value="${esc(ev?.city||'')}"></label>
        </div>
        <label class="xs muted">Location-Name<input class="input" name="location" value="${esc(ev?.location||'')}"></label>
        <label class="xs muted">Vollständige Adresse<input class="input" name="address" value="${esc(ev?.address||'')}"></label>
        <label class="xs muted">Stream-/Meeting-URL (für Online/Hybrid)<input class="input" name="stream_url" value="${esc(ev?.stream_url||'')}"></label>
        <div class="grid-2">
          <label class="xs muted">Start<input class="input" name="startsAt" type="datetime-local" value="${toLocal(ev?.starts_at,3)}"></label>
          <label class="xs muted">Ende (optional)<input class="input" name="endsAt" type="datetime-local" value="${ev?.ends_at?toLocal(ev.ends_at):''}"></label>
        </div>
        <div class="grid-2">
          <label class="xs muted">Einlass (optional)<input class="input" name="doorsAt" type="datetime-local" value="${ev?.doors_open_at?toLocal(ev.doors_open_at):''}"></label>
          <label class="xs muted">Anmeldeschluss<input class="input" name="deadline" type="datetime-local" value="${ev?.reg_deadline?toLocal(ev.reg_deadline):''}"></label>
        </div>
      </div>
      <div data-evpanel="tickets" class="stack hidden">
        <div class="grid-2">
          <label class="xs muted">Kapazität<input class="input" name="capacity" type="number" min="1" value="${ev?.capacity||50}"></label>
          <label class="xs muted">Basis-Preis (EUR)<input class="input" name="price" type="text" inputmode="decimal" value="${ev?(ev.price_cents/100).toFixed(2).replace('.',','):'0'}"></label>
        </div>
        <label class="xs muted">Max. Tickets pro Person<input class="input" name="max_per_user" type="number" min="1" max="50" value="${ev?.max_per_user||10}"></label>
        <label class="xs muted">Ticket-Kategorien (eine pro Zeile: <code>Name|PreisEUR</code>)<textarea class="input" name="tiers" rows="3" placeholder="Early Bird|9.99&#10;Standard|19.99&#10;VIP|49.00">${esc(tiersStr)}</textarea></label>
        <label class="xs muted">Rabattcodes (eine pro Zeile: <code>CODE|Prozent</code>)<textarea class="input" name="promos" rows="2" placeholder="SOMMER20|20&#10;VIP50|50">${esc(promosStr)}</textarea></label>
        <label class="xs muted">Stornierungsbedingungen<input class="input" name="cancellation_policy" value="${esc(ev?.cancellation_policy||'Kostenlos bis 24h vorher')}"></label>
      </div>
      <div data-evpanel="content" class="stack hidden">
        <label class="xs muted">Agenda (eine pro Zeile: <code>Uhrzeit|Titel|Speaker</code>)<textarea class="input" name="agenda" rows="3" placeholder="18:00|Einlass|&#10;19:00|Keynote|Max">${esc(agendaStr)}</textarea></label>
        <label class="xs muted">FAQ (eine pro Zeile: <code>Frage|Antwort</code>)<textarea class="input" name="faq" rows="3" placeholder="Gibt es Parkplätze?|Ja, direkt vor der Tür.">${esc(faqStr)}</textarea></label>
        <label class="xs muted">Zusätzliche Buchungsfrage (optional)<input class="input" name="custom_question" placeholder="z.B. Allergien oder T-Shirt-Größe?" value="${esc(ev?.custom_question||'')}"></label>
        <div class="grid-2">
          <label class="xs muted">Website-URL<input class="input" name="website_url" value="${esc(ev?.website_url||'')}"></label>
          <label class="xs muted">Kontakt-E-Mail<input class="input" name="contact_email" value="${esc(ev?.contact_email||'')}"></label>
        </div>
      </div>
      <div data-evpanel="opts" class="stack hidden">
        <div class="grid-2">
          <label class="xs muted">Sichtbarkeit<select name="visibility"><option value="public" ${ev?.visibility==='public'?'selected':''}>Öffentlich</option><option value="unlisted" ${ev?.visibility==='unlisted'?'selected':''}>Nur per Link</option><option value="invite_only" ${ev?.visibility==='invite_only'?'selected':''}>Einladungscode</option></select></label>
          <label class="xs muted">Einladungscode<input class="input" name="invite_code" value="${esc(ev?.invite_code||'')}"></label>
        </div>
        <div class="grid-2">
          <label class="xs muted">Alter ab<select name="age_limit">${[0,12,16,18,21].map(a=>`<option value="${a}" ${Number(ev?.age_limit)===a?'selected':''}>${a===0?'Ohne Limit':a+' Jahre'}</option>`).join('')}</select></label>
          <label class="xs muted">Sprache<input class="input" name="language" value="${esc(ev?.language||'Deutsch')}"></label>
        </div>
        <label class="xs muted">Dresscode<input class="input" name="dresscode" value="${esc(ev?.dresscode||'')}"></label>
        <label class="toggle"><input type="checkbox" name="allow_waitlist" ${ev?.allow_waitlist!==false?'checked':''}> Warteliste erlauben</label>
        <label class="toggle"><input type="checkbox" name="require_approval" ${ev?.require_approval?'checked':''}> Buchungen manuell genehmigen</label>
        <label class="toggle"><input type="checkbox" name="chat_enabled" ${ev?.chat_enabled!==false?'checked':''}> Live-Chat aktivieren</label>
        <label class="toggle"><input type="checkbox" name="comments_enabled" ${ev?.comments_enabled!==false?'checked':''}> Bewertungen erlauben</label>
        <label class="toggle"><input type="checkbox" name="show_remaining" ${ev?.show_remaining!==false?'checked':''}> Freie Plätze anzeigen</label>
        ${hasPerm('manage_all_events')?`<label class="toggle"><input type="checkbox" name="is_featured" ${ev?.is_featured?'checked':''}> Als Highlight-Event anzeigen</label>`:''}
      </div>
      <div id="ev-form-err" class="alert alert-err hidden"></div>
      <button id="ev-save-btn" class="btn btn-primary" type="button" data-action="save-event">${ic('check',16)} ${ev?'Änderungen speichern':'Event veröffentlichen'}</button>
    </form>`);
}

async function saveEventForm() {
  if (state.saving) return;
  const f = document.getElementById('event-form'); if (!f) return;
  const btn = document.getElementById('ev-save-btn');
  const d = Object.fromEntries(new FormData(f).entries());
  const fail = (m) => { showErr('ev-form-err', m); toast(m,'err'); };
  hideErr('ev-form-err');
  if (!state.user) return fail('Bitte einloggen.');
  if (!hasPerm('create_events') && !d.id) return fail('Keine Berechtigung zum Erstellen von Events.');
  const title = (d.title||'').trim(); if (title.length < 3) return fail('Titel muss min. 3 Zeichen haben.');
  const location = (d.location||'').trim(); if (!location) return fail('Bitte Location-Name angeben (Tab: Ort & Zeit).');
  const dt = new Date(d.startsAt); if (!d.startsAt || Number.isNaN(dt.getTime())) return fail('Bitte gültiges Startdatum angeben.');
  const cap = Math.floor(Number(d.capacity)); if (!cap || cap < 1) return fail('Kapazität muss min. 1 sein.');
  const price = parseEuro(d.price); if (!Number.isFinite(price) || price < 0) return fail('Ungültiger Preis.');

  const parseLines = (txt) => String(txt||'').split('\n').map(l=>l.trim()).filter(Boolean);
  const ticket_tiers = parseLines(d.tiers).map(l => { const [name,p]=l.split('|'); return { name:(name||'Standard').trim(), price_cents:Math.max(0,Math.round(parseEuro(p)*100)) }; });
  const promo_codes = parseLines(d.promos).map(l => { const [code,pct]=l.split('|'); return { code:(code||'').trim().toUpperCase(), percent:Math.min(100,Math.max(0,Number(pct)||0)) }; }).filter(p=>p.code);
  const agenda = parseLines(d.agenda).map(l => { const [time,title,speaker]=l.split('|'); return { time:(time||'').trim(), title:(title||'').trim(), speaker:(speaker||'').trim() }; }).filter(a=>a.title);
  const faq = parseLines(d.faq).map(l => { const [q,a]=l.split('|'); return { q:(q||'').trim(), a:(a||'').trim() }; }).filter(x=>x.q);
  const toIso = (v) => v && !Number.isNaN(new Date(v).getTime()) ? new Date(v).toISOString() : null;

  const payload = {
    title, subtitle:(d.subtitle||'').trim(), description:(d.description||'').trim(),
    category:d.category, status:d.status, format:d.format, location, city:(d.city||'').trim(), address:(d.address||'').trim(),
    stream_url:safeUrl(d.stream_url)||null, website_url:safeUrl(d.website_url)||null, image_url:safeUrl(d.image_url)||null,
    contact_email:(d.contact_email||'').trim(), language:(d.language||'Deutsch').trim(), dresscode:(d.dresscode||'').trim(),
    age_limit:Number(d.age_limit)||0, max_per_user:Math.max(1,Number(d.max_per_user)||10),
    starts_at:dt.toISOString(), ends_at:toIso(d.endsAt), doors_open_at:toIso(d.doorsAt), reg_deadline:toIso(d.deadline),
    capacity:cap, price_cents:Math.max(0,Math.round(price*100)),
    visibility:d.visibility||'public', invite_code:(d.invite_code||'').trim(),
    tags:String(d.tags||'').split(',').map(s=>s.trim()).filter(Boolean),
    ticket_tiers, promo_codes, agenda, faq,
    cancellation_policy:(d.cancellation_policy||'').trim(), custom_question:(d.custom_question||'').trim(),
    allow_waitlist:!!f.elements.allow_waitlist?.checked,
    require_approval:!!f.elements.require_approval?.checked,
    chat_enabled:!!f.elements.chat_enabled?.checked,
    comments_enabled:!!f.elements.comments_enabled?.checked,
    show_remaining:!!f.elements.show_remaining?.checked,
    ...(hasPerm('manage_all_events') ? { is_featured: !!f.elements.is_featured?.checked } : {}),
  };

  state.saving = true; if (btn) { btn.disabled = true; btn.textContent = 'Speichere...'; }
  try {
    const { data, error } = d.id
      ? await supabase.from('events').update(payload).eq('id', d.id).select()
      : await supabase.from('events').insert({ ...payload, created_by: state.user.id }).select();
    if (error) return fail(fmtErr(error));
    if (!data?.length) return fail('Nichts gespeichert – prüfe deine Rolle/Rechte in Supabase.');
    closeModal(); toast(d.id?'Event aktualisiert':'Event erstellt','ok'); state.view = 'manage'; await loadData(true);
  } finally {
    state.saving = false; if (btn && document.body.contains(btn)) { btn.disabled = false; btn.innerHTML = `${ic('check',16)} ${d.id?'Änderungen speichern':'Event veröffentlichen'}`; }
  }
}

function openAdminUserModal(uid) {
  const p = state.admin.profiles.find(x => x.id === uid); if (!p) return;
  openModal(`
    <div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">Rechte: ${esc(p.display_name)}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div>
    <form id="admin-user-form" data-id="${p.id}" class="stack" novalidate>
      <div class="grid-2">
        <label class="xs muted">Rolle<select name="role">${ROLES.map(r=>`<option value="${r}" ${p.role===r?'selected':''}>${r}</option>`).join('')}</select></label>
        <label class="xs muted">Max. Events<input class="input" name="max_events" type="number" min="0" value="${p.max_events??10}"></label>
      </div>
      <div class="row wrap-row">
        <label class="toggle"><input type="checkbox" name="is_verified" ${p.is_verified?'checked':''}> Verifiziertes Abzeichen</label>
        <label class="toggle"><input type="checkbox" name="is_banned" ${p.is_banned?'checked':''}> Benutzer sperren</label>
      </div>
      <input class="input" name="ban_reason" placeholder="Sperrgrund (optional)" value="${esc(p.ban_reason||'')}">
      <div><div class="xs muted" style="margin-bottom:.4rem">Einzelrechte (überschreiben Rolle)</div>
        <div class="perm-grid">${PERM_DEFS.map(([k,l])=>`<label class="perm-item"><input type="checkbox" name="perm_${k}" ${p.permissions?.[k]===true?'checked':''}><span>${l}</span></label>`).join('')}</div>
      </div>
      <label class="xs muted">Interne Admin-Notiz<textarea class="input" name="admin_notes" rows="2">${esc(p.admin_notes||'')}</textarea></label>
      <div id="au-err" class="alert alert-err hidden"></div>
      <button class="btn btn-primary" type="submit">${ic('check',15)} Rechte speichern</button>
    </form>`);
}

function renderAttTable() {
  const box = document.getElementById('att-box'); if (!box) return;
  let rows = [...state.attRows];
  if (state.attStatus === 'checked') rows = rows.filter(r => r.checked_in_at);
  else if (state.attStatus !== 'all') rows = rows.filter(r => r.status === state.attStatus);
  if (state.attQ.trim()) { const q = state.attQ.toLowerCase(); rows = rows.filter(r => `${r.display_name||''} ${r.ticket_code} ${r.tier_name||''}`.toLowerCase().includes(q)); }
  const conf = state.attRows.filter(r => r.status === 'confirmed');
  const chk = conf.filter(r => r.checked_in_at).length;
  const pct = conf.length ? Math.round(chk/conf.length*100) : 0;
  box.innerHTML = `<div class="xs muted" style="margin-bottom:.3rem">Check-in Quote: <strong>${chk}/${conf.length}</strong> (${pct}%)</div><div class="progress" style="margin-bottom:.7rem"><span style="width:${pct}%"></span></div>
    <div class="table-wrap"><table><thead><tr><th>Name</th><th>Code / Tier</th><th>Pl.</th><th>Status</th><th class="no-print"></th></tr></thead><tbody>
      ${rows.map(b => `<tr>
        <td><strong>${esc(b.display_name||'User')}</strong>${b.note?`<div class="xs muted">${esc(b.note)}</div>`:''}</td>
        <td><code>${esc(b.ticket_code)}</code><div class="xs muted">${esc(b.tier_name||'')}</div></td>
        <td>${b.seats}</td>
        <td>${b.checked_in_at?'<span class="status-pill s-approved">Drin</span>':`<span class="status-pill s-${b.status}">${esc(b.status)}</span>`}</td>
        <td class="no-print"><div class="row">
          ${b.status==='pending_approval'?`<button class="btn btn-ok btn-sm" type="button" data-action="app-bk" data-id="${b.id}" data-ok="1">${ic('check',13)}</button><button class="btn btn-danger btn-sm" type="button" data-action="app-bk" data-id="${b.id}" data-ok="0">${ic('x',13)}</button>`:''}
          ${b.status==='confirmed'&&!b.checked_in_at?`<button class="btn btn-ok btn-sm" type="button" data-action="qchk" data-ev="${state.attEventId}" data-code="${esc(b.ticket_code)}">${ic('check',13)}</button>`:''}
          ${b.checked_in_at?`<button class="btn btn-ghost btn-sm" type="button" data-action="unchk" data-id="${b.id}">${ic('refresh',12)}</button>`:''}
        </div></td>
      </tr>`).join('') || '<tr><td colspan="5" class="muted">Keine Buchungen.</td></tr>'}
    </tbody></table></div>`;
}

async function openAttendeesModal(evId) {
  const ev = state.events.find(e => e.id === evId);
  const { data, error } = await supabase.rpc('get_event_attendees_v2', { p_event_id: evId });
  if (error) return toast(fmtErr(error),'err');
  state.attRows = data || []; state.attEventId = evId; state.attQ = ''; state.attStatus = 'all';
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">Teilnehmer: ${esc(ev?.title)}</h3><button class="btn btn-ghost btn-sm no-print" type="button" data-close="1">${ic('x',15)}</button></div>
    <form id="checkin-form" data-id="${evId}" class="row no-print" style="margin-bottom:.7rem" novalidate><input class="input" name="code" placeholder="Ticket-Code (EVT-...)"><button class="btn btn-ok btn-sm" type="submit">Check-in</button></form>
    <div class="row wrap-row no-print" style="margin-bottom:.7rem"><input class="input" id="att-search" placeholder="Name / Code..." style="flex:1;min-width:150px"><select id="att-status" style="width:auto"><option value="all">Alle</option><option value="confirmed">Bestätigt</option><option value="pending_approval">Offen</option><option value="checked">Eingecheckt</option><option value="waitlist">Warteliste</option><option value="cancelled">Storniert</option></select></div>
    <div id="att-box"></div>
    <div class="row no-print" style="margin-top:.8rem"><button class="btn btn-ghost btn-sm" type="button" data-action="csv" data-id="${evId}">${ic('download',13)} CSV</button><button class="btn btn-ghost btn-sm" type="button" data-action="print">${ic('printer',13)} Drucken</button></div>`);
  renderAttTable();
}

async function openStaffModal(evId) {
  const { data } = await supabase.from('event_staff').select('*').eq('event_id', evId);
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">Event-Team &amp; Co-Hosts</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div>
    <form id="staff-form" data-id="${evId}" class="row wrap-row" style="margin-bottom:.8rem" novalidate>
      <select name="user_id" style="flex:1;min-width:160px">${Object.values(state.publicProfiles).map(p=>`<option value="${p.id}">${esc(p.display_name)}</option>`).join('')}</select>
      <select name="role" style="width:130px"><option value="scanner">Scanner</option><option value="editor">Co-Host</option></select>
      <button class="btn btn-primary btn-sm" type="submit">${ic('plus',14)} Hinzufügen</button>
    </form>
    <div class="stack">${(data||[]).map(s=>`<div class="row between card pad" style="background:var(--surface-2)"><span><strong>${esc(state.publicProfiles[s.user_id]?.display_name||s.user_id)}</strong> · <span class="tag tag-soft">${esc(s.role)}</span></span><button class="btn btn-danger btn-sm" type="button" data-action="rm-staff" data-ev="${evId}" data-uid="${s.user_id}">${ic('trash',13)}</button></div>`).join('')||'<div class="small muted">Noch kein Team hinzugefügt.</div>'}</div>`);
}

// =========================================================
// EVENT DELEGATION
// =========================================================
document.getElementById('bottomnav').addEventListener('click', (e) => {
  const b = e.target.closest('[data-nav]'); if (!b) return;
  state.view = b.dataset.nav; render(); window.scrollTo({top:0,behavior:'smooth'});
});
document.getElementById('btn-auth').addEventListener('click', () => state.user ? (state.view='profile', render()) : openAuthModal('login'));
document.getElementById('btn-notif').addEventListener('click', async () => {
  if (!state.user) return openAuthModal('login');
  await supabase.from('notifications').update({is_read:true}).eq('user_id',state.user.id).eq('is_read',false);
  state.notifications.forEach(n => n.is_read = true); updateChrome();
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">Benachrichtigungen</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div><div class="stack">${state.notifications.map(n=>`<div class="card pad" style="background:var(--surface-2)"><strong>${esc(n.title)}</strong><div class="small muted">${esc(n.body)}</div><div class="xs muted">${new Date(n.created_at).toLocaleString('de-DE')}</div></div>`).join('')||'<div class="small muted">Keine Nachrichten.</div>'}</div>`);
});

document.body.addEventListener('input', (e) => {
  if (e.target.id==='search-input') { state.q = e.target.value; renderEventsResults(); }
  else if (e.target.id==='att-search') { state.attQ = e.target.value; renderAttTable(); }
  else if (e.target.id==='user-search') { state.userSearch = e.target.value; renderAdmin(true); const x=document.getElementById('user-search'); if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length);} }
  else if (e.target.id==='log-search') { state.logSearch = e.target.value; renderAdmin(true); const x=document.getElementById('log-search'); if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length);} }
  else if (e.target.closest('#event-form')) {
    const f = e.target.closest('#event-form');
    const pt=document.getElementById('prev-title'), pc=document.getElementById('prev-cat'), pv=document.getElementById('ev-preview');
    if (pt) pt.textContent = f.elements.title?.value || 'Dein Event-Titel';
    if (pc) pc.textContent = f.elements.category?.value || 'Tech';
    if (pv) pv.style.cssText = `${coverStyle({category:f.elements.category?.value,image_url:f.elements.image_url?.value})};border-radius:.9rem;height:115px`;
  }
});
document.body.addEventListener('change', (e) => {
  if (e.target.id==='sort-select') { state.sort=e.target.value; renderEventsResults(); }
  else if (e.target.id==='format-select') { state.format=e.target.value; renderEventsResults(); }
  else if (e.target.id==='price-select') { state.priceF=e.target.value; renderEventsResults(); }
  else if (e.target.id==='att-status') { state.attStatus=e.target.value; renderAttTable(); }
  else if (e.target.id==='toggle-compact') { document.body.classList.toggle('compact', e.target.checked); localStorage.setItem('ea_compact', e.target.checked?'1':'0'); }
  else if (e.target.id==='toggle-nomotion') { document.body.classList.toggle('no-motion', e.target.checked); localStorage.setItem('ea_nomotion', e.target.checked?'1':'0'); }
});

document.body.addEventListener('click', async (e) => {
  if (e.target.dataset.close) return closeModal();
  if (e.target.dataset.evtab) {
    const t = e.target.dataset.evtab;
    document.querySelectorAll('[data-evtab]').forEach(b=>b.classList.toggle('active', b.dataset.evtab===t));
    document.querySelectorAll('[data-evpanel]').forEach(p=>p.classList.toggle('hidden', p.dataset.evpanel!==t));
    return;
  }
  if (e.target.dataset.presetUrl !== undefined) {
    const f = document.getElementById('event-form');
    if (f) {
      f.elements.image_url.value = e.target.dataset.presetUrl;
      f.querySelectorAll('.preset-dot').forEach(b=>b.classList.remove('active')); e.target.classList.add('active');
      const pv=document.getElementById('ev-preview'); if(pv) pv.style.cssText = `${coverStyle({category:f.elements.category?.value,image_url:f.elements.image_url?.value})};border-radius:.9rem;height:115px`;
    }
    return;
  }
  const el = e.target.closest('[data-action]'); if (!el) return;
  const a = el.dataset.action, id = el.dataset.id;
  if (['fav','share'].includes(a)) e.stopPropagation();

  try {
    if (a==='save-event') await saveEventForm();
    else if (a==='submit-book') {
      if (!state.user) return openAuthModal('login');
      const f = document.getElementById('book-form'); if (!f) return;
      const d = Object.fromEntries(new FormData(f).entries());
      hideErr('book-err');
      const btn = document.getElementById('book-btn');
      if (btn) { btn.disabled=true; btn.textContent='Buche...'; }
      try {
        const { data, error } = await supabase.rpc('book_event_v2', {
          p_event_id: id, p_seats: Math.max(1, Math.floor(Number(d.seats)||1)),
          p_tier_name: d.tier||null, p_promo_code: d.promo||null, p_invite_code: d.invite||null,
          p_note: d.note||'', p_custom_answer: d.answer||'',
        });
        if (error) { showErr('book-err', fmtErr(error)); return toast(fmtErr(error),'err'); }
        toast(data.status==='confirmed'?`Gebucht: ${data.ticket_code}`:data.status==='awaiting_payment'?'Reserviert - Zahlung noch offen (kein Ticket vor Bezahlung)':data.status==='pending_approval'?'Anfrage gesendet':'Auf Warteliste gesetzt','ok');
        await loadData(true);
        await refreshDetailModal(id);
      } finally { if (btn && document.body.contains(btn)) { btn.disabled=false; } }
    }
    else if (a==='print') window.print();
    else if (a==='cat') { state.cat=el.dataset.val; document.querySelectorAll('[data-action="cat"]').forEach(b=>b.classList.toggle('active',b.dataset.val===state.cat)); renderEventsResults(); }
    else if (a==='timef') { state.timeF=el.dataset.val; document.querySelectorAll('[data-action="timef"]').forEach(b=>b.classList.toggle('active',b.dataset.val===state.timeF)); renderEventsResults(); }
    else if (a==='toggle-avail') { state.availOnly=!state.availOnly; el.classList.toggle('active',state.availOnly); renderEventsResults(); }
    else if (a==='toggle-ver') { state.verifiedOnly=!state.verifiedOnly; el.classList.toggle('active',state.verifiedOnly); renderEventsResults(); }
    else if (a==='toggle-layout') { state.layout=state.layout==='grid'?'list':'grid'; renderEvents(true); }
    else if (a==='clear-q') { state.q=''; const s=document.getElementById('search-input'); if(s){s.value='';s.focus();} renderEventsResults(); }
    else if (a==='filter-org') { state.orgFilter=id; closeModal(); state.view='events'; render(); }
    else if (a==='tagf') { state.tagF=el.dataset.val; closeModal(); state.view='events'; render(); }
    else if (a==='reset-filters') { state.q='';state.cat='Alle';state.format='all';state.priceF='all';state.timeF='all';state.tagF='';state.orgFilter=null;state.availOnly=false;state.verifiedOnly=false; renderEvents(true); }
    else if (a==='ttab') { state.ticketTab=el.dataset.val; renderBookings(true); }
    else if (a==='atab') { state.adminTab=el.dataset.val; renderAdmin(true); }
    else if (a==='dtab') { state.detailTab=el.dataset.val; await refreshDetailModal(state.openEventId); }
    else if (a==='open-login') openAuthModal('login');
    else if (a==='auth-tab') openAuthModal(el.dataset.val);
    else if (a==='google-login') await signInWithGoogle();
    else if (a==='detail') await openDetailModal(id);
    else if (a==='share') { const ev=state.events.find(x=>x.id===id); if(ev) await shareEvent(ev); }
    else if (a==='ics') { const ev=state.events.find(x=>x.id===id); if(ev) exportICS(ev); }
    else if (a==='fav') {
      if (!state.user) return openAuthModal('login');
      if (state.myFavs.has(id)) { await supabase.from('favorites').delete().eq('user_id',state.user.id).eq('event_id',id); state.myFavs.delete(id); toast('Entfernt'); }
      else { await supabase.from('favorites').insert({user_id:state.user.id,event_id:id}); state.myFavs.add(id); toast('Auf Merkliste','ok'); }
      render(true);
    }
    else if (a==='follow') {
      if (state.myFollows.has(id)) { await supabase.from('follows').delete().eq('follower_id',state.user.id).eq('organizer_id',id); state.myFollows.delete(id); toast('Entfolgt'); }
      else { await supabase.from('follows').insert({follower_id:state.user.id,organizer_id:id}); state.myFollows.add(id); toast('Veranstalter gefolgt','ok'); }
      if (state.openEventId) await refreshDetailModal(state.openEventId);
    }
    else if (a==='qr') {
      const b=state.myBookings.find(x=>x.id===id), ev=state.events.find(x=>x.id===b?.event_id);
      if (b) openModal(`<div class="stack" style="align-items:center;text-align:center"><div class="row between" style="width:100%"><h3 style="margin:0">Digitales Ticket</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div><strong>${esc(ev?.title)}</strong><div class="small muted">${ev?fmtDate(ev.starts_at):''}</div><div class="qr-box">${drawQR(b.ticket_code)}</div><code style="font-size:1.15rem;font-weight:900;letter-spacing:.08em">${esc(b.ticket_code)}</code><div class="small">${b.seats}x ${esc(b.tier_name||'Standard')} · ${b.checked_in_at?'Eingecheckt':'Bereit'}</div><button class="btn btn-primary btn-sm" type="button" data-action="dl-qr" data-code="${esc(b.ticket_code)}">${ic('download',14)} PNG speichern</button></div>`);
    }
    else if (a==='dl-qr') downloadQRPng(el.dataset.code);
    else if (a==='regen-code') {
      if (!confirm('Neuen Ticket-Code erzeugen? Alter Code wird ungültig.')) return;
      const { error } = await supabase.rpc('regenerate_ticket_code',{p_booking_id:id}); if(error) throw error; toast('Neuer Code erstellt','ok'); await loadData(true);
    }
    else if (a==='cancel-booking') {
      if (!confirm('Buchung stornieren?')) return;
      const { error } = await supabase.rpc('cancel_booking',{p_booking_id:id}); if(error) throw error; toast('Storniert','ok'); await loadData(true);
    }
    else if (a==='new-event') openEventEditor(null);
    else if (a==='edit-event') openEventEditor(state.events.find(x=>x.id===id));
    else if (a==='dup-event') {
      const ev = state.events.find(x=>x.id===id); if(!ev) return;
      const { id:_i, created_at:_c, updated_at:_u, ...rest } = ev;
      const { error } = await supabase.from('events').insert({...rest, title:ev.title+' (Kopie)', status:'draft', created_by:state.user.id});
      if(error) throw error; toast('Event dupliziert','ok'); await loadData(true);
    }
    else if (a==='del-event') {
      if (!confirm('Event komplett löschen?')) return;
      const { error } = await supabase.from('events').delete().eq('id',id); if(error) throw error; toast('Gelöscht','ok'); await loadData(true);
    }
    else if (a==='attendees') await openAttendeesModal(id);
    else if (a==='qchk') { const {error}=await supabase.rpc('checkin_ticket',{p_event_id:el.dataset.ev,p_ticket_code:el.dataset.code}); if(error) throw error; toast('Eingecheckt','ok'); await openAttendeesModal(el.dataset.ev); }
    else if (a==='unchk') { const {error}=await supabase.rpc('undo_checkin',{p_booking_id:id}); if(error) throw error; toast('Check-in entfernt'); await openAttendeesModal(state.attEventId); }
    else if (a==='app-bk') { const {error}=await supabase.rpc('approve_booking',{p_booking_id:id,p_approve:el.dataset.ok==='1'}); if(error) throw error; toast('Status aktualisiert','ok'); await openAttendeesModal(state.attEventId); }
    else if (a==='csv') { const ev=state.events.find(x=>x.id===id); if(ev) await exportCSV(ev); }
    else if (a==='staff') await openStaffModal(id);
    else if (a==='rm-staff') { const {error}=await supabase.from('event_staff').delete().eq('event_id',el.dataset.ev).eq('user_id',el.dataset.uid); if(error) throw error; toast('Entfernt'); await openStaffModal(el.dataset.ev); }
    else if (a==='broadcast') openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">Broadcast an Teilnehmer</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',15)}</button></div><form id="broadcast-form" data-id="${id}" class="stack" novalidate><input class="input" name="title" placeholder="Betreff"><textarea class="input" name="body" rows="3" placeholder="Nachricht an alle Gebuchten..."></textarea><button class="btn btn-primary" type="submit">${ic('send',15)} Senden</button></form>`);
    else if (a==='vote-poll') {
      if (!state.user) return openAuthModal('login');
      const { error } = await supabase.from('event_poll_votes').upsert({poll_id:el.dataset.poll,user_id:state.user.id,option_index:Number(el.dataset.idx)});
      if (error) throw error; await refreshDetailPolls(state.openEventId);
    }
    else if (a==='pin-msg') { await supabase.from('event_messages').update({is_pinned:el.dataset.pin==='true'}).eq('id',id); await refreshDetailChat(state.openEventId); }
    else if (a==='del-msg') { await supabase.from('event_messages').delete().eq('id',id); await refreshDetailChat(state.openEventId); }
    else if (a==='del-comment') { await supabase.from('comments').delete().eq('id',id); toast('Gelöscht'); await refreshDetailModal(el.dataset.ev); }
    else if (a==='report') {
      if (!state.user) return openAuthModal('login');
      const reason = prompt('Grund für die Meldung:'); if (!reason || reason.trim().length<3) return;
      const { error } = await supabase.from('reports').insert({reporter_id:state.user.id,target_type:el.dataset.type,target_id:id,reason:reason.trim()});
      if(error) throw error; toast('Meldung eingereicht','ok');
    }
    else if (a==='edit-user') openAdminUserModal(id);
    else if (a==='resolve-rep') { await supabase.from('reports').update({status:el.dataset.st,resolved_by:state.user.id}).eq('id',id); toast('Aktualisiert','ok'); await loadData(true); }
    else if (a==='toggle-ann') { await supabase.from('announcements').update({is_active:el.dataset.on!=='true'}).eq('id',id); await loadData(true); }
    else if (a==='del-ann') { await supabase.from('announcements').delete().eq('id',id); await loadData(true); }
    else if (a==='export-backup') {
      downloadFile(`eventapp-backup-${new Date().toISOString().slice(0,10)}.json`, JSON.stringify({events:state.events,profiles:state.admin.profiles,reports:state.admin.reports,announcements:state.announcements},null,2),'application/json');
      toast('Backup heruntergeladen','ok');
    }
    else if (a==='toggle-dark') { document.body.classList.toggle('dark'); localStorage.setItem('ea_dark',document.body.classList.contains('dark')?'1':'0'); render(true); }
    else if (a==='accent') { document.body.dataset.accent=el.dataset.val; localStorage.setItem('ea_accent',el.dataset.val); render(true); }
    else if (a==='logout') { await supabase.auth.signOut(); state.view='events'; toast('Ausgeloggt'); await loadData(true); }
    else if (a==='delete-account') {
      if (!confirm('Account endgültig löschen?')) return;
      await callServerApi('/delete-account',{method:'POST'});
      await supabase.auth.signOut(); state.view='events'; toast('Account gelöscht','ok'); await loadData(true);
    }
  } catch (err) { toast(fmtErr(err),'err'); }
});

document.body.addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target;
  if (f.id==='event-form') return saveEventForm();
  const d = Object.fromEntries(new FormData(f).entries());
  try {
    if (f.id==='login-form') {
      hideErr('auth-err');
      const { error } = await supabase.auth.signInWithPassword({email:d.email.trim(),password:d.password});
      if (error) return showErr('auth-err', fmtErr(error));
      closeModal(); toast('Eingeloggt','ok'); await loadData(true);
    } else if (f.id==='register-form') {
      hideErr('auth-err');
      if (!d.name?.trim() || !d.email?.includes('@') || (d.password||'').length<8) return showErr('auth-err','Name, E-Mail & Passwort (min. 8 Zeichen) erforderlich.');
      const { error } = await supabase.auth.signUp({email:d.email.trim(),password:d.password,options:{data:{display_name:d.name.trim()}}});
      if (error) return showErr('auth-err', fmtErr(error));
      closeModal(); toast('Account erstellt','ok'); await loadData(true);
    } else if (f.id==='profile-form') {
      hideErr('prof-err');
      const { error } = await supabase.from('profiles').update({display_name:d.name.trim(),bio:(d.bio||'').trim(),avatar_url:safeUrl(d.avatar)||null}).eq('id',state.user.id);
      if (error) return showErr('prof-err', fmtErr(error));
      toast('Profil gespeichert','ok'); await loadData(true);
    } else if (f.id==='chat-form') {
      if (!d.body?.trim()) return;
      const { error } = await supabase.from('event_messages').insert({event_id:f.dataset.id,user_id:state.user.id,body:d.body.trim()});
      if (error) throw error; f.reset(); await refreshDetailChat(f.dataset.id);
    } else if (f.id==='poll-form') {
      const opts = String(d.options||'').split(',').map(x=>x.trim()).filter(Boolean);
      if (!d.question?.trim() || opts.length<2) throw new Error('Frage und min. 2 Optionen angeben.');
      const { error } = await supabase.from('event_polls').insert({event_id:f.dataset.id,question:d.question.trim(),options:opts,created_by:state.user.id});
      if (error) throw error; f.reset(); toast('Umfrage erstellt','ok'); await refreshDetailPolls(f.dataset.id);
    } else if (f.id==='comment-form') {
      if (!d.body?.trim()) throw new Error('Bitte Bewertungstext eingeben.');
      const { error } = await supabase.from('comments').insert({event_id:f.dataset.id,user_id:state.user.id,rating:Number(d.rating)||5,body:d.body.trim()});
      if (error) throw error; toast('Bewertung gespeichert','ok'); await refreshDetailModal(f.dataset.id);
    } else if (f.id==='checkin-form') {
      const { error } = await supabase.rpc('checkin_ticket',{p_event_id:f.dataset.id,p_ticket_code:d.code});
      if (error) throw error; toast('Eingecheckt','ok'); await openAttendeesModal(f.dataset.id);
    } else if (f.id==='staff-form') {
      const { error } = await supabase.from('event_staff').upsert({event_id:f.dataset.id,user_id:d.user_id,role:d.role,added_by:state.user.id});
      if (error) throw error; toast('Teammitglied hinzugefügt','ok'); await openStaffModal(f.dataset.id);
    } else if (f.id==='broadcast-form') {
      if (!d.title?.trim()||!d.body?.trim()) throw new Error('Titel & Nachricht erforderlich.');
      const { data, error } = await supabase.rpc('broadcast_event_message',{p_event_id:f.dataset.id,p_title:d.title.trim(),p_body:d.body.trim()});
      if (error) throw error; closeModal(); toast(`An ${data} Teilnehmer gesendet`,'ok');
    } else if (f.id==='admin-user-form') {
      hideErr('au-err');
      const perms = {}; PERM_DEFS.forEach(([k]) => { perms[k] = !!f.elements[`perm_${k}`]?.checked; });
      const { error } = await supabase.rpc('admin_update_user', {
        p_user_id: f.dataset.id, p_role: d.role, p_permissions: perms,
        p_is_banned: !!f.elements.is_banned?.checked, p_ban_reason: d.ban_reason||'',
        p_is_verified: !!f.elements.is_verified?.checked, p_max_events: Number(d.max_events)||0, p_admin_notes: d.admin_notes||'',
      });
      if (error) return showErr('au-err', fmtErr(error));
      closeModal(); toast('Rechte aktualisiert','ok'); await loadData(true);
    } else if (f.id==='ann-form') {
      if (!d.title?.trim()) throw new Error('Titel erforderlich.');
      const { error } = await supabase.from('announcements').insert({title:d.title.trim(),body:d.body||'',level:d.level,is_active:true,created_by:state.user.id});
      if (error) throw error; f.reset(); toast('Ankündigung live','ok'); await loadData(true);
    } else if (f.id==='sys-form') {
      const { error } = await supabase.from('app_settings').update({
        maintenance_mode: !!f.elements.maintenance_mode?.checked,
        registration_open: !!f.elements.registration_open?.checked,
        bookings_open: !!f.elements.bookings_open?.checked,
        banner_text: (d.banner_text||'').trim(),
      }).eq('id',1);
      if (error) throw error; toast('System-Einstellungen gespeichert','ok'); await loadData(true);
    }
  } catch (err) { toast(fmtErr(err),'err'); }
});

supabase.auth.onAuthStateChange((ev) => {
  if (ev==='SIGNED_IN' || ev==='SIGNED_OUT') loadData(true);
});
document.addEventListener('visibilitychange', () => { if (!document.hidden) loadData(true); });

loadData();
