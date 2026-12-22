/* --- V15 Logo-Theme (Midnight Navy + Electric Blue + Magenta + Solar Gold) --- */
:root{
  --bg:#f4f5fb;--surface:#ffffff;--surface-2:#eceefb;--surface-3:#e0e3f7;
  --ink:#0b0e24;--muted:#5c6282;--line:rgba(11,14,36,.1);
  --acc:#434dff;--acc-2:#ec238d;--acc-3:#ffb020;
  --glow:rgba(67,77,255,.26);--glow-pink:rgba(236,35,141,.28);
  --grad-brand:linear-gradient(135deg,#253dff 0%,#8b3dff 42%,#ef238c 76%,#ffb020 100%);
  --grad-cta:linear-gradient(135deg,#3b4dff 0%,#ef238c 68%,#ff9d2e 100%);
  --ok:#0d9468;--warn:#f59e0b;--err:#e11d48;--r:18px;
  --sh1:0 4px 16px rgba(11,14,36,.06);--sh2:0 18px 44px rgba(18,22,68,.16);
}
body.dark{
  --bg:#060816;--surface:#0e1229;--surface-2:#151a38;--surface-3:#1e244c;
  --ink:#f7f8ff;--muted:#9aa2c9;--line:rgba(130,145,255,.16);
  --sh1:0 6px 20px rgba(0,0,0,.45);--sh2:0 22px 54px rgba(0,0,0,.68);
}
body.dark::before{
  content:"";position:fixed;inset:0;pointer-events:none;z-index:-1;
  background:
    radial-gradient(circle at 8% 92%,rgba(37,61,255,.28),transparent 42%),
    radial-gradient(circle at 92% 6%,rgba(239,35,140,.22),transparent 38%),
    radial-gradient(circle at 75% 18%,rgba(255,176,32,.08),transparent 28%);
}
header#topbar{background:rgba(244,245,251,.84);border-bottom:1px solid var(--line)}
body.dark header#topbar{background:rgba(6,8,22,.82)}
.brand{
  background:linear-gradient(135deg,var(--ink) 25%,var(--acc) 70%,var(--acc-2) 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
body.dark .brand{
  background:linear-gradient(135deg,#fff 28%,#8e98ff 65%,#ff6db8 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.logo,.logo-img{box-shadow:0 6px 18px var(--glow),0 0 0 1px rgba(239,35,140,.25)}
.nav-btn.active{background:var(--grad-cta);color:#fff;box-shadow:0 6px 16px var(--glow-pink)}
.btn-acc{background:var(--grad-cta);color:#fff;box-shadow:0 8px 20px var(--glow-pink)}
.btn-acc:hover{filter:brightness(1.07)}
.bento-hero{
  background:
    radial-gradient(circle at 90% 10%,rgba(255,176,32,.35),transparent 35%),
    radial-gradient(circle at 12% 90%,rgba(37,61,255,.65),transparent 48%),
    linear-gradient(135deg,#07091e 0%,#1f256d 55%,#7c1d6f 100%);
  border:1px solid rgba(130,145,255,.28);
}
.bento-hero.hero-ultra{
  border:2px solid #ffb020;
  box-shadow:0 0 0 3px rgba(255,176,32,.2),0 22px 55px rgba(239,35,140,.32);
}
.wallet-card{
  background:
    radial-gradient(circle at 92% 8%,rgba(239,35,140,.42),transparent 42%),
    radial-gradient(circle at 10% 95%,rgba(67,77,255,.45),transparent 46%),
    linear-gradient(135deg,#07091c 0%,#151b4d 60%,#2c1654 100%);
  border:1px solid rgba(139,148,255,.25);
}
.tag-ultra{background:linear-gradient(135deg,#ef238c 0%,#ff9d2e 100%);color:#fff;box-shadow:0 4px 14px rgba(239,35,140,.4)}
.tag-verified{background:linear-gradient(135deg,#3b4dff,#6b72ff);color:#fff}
.event-card:hover{border-color:var(--acc-2);box-shadow:0 16px 38px rgba(67,77,255,.2)}
.event-ultra{border:2px solid #ffb020;box-shadow:0 0 0 3px rgba(255,176,32,.18),0 18px 42px rgba(239,35,140,.28)}
.event-verified{border:1.5px solid #6b72ff;box-shadow:0 10px 26px rgba(67,77,255,.18)}
.admin-spotlight.v-accent{
  background:linear-gradient(135deg,rgba(67,77,255,.1),rgba(239,35,140,.1),rgba(255,176,32,.08));
  border-color:var(--acc-2);
}
.plan-card.ultra-plan{
  border:2px solid #ef238c;
  background:linear-gradient(135deg,rgba(67,77,255,.07),rgba(239,35,140,.09),rgba(255,176,32,.07));
  box-shadow:0 14px 36px rgba(239,35,140,.22);
}
body.ultra-frame .avatar{box-shadow:0 0 0 3px #ffb020,0 0 0 6px #ef238c,0 8px 30px rgba(239,35,140,.5)}
.avatar{background:var(--grad-cta)}
.board-card{
  background:linear-gradient(135deg,#07091e,#1a1f52);
  border:1px solid rgba(239,35,140,.55);
}
.board-timer>span{background:linear-gradient(90deg,#3b4dff,#ef238c,#ffb020)}
.soon-card{
  background:
    radial-gradient(circle at 92% 14%,rgba(255,176,32,.42),transparent 36%),
    radial-gradient(circle at 8% 92%,rgba(37,61,255,.68),transparent 48%),
    linear-gradient(135deg,#07091e 0%,#1f256d 52%,#9e1d6e 100%);
  border:2px solid rgba(239,35,140,.75);
  box-shadow:0 0 0 3px rgba(67,77,255,.22),0 20px 48px rgba(239,35,140,.32);
}
.soon-badge{background:linear-gradient(135deg,#ef238c,#ff9d2e);box-shadow:0 0 18px rgba(239,35,140,.6)}
.soon-progress>span{background:linear-gradient(90deg,#3b4dff,#ef238c,#ffb020)}
```

---

### 2. Komplette `src/main.js` (Stand V15, 1:1 kopieren)

```javascript
import { supabase, signInWithGoogle, callServerApi } from './supabaseClient.js';

const I={
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>',
  ticket:'<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M13 6v12"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M2 20c0-3 3-5 7-5s7 2 7 5"/><circle cx="17" cy="9" r="2.5"/>',
  userPlus:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M19 8v6M16 11h6"/>',
  wallet:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h2M2 10h20"/>',
  bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  star:'<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',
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
  pin:'<path d="M12 17v5"/><path d="M9 10.8V4h6v6.8l2 2.2v2H7v-2z"/>',
  refresh:'<path d="M23 4v6h-6"/><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"/>',
  alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
  badge:'<path d="M12 2 9 5H5v4l-3 3 3 3v4h4l3 3 3-3h4v-4l3-3-3-3V5h-4z"/><polyline points="9 12 11 14 15 10"/>',
  ban:'<circle cx="12" cy="12" r="9"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/>',
  msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  sliders:'<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>',
  life:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
  radio:'<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4"/>',
  poll:'<rect x="3" y="4" width="18" height="4" rx="1"/><rect x="3" y="10" width="12" height="4" rx="1"/><rect x="3" y="16" width="15" height="4" rx="1"/>',
  camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  sparkle:'<path d="M12 2l2.6 6.8L21 12l-6.4 3.2L12 22l-2.6-6.8L3 12l6.4-3.2z"/>',
  newspaper:'<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8M10 10h8M10 14h4"/>',
  briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  wifi:'<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
  info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  award:'<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
};
const ic=(n,s=15,fill='none')=>`<svg class="ico" viewBox="0 0 24 24" width="${s}" height="${s}" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n]||''}</svg>`;
const PERM_DEFS=[['create_events','Events erstellen'],['approve_events','Events freigeben'],['manage_all_events','Alle Events / Ultra'],['feature_events','Highlights'],['moderate_comments','Moderation/Chat'],['checkin_tickets','Check-in'],['confirm_payments','Zahlungen/Guthaben'],['export_data','Export'],['ban_users','User sperren'],['mute_users','Chat einschränken'],['send_announcements','Ankündigungen/News'],['manage_roles','Rollen/User/Handle'],['manage_support','Support-Desk'],['manage_memberships','Memberships'],['manage_paywall','Paywall'],['view_audit_logs','Audit-Logs'],['manage_settings','System'],['manage_polls','Umfragen'],['manage_blacklists','Wortfilter']];
const CATS=['Alle','Ultra','Musik','Tech','Sport','Food','Workshop','Community','Gaming'];
const NEWS_CATS=['Alle','Update','Feature','Event','Wartung','Sicherheit','Community'];
const FORMAT_LABELS={in_person:'Präsenz',online:'Online',hybrid:'Hybrid'};
const PRESETS=[{l:'Standard',url:'',st:'linear-gradient(135deg,#07091e,#3b4dff 55%,#ef238c)'},{l:'Konzert',url:'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=80'},{l:'Tech',url:'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80'},{l:'Food',url:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80'},{l:'Sport',url:'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=80'},{l:'Workshop',url:'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=80'}];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const safeUrl=r=>{const s=String(r??'').trim();return/^https?:\/\//i.test(s)?s.replace(/["'()\r\n]/g,''):'';};
const fmtDate=iso=>{const d=new Date(iso);return Number.isNaN(d.getTime())?'-':d.toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});};
const toLocalInput=iso=>{if(!iso)return'';const d=new Date(iso);if(Number.isNaN(d.getTime()))return'';return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);};
const fmtEur=c=>(Number(c??0)/100).toFixed(2).replace('.',',')+' EUR';
const fmtPrice=c=>Number(c)>0?fmtEur(c):'Kostenlos';
const parseEuro=r=>{const c=String(r??'0').trim().replace(/\s+/g,'').replace(',','.');return c===''?0:Number(c);};
const coverStyle=ev=>{const u=safeUrl(ev?.image_url);return u?`background-image:url('${esc(u)}')`:`background:linear-gradient(135deg,#07091e,#253dff 54%,#ef238c)`;};
const fmtErr=e=>e?.message||String(e||'Fehler');
const dlFile=(n,c,m)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([c],{type:m}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);};
const randCode=(prefix='SAVE')=>`${prefix}-${Math.random().toString(36).slice(2,6).toUpperCase()}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;
const fmtCountdown=iso=>{const diff=new Date(iso).getTime()-Date.now();if(Number.isNaN(diff))return'';if(diff<=0)return'Läuft / vorbei';const mins=Math.floor(diff/60000),hrs=Math.floor(mins/60),days=Math.floor(hrs/24);if(days>=2)return`In ${days} Tagen`;if(hrs>=1)return`In ${hrs} Std. ${mins%60} Min.`;return`In ${Math.max(1,mins)} Min.`;};
const renderAvatar=(u,cls='avatar-sm')=>{const url=safeUrl(u?.avatar_url),raw=String(u?.display_name||'U').trim().charAt(0).toUpperCase(),ini=/^[A-Z0-9ÄÖÜ]$/.test(raw)?raw:'U';return url?`<img class="avatar ${cls}" src="${esc(url)}" alt="Avatar" onerror="this.outerHTML='<div class=\\'avatar ${cls}\\'>${ini}</div>'">`:`<div class="avatar ${cls}">${ini}</div>`;};

const SOON_WINDOW_MS=60*60*1000;
const fmtMMSS=ms=>{const t=Math.max(0,Math.floor(ms/1000)),m=Math.floor(t/60),s=t%60;return`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;};
let soonTimer=null;
function stopSoonTicker(){if(soonTimer){clearInterval(soonTimer);soonTimer=null;}}
function syncSoonCountdowns(){
  const root=document.getElementById('soon-root');
  if(!root||state.view!=='events'){stopSoonTicker();return;}
  const now=Date.now();let alive=0;
  root.querySelectorAll('.soon-card[data-starts]').forEach(card=>{
    const diff=new Date(card.dataset.starts).getTime()-now;
    if(Number.isNaN(diff)||diff<=0||diff>SOON_WINDOW_MS){card.remove();return;}
    alive++;
    const clk=card.querySelector('.soon-clock'),bar=card.querySelector('.soon-progress>span');
    if(clk)clk.textContent=fmtMMSS(diff);
    if(bar)bar.style.width=`${Math.max(0,Math.min(100,(1-diff/SOON_WINDOW_MS)*100)).toFixed(1)}%`;
  });
  if(!alive){root.remove();stopSoonTicker();}
}
function startSoonTicker(){stopSoonTicker();if(document.getElementById('soon-root'))soonTimer=setInterval(syncSoonCountdowns,1000);}
function renderSoonBanner(){
  const now=Date.now();
  const soon=state.events.filter(ev=>{if(ev.status!=='published')return false;const diff=new Date(ev.starts_at).getTime()-now;return diff>0&&diff<=SOON_WINDOW_MS;}).sort((a,b)=>a.starts_at.localeCompare(b.starts_at));
  if(!soon.length)return'';
  return`<section id="soon-root" class="soon-stack" aria-live="polite">${soon.map(ev=>{
    const diff=new Date(ev.starts_at).getTime()-now,pct=Math.max(0,Math.min(100,(1-diff/SOON_WINDOW_MS)*100)).toFixed(1),bg=safeUrl(ev.image_url);
    return`<article class="soon-card ${ev.is_ultra?'is-ultra':''}" data-starts="${esc(ev.starts_at)}" data-action="detail" data-id="${ev.id}"><div class="soon-bg" style="${bg?`background-image:url('${esc(bg)}')`:''}"></div><div class="soon-shimmer" aria-hidden="true"></div><div class="soon-inner"><div class="soon-left"><div class="row wrap-row"><span class="soon-badge"><span class="soon-pulse"></span>${ic('sparkle',11)} STARTET IN KÜRZE</span><span class="soon-meta">${esc(ev.category)} · ${esc(ev.city||ev.location)}</span></div><h3 class="soon-title">${esc(ev.title)}</h3><div class="soon-sub">${ic('clock',12)} Beginn: ${fmtDate(ev.starts_at)}${ev.doors_open_at?` · Einlass: ${fmtDate(ev.doors_open_at)}`:''}</div></div><div class="soon-right"><div class="soon-clock-wrap"><span class="soon-clock-label">BEGINNT IN</span><span class="soon-clock">${fmtMMSS(diff)}</span></div><button class="btn btn-acc btn-sm" type="button" data-action="detail" data-id="${ev.id}">${ic('ticket',13)} Öffnen</button></div></div><div class="soon-progress"><span style="width:${pct}%"></span></div></article>`;
  }).join('')}</section>`;
}

const state={
  view:'events',q:'',cat:'Alle',newsCat:'Alle',commTab:'feed',adminTab:'overview',
  userQ:'',userFilter:'all',repFilter:'open',logQ:'',socialQ:'',orgFilter:'pending',
  user:null,profile:null,roles:[],plans:[],events:[],counts:{},ratings:{},pp:{},
  news:[],newsLikes:[],myOrgApps:[],
  settings:{maintenance_mode:false,bookings_open:true,registration_open:true,cancel_cutoff_hours:4,banner_text:'',payment_instructions:'',global_event_chat_enabled:true,global_dm_enabled:true,global_posts_enabled:true,global_reviews_enabled:true,chat_slow_mode_seconds:0,wallet_transfer_fee_cents:300,organizer_applications_open:true},
  myBookings:[],myFavs:new Set(),myFollows:new Set(),notifications:[],announcements:[],staffRows:[],
  myTickets:[],myMemReqs:[],myTx:[],posts:[],allLikes:[],dms:[],
  admin:{profiles:[],reports:[],logs:[],memReqs:[],payments:[],tickets:[],words:[],wordLogs:[],topups:[],walletCodes:[],orgApps:[]},
  openEventId:null,detailTab:'info',openTicketId:null,openTicketMeta:'',openDmId:null,
  attEventId:null,attRows:[],attQ:'',attStatus:'all',
  rtOn:false,loadSeq:0,saving:false,deepLinkHandled:false,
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
  el.innerHTML=`<div class="row between"><span class="xs" style="color:#ffb020;font-weight:800">${ic('radio',12)} LIVE PURCHASE</span><button class="link-btn" style="color:#9aa2c9" type="button" data-xb="1">${ic('x',13)}</button></div><div class="small" style="margin-top:.3rem"><strong>${esc(e.display_name)}</strong> kaufte <strong>${e.seats}x ${esc(e.tier_name)}</strong> für <strong>${esc(e.event_title)}</strong> (${fmtEur(e.total_cents)})</div><div class="board-timer"><span></span></div>`;
  el.querySelector('[data-xb]').onclick=()=>el.remove();boardRoot.appendChild(el);setTimeout(()=>el.remove(),Math.min(20000,rem));
}

const isBannedNow=(p=state.profile)=>!!(p&&p.is_banned&&(!p.banned_until||new Date(p.banned_until).getTime()>Date.now()));
const roleDef=(s,k)=>s==='owner'||state.roles.find(r=>r.slug===s)?.permissions?.[k]===true;
const hasPerm=(k,p=state.profile)=>{if(!p||isBannedNow(p))return false;if(p.role==='owner')return true;if(p.permissions?.[k]===true)return true;if(p.permissions?.[k]===false)return false;return roleDef(p.role,k);};
const isAdminRole=()=>['owner','admin','co_admin'].includes(state.profile?.role);
const hasAdmin=()=>isAdminRole()||['approve_events','manage_roles','ban_users','mute_users','moderate_comments','view_audit_logs','send_announcements','manage_support','manage_memberships','manage_paywall','manage_settings','manage_blacklists','confirm_payments'].some(k=>hasPerm(k));
const canManageNews=()=>isAdminRole()||hasPerm('send_announcements');
const canManageOrgApps=()=>isAdminRole()||hasPerm('manage_roles');
const canStudio=()=>hasPerm('create_events')||hasPerm('manage_all_events')||state.staffRows.length>0;
const isMgr=ev=>isAdminRole()||hasPerm('manage_all_events')||(state.user&&ev?.created_by===state.user.id)||state.staffRows.some(s=>s.event_id===ev?.id&&s.role==='editor');
const isScan=ev=>isMgr(ev)||state.staffRows.some(s=>s.event_id===ev?.id);
const pRank=s=>state.plans.find(p=>p.slug===(s||'free'))?.rank??0;
const activePlan=()=>{const p=state.profile;if(!p||!p.membership_tier||p.membership_tier==='free')return null;if(p.membership_expires_at&&new Date(p.membership_expires_at).getTime()<=Date.now())return null;return state.plans.find(x=>x.slug===p.membership_tier)||null;};
const hasMem=req=>!req||req==='free'||(state.profile&&(isAdminRole()||((!state.profile.membership_expires_at||new Date(state.profile.membership_expires_at).getTime()>Date.now())&&pRank(state.profile.membership_tier)>=pRank(req))));
const bookedOf=id=>Number(state.counts[id]?.booked_seats||0);
const eventPriority=ev=>ev.is_ultra?3:state.pp[ev.created_by]?.is_verified?2:ev.is_featured?1:0;
const cutoffHrs=()=>Math.max(0,Number(state.settings?.cancel_cutoff_hours??4));
const transferFeeCents=()=>Math.max(0,Number(state.settings?.wallet_transfer_fee_cents??300));
const canUserCancel=ev=>{if(!ev)return false;if(isAdminRole()||isMgr(ev))return true;return(new Date(ev.starts_at).getTime()-cutoffHrs()*3600000)>Date.now();};

function calcBookingQuote(ev,seats,tierName,promoCode){
  let unit=Number(ev.price_cents||0);
  const tiers=Array.isArray(ev.ticket_tiers)?ev.ticket_tiers:[];
  if(tiers.length){const t=tiers.find(x=>String(x.name||'').toLowerCase()===String(tierName||tiers[0].name).toLowerCase());if(t)unit=Math.max(0,Number(t.price_cents||0));}
  const sub=unit*Math.max(1,Number(seats)||1),pl=activePlan();
  const memPct=(ev.allow_membership_discount!==false&&pl)?Math.min(100,Math.max(0,Number(pl.discount_percent||0))):0;
  const memDisc=Math.round(sub*memPct/100);
  let promoPct=0,promoDisc=0;
  if(promoCode&&Array.isArray(ev.promo_codes)){const pc=ev.promo_codes.find(x=>String(x.code||'').toUpperCase()===String(promoCode).trim().toUpperCase());if(pc){promoPct=Math.min(100,Math.max(0,Number(pc.percent||0)));promoDisc=Math.round(Math.max(0,sub-memDisc)*promoPct/100);}}
  return {unit,sub,memPct,memDisc,promoPct,promoDisc,total:Math.max(0,sub-memDisc-promoDisc),planName:pl?.name||''};
}

const viewEl=document.getElementById('view'),modalRoot=document.getElementById('modal-root');
const toast=(m,t='')=>{const el=document.createElement('div');el.className='toast '+t;el.innerHTML=`${ic(t==='err'?'alert':t==='ok'?'check':'bell',14)}<span>${esc(m)}</span>`;document.getElementById('toast-root').appendChild(el);setTimeout(()=>el.remove(),t==='err'?5200:3000);};
const showErr=(id,m)=>{const b=document.getElementById(id);if(b){b.innerHTML=`${ic('alert',14)}<span>${esc(m)}</span>`;b.classList.remove('hidden');}};

let scanStream=null;
function stopScanner(){if(scanStream){scanStream.getTracks().forEach(t=>t.stop());scanStream=null;}}
const closeModal=()=>{stopScanner();modalRoot.innerHTML='';state.openEventId=null;state.openTicketId=null;state.openTicketMeta='';state.openDmId=null;state.attEventId=null;};
const openModal=h=>{modalRoot.innerHTML=`<div class="modal-backdrop" data-close="1"><div class="modal-panel">${h}</div></div>`;};

function drawQR(text,sz=150){let seed=0;for(let i=0;i<text.length;i++)seed=(seed*31+text.charCodeAt(i))>>>0;const n=15,s=10,size=n*s;let r='';const c=(x,y)=>`<rect x="${x*s}" y="${y*s}" width="${3*s}" height="${3*s}" fill="#0b0e24"/><rect x="${(x+.6)*s}" y="${(y+.6)*s}" width="${1.8*s}" height="${1.8*s}" fill="#fff"/><rect x="${(x+1)*s}" y="${(y+1)*s}" width="${s}" height="${s}" fill="#0b0e24"/>`;for(let y=0;y<n;y++)for(let x=0;x<n;x++){if((x<4&&y<4)||(x>n-5&&y<4)||(x<4&&y>n-5))continue;seed=(seed*1664525+1013904223)>>>0;if((seed>>>24)&1)r+=`<rect x="${x*s}" y="${y*s}" width="${s}" height="${s}" fill="#0b0e24"/>`;}return `<svg id="qr-svg" viewBox="0 0 ${size} ${size}" width="${sz}" height="${sz}"><rect width="${size}" height="${size}" fill="#fff"/>${r}${c(0,0)}${c(n-3,0)}${c(0,n-3)}</svg>`;}
async function renderScannableQR(code,targetEl){if(!targetEl)return;try{const mod=await import('https://cdn.jsdelivr.net/npm/qrcode@1.5.4/+esm');const QR=mod.default||mod;targetEl.innerHTML=`<img src="${await QR.toDataURL(code,{width:220,margin:1})}" alt="QR ${esc(code)}" width="180" height="180" style="display:block;border-radius:8px">`;}catch{targetEl.innerHTML=drawQR(code,180);}}
function playBeep(ok=true){try{const ctx=new(window.AudioContext||window.webkitAudioContext)(),o=ctx.createOscillator(),g=ctx.createGain();o.connect(g);g.connect(ctx.destination);o.frequency.value=ok?880:220;g.gain.value=.08;o.start();setTimeout(()=>{o.stop();ctx.close();},ok?120:260);}catch{}}
async function decodeImageFile(file){const mod=await import('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/+esm');const jsQR=mod.default||mod;const bmp=await createImageBitmap(file),c=document.createElement('canvas');c.width=bmp.width;c.height=bmp.height;const ctx=c.getContext('2d');ctx.drawImage(bmp,0,0);const img=ctx.getImageData(0,0,c.width,c.height);return jsQR(img.data,img.width,img.height)?.data||null;}
async function openQRScanner(evId){
  stopScanner();state.attEventId=evId;
  openModal(`<div class="row between" style="margin-bottom:.7rem"><h3 style="margin:0">${ic('camera',17)} Ticket Foto- &amp; Live-Scanner</h3><button class="btn btn-ghost btn-sm" type="button" data-action="close-scan">${ic('x',14)}</button></div><div class="stack"><div style="position:relative;border-radius:14px;overflow:hidden;background:#000;min-height:220px;display:grid;place-items:center"><video id="scan-video" autoplay playsinline muted style="width:100%;max-height:320px;object-fit:cover"></video><div style="position:absolute;inset:18%;border:2px solid #ef238c;border-radius:16px;pointer-events:none;box-shadow:0 0 22px rgba(239,35,140,.45)"></div></div><div id="scan-status" class="small muted" style="text-align:center">Kamera startet oder Foto auswählen...</div><label class="btn btn-acc" style="cursor:pointer">${ic('camera',15)} Foto aufnehmen / QR-Bild wählen<input type="file" id="scan-file" accept="image/*" capture="environment" style="display:none"></label><div id="scan-res" class="alert hidden"></div><button class="btn btn-ghost btn-sm" type="button" data-action="close-scan">Zurück zu Teilnehmern</button></div>`);
  const st=document.getElementById('scan-status'),res=document.getElementById('scan-res');
  const handle=async raw=>{const code=String(raw||'').trim().toUpperCase();if(!code)return;const{data,error}=await supabase.rpc('checkin_ticket',{p_event_id:evId,p_ticket_code:code});if(error){playBeep(false);res.className='alert alert-err';res.textContent=`Fehler (${code}): ${fmtErr(error)}`;toast(fmtErr(error),'err');}else{playBeep(true);res.className='alert';res.style.borderColor='#10b981';res.textContent=`Eingecheckt: ${data.ticket_code}`;toast(`Eingecheckt: ${data.ticket_code}`,'ok');}};
  document.getElementById('scan-file')?.addEventListener('change',async e=>{const f=e.target.files?.[0];if(!f)return;st.textContent='Foto wird analysiert...';try{const found=await decodeImageFile(f);if(!found){playBeep(false);st.textContent='Kein QR-Code erkannt.';return;}st.textContent=`Erkannt: ${found}`;await handle(found);}catch(err){st.textContent='Fehler: '+err.message;}e.target.value='';});
  try{if(!navigator.mediaDevices?.getUserMedia)throw new Error('Keine Kamera');scanStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});const v=document.getElementById('scan-video');if(!v)return stopScanner();v.srcObject=scanStream;st.textContent='Kamera aktiv';const mod=await import('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/+esm');const jsQR=mod.default||mod;const c=document.createElement('canvas'),ctx=c.getContext('2d');let last='',at=0;const tick=async()=>{if(!scanStream||!document.getElementById('scan-video'))return;if(v.readyState===v.HAVE_ENOUGH_DATA){c.width=v.videoWidth;c.height=v.videoHeight;ctx.drawImage(v,0,0,c.width,c.height);const img=ctx.getImageData(0,0,c.width,c.height);const hit=jsQR(img.data,img.width,img.height)?.data;if(hit&&(hit!==last||Date.now()-at>4000)){last=hit;at=Date.now();await handle(hit);}}requestAnimationFrame(tick);};requestAnimationFrame(tick);}catch{st.textContent='Live-Kamera blockiert - nutze Foto-Upload.';}
}

function renderPromoChips(){const box=document.getElementById('promo-chips'),hid=document.getElementById('promo-hidden');if(!box||!hid)return;const list=hid.value.split('\n').map(l=>l.trim()).filter(Boolean);box.innerHTML=list.map(l=>{const[cc,pp]=l.split('|');return `<span class="tag tag-acc">${esc(cc)} (-${esc(pp)}%) <button class="link-btn" type="button" data-action="promo-rm" data-val="${esc(cc)}">${ic('x',11)}</button></span>`;}).join('')||'<span class="xs muted">Noch keine Rabattcodes.</span>';}
function updatePriceBox(evId){const box=document.getElementById('book-quote'),f=document.getElementById('book-form');if(!box||!f)return;const ev=state.events.find(e=>e.id===evId);if(!ev)return;const q=calcBookingQuote(ev,f.elements.seats?.value,f.elements.tier?.value,f.elements.promo?.value);box.innerHTML=`<div class="row between"><span>Zwischensumme</span><span>${fmtPrice(q.sub)}</span></div>${q.memDisc>0?`<div class="row between disc"><span>Membership ${esc(q.planName)} (-${q.memPct}%)</span><span>-${fmtEur(q.memDisc)}</span></div>`:''}${q.promoDisc>0?`<div class="row between disc"><span>Promo-Code (-${q.promoPct}%)</span><span>-${fmtEur(q.promoDisc)}</span></div>`:''}<div class="row between" style="border-top:1px solid var(--line);margin-top:.3rem;padding-top:.3rem"><strong>Gesamt</strong><strong>${fmtPrice(q.total)}</strong></div>`;}
function exportICS(ev){const p=d=>new Date(d).toISOString().replace(/[-:]/g,'').split('.')[0]+'Z',end=ev.ends_at?new Date(ev.ends_at):new Date(new Date(ev.starts_at).getTime()+7200000);dlFile('event.ics',['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT',`DTSTART:${p(ev.starts_at)}`,`DTEND:${p(end)}`,`SUMMARY:${ev.title}`,`LOCATION:${ev.location}`,`DESCRIPTION:${(ev.description||'').replace(/\r?\n/g,' ')}`,'END:VEVENT','END:VCALENDAR'].join('\r\n'),'text/calendar');toast('.ics erstellt','ok');}
async function shareEvent(ev){const url=`${location.origin}${location.pathname}?event=${ev.id}`;if(navigator.share){try{await navigator.share({title:ev.title,url});return;}catch(e){if(e?.name==='AbortError')return;}}try{await navigator.clipboard.writeText(url);toast('Link kopiert','ok');}catch{prompt('Link:',url);}}
async function exportCSV(evId){const{data,error}=await supabase.rpc('get_event_attendees_v2',{p_event_id:evId});if(error)return toast(fmtErr(error),'err');dlFile(`teilnehmer-${evId}.csv`,['Code;Name;Tier;Plaetze;Summe;Status;Pay;CheckIn',...(data||[]).map(b=>`${b.ticket_code};"${(b.display_name||'').replace(/"/g,'""')}";${b.tier_name};${b.seats};${(b.total_cents/100).toFixed(2)};${b.status};${b.payment_status||''};${b.checked_in_at||''}`)].join('\n'),'text/csv');toast('CSV exportiert','ok');}

async function loadBanChat(tid){const box=document.getElementById('ban-chat-box');if(!box||!tid)return;const{data}=await supabase.from('support_messages').select('*').eq('ticket_id',tid).order('created_at',{ascending:true});box.innerHTML=(data||[]).map(m=>`<div class="chat-msg ${m.is_staff?'staff':''}"><div class="row between"><strong class="xs">${m.is_staff?'Support':'Du'}</strong><div class="row"><button class="link-btn" type="button" data-action="report" data-type="support_message" data-id="${m.id}">${ic('flag',11)}</button><span class="xs muted">${fmtDate(m.created_at)}</span></div></div><div class="small">${esc(m.body)}</div></div>`).join('')||'<div class="xs muted">Schreibe dem Team...</div>';box.scrollTop=box.scrollHeight;}
function renderBanned(){
  let ov=document.getElementById('banned-overlay');if(!isBannedNow()){if(ov)ov.remove();return false;}
  const p=state.profile,ap=state.myTickets.find(t=>t.category==='appeal'&&t.status!=='closed');
  if(!ov){ov=document.createElement('div');ov.id='banned-overlay';ov.className='banned-screen';document.body.appendChild(ov);}
  ov.innerHTML=`<div class="banned-card stack"><div style="text-align:center;color:#ef238c">${ic('ban',46)}</div><h1 style="margin:0;text-align:center;font-size:1.4rem">Konto gesperrt</h1><div class="small muted" style="text-align:center">${p.banned_until?`Bis ${fmtDate(p.banned_until)}`:'Dauerhafte Sperre'}</div><div class="alert alert-err"><div><div class="xs">GRUND</div><div>${esc(p.ban_reason||'Verstoß gegen Regeln.')}</div></div></div>${ap?`<div class="stack" style="text-align:left"><div class="row between"><strong class="small">Einspruch-Chat</strong><span class="status-pill s-${ap.status}">${esc(ap.status)}</span></div><div id="ban-chat-box" class="chat-box"></div><form id="sup-msg-form" data-id="${ap.id}" data-banned="1" class="row" novalidate><input class="input" name="body" placeholder="Nachricht..."><button class="btn btn-acc btn-sm" type="submit">${ic('send',14)}</button></form></div>`:`<form id="appeal-form" class="stack" style="text-align:left" novalidate><textarea class="input" name="body" rows="3" placeholder="Einspruch schreiben..."></textarea><button class="btn btn-acc" type="submit">${ic('send',14)} Einspruch-Chat starten</button></form>`}<button class="btn btn-ghost" type="button" data-action="logout">${ic('logout',14)} Logout</button></div>`;
  if(ap)loadBanChat(ap.id);return true;
}

function updateChrome(){
  const pl=activePlan();
  document.body.classList.toggle('pro-frame',!!pl&&pl.slug==='pro');
  document.body.classList.toggle('vip-frame',!!pl&&pl.slug==='vip');
  document.body.classList.toggle('ultra-frame',!!pl&&pl.rank>=30);
  const items=[['events','Events','calendar'],['news','News','newspaper'],['community','Community','users'],['bookings','Tickets','ticket'],['support','Support','life']];
  if(canStudio())items.push(['manage','Studio','plus']);
  if(hasAdmin())items.push(['admin','Admin','shield']);
  items.push(['profile','Profil','user']);
  if(state.view==='admin'&&!hasAdmin())state.view='events';
  if(state.view==='manage'&&!canStudio())state.view='events';
  const ng=document.getElementById('nav-grid');
  ng.style.gridTemplateColumns=window.innerWidth<980?`repeat(${items.length},minmax(56px,1fr))`:'';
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
  const adFree=pl?.perks?.ad_free&&localStorage.getItem('ea_hide_banners')==='1';
  const sysB=state.settings?.maintenance_mode?`<div class="sys-banner critical">Wartungsmodus aktiv</div>`:state.settings?.banner_text?`<div class="sys-banner">${esc(state.settings.banner_text)}</div>`:'';
  document.getElementById('banner-root').innerHTML=adFree?'':sysB+state.announcements.filter(a=>a.is_active).slice(0,1).map(a=>`<div class="sys-banner ${esc(a.level)}">${esc(a.title)}: ${esc(a.body)}</div>`).join('');
}

let rtCh=null,rtTm=null;
const sched=()=>{clearTimeout(rtTm);rtTm=setTimeout(()=>loadData(true),180);};
function initRT(){
  if(rtCh)return;
  rtCh=supabase.channel('ea-v15-live')
    .on('postgres_changes',{event:'INSERT',schema:'public',table:'live_board_entries'},p=>showLiveBoard(p.new))
    .on('postgres_changes',{event:'*',schema:'public',table:'support_messages'},()=>{const ap=state.myTickets.find(t=>t.category==='appeal'&&t.status!=='closed');if(isBannedNow()&&ap)loadBanChat(ap.id);if(state.openTicketId)refreshTicketChat(state.openTicketId);sched();})
    .on('postgres_changes',{event:'*',schema:'public',table:'dm_messages'},()=>{if(state.openDmId)refreshDmChat(state.openDmId);})
    .on('postgres_changes',{event:'*',schema:'public',table:'event_messages'},()=>{if(state.openEventId&&state.detailTab==='chat')refreshEventChat(state.openEventId);})
    .on('postgres_changes',{event:'*',schema:'public',table:'event_polls'},()=>{if(state.openEventId&&state.detailTab==='polls')refreshEventPolls(state.openEventId);})
    .on('postgres_changes',{event:'*',schema:'public',table:'event_poll_votes'},()=>{if(state.openEventId&&state.detailTab==='polls')refreshEventPolls(state.openEventId);})
    .on('postgres_changes',{event:'*',schema:'public',table:'comments'},()=>{if(state.openEventId&&state.detailTab==='reviews')openDetailModal(state.openEventId,true);sched();})
    .on('postgres_changes',{event:'*',schema:'public',table:'app_news'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'app_news_likes'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'organizer_applications'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'event_staff'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'events'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'bookings'},()=>{if(state.attEventId&&!scanStream)openAttendeesModal(state.attEventId,true);sched();})
    .on('postgres_changes',{event:'*',schema:'public',table:'profiles'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'custom_roles'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'favorites'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'follows'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'post_likes'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'profile_posts'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'dm_requests'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'wallet_transactions'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'wallet_topup_requests'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'wallet_codes'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'membership_requests'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'membership_plans'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'blocked_words'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'blocked_word_logs'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'reports'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'announcements'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'app_settings'},sched)
    .on('postgres_changes',{event:'*',schema:'public',table:'support_tickets'},p=>{if(state.openTicketId&&p.new?.id===state.openTicketId){const meta=`${p.new.status}|${p.new.priority}`;if(meta!==state.openTicketMeta){loadData(true).then(()=>openTicketModal(state.openTicketId));return;}}sched();})
    .on('postgres_changes',{event:'*',schema:'public',table:'notifications'},sched)
    .subscribe(st=>{state.rtOn=st==='SUBSCRIBED';updateChrome();});
}

async function loadData(silent=false){
  const seq=++state.loadSeq;
  if(!silent&&!state.events.length)viewEl.innerHTML=`<div class="grid-cards">${'<div class="skeleton"></div>'.repeat(3)}</div>`;
  try{
    const{data:{session}}=await supabase.auth.getSession();if(seq!==state.loadSeq)return;
    const user=session?.user||null;
    const[evR,cntR,ratR,ppR,rlR,mpR,anR,stR,lbR,poR,lkR,nwR,nwlR]=await Promise.all([
      supabase.from('events').select('*').order('starts_at',{ascending:true}),
      supabase.rpc('get_event_counts'),
      supabase.rpc('get_event_ratings'),
      supabase.from('public_profiles').select('*'),
      supabase.from('custom_roles').select('*').order('rank',{ascending:false}),
      supabase.from('membership_plans').select('*').order('rank',{ascending:true}),
      supabase.from('announcements').select('*').order('created_at',{ascending:false}),
      supabase.from('app_settings').select('*').eq('id',1).maybeSingle(),
      supabase.from('live_board_entries').select('*').gt('expires_at',new Date().toISOString()).limit(3),
      supabase.from('profile_posts').select('*').order('created_at',{ascending:false}).limit(60),
      supabase.from('post_likes').select('*'),
      supabase.from('app_news').select('*').order('is_pinned',{ascending:false}).order('created_at',{ascending:false}).then(r=>r.error?{data:[]}:r),
      supabase.from('app_news_likes').select('*').then(r=>r.error?{data:[]}:r),
    ]);
    if(seq!==state.loadSeq)return;
    state.user=user;state.events=evR.data||[];
    state.counts=Object.fromEntries((cntR.data||[]).map(c=>[c.event_id,c]));
    state.ratings=Object.fromEntries((ratR.data||[]).map(r=>[r.event_id,r]));
    state.pp=Object.fromEntries((ppR.data||[]).map(p=>[p.id,p]));
    state.roles=rlR.data||[];state.plans=mpR.data||[];state.announcements=anR.data||[];
    if(stR.data)state.settings={...state.settings,...stR.data};
    state.posts=poR.data||[];state.allLikes=lkR.data||[];state.news=nwR.data||[];state.newsLikes=nwlR.data||[];
    (lbR.data||[]).forEach(showLiveBoard);
    if(user){
      const[pr,bk,fv,fl,nf,stf,tk,mr,tx,dm,moa]=await Promise.all([
        supabase.from('profiles').select('*').eq('id',user.id).maybeSingle(),
        supabase.from('bookings').select('*').eq('user_id',user.id).order('created_at',{ascending:false}),
        supabase.from('favorites').select('event_id').eq('user_id',user.id),
        supabase.from('follows').select('organizer_id').eq('follower_id',user.id),
        supabase.from('notifications').select('*').eq('user_id',user.id).order('created_at',{ascending:false}),
        supabase.from('event_staff').select('*').eq('user_id',user.id),
        supabase.from('support_tickets').select('*').eq('user_id',user.id).order('updated_at',{ascending:false}),
        supabase.from('membership_requests').select('*').eq('user_id',user.id).order('created_at',{ascending:false}),
        supabase.from('wallet_transactions').select('*').eq('user_id',user.id).order('created_at',{ascending:false}).limit(40),
        supabase.from('dm_requests').select('*').or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`).order('updated_at',{ascending:false}),
        supabase.from('organizer_applications').select('*').eq('user_id',user.id).order('created_at',{ascending:false}).then(r=>r.error?{data:[]}:r),
      ]);
      if(seq!==state.loadSeq)return;
      state.profile=pr.data||null;state.myBookings=bk.data||[];
      state.myFavs=new Set((fv.data||[]).map(f=>f.event_id));
      state.myFollows=new Set((fl.data||[]).map(f=>f.organizer_id));
      state.notifications=nf.data||[];state.staffRows=stf.data||[];
      state.myTickets=tk.data||[];state.myMemReqs=mr.data||[];state.myTx=tx.data||[];state.dms=dm.data||[];state.myOrgApps=moa.data||[];
      if(hasAdmin()){
        const[ap,rp,al,amr,apy,atk,abw,awl,atu,awc,aoa]=await Promise.all([
          hasPerm('manage_roles')||hasPerm('ban_users')||hasPerm('mute_users')||hasPerm('manage_memberships')||hasPerm('confirm_payments')||isAdminRole()?supabase.from('profiles').select('*').order('created_at',{ascending:false}):{data:[]},
          hasPerm('moderate_comments')||isAdminRole()?supabase.rpc('get_admin_reports_v2').then(res=>res.error?supabase.from('reports').select('*').order('created_at',{ascending:false}):res):{data:[]},
          hasPerm('view_audit_logs')||isAdminRole()?supabase.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(100):{data:[]},
          hasPerm('manage_memberships')||isAdminRole()?supabase.from('membership_requests').select('*').order('created_at',{ascending:false}):{data:[]},
          hasPerm('confirm_payments')||hasPerm('manage_all_events')||isAdminRole()?supabase.rpc('get_all_pending_payments'):{data:[]},
          hasPerm('manage_support')||isAdminRole()?supabase.from('support_tickets').select('*').order('updated_at',{ascending:false}):{data:[]},
          hasPerm('manage_blacklists')||hasPerm('moderate_comments')||isAdminRole()?supabase.from('blocked_words').select('*').order('created_at',{ascending:false}):{data:[]},
          hasPerm('manage_blacklists')||hasPerm('ban_users')||isAdminRole()?supabase.from('blocked_word_logs').select('*').order('created_at',{ascending:false}).limit(60):{data:[]},
          hasPerm('confirm_payments')||hasPerm('manage_roles')||isAdminRole()?supabase.from('wallet_topup_requests').select('*').order('created_at',{ascending:false}):{data:[]},
          hasPerm('confirm_payments')||hasPerm('manage_roles')||isAdminRole()?supabase.from('wallet_codes').select('*').order('created_at',{ascending:false}):{data:[]},
          canManageOrgApps()?supabase.from('organizer_applications').select('*').order('created_at',{ascending:false}).then(r=>r.error?{data:[]}:r):{data:[]},
        ]);
        if(seq!==state.loadSeq)return;
        state.admin={profiles:ap.data||[],reports:rp.data||[],logs:al.data||[],memReqs:amr.data||[],payments:apy.data||[],tickets:atk.data||[],words:abw.data||[],wordLogs:awl.data||[],topups:atu.data||[],walletCodes:awc.data||[],orgApps:aoa.data||[]};
      }
    }else{state.profile=null;state.myBookings=[];state.myFavs=new Set();state.myFollows=new Set();state.dms=[];state.myOrgApps=[];}
    initRT();
  }catch(e){if(!silent)toast(fmtErr(e),'err');}
  finally{
    if(seq===state.loadSeq){
      updateChrome();if(renderBanned())return;
      if(!silent||!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))render(true);
      if(!state.deepLinkHandled&&state.events.length){const ep=new URLSearchParams(location.search).get('event');if(ep){state.deepLinkHandled=true;if(state.events.some(e=>e.id===ep))openDetailModal(ep);}}
    }
  }
}

function renderEvents(na){
  let list=state.events.filter(e=>e.status==='published'||isScan(e)||hasPerm('approve_events'));
  if(state.cat==='Ultra')list=list.filter(e=>e.is_ultra);
  else if(state.cat!=='Alle')list=list.filter(e=>e.category===state.cat);
  if(state.q.trim()){const q=state.q.toLowerCase();list=list.filter(e=>`${e.title||''} ${e.location||''} ${e.city||''} ${e.description||''}`.toLowerCase().includes(q));}
  list.sort((a,b)=>(eventPriority(b)-eventPriority(a))||a.starts_at.localeCompare(b.starts_at));
  const feat=list.find(e=>e.is_ultra&&e.status==='published')||list.find(e=>e.is_featured&&e.status==='published')||list.find(e=>e.status==='published');
  const pl=activePlan(),pinnedNews=state.news.find(n=>n.is_published&&n.is_pinned);
  viewEl.innerHTML=`<div class="${na?'':'view-enter'}">
    ${renderSoonBanner()}
    ${pinnedNews?`<div class="admin-spotlight v-accent row between wrap-row" style="margin-bottom:.9rem;cursor:pointer" data-action="go-news"><div><div class="row wrap-row"><span class="tag tag-acc">${ic('newspaper',10)} NEWS</span>${pinnedNews.version_tag?`<span class="version-pill">${esc(pinnedNews.version_tag)}</span>`:''}<span class="xs muted">${esc(pinnedNews.category)}</span></div><strong style="display:block;margin-top:.2rem">${esc(pinnedNews.title)}</strong><div class="small muted">${esc(pinnedNews.summary||pinnedNews.body.slice(0,110))}</div></div><button class="btn btn-primary btn-sm" type="button" data-action="go-news">Lesen</button></div>`:''}
    ${feat?`<div class="bento-hero ${feat.is_ultra?'hero-ultra':''}" style="${safeUrl(feat.image_url)?`background-image:url('${esc(safeUrl(feat.image_url))}')`:''}"><span class="tag ${feat.is_ultra?'tag-ultra':''}" style="align-self:flex-start;margin-bottom:.5rem">${ic(feat.is_ultra?'sparkle':'crown',11)} ${feat.is_ultra?'ULTRA EVENT SPOTLIGHT':'HIGHLIGHT'}</span><h2>${esc(feat.title)}</h2><div class="small" style="opacity:.92;margin-bottom:.8rem">${fmtDate(feat.starts_at)} · ${esc(feat.city||feat.location)} · ${fmtPrice(feat.price_cents)}${pl&&pl.discount_percent?` (mit ${esc(pl.name)} -${pl.discount_percent}%)`:''}</div><div class="row wrap-row"><button class="btn btn-acc btn-sm" type="button" data-action="detail" data-id="${feat.id}">${ic('ticket',14)} Öffnen</button><button class="btn btn-ghost btn-sm" style="background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.24)" type="button" data-action="open-plans">${ic('crown',14)} Memberships</button>${state.user&&!canStudio()&&state.settings.organizer_applications_open!==false?`<button class="btn btn-ghost btn-sm" style="background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.24)" type="button" data-action="open-org-apply">${ic('briefcase',14)} Veranstalter werden</button>`:''}</div></div>`:''}
    <div class="stack" style="margin-bottom:1rem"><input class="input" id="search-input" placeholder="Events durchsuchen..." value="${esc(state.q)}"><div class="chip-row">${CATS.map(c=>`<button class="chip ${state.cat===c?'active':''}" type="button" data-action="cat" data-val="${c}">${c==='Ultra'?ic('sparkle',12)+' ':''}${c}</button>`).join('')}</div></div>
    <div class="grid-cards">${list.map(ev=>{
      const lk=ev.is_paywall&&!hasMem(ev.required_membership)&&!isMgr(ev),booked=bookedOf(ev.id),cap=Math.max(1,Number(ev.capacity)||1),free=Math.max(0,cap-booked),pct=Math.min(100,Math.round(booked/cap*100)),rt=state.ratings[ev.id],org=state.pp[ev.created_by],cls=ev.is_ultra?'event-ultra':org?.is_verified?'event-verified':'';
      return `<article class="card event-card ${cls}" data-action="detail" data-id="${ev.id}"><div class="cover ${lk?'locked':''}" style="${coverStyle(ev)}"><div class="row between"><div class="date-pill"><span>${new Date(ev.starts_at).toLocaleString('de-DE',{month:'short'})}</span>${new Date(ev.starts_at).getDate()}</div><button class="btn btn-sm" style="background:rgba(255,255,255,.92);color:${state.myFavs.has(ev.id)?'#ef238c':'#0b0e24'};border-radius:999px;min-height:32px;padding:0 .55rem" type="button" data-action="fav" data-id="${ev.id}">${ic('heart',14,state.myFavs.has(ev.id)?'currentColor':'none')}</button></div><div class="row wrap-row">${ev.is_ultra?`<span class="tag tag-ultra">${ic('sparkle',10)} ULTRA</span>`:org?.is_verified?`<span class="tag tag-verified">${ic('badge',10)} Verifiziert</span>`:''}<span class="tag">${esc(ev.category)}</span>${ev.event_format&&ev.event_format!=='in_person'?`<span class="tag tag-acc">${ic('globe',10)} ${FORMAT_LABELS[ev.event_format]||esc(ev.event_format)}</span>`:''}${ev.min_age>0?`<span class="tag">${ev.min_age}+</span>`:''}${ev.status!=='published'?`<span class="status-pill s-${ev.status}">${esc(ev.status)}</span>`:''}${ev.is_paywall?`<span class="tag tag-lock">${ic('lock',10)} ${esc(ev.required_membership)}</span>`:''}</div></div><div class="pad stack" style="gap:.35rem;flex:1"><div class="row between xs muted"><span>${fmtDate(ev.starts_at)}</span><span>${esc(fmtCountdown(ev.starts_at))}</span></div><strong style="font-size:1rem">${esc(ev.title)}</strong><div class="small muted">${esc(org?.display_name||'Host')} ${org?.is_verified?`<span style="color:var(--acc)">${ic('badge',12)}</span>`:''} · ${esc(ev.city||ev.location)} ${rt?`· ${ic('star',11,'#ffb020')} ${rt.avg_rating}`:''}</div><div class="capacity-bar ${pct>=100?'full':pct>=80?'warn':''}"><span style="width:${pct}%"></span></div><div class="row between small" style="margin-top:auto;padding-top:.25rem"><strong>${fmtPrice(ev.price_cents)}${ev.price_cents>0&&pl&&pl.discount_percent?` <span class="xs" style="color:var(--ok)">(-${pl.discount_percent}%)</span>`:''}</strong><span class="muted">${lk?'Paywall':free>0?free+' frei':'Warteliste'}</span></div></div></article>`;
    }).join('')||'<div class="card pad muted">Keine Events.</div>'}</div>
  </div>`;
  startSoonTicker();
}

function renderNews(na){
  const list=state.news.filter(n=>n.is_published||canManageNews()).filter(n=>state.newsCat==='Alle'||n.category===state.newsCat);
  viewEl.innerHTML=`<div class="${na?'':'view-enter'} stack">
    <div class="row between wrap-row"><div><h2 style="margin:0">News &amp; Updates</h2><div class="xs muted">Offizielle Ankündigungen, Changelogs und neue Funktionen</div></div>${canManageNews()?`<button class="btn btn-acc btn-sm" type="button" data-action="new-news">${ic('plus',13)} News posten</button>`:''}</div>
    <div class="chip-row">${NEWS_CATS.map(c=>`<button class="chip ${state.newsCat===c?'active':''}" type="button" data-action="ncat" data-val="${c}">${c}</button>`).join('')}</div>
    <div class="grid-cards">${list.map(n=>{
      const author=state.pp[n.author_id],likes=state.newsLikes.filter(l=>l.news_id===n.id),lk=state.user&&likes.some(l=>l.user_id===state.user.id),u=safeUrl(n.image_url);
      return `<article class="news-card ${n.is_pinned?'pinned':''}">${u?`<div class="news-cover" style="background-image:url('${esc(u)}')"><div class="row wrap-row">${n.is_pinned?`<span class="tag tag-acc">${ic('pin',10)} Angepinnt</span>`:''}<span class="tag">${esc(n.category)}</span>${n.version_tag?`<span class="tag">${esc(n.version_tag)}</span>`:''}</div></div>`:''}<div class="pad stack" style="gap:.4rem;flex:1"><div class="row between wrap-row"><div class="row wrap-row">${!u&&n.is_pinned?`<span class="tag tag-acc">${ic('pin',10)} Angepinnt</span>`:''}${!u?`<span class="tag tag-soft">${esc(n.category)}</span>`:''}${!u&&n.version_tag?`<span class="version-pill">${esc(n.version_tag)}</span>`:''}${!n.is_published?'<span class="status-pill s-draft">Entwurf</span>':''}</div><span class="xs muted">${fmtDate(n.created_at)}</span></div><strong style="font-size:1.05rem">${esc(n.title)}</strong><div class="small muted" style="white-space:pre-line">${esc(n.summary||n.body.slice(0,160))}${!n.summary&&n.body.length>160?'...':''}</div><div class="row between wrap-row" style="margin-top:auto;padding-top:.45rem"><div class="row"><button class="btn btn-primary btn-sm" type="button" data-action="view-news" data-id="${n.id}">Lesen</button><button class="btn btn-ghost btn-sm" type="button" data-action="like-news" data-id="${n.id}" style="${lk?'color:#ef238c':''}">${ic('heart',13,lk?'currentColor':'none')} ${likes.length}</button></div><div class="row"><span class="xs muted">${esc(author?.display_name||'Team')}</span>${canManageNews()?`<button class="btn btn-ghost btn-sm" type="button" data-action="edit-news" data-id="${n.id}">${ic('edit',12)}</button><button class="btn btn-danger btn-sm" type="button" data-action="del-news" data-id="${n.id}">${ic('trash',12)}</button>`:''}</div></div></div></article>`;
    }).join('')||'<div class="card pad muted">Noch keine News veröffentlicht.</div>'}</div>
  </div>`;
}

function renderCommunity(na){
  const q=state.socialQ.toLowerCase(),users=Object.values(state.pp).filter(p=>!q||`${p.display_name||''} ${p.handle||''}`.toLowerCase().includes(q));
  const feed=state.commTab==='following'?state.posts.filter(p=>state.myFollows.has(p.author_id)||p.author_id===state.user?.id):state.posts;
  const inc=state.dms.filter(d=>d.recipient_id===state.user?.id&&d.status==='pending');
  viewEl.innerHTML=`<div class="${na?'':'view-enter'} stack">
    <div class="row between wrap-row"><h2 style="margin:0">Community</h2><div class="tabs"><button class="${state.commTab==='feed'?'active':''}" type="button" data-action="ctab" data-val="feed">Feed</button><button class="${state.commTab==='following'?'active':''}" type="button" data-action="ctab" data-val="following">Folge ich</button><button class="${state.commTab==='users'?'active':''}" type="button" data-action="ctab" data-val="users">User suchen</button><button class="${state.commTab==='dms'?'active':''}" type="button" data-action="ctab" data-val="dms">Nachrichten (${inc.length})</button></div></div>
    ${state.commTab==='users'?`<div class="stack"><input class="input" id="social-q" placeholder="User oder @handle suchen..." value="${esc(state.socialQ)}"><div class="grid-cards">${users.map(u=>{const f=state.myFollows.has(u.id);return `<div class="card pad row between wrap-row"><div class="row" style="cursor:pointer" data-action="view-user" data-id="${u.id}">${renderAvatar(u,'avatar-sm')}<div><strong>${esc(u.display_name)}</strong> ${u.is_verified?`<span style="color:var(--acc)">${ic('badge',12)}</span>`:''}<div class="xs muted">@${esc(u.handle||'user')} · ${u.follower_count||0} Follower · ${esc(u.active_tier||'free')}</div></div></div>${state.user&&u.id!==state.user.id?`<div class="row"><button class="btn ${f?'btn-ghost':'btn-acc'} btn-sm" type="button" data-action="follow" data-id="${u.id}">${f?'Folge ich':'Folgen'}</button><button class="btn btn-ghost btn-sm" type="button" data-action="req-dm" data-id="${u.id}">${ic('msg',13)}</button></div>`:''}</div>`;}).join('')}</div></div>`
    :state.commTab==='dms'?`<div class="stack">${state.user?state.dms.map(d=>{const o=state.pp[d.sender_id===state.user.id?d.recipient_id:d.sender_id],i=d.recipient_id===state.user.id&&d.status==='pending';return `<div class="card pad row between wrap-row"><div class="row">${renderAvatar(o,'avatar-sm')}<div><strong>${esc(o?.display_name||'User')}</strong> <span class="status-pill s-${d.status}">${esc(d.status)}</span><div class="xs muted">${esc(d.intro_message||'Direktnachricht')}</div></div></div><div class="row">${i?`<button class="btn btn-ok btn-sm" type="button" data-action="ans-dm" data-id="${d.id}" data-st="accepted">Annehmen</button><button class="btn btn-danger btn-sm" type="button" data-action="ans-dm" data-id="${d.id}" data-st="rejected">Ablehnen</button>`:d.status==='accepted'?`<button class="btn btn-primary btn-sm" type="button" data-action="open-dm" data-id="${d.id}">${ic('msg',13)} Chat</button>`:''}</div></div>`;}).join('')||'<div class="card pad muted">Keine DMs.</div>':'<div class="card pad muted">Bitte einloggen.</div>'}</div>`
    :`<div class="stack">${state.user?`<form id="post-form" class="card pad stack" novalidate><textarea class="input" name="body" rows="2" placeholder="Textbeitrag posten..."></textarea><div class="row between"><select name="visibility" style="width:160px"><option value="public">Öffentlich</option><option value="followers_only">Nur Follower</option></select><button class="btn btn-acc btn-sm" type="submit">${ic('send',13)} Posten</button></div></form>`:''}${feed.map(p=>{const a=state.pp[p.author_id],likes=state.allLikes.filter(l=>l.post_id===p.id),lk=state.user&&likes.some(l=>l.user_id===state.user.id);return `<div class="post-card"><div class="row between"><div class="row" style="cursor:pointer" data-action="view-user" data-id="${p.author_id}">${renderAvatar(a,'avatar-sm')}<div><strong>${esc(a?.display_name||'User')}</strong> ${a?.is_verified?`<span style="color:var(--acc)">${ic('badge',12)}</span>`:''}<div class="xs muted">${fmtDate(p.created_at)}</div></div></div><div class="row"><button class="link-btn" type="button" data-action="report" data-type="post" data-id="${p.id}">${ic('flag',12)}</button>${state.user&&(p.author_id===state.user.id||hasPerm('moderate_comments'))?`<button class="link-btn" type="button" data-action="del-post" data-id="${p.id}">${ic('trash',13)}</button>`:''}</div></div><div style="white-space:pre-line">${esc(p.body)}</div><div class="row"><button class="btn btn-ghost btn-sm" type="button" data-action="like-post" data-id="${p.id}" style="${lk?'color:#ef238c':''}">${ic('heart',13,lk?'currentColor':'none')} ${likes.length}</button></div></div>`;}).join('')||'<div class="card pad muted">Noch keine Beiträge.</div>'}</div>`}
  </div>`;
}

function renderBookings(na){
  if(!state.user){viewEl.innerHTML=`<div class="card pad stack" style="text-align:center;padding:2rem"><h2>Tickets</h2><button class="btn btn-primary" style="align-self:center" type="button" data-action="open-login">Einloggen</button></div>`;return;}
  const act=state.myBookings.filter(b=>b.status!=='cancelled'),hrs=cutoffHrs();
  viewEl.innerHTML=`<div class="${na?'':'view-enter'} stack"><div class="row between wrap-row"><h2 style="margin:0">Meine Tickets</h2><span class="xs muted">Storno bis ${hrs} Std. vor Start (danach nur Host/Admin)</span></div>${act.map(b=>{const ev=state.events.find(e=>e.id===b.event_id);if(!ev)return'';const allowCancel=canUserCancel(ev);return `<div class="card pad row between wrap-row"><div><strong>${esc(ev.title)}</strong> <span class="status-pill s-${b.status}">${esc(b.status)}</span><div class="xs muted">${fmtDate(ev.starts_at)} · ${b.seats}x ${esc(b.tier_name||'Standard')} · ${fmtPrice(b.total_cents)}${b.discount_cents>0?` (gespart: ${fmtEur(b.discount_cents)})`:''} · <code>${esc(b.ticket_code)}</code></div></div><div class="row wrap-row">${b.status==='awaiting_payment'?`<button class="btn btn-acc btn-sm" type="button" data-action="pay-wallet" data-id="${b.id}">${ic('wallet',13)} Mit Guthaben zahlen</button>`:''}${b.status==='confirmed'?`<button class="btn btn-primary btn-sm" type="button" data-action="qr" data-id="${b.id}">${ic('qr',13)} QR</button>`:''}<button class="btn btn-ghost btn-sm" type="button" data-action="detail" data-id="${ev.id}">Details</button><button class="btn btn-ghost btn-sm" type="button" data-action="ics" data-id="${ev.id}">.ics</button>${allowCancel?`<button class="btn btn-danger btn-sm" type="button" data-action="cancel-bk" data-id="${b.id}">Storno</button>`:`<span class="status-pill s-draft">${ic('lock',10)} &lt;${hrs}h gesperrt</span>`}</div></div>`;}).join('')||'<div class="card pad muted">Keine aktiven Buchungen.</div>'}</div>`;
}

function renderSupport(na){
  if(!state.user){viewEl.innerHTML=`<div class="card pad stack" style="text-align:center;padding:2rem"><h2>Support</h2><button class="btn btn-primary" style="align-self:center" type="button" data-action="open-login">Einloggen</button></div>`;return;}
  const pl=activePlan();
  viewEl.innerHTML=`<div class="${na?'':'view-enter'} stack"><div class="row between wrap-row"><h2 style="margin:0">Support ${pl?.priority_support?`<span class="tag tag-ultra">${ic('sparkle',11)} PRIORITY</span>`:''}</h2><button class="btn btn-primary btn-sm" type="button" data-action="new-ticket">${ic('plus',13)} Neues Ticket</button></div>${pl?.priority_support?`<div class="alert">${ic('crown',14)}<span>Dein <strong>${esc(pl.name)}</strong>-Membership ist aktiv – Tickets erhalten automatisch <strong>${pl.rank>=20?'URGENT':'HIGH'}</strong>-Priorität!</span></div>`:''}${state.myTickets.map(t=>`<div class="card pad row between wrap-row"><div><strong>${esc(t.subject)}</strong> <span class="status-pill s-${t.status}">${esc(t.status)}</span> <span class="tag tag-soft">${esc(t.priority)}</span></div><button class="btn btn-ghost btn-sm" type="button" data-action="open-ticket" data-id="${t.id}">Öffnen</button></div>`).join('')||'<div class="card pad muted">Keine Tickets.</div>'}</div>`;
}

function renderManage(na){
  if(!canStudio()){state.view='events';return renderEvents();}
  const mine=state.events.filter(e=>isScan(e)).sort((a,b)=>eventPriority(b)-eventPriority(a));
  viewEl.innerHTML=`<div class="${na?'':'view-enter'} stack"><div class="row between wrap-row"><h2 style="margin:0">Event-Studio</h2>${hasPerm('create_events')||isAdminRole()?`<button class="btn btn-acc btn-sm" type="button" data-action="new-event">${ic('plus',13)} Neues Event</button>`:''}</div>${!hasPerm('approve_events')&&!hasPerm('manage_all_events')&&!isAdminRole()?`<div class="alert">${ic('alert',14)}<span>Neue Events brauchen eine Erstfreigabe durch Mod/Admin. <strong>Veröffentlichte Events kannst du danach direkt weiter bearbeiten!</strong></span></div>`:''}${mine.map(ev=>`<div class="card pad stack ${ev.is_ultra?'event-ultra':''}"><div class="row between wrap-row"><div><div class="row wrap-row">${ev.is_ultra?`<span class="tag tag-ultra">${ic('sparkle',10)} ULTRA</span>`:''}<strong>${esc(ev.title)}</strong> <span class="status-pill s-${ev.status}">${ev.status==='pending_review'?'Wartet auf Freigabe':esc(ev.status)}</span> ${ev.event_format&&ev.event_format!=='in_person'?`<span class="tag tag-acc">${FORMAT_LABELS[ev.event_format]||esc(ev.event_format)}</span>`:''} ${ev.is_paywall?`<span class="tag tag-lock">${ic('lock',10)} ${esc(ev.required_membership)}</span>`:''}</div><div class="xs muted">${fmtDate(ev.starts_at)} · ${bookedOf(ev.id)}/${ev.capacity} Plätze · ${fmtPrice(ev.price_cents)}${ev.host_edit_count?` · ${ev.host_edit_count}x bearb.`:''}</div></div></div><div class="row wrap-row"><button class="btn btn-primary btn-sm" type="button" data-action="attendees" data-id="${ev.id}">${ic('users',13)} Teilnehmer &amp; Check-in</button><button class="btn btn-acc btn-sm" type="button" data-action="scan-qr" data-id="${ev.id}">${ic('camera',13)} QR-Scan</button>${isMgr(ev)?`<button class="btn btn-ghost btn-sm" type="button" data-action="edit-event" data-id="${ev.id}">${ic('edit',12)} Bearbeiten</button><button class="btn btn-ghost btn-sm" type="button" data-action="staff" data-id="${ev.id}">${ic('shield',12)} Team</button><button class="btn btn-ghost btn-sm" type="button" data-action="broadcast" data-id="${ev.id}">${ic('megaphone',12)} Broadcast</button><button class="btn btn-ghost btn-sm" type="button" data-action="dup-event" data-id="${ev.id}">${ic('copy',12)} Kopie</button><button class="btn btn-ghost btn-sm" type="button" data-action="csv" data-id="${ev.id}">${ic('download',12)} CSV</button>${isAdminRole()||isMgr(ev)?`<button class="btn btn-danger btn-sm" type="button" data-action="cancel-all-ev" data-id="${ev.id}">Alle stornieren</button>`:''}<button class="btn btn-danger btn-sm" type="button" data-action="del-event" data-id="${ev.id}">${ic('trash',12)}</button>`:''}</div></div>`).join('')||'<div class="card pad muted">Noch keine Events.</div>'}</div>`;
}

function renderAdmin(na){
  if(!hasAdmin()){state.view='events';return renderEvents();}
  const a=state.admin,pendTu=a.topups.filter(t=>t.status==='pending'),pendMem=a.memReqs.filter(m=>m.status==='pending'),pendEvs=state.events.filter(e=>e.status==='pending_review'),openReps=a.reports.filter(r=>r.status==='open'),pendOrg=(a.orgApps||[]).filter(o=>o.status==='pending'),totalWallet=a.profiles.reduce((s,p)=>s+Number(p.balance_cents||0),0);
  let users=a.profiles.filter(p=>!state.userQ||`${p.display_name||''} ${p.role||''} ${p.handle||''}`.toLowerCase().includes(state.userQ.toLowerCase()));
  if(state.userFilter==='banned')users=users.filter(p=>isBannedNow(p));
  else if(state.userFilter==='verified')users=users.filter(p=>p.is_verified);
  else if(state.userFilter==='staff')users=users.filter(p=>['owner','admin','co_admin','moderator'].includes(p.role));
  else if(state.userFilter==='member')users=users.filter(p=>p.membership_tier&&p.membership_tier!=='free');
  else if(state.userFilter==='strikes')users=users.filter(p=>(p.word_strikes||0)>0);
  const reps=state.repFilter==='all'?a.reports:a.reports.filter(r=>r.status===state.repFilter);
  const orgApps=state.orgFilter==='all'?(a.orgApps||[]):(a.orgApps||[]).filter(o=>o.status===state.orgFilter);
  const logs=a.logs.filter(l=>!state.logQ||`${l.action} ${l.target_type} ${l.target_id||''}`.toLowerCase().includes(state.logQ.toLowerCase()));
  const prioOrder={urgent:3,high:2,normal:1,low:0};
  const tickets=[...a.tickets].sort((x,y)=>(x.status==='closed'?1:0)-(y.status==='closed'?1:0)||(prioOrder[y.priority]||0)-(prioOrder[x.priority]||0));
  const orgOpen=state.settings.organizer_applications_open!==false;
  viewEl.innerHTML=`<div class="${na?'':'view-enter'} stack">
    <div class="row between wrap-row"><h2 style="margin:0">Admin Command Center</h2>${hasPerm('manage_roles')||isAdminRole()?`<button class="btn btn-acc btn-sm" type="button" data-action="create-user">${ic('userPlus',13)} User anlegen</button>`:''}</div>
    <div class="tabs">${[['overview','Übersicht'],['news',`News (${state.news.length})`],['organizers',`Bewerbungen (${pendOrg.length})`],['reports',`Meldungen (${openReps.length})`],['approvals',`Freigaben (${pendEvs.length})`],['events','Alle Events'],['users','User & Rechte'],['wallet',`Guthaben (${pendTu.length})`],['members',`Memberships (${pendMem.length})`],['payments',`Zahlungen (${a.payments.length})`],['support',`Support (${a.tickets.filter(t=>t.status!=='closed').length})`],['mod','Chat & Filter'],['announce','Ankündigungen'],['roles','Rollen'],['system','System'],['logs','Audit-Log']].map(([k,l])=>`<button class="${state.adminTab===k?'active':''}" type="button" data-action="atab" data-val="${k}">${l}</button>`).join('')}</div>
    ${state.adminTab==='overview'?`<div class="grid-kpi"><div class="card pad"><div class="xs muted">Benutzer</div><div class="kpi-val">${a.profiles.length}</div></div><div class="card pad"><div class="xs muted">Verifiziert / Gesperrt</div><div class="kpi-val">${a.profiles.filter(p=>p.is_verified).length} / ${a.profiles.filter(p=>isBannedNow(p)).length}</div></div><div class="card pad"><div class="xs muted">Events / Ultra</div><div class="kpi-val">${state.events.length} / ${state.events.filter(e=>e.is_ultra).length}</div></div><div class="card pad"><div class="xs muted">Offene Bewerbungen</div><div class="kpi-val">${pendOrg.length}</div></div><div class="card pad"><div class="xs muted">Offene Meldungen</div><div class="kpi-val">${openReps.length}</div></div><div class="card pad"><div class="xs muted">News &amp; Updates</div><div class="kpi-val">${state.news.length}</div></div><div class="card pad"><div class="xs muted">Guthaben gesamt</div><div class="kpi-val">${fmtEur(totalWallet)}</div></div><div class="card pad"><div class="xs muted">Word-Strikes</div><div class="kpi-val">${a.wordLogs.length}</div></div></div>`
    :state.adminTab==='news'?`<div class="card pad stack"><div class="row between wrap-row"><h3 style="margin:0">News &amp; Updates (${state.news.length})</h3>${canManageNews()?`<button class="btn btn-acc btn-sm" type="button" data-action="new-news">${ic('plus',13)} Neue News</button>`:''}</div>${state.news.map(n=>`<div class="card pad row between wrap-row" style="background:var(--surface-2)"><div style="flex:1;min-width:200px"><div class="row wrap-row">${n.is_pinned?`<span class="tag tag-acc">${ic('pin',10)} Pin</span>`:''}<span class="tag tag-soft">${esc(n.category)}</span>${n.version_tag?`<span class="version-pill">${esc(n.version_tag)}</span>`:''}<span class="status-pill s-${n.is_published?'published':'draft'}">${n.is_published?'Live':'Entwurf'}</span><span class="xs muted">${fmtDate(n.created_at)}</span></div><strong style="display:block;margin-top:.25rem">${esc(n.title)}</strong><div class="xs muted">${esc(n.summary||n.body.slice(0,120))}</div></div><div class="row wrap-row"><button class="btn btn-ghost btn-sm" type="button" data-action="tog-news-pin" data-id="${n.id}" data-on="${!!n.is_pinned}">${n.is_pinned?'Entpinnen':'Pinnen'}</button><button class="btn btn-ghost btn-sm" type="button" data-action="tog-news-pub" data-id="${n.id}" data-on="${!!n.is_published}">${n.is_published?'Verbergen':'Live'}</button><button class="btn btn-ghost btn-sm" type="button" data-action="edit-news" data-id="${n.id}">${ic('edit',12)}</button><button class="btn btn-danger btn-sm" type="button" data-action="del-news" data-id="${n.id}">${ic('trash',12)}</button></div></div>`).join('')||'<div class="small muted">Noch keine News erstellt.</div>'}</div>`
    :state.adminTab==='organizers'?`<div class="card pad stack"><div class="row between wrap-row"><div><h3 style="margin:0">Organizer-Bewerbungen (${orgApps.length})</h3><div class="xs muted">Bewerbungsmenü: <strong>${orgOpen?'AKTIV':'DEAKTIVIERT'}</strong></div></div><button class="btn ${orgOpen?'btn-danger':'btn-ok'} btn-sm" type="button" data-action="tog-org-open" data-on="${orgOpen}">${orgOpen?'Bewerbungsmenü deaktivieren':'Bewerbungsmenü aktivieren'}</button></div><div class="chip-row">${[['pending','Offen'],['approved','Angenommen'],['rejected','Abgelehnt'],['all','Alle']].map(([k,l])=>`<button class="chip ${state.orgFilter===k?'active':''}" type="button" data-action="orgf" data-val="${k}">${l}</button>`).join('')}</div>${orgApps.map(o=>{const app=state.pp[o.user_id];return `<div class="org-app-card"><div class="row between wrap-row"><div class="row" style="cursor:pointer" data-action="view-user" data-id="${o.user_id}">${renderAvatar(app,'avatar-sm')}<div><strong>${esc(o.brand_name)}</strong> <span class="status-pill s-${o.status}">${o.status==='pending'?'Offen':o.status==='approved'?'Angenommen':'Abgelehnt'}</span><div class="xs muted">Bewerber: ${esc(app?.display_name||o.user_id)} · ${esc(o.preferred_category)} · ${fmtDate(o.created_at)}</div></div></div>${o.status==='pending'?`<div class="row wrap-row"><button class="btn btn-ok btn-sm" type="button" data-action="open-org-review" data-id="${o.id}" data-ok="1">${ic('check',12)} Annehmen</button><button class="btn btn-danger btn-sm" type="button" data-action="open-org-review" data-id="${o.id}" data-ok="0">${ic('x',12)} Ablehnen</button></div>`:''}</div><div class="small"><strong>Konzept:</strong> ${esc(o.event_concept)}</div>${o.experience?`<div class="xs muted"><strong>Erfahrung:</strong> ${esc(o.experience)}</div>`:''}${o.website_or_social?`<div class="xs muted"><strong>Link:</strong> ${safeUrl(o.website_or_social)?`<a href="${esc(safeUrl(o.website_or_social))}" target="_blank" rel="noopener noreferrer" style="color:var(--acc)">${esc(safeUrl(o.website_or_social))}</a>`:esc(o.website_or_social)}</div>`:''}${o.admin_comment?`<div class="org-comment-box ${o.status}"><strong>Admin-Kommentar:</strong> ${esc(o.admin_comment)}</div>`:''}</div>`;}).join('')||'<div class="small muted">Keine Bewerbungen.</div>'}</div>`
    :state.adminTab==='reports'?`<div class="card pad stack"><div class="row between wrap-row"><h3 style="margin:0">Meldungen (${reps.length})</h3><div class="chip-row">${[['open','Offen'],['resolved','Erledigt'],['dismissed','Verworfen'],['all','Alle']].map(([k,l])=>`<button class="chip ${state.repFilter===k?'active':''}" type="button" data-action="repf" data-val="${k}">${l}</button>`).join('')}</div></div>${reps.map(r=>`<div class="card pad stack" style="background:var(--surface-2)"><div class="row between wrap-row"><div class="row wrap-row"><span class="status-pill s-${r.status}">${esc(r.status)}</span><span class="tag tag-soft">${esc(r.target_type)}</span><span class="xs muted">von <strong>${esc(r.reporter_name||state.pp[r.reporter_id]?.display_name||'User')}</strong> · ${fmtDate(r.created_at)}</span></div><div class="row wrap-row">${r.target_type==='event'?`<button class="btn btn-ghost btn-sm" type="button" data-action="detail" data-id="${esc(r.target_id)}">Event</button>`:''}${r.target_author_id?`<button class="btn btn-ghost btn-sm" type="button" data-action="edit-user" data-id="${r.target_author_id}">${ic('sliders',12)} Autor</button>`:''}${['comment','event','post','event_message','dm','support_message'].includes(r.target_type)&&r.status==='open'&&r.target_exists!==false?`<button class="btn btn-danger btn-sm" type="button" data-action="del-rep-target" data-id="${r.id}" data-type="${esc(r.target_type)}" data-tid="${esc(r.target_id)}">${ic('trash',12)} Löschen</button>`:''}${r.status==='open'?`<button class="btn btn-ok btn-sm" type="button" data-action="res-rep" data-id="${r.id}" data-st="resolved">Erledigt</button><button class="btn btn-ghost btn-sm" type="button" data-action="res-rep" data-id="${r.id}" data-st="dismissed">Verwerfen</button>`:''}</div></div><div class="small" style="padding:.45rem .65rem;border-radius:8px;background:var(--surface);border:1px solid var(--line)"><strong>Meldegrund:</strong> <span style="color:var(--err);font-weight:700">${esc(r.reason)}</span></div><div style="padding:.65rem .85rem;border-radius:10px;background:var(--surface);border-left:3.5px solid var(--err);box-shadow:var(--sh1)"><div class="row between wrap-row" style="margin-bottom:.3rem"><strong class="xs" style="text-transform:uppercase;letter-spacing:.04em;color:var(--err)">${ic('alert',11)} Gemeldeter Inhalt: ${esc(r.target_title||r.target_type)}</strong>${r.target_author_name?`<span class="xs muted">Verfasser: <strong>${esc(r.target_author_name)}</strong> ${r.target_extra?`(${esc(r.target_extra)})`:''}</span>`:''}</div><div class="small" style="white-space:pre-line;line-height:1.45">${esc(r.target_body||r.target_snapshot||'(Inhalt nicht verfügbar)')}</div></div><div class="xs muted">Ziel-ID: <code>${esc(r.target_id)}</code></div></div>`).join('')||'<div class="small muted">Keine Meldungen.</div>'}</div>`
    :state.adminTab==='approvals'?`<div class="card pad stack"><h3 style="margin:0">Event-Freigaben (${pendEvs.length})</h3>${pendEvs.map(ev=>`<div class="card pad row between wrap-row" style="background:var(--surface-2)"><div><strong>${esc(ev.title)}</strong><div class="xs muted">${esc(state.pp[ev.created_by]?.display_name||ev.created_by)} · ${fmtDate(ev.starts_at)} · ${fmtPrice(ev.price_cents)}</div></div><div class="row"><button class="btn btn-ok btn-sm" type="button" data-action="rev-ev" data-id="${ev.id}" data-ok="1">Freigeben</button><button class="btn btn-danger btn-sm" type="button" data-action="rev-ev" data-id="${ev.id}" data-ok="0">Ablehnen</button></div></div>`).join('')||'<div class="small muted">Keine offenen Freigaben.</div>'}</div>`
    :state.adminTab==='events'?`<div class="card pad stack"><div class="row between wrap-row"><h3 style="margin:0">Alle Events (${state.events.length})</h3><button class="btn btn-acc btn-sm" type="button" data-action="new-event">${ic('plus',13)} Neues Event</button></div><div class="table-wrap"><table><thead><tr><th>Event</th><th>Host</th><th>Status</th><th>Plätze</th><th>Aktionen</th></tr></thead><tbody>${[...state.events].sort((x,y)=>eventPriority(y)-eventPriority(x)).map(ev=>`<tr><td><strong>${esc(ev.title)}</strong> ${ev.is_ultra?'<span class="tag tag-ultra">ULTRA</span>':''} ${ev.is_featured?'<span class="tag tag-soft">HL</span>':''}<div class="xs muted">${fmtDate(ev.starts_at)}</div></td><td class="xs">${esc(state.pp[ev.created_by]?.display_name||'-')}</td><td><span class="status-pill s-${ev.status}">${esc(ev.status)}</span></td><td class="xs">${bookedOf(ev.id)}/${ev.capacity}</td><td><div class="row wrap-row">${isAdminRole()?`<button class="btn ${ev.is_ultra?'btn-acc':'btn-ghost'} btn-sm" type="button" data-action="tog-ultra" data-id="${ev.id}" data-on="${!!ev.is_ultra}">Ultra</button>`:''}<button class="btn ${ev.is_featured?'btn-primary':'btn-ghost'} btn-sm" type="button" data-action="tog-feat" data-id="${ev.id}" data-on="${!!ev.is_featured}">HL</button><button class="btn btn-ghost btn-sm" type="button" data-action="edit-event" data-id="${ev.id}">${ic('edit',12)}</button><button class="btn btn-ghost btn-sm" type="button" data-action="attendees" data-id="${ev.id}">${ic('users',12)}</button><button class="btn btn-danger btn-sm" type="button" data-action="del-event" data-id="${ev.id}">${ic('trash',12)}</button></div></td></tr>`).join('')}</tbody></table></div></div>`
    :state.adminTab==='users'?`<div class="card pad stack"><input class="input" id="user-q" placeholder="User oder @handle suchen..." value="${esc(state.userQ)}"><div class="chip-row">${[['all','Alle'],['banned','Gesperrt'],['verified','Verifiziert'],['staff','Team'],['member','Membership'],['strikes','Strikes']].map(([k,l])=>`<button class="chip ${state.userFilter===k?'active':''}" type="button" data-action="uf" data-val="${k}">${l}</button>`).join('')}</div><div class="table-wrap"><table><thead><tr><th>Name / Handle</th><th>Rolle</th><th>Guthaben</th><th>Strikes</th><th>Plan</th><th></th></tr></thead><tbody>${users.map(p=>`<tr><td><strong>${esc(p.display_name)}</strong> ${p.is_verified?`<span style="color:var(--acc)">${ic('badge',12)}</span>`:''} ${isBannedNow(p)?'<span class="status-pill s-cancelled">Ban</span>':''}<div class="xs muted">@${esc(p.handle||'-')}</div></td><td><span class="tag tag-soft">${esc(p.role)}</span></td><td>${fmtEur(p.balance_cents)}</td><td>${p.word_strikes||0}/3</td><td>${esc(p.membership_tier||'free')}</td><td><div class="row"><button class="btn btn-primary btn-sm" type="button" data-action="edit-user" data-id="${p.id}">${ic('sliders',12)}</button>${hasPerm('manage_roles')&&p.id!==state.user.id?`<button class="btn btn-danger btn-sm" type="button" data-action="del-user" data-id="${p.id}">${ic('trash',12)}</button>`:''}</div></td></tr>`).join('')}</tbody></table></div></div>`
    :state.adminTab==='wallet'?`<div class="stack"><div class="card pad"><div class="xs muted">Guthaben gesamt</div><div class="kpi-val">${fmtEur(totalWallet)}</div></div><form id="wc-form" class="card pad stack" novalidate><h3 style="margin:0">Guthaben-Code erstellen</h3><div class="grid-2"><div class="row"><input class="input" name="code" id="wc-code-inp" placeholder="Code (leer = zufällig)" style="text-transform:uppercase"><button class="btn btn-ghost btn-sm" type="button" data-action="wc-rand">Zufall</button></div><input class="input" name="amount" placeholder="Betrag EUR"></div><div class="grid-2"><input class="input" name="max_uses" type="number" min="1" value="1"><input class="input" name="note" placeholder="Notiz"></div><button class="btn btn-acc btn-sm" type="submit">Erstellen</button></form><div class="card pad stack"><h3 style="margin:0">Guthaben-Codes (${(a.walletCodes||[]).length})</h3>${(a.walletCodes||[]).map(c=>`<div class="row between wrap-row" style="border-bottom:1px solid var(--line);padding:.4rem 0"><div><code><strong>${esc(c.code)}</strong></code> · ${fmtEur(c.amount_cents)} · ${c.uses_count}/${c.max_uses}</div><div class="row"><button class="btn btn-ghost btn-sm" type="button" data-action="copy-wc" data-code="${esc(c.code)}">${ic('copy',12)}</button><button class="btn btn-ghost btn-sm" type="button" data-action="tog-wc" data-id="${c.id}" data-on="${c.is_active}">${c.is_active?'Aus':'An'}</button><button class="btn btn-danger btn-sm" type="button" data-action="del-wc" data-id="${c.id}">${ic('trash',12)}</button></div></div>`).join('')||'<div class="small muted">Keine Codes.</div>'}</div><div class="card pad stack"><h3 style="margin:0">Auflade-Anfragen</h3>${a.topups.map(t=>`<div class="row between wrap-row" style="border-bottom:1px solid var(--line);padding:.4rem 0"><div><strong>${esc(state.pp[t.user_id]?.display_name||t.user_id)}</strong> · ${fmtEur(t.amount_cents)} <span class="status-pill s-${t.status}">${esc(t.status)}</span></div>${t.status==='pending'?`<div class="row"><button class="btn btn-ok btn-sm" type="button" data-action="rev-topup" data-id="${t.id}" data-ok="1">OK</button><button class="btn btn-danger btn-sm" type="button" data-action="rev-topup" data-id="${t.id}" data-ok="0">Nein</button></div>`:''}</div>`).join('')||'<div class="small muted">Leer</div>'}</div></div>`
    :state.adminTab==='members'?`<div class="stack"><div class="card pad stack"><h3 style="margin:0">Membership-Pläne</h3>${state.plans.map(pl=>`<div class="row between wrap-row" style="border-bottom:1px solid var(--line);padding:.4rem 0"><div><strong>${esc(pl.name)}</strong> · ${fmtPrice(pl.price_cents)} · -${pl.discount_percent||0}% · ${(pl.perk_list||[]).length} Vorteile</div><button class="btn btn-ghost btn-sm" type="button" data-action="edit-plan" data-id="${pl.id}">${ic('edit',12)} Bearbeiten</button></div>`).join('')}</div><div class="card pad stack"><h3 style="margin:0">Offene Anträge</h3>${a.memReqs.map(m=>`<div class="row between wrap-row" style="border-bottom:1px solid var(--line);padding:.4rem 0"><div><strong>${esc(state.pp[m.user_id]?.display_name||m.user_id)}</strong> → <span class="tag tag-soft">${esc(state.plans.find(x=>x.id===m.plan_id)?.name||'?')}</span> <span class="status-pill s-${m.status}">${esc(m.status)}</span></div>${m.status==='pending'?`<div class="row"><button class="btn btn-ok btn-sm" type="button" data-action="rev-mem" data-id="${m.id}" data-ok="1" data-days="30">30T</button><button class="btn btn-ok btn-sm" type="button" data-action="rev-mem" data-id="${m.id}" data-ok="1" data-days="365">1J</button><button class="btn btn-danger btn-sm" type="button" data-action="rev-mem" data-id="${m.id}" data-ok="0" data-days="0">Nein</button></div>`:''}</div>`).join('')||'<div class="small muted">Leer</div>'}</div><div class="card pad stack"><h3 style="margin:0">Aktive Mitglieder</h3>${a.profiles.filter(p=>p.membership_tier&&p.membership_tier!=='free').map(p=>`<div class="row between"><span><strong>${esc(p.display_name)}</strong> · <span class="tag tag-acc">${esc(p.membership_tier)}</span></span><button class="btn btn-danger btn-sm" type="button" data-action="revoke-mem" data-id="${p.id}">Entfernen</button></div>`).join('')||'<div class="small muted">Keine</div>'}</div></div>`
    :state.adminTab==='payments'?`<div class="card pad stack">${a.payments.map(p=>`<div class="row between wrap-row"><span>${esc(p.event_title)} · ${esc(p.display_name)} · <strong>${fmtEur(p.total_cents)}</strong></span><button class="btn btn-ok btn-sm" type="button" data-action="mark-paid" data-id="${p.id}">Bezahlt</button></div>`).join('')||'<div class="small muted">Keine offenen Zahlungen.</div>'}</div>`
    :state.adminTab==='support'?`<div class="card pad stack"><div class="xs muted">Sortiert nach Priorität (Urgent/VIP zuerst)</div>${tickets.map(t=>`<div class="row between wrap-row" style="border-bottom:1px solid var(--line);padding:.45rem 0"><div><strong>${esc(t.subject)}</strong> ${t.priority==='urgent'||t.priority==='high'?`<span class="tag tag-ultra">${esc(t.priority.toUpperCase())}</span>`:`<span class="tag tag-soft">${esc(t.priority)}</span>`} <span class="status-pill s-${t.status}">${esc(t.status)}</span></div><button class="btn btn-primary btn-sm" type="button" data-action="open-ticket" data-id="${t.id}">Öffnen</button></div>`).join('')||'<div class="small muted">Leer</div>'}</div>`
    :state.adminTab==='mod'?`<div class="stack"><form id="chat-ctrl-form" class="card pad stack" novalidate><h3 style="margin:0">Globale Chat-Steuerung</h3><div class="grid-2"><label class="toggle"><input type="checkbox" name="global_event_chat_enabled" ${state.settings.global_event_chat_enabled!==false?'checked':''}> Event-Chat</label><label class="toggle"><input type="checkbox" name="global_dm_enabled" ${state.settings.global_dm_enabled!==false?'checked':''}> DMs</label><label class="toggle"><input type="checkbox" name="global_posts_enabled" ${state.settings.global_posts_enabled!==false?'checked':''}> Beiträge</label><label class="toggle"><input type="checkbox" name="global_reviews_enabled" ${state.settings.global_reviews_enabled!==false?'checked':''}> Reviews</label></div><select name="chat_slow_mode_seconds">${[0,10,30,60,300].map(s=>`<option value="${s}" ${Number(state.settings.chat_slow_mode_seconds||0)===s?'selected':''}>Slow-Mode: ${s===0?'Aus':s>=60?(s/60)+' Min.':s+' Sek.'}</option>`).join('')}</select><button class="btn btn-acc btn-sm" type="submit">Speichern</button></form><div class="card pad stack"><h3 style="margin:0">Wortfilter (Auto-Ban &gt;3x)</h3><form id="bw-form" class="row" novalidate><input class="input" name="word" placeholder="Wort sperren..."><button class="btn btn-primary btn-sm" type="submit">+</button></form><div class="row wrap-row">${a.words.map(w=>`<span class="tag tag-soft">${esc(w.word)} <button class="link-btn" type="button" data-action="del-bw" data-id="${w.id}">${ic('x',11)}</button></span>`).join('')}</div></div><div class="card pad stack"><h3 style="margin:0">Verstöße</h3>${a.wordLogs.map(l=>`<div class="xs"><strong>${esc(state.pp[l.user_id]?.display_name||l.user_id)}</strong> · <code>${esc(l.word)}</code> · ${l.strikes_after}/3 ${l.auto_banned?'<span class="status-pill s-cancelled">AUTO-BAN</span>':''}</div>`).join('')||'<div class="small muted">Keine.</div>'}</div></div>`
    :state.adminTab==='announce'?`<div class="stack"><form id="ann-form" class="card pad stack" novalidate><h3 style="margin:0">Neue Ankündigung</h3><input class="input" name="title" placeholder="Titel"><textarea class="input" name="body" rows="2" placeholder="Nachricht..."></textarea><div class="row"><select name="level" style="width:140px"><option value="info">Info</option><option value="warn">Warnung</option><option value="critical">Kritisch</option></select><button class="btn btn-acc btn-sm" type="submit">Veröffentlichen</button></div></form><div class="card pad stack">${state.announcements.map(x=>`<div class="row between wrap-row" style="border-bottom:1px solid var(--line);padding:.4rem 0"><div><strong>${esc(x.title)}</strong> <span class="status-pill s-${x.is_active?'published':'draft'}">${x.is_active?'Aktiv':'Aus'}</span><div class="xs muted">${esc(x.body)}</div></div><div class="row"><button class="btn btn-ghost btn-sm" type="button" data-action="tog-ann" data-id="${x.id}" data-on="${x.is_active}">${x.is_active?'Aus':'An'}</button><button class="btn btn-danger btn-sm" type="button" data-action="del-ann" data-id="${x.id}">${ic('trash',12)}</button></div></div>`).join('')||'<div class="small muted">Keine.</div>'}</div></div>`
    :state.adminTab==='system'?`<div class="stack"><form id="sys-form" class="card pad stack" novalidate><h3 style="margin:0">System-Einstellungen</h3><div class="grid-2"><label class="toggle"><input type="checkbox" name="maintenance_mode" ${state.settings.maintenance_mode?'checked':''}> Wartungsmodus</label><label class="toggle"><input type="checkbox" name="registration_open" ${state.settings.registration_open!==false?'checked':''}> Registrierung offen</label><label class="toggle"><input type="checkbox" name="bookings_open" ${state.settings.bookings_open!==false?'checked':''}> Buchungen erlaubt</label><label class="toggle"><input type="checkbox" name="organizer_applications_open" ${orgOpen?'checked':''}> Organizer-Bewerbungen aktiv</label></div><div class="grid-2"><label class="xs muted">Storno-Sperre (Std. vor Start)<input class="input" name="cancel_cutoff_hours" type="number" min="0" max="720" value="${cutoffHrs()}"></label><label class="xs muted">Transfer-Gebühr P2P (EUR)<input class="input" name="wallet_transfer_fee" value="${(transferFeeCents()/100).toFixed(2).replace('.',',')}"></label></div><label class="xs muted">Banner-Text<input class="input" name="banner_text" value="${esc(state.settings.banner_text||'')}"></label><label class="xs muted">Zahlungshinweise<textarea class="input" name="payment_instructions" rows="2">${esc(state.settings.payment_instructions||'')}</textarea></label><button class="btn btn-acc btn-sm" type="submit">Speichern</button></form><div class="card pad stack"><h3 style="margin:0">Exporte &amp; Backup</h3><div class="row wrap-row"><button class="btn btn-ghost btn-sm" type="button" data-action="exp-backup">${ic('download',13)} JSON-Backup</button><button class="btn btn-ghost btn-sm" type="button" data-action="exp-users-csv">${ic('download',13)} User CSV</button><button class="btn btn-ghost btn-sm" type="button" data-action="exp-events-csv">${ic('download',13)} Events CSV</button></div></div></div>`
    :state.adminTab==='logs'?`<div class="card pad stack"><input class="input" id="log-q" placeholder="Audit-Log durchsuchen..." value="${esc(state.logQ)}"><div class="table-wrap"><table><thead><tr><th>Zeit</th><th>Aktion</th><th>Ziel</th><th>Meta</th></tr></thead><tbody>${logs.map(l=>`<tr><td class="xs muted">${fmtDate(l.created_at)}</td><td><code>${esc(l.action)}</code></td><td class="xs">${esc(l.target_type)}</td><td class="xs muted">${esc(JSON.stringify(l.meta||{}))}</td></tr>`).join('')||'<tr><td colspan="4" class="muted">Keine Logs.</td></tr>'}</tbody></table></div></div>`
    :`<div class="stack"><div class="row between"><h3>Rollen</h3><button class="btn btn-primary btn-sm" type="button" data-action="new-role">+ Rolle</button></div>${state.roles.map(r=>`<div class="card pad row between"><strong>${esc(r.label)} (Rang ${r.rank})</strong><button class="btn btn-ghost btn-sm" type="button" data-action="edit-role" data-slug="${esc(r.slug)}">Bearbeiten</button></div>`).join('')}</div>`}
  </div>`;
}

function renderProfile(na){
  const dark=document.body.classList.contains('dark');
  if(!state.user){viewEl.innerHTML=`<div class="card pad stack" style="text-align:center;padding:2rem"><h2>Profil</h2><button class="btn btn-primary" style="align-self:center" type="button" data-action="open-login">Einloggen</button><button class="btn btn-ghost btn-sm" style="align-self:center" type="button" data-action="toggle-dark">${ic(dark?'sun':'moon',14)} ${dark?'Light':'Dark'}</button></div>`;return;}
  const p=state.profile||{display_name:state.user.email,balance_cents:0,membership_tier:'free',role:'user',handle:''};
  const pl=activePlan(),perks=Array.isArray(pl?.perk_list)?pl.perk_list:[],hideBanners=localStorage.getItem('ea_hide_banners')==='1',feeEur=fmtEur(transferFeeCents()),latestApp=state.myOrgApps[0]||null,orgOpen=state.settings.organizer_applications_open!==false;
  viewEl.innerHTML=`<div class="${na?'':'view-enter'} stack">
    <div class="grid-2">
      <div class="stack"><div class="wallet-card stack"><div class="row between"><span class="xs" style="opacity:.75;font-weight:800">WALLET</span>${ic('wallet',18)}</div><div class="wallet-amt">${fmtEur(p.balance_cents)}</div><form id="transfer-form" class="stack" style="background:rgba(255,255,255,.08);padding:.6rem;border-radius:10px" novalidate><div class="row between xs" style="opacity:.85"><span>Guthaben senden</span><span>Gebühr: ${feeEur}</span></div><div class="row"><input class="input" name="recipient" placeholder="@handle oder E-Mail" style="background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.2)"><input class="input" name="amount" placeholder="EUR" style="width:90px;background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.2)"><button class="btn btn-acc btn-sm" type="submit">Senden</button></div></form><form id="redeem-form" class="row" novalidate><input class="input" name="code" placeholder="Guthaben-Code einlösen" style="background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.2);text-transform:uppercase"><button class="btn btn-acc btn-sm" type="submit">Einlösen</button></form><form id="topup-form" class="row" novalidate><input class="input" name="amount" placeholder="EUR aufladen" style="background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.2)"><button class="btn btn-ghost btn-sm" type="submit">Anfragen</button></form></div><div class="card pad stack"><h3 style="margin:0">Transaktionen</h3>${state.myTx.slice(0,8).map(t=>`<div class="row between small"><span>${esc(t.note)}</span><strong style="color:${t.amount_cents>=0?'var(--ok)':'var(--err)'}">${t.amount_cents>=0?'+':''}${fmtEur(t.amount_cents)}</strong></div>`).join('')||'<div class="xs muted">Leer</div>'}</div></div>
      <div class="card pad stack"><div class="row">${renderAvatar(p,'avatar')}<div><div class="row"><h2 style="margin:0">${esc(p.display_name)}</h2>${p.is_verified?`<span style="color:var(--acc)">${ic('badge',17)}</span>`:''}</div><div class="xs muted">${esc(state.user.email)} · @${esc(p.handle||'user')}</div><div class="row wrap-row" style="margin-top:.2rem"><span class="tag tag-soft">${esc(p.role)}</span><span class="tag ${pl?.rank>=20?'tag-ultra':'tag-acc'}">${esc(pl?.name||'Free')}</span><button class="link-btn xs" type="button" data-action="view-followers" data-id="${p.id}"><strong>${state.pp[p.id]?.follower_count||0}</strong> Follower</button></div></div></div><div class="row wrap-row"><button class="btn btn-acc btn-sm" type="button" data-action="open-plans">${ic('crown',13)} Memberships</button><button class="btn btn-ghost btn-sm" type="button" data-action="toggle-dark">${ic(dark?'sun':'moon',13)} ${dark?'Light':'Dark'}</button>${pl?.perks?.ad_free?`<button class="btn btn-ghost btn-sm" type="button" data-action="toggle-banners">${hideBanners?'Banner zeigen':'Banner aus'}</button>`:''}</div><form id="profile-form" class="stack" novalidate><label class="xs muted">Anzeigename<input class="input" name="name" value="${esc(p.display_name)}"></label><label class="xs muted">Handle ${p.handle?`${ic('lock',11)} (nur Admin änderbar)`:'(einmalig wählbar)'}<input class="input" name="handle" value="${esc(p.handle||'')}" placeholder="z.B. max_berlin" ${p.handle?'readonly style="opacity:.65"':''}></label><label class="xs muted">Avatar-URL<input class="input" name="avatar_url" placeholder="https://..." value="${esc(p.avatar_url||'')}"></label><label class="xs muted">Bio<textarea class="input" name="bio" rows="2">${esc(p.bio||'')}</textarea></label><button class="btn btn-primary" type="submit">Speichern</button></form><div class="row"><button class="btn btn-ghost btn-sm" type="button" data-action="logout">${ic('logout',13)} Logout</button><button class="btn btn-danger btn-sm" type="button" data-action="delete-account">Account löschen</button></div></div>
    </div>
    ${!canStudio()||latestApp?`<div class="card pad stack"><div class="row between wrap-row"><div class="row"><span style="color:var(--acc)">${ic('briefcase',18)}</span><div><h3 style="margin:0">Veranstalter / Organizer werden</h3><div class="xs muted">Eigene Events erstellen, Tickets verkaufen &amp; Event-Studio nutzen.</div></div></div>${!canStudio()&&orgOpen&&(!latestApp||latestApp.status==='rejected')?`<button class="btn btn-acc btn-sm" type="button" data-action="open-org-apply">Jetzt bewerben</button>`:''}</div>${!orgOpen&&!canStudio()?`<div class="alert">${ic('lock',14)}<span>Das Bewerbungsmenü ist aktuell von den Admins deaktiviert.</span></div>`:''}${latestApp?`<div class="org-app-card"><div class="row between wrap-row"><strong>${esc(latestApp.brand_name)}</strong><span class="status-pill s-${latestApp.status}">${latestApp.status==='pending'?'In Prüfung':latestApp.status==='approved'?'Angenommen':'Abgelehnt'}</span></div><div class="xs muted">${fmtDate(latestApp.created_at)} · ${esc(latestApp.preferred_category)}</div>${latestApp.admin_comment?`<div class="org-comment-box ${latestApp.status}"><strong>Kommentar vom Admin:</strong> ${esc(latestApp.admin_comment)}</div>`:'<div class="xs muted">Wird gerade geprüft.</div>'}</div>`:''}</div>`:''}
    ${pl&&perks.length?`<div class="card pad stack"><div class="row between wrap-row"><h3 style="margin:0">${ic('crown',16)} Deine ${esc(pl.name)}-Funktionen (${perks.length})</h3><div class="row wrap-row">${pl.priority_support?`<button class="btn btn-acc btn-sm" type="button" data-action="go-support">${ic('sparkle',13)} Priority-Support</button>`:''}<button class="btn btn-danger btn-sm" type="button" data-action="cancel-my-mem">Membership kündigen</button></div></div><div class="perk-list" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr));max-height:none">${perks.map(pk=>`<div class="perk-row"><span style="color:var(--ok)">${ic('check',13)}</span><span>${esc(pk)}</span></div>`).join('')}</div></div>`:''}
  </div>`;
}

function render(na){stopSoonTicker();updateChrome();if(renderBanned())return;if(state.view==='events')renderEvents(na);else if(state.view==='news')renderNews(na);else if(state.view==='community')renderCommunity(na);else if(state.view==='bookings')renderBookings(na);else if(state.view==='support')renderSupport(na);else if(state.view==='manage')renderManage(na);else if(state.view==='admin')renderAdmin(na);else renderProfile(na);}

function openNewsModal(newsId){
  const n=state.news.find(x=>x.id===newsId);if(!n)return;
  const author=state.pp[n.author_id],likes=state.newsLikes.filter(l=>l.news_id===n.id),lk=state.user&&likes.some(l=>l.user_id===state.user.id),u=safeUrl(n.image_url);
  openModal(`${u?`<div class="news-cover" style="background-image:url('${esc(u)}');border-radius:12px;margin-bottom:.75rem"><div class="row between" style="width:100%"><span class="tag">${esc(n.category)}</span><button class="btn btn-sm" style="background:rgba(255,255,255,.9);color:#111;border-radius:999px;min-height:30px;padding:0 .5rem" type="button" data-close="1">${ic('x',14)}</button></div></div>`:`<div class="row between" style="margin-bottom:.6rem"><div class="row wrap-row"><span class="tag tag-soft">${esc(n.category)}</span>${n.version_tag?`<span class="version-pill">${esc(n.version_tag)}</span>`:''}</div><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div>`}<div class="stack"><div><h2 style="margin:0 0 .25rem">${esc(n.title)}</h2><div class="xs muted">${esc(author?.display_name||'Admin-Team')} · ${fmtDate(n.created_at)}</div></div>${n.summary?`<div class="small" style="font-weight:700">${esc(n.summary)}</div>`:''}<div class="small" style="white-space:pre-line;line-height:1.55">${esc(n.body)}</div><div class="row between wrap-row" style="border-top:1px solid var(--line);padding-top:.65rem"><button class="btn btn-ghost btn-sm" type="button" data-action="like-news" data-id="${n.id}" style="${lk?'color:#ef238c':''}">${ic('heart',13,lk?'currentColor':'none')} ${likes.length} Gefällt mir</button>${canManageNews()?`<button class="btn btn-primary btn-sm" type="button" data-action="edit-news" data-id="${n.id}">${ic('edit',12)} Bearbeiten</button>`:''}</div></div>`);
}

function openNewsEditor(n=null){
  openModal(`<div class="row between" style="margin-bottom:.7rem"><h3 style="margin:0">${n?'News bearbeiten':'Neue News / Update posten'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><form id="news-form" class="stack" novalidate><input type="hidden" name="id" value="${esc(n?.id||'')}"><input class="input" name="title" placeholder="Überschrift" value="${esc(n?.title||'')}"><div class="grid-2"><select name="category">${NEWS_CATS.slice(1).map(c=>`<option ${(n?.category||'Update')===c?'selected':''}>${c}</option>`).join('')}</select><input class="input" name="version_tag" placeholder="Version (z.B. V15.0)" value="${esc(n?.version_tag||'')}"></div><input class="input" name="image_url" placeholder="Cover-URL (optional)" value="${esc(n?.image_url||'')}"><input class="input" name="summary" placeholder="Kurzbeschreibung" value="${esc(n?.summary||'')}"><textarea class="input" name="body" rows="6" placeholder="Volltext / Changelog...">${esc(n?.body||'')}</textarea><div class="row wrap-row"><label class="toggle"><input type="checkbox" name="is_published" ${!n||n.is_published?'checked':''}> Veröffentlichen</label><label class="toggle"><input type="checkbox" name="is_pinned" ${n?.is_pinned?'checked':''}> Anpinnen &amp; Spotlight</label></div><button class="btn btn-acc" type="submit">${ic('check',14)} Speichern</button></form>`);
}

function openOrganizerApplyModal(){
  if(!state.user)return openAuthModal('login');
  const open=state.settings.organizer_applications_open!==false,pending=state.myOrgApps.find(o=>o.status==='pending');
  openModal(`<div class="row between" style="margin-bottom:.7rem"><h3 style="margin:0">${ic('briefcase',17)} Als Veranstalter bewerben</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div>${!open?`<div class="alert alert-err">${ic('lock',14)}<span>Das Bewerbungsmenü ist aktuell deaktiviert.</span></div>`:pending?`<div class="alert">${ic('clock',14)}<span>Offene Bewerbung: <strong>${esc(pending.brand_name)}</strong>. Bitte warte auf die Rückmeldung.</span></div>`:`<form id="org-app-form" class="stack" novalidate><div class="small muted">Nach Prüfung durch die Admins erhältst du eine Rückmeldung mit Kommentar.</div><input class="input" name="brand_name" placeholder="Name / Veranstalter-Brand"><select name="preferred_category">${CATS.slice(2).map(c=>`<option>${c}</option>`).join('')}</select><input class="input" name="website_or_social" placeholder="Website oder Social-Link (optional)"><textarea class="input" name="experience" rows="2" placeholder="Bisherige Erfahrung (optional)"></textarea><textarea class="input" name="event_concept" rows="4" placeholder="Event-Konzept (min. 15 Zeichen)"></textarea><div id="org-app-err" class="alert alert-err hidden"></div><button class="btn btn-acc" type="submit">${ic('send',14)} Bewerbung absenden</button></form>`}`);
}

function openOrgReviewModal(appId,approve){
  const o=(state.admin.orgApps||[]).find(x=>x.id===appId);if(!o)return;
  openModal(`<div class="row between" style="margin-bottom:.7rem"><h3 style="margin:0">${approve?'Bewerbung annehmen':'Bewerbung ablehnen'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><form id="org-review-form" data-id="${o.id}" data-ok="${approve?'1':'0'}" class="stack" novalidate><div class="small">Veranstalter: <strong>${esc(o.brand_name)}</strong></div><div class="xs muted">${approve?'User erhält automatisch das Recht zum Erstellen von Events.':'User erhält deinen Kommentar als Rückmeldung.'}</div><label class="xs muted">Kurzer Kommentar (Pflichtfeld)<textarea class="input" name="admin_comment" rows="3" placeholder="${approve?'z.B. Willkommen als Veranstalter!':'z.B. Bitte reiche genauere Infos nach.'}"></textarea></label><div id="org-rev-err" class="alert alert-err hidden"></div><button class="btn ${approve?'btn-ok':'btn-danger'}" type="submit">${ic(approve?'check':'x',14)} ${approve?'Annehmen & senden':'Ablehnen & senden'}</button></form>`);
}

async function refreshEventChat(evId){
  const box=document.getElementById('ev-chat');if(!box)return;const ev=state.events.find(e=>e.id===evId);
  const{data,error}=await supabase.from('event_messages').select('*').eq('event_id',evId).order('created_at',{ascending:true}).limit(100);
  if(error){box.innerHTML=`<div class="xs muted">${esc(fmtErr(error))}</div>`;return;}
  box.innerHTML=(data||[]).map(m=>`<div class="chat-msg ${m.is_pinned?'staff':''}"><div class="row between"><div class="row">${renderAvatar(state.pp[m.user_id],'avatar-sm')}<strong class="xs">${esc(state.pp[m.user_id]?.display_name||'User')} ${m.is_pinned?ic('pin',11):''}</strong></div><div class="row"><button class="link-btn" type="button" data-action="report" data-type="event_message" data-id="${m.id}">${ic('flag',11)}</button>${isMgr(ev)||hasPerm('moderate_comments')?`<button class="link-btn" type="button" data-action="pin-msg" data-id="${m.id}" data-pin="${!m.is_pinned}">${ic('pin',12)}</button>`:''}${state.user&&(m.user_id===state.user.id||isMgr(ev)||hasPerm('moderate_comments'))?`<button class="link-btn" type="button" data-action="del-msg" data-id="${m.id}">${ic('trash',12)}</button>`:''}</div></div><div class="small" style="margin-top:.2rem">${esc(m.body)}</div></div>`).join('')||'<div class="xs muted">Noch keine Nachrichten.</div>';
  box.scrollTop=box.scrollHeight;
}

async function refreshEventPolls(evId){
  const box=document.getElementById('ev-polls');if(!box)return;const ev=state.events.find(e=>e.id===evId);
  const[pR,vR]=await Promise.all([supabase.from('event_polls').select('*').eq('event_id',evId).order('created_at',{ascending:false}),supabase.from('event_poll_votes').select('poll_id, user_id, option_index')]);
  if(pR.error){box.innerHTML=`<div class="xs muted">${esc(fmtErr(pR.error))}</div>`;return;}
  const polls=pR.data||[],votes=vR.data||[],canDel=isMgr(ev)||hasPerm('manage_polls');
  box.innerHTML=polls.map(poll=>{const pv=votes.filter(v=>v.poll_id===poll.id),myV=state.user?pv.find(v=>v.user_id===state.user.id)?.option_index:undefined;return `<div class="card pad stack" style="background:var(--surface-2)"><div class="row between"><strong>${esc(poll.question)}</strong><div class="row"><span class="xs muted">${pv.length} Stimmen</span>${canDel?`<button class="link-btn" type="button" data-action="del-poll" data-id="${poll.id}">${ic('trash',12)}</button>`:''}</div></div>${(poll.options||[]).map((o,i)=>{const cnt=pv.filter(v=>v.option_index===i).length,pct=pv.length?Math.round(cnt/pv.length*100):0;return `<button class="btn ${myV===i?'btn-acc':'btn-ghost'} btn-sm" style="justify-content:space-between;width:100%" type="button" data-action="vote-poll" data-poll="${poll.id}" data-idx="${i}"><span>${esc(o)}</span><span>${pct}% (${cnt})</span></button>`;}).join('')}</div>`;}).join('')||'<div class="xs muted">Noch keine Umfragen aktiv.</div>';
}

async function openDetailModal(evId, keepTab=false){
  const ev=state.events.find(e=>e.id===evId);if(!ev)return;
  state.openEventId=evId;if(!keepTab)state.detailTab='info';
  const lk=ev.is_paywall&&!hasMem(ev.required_membership)&&!isMgr(ev),myB=state.myBookings.find(b=>b.event_id===evId&&b.status!=='cancelled');
  const booked=bookedOf(evId),cap=Math.max(1,Number(ev.capacity)||1),free=Math.max(0,cap-booked),pct=Math.min(100,Math.round(booked/cap*100));
  const tiers=Array.isArray(ev.ticket_tiers)?ev.ticket_tiers:[],agenda=Array.isArray(ev.agenda)?ev.agenda:[],faq=Array.isArray(ev.faq)?ev.faq:[],tags=Array.isArray(ev.tags)?ev.tags:[];
  const hasPaid=Number(ev.price_cents)>0||tiers.some(t=>Number(t.price_cents)>0),org=state.pp[ev.created_by];
  const canSeeUrl=safeUrl(ev.online_url)&&(isMgr(ev)||(myB&&myB.status==='confirmed')),salesClosed=ev.sales_end_at&&new Date(ev.sales_end_at).getTime()<=Date.now();
  let comments=[];if(!lk&&state.detailTab==='reviews'){const{data}=await supabase.from('comments').select('*').eq('event_id',evId).order('created_at',{ascending:false});comments=data||[];}
  const hasProg=agenda.length||faq.length||ev.rules_text||ev.refund_policy;
  openModal(`<div class="cover ${lk?'locked':''} ${ev.is_ultra?'event-ultra':''}" style="${coverStyle(ev)};border-radius:14px;height:160px;margin-bottom:.8rem"><div class="row between"><div class="row wrap-row">${ev.is_ultra?`<span class="tag tag-ultra">${ic('sparkle',10)} ULTRA</span>`:''}<span class="tag">${esc(ev.category)}</span>${ev.event_format&&ev.event_format!=='in_person'?`<span class="tag tag-acc">${ic('globe',10)} ${FORMAT_LABELS[ev.event_format]||esc(ev.event_format)}</span>`:''}${ev.min_age>0?`<span class="tag">Ab ${ev.min_age} J.</span>`:''}</div><button class="btn btn-sm" style="background:rgba(255,255,255,.9);color:#111;border-radius:999px;min-height:30px;padding:0 .5rem" type="button" data-close="1">${ic('x',14)}</button></div><h2 style="margin:0">${esc(ev.title)}</h2></div>
    ${lk?`<div class="alert">${ic('lock',15)}<span>Mitglieder-Event (${esc(ev.required_membership)}).</span><button class="btn btn-acc btn-sm" type="button" data-action="open-plans">Pläne</button></div>`
    :`<div class="stack"><div class="tabs"><button class="${state.detailTab==='info'?'active':''}" type="button" data-action="dtab" data-val="info">Info &amp; Buchung</button>${hasProg?`<button class="${state.detailTab==='program'?'active':''}" type="button" data-action="dtab" data-val="program">Programm &amp; Infos</button>`:''}${ev.chat_enabled!==false?`<button class="${state.detailTab==='chat'?'active':''}" type="button" data-action="dtab" data-val="chat">${ic('msg',12)} Chat</button>`:''}<button class="${state.detailTab==='polls'?'active':''}" type="button" data-action="dtab" data-val="polls">${ic('poll',12)} Umfragen</button>${ev.comments_enabled!==false?`<button class="${state.detailTab==='reviews'?'active':''}" type="button" data-action="dtab" data-val="reviews">${ic('star',12)} Reviews</button>`:''}</div>
    ${state.detailTab==='info'?`<div class="ev-feature-grid"><div class="ev-feature-item">${ic('calendar',13)}<span>${fmtDate(ev.starts_at)}${ev.ends_at?` – ${fmtDate(ev.ends_at)}`:''}</span></div><div class="ev-feature-item">${ic('clock',13)}<span>${esc(fmtCountdown(ev.starts_at))}${ev.doors_open_at?` · Einlass ${fmtDate(ev.doors_open_at)}`:''}</span></div><div class="ev-feature-item">${ic('mapPin',13)}<span>${esc(ev.city?`${ev.city} · ${ev.location}`:ev.location)}</span></div><div class="ev-feature-item">${ic('globe',13)}<span>Format: ${FORMAT_LABELS[ev.event_format]||'Präsenz'}</span></div>${ev.min_age>0?`<div class="ev-feature-item">${ic('award',13)}<span>Ab ${ev.min_age} Jahren</span></div>`:''}${ev.dresscode?`<div class="ev-feature-item">${ic('info',13)}<span>Dresscode: ${esc(ev.dresscode)}</span></div>`:''}${ev.is_accessible?`<div class="ev-feature-item">${ic('check',13)}<span>Barrierefrei</span></div>`:''}${ev.has_parking?`<div class="ev-feature-item">${ic('check',13)}<span>Parkplätze</span></div>`:''}${ev.has_wifi?`<div class="ev-feature-item">${ic('wifi',13)}<span>WLAN</span></div>`:''}</div>${tags.length?`<div class="row wrap-row">${tags.map(t=>`<span class="tag tag-soft">#${esc(t)}</span>`).join('')}</div>`:''}<p style="margin:0;white-space:pre-line">${esc(ev.description)}</p>${canSeeUrl?`<div class="alert">${ic('globe',14)}<span><strong>Online-Zugang:</strong> <a href="${esc(safeUrl(ev.online_url))}" target="_blank" rel="noopener noreferrer" style="color:var(--acc);font-weight:700">Jetzt beitreten</a></span></div>`:(ev.online_url?`<div class="xs muted">${ic('lock',11)} Online-Link wird nach bestätigtem Ticket angezeigt.</div>`:'')}<div><div class="row between xs muted"><span>Auslastung: ${booked} / ${cap} (${pct}%)</span><span>${free>0?free+' frei':'Warteliste'}</span></div><div class="capacity-bar ${pct>=100?'full':pct>=80?'warn':''}"><span style="width:${pct}%"></span></div></div>${org?`<div class="host-box" data-action="view-user" data-id="${ev.created_by}"><div class="row">${renderAvatar(org,'avatar-sm')}<div><strong>${esc(org.display_name||'Host')}</strong> ${org.is_verified?`<span style="color:var(--acc)">${ic('badge',12)}</span>`:''}<div class="xs muted">@${esc(org.handle||'host')} · ${org.follower_count||0} Follower</div></div></div><span class="xs muted">Profil</span></div>`:''}${ev.status!=='published'?`<div class="alert">${ic('alert',14)} Status: <strong>${esc(ev.status)}</strong></div>`:salesClosed&&!myB?`<div class="alert alert-err">${ic('clock',14)} Vorverkauf beendet (${fmtDate(ev.sales_end_at)}).</div>`:myB?`<div class="card pad row between wrap-row" style="background:var(--surface-2)"><span><strong>${esc(myB.status)}</strong> · ${myB.seats}x ${esc(myB.tier_name||'Standard')} · ${fmtPrice(myB.total_cents)}${myB.discount_cents>0?` (Rabatt -${fmtEur(myB.discount_cents)})`:''}</span><div class="row">${myB.status==='awaiting_payment'?`<button class="btn btn-acc btn-sm" type="button" data-action="pay-wallet" data-id="${myB.id}">Mit Guthaben</button>`:''}${myB.status==='confirmed'?`<button class="btn btn-primary btn-sm" type="button" data-action="qr" data-id="${myB.id}">QR</button>`:''}</div></div>`:`<form id="book-form" data-ev="${ev.id}" class="card pad stack" style="background:var(--surface-2)" novalidate><div class="row between"><strong>Tickets sichern</strong><span class="xs muted">${ev.sales_end_at?`Bis ${fmtDate(ev.sales_end_at)}`:(free>0?free+' frei':'Warteliste')}</span></div><div class="grid-2"><input class="input" name="seats" type="number" min="1" max="${ev.max_per_user||10}" value="1">${tiers.length?`<select name="tier">${tiers.map(t=>`<option value="${esc(t.name)}">${esc(t.name)} (${fmtPrice(t.price_cents)})</option>`).join('')}</select>`:'<div></div>'}</div><input class="input" name="promo" placeholder="Rabattcode (optional)" style="text-transform:uppercase">${ev.visibility==='invite_only'?`<input class="input" name="invite" placeholder="Einladungscode">`:''}${ev.custom_question?`<input class="input" name="answer" placeholder="${esc(ev.custom_question)}">`:''}<div id="book-quote" class="price-box"></div>${hasPaid?`<label class="toggle"><input type="checkbox" name="show_on_board"> <span>20 Sek. auf dem <strong>Live Bought Board</strong> anzeigen</span></label>`:''}<div id="book-err" class="alert alert-err hidden"></div><button class="btn btn-acc" type="button" data-action="book" data-id="${ev.id}">${ic('ticket',14)} ${hasPaid?'Reservieren':'Jetzt buchen'}</button></form>`}<div class="row wrap-row"><button class="btn btn-ghost btn-sm" type="button" data-action="ics" data-id="${ev.id}">${ic('calendar',12)} .ics</button><button class="btn btn-ghost btn-sm" type="button" data-action="share" data-id="${ev.id}">${ic('share',12)} Teilen</button><button class="btn btn-ghost btn-sm" type="button" data-action="report" data-type="event" data-id="${ev.id}">${ic('flag',12)} Melden</button>${isMgr(ev)?`<button class="btn btn-ghost btn-sm" type="button" data-action="edit-event" data-id="${ev.id}">${ic('edit',12)} Bearbeiten</button>`:''}</div>`
    :state.detailTab==='program'?`<div class="stack">${ev.rules_text?`<div class="card pad" style="background:var(--surface-2)"><strong>Regeln &amp; Hinweise</strong><div class="small muted" style="white-space:pre-line;margin-top:.25rem">${esc(ev.rules_text)}</div></div>`:''}${ev.refund_policy?`<div class="card pad" style="background:var(--surface-2)"><strong>Storno- &amp; Erstattungshinweis</strong><div class="small muted" style="white-space:pre-line;margin-top:.25rem">${esc(ev.refund_policy)}</div></div>`:''}${agenda.map(a=>`<div class="card pad row" style="background:var(--surface-2)"><code>${esc(a.time)}</code><div><strong>${esc(a.title)}</strong><div class="xs muted">${esc(a.speaker||'')}</div></div></div>`).join('')}${faq.map(f=>`<div class="card pad" style="background:var(--surface-2)"><strong>${esc(f.q)}</strong><div class="small muted">${esc(f.a)}</div></div>`).join('')}</div>`
    :state.detailTab==='chat'?`<div class="stack"><div id="ev-chat" class="chat-box"></div>${state.user?`<form id="ev-chat-form" data-id="${ev.id}" class="row" novalidate><input class="input" name="body" placeholder="Nachricht..."><button class="btn btn-acc btn-sm" type="submit">${ic('send',14)}</button></form>`:'<div class="xs muted">Bitte einloggen.</div>'}</div>`
    :state.detailTab==='polls'?`<div class="stack">${isMgr(ev)||hasPerm('manage_polls')?`<form id="poll-form" data-id="${ev.id}" class="card pad stack" style="background:var(--surface-2)" novalidate><input class="input" name="question" placeholder="Frage..."><input class="input" name="options" placeholder="Optionen (Komma-getrennt)"><button class="btn btn-acc btn-sm" type="submit">Starten</button></form>`:''}<div id="ev-polls" class="stack"></div></div>`
    :`<div class="stack">${state.user?`<form id="comment-form" data-id="${ev.id}" class="stack" novalidate><select name="rating" style="width:140px"><option value="5">5/5</option><option value="4">4/5</option><option value="3">3/5</option><option value="2">2/5</option><option value="1">1/5</option></select><div class="row"><input class="input" name="body" placeholder="Bewertung..."><button class="btn btn-acc btn-sm" type="submit">Posten</button></div></form>`:''}${comments.map(c=>`<div class="card pad" style="background:var(--surface-2)"><div class="row between"><div class="row">${renderAvatar(state.pp[c.user_id],'avatar-sm')}<strong class="xs">${esc(state.pp[c.user_id]?.display_name||'User')} · ${c.rating}/5 ${ic('star',11,'#ffb020')}</strong></div><div class="row"><button class="link-btn" type="button" data-action="report" data-type="comment" data-id="${c.id}">${ic('flag',12)}</button>${state.user&&(c.user_id===state.user.id||hasPerm('moderate_comments'))?`<button class="link-btn" type="button" data-action="del-comment" data-id="${c.id}" data-ev="${ev.id}">${ic('trash',12)}</button>`:''}</div></div><div class="small" style="margin-top:.25rem">${esc(c.body)}</div></div>`).join('')||'<div class="xs muted">Keine Bewertungen.</div>'}</div>`}</div>`}`);
  if(!lk&&state.detailTab==='info')updatePriceBox(evId);
  if(!lk&&state.detailTab==='chat')await refreshEventChat(evId);
  if(!lk&&state.detailTab==='polls')await refreshEventPolls(evId);
}

function renderAttTable(){
  const box=document.getElementById('att-box');if(!box)return;let rows=[...state.attRows];
  if(state.attStatus==='checked')rows=rows.filter(r=>r.checked_in_at);
  else if(state.attStatus!=='all')rows=rows.filter(r=>r.status===state.attStatus);
  if(state.attQ.trim()){const q=state.attQ.toLowerCase();rows=rows.filter(r=>`${r.display_name||''} ${r.ticket_code} ${r.tier_name||''}`.toLowerCase().includes(q));}
  const conf=state.attRows.filter(r=>r.status==='confirmed'),chk=conf.filter(r=>r.checked_in_at).length;
  box.innerHTML=`<div class="xs muted" style="margin-bottom:.45rem">Check-in: <strong>${chk} / ${conf.length}</strong></div><div class="table-wrap"><table><thead><tr><th>Name</th><th>Code / Tier</th><th>Pl.</th><th>Summe</th><th>Status</th><th class="no-print"></th></tr></thead><tbody>${rows.map(b=>`<tr><td><strong>${esc(b.display_name||'User')}</strong></td><td><code>${esc(b.ticket_code)}</code><div class="xs muted">${esc(b.tier_name||'')}</div></td><td>${b.seats}</td><td>${fmtPrice(b.total_cents)}</td><td>${b.checked_in_at?'<span class="status-pill s-approved">Drin</span>':`<span class="status-pill s-${b.status}">${esc(b.status)}</span>`}</td><td class="no-print"><div class="row">${b.status==='awaiting_payment'?`<button class="btn btn-ok btn-sm" type="button" data-action="mark-paid" data-id="${b.id}" data-ev="${state.attEventId}">Bezahlt</button>`:''}${b.status==='pending_approval'?`<button class="btn btn-ok btn-sm" type="button" data-action="app-bk" data-id="${b.id}" data-ok="1">${ic('check',12)}</button>`:''}${b.status==='confirmed'&&!b.checked_in_at?`<button class="btn btn-ok btn-sm" type="button" data-action="qchk" data-ev="${state.attEventId}" data-code="${esc(b.ticket_code)}">${ic('check',12)}</button>`:''}${b.checked_in_at?`<button class="btn btn-ghost btn-sm" type="button" data-action="unchk" data-id="${b.id}">${ic('refresh',12)}</button>`:''}${b.status!=='cancelled'?`<button class="btn btn-danger btn-sm" type="button" data-action="adm-cancel-bk" data-id="${b.id}" data-ev="${state.attEventId}">Storno</button>`:''}</div></td></tr>`).join('')||'<tr><td colspan="6" class="muted">Keine Buchungen.</td></tr>'}</tbody></table></div>`;
}
async function openAttendeesModal(evId, silent=false){
  const ev=state.events.find(e=>e.id===evId),{data,error}=await supabase.rpc('get_event_attendees_v2',{p_event_id:evId});
  if(error)return !silent&&toast(fmtErr(error),'err');
  state.attRows=data||[];state.attEventId=evId;if(!silent){state.attQ='';state.attStatus='all';}
  if(!silent||!document.getElementById('att-box')){
    openModal(`<div class="row between" style="margin-bottom:.7rem"><h3 style="margin:0">Teilnehmer: ${esc(ev?.title)}</h3><button class="btn btn-ghost btn-sm no-print" type="button" data-close="1">${ic('x',14)}</button></div><form id="checkin-form" data-id="${evId}" class="row wrap-row no-print" style="margin-bottom:.6rem" novalidate><input class="input" name="code" placeholder="Ticket-Code (EVT-...)" style="flex:1;min-width:150px"><button class="btn btn-ok btn-sm" type="submit">Check-in</button><button class="btn btn-primary btn-sm" type="button" data-action="scan-qr" data-id="${evId}">${ic('camera',13)} Foto/QR-Scan</button></form><div class="row wrap-row no-print" style="margin-bottom:.6rem"><input class="input" id="att-q" placeholder="Name / Code..." style="flex:1;min-width:150px" value="${esc(state.attQ)}"><select id="att-status" style="width:auto"><option value="all">Alle</option><option value="confirmed">Bestätigt</option><option value="awaiting_payment">Unbezahlt</option><option value="pending_approval">Offen</option><option value="checked">Eingecheckt</option><option value="waitlist">Warteliste</option><option value="cancelled">Storniert</option></select></div><div id="att-box"></div><div class="row no-print" style="margin-top:.75rem"><button class="btn btn-ghost btn-sm" type="button" data-action="csv" data-id="${evId}">${ic('download',12)} CSV</button><button class="btn btn-ghost btn-sm" type="button" data-action="print">${ic('printer',12)} Drucken</button></div>`);
  }
  renderAttTable();
}

async function openStaffModal(evId){const{data}=await supabase.from('event_staff').select('*').eq('event_id',evId);openModal(`<div class="row between"><h3>Event-Team</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><form id="staff-form" data-id="${evId}" class="row wrap-row" style="margin:.7rem 0" novalidate><select name="user_id" style="flex:1">${Object.values(state.pp).map(p=>`<option value="${p.id}">${esc(p.display_name)}</option>`).join('')}</select><select name="role" style="width:120px"><option value="scanner">Scanner</option><option value="editor">Co-Host</option></select><button class="btn btn-acc btn-sm" type="submit">+</button></form><div class="stack">${(data||[]).map(s=>`<div class="row between card pad"><span><strong>${esc(state.pp[s.user_id]?.display_name||s.user_id)}</strong> · ${esc(s.role)}</span><button class="btn btn-danger btn-sm" type="button" data-action="rm-staff" data-ev="${evId}" data-uid="${s.user_id}">${ic('trash',12)}</button></div>`).join('')||'<div class="xs muted">Leer</div>'}</div>`);}

function openEventEditor(ev=null){
  const dt=toLocalInput(ev?.starts_at)||toLocalInput(new Date(Date.now()+3*86400000));
  const tiers=(ev?.ticket_tiers||[]).map(t=>`${t.name}|${((t.price_cents||0)/100).toFixed(2)}`).join('\n');
  const promos=(ev?.promo_codes||[]).map(p=>`${p.code}|${p.percent}`).join('\n');
  const agenda=(ev?.agenda||[]).map(a=>`${a.time}|${a.title}|${a.speaker||''}`).join('\n');
  const faq=(ev?.faq||[]).map(f=>`${f.q}|${f.a}`).join('\n');
  const tagsStr=Array.isArray(ev?.tags)?ev.tags.join(', '):'';
  const canPub=hasPerm('approve_events')||hasPerm('manage_all_events')||isAdminRole()||ev?.status==='published';
  const catOptions=[...new Set([...CATS.slice(2),...(ev?.category&&ev.category!=='Alle'?[ev.category]:[])])];
  openModal(`<div class="row between" style="margin-bottom:.7rem"><h3 style="margin:0">${ev?'Event bearbeiten':'Neues Event'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div>
    <form id="ev-form" class="stack" novalidate><input type="hidden" name="id" value="${esc(ev?.id||'')}">
      <input class="input" name="title" placeholder="Titel (min. 3 Zeichen)" value="${esc(ev?.title||'')}">
      <div class="row wrap-row">${PRESETS.map(p=>`<button type="button" class="btn btn-ghost btn-sm" data-preset="${esc(p.url)}">${esc(p.l)}</button>`).join('')}</div>
      <input class="input" name="image_url" placeholder="Cover URL (optional)" value="${esc(ev?.image_url||'')}">
      <textarea class="input" name="description" rows="2" placeholder="Beschreibung">${esc(ev?.description||'')}</textarea>
      <div class="grid-2"><select name="category">${catOptions.map(c=>`<option ${(ev?.category||'Tech')===c?'selected':''}>${esc(c)}</option>`).join('')}</select><select name="status"><option value="${canPub?'published':'pending_review'}" ${(!ev||ev.status==='published'||ev.status==='pending_review')?'selected':''}>${canPub?'Veröffentlicht':'Zur Freigabe einreichen'}</option><option value="draft" ${ev?.status==='draft'?'selected':''}>Entwurf</option><option value="paused" ${ev?.status==='paused'?'selected':''}>Pausiert</option><option value="cancelled" ${ev?.status==='cancelled'?'selected':''}>Abgesagt</option></select></div>
      <div class="grid-2"><select name="event_format"><option value="in_person" ${(ev?.event_format||'in_person')==='in_person'?'selected':''}>Format: Präsenz</option><option value="online" ${ev?.event_format==='online'?'selected':''}>Format: Online</option><option value="hybrid" ${ev?.event_format==='hybrid'?'selected':''}>Format: Hybrid</option></select><input class="input" name="city" placeholder="Stadt" value="${esc(ev?.city||'')}"></div>
      <input class="input" name="online_url" placeholder="Online-Link (nur für bestätigte Gäste)" value="${esc(ev?.online_url||'')}">
      <div class="grid-2"><input class="input" name="location" placeholder="Ort / Adresse" value="${esc(ev?.location||'')}"><label class="xs muted">Start<input class="input" name="startsAt" type="datetime-local" value="${dt}"></label></div>
      <div class="grid-2"><label class="xs muted">Ende (opt.)<input class="input" name="endsAt" type="datetime-local" value="${toLocalInput(ev?.ends_at)}"></label><label class="xs muted">Einlass ab (opt.)<input class="input" name="doorsOpenAt" type="datetime-local" value="${toLocalInput(ev?.doors_open_at)}"></label></div>
      <div class="grid-2"><label class="xs muted">Verkaufsende (opt.)<input class="input" name="salesEndAt" type="datetime-local" value="${toLocalInput(ev?.sales_end_at)}"></label><input class="input" name="capacity" type="number" min="1" value="${ev?.capacity||50}"></div>
      <div class="grid-2"><input class="input" name="price" placeholder="Preis EUR" value="${ev?(ev.price_cents/100).toFixed(2).replace('.',','):'0'}"><input class="input" name="min_age" type="number" min="0" max="99" placeholder="Mindestalter" value="${ev?.min_age??0}"></div>
      <div class="grid-2"><input class="input" name="dresscode" placeholder="Dresscode (opt.)" value="${esc(ev?.dresscode||'')}"><input class="input" name="tags" placeholder="Tags (Komma-getrennt)" value="${esc(tagsStr)}"></div>
      <textarea class="input" name="rules_text" rows="2" placeholder="Regeln & Hinweise (opt.)">${esc(ev?.rules_text||'')}</textarea>
      <textarea class="input" name="refund_policy" rows="2" placeholder="Stornohinweis (opt.)">${esc(ev?.refund_policy||'')}</textarea>
      <div class="card pad stack" style="background:var(--surface-2)"><div class="xs muted"><strong>Rabattcodes</strong></div><input type="hidden" name="promos" id="promo-hidden" value="${esc(promos)}"><div id="promo-chips" class="row wrap-row"></div><div class="row wrap-row"><input class="input" id="promo-new-code" placeholder="z.B. SOMMER20" style="flex:1;min-width:110px;text-transform:uppercase"><input class="input" id="promo-new-pct" type="number" min="1" max="100" value="20" style="width:78px"><button class="btn btn-ghost btn-sm" type="button" data-action="promo-rand">Zufall</button><button class="btn btn-acc btn-sm" type="button" data-action="promo-add">+ Code</button></div></div>
      <textarea class="input" name="tiers" rows="2" placeholder="Ticket-Tiers (Name|PreisEUR je Zeile)">${esc(tiers)}</textarea>
      <textarea class="input" name="agenda" rows="2" placeholder="Agenda (Zeit|Titel|Speaker je Zeile)">${esc(agenda)}</textarea>
      <textarea class="input" name="faq" rows="2" placeholder="FAQ (Frage|Antwort je Zeile)">${esc(faq)}</textarea>
      <div class="row wrap-row">${isAdminRole()?`<label class="toggle"><input type="checkbox" name="is_ultra" ${ev?.is_ultra?'checked':''}> <strong>ULTRA EVENT</strong></label>`:''}<label class="toggle"><input type="checkbox" name="allow_membership_discount" ${ev?.allow_membership_discount!==false?'checked':''}> Membership-Rabatt</label><label class="toggle"><input type="checkbox" name="is_paywall" ${ev?.is_paywall?'checked':''}> Paywall</label><label class="toggle"><input type="checkbox" name="chat_enabled" ${ev?.chat_enabled!==false?'checked':''}> Chat</label><label class="toggle"><input type="checkbox" name="comments_enabled" ${ev?.comments_enabled!==false?'checked':''}> Reviews</label><label class="toggle"><input type="checkbox" name="require_approval" ${ev?.require_approval?'checked':''}> Genehmigung</label><label class="toggle"><input type="checkbox" name="is_accessible" ${ev?.is_accessible?'checked':''}> Barrierefrei</label><label class="toggle"><input type="checkbox" name="has_parking" ${ev?.has_parking?'checked':''}> Parkplätze</label><label class="toggle"><input type="checkbox" name="has_wifi" ${ev?.has_wifi?'checked':''}> WLAN</label>${hasPerm('feature_events')||isAdminRole()?`<label class="toggle"><input type="checkbox" name="is_featured" ${ev?.is_featured?'checked':''}> Highlight</label>`:''}</div>
      <select name="required_membership">${state.plans.map(pl=>`<option value="${pl.slug}" ${(ev?.required_membership||'free')===pl.slug?'selected':''}>Paywall-Plan: ${esc(pl.name)}</option>`).join('')}</select>
      <div id="ev-err" class="alert alert-err hidden"></div>
      <button id="ev-save-btn" class="btn btn-acc" type="button" data-action="save-event">${ic('check',14)} Speichern</button>
    </form>`);
  renderPromoChips();
}

async function saveEventForm(){
  if(state.saving)return;const f=document.getElementById('ev-form');if(!f)return;
  const btn=document.getElementById('ev-save-btn'),d=Object.fromEntries(new FormData(f).entries());
  const fail=m=>{showErr('ev-err',m);toast(m,'err');};
  if(!d.title?.trim()||d.title.trim().length<3)return fail('Titel min. 3 Zeichen.');
  if(!d.location?.trim())return fail('Ort erforderlich.');
  const dtObj=new Date(d.startsAt);if(!d.startsAt||Number.isNaN(dtObj.getTime()))return fail('Ungültiges Datum.');
  const toIso=v=>{if(!v)return null;const x=new Date(v);return Number.isNaN(x.getTime())?null:x.toISOString();};
  const pL=t=>String(t||'').split('\n').map(l=>l.trim()).filter(Boolean);
  const payload={
    title:d.title.trim(),description:d.description||'',category:d.category,status:d.status,
    event_format:d.event_format||'in_person',city:(d.city||'').trim()||null,online_url:safeUrl(d.online_url)||null,
    location:d.location.trim(),starts_at:dtObj.toISOString(),ends_at:toIso(d.endsAt),doors_open_at:toIso(d.doorsOpenAt),sales_end_at:toIso(d.salesEndAt),
    min_age:Math.min(99,Math.max(0,Number(d.min_age)||0)),dresscode:(d.dresscode||'').trim()||null,rules_text:(d.rules_text||'').trim()||null,refund_policy:(d.refund_policy||'').trim()||null,
    tags:String(d.tags||'').split(',').map(x=>x.trim()).filter(Boolean).slice(0,12),
    is_accessible:!!f.elements.is_accessible?.checked,has_parking:!!f.elements.has_parking?.checked,has_wifi:!!f.elements.has_wifi?.checked,
    capacity:Math.max(1,Number(d.capacity)||50),price_cents:Math.max(0,Math.round(parseEuro(d.price)*100)),image_url:safeUrl(d.image_url)||null,
    ticket_tiers:pL(d.tiers).map(l=>{const[n,p]=l.split('|');return{name:(n||'Standard').trim(),price_cents:Math.max(0,Math.round(parseEuro(p)*100))};}),
    promo_codes:pL(d.promos).map(l=>{const[c,pct]=l.split('|');return{code:(c||'').trim().toUpperCase(),percent:Number(pct)||0};}).filter(x=>x.code),
    agenda:pL(d.agenda).map(l=>{const[t,ti,sp]=l.split('|');return{time:(t||'').trim(),title:(ti||'').trim(),speaker:(sp||'').trim()};}).filter(x=>x.title),
    faq:pL(d.faq).map(l=>{const[q,a]=l.split('|');return{q:(q||'').trim(),a:(a||'').trim()};}).filter(x=>x.q),
    allow_membership_discount:!!f.elements.allow_membership_discount?.checked,is_paywall:!!f.elements.is_paywall?.checked,chat_enabled:!!f.elements.chat_enabled?.checked,
    comments_enabled:!!f.elements.comments_enabled?.checked,require_approval:!!f.elements.require_approval?.checked,required_membership:d.required_membership||'free',
    ...(isAdminRole()?{is_ultra:!!f.elements.is_ultra?.checked}:{}),
    ...(hasPerm('feature_events')||isAdminRole()?{is_featured:!!f.elements.is_featured?.checked}:{}),
  };
  state.saving=true;if(btn){btn.disabled=true;btn.textContent='Speichere...';}
  try{
    const{data,error}=d.id?await supabase.from('events').update(payload).eq('id',d.id).select():await supabase.from('events').insert({...payload,created_by:state.user.id}).select();
    if(error)return fail(fmtErr(error));if(!data?.length)return fail('Nichts gespeichert – prüfe Rechte.');
    closeModal();toast(data[0].status==='pending_review'?'Eingereicht - wartet auf Freigabe':'Event gespeichert','ok');await loadData(true);
  }catch(err){fail(fmtErr(err));}finally{state.saving=false;if(btn&&document.body.contains(btn)){btn.disabled=false;btn.innerHTML=`${ic('check',14)} Speichern`;}}
}

function openAuthModal(tab='login'){
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">${tab==='login'?'Login':tab==='register'?'Registrieren':'Passwort vergessen'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div>${tab==='forgot'?`<form id="forgot-form" class="stack" novalidate><div class="small muted">Du erhältst einen Link zum Zurücksetzen per E-Mail.</div><input class="input" name="email" type="email" placeholder="E-Mail-Adresse"><button class="btn btn-acc" type="submit">Reset-Link anfordern</button><div class="row"><button class="link-btn small" type="button" data-action="auth-tab" data-val="login">Zurück zum Login</button></div></form>`:`<button class="btn btn-google" type="button" data-action="google-login">Mit Google fortfahren</button><div id="auth-err" class="alert alert-err hidden" style="margin:.6rem 0"></div><form id="${tab==='login'?'login-form':'register-form'}" class="stack" style="margin-top:.7rem" novalidate>${tab==='register'?'<input class="input" name="name" placeholder="Name">':''}<input class="input" name="email" type="email" placeholder="E-Mail"><input class="input" name="password" type="password" placeholder="Passwort"><button class="btn btn-primary" type="submit">${tab==='login'?'Einloggen':'Registrieren'}</button></form><div class="row between" style="margin-top:.5rem"><button class="link-btn small" type="button" data-action="auth-tab" data-val="${tab==='login'?'register':'login'}">${tab==='login'?'Konto erstellen':'Zum Login'}</button>${tab==='login'?`<button class="link-btn small" type="button" data-action="auth-tab" data-val="forgot">Passwort vergessen?</button>`:''}</div>`}`);
}

function openPasswordRecoveryModal(){
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">${ic('lock',16)} Neues Passwort setzen</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><form id="pw-recovery-form" class="stack" novalidate><input class="input" name="password" type="password" placeholder="Neues Passwort (min. 8 Zeichen)"><input class="input" name="password2" type="password" placeholder="Passwort wiederholen"><div id="pw-rec-err" class="alert alert-err hidden"></div><button class="btn btn-acc" type="submit">Passwort speichern</button></form>`);
}

function openPlansModal(){
  const activePl=activePlan(),cur=activePl?.slug||'free',hasActive=!!activePl;
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">Memberships &amp; Funktionen</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div>${hasActive?`<div class="alert" style="margin-bottom:.7rem"><span>Aktives Membership: <strong>${esc(activePl.name)}</strong>. Zum Wechseln erst kündigen.</span><button class="btn btn-danger btn-sm" type="button" data-action="cancel-my-mem">Kündigen</button></div>`:''}<div class="stack">${state.plans.filter(p=>p.is_active).map(pl=>{const perks=Array.isArray(pl.perk_list)?pl.perk_list:[],isUltra=pl.rank>=30;return `<div class="plan-card ${isUltra?'ultra-plan':pl.highlighted?'hl':''}"><div class="row between wrap-row"><strong style="font-size:1.05rem;color:${esc(pl.badge_color)}">${esc(pl.name)} (${perks.length} Vorteile)</strong><strong>${fmtPrice(pl.price_cents)}</strong></div><div class="xs muted">${esc(pl.description)} ${pl.discount_percent?`· ${pl.discount_percent}% Rabatt`:''} ${pl.priority_support?'· Priority-Support':''}</div><div class="perk-list">${perks.map(pk=>`<div class="perk-row"><span style="color:var(--ok)">${ic('check',12)}</span><span>${esc(pk)}</span></div>`).join('')}</div>${cur===pl.slug?`<div class="row wrap-row"><span class="status-pill s-approved">Aktiver Plan</span><button class="btn btn-danger btn-sm" type="button" data-action="cancel-my-mem">Kündigen</button></div>`:pl.slug==='free'?'':hasActive?`<span class="xs muted">${ic('lock',11)} Erst aktuelles Membership kündigen.</span>`:`<div class="row wrap-row"><button class="btn btn-acc btn-sm" type="button" data-action="buy-mem-wallet" data-id="${pl.id}">Mit Guthaben kaufen</button><button class="btn btn-ghost btn-sm" type="button" data-action="req-plan" data-id="${pl.id}">Anfragen</button></div>`}</div>`;}).join('')}</div>`);
}

function openPlanEditor(plId){
  const pl=state.plans.find(x=>x.id===plId);if(!pl)return;
  openModal(`<div class="row between" style="margin-bottom:.7rem"><h3 style="margin:0">Plan bearbeiten: ${esc(pl.name)}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><form id="plan-form" data-id="${pl.id}" class="stack" novalidate><div class="grid-2"><label class="xs muted">Name<input class="input" name="name" value="${esc(pl.name)}"></label><label class="xs muted">Preis EUR<input class="input" name="price" value="${(Number(pl.price_cents||0)/100).toFixed(2).replace('.',',')}"></label></div><div class="grid-2"><label class="xs muted">Rabatt %<input class="input" name="discount_percent" type="number" min="0" max="100" value="${pl.discount_percent||0}"></label><label class="xs muted">Laufzeit (Tage)<input class="input" name="duration_days" type="number" min="1" value="${pl.duration_days||30}"></label></div><div class="grid-2"><label class="xs muted">Wallet-Bonus EUR<input class="input" name="wallet_bonus" value="${(Number(pl.wallet_bonus_cents||0)/100).toFixed(2).replace('.',',')}"></label><label class="xs muted">Wartelisten-Prio<input class="input" name="waitlist_priority" type="number" value="${pl.waitlist_priority||0}"></label></div><label class="xs muted">Beschreibung<input class="input" name="description" value="${esc(pl.description||'')}"></label><div class="row wrap-row"><label class="toggle"><input type="checkbox" name="priority_support" ${pl.priority_support?'checked':''}> Priority-Support</label><label class="toggle"><input type="checkbox" name="highlighted" ${pl.highlighted?'checked':''}> Hervorgehoben</label><label class="toggle"><input type="checkbox" name="is_active" ${pl.is_active?'checked':''}> Aktiv</label></div><button class="btn btn-acc" type="submit">Plan speichern</button></form>`);
}

async function openFollowersModal(uid){
  const u=state.pp[uid],{data,error}=await supabase.rpc('get_user_followers_v2',{p_user_id:uid});
  if(error)return toast(fmtErr(error),'err');
  openModal(`<div class="row between" style="margin-bottom:.7rem"><h3 style="margin:0">Follower von ${esc(u?.display_name||'User')} (${(data||[]).length})</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><div class="stack">${(data||[]).map(f=>`<div class="card pad row between wrap-row"><div class="row" style="cursor:pointer" data-action="view-user" data-id="${f.id}">${renderAvatar(f,'avatar-sm')}<div><strong>${esc(f.display_name)}</strong> ${f.is_verified?`<span style="color:var(--acc)">${ic('badge',12)}</span>`:''}<div class="xs muted">@${esc(f.handle||'user')}</div></div></div></div>`).join('')||'<div class="small muted">Noch keine Follower.</div>'}</div>`);
}

function openUserProfileModal(uid){
  const u=state.pp[uid];if(!u)return;
  const f=state.myFollows.has(uid),posts=state.posts.filter(p=>p.author_id===uid);
  openModal(`<div class="row between" style="margin-bottom:.75rem"><div class="row">${renderAvatar(u,'avatar')}<div><strong>${esc(u.display_name)}</strong> ${u.is_verified?`<span style="color:var(--acc)">${ic('badge',13)}</span>`:''}<div class="xs muted">@${esc(u.handle||'user')} · ${esc(u.active_tier||'free')}</div><button class="link-btn xs" type="button" data-action="view-followers" data-id="${u.id}"><strong>${u.follower_count||0}</strong> Follower</button></div></div><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><p class="small">${esc(u.bio||'Keine Bio.')}</p>${state.user&&uid!==state.user.id?`<div class="row" style="margin-bottom:.7rem"><button class="btn ${f?'btn-ghost':'btn-acc'} btn-sm" type="button" data-action="follow" data-id="${uid}">${f?'Folge ich':'Folgen'}</button><button class="btn btn-primary btn-sm" type="button" data-action="req-dm" data-id="${uid}">${ic('msg',13)} ${isAdminRole()?'Direkt schreiben':'DM anfragen'}</button></div>`:''}<div class="stack">${posts.map(p=>`<div class="post-card"><div class="small">${esc(p.body)}</div></div>`).join('')||'<div class="xs muted">Keine Beiträge.</div>'}</div>`);
}

function openAdminUserModal(uid){
  const p=state.admin.profiles.find(x=>x.id===uid);if(!p)return;const isSelf=p.id===state.user.id,curFollowers=state.pp[p.id]?.follower_count||0;
  openModal(`<div class="row between" style="margin-bottom:.7rem"><h3 style="margin:0">${esc(p.display_name)}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><form id="admin-user-form" data-id="${p.id}" class="stack" novalidate><div class="grid-2"><label class="xs muted">Rolle<select name="role">${state.roles.map(r=>`<option value="${r.slug}" ${p.role===r.slug?'selected':''}>${esc(r.label)}</option>`).join('')}</select></label><label class="xs muted">Handle (Admin)<input class="input" name="handle" value="${esc(p.handle||'')}"></label></div><div class="grid-2"><label class="xs muted">Max. Events<input class="input" name="max_events" type="number" value="${p.max_events??10}"></label>${isAdminRole()?`<label class="xs muted">Follower anpassen (Aktuell: ${curFollowers})<input class="input" name="manual_follower_count" type="number" value="${p.manual_follower_count??''}" placeholder="Leer = echt"></label>`:'<div></div>'}</div><div class="grid-2"><label class="xs muted">Passwort neu setzen<input class="input" name="new_password" type="password" placeholder="Min. 8 Zeichen"></label><label class="xs muted">Stumm bis<input class="input" name="muted_until" type="datetime-local" value="${toLocalInput(p.muted_until)}"></label></div><div class="grid-2"><label class="xs muted">Gesperrt bis (leer = dauerhaft)<input class="input" name="banned_until" type="datetime-local" value="${toLocalInput(p.banned_until)}"></label><label class="xs muted">Sperrgrund<input class="input" name="ban_reason" value="${esc(p.ban_reason||'')}"></label></div><div class="row wrap-row"><label class="toggle"><input type="checkbox" name="chat_restricted" ${p.chat_restricted?'checked':''} ${isSelf?'disabled':''}> Chat sperren</label><label class="toggle"><input type="checkbox" name="can_use_event_chat" ${p.can_use_event_chat!==false?'checked':''}> Event-Chat</label><label class="toggle"><input type="checkbox" name="can_use_dm" ${p.can_use_dm!==false?'checked':''}> DMs</label><label class="toggle"><input type="checkbox" name="is_verified" ${p.is_verified?'checked':''}> Haken</label><label class="toggle"><input type="checkbox" name="is_banned" ${p.is_banned?'checked':''} ${isSelf?'disabled':''}> Gesperrt</label></div><div class="perm-grid">${PERM_DEFS.map(([k,l])=>{const ov=p.permissions?.[k];return `<div class="perm-row"><span>${l}</span><select name="perm_${k}"><option value="inherit" ${ov===undefined?'selected':''}>Standard</option><option value="true" ${ov===true?'selected':''}>Erlaubt</option><option value="false" ${ov===false?'selected':''}>Verweigert</option></select></div>`;}).join('')}</div><label class="xs muted">Interne Admin-Notiz<textarea class="input" name="admin_notes" rows="2">${esc(p.admin_notes||'')}</textarea></label><div class="row wrap-row"><button class="btn btn-primary btn-sm" type="submit">Speichern</button>${isAdminRole()&&!isSelf?`<button class="btn btn-ghost btn-sm" type="button" data-action="admin-dm" data-id="${p.id}">${ic('msg',12)} Direkt anschreiben</button>`:''}<button class="btn btn-ghost btn-sm" type="button" data-action="adj-bal" data-id="${p.id}">Guthaben +/-</button><button class="btn btn-ghost btn-sm" type="button" data-action="reset-strikes" data-id="${p.id}">Strikes reset</button>${p.membership_tier&&p.membership_tier!=='free'?`<button class="btn btn-danger btn-sm" type="button" data-action="revoke-mem" data-id="${p.id}">Membership weg</button>`:''}${!isSelf?`<button class="btn btn-danger btn-sm" type="button" data-action="del-user" data-id="${p.id}">User löschen</button>`:''}</div></form>`);
}

async function refreshDmChat(rid){
  const box=document.getElementById('dm-box');if(!box)return;
  const{data,error}=await supabase.from('dm_messages').select('*').eq('request_id',rid).order('created_at',{ascending:true});
  if(error){box.innerHTML=`<div class="xs muted">${esc(fmtErr(error))}</div>`;return;}
  box.innerHTML=(data||[]).map(m=>`<div class="chat-msg ${m.sender_id===state.user.id?'staff':''}"><div class="row between"><div class="row">${renderAvatar(state.pp[m.sender_id],'avatar-sm')}<strong class="xs">${esc(state.pp[m.sender_id]?.display_name||'User')}</strong></div><button class="link-btn" type="button" data-action="report" data-type="dm" data-id="${m.id}">${ic('flag',11)}</button></div><div class="small" style="margin-top:.2rem">${esc(m.body)}</div></div>`).join('')||'<div class="xs muted">Leer</div>';
  box.scrollTop=box.scrollHeight;
}
async function openDmModal(rid){state.openDmId=rid;openModal(`<div class="row between" style="margin-bottom:.6rem"><h3 style="margin:0">Direktnachrichten</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><div id="dm-box" class="chat-box" style="margin-bottom:.6rem"></div><form id="dm-form" data-id="${rid}" class="row" novalidate><input class="input" name="body" placeholder="Nachricht..."><button class="btn btn-acc btn-sm" type="submit">${ic('send',14)}</button></form>`);await refreshDmChat(rid);}

async function refreshTicketChat(tid){
  const box=document.getElementById('sup-msgs');if(!box)return;
  const{data,error}=await supabase.from('support_messages').select('*').eq('ticket_id',tid).order('created_at',{ascending:true});
  if(error){box.innerHTML=`<div class="xs muted">${esc(fmtErr(error))}</div>`;return;}
  box.innerHTML=(data||[]).map(m=>`<div class="chat-msg ${m.is_internal?'internal':m.is_staff?'staff':''}"><div class="row between"><strong class="xs">${esc(state.pp[m.sender_id]?.display_name||'User')} ${m.is_internal?'(Intern)':m.is_staff?'(Support)':''}</strong><button class="link-btn" type="button" data-action="report" data-type="support_message" data-id="${m.id}">${ic('flag',11)}</button></div><div class="small">${esc(m.body)}</div></div>`).join('')||'<div class="xs muted">Leer</div>';
  box.scrollTop=box.scrollHeight;
}
async function openTicketModal(tid){
  state.openTicketId=tid;
  const t=state.myTickets.find(x=>x.id===tid)||state.admin.tickets.find(x=>x.id===tid);if(!t)return;
  state.openTicketMeta=`${t.status}|${t.priority}`;
  const staff=hasPerm('manage_support')||isAdminRole(),closed=t.status==='closed';
  openModal(`<div class="row between" style="margin-bottom:.65rem"><div><h3 style="margin:0">${esc(t.subject)}</h3><div class="xs muted">${esc(t.category)} · ${esc(t.priority)} · ${esc(t.status)}</div></div><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div>${staff?`<div class="row wrap-row" style="margin-bottom:.65rem"><select id="tk-status" data-id="${t.id}" style="width:auto"><option value="open" ${t.status==='open'?'selected':''}>Offen</option><option value="in_progress" ${t.status==='in_progress'?'selected':''}>In Bearbeitung</option><option value="waiting" ${t.status==='waiting'?'selected':''}>Wartet</option><option value="closed" ${t.status==='closed'?'selected':''}>Geschlossen</option></select><select id="tk-prio" data-id="${t.id}" style="width:auto"><option value="low" ${t.priority==='low'?'selected':''}>Niedrig</option><option value="normal" ${t.priority==='normal'?'selected':''}>Normal</option><option value="high" ${t.priority==='high'?'selected':''}>Hoch</option><option value="urgent" ${t.priority==='urgent'?'selected':''}>Dringend</option></select></div>`:''}<div id="sup-msgs" class="chat-box" style="margin-bottom:.65rem"></div>${closed?`<div class="ticket-closed-bar">${ic('lock',14)} Ticket geschlossen – Chatten deaktiviert.${staff?` <button class="btn btn-ghost btn-sm" style="margin-left:.5rem" type="button" data-action="reopen-tk" data-id="${t.id}">Wieder öffnen</button>`:''}</div>`:`<form id="sup-msg-form" data-id="${tid}" class="stack" novalidate><textarea class="input" name="body" rows="2" placeholder="Nachricht schreiben..."></textarea><div class="row between wrap-row">${staff?`<label class="toggle"><input type="checkbox" name="is_internal"> Interne Notiz</label>`:'<span></span>'}<button class="btn btn-acc btn-sm" type="submit">${ic('send',14)} Senden</button></div></form>`}`);
  await refreshTicketChat(tid);
}

// LISTENERS
window.addEventListener('resize',updateChrome);
document.getElementById('bottomnav').addEventListener('click',e=>{const b=e.target.closest('[data-nav]');if(!b)return;state.view=b.dataset.nav;render();scrollTo({top:0,behavior:'smooth'});});
document.getElementById('btn-auth').addEventListener('click',()=>state.user?(state.view='profile',render()):openAuthModal('login'));
document.getElementById('btn-notif').addEventListener('click',async()=>{if(!state.user)return openAuthModal('login');await supabase.from('notifications').update({is_read:true}).eq('user_id',state.user.id).eq('is_read',false);state.notifications.forEach(n=>n.is_read=true);updateChrome();openModal(`<div class="row between"><h3>Mitteilungen</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><div class="stack" style="margin-top:.6rem">${state.notifications.map(n=>`<div class="card pad"><strong>${esc(n.title)}</strong><div class="xs muted">${esc(n.body)}</div></div>`).join('')||'<div class="xs muted">Leer</div>'}</div>`);});
document.body.addEventListener('input',e=>{
  if(e.target.id==='search-input'){state.q=e.target.value;renderEvents(true);const x=document.getElementById('search-input');if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length);}}
  if(e.target.id==='social-q'){state.socialQ=e.target.value;renderCommunity(true);const x=document.getElementById('social-q');if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length);}}
  if(e.target.id==='user-q'){state.userQ=e.target.value;renderAdmin(true);const x=document.getElementById('user-q');if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length);}}
  if(e.target.id==='log-q'){state.logQ=e.target.value;renderAdmin(true);const x=document.getElementById('log-q');if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length);}}
  if(e.target.id==='att-q'){state.attQ=e.target.value;renderAttTable();}
  if(e.target.closest('#book-form'))updatePriceBox(e.target.closest('#book-form').dataset.ev);
});
document.body.addEventListener('change',async e=>{
  if(e.target.id==='att-status'){state.attStatus=e.target.value;renderAttTable();}
  if(e.target.closest('#book-form'))updatePriceBox(e.target.closest('#book-form').dataset.ev);
  if(e.target.id==='tk-status'){const{error}=await supabase.from('support_tickets').update({status:e.target.value,updated_at:new Date().toISOString()}).eq('id',e.target.dataset.id);if(error)return toast(fmtErr(error),'err');toast('Ticket-Status gespeichert','ok');await loadData(true);await openTicketModal(e.target.dataset.id);}
  if(e.target.id==='tk-prio'){const{error}=await supabase.from('support_tickets').update({priority:e.target.value,updated_at:new Date().toISOString()}).eq('id',e.target.dataset.id);if(error)return toast(fmtErr(error),'err');toast('Priorität gespeichert','ok');await loadData(true);}
});

document.body.addEventListener('click',async e=>{
  if(e.target.dataset.close==='1'&&e.target.classList.contains('modal-backdrop'))return closeModal();
  if(e.target.closest('button[data-close]'))return closeModal();
  if(e.target.dataset.preset!==undefined){const f=document.getElementById('ev-form');if(f)f.elements.image_url.value=e.target.dataset.preset;return;}
  const el=e.target.closest('[data-action]');if(!el)return;
  const a=el.dataset.action,id=el.dataset.id;if(a==='fav'||a==='like-news')e.stopPropagation();
  try{
    if(a==='go-wallet'){state.view='profile';render();}
    else if(a==='go-support'){state.view='support';render();}
    else if(a==='go-news'){state.view='news';render();}
    else if(a==='ncat'){state.newsCat=el.dataset.val;renderNews(true);}
    else if(a==='view-news')openNewsModal(id);
    else if(a==='new-news')openNewsEditor(null);
    else if(a==='edit-news')openNewsEditor(state.news.find(x=>x.id===id));
    else if(a==='tog-news-pin'){const{error}=await supabase.from('app_news').update({is_pinned:el.dataset.on!=='true',updated_at:new Date().toISOString()}).eq('id',id);if(error)throw error;await loadData(true);}
    else if(a==='tog-news-pub'){const{error}=await supabase.from('app_news').update({is_published:el.dataset.on!=='true',updated_at:new Date().toISOString()}).eq('id',id);if(error)throw error;await loadData(true);}
    else if(a==='del-news'){if(!confirm('News wirklich löschen?'))return;const{error}=await supabase.from('app_news').delete().eq('id',id);if(error)throw error;closeModal();toast('News gelöscht','ok');await loadData(true);}
    else if(a==='like-news'){if(!state.user)return openAuthModal('login');const lk=state.newsLikes.some(l=>l.news_id===id&&l.user_id===state.user.id);const r=lk?await supabase.from('app_news_likes').delete().eq('news_id',id).eq('user_id',state.user.id):await supabase.from('app_news_likes').insert({news_id:id,user_id:state.user.id});if(r.error)throw r.error;await loadData(true);}
    else if(a==='open-org-apply')openOrganizerApplyModal();
    else if(a==='orgf'){state.orgFilter=el.dataset.val;renderAdmin(true);}
    else if(a==='tog-org-open'){const next=el.dataset.on!=='true';const{error}=await supabase.rpc('set_organizer_applications_open',{p_open:next});if(error)throw error;toast(next?'Bewerbungsmenü aktiviert':'Bewerbungsmenü deaktiviert','ok');await loadData(true);}
    else if(a==='open-org-review')openOrgReviewModal(id,el.dataset.ok==='1');
    else if(a==='view-followers')await openFollowersModal(id);
    else if(a==='admin-dm'){const{data:reqId,error}=await supabase.rpc('open_direct_admin_dm',{p_recipient_id:id});if(error)throw error;closeModal();await openDmModal(reqId);}
    else if(a==='uf'){state.userFilter=el.dataset.val;renderAdmin(true);}
    else if(a==='repf'){state.repFilter=el.dataset.val;renderAdmin(true);}
    else if(a==='res-rep'){const{error}=await supabase.from('reports').update({status:el.dataset.st,resolved_by:state.user.id}).eq('id',id);if(error)throw error;toast('Meldung aktualisiert','ok');await loadData(true);}
    else if(a==='del-rep-target'){
      if(!confirm('Gemeldeten Inhalt wirklich löschen?'))return;
      const t=el.dataset.type,tid=el.dataset.tid;let delErr=null;
      if(t==='comment')({error:delErr}=await supabase.from('comments').delete().eq('id',tid));
      else if(t==='event')({error:delErr}=await supabase.from('events').delete().eq('id',tid));
      else if(t==='post')({error:delErr}=await supabase.from('profile_posts').delete().eq('id',tid));
      else if(t==='event_message')({error:delErr}=await supabase.from('event_messages').delete().eq('id',tid));
      else if(t==='dm')({error:delErr}=await supabase.from('dm_messages').delete().eq('id',tid));
      else if(t==='support_message')({error:delErr}=await supabase.from('support_messages').delete().eq('id',tid));
      if(delErr)throw delErr;
      await supabase.from('reports').update({status:'resolved',resolved_by:state.user.id}).eq('id',id);
      toast('Ziel gelöscht & Meldung erledigt','ok');await loadData(true);
    }
    else if(a==='del-poll'){if(!confirm('Umfrage löschen?'))return;const{error}=await supabase.from('event_polls').delete().eq('id',id);if(error)throw error;toast('Umfrage gelöscht','ok');await refreshEventPolls(state.openEventId);}
    else if(a==='tog-ultra'){const{error}=await supabase.from('events').update({is_ultra:el.dataset.on!=='true'}).eq('id',id);if(error)throw error;toast('Ultra-Status aktualisiert','ok');await loadData(true);}
    else if(a==='tog-feat'){const{error}=await supabase.from('events').update({is_featured:el.dataset.on!=='true'}).eq('id',id);if(error)throw error;toast('Highlight aktualisiert','ok');await loadData(true);}
    else if(a==='edit-plan')openPlanEditor(id);
    else if(a==='exp-backup'){dlFile(`eventapp-backup-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({events:state.events,news:state.news,profiles:state.admin.profiles,reports:state.admin.reports,announcements:state.announcements,settings:state.settings,plans:state.plans,organizer_applications:state.admin.orgApps},null,2),'application/json');toast('JSON-Backup gespeichert','ok');}
    else if(a==='exp-users-csv'){dlFile('users.csv',['ID;Name;Handle;Rolle;GuthabenEUR;Plan;Gesperrt;Strikes',...(state.admin.profiles||[]).map(p=>`${p.id};"${(p.display_name||'').replace(/"/g,'""')}";${p.handle||''};${p.role};${(Number(p.balance_cents||0)/100).toFixed(2)};${p.membership_tier||'free'};${p.is_banned};${p.word_strikes||0}`)].join('\n'),'text/csv');toast('User CSV gespeichert','ok');}
    else if(a==='exp-events-csv'){dlFile('events.csv',['ID;Titel;Kategorie;Format;Status;Ultra;Start;Kapazitaet;PreisEUR',...(state.events||[]).map(ev=>`${ev.id};"${(ev.title||'').replace(/"/g,'""')}";${ev.category};${ev.event_format||'in_person'};${ev.status};${ev.is_ultra};${ev.starts_at};${ev.capacity};${(Number(ev.price_cents||0)/100).toFixed(2)}`)].join('\n'),'text/csv');toast('Events CSV gespeichert','ok');}
    else if(a==='toggle-banners'){localStorage.setItem('ea_hide_banners',localStorage.getItem('ea_hide_banners')==='1'?'0':'1');updateChrome();renderProfile(true);}
    else if(a==='reopen-tk'){const{error}=await supabase.from('support_tickets').update({status:'open',updated_at:new Date().toISOString()}).eq('id',id);if(error)throw error;toast('Ticket wieder geöffnet','ok');await loadData(true);await openTicketModal(id);}
    else if(a==='save-event')await saveEventForm();
    else if(a==='print')window.print();
    else if(a==='scan-qr')await openQRScanner(id);
    else if(a==='close-scan'){stopScanner();await openAttendeesModal(state.attEventId,true);}
    else if(a==='promo-rand'){const inp=document.getElementById('promo-new-code');if(inp)inp.value='SAVE'+Math.random().toString(36).slice(2,6).toUpperCase();}
    else if(a==='promo-add'){const c=(document.getElementById('promo-new-code')?.value||'').trim().toUpperCase().replace(/[^A-Z0-9_-]/g,'');const pct=Math.min(100,Math.max(1,Number(document.getElementById('promo-new-pct')?.value)||0));const hid=document.getElementById('promo-hidden');if(!c||!hid)return toast('Bitte Code eingeben','err');const list=hid.value.split('\n').map(l=>l.trim()).filter(l=>l&&!l.startsWith(c+'|'));list.push(`${c}|${pct}`);hid.value=list.join('\n');document.getElementById('promo-new-code').value='';renderPromoChips();}
    else if(a==='promo-rm'){const hid=document.getElementById('promo-hidden');if(!hid)return;hid.value=hid.value.split('\n').map(l=>l.trim()).filter(l=>l&&!l.startsWith(el.dataset.val+'|')).join('\n');renderPromoChips();}
    else if(a==='wc-rand'){const inp=document.getElementById('wc-code-inp');if(inp)inp.value=randCode('GIFT');}
    else if(a==='copy-wc'){try{await navigator.clipboard.writeText(el.dataset.code);toast('Code kopiert','ok');}catch{prompt('Code:',el.dataset.code);}}
    else if(a==='tog-wc'){const{error}=await supabase.from('wallet_codes').update({is_active:el.dataset.on!=='true'}).eq('id',id);if(error)throw error;await loadData(true);}
    else if(a==='del-wc'){if(!confirm('Code löschen?'))return;const{error}=await supabase.from('wallet_codes').delete().eq('id',id);if(error)throw error;await loadData(true);}
    else if(a==='tog-ann'){const{error}=await supabase.from('announcements').update({is_active:el.dataset.on!=='true'}).eq('id',id);if(error)throw error;await loadData(true);}
    else if(a==='del-ann'){if(!confirm('Löschen?'))return;const{error}=await supabase.from('announcements').delete().eq('id',id);if(error)throw error;await loadData(true);}
    else if(a==='rev-ev'){const ok=el.dataset.ok==='1',note=ok?'':(prompt('Grund:')||'');const{error}=await supabase.rpc('review_event',{p_event_id:id,p_approve:ok,p_note:note});if(error)throw error;toast(ok?'Freigegeben':'Abgelehnt','ok');await loadData(true);}
    else if(a==='adm-cancel-bk'){const reason=prompt('Grund (optional):')||'Vom Team storniert';const refund=confirm('Falls bezahlt: Betrag automatisch ins Guthaben erstatten?');const{error}=await supabase.rpc('admin_cancel_booking',{p_booking_id:id,p_refund_wallet:refund,p_reason:reason});if(error)throw error;toast('Storniert','ok');await openAttendeesModal(el.dataset.ev,true);}
    else if(a==='cancel-all-ev'){if(!confirm('Alle Buchungen dieses Events stornieren & erstatten?'))return;const reason=prompt('Absage-Grund:')||'Event abgesagt';const{data,error}=await supabase.rpc('admin_cancel_all_event_bookings',{p_event_id:id,p_reason:reason});if(error)throw error;toast(`${data} Buchungen storniert`,'ok');await loadData(true);}
    else if(a==='cat'){state.cat=el.dataset.val;renderEvents(true);}
    else if(a==='ctab'){state.commTab=el.dataset.val;renderCommunity(true);}
    else if(a==='atab'){state.adminTab=el.dataset.val;renderAdmin(true);}
    else if(a==='dtab'){state.detailTab=el.dataset.val;await openDetailModal(state.openEventId,true);}
    else if(a==='open-login')openAuthModal('login');
    else if(a==='auth-tab')openAuthModal(el.dataset.val);
    else if(a==='google-login')await signInWithGoogle();
    else if(a==='open-plans')openPlansModal();
    else if(a==='detail')await openDetailModal(id);
    else if(a==='view-user')openUserProfileModal(id);
    else if(a==='ics'){const ev=state.events.find(x=>x.id===id);if(ev)exportICS(ev);}
    else if(a==='share'){const ev=state.events.find(x=>x.id===id);if(ev)await shareEvent(ev);}
    else if(a==='csv')await exportCSV(id);
    else if(a==='attendees')await openAttendeesModal(id);
    else if(a==='staff')await openStaffModal(id);
    else if(a==='rm-staff'){const{error}=await supabase.from('event_staff').delete().eq('event_id',el.dataset.ev).eq('user_id',el.dataset.uid);if(error)throw error;await openStaffModal(el.dataset.ev);}
    else if(a==='broadcast')openModal(`<div class="row between"><h3>Broadcast</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><form id="bc-form" data-id="${id}" class="stack" novalidate><input class="input" name="title" placeholder="Betreff"><textarea class="input" name="body" rows="3" placeholder="Nachricht..."></textarea><button class="btn btn-acc" type="submit">Senden</button></form>`);
    else if(a==='dup-event'){const ev=state.events.find(x=>x.id===id);if(!ev)return;const{id:_i,created_at:_c,updated_at:_u,reviewed_by:_rb,reviewed_at:_ra,review_note:_rn,host_edit_count:_h,last_host_edit_at:_lh,...rest}=ev;const{error}=await supabase.from('events').insert({...rest,title:ev.title+' (Kopie)',status:'draft',is_ultra:false,created_by:state.user.id});if(error)throw error;toast('Dupliziert','ok');await loadData(true);}
    else if(a==='qchk'){const{error}=await supabase.rpc('checkin_ticket',{p_event_id:el.dataset.ev,p_ticket_code:el.dataset.code});if(error)throw error;toast('Eingecheckt','ok');await openAttendeesModal(el.dataset.ev,true);}
    else if(a==='unchk'){const{error}=await supabase.rpc('undo_checkin',{p_booking_id:id});if(error)throw error;toast('Check-in entfernt');await openAttendeesModal(state.attEventId,true);}
    else if(a==='app-bk'){const{error}=await supabase.rpc('approve_booking',{p_booking_id:id,p_approve:el.dataset.ok==='1'});if(error)throw error;await openAttendeesModal(state.attEventId,true);}
    else if(a==='mark-paid'){const ref=prompt('Zahlungsreferenz:')||'';const{error}=await supabase.rpc('mark_booking_paid',{p_booking_id:id,p_ref:ref});if(error)throw error;toast('Bezahlt & Host ausgezahlt','ok');await loadData(true);if(el.dataset.ev)await openAttendeesModal(el.dataset.ev,true);}
    else if(a==='vote-poll'){if(!state.user)return openAuthModal('login');const{error}=await supabase.from('event_poll_votes').upsert({poll_id:el.dataset.poll,user_id:state.user.id,option_index:Number(el.dataset.idx)});if(error)throw error;await refreshEventPolls(state.openEventId);}
    else if(a==='pin-msg'){const{error}=await supabase.from('event_messages').update({is_pinned:el.dataset.pin==='true'}).eq('id',id);if(error)throw error;await refreshEventChat(state.openEventId);}
    else if(a==='del-msg'){const{error}=await supabase.from('event_messages').delete().eq('id',id);if(error)throw error;await refreshEventChat(state.openEventId);}
    else if(a==='del-comment'){const{error}=await supabase.from('comments').delete().eq('id',id);if(error)throw error;await openDetailModal(el.dataset.ev,true);}
    else if(a==='report'){
      if(!state.user)return openAuthModal('login');
      const r=prompt('Grund für Meldung:');if(!r?.trim())return;
      const type=el.dataset.type,tid=id;let snap='';
      if(type==='comment')snap=el.closest('.card')?.querySelector('.small')?.innerText||'';
      else if(type==='post')snap=el.closest('.post-card')?.querySelector('[style*="white-space"]')?.innerText||'';
      else if(type==='event'){const ev=state.events.find(x=>x.id===tid);snap=ev?`${ev.title}: ${ev.description||''}`:'';}
      else if(type.includes('message')||type==='dm')snap=el.closest('.chat-msg')?.querySelector('.small')?.innerText||'';
      const{error}=await supabase.from('reports').insert({reporter_id:state.user.id,target_type:type,target_id:tid,reason:r.trim(),target_snapshot:snap||null});
      if(error)throw error;toast('Gemeldet','ok');
    }
    else if(a==='follow'){if(!state.user)return openAuthModal('login');const r=state.myFollows.has(id)?await supabase.from('follows').delete().eq('follower_id',state.user.id).eq('organizer_id',id):await supabase.from('follows').insert({follower_id:state.user.id,organizer_id:id});if(r.error)throw r.error;await loadData(true);}
    else if(a==='req-dm'){if(!state.user)return openAuthModal('login');if(isAdminRole()){const{data:reqId,error}=await supabase.rpc('open_direct_admin_dm',{p_recipient_id:id});if(error)throw error;await openDmModal(reqId);return;}const intro=prompt('Nachricht:')||'Hallo!';const{error}=await supabase.from('dm_requests').insert({sender_id:state.user.id,recipient_id:id,intro_message:intro,status:'pending'});if(error)throw error;toast('Anfrage gesendet','ok');await loadData(true);}
    else if(a==='ans-dm'){const{error}=await supabase.from('dm_requests').update({status:el.dataset.st,updated_at:new Date().toISOString()}).eq('id',id);if(error)throw error;await loadData(true);}
    else if(a==='open-dm')await openDmModal(id);
    else if(a==='like-post'){if(!state.user)return openAuthModal('login');const lk=state.allLikes.some(l=>l.post_id===id&&l.user_id===state.user.id);const r=lk?await supabase.from('post_likes').delete().eq('post_id',id).eq('user_id',state.user.id):await supabase.from('post_likes').insert({post_id:id,user_id:state.user.id});if(r.error)throw r.error;await loadData(true);}
    else if(a==='del-post'){const{error}=await supabase.from('profile_posts').delete().eq('id',id);if(error)throw error;await loadData(true);}
    else if(a==='fav'){if(!state.user)return openAuthModal('login');const r=state.myFavs.has(id)?await supabase.from('favorites').delete().eq('user_id',state.user.id).eq('event_id',id):await supabase.from('favorites').insert({user_id:state.user.id,event_id:id});if(r.error)throw r.error;if(state.myFavs.has(id))state.myFavs.delete(id);else state.myFavs.add(id);render(true);}
    else if(a==='book'){if(!state.user)return openAuthModal('login');const f=document.getElementById('book-form'),d=Object.fromEntries(new FormData(f).entries());const{data,error}=await supabase.rpc('book_event_v2',{p_event_id:id,p_seats:Number(d.seats)||1,p_tier_name:d.tier||null,p_promo_code:d.promo?.trim().toUpperCase()||null,p_invite_code:d.invite||null,p_custom_answer:d.answer||'',p_show_on_board:!!f.elements.show_on_board?.checked});if(error)return showErr('book-err',fmtErr(error));toast(data.status==='awaiting_payment'?'Reserviert - jetzt bezahlen':'Gebucht','ok');await loadData(true);await openDetailModal(id,true);}
    else if(a==='pay-wallet'){const{error}=await supabase.rpc('pay_booking_with_wallet',{p_booking_id:id});if(error)throw error;toast('Mit Guthaben bezahlt!','ok');closeModal();await loadData(true);}
    else if(a==='cancel-my-mem'){if(!confirm('Aktives Membership sofort kündigen?'))return;const{error}=await supabase.rpc('cancel_my_membership');if(error)throw error;toast('Membership gekündigt','ok');closeModal();await loadData(true);}
    else if(a==='buy-mem-wallet'){const{error}=await supabase.rpc('buy_membership_with_wallet',{p_plan_id:id});if(error)throw error;toast('Membership aktiv!','ok');closeModal();await loadData(true);}
    else if(a==='req-plan'){if(!state.user)return openAuthModal('login');const{error}=await supabase.from('membership_requests').insert({user_id:state.user.id,plan_id:id,status:'pending',payment_note:prompt('Hinweis:')||''});if(error)throw error;toast('Angefragt','ok');await loadData(true);}
    else if(a==='rev-mem'){const{error}=await supabase.rpc('review_membership_request',{p_req_id:id,p_approve:el.dataset.ok==='1',p_days:Number(el.dataset.days),p_admin_note:''});if(error)throw error;toast('Aktualisiert','ok');await loadData(true);}
    else if(a==='revoke-mem'){if(!confirm('Entfernen?'))return;const{error}=await supabase.rpc('revoke_membership',{p_user_id:id,p_note:'Admin'});if(error)throw error;closeModal();toast('Entfernt','ok');await loadData(true);}
    else if(a==='rev-topup'){const{error}=await supabase.rpc('review_topup_request',{p_req_id:id,p_approve:el.dataset.ok==='1'});if(error)throw error;toast('Aktualisiert','ok');await loadData(true);}
    else if(a==='adj-bal'){const r=prompt('Betrag EUR (z.B. 20 oder -5):');if(!r)return;const cents=Math.round(parseEuro(r)*100);if(Number.isNaN(cents))throw new Error('Ungültiger Betrag');const{error}=await supabase.rpc('admin_adjust_balance',{p_user_id:id,p_delta_cents:cents,p_note:'Admin'});if(error)throw error;closeModal();toast('Guthaben angepasst','ok');await loadData(true);}
    else if(a==='reset-strikes'){const{error}=await supabase.rpc('admin_reset_strikes',{p_user_id:id});if(error)throw error;closeModal();toast('Strikes zurückgesetzt','ok');await loadData(true);}
    else if(a==='del-user'){if(!confirm('User löschen?'))return;await callServerApi('/admin-delete-user',{method:'POST',body:JSON.stringify({user_id:id})});closeModal();toast('User gelöscht','ok');await loadData(true);}
    else if(a==='create-user')openModal(`<div class="row between"><h3>Neuer User</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><form id="cu-form" class="stack" novalidate><input class="input" name="display_name" placeholder="Name"><input class="input" name="email" type="email" placeholder="E-Mail"><input class="input" name="password" type="password" placeholder="Passwort (min. 8)"><select name="role">${state.roles.map(r=>`<option value="${r.slug}">${esc(r.label)}</option>`).join('')}</select><div id="cu-err" class="alert alert-err hidden"></div><button class="btn btn-acc" type="submit">Erstellen</button></form>`);
    else if(a==='edit-user')openAdminUserModal(id);
    else if(a==='new-event')openEventEditor(null);
    else if(a==='edit-event')openEventEditor(state.events.find(x=>x.id===id));
    else if(a==='del-event'){if(!confirm('Event löschen?'))return;const{error}=await supabase.from('events').delete().eq('id',id);if(error)throw error;toast('Event gelöscht','ok');await loadData(true);}
    else if(a==='qr'){const b=state.myBookings.find(x=>x.id===id);if(b){openModal(`<div class="stack" style="align-items:center;text-align:center"><div class="row between" style="width:100%"><h3>Ticket</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><div class="qr-box">${drawQR(b.ticket_code)}</div><code style="font-size:1.1rem;font-weight:900">${esc(b.ticket_code)}</code><div class="xs muted">${b.seats}x ${esc(b.tier_name||'Standard')}</div></div>`);renderScannableQR(b.ticket_code,modalRoot.querySelector('.qr-box'));}}
    else if(a==='cancel-bk'){if(!confirm('Stornieren?'))return;const{error}=await supabase.rpc('cancel_booking',{p_booking_id:id});if(error)throw error;toast('Buchung storniert','ok');await loadData(true);}
    else if(a==='open-ticket')await openTicketModal(id);
    else if(a==='new-ticket')openModal(`<div class="row between"><h3>Neues Ticket</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><form id="ticket-form" class="stack" novalidate><input class="input" name="subject" placeholder="Betreff"><textarea class="input" name="body" rows="3" placeholder="Nachricht..."></textarea><button class="btn btn-acc" type="submit">Senden</button></form>`);
    else if(a==='del-bw'){const{error}=await supabase.from('blocked_words').delete().eq('id',id);if(error)throw error;await loadData(true);}
    else if(a==='new-role'||a==='edit-role'){const rl=a==='edit-role'?state.roles.find(x=>x.slug===el.dataset.slug):null;openModal(`<div class="row between"><h3>Rolle</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">${ic('x',14)}</button></div><form id="role-form" class="stack" novalidate><input class="input" name="slug" value="${esc(rl?.slug||'')}" ${rl?'readonly':''} placeholder="slug"><input class="input" name="label" value="${esc(rl?.label||'')}" placeholder="Name"><input class="input" name="rank" type="number" value="${rl?.rank??15}"><div class="perm-grid">${PERM_DEFS.map(([k,l])=>`<label class="toggle perm-row"><span>${l}</span><input type="checkbox" name="rp_${k}" ${rl?.permissions?.[k]?'checked':''}></label>`).join('')}</div><button class="btn btn-acc" type="submit">Speichern</button></form>`);}
    else if(a==='toggle-dark'){document.body.classList.toggle('dark');localStorage.setItem('ea_dark',document.body.classList.contains('dark')?'1':'0');render(true);}
    else if(a==='logout'){await supabase.auth.signOut();state.view='events';await loadData(true);}
    else if(a==='delete-account'){if(!confirm('Account unwiderruflich löschen?'))return;await callServerApi('/delete-account',{method:'POST'});await supabase.auth.signOut();await loadData(true);}
  }catch(err){toast(fmtErr(err),'err');}
});

document.body.addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target;if(f.id==='ev-form')return saveEventForm();
  const d=Object.fromEntries(new FormData(f).entries());
  try{
    if(f.id==='login-form'){const{error}=await supabase.auth.signInWithPassword({email:d.email.trim(),password:d.password});if(error)return showErr('auth-err',fmtErr(error));closeModal();await loadData(true);}
    else if(f.id==='register-form'){const{error}=await supabase.auth.signUp({email:d.email.trim(),password:d.password,options:{data:{display_name:d.name.trim()}}});if(error)return showErr('auth-err',fmtErr(error));closeModal();toast('Registriert','ok');await loadData(true);}
    else if(f.id==='forgot-form'){if(!d.email?.trim())return toast('E-Mail eingeben','err');const{error}=await supabase.auth.resetPasswordForEmail(d.email.trim(),{redirectTo:location.origin+location.pathname});if(error)throw error;closeModal();toast('Reset-Link per E-Mail gesendet!','ok');}
    else if(f.id==='pw-recovery-form'){if(!d.password||d.password.length<8)return showErr('pw-rec-err','Min. 8 Zeichen.');if(d.password!==d.password2)return showErr('pw-rec-err','Passwörter stimmen nicht überein.');const{error}=await supabase.auth.updateUser({password:d.password});if(error)return showErr('pw-rec-err',fmtErr(error));closeModal();toast('Neues Passwort gespeichert!','ok');}
    else if(f.id==='news-form'){if(!d.title?.trim()||!d.body?.trim())throw new Error('Titel & Text erforderlich.');const payload={title:d.title.trim(),summary:(d.summary||'').trim(),body:d.body.trim(),category:d.category||'Update',version_tag:(d.version_tag||'').trim()||null,image_url:safeUrl(d.image_url)||null,is_published:!!f.elements.is_published?.checked,is_pinned:!!f.elements.is_pinned?.checked,updated_at:new Date().toISOString()};const{error}=d.id?await supabase.from('app_news').update(payload).eq('id',d.id):await supabase.from('app_news').insert({...payload,author_id:state.user.id});if(error)throw error;closeModal();toast('News gespeichert','ok');await loadData(true);}
    else if(f.id==='org-app-form'){if(!d.brand_name?.trim()||d.brand_name.trim().length<2)return showErr('org-app-err','Veranstaltername min. 2 Zeichen.');if(!d.event_concept?.trim()||d.event_concept.trim().length<15)return showErr('org-app-err','Konzept min. 15 Zeichen.');const{error}=await supabase.rpc('submit_organizer_application',{p_brand_name:d.brand_name.trim(),p_experience:(d.experience||'').trim(),p_event_concept:d.event_concept.trim(),p_preferred_category:d.preferred_category||'Community',p_website_or_social:safeUrl(d.website_or_social)||(d.website_or_social||'').trim()||null});if(error)return showErr('org-app-err',fmtErr(error));closeModal();toast('Bewerbung eingereicht!','ok');await loadData(true);}
    else if(f.id==='org-review-form'){const comment=(d.admin_comment||'').trim();if(comment.length<3)return showErr('org-rev-err','Bitte einen kurzen Kommentar (min. 3 Zeichen) eingeben.');const ok=f.dataset.ok==='1';const{error}=await supabase.rpc('review_organizer_application',{p_app_id:f.dataset.id,p_approve:ok,p_admin_comment:comment});if(error)return showErr('org-rev-err',fmtErr(error));closeModal();toast(ok?'Bewerbung angenommen':'Bewerbung abgelehnt','ok');await loadData(true);}
    else if(f.id==='transfer-form'){const to=d.recipient?.trim(),cents=Math.round(parseEuro(d.amount)*100);if(!to||Number.isNaN(cents)||cents<=0)throw new Error('Empfänger & gültigen Betrag angeben.');const feeEur=fmtEur(transferFeeCents());if(!confirm(`Wirklich ${fmtEur(cents)} an "${to}" senden? (Zzgl. ${feeEur} Gebühr)`))return;const{data,error}=await supabase.rpc('transfer_wallet_balance',{p_recipient_identifier:to,p_amount_cents:cents});if(error)throw error;f.reset();toast(`${fmtEur(cents)} an ${data.recipient} gesendet!`,'ok');await loadData(true);}
    else if(f.id==='cu-form'){await callServerApi('/admin-create-user',{method:'POST',body:JSON.stringify({display_name:d.display_name,email:d.email,password:d.password,role:d.role})});closeModal();toast('User erstellt','ok');await loadData(true);}
    else if(f.id==='redeem-form'){if(!d.code?.trim())return;const{error}=await supabase.rpc('redeem_wallet_code',{p_code:d.code.trim()});if(error)throw error;f.reset();toast('Guthaben-Code eingelöst!','ok');await loadData(true);}
    else if(f.id==='wc-form'){const code=(d.code||'').trim().toUpperCase()||randCode('GIFT'),cents=Math.round(parseEuro(d.amount)*100);if(Number.isNaN(cents)||cents<100)throw new Error('Min. 1,00 EUR');const{error}=await supabase.from('wallet_codes').insert({code,amount_cents:cents,max_uses:Math.max(1,Number(d.max_uses)||1),note:d.note||'',created_by:state.user.id});if(error)throw error;f.reset();toast(`Code erstellt: ${code}`,'ok');await loadData(true);}
    else if(f.id==='ev-chat-form'){if(!d.body?.trim())return;const{data,error}=await supabase.rpc('safe_post_event_msg',{p_event_id:f.dataset.id,p_body:d.body});if(error)throw error;if(!data.ok){toast(data.message,'err');await loadData(true);return;}f.reset();await refreshEventChat(f.dataset.id);}
    else if(f.id==='poll-form'){const opts=String(d.options||'').split(',').map(x=>x.trim()).filter(Boolean);if(!d.question?.trim()||opts.length<2)throw new Error('Frage & min. 2 Optionen nötig.');const{error}=await supabase.from('event_polls').insert({event_id:f.dataset.id,question:d.question.trim(),options:opts,created_by:state.user.id});if(error)throw error;f.reset();await refreshEventPolls(f.dataset.id);}
    else if(f.id==='comment-form'){if(!d.body?.trim())return;const{data,error}=await supabase.rpc('safe_post_comment',{p_event_id:f.dataset.id,p_rating:Number(d.rating)||5,p_body:d.body});if(error)throw error;if(!data.ok){toast(data.message,'err');await loadData(true);return;}toast('Bewertung gespeichert','ok');await openDetailModal(f.dataset.id,true);}
    else if(f.id==='checkin-form'){const{error}=await supabase.rpc('checkin_ticket',{p_event_id:f.dataset.id,p_ticket_code:d.code});if(error)throw error;toast('Eingecheckt','ok');await openAttendeesModal(f.dataset.id,true);}
    else if(f.id==='staff-form'){const{error}=await supabase.from('event_staff').upsert({event_id:f.dataset.id,user_id:d.user_id,role:d.role,added_by:state.user.id});if(error)throw error;toast('Team aktualisiert','ok');await openStaffModal(f.dataset.id);}
    else if(f.id==='bc-form'){const{data,error}=await supabase.rpc('broadcast_event_message',{p_event_id:f.dataset.id,p_title:d.title,p_body:d.body});if(error)throw error;closeModal();toast(`An ${data} Teilnehmer gesendet`,'ok');}
    else if(f.id==='post-form'){if(!d.body?.trim())return;const{data,error}=await supabase.rpc('safe_post_profile_post',{p_body:d.body,p_visibility:d.visibility||'public'});if(error)throw error;if(!data.ok){toast(data.message,'err');await loadData(true);return;}f.reset();toast('Gepostet','ok');await loadData(true);}
    else if(f.id==='dm-form'){if(!d.body?.trim())return;const{data,error}=await supabase.rpc('safe_post_dm',{p_request_id:f.dataset.id,p_body:d.body});if(error)throw error;if(!data.ok){toast(data.message,'err');await loadData(true);return;}f.reset();await refreshDmChat(f.dataset.id);}
    else if(f.id==='topup-form'){const c=Math.round(parseEuro(d.amount)*100);if(Number.isNaN(c)||c<100)throw new Error('Min. 1,00 EUR');const{error}=await supabase.from('wallet_topup_requests').insert({user_id:state.user.id,amount_cents:c,note:'Aufladung',status:'pending'});if(error)throw error;f.reset();toast('Aufladung angefragt','ok');await loadData(true);}
    else if(f.id==='profile-form'){const payload={display_name:d.name.trim(),bio:d.bio||'',avatar_url:safeUrl(d.avatar_url)||null};if(!state.profile?.handle){const h=(d.handle||'').trim().toLowerCase().replace(/[^a-z0-9_]/g,'');if(h)payload.handle=h;}const{error}=await supabase.from('profiles').update(payload).eq('id',state.user.id);if(error)throw error;toast('Profil gespeichert','ok');await loadData(true);}
    else if(f.id==='plan-form'){const{error}=await supabase.from('membership_plans').update({name:d.name.trim(),price_cents:Math.max(0,Math.round(parseEuro(d.price)*100)),discount_percent:Math.min(100,Math.max(0,Number(d.discount_percent)||0)),duration_days:Math.max(1,Number(d.duration_days)||30),wallet_bonus_cents:Math.max(0,Math.round(parseEuro(d.wallet_bonus)*100)),waitlist_priority:Number(d.waitlist_priority)||0,description:d.description||'',priority_support:!!f.elements.priority_support?.checked,highlighted:!!f.elements.highlighted?.checked,is_active:!!f.elements.is_active?.checked}).eq('id',f.dataset.id);if(error)throw error;closeModal();toast('Plan gespeichert','ok');await loadData(true);}
    else if(f.id==='sys-form'){const feeCents=Math.round(parseEuro(d.wallet_transfer_fee)*100);if(Number.isNaN(feeCents)||feeCents<0)throw new Error('Ungültige Transfer-Gebühr.');const{error}=await supabase.from('app_settings').update({maintenance_mode:!!f.elements.maintenance_mode?.checked,registration_open:!!f.elements.registration_open?.checked,bookings_open:!!f.elements.bookings_open?.checked,organizer_applications_open:!!f.elements.organizer_applications_open?.checked,cancel_cutoff_hours:Math.min(720,Math.max(0,Number(d.cancel_cutoff_hours)||0)),wallet_transfer_fee_cents:feeCents,banner_text:(d.banner_text||'').trim(),payment_instructions:(d.payment_instructions||'').trim()}).eq('id',1);if(error)throw error;toast('System-Einstellungen gespeichert','ok');await loadData(true);}
    else if(f.id==='chat-ctrl-form'){const{error}=await supabase.from('app_settings').update({global_event_chat_enabled:!!f.elements.global_event_chat_enabled?.checked,global_dm_enabled:!!f.elements.global_dm_enabled?.checked,global_posts_enabled:!!f.elements.global_posts_enabled?.checked,global_reviews_enabled:!!f.elements.global_reviews_enabled?.checked,chat_slow_mode_seconds:Number(d.chat_slow_mode_seconds)||0}).eq('id',1);if(error)throw error;toast('Gespeichert','ok');await loadData(true);}
    else if(f.id==='ann-form'){if(!d.title?.trim())throw new Error('Titel erforderlich.');const{error}=await supabase.from('announcements').insert({title:d.title.trim(),body:d.body||'',level:d.level||'info',is_active:true,created_by:state.user.id});if(error)throw error;f.reset();toast('Ankündigung veröffentlicht','ok');await loadData(true);}
    else if(f.id==='bw-form'){if(!d.word?.trim())return;const{error}=await supabase.from('blocked_words').insert({word:d.word.trim().toLowerCase(),created_by:state.user.id});if(error)throw error;f.reset();await loadData(true);}
    else if(f.id==='appeal-form'){if(!d.body?.trim())throw new Error('Bitte einen Einspruch schreiben.');const{data:tk,error}=await supabase.from('support_tickets').insert({user_id:state.user.id,subject:'Einspruch',category:'appeal',priority:'high',status:'open'}).select().single();if(error)throw error;const{error:me}=await supabase.from('support_messages').insert({ticket_id:tk.id,sender_id:state.user.id,body:d.body.trim(),is_staff:false,is_internal:false});if(me)throw me;await loadData(true);}
    else if(f.id==='ticket-form'){if(!d.subject?.trim()||!d.body?.trim())throw new Error('Betreff und Nachricht erforderlich.');const{data:tk,error}=await supabase.from('support_tickets').insert({user_id:state.user.id,subject:d.subject.trim(),category:'general',priority:'normal',status:'open'}).select().single();if(error)throw error;const{error:me}=await supabase.from('support_messages').insert({ticket_id:tk.id,sender_id:state.user.id,body:d.body.trim(),is_staff:false,is_internal:false});if(me)throw me;closeModal();await loadData(true);await openTicketModal(tk.id);}
    else if(f.id==='sup-msg-form'){if(!d.body?.trim())return;const staff=hasPerm('manage_support')||isAdminRole();const{error}=await supabase.from('support_messages').insert({ticket_id:f.dataset.id,sender_id:state.user.id,body:d.body.trim(),is_staff:staff,is_internal:staff&&!!f.elements.is_internal?.checked});if(error)throw error;f.reset();if(f.dataset.banned==='1')await loadBanChat(f.dataset.id);else await refreshTicketChat(f.dataset.id);}
    else if(f.id==='admin-user-form'){
      const isSelf=f.dataset.id===state.user.id,perms={};
      if(!f.elements.reset_perms?.checked)PERM_DEFS.forEach(([k])=>{const v=f.elements[`perm_${k}`]?.value;if(v==='true')perms[k]=true;else if(v==='false')perms[k]=false;});
      const toIso=v=>v&&!Number.isNaN(new Date(v).getTime())?new Date(v).toISOString():null;
      if(d.new_password?.trim()&&d.new_password.trim().length<8)throw new Error('Neues Passwort muss min. 8 Zeichen haben.');
      const{error}=await supabase.rpc('admin_update_user',{p_user_id:f.dataset.id,p_role:d.role,p_permissions:perms,p_is_banned:!isSelf&&!!f.elements.is_banned?.checked,p_banned_until:toIso(d.banned_until),p_ban_reason:d.ban_reason||'',p_muted_until:toIso(d.muted_until),p_is_verified:!!f.elements.is_verified?.checked,p_max_events:Number(d.max_events)||0,p_admin_notes:d.admin_notes||'',p_handle:d.handle||null,p_chat_restricted:!isSelf&&!!f.elements.chat_restricted?.checked,p_can_use_event_chat:!!f.elements.can_use_event_chat?.checked,p_can_use_dm:!!f.elements.can_use_dm?.checked});
      if(error)throw error;
      if(isAdminRole()&&f.elements.manual_follower_count){const mf=d.manual_follower_count===''?-1:Number(d.manual_follower_count);if(Number.isNaN(mf))throw new Error('Ungültige Follower-Zahl.');const{error:fe}=await supabase.rpc('admin_set_follower_count',{p_user_id:f.dataset.id,p_count:mf});if(fe)throw fe;}
      if(d.new_password?.trim()){await callServerApi('/admin-reset-password',{method:'POST',body:JSON.stringify({user_id:f.dataset.id,new_password:d.new_password.trim()})});toast('Passwort aktualisiert','ok');}
      closeModal();toast('Gespeichert','ok');await loadData(true);
    }
    else if(f.id==='role-form'){const slug=(d.slug||'').trim().toLowerCase().replace(/[^a-z0-9_]/g,'');if(!slug||!d.label?.trim())throw new Error('Slug und Name erforderlich.');const perms={};PERM_DEFS.forEach(([k])=>{if(f.elements[`rp_${k}`]?.checked)perms[k]=true;});const{error}=await supabase.from('custom_roles').upsert({slug,label:d.label.trim(),rank:Number(d.rank)||0,permissions:perms});if(error)throw error;closeModal();toast('Rolle gespeichert','ok');await loadData(true);}
  }catch(err){toast(fmtErr(err),'err');}
});

supabase.auth.onAuthStateChange(ev=>{
  if(ev==='PASSWORD_RECOVERY')openPasswordRecoveryModal();
  if(ev==='SIGNED_IN'||ev==='SIGNED_OUT')loadData(true);
});
loadData();
