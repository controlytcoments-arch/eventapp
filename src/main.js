import { supabase, signInWithGoogle, callServerApi } from './supabaseClient.js';

const I = {
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>',
  ticket:'<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M13 6v12"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M2 20c0-3 3-5 7-5s7 2 7 5"/><circle cx="17" cy="9" r="2.5"/>',
  userPlus:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M19 8v6M16 11h6"/>',
  wallet:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h2M2 10h20"/>',
  key:'<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.8 12.2 9.2-9.2M17 6l3 3"/>',
  bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  check:'<polyline points="20 6 9 17 4 12"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>',
  edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash:'<polyline points="3 6 5 6 21 6"/><path d="M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  lock:'<rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  crown:'<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  qr:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
  badge:'<path d="M12 2 9 5H5v4l-3 3 3 3v4h4l3 3 3-3h4v-4l3-3-3-3V5h-4z"/><polyline points="9 12 11 14 15 10"/>',
  ban:'<circle cx="12" cy="12" r="9"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/>',
  msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  sliders:'<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>',
  life:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
  radio:'<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4"/>',
};
const ic=(n,s=15,fill='none')=>`<svg class="ico" viewBox="0 0 24 24" width="${s}" height="${s}" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n]||''}</svg>`;
const PERM_DEFS=[['create_events','Events erstellen'],['manage_all_events','Alle Events'],['feature_events','Highlights'],['moderate_comments','Moderation'],['checkin_tickets','Check-in'],['confirm_payments','Zahlungen/Guthaben'],['export_data','Export'],['ban_users','User sperren'],['mute_users','Stummschalten'],['send_announcements','Ankündigungen'],['manage_roles','Rollen/User/PW/Löschen'],['manage_support','Support-Desk'],['manage_memberships','Memberships'],['manage_paywall','Paywall'],['view_audit_logs','Audit-Logs'],['manage_settings','System'],['manage_polls','Umfragen'],['manage_blacklists','Wortfilter']];
const CATS=['Alle','Musik','Tech','Sport','Food','Workshop','Community','Gaming'];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const safeUrl=r=>{const s=String(r??'').trim();return/^https?:\/\//i.test(s)?s.replace(/["'()\r\n]/g,''):'';};
const fmtDate=iso=>{const d=new Date(iso);return Number.isNaN(d.getTime())?'-':d.toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});};
const fmtEur=c=>(Number(c||0)/100).toFixed(2).replace('.',',')+' EUR';
const fmtPrice=c=>Number(c)>0?fmtEur(c):'Kostenlos';
const parseEuro=r=>{const c=String(r??'0').trim().replace(/\s+/g,'').replace(',','.');return c===''?0:Number(c);};
const coverStyle=ev=>{const u=safeUrl(ev?.image_url);return u?`background-image:url('${esc(u)}')`:`background:linear-gradient(135deg,#0f172a,#4f46e5)`};
const fmtErr=e=>e?.message||String(e||'Fehler');

const state={
  view:'events', q:'', cat:'Alle', commTab:'feed', adminTab:'overview', ticketTab:'active', userQ:'', socialQ:'',
  user:null, profile:null, roles:[], plans:[], events:[], counts:{}, pp:{}, settings:{bookings_open:true,registration_open:true,payment_instructions:''},
  myBookings:[], myFavs:new Set(), myFollows:new Set(), notifications:[], announcements:[], staffRows:[],
  myTickets:[], myMemReqs:[], myTx:[], myTopups:[], posts:[], postLikes:new Set(), dms:[],
  admin:{profiles:[],reports:[],logs:[],memReqs:[],payments:[],tickets:[],words:[],wordLogs:[],topups:[]},
  openEventId:null, detailTab:'info', openTicketId:null, openDmId:null, rtOn:false, loadSeq:0,
};

if(localStorage.getItem('ea_dark')==='1')document.body.classList.add('dark');
const boardRoot=document.createElement('div');boardRoot.id='live-board-root';document.body.appendChild(boardRoot);
const seenKey='ea_lb_seen';
const seenBoard=()=>{try{return JSON.parse(localStorage.getItem(seenKey)||'[]');}catch{return[];}};
function showLiveBoard(e){
  if(!e?.id||localStorage.getItem('ea_board_muted')==='1'||seenBoard().includes(e.id))return;
  const rem=new Date(e.expires_at).getTime()-Date.now();if(rem<=500)return;
  localStorage.setItem(seenKey,JSON.stringify([e.id,...seenBoard()].slice(0,100)));
  const el=document.createElement('div');el.className='board-card';
  el.innerHTML=`<div class="row between"><span class="xs" style="color:#00e096;font-weight:800">${ic('radio',12)} LIVE PURCHASE</span><button class="link-btn" style="color:#94a3b8" type="button" data-xb="1">${ic('x',13)}</button></div><div class="small" style="margin-top:.3rem"><strong>${esc(e.display_name)}</strong> kaufte <strong>${e.seats}x ${esc(e.tier_name)}</strong> für <strong>${esc(e.event_title)}</strong> (${fmtEur(e.total_cents)})</div><div class="board-timer"><span></span></div>`;
  el.querySelector('[data-xb]').onclick=()=>el.remove();boardRoot.appendChild(el);setTimeout(()=>el.remove(),Math.min(20000,rem));
}

const isBannedNow=(p=state.profile)=>!!(p&&p.is_banned&&(!p.banned_until||new Date(p.banned_until).getTime()>Date.now()));
const roleDef=(s,k)=>s==='owner'||state.roles.find(r=>r.slug===s)?.permissions?.[k]===true;
const hasPerm=(k,p=state.profile)=>{if(!p||isBannedNow(p))return false;if(p.role==='owner')return true;if(p.permissions?.[k]===true)return true;if(p.permissions?.[k]===false)return false;return roleDef(p.role,k);};
const hasAdmin=()=>['manage_roles','ban_users','moderate_comments','view_audit_logs','send_announcements','manage_support','manage_memberships','manage_paywall','manage_settings','manage_blacklists','confirm_payments'].some(k=>hasPerm(k));
const canStudio=()=>hasPerm('create_events')||hasPerm('manage_all_events')||state.staffRows.length>0;
const isMgr=ev=>hasPerm('manage_all_events')||(state.user&&ev?.created_by===state.user.id);
const pRank=s=>state.plans.find(p=>p.slug===(s||'free'))?.rank??0;
const hasMem=req=>!req||req==='free'||(state.profile&&(['owner','admin','co_admin'].includes(state.profile.role)||((!state.profile.membership_expires_at||new Date(state.profile.membership_expires_at).getTime()>Date.now())&&pRank(state.profile.membership_tier)>=pRank(req))));
const bookedOf=id=>Number(state.counts[id]?.booked_seats||0);

const viewEl=document.getElementById('view'),modalRoot=document.getElementById('modal-root');
const toast=(m,t='')=>{const el=document.createElement('div');el.className='toast '+t;el.innerHTML=`${ic(t==='err'?'alert':t==='ok'?'check':'bell',14)}<span>${esc(m)}</span>`;document.getElementById('toast-root').appendChild(el);setTimeout(()=>el.remove(),t==='err'?5200:3000);};
const closeModal=()=>{modalRoot.innerHTML='';state.openEventId=null;state.openTicketId=null;state.openDmId=null;};
const openModal=h=>{modalRoot.innerHTML=`<div class="modal-backdrop" data-close="1"><div class="modal-panel">${h}</div></div>`;};
const showErr=(id,m)=>{const b=document.getElementById(id);if(b){b.innerHTML=`${ic('alert',14)}<span>${esc(m)}</span>`;b.classList.remove('hidden');}};

// BANNED SCREEN mit DIREKT EINGEBAUTEM Live Einspruch-Chat (nie mehr unsichtbar!)
async function loadBannedAppealChat(tid){
  const box=document.getElementById('ban-chat-box');if(!box||!tid)return;
  const{data}=await supabase.from('support_messages').select('*').eq('ticket_id',tid).order('created_at',{ascending:true});
  box.innerHTML=(data||[]).map(m=>`<div class="chat-msg ${m.is_staff?'staff':''}"><div class="row between"><strong class="xs">${m.is_staff?'Support-Team':'Du'}</strong><span class="xs muted">${fmtDate(m.created_at)}</span></div><div class="small">${esc(m.body)}</div></div>`).join('')||'<div class="xs muted">Schreibe deine Nachricht an das Team...</div>';
  box.scrollTop=box.scrollHeight;
}
function renderBanned(){
  let ov=document.getElementById('banned-overlay');
  if(!isBannedNow()){if(ov)ov.remove();return false;}
  const p=state.profile, appeal=state.myTickets.find(t=>t.category==='appeal'&&t.status!=='closed');
  if(!ov){ov=document.createElement('div');ov.id='banned-overlay';ov.className='banned-screen';document.body.appendChild(ov);}
  ov.innerHTML=`<div class="banned-card stack">
    <div style="text-align:center;color:#e11d48">${ic('ban',46)}</div>
    <h1 style="margin:0;text-align:center;font-size:1.4rem">Konto gesperrt</h1>
    <div class="small muted" style="text-align:center">${p.banned_until?`Sperre bis ${fmtDate(p.banned_until)}`:'Dauerhafte Sperre'}</div>
    <div class="alert alert-err"><div><div class="xs" style="opacity:.8">GRUND</div><div>${esc(p.ban_reason||'Verstoß gegen Regeln.')}</div></div></div>
    ${appeal?`<div class="stack" style="text-align:left">
      <div class="row between"><strong class="small">Live Einspruch-Chat</strong><span class="status-pill s-${appeal.status}">${esc(appeal.status)}</span></div>
      <div id="ban-chat-box" class="chat-box"></div>
      <form id="sup-msg-form" data-id="${appeal.id}" data-banned="1" class="row" novalidate><input class="input" name="body" placeholder="Antwort an Admin schreiben..."><button class="btn btn-acc btn-sm" type="submit">${ic('send',14)}</button></form>
    </div>`:`<form id="appeal-form" class="stack" style="text-align:left" novalidate><textarea class="input" name="body" rows="3" placeholder="Einspruch / Entschuldigung an das Team schreiben..."></textarea><button class="btn btn-acc" type="submit">${ic('send',14)} Einspruch-Chat starten</button></form>`}
    <button class="btn btn-ghost" type="button" data-action="logout">${ic('logout',14)} Ausloggen</button>
  </div>`;
  if(appeal)loadBannedAppealChat(appeal.id);
  return true;
}

function updateChrome(){
  const items=[['events','Events','calendar'],['community','Community','users'],['bookings','Tickets','ticket'],['support','Support','life']];
  if(canStudio())items.push(['manage','Studio','plus']);
  if(hasAdmin())items.push(['admin','Admin','shield']);
  items.push(['profile','Profil','user']);
  if(state.view==='admin'&&!hasAdmin())state.view='events';
  if(state.view==='manage'&&!canStudio())state.view='events';
  const ng=document.getElementById('nav-grid');
  if(window.innerWidth<980)ng.style.gridTemplateColumns=`repeat(${items.length},1fr)`;else ng.style.gridTemplateColumns='';
  ng.innerHTML=items.map(([k,l,i])=>`<button class="nav-btn ${state.view===k?'active':''}" type="button" data-nav="${k}">${ic(i,18)}<span>${l}</span></button>`).join('');
  document.getElementById('btn-notif').innerHTML=`${ic('bell',16)}<span id="notif-dot" class="badge-dot hidden">0</span>`;
  const lp=document.getElementById('live-pill');lp.classList.toggle('on',state.rtOn);lp.querySelector('span:last-child').textContent=state.rtOn?'Live':'Sync';
  const rp=document.getElementById('role-pill'),ab=document.getElementById('btn-auth'),dot=document.getElementById('notif-dot');
  let wp=document.getElementById('wallet-pill');
  if(state.user){
    rp.textContent=state.profile?.role||'user';rp.classList.remove('hidden');
    ab.textContent=(state.profile?.display_name||state.user.email).split(/[\s@]/)[0];
    if(!wp){wp=document.createElement('button');wp.id='wallet-pill';wp.type='button';wp.className='wallet-pill';wp.dataset.action='go-wallet';rp.before(wp);}
    wp.innerHTML=`${ic('wallet',13)} ${fmtEur(state.profile?.balance_cents||0)}`;
    const u=state.notifications.filter(n=>!n.is_read).length;dot.textContent=u;dot.classList.toggle('hidden',!u);
  }else{rp.classList.add('hidden');if(wp)wp.remove();ab.textContent='Login';dot.classList.add('hidden');}
  document.getElementById('banner-root').innerHTML=state.announcements.filter(a=>a.is_active).slice(0,1).map(a=>`<div class="sys-banner ${esc(a.level)}">${esc(a.title)}: ${esc(a.body)}</div>`).join('');
}

let rtCh=null,rtTm=null;
const sched=()=>{clearTimeout(rtTm);rtTm=setTimeout(()=>loadData(true),200);};
function initRT(){
  if(rtCh)return;
  rtCh=supabase.channel('ea-v5')
    .on('postgres_changes',{event:'INSERT',schema:'public',table:'live_board_entries'},p=>showLiveBoard(p.new))
    .on('postgres_changes',{event:'*',schema:'public',table:'support_messages'},()=>{const ap=state.myTickets.find(t=>t.category==='appeal'&&t.status!=='closed');if(isBannedNow()&&ap)loadBannedAppealChat(ap.id);if(state.openTicketId)refreshTicketChat(state.openTicketId);sched();})
    .on('postgres_changes',{event:'*',schema:'public',table:'dm_messages'},()=>{if(state.openDmId)refreshDmChat(state.openDmId);})
    .on('postgres_changes',{event:'*',schema:'public',table:'events'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'bookings'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'profiles'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'profile_posts'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'dm_requests'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'wallet_transactions'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'wallet_topup_requests'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'membership_requests'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'membership_plans'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'blocked_word_logs'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'support_tickets'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'notifications'},sched)
    .subscribe(st=>{state.rtOn=st==='SUBSCRIBED';updateChrome();});
}

async function loadData(silent=false){
  const seq=++state.loadSeq;
  if(!silent&&!state.events.length)viewEl.innerHTML=`<div class="grid-cards">${'<div class="skeleton"></div>'.repeat(3)}</div>`;
  try{
    const{data:{session}}=await supabase.auth.getSession();if(seq!==state.loadSeq)return;
    const user=session?.user||null;
    const[evR,cntR,ppR,rlR,mpR,anR,stR,lbR,poR,lkR]=await Promise.all([
      supabase.from('events').select('*').order('starts_at',{ascending:true}),
      supabase.rpc('get_event_counts'),
      supabase.from('public_profiles').select('*'),
      supabase.from('custom_roles').select('*').order('rank',{ascending:false}),
      supabase.from('membership_plans').select('*').order('rank',{ascending:true}),
      supabase.from('announcements').select('*').order('created_at',{ascending:false}),
      supabase.from('app_settings').select('*').eq('id',1).maybeSingle(),
      supabase.from('live_board_entries').select('*').gt('expires_at',new Date().toISOString()).limit(3),
      supabase.from('profile_posts').select('*').order('created_at',{ascending:false}).limit(60),
      supabase.from('post_likes').select('*'),
    ]);
    if(seq!==state.loadSeq)return;
    state.user=user;state.events=evR.data||[];
    state.counts=Object.fromEntries((cntR.data||[]).map(c=>[c.event_id,c]));
    state.pp=Object.fromEntries((ppR.data||[]).map(p=>[p.id,p]));
    state.roles=rlR.data||[];state.plans=mpR.data||[];state.announcements=anR.data||[];
    if(stR.data)state.settings=stR.data;
    state.posts=poR.data||[];state.allLikes=lkR.data||[];
    (lbR.data||[]).forEach(showLiveBoard);

    if(user){
      const[pr,bk,fv,fl,nf,stf,tk,mr,tx,tu,dm]=await Promise.all([
        supabase.from('profiles').select('*').eq('id',user.id).maybeSingle(),
        supabase.from('bookings').select('*').eq('user_id',user.id).order('created_at',{ascending:false}),
        supabase.from('favorites').select('event_id').eq('user_id',user.id),
        supabase.from('follows').select('organizer_id').eq('follower_id',user.id),
        supabase.from('notifications').select('*').eq('user_id',user.id).order('created_at',{ascending:false}),
        supabase.from('event_staff').select('*').eq('user_id',user.id),
        supabase.from('support_tickets').select('*').eq('user_id',user.id).order('updated_at',{ascending:false}),
        supabase.from('membership_requests').select('*').eq('user_id',user.id).order('created_at',{ascending:false}),
        supabase.from('wallet_transactions').select('*').eq('user_id',user.id).order('created_at',{ascending:false}).limit(40),
        supabase.from('wallet_topup_requests').select('*').eq('user_id',user.id).order('created_at',{ascending:false}),
        supabase.from('dm_requests').select('*').or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`).order('updated_at',{ascending:false}),
      ]);
      if(seq!==state.loadSeq)return;
      state.profile=pr.data||null;state.myBookings=bk.data||[];
      state.myFavs=new Set((fv.data||[]).map(f=>f.event_id));
      state.myFollows=new Set((fl.data||[]).map(f=>f.organizer_id));
      state.notifications=nf.data||[];state.staffRows=stf.data||[];
      state.myTickets=tk.data||[];state.myMemReqs=mr.data||[];
      state.myTx=tx.data||[];state.myTopups=tu.data||[];state.dms=dm.data||[];

      if(hasAdmin()){
        const[ap,rp,al,amr,apy,atk,abw,awl,atu]=await Promise.all([
          hasPerm('manage_roles')||hasPerm('ban_users')||hasPerm('manage_memberships')?supabase.from('profiles').select('*').order('created_at',{ascending:false}):{data:[]},
          hasPerm('moderate_comments')?supabase.from('reports').select('*').order('created_at',{ascending:false}):{data:[]},
          hasPerm('view_audit_logs')?supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(80):{data:[]},
          hasPerm('manage_memberships')?supabase.from('membership_requests').select('*').order('created_at',{ascending:false}):{data:[]},
          hasPerm('confirm_payments')||hasPerm('manage_all_events')?supabase.rpc('get_all_pending_payments'):{data:[]},
          hasPerm('manage_support')?supabase.from('support_tickets').select('*').order('updated_at',{ascending:false}):{data:[]},
          hasPerm('manage_blacklists')||hasPerm('moderate_comments')?supabase.from('blocked_words').select('*').order('created_at',{ascending:false}):{data:[]},
          hasPerm('manage_blacklists')||hasPerm('ban_users')?supabase.from('blocked_word_logs').select('*').order('created_at',{ascending:false}).limit(50):{data:[]},
          hasPerm('confirm_payments')||hasPerm('manage_roles')?supabase.from('wallet_topup_requests').select('*').order('created_at',{ascending:false}):{data:[]},
        ]);
        if(seq!==state.loadSeq)return;
        state.admin={profiles:ap.data||[],reports:rp.data||[],logs:al.data||[],memReqs:amr.data||[],payments:apy.data||[],tickets:atk.data||[],words:abw.data||[],wordLogs:awl.data||[],topups:atu.data||[]};
      }
    }else{state.profile=null;state.myBookings=[];state.myFavs=new Set();state.myFollows=new Set();state.dms=[];}
    initRT();
  }catch(e){if(!silent)toast(fmtErr(e),'err');}
  finally{if(seq===state.loadSeq){updateChrome();if(renderBanned())return;if(!silent||!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))render(true);}}
}

// VIEWS
function renderEvents(na){
  let list=[...state.events];
  if(state.cat!=='Alle')list=list.filter(e=>e.category===state.cat);
  if(state.q.trim()){const q=state.q.toLowerCase();list=list.filter(e=>`${e.title} ${e.location} ${e.description}`.toLowerCase().includes(q));}
  const feat=list.find(e=>e.is_featured&&e.status==='published')||list.find(e=>e.status==='published');
  viewEl.innerHTML=`<div class="${na?'':'view-enter'}">
    ${feat?`<div class="bento-hero" style="${safeUrl(feat.image_url)?`background-image:url('${esc(safeUrl(feat.image_url))}')`:''}"><span class="tag" style="align-self:flex-start;margin-bottom:.5rem">${ic('crown',11)} HIGHLIGHT</span><h2>${esc(feat.title)}</h2><div class="small" style="opacity:.9;margin-bottom:.8rem">${fmtDate(feat.starts_at)} · ${esc(feat.location)} · ${fmtPrice(feat.price_cents)}</div><div class="row wrap-row"><button class="btn btn-acc btn-sm" type="button" data-action="detail" data-id="${feat.id}">${ic('ticket',14)} Öffnen</button><button class="btn btn-ghost btn-sm" style="background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.2)" type="button" data-action="open-plans">${ic('crown',14)} Memberships</button></div></div>`:''}
    <div class="stack" style="margin-bottom:1rem"><input class="input" id="search-input" placeholder="Events durchsuchen..." value="${esc(state.q)}"><div class="chip-row">${CATS.map(c=>`<button class="chip ${state.cat===c?'active':''}" type="button" data-action="cat" data-val="${c}">${c}</button>`).join('')}</div></div>
    <div class="grid-cards">${list.map(ev=>{
      const lk=ev.is_paywall&&!hasMem(ev.required_membership)&&!isMgr(ev), free=Math.max(0,ev.capacity-bookedOf(ev.id));
      return `<article class="card event-card" data-action="detail" data-id="${ev.id}">
        <div class="cover ${lk?'locked':''}" style="${coverStyle(ev)}"><div class="row between"><div class="date-pill"><span>${new Date(ev.starts_at).toLocaleString('de-DE',{month:'short'})}</span>${new Date(ev.starts_at).getDate()}</div><button class="btn btn-sm" style="background:rgba(255,255,255,.9);color:${state.myFavs.has(ev.id)?'#e11d48':'#111'};border-radius:999px;min-height:32px;padding:0 .55rem" type="button" data-action="fav" data-id="${ev.id}">${ic('heart',14,state.myFavs.has(ev.id)?'currentColor':'none')}</button></div>
        <div class="row wrap-row"><span class="tag">${esc(ev.category)}</span>${ev.is_paywall?`<span class="tag tag-lock">${ic('lock',10)} ${esc(ev.required_membership)}</span>`:''}</div></div>
        <div class="pad stack" style="gap:.35rem;flex:1"><div class="xs muted">${fmtDate(ev.starts_at)}</div><strong style="font-size:1rem">${esc(ev.title)}</strong><div class="small muted">${esc(ev.location)}</div><div class="row between small" style="margin-top:auto;padding-top:.4rem"><strong>${fmtPrice(ev.price_cents)}</strong><span class="muted">${lk?'Paywall':free>0?free+' frei':'Warteliste'}</span></div></div>
      </article>`;
    }).join('')||'<div class="card pad muted">Keine Events.</div>'}</div>
  </div>`;
}

function renderCommunity(na){
  const q=state.socialQ.toLowerCase();
  const users=Object.values(state.pp).filter(p=>!q||`${p.display_name} ${p.handle||''} ${p.bio||''}`.toLowerCase().includes(q));
  const feed=state.commTab==='following'?state.posts.filter(p=>state.myFollows.has(p.author_id)||p.author_id===state.user?.id):state.posts;
  const incDms=state.dms.filter(d=>d.recipient_id===state.user?.id&&d.status==='pending');
  viewEl.innerHTML=`<div class="${na?'':'view-enter'} stack">
    <div class="row between wrap-row"><h2 style="margin:0">Community</h2><div class="tabs"><button class="${state.commTab==='feed'?'active':''}" type="button" data-action="ctab" data-val="feed">Feed</button><button class="${state.commTab==='following'?'active':''}" type="button" data-action="ctab" data-val="following">Folge ich</button><button class="${state.commTab==='users'?'active':''}" type="button" data-action="ctab" data-val="users">User suchen</button><button class="${state.commTab==='dms'?'active':''}" type="button" data-action="ctab" data-val="dms">Nachrichten (${incDms.length})</button></div></div>
    ${state.commTab==='users'?`<div class="stack"><input class="input" id="social-q" placeholder="User oder @handle suchen..." value="${esc(state.socialQ)}"><div class="grid-cards">${users.map(u=>{const f=state.myFollows.has(u.id);return `<div class="card pad row between wrap-row"><div class="row" style="cursor:pointer" data-action="view-user" data-id="${u.id}"><div class="avatar avatar-sm">${esc((u.display_name||'U')[0].toUpperCase())}</div><div><div class="row"><strong>${esc(u.display_name)}</strong>${u.is_verified?`<span style="color:var(--acc)">${ic('badge',13)}</span>`:''}</div><div class="xs muted">@${esc(u.handle||'user')} · ${esc(u.active_tier||'free')}</div></div></div>${state.user&&u.id!==state.user.id?`<div class="row"><button class="btn ${f?'btn-ghost':'btn-acc'} btn-sm" type="button" data-action="follow" data-id="${u.id}">${f?'Folge ich':'Folgen'}</button><button class="btn btn-ghost btn-sm" type="button" data-action="req-dm" data-id="${u.id}">${ic('msg',13)}</button></div>`:''}</div>`;}).join('')}</div></div>`
    :state.commTab==='dms'?`<div class="stack">${state.user?state.dms.map(d=>{const otherId=d.sender_id===state.user.id?d.recipient_id:d.sender_id,o=state.pp[otherId],inc=d.recipient_id===state.user.id&&d.status==='pending';return `<div class="card pad row between wrap-row"><div><strong>${esc(o?.display_name||'User')}</strong> <span class="status-pill s-${d.status}">${esc(d.status)}</span><div class="xs muted">${esc(d.intro_message||'Direktnachricht')}</div></div><div class="row">${inc?`<button class="btn btn-ok btn-sm" type="button" data-action="ans-dm" data-id="${d.id}" data-st="accepted">Annehmen</button><button class="btn btn-danger btn-sm" type="button" data-action="ans-dm" data-id="${d.id}" data-st="rejected">Ablehnen</button>`:d.status==='accepted'?`<button class="btn btn-primary btn-sm" type="button" data-action="open-dm" data-id="${d.id}">${ic('msg',13)} Chat</button>`:''}</div></div>`;}).join('')||'<div class="card pad muted">Keine Nachrichten oder Anfragen.</div>':'<div class="card pad muted">Bitte einloggen.</div>'}</div>`
    :`<div class="stack">
      ${state.user?`<form id="post-form" class="card pad stack" novalidate><textarea class="input" name="body" rows="2" placeholder="Textbeitrag auf deinem Profil posten..."></textarea><div class="row between"><select name="visibility" style="width:160px"><option value="public">Öffentlich</option><option value="followers_only">Nur Follower</option></select><button class="btn btn-acc btn-sm" type="submit">${ic('send',13)} Posten</button></div></form>`:''}
      ${feed.map(p=>{const a=state.pp[p.author_id],likes=state.allLikes.filter(l=>l.post_id===p.id),liked=state.user&&likes.some(l=>l.user_id===state.user.id);return `<div class="post-card"><div class="row between"><div class="row" style="cursor:pointer" data-action="view-user" data-id="${p.author_id}"><div class="avatar avatar-sm">${esc((a?.display_name||'U')[0].toUpperCase())}</div><div><strong>${esc(a?.display_name||'User')}</strong> ${a?.is_verified?`<span style="color:var(--acc)">${ic('badge',12)}</span>`:''}<div class="xs muted">${fmtDate(p.created_at)} · ${esc(p.visibility)}</div></div></div>${state.user&&(p.author_id===state.user.id||hasPerm('moderate_comments'))?`<button class="link-btn" type="button" data-action="del-post" data-id="${p.id}">${ic('trash',13)}</button>`:''}</div><div style="white-space:pre-line;font-size:.93rem">${esc(p.body)}</div><div class="row"><button class="btn btn-ghost btn-sm" type="button" data-action="like-post" data-id="${p.id}" style="${liked?'color:#e11d48':''}">${ic('heart',13,liked?'currentColor':'none')} ${likes.length}</button></div></div>`;}).join('')||'<div class="card pad muted">Noch keine Beiträge.</div>'}
    </div>`}
  </div>`;
}

function renderBookings(na){
  if(!state.user){viewEl.innerHTML=`<div class="card pad stack" style="text-align:center;padding:2rem"><h2>Tickets</h2><button class="btn btn-primary" style="align-self:center" type="button" data-action="open-login">Einloggen</button></div>`;return;}
  const act=state.myBookings.filter(b=>b.status!=='cancelled');
  viewEl.innerHTML=`<div class="${na?'':'view-enter'} stack"><h2 style="margin:0">Meine Tickets</h2>
    ${act.map(b=>{const ev=state.events.find(e=>e.id===b.event_id);if(!ev)return'';return `<div class="card pad row between wrap-row"><div><strong>${esc(ev.title)}</strong> <span class="status-pill s-${b.status}">${esc(b.status)}</span><div class="xs muted">${fmtDate(ev.starts_at)} · ${b.seats}x · ${fmtPrice(b.total_cents)} · <code>${esc(b.ticket_code)}</code></div></div><div class="row wrap-row">
      ${b.status==='awaiting_payment'?`<button class="btn btn-acc btn-sm" type="button" data-action="pay-wallet" data-id="${b.id}">${ic('wallet',13)} Mit Guthaben zahlen</button>`:''}
      ${b.status==='confirmed'?`<button class="btn btn-primary btn-sm" type="button" data-action="qr" data-id="${b.id}">${ic('qr',13)} QR</button>`:''}
      <button class="btn btn-danger btn-sm" type="button" data-action="cancel-bk" data-id="${b.id}">Storno</button>
    </div></div>`;}).join('')||'<div class="card pad muted">Keine aktiven Buchungen.</div>'}
  </div>`;
}

function renderSupport(na){
  if(!state.user){viewEl.innerHTML=`<div class="card pad stack" style="text-align:center;padding:2rem"><h2>Support</h2><button class="btn btn-primary" style="align-self:center" type="button" data-action="open-login">Einloggen</button></div>`;return;}
  viewEl.innerHTML=`<div class="${na?'':'view-enter'} stack"><div class="row between"><h2 style="margin:0">Support</h2><button class="btn btn-primary btn-sm" type="button" data-action="new-ticket">${ic('plus',13)} Neues Ticket</button></div>${state.myTickets.map(t=>`<div class="card pad row between"><div><strong>${esc(t.subject)}</strong> <span class="status-pill s-${t.status}">${esc(t.status)}</span></div><button class="btn btn-ghost btn-sm" type="button" data-action="open-ticket" data-id="${t.id}">Öffnen</button></div>`).join('')||'<div class="card pad muted">Keine Tickets.</div>'}</div>`;
}

function renderManage(na){
  if(!canStudio()){state.view='events';return renderEvents();}
  const mine=state.events.filter(e=>isMgr(e));
  viewEl.innerHTML=`<div class="${na?'':'view-enter'} stack"><div class="row between"><h2 style="margin:0">Event-Studio</h2>${hasPerm('create_events')?`<button class="btn btn-acc btn-sm" type="button" data-action="new-event">${ic('plus',13)} Event</button>`:''}</div>${mine.map(ev=>`<div class="card pad row between wrap-row"><div><strong>${esc(ev.title)}</strong> <span class="status-pill s-${ev.status}">${esc(ev.status)}</span><div class="xs muted">${bookedOf(ev.id)}/${ev.capacity} · ${fmtPrice(ev.price_cents)}</div></div><div class="row"><button class="btn btn-primary btn-sm" type="button" data-action="attendees" data-id="${ev.id}">Teilnehmer</button><button class="btn btn-ghost btn-sm" type="button" data-action="edit-event" data-id="${ev.id}">${ic('edit',12)}</button><button class="btn btn-danger btn-sm" type="button" data-action="del-event" data-id="${ev.id}">${ic('trash',12)}</button></div></div>`).join('')||'<div class="card pad muted">Leer</div>'}</div>`;
}

function renderAdmin(na){
  if(!hasAdmin()){state.view='events';return renderEvents();}
  const a=state.admin, pendTu=a.topups.filter(t=>t.status==='pending'), pendMem=a.memReqs.filter(m=>m.status==='pending');
  const users=a.profiles.filter(p=>!state.userQ||`${p.display_name} ${p.role}`.toLowerCase().includes(state.userQ.toLowerCase()));
  viewEl.innerHTML=`<div class="${na?'':'view-enter'} stack">
    <div class="row between wrap-row"><h2 style="margin:0">Admin Command Center</h2>${hasPerm('manage_roles')?`<button class="btn btn-acc btn-sm" type="button" data-action="create-user">${ic('userPlus',13)} User anlegen</button>`:''}</div>
    <div class="tabs">
      ${[['overview','Übersicht'],['users','User & Rechte'],['wallet',`Guthaben (${pendTu.length})`],['members',`Memberships (${pendMem.length})`],['payments',`Zahlungen (${a.payments.length})`],['support',`Support (${a.tickets.filter(t=>t.status!=='closed').length})`],['mod','Wortfilter & Bans'],['roles','Rollen']].map(([k,l])=>`<button class="${state.adminTab===k?'active':''}" type="button" data-action="atab" data-val="${k}">${l}</button>`).join('')}
    </div>
    ${state.adminTab==='overview'?`<div class="grid-kpi"><div class="card pad"><div class="xs muted">Benutzer</div><div class="kpi-val">${a.profiles.length}</div></div><div class="card pad"><div class="xs muted">Events</div><div class="kpi-val">${state.events.length}</div></div><div class="card pad"><div class="xs muted">Strikes/Logs</div><div class="kpi-val">${a.wordLogs.length}</div></div><div class="card pad"><div class="xs muted">Guthaben-Anträge</div><div class="kpi-val">${pendTu.length}</div></div></div>`
    :state.adminTab==='users'?`<div class="card pad stack"><input class="input" id="user-q" placeholder="User suchen..." value="${esc(state.userQ)}"><div class="table-wrap"><table><thead><tr><th>Name</th><th>Rolle</th><th>Guthaben</th><th>Strikes</th><th>Plan</th><th></th></tr></thead><tbody>${users.map(p=>`<tr><td><strong>${esc(p.display_name)}</strong> ${isBannedNow(p)?'<span class="status-pill s-cancelled">Ban</span>':''}</td><td><span class="tag tag-soft">${esc(p.role)}</span></td><td>${fmtEur(p.balance_cents)}</td><td>${p.word_strikes||0}/3</td><td>${esc(p.membership_tier||'free')}</td><td><div class="row"><button class="btn btn-primary btn-sm" type="button" data-action="edit-user" data-id="${p.id}">${ic('sliders',12)}</button>${hasPerm('manage_roles')&&p.id!==state.user.id?`<button class="btn btn-danger btn-sm" type="button" data-action="del-user" data-id="${p.id}">${ic('trash',12)}</button>`:''}</div></td></tr>`).join('')}</tbody></table></div></div>`
    :state.adminTab==='wallet'?`<div class="card pad stack"><h3 style="margin:0">Auflade-Anfragen</h3>${a.topups.map(t=>`<div class="row between wrap-row" style="border-bottom:1px solid var(--line);padding:.45rem 0"><div><strong>${esc(state.pp[t.user_id]?.display_name||t.user_id)}</strong> · <strong>${fmtEur(t.amount_cents)}</strong> <span class="status-pill s-${t.status}">${esc(t.status)}</span><div class="xs muted">${esc(t.note)}</div></div>${t.status==='pending'?`<div class="row"><button class="btn btn-ok btn-sm" type="button" data-action="rev-topup" data-id="${t.id}" data-ok="1">Freigeben</button><button class="btn btn-danger btn-sm" type="button" data-action="rev-topup" data-id="${t.id}" data-ok="0">Ablehnen</button></div>`:''}</div>`).join('')||'<div class="small muted">Keine Anfragen.</div>'}</div>`
    :state.adminTab==='members'?`<div class="stack"><div class="card pad stack"><h3 style="margin:0">Offene Anträge</h3>${a.memReqs.map(m=>`<div class="row between wrap-row" style="border-bottom:1px solid var(--line);padding:.45rem 0"><div><strong>${esc(state.pp[m.user_id]?.display_name||m.user_id)}</strong> → <span class="tag tag-soft">${esc(state.plans.find(x=>x.id===m.plan_id)?.name||'?')}</span> <span class="status-pill s-${m.status}">${esc(m.status)}</span></div>${m.status==='pending'?`<div class="row"><button class="btn btn-ok btn-sm" type="button" data-action="rev-mem" data-id="${m.id}" data-ok="1" data-days="30">30T</button><button class="btn btn-ok btn-sm" type="button" data-action="rev-mem" data-id="${m.id}" data-ok="1" data-days="365">1J</button><button class="btn btn-danger btn-sm" type="button" data-action="rev-mem" data-id="${m.id}" data-ok="0" data-days="0">Nein</button></div>`:''}</div>`).join('')||'<div class="small muted">Leer</div>'}</div><div class="card pad stack"><h3 style="margin:0">Aktive Mitglieder (entfernbar)</h3>${a.profiles.filter(p=>p.membership_tier&&p.membership_tier!=='free').map(p=>`<div class="row between"><span><strong>${esc(p.display_name)}</strong> · <span class="tag tag-acc">${esc(p.membership_tier)}</span></span><button class="btn btn-danger btn-sm" type="button" data-action="revoke-mem" data-id="${p.id}">Membership entfernen</button></div>`).join('')||'<div class="small muted">Keine</div>'}</div></div>`
    :state.adminTab==='payments'?`<div class="card pad stack">${a.payments.map(p=>`<div class="row between wrap-row"><span>${esc(p.event_title)} · ${esc(p.display_name)} · <strong>${fmtEur(p.total_cents)}</strong></span><button class="btn btn-ok btn-sm" type="button" data-action="mark-paid" data-id="${p.id}">Bezahlt</button></div>`).join('')||'<div class="small muted">Keine offenen Zahlungen.</div>'}</div>`
    :state.adminTab==='support'?`<div class="card pad stack">${a.tickets.map(t=>`<div class="row between wrap-row" style="border-bottom:1px solid var(--line);padding:.4rem 0"><div><strong>${esc(t.subject)}</strong> <span class="tag tag-soft">${esc(t.category)}</span> <span class="status-pill s-${t.status}">${esc(t.status)}</span></div><button class="btn btn-primary btn-sm" type="button" data-action="open-ticket" data-id="${t.id}">Chat</button></div>`).join('')||'<div class="small muted">Leer</div>'}</div>`
    :state.adminTab==='mod'?`<div class="stack"><div class="card pad stack"><h3 style="margin:0">Wortfilter (Auto-Ban nach &gt;3 Treffern)</h3><form id="bw-form" class="row" novalidate><input class="input" name="word" placeholder="Wort sperren..."><button class="btn btn-primary btn-sm" type="submit">+</button></form><div class="row wrap-row">${a.words.map(w=>`<span class="tag tag-soft">${esc(w.word)} <button class="link-btn" type="button" data-action="del-bw" data-id="${w.id}">${ic('x',11)}</button></span>`).join('')}</div></div><div class="card pad stack"><h3 style="margin:0">Letzte Verstöße &amp; Auto-Bans</h3>${a.wordLogs.map(l=>`<div class="xs" style="border-bottom:1px solid var(--line);padding:.3rem 0"><strong>${esc(state.pp[l.user_id]?.display_name||l.user_id)}</strong> · Wort: <code>${esc(l.word)}</code> · Strike ${l.strikes_after}/3 ${l.auto_banned?'<span class="status-pill s-cancelled">AUTO-BAN</span>':''}</div>`).join('')||'<div class="small muted">Keine Verstöße.</div>'}</div></div>`
    :`<div class="stack"><div class="row between"><h3>Rollen</h3><button class="btn btn-primary btn-sm" type="button" data-action="new-role">+ Rolle</button></div>${state.roles.map(r=>`<div class="card pad row between"><strong>${esc(r.label)} (Rang ${r.rank})</strong><button class="btn btn-ghost btn-sm" type="button" data-action="edit-role" data-slug="${esc(r.slug)}">Bearbeiten</button></div>`).join('')}</div>`}
  </div>`;
}

function renderProfile(na){
  const dark=document.body.classList.contains('dark');
  if(!state.user){viewEl.innerHTML=`<div class="card pad stack" style="text-align:center;padding:2rem"><h2>Profil</h2><button class="btn btn-primary" style="align-self:center" type="button" data-action="open-login">Einloggen</button><button class="btn btn-ghost btn-sm" style="align-self:center" type="button" data-action="toggle-dark">${ic(dark?'sun':'moon',14)} ${dark?'Light':'Dark'} Mode</button></div>`;return;}
  const p=state.profile||{display_name:state.user.email,balance_cents:0,membership_tier:'free',role:'user'};
  viewEl.innerHTML=`<div class="${na?'':'view-enter'} grid-2">
    <div class="stack">
      <div class="wallet-card stack"><div class="row between"><span class="xs" style="opacity:.75;font-weight:800">EVENTAPP WALLET</span>${ic('wallet',18)}</div><div class="wallet-amt">${fmtEur(p.balance_cents)}</div><form id="topup-form" class="row" novalidate><input class="input" name="amount" placeholder="Betrag EUR (z.B. 25)" style="background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.2)"><button class="btn btn-acc btn-sm" type="submit">Aufladen</button></form><div class="xs" style="opacity:.7">Aufladung wird manuell vom Admin freigegeben.</div></div>
      <div class="card pad stack"><h3 style="margin:0">Letzte Transaktionen</h3>${state.myTx.slice(0,8).map(t=>`<div class="row between small"><span>${esc(t.note)}</span><strong style="color:${t.amount_cents>=0?'var(--ok)':'var(--err)'}">${t.amount_cents>=0?'+':''}${fmtEur(t.amount_cents)}</strong></div>`).join('')||'<div class="xs muted">Noch keine Umsätze.</div>'}</div>
    </div>
    <div class="card pad stack">
      <div class="row"><div class="avatar">${esc((p.display_name||'U')[0].toUpperCase())}</div><div><h2 style="margin:0">${esc(p.display_name)}</h2><div class="xs muted">${esc(state.user.email)}</div><div class="row wrap-row"><span class="tag tag-soft">${esc(p.role)}</span><span class="tag tag-acc">${esc(p.membership_tier||'free')}</span></div></div></div>
      <div class="row wrap-row"><button class="btn btn-acc btn-sm" type="button" data-action="open-plans">${ic('crown',13)} Memberships</button><button class="btn btn-ghost btn-sm" type="button" data-action="toggle-dark">${ic(dark?'sun':'moon',13)} ${dark?'Light':'Dark'}</button></div>
      <form id="profile-form" class="stack" novalidate><input class="input" name="name" value="${esc(p.display_name)}" placeholder="Name"><input class="input" name="handle" value="${esc(p.handle||'')}" placeholder="Handle (ohne @)"><textarea class="input" name="bio" rows="2" placeholder="Bio">${esc(p.bio||'')}</textarea><button class="btn btn-primary" type="submit">Speichern</button></form>
      <div class="row"><button class="btn btn-ghost btn-sm" type="button" data-action="logout">${ic('logout',13)} Logout</button><button class="btn btn-danger btn-sm" type="button" data-action="delete-account">Account löschen</button></div>
    </div>
  </div>`;
}

function render(na){updateChrome();if(renderBanned())return;if(state.view==='events')renderEvents(na);else if(state.view==='community')renderCommunity(na);else if(state.view==='bookings')renderBookings(na);else if(state.view==='support')renderSupport(na);else if(state.view==='manage')renderManage(na);else if(state.view==='admin')renderAdmin(na);else renderProfile(na);}

// MODALS
function openAuthModal(tab='login'){openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">${tab==='login'?'Login':'Registrieren'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><button class="btn btn-google" type="button" data-action="google-login">Mit Google fortfahren</button><div id="auth-err" class="alert alert-err hidden" style="margin:.6rem 0"></div><form id="${tab==='login'?'login-form':'register-form'}" class="stack" style="margin-top:.7rem" novalidate>${tab==='register'?'<input class="input" name="name" placeholder="Name">':''}<input class="input" name="email" type="email" placeholder="E-Mail"><input class="input" name="password" type="password" placeholder="Passwort"><button class="btn btn-primary" type="submit">${tab==='login'?'Einloggen':'Registrieren'}</button></form><div class="row between" style="margin-top:.5rem"><button class="link-btn small" type="button" data-action="auth-tab" data-val="${tab==='login'?'register':'login'}">${tab==='login'?'Konto erstellen':'Zum Login'}</button></div>`);}

function openPlansModal(){
  const cur=state.profile?.membership_tier||'free';
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">Memberships</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div>
    <div class="grid-2">${state.plans.filter(p=>p.is_active).map(pl=>`<div class="plan-card ${pl.highlighted?'hl':''}">
      <div class="row between"><strong style="color:${esc(pl.badge_color)}">${esc(pl.name)}</strong><strong>${fmtPrice(pl.price_cents)}</strong></div>
      <div class="xs muted">${esc(pl.description)} · ${pl.discount_percent?pl.discount_percent+'% Event-Rabatt':''}${pl.wallet_bonus_cents?' · +'+fmtEur(pl.wallet_bonus_cents)+' Bonus':''}</div>
      ${cur===pl.slug?'<span class="status-pill s-approved" style="align-self:flex-start">Aktiv</span>':pl.slug==='free'?'':`<div class="row wrap-row"><button class="btn btn-acc btn-sm" type="button" data-action="buy-mem-wallet" data-id="${pl.id}">Mit Guthaben</button><button class="btn btn-ghost btn-sm" type="button" data-action="req-plan" data-id="${pl.id}">Manuell anfragen</button></div>`}
    </div>`).join('')}</div>`);
}

function openUserProfileModal(uid){
  const u=state.pp[uid];if(!u)return;
  const f=state.myFollows.has(uid);
  const posts=state.posts.filter(p=>p.author_id===uid);
  openModal(`<div class="row between" style="margin-bottom:.75rem"><div class="row"><div class="avatar">${esc((u.display_name||'U')[0].toUpperCase())}</div><div><div class="row"><h3 style="margin:0">${esc(u.display_name)}</h3>${u.is_verified?`<span style="color:var(--acc)">${ic('badge',15)}</span>`:''}</div><div class="xs muted">@${esc(u.handle||'user')} · ${esc(u.active_tier||'free')}</div></div></div><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div>
    <p class="small">${esc(u.bio||'Keine Bio.')}</p>
    ${state.user&&uid!==state.user.id?`<div class="row" style="margin-bottom:.8rem"><button class="btn ${f?'btn-ghost':'btn-acc'} btn-sm" type="button" data-action="follow" data-id="${uid}">${f?'Folge ich':'Folgen'}</button><button class="btn btn-primary btn-sm" type="button" data-action="req-dm" data-id="${uid}">${ic('msg',13)} Nachricht anfragen</button></div>`:''}
    <div class="stack"><strong class="small">Beiträge (${posts.length})</strong>${posts.map(p=>`<div class="post-card"><div class="small" style="white-space:pre-line">${esc(p.body)}</div><div class="xs muted">${fmtDate(p.created_at)}</div></div>`).join('')||'<div class="xs muted">Keine Beiträge.</div>'}</div>`);
}

function openAdminUserModal(uid){
  const p=state.admin.profiles.find(x=>x.id===uid);if(!p)return;
  openModal(`<div class="row between" style="margin-bottom:.7rem"><h3 style="margin:0">${esc(p.display_name)}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div>
    <form id="admin-user-form" data-id="${p.id}" class="stack" novalidate>
      <div class="grid-2"><select name="role">${state.roles.map(r=>`<option value="${r.slug}" ${p.role===r.slug?'selected':''}>${esc(r.label)}</option>`).join('')}</select><input class="input" name="max_events" type="number" value="${p.max_events??10}"></div>
      <div class="row wrap-row">
        <label class="toggle"><input type="checkbox" name="reset_perms"> Einzelrechte leeren</label>
        <label class="toggle"><input type="checkbox" name="is_verified" ${p.is_verified?'checked':''}> Verifiziert</label>
        <label class="toggle"><input type="checkbox" name="is_banned" ${p.is_banned?'checked':''}> Gesperrt</label>
      </div>
      <input class="input" name="ban_reason" placeholder="Sperrgrund" value="${esc(p.ban_reason||'')}">
      <div class="perm-grid">${PERM_DEFS.map(([k,l])=>{const ov=p.permissions?.[k];return `<div class="perm-row"><span>${l}</span><select name="perm_${k}"><option value="inherit" ${ov===undefined?'selected':''}>Standard</option><option value="true" ${ov===true?'selected':''}>Erlaubt</option><option value="false" ${ov===false?'selected':''}>Verweigert</option></select></div>`;}).join('')}</div>
      <div class="row wrap-row">
        <button class="btn btn-primary btn-sm" type="submit">Rechte speichern</button>
        <button class="btn btn-ghost btn-sm" type="button" data-action="adj-bal" data-id="${p.id}">${ic('wallet',13)} Guthaben +/-</button>
        <button class="btn btn-ghost btn-sm" type="button" data-action="reset-strikes" data-id="${p.id}">Strikes reset (${p.word_strikes||0})</button>
        ${p.membership_tier!=='free'?`<button class="btn btn-danger btn-sm" type="button" data-action="revoke-mem" data-id="${p.id}">Membership wegnehmen</button>`:''}
        ${p.id!==state.user.id?`<button class="btn btn-danger btn-sm" type="button" data-action="del-user" data-id="${p.id}">${ic('trash',13)} User löschen</button>`:''}
      </div>
    </form>`);
}

async function refreshDmChat(rid){const box=document.getElementById('dm-box');if(!box)return;const{data}=await supabase.from('dm_messages').select('*').eq('request_id',rid).order('created_at',{ascending:true});box.innerHTML=(data||[]).map(m=>`<div class="chat-msg ${m.sender_id===state.user.id?'staff':''}"><strong class="xs">${esc(state.pp[m.sender_id]?.display_name||'User')}</strong><div class="small">${esc(m.body)}</div></div>`).join('')||'<div class="xs muted">Schreib die erste Nachricht.</div>';box.scrollTop=box.scrollHeight;}
async function openDmModal(rid){state.openDmId=rid;openModal(`<div class="row between" style="margin-bottom:.65rem"><h3 style="margin:0">Direktnachrichten</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><div id="dm-box" class="chat-box" style="margin-bottom:.65rem"></div><form id="dm-form" data-id="${rid}" class="row" novalidate><input class="input" name="body" placeholder="Nachricht..."><button class="btn btn-acc btn-sm" type="submit">${ic('send',14)}</button></form>`);await refreshDmChat(rid);}
async function refreshTicketChat(tid){const box=document.getElementById('sup-msgs');if(!box)return;const{data}=await supabase.from('support_messages').select('*').eq('ticket_id',tid).order('created_at',{ascending:true});box.innerHTML=(data||[]).map(m=>`<div class="chat-msg ${m.is_internal?'internal':m.is_staff?'staff':''}"><strong class="xs">${esc(state.pp[m.sender_id]?.display_name||'User')} ${m.is_staff?'(Support)':''}</strong><div class="small">${esc(m.body)}</div></div>`).join('')||'<div class="xs muted">Leer</div>';box.scrollTop=box.scrollHeight;}
async function openTicketModal(tid){state.openTicketId=tid;const t=state.myTickets.find(x=>x.id===tid)||state.admin.tickets.find(x=>x.id===tid);if(!t)return;openModal(`<div class="row between" style="margin-bottom:.65rem"><h3 style="margin:0">${esc(t.subject)}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><div id="sup-msgs" class="chat-box" style="margin-bottom:.65rem"></div><form id="sup-msg-form" data-id="${tid}" class="row" novalidate><input class="input" name="body" placeholder="Nachricht..."><button class="btn btn-acc btn-sm" type="submit">${ic('send',14)}</button></form>`);await refreshTicketChat(tid);}

async function openDetailModal(evId){
  const ev=state.events.find(e=>e.id===evId);if(!ev)return;
  const lk=ev.is_paywall&&!hasMem(ev.required_membership)&&!isMgr(ev);
  const myB=state.myBookings.find(b=>b.event_id===evId&&b.status!=='cancelled');
  openModal(`<div class="cover ${lk?'locked':''}" style="${coverStyle(ev)};border-radius:14px;height:155px;margin-bottom:.8rem"><div class="row between"><span class="tag">${esc(ev.category)}</span><button class="btn btn-sm" style="background:rgba(255,255,255,.9);color:#111;border-radius:999px;min-height:30px;padding:0 .5rem" type="button" data-close="1">${ic('x',14)}</button></div><h2 style="margin:0">${esc(ev.title)}</h2></div>
    ${lk?`<div class="alert">${ic('lock',15)}<span>Exklusives Mitglieder-Event (${esc(ev.required_membership)}).</span><button class="btn btn-acc btn-sm" type="button" data-action="open-plans">Pläne</button></div>`
    :`<div class="stack"><div class="small muted">${fmtDate(ev.starts_at)} · ${esc(ev.location)}</div><p style="margin:0">${esc(ev.description)}</p>
    ${myB?`<div class="card pad row between wrap-row" style="background:var(--surface-2)"><span><strong>${esc(myB.status)}</strong> · ${fmtPrice(myB.total_cents)}</span>${myB.status==='awaiting_payment'?`<button class="btn btn-acc btn-sm" type="button" data-action="pay-wallet" data-id="${myB.id}">Mit Guthaben zahlen</button>`:''}</div>`
    :`<form id="book-form" class="card pad stack" style="background:var(--surface-2)" novalidate><div class="row between"><strong>${fmtPrice(ev.price_cents)}</strong></div><input class="input" name="seats" type="number" min="1" max="10" value="1">${ev.price_cents>0?`<label class="toggle"><input type="checkbox" name="show_on_board"> <span>Nach Zahlung 20 Sek. auf dem <strong>Live Bought Board</strong> anzeigen</span></label>`:''}<div id="book-err" class="alert alert-err hidden"></div><button class="btn btn-acc" type="button" data-action="book" data-id="${ev.id}">Jetzt buchen / reservieren</button></form>`}</div>`}`);
}

// LISTENERS
document.getElementById('bottomnav').addEventListener('click',e=>{const b=e.target.closest('[data-nav]');if(!b)return;state.view=b.dataset.nav;render();scrollTo({top:0,behavior:'smooth'});});
document.getElementById('btn-auth').addEventListener('click',()=>state.user?(state.view='profile',render()):openAuthModal('login'));
document.getElementById('btn-notif').addEventListener('click',async()=>{if(!state.user)return openAuthModal('login');await supabase.from('notifications').update({is_read:true}).eq('user_id',state.user.id).eq('is_read',false);state.notifications.forEach(n=>n.is_read=true);updateChrome();openModal(`<div class="row between"><h3>Mitteilungen</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><div class="stack" style="margin-top:.6rem">${state.notifications.map(n=>`<div class="card pad"><strong>${esc(n.title)}</strong><div class="xs muted">${esc(n.body)}</div></div>`).join('')||'<div class="xs muted">Leer</div>'}</div>`);});
document.body.addEventListener('input',e=>{
  if(e.target.id==='search-input'){state.q=e.target.value;renderEvents(true);const x=document.getElementById('search-input');if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length);}}
  if(e.target.id==='social-q'){state.socialQ=e.target.value;renderCommunity(true);const x=document.getElementById('social-q');if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length);}}
  if(e.target.id==='user-q'){state.userQ=e.target.value;renderAdmin(true);const x=document.getElementById('user-q');if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length);}}
});

document.body.addEventListener('click',async e=>{
  if(e.target.dataset.close)return closeModal();
  const el=e.target.closest('[data-action]');if(!el)return;
  const a=el.dataset.action,id=el.dataset.id;if(a==='fav')e.stopPropagation();
  try{
    if(a==='go-wallet'){state.view='profile';render();}
    else if(a==='cat'){state.cat=el.dataset.val;renderEvents(true);}
    else if(a==='ctab'){state.commTab=el.dataset.val;renderCommunity(true);}
    else if(a==='atab'){state.adminTab=el.dataset.val;renderAdmin(true);}
    else if(a==='open-login')openAuthModal('login');
    else if(a==='auth-tab')openAuthModal(el.dataset.val);
    else if(a==='google-login')await signInWithGoogle();
    else if(a==='open-plans')openPlansModal();
    else if(a==='detail')await openDetailModal(id);
    else if(a==='view-user')openUserProfileModal(id);
    else if(a==='follow'){if(!state.user)return openAuthModal('login');if(state.myFollows.has(id)){await supabase.from('follows').delete().eq('follower_id',state.user.id).eq('organizer_id',id);state.myFollows.delete(id);}else{await supabase.from('follows').insert({follower_id:state.user.id,organizer_id:id});state.myFollows.add(id);}toast('Follow aktualisiert','ok');render(true);}
    else if(a==='req-dm'){if(!state.user)return openAuthModal('login');const intro=prompt('Kurze Nachricht zur Anfrage:')||'Hallo!';const{error}=await supabase.from('dm_requests').insert({sender_id:state.user.id,recipient_id:id,intro_message:intro,status:'pending'});if(error)throw error;toast('Nachrichtenanfrage gesendet','ok');await loadData(true);}
    else if(a==='ans-dm'){await supabase.from('dm_requests').update({status:el.dataset.st,updated_at:new Date().toISOString()}).eq('id',id);toast('Aktualisiert','ok');await loadData(true);}
    else if(a==='open-dm')await openDmModal(id);
    else if(a==='like-post'){if(!state.user)return openAuthModal('login');const liked=state.allLikes.some(l=>l.post_id===id&&l.user_id===state.user.id);if(liked)await supabase.from('post_likes').delete().eq('post_id',id).eq('user_id',state.user.id);else await supabase.from('post_likes').insert({post_id:id,user_id:state.user.id});await loadData(true);}
    else if(a==='del-post'){await supabase.from('profile_posts').delete().eq('id',id);await loadData(true);}
    else if(a==='fav'){if(!state.user)return openAuthModal('login');if(state.myFavs.has(id)){await supabase.from('favorites').delete().eq('user_id',state.user.id).eq('event_id',id);state.myFavs.delete(id);}else{await supabase.from('favorites').insert({user_id:state.user.id,event_id:id});state.myFavs.add(id);}render(true);}
    else if(a==='book'){if(!state.user)return openAuthModal('login');const f=document.getElementById('book-form'),d=Object.fromEntries(new FormData(f).entries());const{data,error}=await supabase.rpc('book_event_v2',{p_event_id:id,p_seats:Number(d.seats)||1,p_show_on_board:!!f.elements.show_on_board?.checked});if(error)return showErr('book-err',fmtErr(error));toast(data.status==='awaiting_payment'?'Reserviert - jetzt mit Guthaben oder extern bezahlen':'Gebucht','ok');await loadData(true);await openDetailModal(id);}
    else if(a==='pay-wallet'){const{error}=await supabase.rpc('pay_booking_with_wallet',{p_booking_id:id});if(error)throw error;toast('Mit Guthaben bezahlt & Ticket aktiv!','ok');closeModal();await loadData(true);}
    else if(a==='buy-mem-wallet'){const{error}=await supabase.rpc('buy_membership_with_wallet',{p_plan_id:id});if(error)throw error;toast('Membership sofort per Guthaben aktiviert!','ok');closeModal();await loadData(true);}
    else if(a==='req-plan'){if(!state.user)return openAuthModal('login');const note=prompt('Hinweis:')||'';await supabase.from('membership_requests').insert({user_id:state.user.id,plan_id:id,status:'pending',payment_note:note});toast('Antrag gesendet','ok');await loadData(true);}
    else if(a==='rev-mem'){await supabase.rpc('review_membership_request',{p_req_id:id,p_approve:el.dataset.ok==='1',p_days:Number(el.dataset.days),p_admin_note:''});toast('Membership aktualisiert','ok');await loadData(true);}
    else if(a==='revoke-mem'){if(!confirm('Membership wirklich entfernen?'))return;await supabase.rpc('revoke_membership',{p_user_id:id,p_note:'Vom Admin entfernt'});toast('Membership entfernt','ok');closeModal();await loadData(true);}
    else if(a==='rev-topup'){await supabase.rpc('review_topup_request',{p_req_id:id,p_approve:el.dataset.ok==='1'});toast('Aufladung verarbeitet','ok');await loadData(true);}
    else if(a==='adj-bal'){const raw=prompt('Betrag in EUR (z.B. 20 oder -5):');if(!raw)return;const cents=Math.round(parseEuro(raw)*100);await supabase.rpc('admin_adjust_balance',{p_user_id:id,p_delta_cents:cents,p_note:'Admin'});toast('Guthaben angepasst','ok');closeModal();await loadData(true);}
    else if(a==='reset-strikes'){await supabase.rpc('admin_reset_strikes',{p_user_id:id});toast('Strikes zurückgesetzt','ok');closeModal();await loadData(true);}
    else if(a==='del-user'){if(!confirm('User ENDGÜLTIG löschen?'))return;await callServerApi('/admin-delete-user',{method:'POST',body:JSON.stringify({user_id:id})});toast('User gelöscht','ok');closeModal();await loadData(true);}
    else if(a==='create-user')openModal(`<div class="row between"><h3>Neuer User</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><form id="cu-form" class="stack" style="margin-top:.6rem" novalidate><input class="input" name="display_name" placeholder="Name"><input class="input" name="email" type="email" placeholder="E-Mail"><input class="input" name="password" type="password" placeholder="Passwort (min. 8)"><select name="role">${state.roles.map(r=>`<option value="${r.slug}">${esc(r.label)}</option>`).join('')}</select><div id="cu-err" class="alert alert-err hidden"></div><button class="btn btn-acc" type="submit">Erstellen</button></form>`);
    else if(a==='edit-user')openAdminUserModal(id);
    else if(a==='mark-paid'){await supabase.rpc('mark_booking_paid',{p_booking_id:id,p_ref:'ADMIN'});toast('Bezahlt','ok');await loadData(true);}
    else if(a==='cancel-bk'){if(!confirm('Stornieren?'))return;await supabase.rpc('cancel_booking',{p_booking_id:id});await loadData(true);}
    else if(a==='open-ticket')await openTicketModal(id);
    else if(a==='new-ticket')openModal(`<div class="row between"><h3>Neues Ticket</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><form id="ticket-form" class="stack" style="margin-top:.6rem" novalidate><input class="input" name="subject" placeholder="Betreff"><textarea class="input" name="body" rows="3" placeholder="Nachricht..."></textarea><button class="btn btn-acc" type="submit">Senden</button></form>`);
    else if(a==='del-bw'){await supabase.from('blocked_words').delete().eq('id',id);await loadData(true);}
    else if(a==='toggle-dark'){document.body.classList.toggle('dark');localStorage.setItem('ea_dark',document.body.classList.contains('dark')?'1':'0');render(true);}
    else if(a==='logout'){await supabase.auth.signOut();state.view='events';await loadData(true);}
    else if(a==='delete-account'){if(!confirm('Löschen?'))return;await callServerApi('/delete-account',{method:'POST'});await supabase.auth.signOut();await loadData(true);}
    else if(a==='new-event')openModal(`<div class="row between"><h3>Neues Event</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><form id="ev-form" class="stack" style="margin-top:.6rem" novalidate><input class="input" name="title" placeholder="Titel"><input class="input" name="location" placeholder="Ort"><input class="input" name="startsAt" type="datetime-local" value="${new Date(Date.now()+3*86400000-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16)}"><div class="grid-2"><input class="input" name="capacity" type="number" value="50"><input class="input" name="price" placeholder="Preis EUR" value="0"></div><textarea class="input" name="description" rows="2" placeholder="Beschreibung"></textarea><label class="toggle"><input type="checkbox" name="is_paywall"> Paywall</label><button class="btn btn-acc" type="submit">Speichern</button></form>`);
    else if(a==='del-event'){if(!confirm('Löschen?'))return;await supabase.from('events').delete().eq('id',id);await loadData(true);}
  }catch(err){toast(fmtErr(err),'err');}
});

document.body.addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f).entries());
  try{
    if(f.id==='login-form'){const{error}=await supabase.auth.signInWithPassword({email:d.email.trim(),password:d.password});if(error)return showErr('auth-err',fmtErr(error));closeModal();await loadData(true);}
    else if(f.id==='register-form'){const{error}=await supabase.auth.signUp({email:d.email.trim(),password:d.password,options:{data:{display_name:d.name.trim()}}});if(error)return showErr('auth-err',fmtErr(error));closeModal();toast('Registriert','ok');await loadData(true);}
    else if(f.id==='cu-form'){await callServerApi('/admin-create-user',{method:'POST',body:JSON.stringify({display_name:d.display_name,email:d.email,password:d.password,role:d.role})});closeModal();toast('User erstellt','ok');await loadData(true);}
    else if(f.id==='post-form'){
      if(!d.body?.trim())return;
      const{data,error}=await supabase.rpc('safe_post_profile_post',{p_body:d.body,p_visibility:d.visibility||'public'});
      if(error)throw error;
      if(!data.ok){toast(data.message,'err');await loadData(true);return;}
      f.reset();toast('Beitrag gepostet','ok');await loadData(true);
    }
    else if(f.id==='dm-form'){
      if(!d.body?.trim())return;
      const{data,error}=await supabase.rpc('safe_post_dm',{p_request_id:f.dataset.id,p_body:d.body});
      if(error)throw error;if(!data.ok){toast(data.message,'err');await loadData(true);return;}
      f.reset();await refreshDmChat(f.dataset.id);
    }
    else if(f.id==='topup-form'){
      const cents=Math.round(parseEuro(d.amount)*100);if(cents<100)throw new Error('Mindestens 1,00 EUR');
      const{error}=await supabase.from('wallet_topup_requests').insert({user_id:state.user.id,amount_cents:cents,note:'Auflade-Anfrage',status:'pending'});
      if(error)throw error;f.reset();toast('Auflade-Anfrage an Admin gesendet','ok');await loadData(true);
    }
    else if(f.id==='profile-form'){await supabase.from('profiles').update({display_name:d.name.trim(),handle:(d.handle||'').trim().toLowerCase().replace(/[^a-z0-9_]/g,'')||null,bio:d.bio||''}).eq('id',state.user.id);toast('Gespeichert','ok');await loadData(true);}
    else if(f.id==='ev-form'){const{error}=await supabase.from('events').insert({title:d.title.trim(),location:d.location.trim(),starts_at:new Date(d.startsAt).toISOString(),capacity:Number(d.capacity)||50,price_cents:Math.max(0,Math.round(parseEuro(d.price)*100)),description:d.description||'',category:'Community',status:'published',is_paywall:!!f.elements.is_paywall?.checked,created_by:state.user.id});if(error)throw error;closeModal();toast('Event live','ok');await loadData(true);}
    else if(f.id==='bw-form'){if(!d.word?.trim())return;await supabase.from('blocked_words').insert({word:d.word.trim().toLowerCase(),created_by:state.user.id});f.reset();await loadData(true);}
    else if(f.id==='appeal-form'){const{data:tk,error}=await supabase.from('support_tickets').insert({user_id:state.user.id,subject:'Einspruch',category:'appeal',priority:'high',status:'open'}).select().single();if(error)throw error;await supabase.from('support_messages').insert({ticket_id:tk.id,sender_id:state.user.id,body:d.body.trim(),is_staff:false,is_internal:false});toast('Einspruch-Chat gestartet','ok');await loadData(true);}
    else if(f.id==='ticket-form'){const{data:tk,error}=await supabase.from('support_tickets').insert({user_id:state.user.id,subject:d.subject.trim(),category:'general',priority:'normal',status:'open'}).select().single();if(error)throw error;await supabase.from('support_messages').insert({ticket_id:tk.id,sender_id:state.user.id,body:d.body.trim(),is_staff:false,is_internal:false});closeModal();await loadData(true);await openTicketModal(tk.id);}
    else if(f.id==='sup-msg-form'){if(!d.body?.trim())return;const staff=hasPerm('manage_support');const{error}=await supabase.from('support_messages').insert({ticket_id:f.dataset.id,sender_id:state.user.id,body:d.body.trim(),is_staff:staff,is_internal:false});if(error)throw error;f.reset();if(f.dataset.banned==='1')await loadBannedAppealChat(f.dataset.id);else await refreshTicketChat(f.dataset.id);}
    else if(f.id==='admin-user-form'){
      const perms={};if(!f.elements.reset_perms?.checked){PERM_DEFS.forEach(([k])=>{const v=f.elements[`perm_${k}`]?.value;if(v==='true')perms[k]=true;else if(v==='false')perms[k]=false;});}
      const{error}=await supabase.rpc('admin_update_user',{p_user_id:f.dataset.id,p_role:d.role,p_permissions:perms,p_is_banned:!!f.elements.is_banned?.checked,p_banned_until:null,p_ban_reason:d.ban_reason||'',p_muted_until:null,p_is_verified:!!f.elements.is_verified?.checked,p_max_events:Number(d.max_events)||0,p_admin_notes:''});
      if(error)throw error;closeModal();toast('Gespeichert','ok');await loadData(true);
    }
  }catch(err){toast(fmtErr(err),'err');}
});

supabase.auth.onAuthStateChange(ev=>{if(ev==='SIGNED_IN'||ev==='SIGNED_OUT')loadData(true);});
loadData();
