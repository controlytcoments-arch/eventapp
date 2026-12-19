import { supabase, signInWithGoogle, callServerApi } from './supabaseClient.js';

const CATEGORIES = ['Alle', 'Musik', 'Tech', 'Sport', 'Food', 'Workshop', 'Community'];
const GRADIENTS = {
  Musik: 'linear-gradient(135deg,#7c3aed,#ec4899)',
  Tech: 'linear-gradient(135deg,#0f172a,#4f46e5)',
  Sport: 'linear-gradient(135deg,#059669,#0ea5e9)',
  Food: 'linear-gradient(135deg,#ea580c,#eab308)',
  Workshop: 'linear-gradient(135deg,#2563eb,#14b8a6)',
  Community: 'linear-gradient(135deg,#be185d,#6366f1)',
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
const fmtDate = (iso) => new Date(iso).toLocaleString('de-DE', { weekday:'short', day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' });
const fmtPrice = (c) => c > 0 ? (c/100).toFixed(2).replace('.', ',') + ' €' : 'Kostenlos';

const state = {
  view: 'events', q: '', cat: 'Alle', filter: 'all', sort: 'date', ticketTab: 'bookings',
  user: null, profile: null,
  events: [], counts: {}, ratings: {}, publicProfiles: {},
  myBookings: [], myFavs: new Set(), notifications: [],
  myRequests: [], adminData: { profiles: [], requests: [], logs: [] },
};

const viewEl = document.getElementById('view');
const modalRoot = document.getElementById('modal-root');

function toast(msg, type = '') {
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = msg;
  document.getElementById('toast-root').appendChild(el);
  setTimeout(() => el.remove(), 3200);
}
const closeModal = () => { modalRoot.innerHTML = ''; };
const openModal = (html) => { modalRoot.innerHTML = `<div class="modal-backdrop" data-close="1"><div class="modal-panel">${html}</div></div>`; };

function drawQR(text) {
  let seed = 0; for (let i = 0; i < text.length; i++) seed = (seed * 31 + text.charCodeAt(i)) >>> 0;
  const n = 15, s = 9, size = n * s; let rects = '';
  const corner = (x, y) => `<rect x="${x*s}" y="${y*s}" width="${3*s}" height="${3*s}" fill="#0f172a"/><rect x="${(x+0.6)*s}" y="${(y+0.6)*s}" width="${1.8*s}" height="${1.8*s}" fill="#fff"/><rect x="${(x+1)*s}" y="${(y+1)*s}" width="${s}" height="${s}" fill="#0f172a"/>`;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if ((x < 4 && y < 4) || (x > n-5 && y < 4) || (x < 4 && y > n-5)) continue;
    seed = (seed * 1664525 + 1013904223) >>> 0;
    if ((seed >>> 24) & 1) rects += `<rect x="${x*s}" y="${y*s}" width="${s}" height="${s}" fill="#0f172a"/>`;
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="150" height="150">${rects}${corner(0,0)}${corner(n-3,0)}${corner(0,n-3)}</svg>`;
}

function downloadFile(name, content, mime) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type: mime }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

function exportICS(ev) {
  const pad = (d) => new Date(d).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const end = new Date(new Date(ev.starts_at).getTime() + 2 * 3600000);
  const ics = ['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT',`DTSTART:${pad(ev.starts_at)}`,`DTEND:${pad(end)}`,`SUMMARY:${ev.title}`,`LOCATION:${ev.location}`,`DESCRIPTION:${(ev.description||'').replace(/\n/g,' ')}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
  downloadFile(ev.title.toLowerCase().replace(/\W+/g,'-') + '.ics', ics, 'text/calendar');
  toast('Kalender-Datei (.ics) gespeichert', 'ok');
}

async function exportCSV(ev) {
  const { data, error } = await supabase.rpc('get_event_attendees', { p_event_id: ev.id });
  if (error) return toast(error.message, 'err');
  const lines = ['Ticket-Code;Name;Plaetze;Status;Check-In'];
  (data || []).forEach(b => lines.push(`${b.ticket_code};"${(b.display_name||'').replace(/"/g,'""')}";${b.seats};${b.status};${b.checked_in_at||''}`));
  downloadFile(`teilnehmer-${ev.id}.csv`, lines.join('\n'), 'text/csv;charset=utf-8');
  toast('CSV exportiert', 'ok');
}

async function loadData() {
  const { data: { session } } = await supabase.auth.getSession();
  state.user = session?.user || null;

  const [evRes, cntRes, ratRes, ppRes] = await Promise.all([
    supabase.from('events').select('*').order('starts_at', { ascending: true }),
    supabase.rpc('get_event_counts'),
    supabase.rpc('get_event_ratings'),
    supabase.from('public_profiles').select('*'),
  ]);
  state.events = evRes.data || [];
  state.counts = Object.fromEntries((cntRes.data || []).map(c => [c.event_id, c]));
  state.ratings = Object.fromEntries((ratRes.data || []).map(r => [r.event_id, r]));
  state.publicProfiles = Object.fromEntries((ppRes.data || []).map(p => [p.id, p]));

  if (state.user) {
    const [pr, bk, fv, nf, rq] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', state.user.id).single(),
      supabase.from('bookings').select('*').eq('user_id', state.user.id).order('created_at', { ascending: false }),
      supabase.from('favorites').select('event_id').eq('user_id', state.user.id),
      supabase.from('notifications').select('*').eq('user_id', state.user.id).order('created_at', { ascending: false }),
      supabase.from('organizer_requests').select('*').eq('user_id', state.user.id).order('created_at', { ascending: false }),
    ]);
    state.profile = pr.data || null;
    state.myBookings = bk.data || [];
    state.myFavs = new Set((fv.data || []).map(f => f.event_id));
    state.notifications = nf.data || [];
    state.myRequests = rq.data || [];

    if (state.profile?.role === 'admin') {
      const [ap, ar, al] = await Promise.all([
        supabase.from('profiles').select('*').order('created_at', { ascending: false }),
        supabase.from('organizer_requests').select('*').order('created_at', { ascending: false }),
        supabase.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(25),
      ]);
      state.adminData = { profiles: ap.data || [], requests: ar.data || [], logs: al.data || [] };
    }
  } else {
    state.profile = null; state.myBookings = []; state.myFavs = new Set(); state.notifications = []; state.myRequests = [];
  }
  render();
}

const bookedOf = (id) => Number(state.counts[id]?.booked_seats || 0);
const wlOf = (id) => Number(state.counts[id]?.waitlist_seats || 0);

function updateChrome() {
  const pill = document.getElementById('role-pill');
  const btn = document.getElementById('btn-auth');
  const dot = document.getElementById('notif-dot');
  if (state.profile) {
    pill.textContent = state.profile.role;
    pill.classList.remove('hidden');
    btn.textContent = (state.profile.display_name || 'Profil').split(' ')[0];
    const unread = state.notifications.filter(n => !n.is_read).length;
    dot.textContent = unread;
    dot.classList.toggle('hidden', unread === 0);
  } else {
    pill.classList.add('hidden');
    btn.textContent = 'Login';
    dot.classList.add('hidden');
  }
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.nav === state.view));
}

function renderEvents() {
  let list = [...state.events];
  if (state.cat !== 'Alle') list = list.filter(e => e.category === state.cat);
  if (state.q.trim()) {
    const q = state.q.toLowerCase();
    list = list.filter(e => `${e.title} ${e.location} ${e.description} ${e.category}`.toLowerCase().includes(q));
  }
  if (state.filter === 'free') list = list.filter(e => e.price_cents === 0);
  if (state.filter === 'avail') list = list.filter(e => e.capacity - bookedOf(e.id) > 0);
  if (state.filter === 'fav') list = list.filter(e => state.myFavs.has(e.id));
  if (state.sort === 'date') list.sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  if (state.sort === 'price') list.sort((a, b) => a.price_cents - b.price_cents);
  if (state.sort === 'popular') list.sort((a, b) => bookedOf(b.id) - bookedOf(a.id));

  const cards = list.map(ev => {
    const b = bookedOf(ev.id), free = Math.max(0, ev.capacity - b), pct = Math.min(100, Math.round((b/ev.capacity)*100));
    const r = state.ratings[ev.id], fav = state.myFavs.has(ev.id);
    return `<article class="card">
      <div class="cover" style="background:${GRADIENTS[ev.category]||GRADIENTS.Community}">
        <div class="row between"><span class="tag">${esc(ev.category)}</span>
          <div class="row">${ev.status!=='published'?`<span class="status-pill s-${ev.status}">${esc(ev.status)}</span>`:''}
          <button class="icon-btn" style="width:32px;height:32px" type="button" data-action="fav" data-id="${ev.id}">${fav?'❤️':'🤍'}</button></div>
        </div>
        <h3 style="margin:0;font-size:1.05rem">${esc(ev.title)}</h3>
      </div>
      <div class="pad stack" style="gap:.5rem">
        <div class="small muted">📅 ${fmtDate(ev.starts_at)}</div>
        <div class="small muted">📍 ${esc(ev.location)}</div>
        <div class="row between small"><strong>${fmtPrice(ev.price_cents)}</strong><span class="muted">${r?'⭐ '+r.avg_rating+' · ':''}${free>0?free+' frei':'Warteliste'}</span></div>
        <div class="progress"><span style="width:${pct}%"></span></div>
        <button class="btn btn-primary btn-sm" type="button" data-action="detail" data-id="${ev.id}">Details &amp; Buchen</button>
      </div>
    </article>`;
  }).join('');

  viewEl.innerHTML = `
    <div class="banner">
      <div style="font-size:1.25rem;font-weight:800">EventApp</div>
      <div class="small" style="opacity:.92">Events entdecken, buchen &amp; verwalten – 100 % serverseitig</div>
    </div>
    <div class="stack" style="margin-bottom:1rem">
      <input class="input" id="search-input" type="search" placeholder="🔍 Events, Orte oder Themen suchen…" value="${esc(state.q)}">
      <div class="chip-row">${CATEGORIES.map(c => `<button type="button" class="chip ${state.cat===c?'active':''}" data-action="cat" data-val="${c}">${c}</button>`).join('')}</div>
      <div class="row wrap-row between">
        <div class="row wrap-row">${[['all','Alle'],['avail','Frei'],['free','Kostenlos'],['fav','Merkliste']].map(([k,l]) => `<button type="button" class="chip ${state.filter===k?'active':''}" data-action="filter" data-val="${k}">${l}</button>`).join('')}</div>
        <select id="sort-select" style="width:auto;padding:.35rem .65rem;font-size:.82rem">
          <option value="date" ${state.sort==='date'?'selected':''}>Datum</option>
          <option value="popular" ${state.sort==='popular'?'selected':''}>Beliebt</option>
          <option value="price" ${state.sort==='price'?'selected':''}>Preis</option>
        </select>
      </div>
    </div>
    ${cards ? `<div class="grid-cards">${cards}</div>` : `<div class="card pad muted" style="text-align:center">Noch keine Events vorhanden.</div>`}`;
}

function renderBookings() {
  if (!state.user) {
    viewEl.innerHTML = `<div class="card pad stack" style="text-align:center"><h2>Meine Tickets</h2><p class="muted">Bitte melde dich an.</p><button class="btn btn-primary" type="button" data-action="open-login">Login</button></div>`;
    return;
  }
  const active = state.myBookings.filter(b => b.status !== 'cancelled');
  const favs = state.events.filter(e => state.myFavs.has(e.id));
  viewEl.innerHTML = `
    <div class="row between" style="margin-bottom:1rem"><h2 style="margin:0">Meine Tickets</h2>
      <div class="row">
        <button class="chip ${state.ticketTab==='bookings'?'active':''}" type="button" data-action="ttab" data-val="bookings">Buchungen (${active.length})</button>
        <button class="chip ${state.ticketTab==='favs'?'active':''}" type="button" data-action="ttab" data-val="favs">Merkliste (${favs.length})</button>
      </div>
    </div>
    ${state.ticketTab==='bookings' ? (active.length ? `<div class="stack">${active.map(b => {
      const ev = state.events.find(e => e.id === b.event_id); if (!ev) return '';
      return `<div class="card pad row wrap-row between">
        <div style="flex:1;min-width:200px">
          <div class="row wrap-row"><strong>${esc(ev.title)}</strong><span class="status-pill s-${b.status}">${b.status==='confirmed'?'Bestätigt':'Warteliste'}</span>${b.checked_in_at?'<span class="status-pill s-approved">Eingecheckt</span>':''}</div>
          <div class="small muted">📅 ${fmtDate(ev.starts_at)} · 📍 ${esc(ev.location)}</div>
          <div class="small">🎟 ${b.seats}× · Code: <code>${esc(b.ticket_code)}</code></div>
        </div>
        <div class="row wrap-row">
          ${b.status==='confirmed'?`<button class="btn btn-primary btn-sm" type="button" data-action="qr" data-id="${b.id}">QR-Ticket</button>`:''}
          <button class="btn btn-ghost btn-sm" type="button" data-action="ics" data-id="${ev.id}">.ics</button>
          <button class="btn btn-danger btn-sm" type="button" data-action="cancel-booking" data-id="${b.id}">Stornieren</button>
        </div>
      </div>`;
    }).join('')}</div>` : `<div class="card pad muted" style="text-align:center">Keine Buchungen.</div>`)
    : (favs.length ? `<div class="grid-cards">${favs.map(ev => `<div class="card pad stack"><strong>${esc(ev.title)}</strong><div class="small muted">${fmtDate(ev.starts_at)}</div><button class="btn btn-primary btn-sm" type="button" data-action="detail" data-id="${ev.id}">Öffnen</button></div>`).join('')}</div>` : `<div class="card pad muted" style="text-align:center">Merkliste leer.</div>`)}`;
}

function renderManage() {
  if (!state.profile) {
    viewEl.innerHTML = `<div class="card pad stack" style="text-align:center"><h2>Events verwalten</h2><p class="muted">Bitte melde dich an.</p><button class="btn btn-primary" type="button" data-action="open-login">Login</button></div>`;
    return;
  }
  if (state.profile.role === 'user') {
    const pending = state.myRequests.find(r => r.status === 'pending');
    viewEl.innerHTML = `<div class="card pad stack">
      <h2 style="margin:0">Veranstalter-Rolle beantragen</h2>
      <p class="muted">Als <strong>user</strong> kannst du Events buchen. Um eigene Events anzulegen, beantrage hier die Freischaltung:</p>
      ${pending ? `<div class="status-pill s-pending" style="padding:.4rem .8rem">⏳ Antrag offen: "${esc(pending.reason)}"</div>`
        : `<form id="req-org-form" class="stack"><textarea name="reason" rows="3" placeholder="Welche Events willst du erstellen?" required></textarea><button class="btn btn-primary" type="submit">Antrag senden</button></form>`}
    </div>`;
    return;
  }
  const mine = state.events.filter(e => state.profile.role === 'admin' || e.created_by === state.user.id);
  const totalGuests = mine.reduce((s, e) => s + bookedOf(e.id), 0);
  const totalRev = mine.reduce((s, e) => s + bookedOf(e.id) * e.price_cents, 0);
  viewEl.innerHTML = `
    <div class="row between wrap-row" style="margin-bottom:1rem">
      <h2 style="margin:0">Meine Events</h2>
      <button class="btn btn-primary" type="button" data-action="new-event">+ Event erstellen</button>
    </div>
    <div class="grid-kpi" style="margin-bottom:1rem">
      <div class="card pad"><div class="xs muted">Events</div><div style="font-size:1.4rem;font-weight:800">${mine.length}</div></div>
      <div class="card pad"><div class="xs muted">Buchungen</div><div style="font-size:1.4rem;font-weight:800">${totalGuests}</div></div>
      <div class="card pad"><div class="xs muted">Umsatz</div><div style="font-size:1.4rem;font-weight:800">${fmtPrice(totalRev)}</div></div>
      <div class="card pad"><div class="xs muted">Entwürfe</div><div style="font-size:1.4rem;font-weight:800">${mine.filter(e=>e.status==='draft').length}</div></div>
    </div>
    <div class="stack">${mine.map(ev => {
      const b = bookedOf(ev.id), wl = wlOf(ev.id), pct = Math.min(100, Math.round((b/ev.capacity)*100));
      return `<div class="card pad stack">
        <div class="row between wrap-row">
          <div><div class="row wrap-row"><strong>${esc(ev.title)}</strong><span class="status-pill s-${ev.status}">${esc(ev.status)}</span></div><div class="small muted">📅 ${fmtDate(ev.starts_at)} · 📍 ${esc(ev.location)}</div></div>
          <strong>${b}/${ev.capacity} ${wl?`(+${wl} WL)`:''}</strong>
        </div>
        <div class="progress"><span style="width:${pct}%"></span></div>
        <div class="row wrap-row">
          <button class="btn btn-primary btn-sm" type="button" data-action="attendees" data-id="${ev.id}">👥 Teilnehmer &amp; Check-in</button>
          <button class="btn btn-ghost btn-sm" type="button" data-action="edit-event" data-id="${ev.id}">✏️ Bearbeiten</button>
          <button class="btn btn-ghost btn-sm" type="button" data-action="dup-event" data-id="${ev.id}">📋 Duplizieren</button>
          <button class="btn btn-ghost btn-sm" type="button" data-action="csv" data-id="${ev.id}">⬇ CSV</button>
          <button class="btn btn-danger btn-sm" type="button" data-action="del-event" data-id="${ev.id}">🗑 Löschen</button>
        </div>
      </div>`;
    }).join('') || `<div class="card pad muted">Noch keine eigenen Events.</div>`}</div>`;
}

function renderAdmin() {
  if (state.profile?.role !== 'admin') {
    viewEl.innerHTML = `<div class="card pad stack" style="text-align:center"><h2>Admin-Bereich</h2><p class="muted">Nur für Rolle <strong>admin</strong>.</p></div>`;
    return;
  }
  const pending = state.adminData.requests.filter(r => r.status === 'pending');
  viewEl.innerHTML = `
    <h2 style="margin-top:0">Admin-Dashboard</h2>
    <div class="grid-kpi" style="margin-bottom:1rem">
      <div class="card pad"><div class="xs muted">Benutzer</div><div style="font-size:1.4rem;font-weight:800">${state.adminData.profiles.length}</div></div>
      <div class="card pad"><div class="xs muted">Events</div><div style="font-size:1.4rem;font-weight:800">${state.events.length}</div></div>
      <div class="card pad"><div class="xs muted">Offene Anträge</div><div style="font-size:1.4rem;font-weight:800">${pending.length}</div></div>
      <div class="card pad"><div class="xs muted">Logs</div><div style="font-size:1.4rem;font-weight:800">${state.adminData.logs.length}</div></div>
    </div>
    <div class="card pad stack" style="margin-bottom:1rem">
      <h3 style="margin:0">Veranstalter-Anträge</h3>
      ${pending.map(r => {
        const usr = state.adminData.profiles.find(p => p.id === r.user_id);
        return `<div class="row between wrap-row" style="border-bottom:1px solid var(--border);padding:.4rem 0">
          <div><strong>${esc(usr?.display_name || r.user_id)}</strong><div class="small muted">"${esc(r.reason)}"</div></div>
          <div class="row">
            <button class="btn btn-ok btn-sm" type="button" data-action="approve-req" data-id="${r.id}">Genehmigen</button>
            <button class="btn btn-danger btn-sm" type="button" data-action="reject-req" data-id="${r.id}">Ablehnen</button>
          </div>
        </div>`;
      }).join('') || '<div class="small muted">Keine offenen Anträge.</div>'}
    </div>
    <div class="card pad stack" style="margin-bottom:1rem">
      <h3 style="margin:0">Rollenverwaltung</h3>
      <div class="table-wrap"><table><thead><tr><th>Name</th><th>Rolle</th></tr></thead><tbody>
        ${state.adminData.profiles.map(p => `<tr><td>${esc(p.display_name)}</td><td><select data-role-user="${p.id}" style="width:auto;padding:.3rem .5rem;font-size:.82rem">${['user','organizer','admin'].map(r => `<option value="${r}" ${p.role===r?'selected':''}>${r}</option>`).join('')}</select></td></tr>`).join('')}
      </tbody></table></div>
    </div>
    <div class="card pad stack">
      <h3 style="margin:0">Audit-Log</h3>
      <div class="table-wrap"><table><thead><tr><th>Zeit</th><th>Aktion</th><th>Ziel</th></tr></thead><tbody>
        ${state.adminData.logs.map(l => `<tr><td class="xs muted">${new Date(l.created_at).toLocaleTimeString('de-DE')}</td><td><code>${esc(l.action)}</code></td><td class="xs">${esc(l.target_type)}</td></tr>`).join('')}
      </tbody></table></div>
    </div>`;
}

function renderProfile() {
  const dark = document.body.classList.contains('dark');
  if (!state.profile) {
    viewEl.innerHTML = `<div class="card pad stack" style="text-align:center"><h2>Profil</h2><button class="btn btn-primary" type="button" data-action="open-login">Login / Registrieren</button><button class="btn btn-ghost" type="button" data-action="toggle-dark">${dark?'☀️ Light Mode':'🌙 Dark Mode'}</button></div>`;
    return;
  }
  const p = state.profile;
  viewEl.innerHTML = `<div class="card pad stack">
    <div class="row">
      ${p.avatar_url ? `<img class="avatar" src="${esc(p.avatar_url)}" alt="Avatar">` : `<div class="avatar">${esc((p.display_name||'U')[0].toUpperCase())}</div>`}
      <div><h2 style="margin:0">${esc(p.display_name)}</h2><div class="small muted">${esc(state.user.email)}</div><span class="status-pill s-approved" style="display:inline-block;margin-top:.25rem">${esc(p.role.toUpperCase())}</span></div>
    </div>
    <form id="profile-form" class="stack">
      <label class="small muted">Anzeigename<input class="input" name="name" value="${esc(p.display_name)}" required></label>
      <label class="small muted">Bio<textarea class="input" name="bio" rows="2">${esc(p.bio||'')}</textarea></label>
      <button class="btn btn-primary" type="submit">Speichern</button>
    </form>
    <div class="row wrap-row">
      <button class="btn btn-ghost" type="button" data-action="toggle-dark">${dark?'☀️ Light Mode':'🌙 Dark Mode'}</button>
      <button class="btn btn-ghost" type="button" data-action="logout">Ausloggen</button>
      <button class="btn btn-danger" type="button" data-action="delete-account">Account löschen</button>
    </div>
  </div>`;
}

function render() {
  updateChrome();
  if (state.view === 'events') renderEvents();
  if (state.view === 'bookings') renderBookings();
  if (state.view === 'manage') renderManage();
  if (state.view === 'admin') renderAdmin();
  if (state.view === 'profile') renderProfile();
}

function openAuthModal(tab = 'login') {
  openModal(`
    <div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">${tab==='login'?'Login':'Registrieren'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">✕</button></div>
    <button class="btn btn-google" type="button" data-action="google-login">
      <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H1.2v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.2 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.2a12 12 0 0 0 0 10.8l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.2 6.6l4 3.1c1-2.9 3.6-4.9 6.8-4.9z"/></svg>
      Mit Google fortfahren
    </button>
    <div class="xs muted" style="text-align:center;margin:.75rem 0">— oder mit E-Mail —</div>
    <div class="row" style="margin-bottom:.75rem">
      <button class="chip ${tab==='login'?'active':''}" type="button" data-action="auth-tab" data-val="login">Login</button>
      <button class="chip ${tab==='register'?'active':''}" type="button" data-action="auth-tab" data-val="register">Registrieren</button>
    </div>
    ${tab==='login' ? `<form id="login-form" class="stack"><input class="input" name="email" type="email" placeholder="E-Mail" required><input class="input" name="password" type="password" placeholder="Passwort" required><button class="btn btn-primary" type="submit">Einloggen</button></form>`
      : `<form id="register-form" class="stack"><input class="input" name="name" placeholder="Name" required><input class="input" name="email" type="email" placeholder="E-Mail" required><input class="input" name="password" type="password" placeholder="Passwort (min. 8 Zeichen)" minlength="8" required><button class="btn btn-primary" type="submit">Account anlegen</button></form>`}
  `);
}

async function openDetailModal(eventId) {
  const ev = state.events.find(e => e.id === eventId); if (!ev) return;
  const { data: comments } = await supabase.from('comments').select('*').eq('event_id', eventId).order('created_at', { ascending: false });
  const free = Math.max(0, ev.capacity - bookedOf(ev.id));
  const myB = state.myBookings.find(b => b.event_id === ev.id && b.status !== 'cancelled');
  const org = state.publicProfiles[ev.created_by];
  openModal(`
    <div class="cover" style="background:${GRADIENTS[ev.category]||GRADIENTS.Community};border-radius:.9rem;margin-bottom:.9rem">
      <div class="row between"><span class="tag">${esc(ev.category)}</span><button class="btn btn-ghost btn-sm" type="button" data-close="1">✕</button></div>
      <h2 style="margin:0">${esc(ev.title)}</h2>
    </div>
    <div class="stack">
      <div class="small muted">📅 ${fmtDate(ev.starts_at)} · 📍 ${esc(ev.location)} · 👤 ${esc(org?.display_name||'Veranstalter')}</div>
      <p style="margin:0">${esc(ev.description)}</p>
      <div class="row between card pad" style="background:var(--surface-2)">
        <div><div class="xs muted">Preis</div><strong>${fmtPrice(ev.price_cents)}</strong></div>
        <div><div class="xs muted">Plätze</div><strong>${free>0?free+' / '+ev.capacity+' frei':'Ausgebucht (Warteliste)'}</strong></div>
      </div>
      ${ev.status!=='published'?`<div class="status-pill s-${ev.status}">Status: ${esc(ev.status)}</div>` : myB ? `<div class="row between card pad" style="background:var(--surface-2)"><span>✅ ${myB.status==='confirmed'?'Gebucht':'Warteliste'} (${myB.seats}×)</span>${myB.status==='confirmed'?`<button class="btn btn-primary btn-sm" type="button" data-action="qr" data-id="${myB.id}">QR-Ticket</button>`:''}</div>`
        : `<form id="book-form" data-id="${ev.id}" class="row"><input class="input" name="seats" type="number" min="1" max="20" value="1" style="width:90px"><button class="btn ${free>0?'btn-primary':'btn-warn'}" style="flex:1" type="submit">${free>0?'Jetzt buchen':'Auf Warteliste'}</button></form>`}
      <div class="row wrap-row">
        <button class="btn btn-ghost btn-sm" type="button" data-action="ics" data-id="${ev.id}">📅 Kalender (.ics)</button>
        ${state.profile && (state.profile.role==='admin'||ev.created_by===state.user?.id)?`<button class="btn btn-ghost btn-sm" type="button" data-action="edit-event" data-id="${ev.id}">✏️ Bearbeiten</button>`:''}
      </div>
      <hr style="border:none;border-top:1px solid var(--border)">
      <h3 style="margin:0">Bewertungen (${(comments||[]).length})</h3>
      ${state.user ? `<form id="comment-form" data-id="${ev.id}" class="stack" style="gap:.4rem"><select name="rating" style="width:130px"><option value="5">⭐⭐⭐⭐⭐ 5</option><option value="4">⭐⭐⭐⭐ 4</option><option value="3">⭐⭐⭐ 3</option><option value="2">⭐⭐ 2</option><option value="1">⭐ 1</option></select><div class="row"><input class="input" name="body" placeholder="Kommentar…" required><button class="btn btn-primary btn-sm" type="submit">Senden</button></div></form>` : '<div class="xs muted">Bitte einloggen zum Kommentieren.</div>'}
      <div class="stack" style="gap:.45rem">${(comments||[]).map(c => `<div class="card pad" style="background:var(--surface-2);padding:.6rem"><div class="row between"><strong class="small">${esc(state.publicProfiles[c.user_id]?.display_name||'User')} · ${'⭐'.repeat(c.rating)}</strong>${state.user&&(state.user.id===c.user_id||state.profile?.role==='admin')?`<button class="btn btn-ghost btn-sm" type="button" data-action="del-comment" data-id="${c.id}" data-ev="${ev.id}">✕</button>`:''}</div><div class="small">${esc(c.body)}</div></div>`).join('') || '<div class="xs muted">Noch keine Kommentare.</div>'}</div>
    </div>`);
}

function openEventFormModal(ev = null) {
  const dt = ev ? new Date(new Date(ev.starts_at).getTime() - new Date().getTimezoneOffset()*60000).toISOString().slice(0,16) : '';
  openModal(`
    <div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">${ev?'Event bearbeiten':'Neues Event'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">✕</button></div>
    <form id="event-form" class="stack">
      <input type="hidden" name="id" value="${esc(ev?.id||'')}">
      <label class="small muted">Titel<input class="input" name="title" value="${esc(ev?.title||'')}" required></label>
      <label class="small muted">Beschreibung<textarea class="input" name="description" rows="3">${esc(ev?.description||'')}</textarea></label>
      <div class="grid-2">
        <label class="small muted">Kategorie<select name="category">${CATEGORIES.slice(1).map(c => `<option ${ev?.category===c?'selected':''}>${c}</option>`).join('')}</select></label>
        <label class="small muted">Status<select name="status"><option value="published" ${ev?.status==='published'?'selected':''}>Veröffentlicht</option><option value="draft" ${ev?.status==='draft'?'selected':''}>Entwurf</option><option value="cancelled" ${ev?.status==='cancelled'?'selected':''}>Abgesagt</option></select></label>
      </div>
      <label class="small muted">Ort<input class="input" name="location" value="${esc(ev?.location||'')}" required></label>
      <label class="small muted">Datum &amp; Uhrzeit<input class="input" name="startsAt" type="datetime-local" value="${dt}" required></label>
      <div class="grid-2">
        <label class="small muted">Kapazität<input class="input" name="capacity" type="number" min="1" value="${ev?.capacity||50}" required></label>
        <label class="small muted">Preis (€)<input class="input" name="price" type="number" min="0" step="0.5" value="${ev?ev.price_cents/100:0}"></label>
      </div>
      <button class="btn btn-primary" type="submit">Speichern</button>
    </form>`);
}

async function openAttendeesModal(eventId) {
  const ev = state.events.find(e => e.id === eventId);
  const { data, error } = await supabase.rpc('get_event_attendees', { p_event_id: eventId });
  if (error) return toast(error.message, 'err');
  openModal(`
    <div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">Teilnehmer · ${esc(ev?.title)}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">✕</button></div>
    <form id="checkin-form" data-id="${eventId}" class="row" style="margin-bottom:.85rem"><input class="input" name="code" placeholder="Ticket-Code (EVT-...)" required><button class="btn btn-ok btn-sm" type="submit">Check-in</button></form>
    <div class="table-wrap"><table><thead><tr><th>Name</th><th>Code</th><th>Plätze</th><th>Status</th><th></th></tr></thead><tbody>
      ${(data||[]).map(b => `<tr><td>${esc(b.display_name||'User')}</td><td><code>${esc(b.ticket_code)}</code></td><td>${b.seats}</td><td>${b.checked_in_at?'<span class="status-pill s-approved">✅ drin</span>':`<span class="status-pill s-${b.status}">${esc(b.status)}</span>`}</td><td>${b.status==='confirmed'&&!b.checked_in_at?`<button class="btn btn-ok btn-sm" type="button" data-action="quick-checkin" data-ev="${eventId}" data-code="${esc(b.ticket_code)}">✓</button>`:''}</td></tr>`).join('') || '<tr><td colspan="5" class="muted">Keine Buchungen.</td></tr>'}
    </tbody></table></div>
    <button class="btn btn-ghost btn-sm" style="margin-top:.75rem" type="button" data-action="csv" data-id="${eventId}">⬇ CSV</button>`);
}

document.getElementById('bottomnav').addEventListener('click', (e) => {
  const b = e.target.closest('[data-nav]'); if (!b) return;
  state.view = b.dataset.nav; render(); window.scrollTo(0,0);
});
document.getElementById('btn-auth').addEventListener('click', () => state.user ? (state.view='profile', render()) : openAuthModal('login'));
document.getElementById('btn-notif').addEventListener('click', async () => {
  if (!state.user) return openAuthModal('login');
  await supabase.from('notifications').update({ is_read: true }).eq('user_id', state.user.id).eq('is_read', false);
  state.notifications.forEach(n => n.is_read = true); updateChrome();
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">Benachrichtigungen</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">✕</button></div><div class="stack">${state.notifications.map(n => `<div class="card pad" style="background:var(--surface-2)"><strong>${esc(n.title)}</strong><div class="small muted">${esc(n.body)}</div></div>`).join('') || '<div class="muted small">Keine Nachrichten.</div>'}</div>`);
});

document.body.addEventListener('input', (e) => {
  if (e.target.id === 'search-input') {
    state.q = e.target.value; const pos = e.target.selectionStart;
    renderEvents(); const inp = document.getElementById('search-input');
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  }
});
document.body.addEventListener('change', async (e) => {
  if (e.target.id === 'sort-select') { state.sort = e.target.value; renderEvents(); }
  if (e.target.dataset.roleUser) {
    const { error } = await supabase.from('profiles').update({ role: e.target.value }).eq('id', e.target.dataset.roleUser);
    if (error) toast(error.message, 'err'); else { toast('Rolle aktualisiert', 'ok'); await loadData(); }
  }
});

document.body.addEventListener('click', async (e) => {
  if (e.target.dataset.close) return closeModal();
  const el = e.target.closest('[data-action]'); if (!el) return;
  const a = el.dataset.action, id = el.dataset.id;
  try {
    if (a === 'cat') { state.cat = el.dataset.val; renderEvents(); }
    else if (a === 'filter') { state.filter = el.dataset.val; renderEvents(); }
    else if (a === 'ttab') { state.ticketTab = el.dataset.val; renderBookings(); }
    else if (a === 'open-login') openAuthModal('login');
    else if (a === 'auth-tab') openAuthModal(el.dataset.val);
    else if (a === 'google-login') await signInWithGoogle();
    else if (a === 'detail') await openDetailModal(id);
    else if (a === 'fav') {
      if (!state.user) return openAuthModal('login');
      if (state.myFavs.has(id)) { await supabase.from('favorites').delete().eq('user_id', state.user.id).eq('event_id', id); toast('Entfernt'); }
      else { await supabase.from('favorites').insert({ user_id: state.user.id, event_id: id }); toast('Auf Merkliste', 'ok'); }
      await loadData();
    }
    else if (a === 'qr') {
      const b = state.myBookings.find(x => x.id === id);
      const ev = state.events.find(x => x.id === b?.event_id);
      if (b) openModal(`<div class="stack" style="align-items:center;text-align:center"><div class="row between" style="width:100%"><h3 style="margin:0">Digitales Ticket</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">✕</button></div><strong>${esc(ev?.title)}</strong><div class="qr-box">${drawQR(b.ticket_code)}</div><code style="font-size:1.1rem;font-weight:800">${esc(b.ticket_code)}</code><div class="small">${b.seats}× Platz</div></div>`);
    }
    else if (a === 'ics') { const ev = state.events.find(x => x.id === id); if (ev) exportICS(ev); }
    else if (a === 'cancel-booking') {
      if (!confirm('Buchung wirklich stornieren?')) return;
      const { error } = await supabase.rpc('cancel_booking', { p_booking_id: id });
      if (error) throw error; toast('Storniert', 'ok'); await loadData();
    }
    else if (a === 'new-event') openEventFormModal(null);
    else if (a === 'edit-event') openEventFormModal(state.events.find(x => x.id === id));
    else if (a === 'dup-event') {
      const ev = state.events.find(x => x.id === id);
      const { error } = await supabase.from('events').insert({ title: ev.title+' (Kopie)', description: ev.description, category: ev.category, location: ev.location, starts_at: ev.starts_at, capacity: ev.capacity, price_cents: ev.price_cents, status: 'draft', created_by: state.user.id });
      if (error) throw error; toast('Als Entwurf dupliziert', 'ok'); await loadData();
    }
    else if (a === 'del-event') {
      if (!confirm('Event inkl. Buchungen löschen?')) return;
      const { error } = await supabase.from('events').delete().eq('id', id);
      if (error) throw error; toast('Gelöscht', 'ok'); await loadData();
    }
    else if (a === 'attendees') await openAttendeesModal(id);
    else if (a === 'quick-checkin') {
      const { error } = await supabase.rpc('checkin_ticket', { p_event_id: el.dataset.ev, p_ticket_code: el.dataset.code });
      if (error) throw error; toast('Eingecheckt!', 'ok'); await openAttendeesModal(el.dataset.ev);
    }
    else if (a === 'csv') { const ev = state.events.find(x => x.id === id); if (ev) await exportCSV(ev); }
    else if (a === 'del-comment') {
      const { error } = await supabase.from('comments').delete().eq('id', id);
      if (error) throw error; toast('Gelöscht'); await openDetailModal(el.dataset.ev);
    }
    else if (a === 'approve-req' || a === 'reject-req') {
      const { error } = await supabase.rpc('review_organizer_request', { p_request_id: id, p_approve: a === 'approve-req' });
      if (error) throw error; toast(a==='approve-req'?'Genehmigt!':'Abgelehnt', 'ok'); await loadData();
    }
    else if (a === 'toggle-dark') { document.body.classList.toggle('dark'); render(); }
    else if (a === 'logout') { await supabase.auth.signOut(); state.view = 'events'; toast('Ausgeloggt'); await loadData(); }
    else if (a === 'delete-account') {
      if (!confirm('Account wirklich endgültig löschen?')) return;
      await callServerApi('/delete-account', { method: 'POST' });
      await supabase.auth.signOut(); state.view = 'events'; toast('Account gelöscht', 'ok'); await loadData();
    }
  } catch (err) { toast(err.message, 'err'); }
});

document.body.addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f).entries());
  try {
    if (f.id === 'login-form') {
      const { error } = await supabase.auth.signInWithPassword({ email: d.email, password: d.password });
      if (error) throw error; closeModal(); toast('Eingeloggt!', 'ok'); await loadData();
    }
    else if (f.id === 'register-form') {
      const { error } = await supabase.auth.signUp({ email: d.email, password: d.password, options: { data: { display_name: d.name } } });
      if (error) throw error; closeModal(); toast('Account erstellt! Prüfe ggf. deine E-Mails.', 'ok'); await loadData();
    }
    else if (f.id === 'book-form') {
      if (!state.user) return openAuthModal('login');
      const { data, error } = await supabase.rpc('book_event', { p_event_id: f.dataset.id, p_seats: Number(d.seats), p_allow_waitlist: true });
      if (error) throw error;
      toast(data.status==='confirmed'?`Gebucht! Code: ${data.ticket_code}`:'Auf Warteliste gesetzt!', 'ok');
      closeModal(); await loadData();
    }
    else if (f.id === 'comment-form') {
      const { error } = await supabase.from('comments').insert({ event_id: f.dataset.id, user_id: state.user.id, rating: Number(d.rating), body: d.body });
      if (error) throw error; toast('Kommentar gespeichert', 'ok'); await openDetailModal(f.dataset.id);
    }
    else if (f.id === 'event-form') {
      const payload = {
        title: d.title.trim(), description: d.description.trim(), category: d.category, status: d.status,
        location: d.location.trim(), starts_at: new Date(d.startsAt).toISOString(),
        capacity: Number(d.capacity), price_cents: Math.max(0, Math.round(Number(d.price||0)*100)),
      };
      const { error } = d.id
        ? await supabase.from('events').update(payload).eq('id', d.id)
        : await supabase.from('events').insert({ ...payload, created_by: state.user.id });
      if (error) throw error;
      closeModal(); toast('Event gespeichert', 'ok'); state.view = 'manage'; await loadData();
    }
    else if (f.id === 'checkin-form') {
      const { error } = await supabase.rpc('checkin_ticket', { p_event_id: f.dataset.id, p_ticket_code: d.code });
      if (error) throw error; toast('Eingecheckt!', 'ok'); await openAttendeesModal(f.dataset.id);
    }
    else if (f.id === 'req-org-form') {
      const { error } = await supabase.from('organizer_requests').insert({ user_id: state.user.id, reason: d.reason.trim(), status: 'pending' });
      if (error) throw error; toast('Antrag gesendet!', 'ok'); await loadData();
    }
    else if (f.id === 'profile-form') {
      const { error } = await supabase.from('profiles').update({ display_name: d.name.trim(), bio: d.bio.trim() }).eq('id', state.user.id);
      if (error) throw error; toast('Profil gespeichert', 'ok'); await loadData();
    }
  } catch (err) { toast(err.message, 'err'); }
});

supabase.auth.onAuthStateChange((event) => {
  if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') loadData();
});

loadData();
