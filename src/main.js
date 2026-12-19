import { supabase, signInWithGoogle, callServerApi } from './supabaseClient.js';

const CATEGORIES = ['Alle', 'Musik', 'Tech', 'Sport', 'Food', 'Workshop', 'Community', 'Gaming', 'Fitness'];
const GRADIENTS = {
  Musik: 'linear-gradient(135deg,#6d28d9,#ec4899)',
  Tech: 'linear-gradient(135deg,#0f172a,#4f46e5)',
  Sport: 'linear-gradient(135deg,#059669,#0ea5e9)',
  Food: 'linear-gradient(135deg,#ea580c,#eab308)',
  Workshop: 'linear-gradient(135deg,#2563eb,#14b8a6)',
  Community: 'linear-gradient(135deg,#be185d,#6366f1)',
  Gaming: 'linear-gradient(135deg,#4c1d95,#06b6d4)',
  Fitness: 'linear-gradient(135deg,#15803d,#84cc16)',
};
const COVER_PRESETS = [
  { id: 'none', label: 'Kategorie', style: 'linear-gradient(135deg,#4f46e5,#06b6d4)', url: '' },
  { id: 'p1', label: 'Konzert', url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=80' },
  { id: 'p2', label: 'Tech', url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80' },
  { id: 'p3', label: 'Food', url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80' },
  { id: 'p4', label: 'Sport', url: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=80' },
  { id: 'p5', label: 'Workshop', url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=80' },
];
const ACCENTS = [
  ['indigo', '#4f46e5'],
  ['emerald', '#059669'],
  ['rose', '#e11d48'],
  ['amber', '#d97706'],
  ['cyan', '#0284c7'],
];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]
));

const safeUrl = (raw) => {
  const s = String(raw ?? '').trim();
  if (!/^https?:\/\//i.test(s)) return '';
  return s.replace(/["'()\r\n]/g, '');
};

const fmtDate = (iso) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Unbekannt';
  return d.toLocaleString('de-DE', {
    weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
};

const fmtPrice = (c) => (Number(c) > 0 ? (Number(c) / 100).toFixed(2).replace('.', ',') + ' €' : 'Kostenlos');
const monthShort = (iso) => new Date(iso).toLocaleString('de-DE', { month: 'short' }).replace('.', '');
const dayNum = (iso) => String(new Date(iso).getDate()).padStart(2, '0');

const countdown = (iso) => {
  const diff = new Date(iso).getTime() - Date.now();
  if (Number.isNaN(diff)) return '';
  if (diff < -7200000) return 'Beendet';
  if (diff < 0) return 'Läuft gerade';
  const hrs = Math.floor(diff / 3600000);
  if (hrs < 1) return `In ${Math.max(1, Math.floor(diff / 60000))} Min.`;
  if (hrs < 24) return `In ${hrs} Std.`;
  const days = Math.floor(hrs / 24);
  return days === 1 ? 'Morgen' : `In ${days} Tagen`;
};

const coverStyle = (ev) => {
  const url = safeUrl(ev?.image_url);
  if (url) return `background-image:url('${esc(url)}')`;
  return `background:${GRADIENTS[ev?.category] || GRADIENTS.Community}`;
};

const parsePriceEuro = (raw) => {
  const cleaned = String(raw ?? '0').trim().replace(/\s+/g, '').replace(',', '.');
  if (cleaned === '') return 0;
  return Number(cleaned);
};

const formatErr = (err) => {
  const msg = err?.message || String(err || 'Unbekannter Fehler');
  if (/row-level security/i.test(msg)) {
    return 'Keine Berechtigung (RLS). Dein Konto braucht in Supabase die Rolle "admin" oder "organizer".';
  }
  if (/foreign key/i.test(msg) && /profiles/i.test(msg)) {
    return 'Dein Eintrag in public.profiles fehlt in Supabase. Bitte erst das Profil-Insert-SQL ausführen.';
  }
  if (/Invalid time/i.test(msg)) return 'Bitte ein gültiges Datum & eine gültige Uhrzeit angeben.';
  if (/Failed to fetch/i.test(msg)) return 'Verbindung zu Supabase fehlgeschlagen. Prüfe Internet & Projekt-URL.';
  return msg + (err?.details ? ` (${err.details})` : '');
};

const state = {
  loading: true,
  savingEvent: false,
  loadSeq: 0,
  deepLinkHandled: false,
  view: 'events',
  q: '',
  cat: 'Alle',
  filter: 'all',
  sort: 'date',
  organizerFilter: null,
  ticketTab: 'bookings',
  user: null,
  profile: null,
  profileMissing: false,
  events: [],
  counts: {},
  ratings: {},
  publicProfiles: {},
  myBookings: [],
  myFavs: new Set(),
  notifications: [],
  myRequests: [],
  adminData: { profiles: [], requests: [], logs: [] },
  attendeeCache: [],
  attendeeQ: '',
  attendeeStatus: 'all',
  attendeeEventId: null,
};

if (localStorage.getItem('ea_dark') === '1') document.body.classList.add('dark');
document.body.dataset.accent = localStorage.getItem('ea_accent') || 'indigo';

const viewEl = document.getElementById('view');
const modalRoot = document.getElementById('modal-root');

function toast(msg, type = '') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => el.remove(), type === 'err' ? 5500 : 3000);
}

function showModalErr(boxId, message) {
  const box = document.getElementById(boxId);
  if (box) {
    box.textContent = message;
    box.classList.remove('hidden');
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function hideModalErr(boxId) {
  const box = document.getElementById(boxId);
  if (box) {
    box.textContent = '';
    box.classList.add('hidden');
  }
}

const closeModal = () => { modalRoot.innerHTML = ''; };
const openModal = (html) => {
  modalRoot.innerHTML = `<div class="modal-backdrop" data-close="1"><div class="modal-panel"><div class="grab"></div>${html}</div></div>`;
};

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalRoot.innerHTML) closeModal();
});

function drawQR(text, sizePx = 160) {
  let seed = 0;
  for (let i = 0; i < text.length; i++) seed = (seed * 31 + text.charCodeAt(i)) >>> 0;
  const n = 15;
  const s = 10;
  const size = n * s;
  let rects = '';
  const corner = (x, y) => (
    `<rect x="${x * s}" y="${y * s}" width="${3 * s}" height="${3 * s}" fill="#0f172a"/>` +
    `<rect x="${(x + 0.6) * s}" y="${(y + 0.6) * s}" width="${1.8 * s}" height="${1.8 * s}" fill="#fff"/>` +
    `<rect x="${(x + 1) * s}" y="${(y + 1) * s}" width="${s}" height="${s}" fill="#0f172a"/>`
  );
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if ((x < 4 && y < 4) || (x > n - 5 && y < 4) || (x < 4 && y > n - 5)) continue;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      if ((seed >>> 24) & 1) rects += `<rect x="${x * s}" y="${y * s}" width="${s}" height="${s}" fill="#0f172a"/>`;
    }
  }
  return `<svg id="qr-svg" viewBox="0 0 ${size} ${size}" width="${sizePx}" height="${sizePx}" xmlns="http://www.w3.org/2000/svg"><rect width="${size}" height="${size}" fill="#fff"/>${rects}${corner(0, 0)}${corner(n - 3, 0)}${corner(0, n - 3)}</svg>`;
}

function downloadQRPng(code) {
  const svg = document.getElementById('qr-svg');
  if (!svg) return toast('QR-Grafik nicht gefunden.', 'err');
  const xml = new XMLSerializer().serializeToString(svg);
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas');
    c.width = 480;
    c.height = 540;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 40, 30, 400, 400);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 34px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(code, 240, 490);
    const a = document.createElement('a');
    a.download = `ticket-${code}.png`;
    a.href = c.toDataURL('image/png');
    a.click();
    toast('QR-Ticket als PNG gespeichert', 'ok');
  };
  img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(xml)));
}

function downloadFile(name, content, mime) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type: mime }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

function exportICS(ev) {
  const pad = (d) => new Date(d).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const end = new Date(new Date(ev.starts_at).getTime() + 2 * 3600000);
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `DTSTART:${pad(ev.starts_at)}`,
    `DTEND:${pad(end)}`,
    `SUMMARY:${ev.title}`,
    `LOCATION:${ev.location}`,
    `DESCRIPTION:${(ev.description || '').replace(/\r?\n/g, ' ')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const slug = ev.title.toLowerCase().replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'event';
  downloadFile(`${slug}.ics`, ics, 'text/calendar;charset=utf-8');
  toast('Kalender-Datei (.ics) gespeichert', 'ok');
}

async function exportCSV(ev) {
  const { data, error } = await supabase.rpc('get_event_attendees', { p_event_id: ev.id });
  if (error) return toast(formatErr(error), 'err');
  const lines = ['Ticket-Code;Name;Plaetze;Status;Check-In'];
  (data || []).forEach((b) => {
    lines.push(`${b.ticket_code};"${(b.display_name || '').replace(/"/g, '""')}";${b.seats};${b.status};${b.checked_in_at || ''}`);
  });
  downloadFile(`teilnehmer-${ev.id}.csv`, lines.join('\n'), 'text/csv;charset=utf-8');
  toast('CSV exportiert', 'ok');
}

async function shareEvent(ev) {
  const url = `${window.location.origin}${window.location.pathname}?event=${ev.id}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: ev.title, text: `${ev.title} – ${fmtDate(ev.starts_at)}`, url });
      return;
    } catch (e) {
      if (e?.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    toast('Event-Link kopiert!', 'ok');
  } catch {
    prompt('Event-Link kopieren:', url);
  }
}

async function loadData() {
  const seq = ++state.loadSeq;
  state.loading = true;
  if (!state.events.length && viewEl) {
    viewEl.innerHTML = `<div class="grid-cards">${'<div class="skeleton"></div>'.repeat(3)}</div>`;
  }

  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (seq !== state.loadSeq) return;
    const user = session?.user || null;

    const [evRes, cntRes, ratRes, ppRes] = await Promise.all([
      supabase.from('events').select('*').order('starts_at', { ascending: true }),
      supabase.rpc('get_event_counts'),
      supabase.rpc('get_event_ratings'),
      supabase.from('public_profiles').select('*'),
    ]);
    if (seq !== state.loadSeq) return;

    if (evRes.error) {
      console.error('Events load error:', evRes.error);
      toast('Events laden fehlgeschlagen: ' + formatErr(evRes.error), 'err');
    }
    if (cntRes.error) console.warn('get_event_counts error:', cntRes.error.message);
    if (ratRes.error) console.warn('get_event_ratings error:', ratRes.error.message);
    if (ppRes.error) console.warn('public_profiles error:', ppRes.error.message);

    state.user = user;
    state.events = evRes.data || [];
    state.counts = Object.fromEntries((cntRes.data || []).map((c) => [c.event_id, c]));
    state.ratings = Object.fromEntries((ratRes.data || []).map((r) => [r.event_id, r]));
    state.publicProfiles = Object.fromEntries((ppRes.data || []).map((p) => [p.id, p]));
    state.profileMissing = false;

    if (user) {
      const [pr, bk, fv, nf, rq] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
        supabase.from('bookings').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('favorites').select('event_id').eq('user_id', user.id),
        supabase.from('notifications').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('organizer_requests').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
      ]);
      if (seq !== state.loadSeq) return;

      if (pr.error) console.error('Profile load error:', pr.error);
      state.profile = pr.data || null;
      if (!state.profile) state.profileMissing = true;
      state.myBookings = bk.data || [];
      state.myFavs = new Set((fv.data || []).map((f) => f.event_id));
      state.notifications = nf.data || [];
      state.myRequests = rq.data || [];

      if (state.profile?.role === 'admin') {
        const [ap, ar, al] = await Promise.all([
          supabase.from('profiles').select('*').order('created_at', { ascending: false }),
          supabase.from('organizer_requests').select('*').order('created_at', { ascending: false }),
          supabase.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(30),
        ]);
        if (seq !== state.loadSeq) return;
        state.adminData = {
          profiles: ap.data || [],
          requests: ar.data || [],
          logs: al.data || [],
        };
      } else {
        state.adminData = { profiles: [], requests: [], logs: [] };
      }
    } else {
      state.profile = null;
      state.myBookings = [];
      state.myFavs = new Set();
      state.notifications = [];
      state.myRequests = [];
      state.adminData = { profiles: [], requests: [], logs: [] };
    }
  } catch (err) {
    console.error('loadData failed:', err);
    toast('Ladefehler: ' + formatErr(err), 'err');
  } finally {
    if (seq === state.loadSeq) {
      state.loading = false;
      render();
      if (!state.deepLinkHandled) {
        const deepId = new URLSearchParams(window.location.search).get('event');
        if (deepId && state.events.some((e) => e.id === deepId)) {
          state.deepLinkHandled = true;
          openDetailModal(deepId);
          history.replaceState({}, '', window.location.pathname);
        }
      }
    }
  }
}

const bookedOf = (id) => Number(state.counts[id]?.booked_seats || 0);
const wlOf = (id) => Number(state.counts[id]?.waitlist_seats || 0);

function updateChrome() {
  const pill = document.getElementById('role-pill');
  const btn = document.getElementById('btn-auth');
  const dot = document.getElementById('notif-dot');
  if (state.user) {
    pill.textContent = state.profile?.role || 'ohne profil';
    pill.classList.remove('hidden');
    btn.textContent = (state.profile?.display_name || state.user.email || 'Profil').split(/[\s@]/)[0];
    const unread = state.notifications.filter((n) => !n.is_read).length;
    dot.textContent = unread;
    dot.classList.toggle('hidden', unread === 0);
  } else {
    pill.classList.add('hidden');
    btn.textContent = 'Login';
    dot.classList.add('hidden');
  }
  document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.nav === state.view));
}

function renderProfileWarning() {
  if (!state.profileMissing) return '';
  return `<div class="alert alert-err" style="margin-bottom:1rem">
    <strong>⚠️ Dein Profil fehlt in Supabase!</strong><br>
    Du bist eingeloggt (<code>${esc(state.user?.email)}</code>), aber in <code>public.profiles</code> fehlt dein Eintrag – deshalb kannst du noch keine Events anlegen. Führe das Admin-Insert-SQL in Supabase aus und klicke danach auf <button class="link-btn" type="button" data-action="reload">Neu laden</button>.
  </div>`;
}

function renderEventCardHTML(ev) {
  const b = bookedOf(ev.id);
  const free = Math.max(0, ev.capacity - b);
  const pct = ev.capacity > 0 ? Math.min(100, Math.round((b / ev.capacity) * 100)) : 0;
  const r = state.ratings[ev.id];
  const fav = state.myFavs.has(ev.id);
  const orgName = state.publicProfiles[ev.created_by]?.display_name || 'Veranstalter';
  const hot = free > 0 && pct >= 80;
  return `<article class="card event-card" data-action="detail" data-id="${ev.id}">
    <div class="cover" style="${coverStyle(ev)}">
      <div class="row between">
        <div class="date-badge"><span class="m">${monthShort(ev.starts_at)}</span><span class="d">${dayNum(ev.starts_at)}</span></div>
        <button class="fav-btn" type="button" data-action="fav" data-id="${ev.id}" aria-label="Favorit">${fav ? '❤️' : '🤍'}</button>
      </div>
      <div class="row wrap-row">
        <span class="tag">${esc(ev.category)}</span>
        ${ev.price_cents === 0 ? '<span class="tag tag-free">Gratis</span>' : ''}
        ${free === 0 ? '<span class="tag tag-full">Warteliste</span>' : hot ? '<span class="tag tag-hot">Fast voll</span>' : ''}
        ${ev.status !== 'published' ? `<span class="status-pill s-${ev.status}">${esc(ev.status)}</span>` : ''}
      </div>
    </div>
    <div class="pad stack" style="gap:.45rem;flex:1">
      <div class="xs" style="color:var(--accent);font-weight:800;text-transform:uppercase;letter-spacing:.04em">${countdown(ev.starts_at)} · ${fmtDate(ev.starts_at)}</div>
      <h3 style="margin:0;font-size:1.05rem;line-height:1.25">${esc(ev.title)}</h3>
      <div class="small muted">📍 ${esc(ev.location)}</div>
      <div class="xs muted">von ${esc(orgName)} ${r ? `· ⭐ ${r.avg_rating} (${r.review_count})` : ''}</div>
      <div style="margin-top:auto;padding-top:.4rem" class="stack">
        <div class="progress"><span style="width:${pct}%"></span></div>
        <div class="row between small">
          <strong style="font-size:.98rem">${fmtPrice(ev.price_cents)}</strong>
          <span class="muted">${free > 0 ? `${free} / ${ev.capacity} frei` : `${wlOf(ev.id)} auf WL`}</span>
        </div>
      </div>
    </div>
  </article>`;
}

function getFilteredEvents() {
  let list = [...state.events];
  if (state.organizerFilter) list = list.filter((e) => e.created_by === state.organizerFilter);
  if (state.cat !== 'Alle') list = list.filter((e) => e.category === state.cat);
  if (state.q.trim()) {
    const q = state.q.toLowerCase();
    list = list.filter((e) => `${e.title} ${e.location} ${e.description} ${e.category}`.toLowerCase().includes(q));
  }
  if (state.filter === 'free') list = list.filter((e) => e.price_cents === 0);
  if (state.filter === 'avail') list = list.filter((e) => e.capacity - bookedOf(e.id) > 0);
  if (state.filter === 'upcoming') list = list.filter((e) => new Date(e.starts_at).getTime() >= Date.now());
  if (state.filter === 'fav') list = list.filter((e) => state.myFavs.has(e.id));

  if (state.sort === 'date') list.sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  if (state.sort === 'price') list.sort((a, b) => a.price_cents - b.price_cents);
  if (state.sort === 'popular') list.sort((a, b) => bookedOf(b.id) - bookedOf(a.id));
  return list;
}

function renderEventsResultsOnly() {
  const box = document.getElementById('events-results');
  if (!box) return;
  const list = getFilteredEvents();
  const canCreate = state.profile && ['organizer', 'admin'].includes(state.profile.role);
  const clearBtn = document.getElementById('search-clear-btn');
  if (clearBtn) clearBtn.classList.toggle('hidden', !state.q);

  box.innerHTML = list.length
    ? `<div class="grid-cards">${list.map(renderEventCardHTML).join('')}</div>`
    : `<div class="card pad stack" style="text-align:center;padding:2.2rem 1rem">
        <div style="font-size:2.4rem">🗓️</div>
        <strong>Keine Events gefunden</strong>
        <div class="small muted">Passe deine Filter an${canCreate ? ' oder erstelle ein neues Event.' : '.'}</div>
        <div class="row" style="justify-content:center">
          ${(state.q || state.cat !== 'Alle' || state.filter !== 'all' || state.organizerFilter)
            ? `<button class="btn btn-ghost btn-sm" type="button" data-action="reset-filters">Filter zurücksetzen</button>` : ''}
          ${canCreate ? `<button class="btn btn-primary btn-sm" type="button" data-action="new-event">+ Event erstellen</button>` : ''}
        </div>
      </div>`;
}

function renderEvents() {
  const featured = state.events.find((e) => e.status === 'published' && new Date(e.starts_at).getTime() > Date.now());
  const canCreate = state.profile && ['organizer', 'admin'].includes(state.profile.role);
  const featUrl = safeUrl(featured?.image_url);

  viewEl.innerHTML = `
    ${renderProfileWarning()}
    ${featured ? `
      <div class="hero" style="${featUrl ? `background-image:url('${esc(featUrl)}')` : ''}">
        <span class="hero-kicker">🔥 Nächstes Highlight · ${countdown(featured.starts_at)}</span>
        <h2>${esc(featured.title)}</h2>
        <div class="small" style="opacity:.92;margin-bottom:.85rem">📅 ${fmtDate(featured.starts_at)} · 📍 ${esc(featured.location)} · ${fmtPrice(featured.price_cents)}</div>
        <div class="row wrap-row">
          <button class="btn btn-primary btn-sm" type="button" data-action="detail" data-id="${featured.id}">Platz sichern</button>
          <button class="btn btn-ghost btn-sm" style="background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.25)" type="button" data-action="share" data-id="${featured.id}">Teilen</button>
        </div>
      </div>
    ` : `
      <div class="hero">
        <span class="hero-kicker">Willkommen bei EventApp</span>
        <h2>Entdecke Events oder starte dein eigenes</h2>
        <div class="small" style="opacity:.92;margin-bottom:.85rem">Live-Buchung, Warteliste, digitale QR-Tickets &amp; Check-in – komplett serverseitig.</div>
        <div class="row wrap-row">
          ${canCreate ? `<button class="btn btn-primary btn-sm" type="button" data-action="new-event">+ Erstes Event erstellen</button>`
            : !state.user ? `<button class="btn btn-primary btn-sm" type="button" data-action="open-login">Mit Google starten</button>` : ''}
        </div>
      </div>
    `}

    <div class="stack" style="margin-bottom:1.1rem">
      <div class="search-bar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input class="input" id="search-input" type="search" placeholder="Events, Städte oder Themen suchen…" value="${esc(state.q)}">
        <button id="search-clear-btn" class="search-clear ${state.q ? '' : 'hidden'}" type="button" data-action="clear-q" aria-label="Suche löschen">✕</button>
      </div>
      <div class="chip-row">${CATEGORIES.map((c) => `<button type="button" class="chip ${state.cat === c ? 'active' : ''}" data-action="cat" data-val="${c}">${c}</button>`).join('')}</div>
      <div class="row wrap-row between">
        <div class="chip-row">
          ${[['all', 'Alle'], ['upcoming', 'Demnächst'], ['avail', 'Freie Plätze'], ['free', 'Kostenlos'], ['fav', 'Merkliste']].map(([k, l]) => `<button type="button" class="chip ${state.filter === k ? 'active' : ''}" data-action="filter" data-val="${k}">${l}</button>`).join('')}
        </div>
        <select id="sort-select" style="width:auto;padding:.38rem .75rem;font-size:.8rem;border-radius:999px">
          <option value="date" ${state.sort === 'date' ? 'selected' : ''}>Sort: Datum</option>
          <option value="popular" ${state.sort === 'popular' ? 'selected' : ''}>Sort: Beliebt</option>
          <option value="price" ${state.sort === 'price' ? 'selected' : ''}>Sort: Preis</option>
        </select>
      </div>
      ${state.organizerFilter ? `<div class="row"><span class="status-pill s-confirmed">Filter: Veranstalter ${esc(state.publicProfiles[state.organizerFilter]?.display_name || '')}</span><button class="link-btn small" type="button" data-action="clear-org">Filter löschen</button></div>` : ''}
    </div>

    <div id="events-results"></div>`;

  renderEventsResultsOnly();
}

function renderBookings() {
  if (!state.user) {
    viewEl.innerHTML = `<div class="card pad stack" style="text-align:center;padding:2.5rem 1rem"><div style="font-size:2.5rem">🎟️</div><h2 style="margin:0">Deine Tickets &amp; Merkliste</h2><p class="muted">Melde dich an, um deine Buchungen und QR-Tickets aufzurufen.</p><button class="btn btn-primary" type="button" data-action="open-login">Jetzt einloggen</button></div>`;
    return;
  }
  const active = state.myBookings.filter((b) => b.status !== 'cancelled');
  const favs = state.events.filter((e) => state.myFavs.has(e.id));
  viewEl.innerHTML = `
    <div class="row between wrap-row" style="margin-bottom:1rem">
      <h2 style="margin:0">Tickets &amp; Merkliste</h2>
      <div class="row">
        <button class="chip ${state.ticketTab === 'bookings' ? 'active' : ''}" type="button" data-action="ttab" data-val="bookings">Buchungen (${active.length})</button>
        <button class="chip ${state.ticketTab === 'favs' ? 'active' : ''}" type="button" data-action="ttab" data-val="favs">Merkliste (${favs.length})</button>
      </div>
    </div>
    ${state.ticketTab === 'bookings' ? (active.length ? `<div class="stack">${active.map((b) => {
      const ev = state.events.find((e) => e.id === b.event_id);
      if (!ev) return '';
      return `<div class="card pad row wrap-row between">
        <div class="row" style="flex:1;min-width:220px;align-items:flex-start">
          <div class="date-badge" style="background:var(--surface-3)"><span class="m">${monthShort(ev.starts_at)}</span><span class="d" style="color:var(--text)">${dayNum(ev.starts_at)}</span></div>
          <div>
            <div class="row wrap-row"><strong>${esc(ev.title)}</strong><span class="status-pill s-${b.status}">${b.status === 'confirmed' ? 'Bestätigt' : 'Warteliste'}</span>${b.checked_in_at ? '<span class="status-pill s-approved">✅ Eingecheckt</span>' : ''}</div>
            <div class="small muted">${fmtDate(ev.starts_at)} · ${esc(ev.location)}</div>
            <div class="small">🎟 <strong>${b.seats}×</strong> · Code: <code>${esc(b.ticket_code)}</code></div>
          </div>
        </div>
        <div class="row wrap-row">
          ${b.status === 'confirmed' ? `<button class="btn btn-primary btn-sm" type="button" data-action="qr" data-id="${b.id}">QR-Ticket</button>` : ''}
          <button class="btn btn-ghost btn-sm" type="button" data-action="ics" data-id="${ev.id}">.ics</button>
          <button class="btn btn-danger btn-sm" type="button" data-action="cancel-booking" data-id="${b.id}">Storno</button>
        </div>
      </div>`;
    }).join('')}</div>` : `<div class="card pad muted" style="text-align:center;padding:2rem">Noch keine Buchungen.</div>`)
    : (favs.length ? `<div class="grid-cards">${favs.map(renderEventCardHTML).join('')}</div>` : `<div class="card pad muted" style="text-align:center;padding:2rem">Deine Merkliste ist noch leer.</div>`)}`;
}

function renderManage() {
  if (!state.user) {
    viewEl.innerHTML = `<div class="card pad stack" style="text-align:center;padding:2.5rem 1rem"><h2 style="margin:0">Events verwalten</h2><p class="muted">Bitte melde dich an.</p><button class="btn btn-primary" type="button" data-action="open-login">Login</button></div>`;
    return;
  }
  if (state.profileMissing) {
    viewEl.innerHTML = renderProfileWarning();
    return;
  }
  if (state.profile?.role === 'user') {
    const pending = state.myRequests.find((r) => r.status === 'pending');
    viewEl.innerHTML = `<div class="card pad stack">
      <h2 style="margin:0">Veranstalter werden</h2>
      <p class="muted">Mit der Rolle <strong>user</strong> kannst du Events buchen. Beantrage hier die Freischaltung zum Erstellen eigener Events:</p>
      ${pending ? `<div class="status-pill s-pending" style="padding:.5rem .9rem;font-size:.85rem">⏳ Antrag wird geprüft: "${esc(pending.reason)}"</div>`
        : `<form id="req-org-form" class="stack" novalidate><textarea name="reason" rows="3" placeholder="Was für Events möchtest du erstellen?"></textarea><div id="req-form-err" class="alert alert-err hidden"></div><button class="btn btn-primary" type="submit">Antrag absenden</button></form>`}
    </div>`;
    return;
  }
  const mine = state.events.filter((e) => state.profile.role === 'admin' || e.created_by === state.user.id);
  const totalGuests = mine.reduce((s, e) => s + bookedOf(e.id), 0);
  const totalCap = mine.reduce((s, e) => s + e.capacity, 0);
  const totalRev = mine.reduce((s, e) => s + bookedOf(e.id) * e.price_cents, 0);
  const avgFill = totalCap ? Math.round((totalGuests / totalCap) * 100) : 0;

  viewEl.innerHTML = `
    <div class="row between wrap-row" style="margin-bottom:1rem">
      <div><h2 style="margin:0">Event-Studio</h2><div class="small muted">${state.profile.role === 'admin' ? 'Alle Events (Admin)' : 'Deine eigenen Events'}</div></div>
      <button class="btn btn-primary" type="button" data-action="new-event">+ Neues Event</button>
    </div>
    <div class="grid-kpi" style="margin-bottom:1rem">
      <div class="card pad kpi"><div class="xs muted">Events</div><div class="kpi-val">${mine.length}</div></div>
      <div class="card pad kpi"><div class="xs muted">Buchungen</div><div class="kpi-val">${totalGuests}</div></div>
      <div class="card pad kpi"><div class="xs muted">Auslastung</div><div class="kpi-val">${avgFill}%</div></div>
      <div class="card pad kpi"><div class="xs muted">Umsatz</div><div class="kpi-val">${fmtPrice(totalRev)}</div></div>
    </div>
    <div class="stack">${mine.map((ev) => {
      const b = bookedOf(ev.id);
      const wl = wlOf(ev.id);
      const pct = ev.capacity > 0 ? Math.min(100, Math.round((b / ev.capacity) * 100)) : 0;
      return `<div class="card pad stack">
        <div class="row between wrap-row">
          <div class="row" style="flex:1;min-width:220px">
            <div style="width:58px;height:58px;border-radius:12px;flex-shrink:0;background-size:cover;background-position:center;${coverStyle(ev)}"></div>
            <div>
              <div class="row wrap-row"><strong>${esc(ev.title)}</strong><span class="status-pill s-${ev.status}">${esc(ev.status)}</span></div>
              <div class="small muted">${fmtDate(ev.starts_at)} · ${esc(ev.location)}</div>
            </div>
          </div>
          <div style="text-align:right"><strong>${b} / ${ev.capacity}</strong><div class="xs muted">${pct}%${wl ? ` · +${wl} WL` : ''}</div></div>
        </div>
        <div class="progress"><span style="width:${pct}%"></span></div>
        <div class="row wrap-row">
          <button class="btn btn-primary btn-sm" type="button" data-action="attendees" data-id="${ev.id}">👥 Teilnehmer &amp; Check-in</button>
          <button class="btn btn-ghost btn-sm" type="button" data-action="edit-event" data-id="${ev.id}">✏️ Bearbeiten</button>
          <button class="btn btn-ghost btn-sm" type="button" data-action="dup-event" data-id="${ev.id}">📋 Duplizieren</button>
          <button class="btn btn-ghost btn-sm" type="button" data-action="share" data-id="${ev.id}">🔗 Link</button>
          <button class="btn btn-ghost btn-sm" type="button" data-action="csv" data-id="${ev.id}">⬇ CSV</button>
          <button class="btn btn-danger btn-sm" type="button" data-action="del-event" data-id="${ev.id}">🗑</button>
        </div>
      </div>`;
    }).join('') || `<div class="card pad stack" style="text-align:center;padding:2rem"><strong>Noch keine Events angelegt</strong><button class="btn btn-primary btn-sm" style="align-self:center" type="button" data-action="new-event">+ Erstes Event erstellen</button></div>`}</div>`;
}

function renderAdmin() {
  if (state.profile?.role !== 'admin') {
    viewEl.innerHTML = `${renderProfileWarning()}<div class="card pad stack" style="text-align:center;padding:2rem"><h2 style="margin:0">Admin-Bereich geschützt</h2><p class="muted">Nur für Rolle <strong>admin</strong> freigegeben.</p></div>`;
    return;
  }
  const pending = state.adminData.requests.filter((r) => r.status === 'pending');
  const totalBookings = state.events.reduce((s, e) => s + bookedOf(e.id), 0);
  viewEl.innerHTML = `
    <h2 style="margin-top:0">Admin-Cockpit</h2>
    <div class="grid-kpi" style="margin-bottom:1rem">
      <div class="card pad"><div class="xs muted">Benutzer</div><div class="kpi-val">${state.adminData.profiles.length}</div></div>
      <div class="card pad"><div class="xs muted">Events</div><div class="kpi-val">${state.events.length}</div></div>
      <div class="card pad"><div class="xs muted">Plätze gebucht</div><div class="kpi-val">${totalBookings}</div></div>
      <div class="card pad"><div class="xs muted">Offene Anträge</div><div class="kpi-val">${pending.length}</div></div>
    </div>
    <div class="card pad stack" style="margin-bottom:1rem">
      <h3 style="margin:0">Veranstalter-Anträge (${pending.length})</h3>
      ${pending.map((r) => {
        const usr = state.adminData.profiles.find((p) => p.id === r.user_id);
        return `<div class="row between wrap-row" style="border-bottom:1px solid var(--border);padding:.5rem 0">
          <div><strong>${esc(usr?.display_name || r.user_id)}</strong><div class="small muted">"${esc(r.reason)}"</div></div>
          <div class="row">
            <button class="btn btn-ok btn-sm" type="button" data-action="approve-req" data-id="${r.id}">Freigeben</button>
            <button class="btn btn-danger btn-sm" type="button" data-action="reject-req" data-id="${r.id}">Ablehnen</button>
          </div>
        </div>`;
      }).join('') || '<div class="small muted">Keine offenen Anträge.</div>'}
    </div>
    <div class="card pad stack" style="margin-bottom:1rem">
      <h3 style="margin:0">Rollenverwaltung</h3>
      <div class="table-wrap"><table><thead><tr><th>Name</th><th>Rolle</th></tr></thead><tbody>
        ${state.adminData.profiles.map((p) => `<tr><td><strong>${esc(p.display_name)}</strong>${p.id === state.user.id ? ' <span class="xs muted">(du)</span>' : ''}</td><td><select data-role-user="${p.id}" data-prev-role="${p.role}" style="width:auto;padding:.35rem .6rem;font-size:.82rem">${['user', 'organizer', 'admin'].map((r) => `<option value="${r}" ${p.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select></td></tr>`).join('')}
      </tbody></table></div>
    </div>
    <div class="card pad stack">
      <h3 style="margin:0">Audit-Log (letzte 30)</h3>
      <div class="table-wrap"><table><thead><tr><th>Zeit</th><th>Aktion</th><th>Ziel</th></tr></thead><tbody>
        ${state.adminData.logs.map((l) => `<tr><td class="xs muted">${new Date(l.created_at).toLocaleString('de-DE')}</td><td><code>${esc(l.action)}</code></td><td class="xs muted">${esc(l.target_type)}</td></tr>`).join('') || '<tr><td colspan="3" class="muted">Keine Einträge.</td></tr>'}
      </tbody></table></div>
    </div>`;
}

function renderProfile() {
  const dark = document.body.classList.contains('dark');
  const curAccent = document.body.dataset.accent || 'indigo';
  const themeBox = `
    <div class="card pad stack">
      <h3 style="margin:0">Design &amp; Erscheinungsbild</h3>
      <div class="row between">
        <span class="small">Farbschema</span>
        <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-dark">${dark ? '☀️ Light Mode' : '🌙 Dark Mode'}</button>
      </div>
      <div class="row between">
        <span class="small">Akzentfarbe</span>
        <div class="row">${ACCENTS.map(([k, hex]) => `<button class="accent-dot ${curAccent === k ? 'active' : ''}" style="background:${hex}" type="button" data-action="accent" data-val="${k}" aria-label="${k}"></button>`).join('')}</div>
      </div>
    </div>`;

  if (!state.user) {
    viewEl.innerHTML = `<div class="stack"><div class="card pad stack" style="text-align:center;padding:2rem"><h2 style="margin:0">Profil</h2><p class="muted">Melde dich an, um Profil, Rolle &amp; Einstellungen zu verwalten.</p><button class="btn btn-primary" type="button" data-action="open-login">Login / Registrieren</button></div>${themeBox}</div>`;
    return;
  }

  const p = state.profile || { display_name: state.user.email, bio: '', role: 'fehlend', avatar_url: '' };
  viewEl.innerHTML = `<div class="stack">
    ${renderProfileWarning()}
    <div class="card pad stack">
      <div class="row">
        ${safeUrl(p.avatar_url) ? `<img class="avatar" src="${esc(safeUrl(p.avatar_url))}" alt="Avatar">` : `<div class="avatar">${esc((p.display_name || 'U')[0].toUpperCase())}</div>`}
        <div><h2 style="margin:0">${esc(p.display_name)}</h2><div class="small muted">${esc(state.user.email)}</div><span class="status-pill s-approved" style="margin-top:.3rem">Rolle: ${esc(p.role.toUpperCase())}</span></div>
      </div>
      <form id="profile-form" class="stack" novalidate>
        <label class="small muted">Anzeigename<input class="input" name="name" value="${esc(p.display_name)}"></label>
        <label class="small muted">Bio<textarea class="input" name="bio" rows="2">${esc(p.bio || '')}</textarea></label>
        <label class="small muted">Avatar-Bild URL<input class="input" name="avatar" type="text" placeholder="https://…" value="${esc(p.avatar_url || '')}"></label>
        <div id="prof-form-err" class="alert alert-err hidden"></div>
        <button class="btn btn-primary" type="submit" ${state.profileMissing ? 'disabled' : ''}>Profil speichern</button>
      </form>
      <div class="row wrap-row">
        <button class="btn btn-ghost btn-sm" type="button" data-action="logout">Ausloggen</button>
        <button class="btn btn-danger btn-sm" type="button" data-action="delete-account">Account löschen</button>
      </div>
    </div>
    ${themeBox}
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
    <div class="row between" style="margin-bottom:.85rem"><h3 style="margin:0">${tab === 'login' ? 'Willkommen zurück' : 'Account erstellen'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">✕</button></div>
    <button class="btn btn-google" type="button" data-action="google-login">
      <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H1.2v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.2 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.2a12 12 0 0 0 0 10.8l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.2 6.6l4 3.1c1-2.9 3.6-4.9 6.8-4.9z"/></svg>
      Mit Google fortfahren
    </button>
    <div class="xs muted" style="text-align:center;margin:.85rem 0">— oder mit E-Mail —</div>
    <div class="row" style="margin-bottom:.75rem">
      <button class="chip ${tab === 'login' ? 'active' : ''}" type="button" data-action="auth-tab" data-val="login">Login</button>
      <button class="chip ${tab === 'register' ? 'active' : ''}" type="button" data-action="auth-tab" data-val="register">Registrieren</button>
    </div>
    <div id="auth-form-err" class="alert alert-err hidden" style="margin-bottom:.65rem"></div>
    ${tab === 'login'
      ? `<form id="login-form" class="stack" novalidate><input class="input" name="email" type="email" placeholder="E-Mail"><input class="input" name="password" type="password" placeholder="Passwort"><button class="btn btn-primary" type="submit">Einloggen</button></form>`
      : `<form id="register-form" class="stack" novalidate><input class="input" name="name" placeholder="Dein Name"><input class="input" name="email" type="email" placeholder="E-Mail"><input class="input" name="password" type="password" placeholder="Passwort (min. 8 Zeichen)"><button class="btn btn-primary" type="submit">Account anlegen</button></form>`}`);
}

async function openDetailModal(eventId) {
  const ev = state.events.find((e) => e.id === eventId);
  if (!ev) return;
  const { data: comments } = await supabase.from('comments').select('*').eq('event_id', eventId).order('created_at', { ascending: false });
  const free = Math.max(0, ev.capacity - bookedOf(ev.id));
  const myB = state.myBookings.find((b) => b.event_id === ev.id && b.status !== 'cancelled');
  const org = state.publicProfiles[ev.created_by];
  openModal(`
    <div class="cover" style="${coverStyle(ev)};border-radius:1.05rem;margin-bottom:1rem;height:185px">
      <div class="row between"><span class="tag">${esc(ev.category)} · ${countdown(ev.starts_at)}</span><button class="fav-btn" type="button" data-close="1">✕</button></div>
      <h2 style="margin:0;text-shadow:0 2px 12px rgba(0,0,0,.4)">${esc(ev.title)}</h2>
    </div>
    <div class="stack">
      <div class="small muted">📅 ${fmtDate(ev.starts_at)}<br>📍 ${esc(ev.location)}<br>👤 Veranstalter: <button class="link-btn" type="button" data-action="filter-org" data-id="${ev.created_by}">${esc(org?.display_name || 'Unbekannt')}</button></div>
      <p style="margin:0;white-space:pre-line;line-height:1.5">${esc(ev.description)}</p>
      <div class="grid-2 card pad" style="background:var(--surface-2)">
        <div><div class="xs muted">Preis</div><strong style="font-size:1.1rem">${fmtPrice(ev.price_cents)}</strong></div>
        <div><div class="xs muted">Verfügbarkeit</div><strong>${free > 0 ? `${free} / ${ev.capacity} frei` : `Ausgebucht (${wlOf(ev.id)} WL)`}</strong></div>
      </div>
      ${ev.status !== 'published'
        ? `<div class="alert">Dieses Event hat aktuell den Status <strong>${esc(ev.status)}</strong>.</div>`
        : myB
          ? `<div class="row between card pad" style="background:var(--surface-3)"><span>✅ ${myB.status === 'confirmed' ? 'Gebucht' : 'Auf Warteliste'} (${myB.seats}×)</span>${myB.status === 'confirmed' ? `<button class="btn btn-primary btn-sm" type="button" data-action="qr" data-id="${myB.id}">QR-Ticket</button>` : ''}</div>`
          : `<form id="book-form" data-id="${ev.id}" class="row" novalidate><input class="input" name="seats" type="number" min="1" max="20" value="1" style="width:90px"><button class="btn ${free > 0 ? 'btn-primary' : 'btn-warn'}" style="flex:1" type="submit">${free > 0 ? 'Jetzt buchen' : 'Auf Warteliste'}</button></form>`}
      <div class="row wrap-row">
        <button class="btn btn-ghost btn-sm" type="button" data-action="ics" data-id="${ev.id}">📅 Kalender (.ics)</button>
        <button class="btn btn-ghost btn-sm" type="button" data-action="share" data-id="${ev.id}">🔗 Teilen</button>
        <button class="btn btn-ghost btn-sm" type="button" data-action="fav" data-id="${ev.id}">${state.myFavs.has(ev.id) ? '❤️ Gemerkt' : '🤍 Merken'}</button>
        ${state.profile && (state.profile.role === 'admin' || ev.created_by === state.user?.id) ? `<button class="btn btn-ghost btn-sm" type="button" data-action="edit-event" data-id="${ev.id}">✏️ Bearbeiten</button>` : ''}
      </div>
      <hr style="border:none;border-top:1px solid var(--border);margin:.2rem 0">
      <h3 style="margin:0">Bewertungen (${(comments || []).length})</h3>
      ${state.user ? `<form id="comment-form" data-id="${ev.id}" class="stack" style="gap:.45rem" novalidate>
        <select name="rating" style="width:150px"><option value="5">⭐⭐⭐⭐⭐ 5</option><option value="4">⭐⭐⭐⭐ 4</option><option value="3">⭐⭐⭐ 3</option><option value="2">⭐⭐ 2</option><option value="1">⭐ 1</option></select>
        <div class="row"><input class="input" name="body" placeholder="Wie fandest du das Event?"><button class="btn btn-primary btn-sm" type="submit">Posten</button></div>
      </form>` : '<div class="xs muted">Bitte einloggen, um zu bewerten.</div>'}
      <div class="stack" style="gap:.5rem">${(comments || []).map((c) => `<div class="card pad" style="background:var(--surface-2);padding:.7rem">
        <div class="row between"><strong class="small">${esc(state.publicProfiles[c.user_id]?.display_name || 'User')} · ${'⭐'.repeat(c.rating)}</strong>
        ${state.user && (state.user.id === c.user_id || state.profile?.role === 'admin') ? `<button class="btn btn-ghost btn-sm" style="min-height:28px;padding:.15rem .5rem" type="button" data-action="del-comment" data-id="${c.id}" data-ev="${ev.id}">✕</button>` : ''}</div>
        <div class="small" style="margin-top:.2rem">${esc(c.body)}</div>
      </div>`).join('') || '<div class="xs muted">Noch keine Bewertungen.</div>'}</div>
    </div>`);
}

function openEventFormModal(ev = null) {
  const defaultDt = new Date(Date.now() + 86400000 * 3);
  defaultDt.setMinutes(0, 0, 0);
  const srcDt = ev ? new Date(ev.starts_at) : defaultDt;
  const validDt = Number.isNaN(srcDt.getTime()) ? defaultDt : srcDt;
  const dt = new Date(validDt.getTime() - validDt.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  const curImg = ev?.image_url || '';
  const priceDisplay = ev ? (ev.price_cents / 100).toFixed(2).replace('.', ',') : '0';

  openModal(`
    <div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">${ev ? 'Event bearbeiten' : 'Neues Event erstellen'}</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">✕</button></div>
    <div id="ev-preview" class="cover" style="${coverStyle(ev || { category: 'Tech', image_url: '' })};border-radius:.95rem;height:130px;margin-bottom:.9rem">
      <span class="tag" id="prev-cat">${esc(ev?.category || 'Tech')}</span>
      <strong id="prev-title" style="font-size:1.1rem">${esc(ev?.title || 'Dein Event-Titel')}</strong>
    </div>
    <form id="event-form" class="stack" novalidate>
      <input type="hidden" name="id" value="${esc(ev?.id || '')}">
      <label class="small muted">Titel (min. 3 Zeichen)<input class="input" name="title" maxlength="120" value="${esc(ev?.title || '')}" placeholder="z. B. Sommer-Party Berlin"></label>
      <div class="stack" style="gap:.35rem">
        <span class="small muted">Cover-Bild wählen (oder eigene URL unten)</span>
        <div class="preset-grid">${COVER_PRESETS.map((p) => `<button type="button" class="preset-dot ${curImg === p.url ? 'active' : ''}" data-preset-url="${esc(p.url)}" title="${esc(p.label)}" style="${p.url ? `background-image:url('${esc(p.url)}')` : `background:${p.style}`}"></button>`).join('')}</div>
        <input class="input" name="image_url" type="text" placeholder="Optional: eigene Bild-URL (https://…)" value="${esc(curImg)}">
      </div>
      <label class="small muted">Beschreibung<textarea class="input" name="description" rows="3" placeholder="Was erwartet die Gäste?">${esc(ev?.description || '')}</textarea></label>
      <div class="grid-2">
        <label class="small muted">Kategorie<select name="category">${CATEGORIES.slice(1).map((c) => `<option ${(ev?.category || 'Tech') === c ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
        <label class="small muted">Status<select name="status">
          <option value="published" ${ev?.status === 'published' || !ev ? 'selected' : ''}>Veröffentlicht</option>
          <option value="draft" ${ev?.status === 'draft' ? 'selected' : ''}>Entwurf</option>
          <option value="cancelled" ${ev?.status === 'cancelled' ? 'selected' : ''}>Abgesagt</option>
        </select></label>
      </div>
      <label class="small muted">Ort / Link<input class="input" name="location" value="${esc(ev?.location || '')}" placeholder="z. B. Berlin · Arena"></label>
      <label class="small muted">Datum &amp; Uhrzeit<input class="input" name="startsAt" type="datetime-local" value="${dt}"></label>
      <div class="grid-2">
        <label class="small muted">Kapazität<input class="input" name="capacity" type="number" min="1" max="100000" value="${ev?.capacity || 50}"></label>
        <label class="small muted">Preis (€)<input class="input" name="price" type="text" inputmode="decimal" placeholder="0 oder 9,99" value="${priceDisplay}"></label>
      </div>
      <div id="ev-form-err" class="alert alert-err hidden"></div>
      <button id="event-save-btn" class="btn btn-primary" type="button" data-action="save-event">${ev ? 'Änderungen speichern' : 'Event veröffentlichen'}</button>
    </form>`);
}

function updateEventPreview(form) {
  if (!form) return;
  const pt = document.getElementById('prev-title');
  const pc = document.getElementById('prev-cat');
  const pv = document.getElementById('ev-preview');
  const cat = form.elements.category?.value || 'Tech';
  const title = form.elements.title?.value || 'Dein Event-Titel';
  const img = form.elements.image_url?.value || '';
  if (pt) pt.textContent = title;
  if (pc) pc.textContent = cat;
  if (pv) pv.style.cssText = `${coverStyle({ category: cat, image_url: img })};border-radius:.95rem;height:130px;margin-bottom:.9rem`;
}

async function saveEventForm() {
  if (state.savingEvent) return;
  const f = document.getElementById('event-form');
  if (!f) return;
  const btn = document.getElementById('event-save-btn');
  const d = Object.fromEntries(new FormData(f).entries());
  const origLabel = d.id ? 'Änderungen speichern' : 'Event veröffentlichen';

  hideModalErr('ev-form-err');
  const fail = (msg) => {
    console.error('EVENT SAVE FAIL:', msg);
    showModalErr('ev-form-err', msg);
    toast(msg, 'err');
  };

  if (!state.user) return fail('Bitte zuerst einloggen.');
  if (state.profileMissing) return fail('Dein Profil fehlt in public.profiles. Bitte Admin-Insert-SQL in Supabase ausführen.');
  if (!['organizer', 'admin'].includes(state.profile?.role)) {
    return fail(`Deine Rolle ist aktuell "${state.profile?.role || 'unbekannt'}". Nur "organizer" oder "admin" dürfen Events anlegen.`);
  }

  const title = (d.title || '').trim();
  if (title.length < 3 || title.length > 120) return fail('Titel muss zwischen 3 und 120 Zeichen lang sein.');

  const location = (d.location || '').trim();
  if (!location) return fail('Bitte einen Ort oder Link angeben.');

  const dtObj = new Date(d.startsAt);
  if (!d.startsAt || Number.isNaN(dtObj.getTime())) return fail('Bitte gültiges Datum & Uhrzeit angeben.');

  const cap = Math.floor(Number(d.capacity));
  if (!Number.isFinite(cap) || cap < 1 || cap > 100000) return fail('Kapazität muss zwischen 1 und 100.000 liegen.');

  const priceNum = parsePriceEuro(d.price);
  if (!Number.isFinite(priceNum) || priceNum < 0) return fail('Ungültiger Preis (z. B. 0 oder 9,99).');

  const imgUrl = (d.image_url || '').trim();
  if (imgUrl && !/^https?:\/\//i.test(imgUrl)) return fail('Bild-URL muss mit https:// oder http:// beginnen (oder leer lassen).');

  const payload = {
    title,
    description: (d.description || '').trim(),
    category: d.category || 'Community',
    status: d.status || 'published',
    location,
    starts_at: dtObj.toISOString(),
    capacity: cap,
    price_cents: Math.max(0, Math.round(priceNum * 100)),
    image_url: imgUrl || null,
  };

  state.savingEvent = true;
  if (btn) { btn.disabled = true; btn.textContent = '⏳ Speichere…'; }
  try {
    const { data: saved, error } = d.id
      ? await supabase.from('events').update(payload).eq('id', d.id).select()
      : await supabase.from('events').insert({ ...payload, created_by: state.user.id }).select();
    console.log('EVENT SAVE:', { saved, error, role: state.profile?.role, uid: state.user.id });
    if (error) return fail(formatErr(error));
    if (!saved || !saved.length) {
      return fail('Server hat keinen Datensatz zurückgegeben – prüfe deine Rolle & RLS-Policies in Supabase.');
    }
    closeModal();
    toast(d.id ? 'Event aktualisiert!' : 'Event veröffentlicht! 🎉', 'ok');
    state.view = 'manage';
    await loadData();
  } catch (err) {
    fail(formatErr(err));
  } finally {
    state.savingEvent = false;
    if (btn && document.body.contains(btn)) {
      btn.disabled = false;
      btn.textContent = origLabel;
    }
  }
}

function renderAttendeesTable() {
  const box = document.getElementById('att-table-box');
  if (!box) return;
  let rows = [...state.attendeeCache];
  if (state.attendeeStatus !== 'all') {
    if (state.attendeeStatus === 'checked') rows = rows.filter((r) => r.checked_in_at);
    else rows = rows.filter((r) => r.status === state.attendeeStatus);
  }
  if (state.attendeeQ.trim()) {
    const q = state.attendeeQ.toLowerCase();
    rows = rows.filter((r) => `${r.display_name || ''} ${r.ticket_code}`.toLowerCase().includes(q));
  }
  const confirmed = state.attendeeCache.filter((r) => r.status === 'confirmed');
  const checked = confirmed.filter((r) => r.checked_in_at).length;
  const pct = confirmed.length ? Math.round((checked / confirmed.length) * 100) : 0;

  box.innerHTML = `
    <div class="small muted" style="margin-bottom:.35rem">Check-in: <strong>${checked} / ${confirmed.length}</strong> (${pct}%)</div>
    <div class="progress" style="margin-bottom:.75rem"><span style="width:${pct}%"></span></div>
    <div class="table-wrap"><table><thead><tr><th>Name</th><th>Code</th><th>Plätze</th><th>Status</th><th class="no-print"></th></tr></thead><tbody>
      ${rows.map((b) => `<tr>
        <td>${esc(b.display_name || 'User')}</td>
        <td><code>${esc(b.ticket_code)}</code></td>
        <td>${b.seats}</td>
        <td>${b.checked_in_at ? '<span class="status-pill s-approved">✅ drin</span>' : `<span class="status-pill s-${b.status}">${esc(b.status)}</span>`}</td>
        <td class="no-print">${b.status === 'confirmed' && !b.checked_in_at ? `<button class="btn btn-ok btn-sm" type="button" data-action="quick-checkin" data-ev="${state.attendeeEventId}" data-code="${esc(b.ticket_code)}">✓</button>` : ''}</td>
      </tr>`).join('') || '<tr><td colspan="5" class="muted">Keine Treffer.</td></tr>'}
    </tbody></table></div>`;
}

async function openAttendeesModal(eventId) {
  const ev = state.events.find((e) => e.id === eventId);
  const { data, error } = await supabase.rpc('get_event_attendees', { p_event_id: eventId });
  if (error) return toast(formatErr(error), 'err');
  state.attendeeCache = data || [];
  state.attendeeEventId = eventId;
  state.attendeeQ = '';
  state.attendeeStatus = 'all';
  openModal(`
    <div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">Teilnehmer · ${esc(ev?.title)}</h3><button class="btn btn-ghost btn-sm no-print" type="button" data-close="1">✕</button></div>
    <form id="checkin-form" data-id="${eventId}" class="row no-print" style="margin-bottom:.75rem" novalidate>
      <input class="input" name="code" placeholder="Ticket-Code einchecken (EVT-…)">
      <button class="btn btn-ok btn-sm" type="submit">Check-in</button>
    </form>
    <div class="row wrap-row no-print" style="margin-bottom:.75rem">
      <input class="input" id="att-search" placeholder="Name oder Code filtern…" style="flex:1;min-width:160px;padding:.45rem .75rem;font-size:.88rem">
      <select id="att-status" style="width:auto;padding:.45rem .65rem;font-size:.85rem">
        <option value="all">Alle</option><option value="confirmed">Bestätigt</option><option value="checked">Eingecheckt</option><option value="waitlist">Warteliste</option><option value="cancelled">Storniert</option>
      </select>
    </div>
    <div id="att-table-box"></div>
    <div class="row wrap-row no-print" style="margin-top:.85rem">
      <button class="btn btn-ghost btn-sm" type="button" data-action="csv" data-id="${eventId}">⬇ CSV</button>
      <button class="btn btn-ghost btn-sm" type="button" data-action="print">🖨 Drucken</button>
    </div>`);
  renderAttendeesTable();
}

// Navigation & globale Listener
document.getElementById('bottomnav').addEventListener('click', (e) => {
  const b = e.target.closest('[data-nav]');
  if (!b) return;
  state.view = b.dataset.nav;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('btn-auth').addEventListener('click', () => {
  if (state.user) { state.view = 'profile'; render(); }
  else openAuthModal('login');
});

document.getElementById('btn-notif').addEventListener('click', async () => {
  if (!state.user) return openAuthModal('login');
  await supabase.from('notifications').update({ is_read: true }).eq('user_id', state.user.id).eq('is_read', false);
  state.notifications.forEach((n) => { n.is_read = true; });
  updateChrome();
  openModal(`<div class="row between" style="margin-bottom:.75rem"><h3 style="margin:0">Benachrichtigungen</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">✕</button></div><div class="stack">${state.notifications.map((n) => `<div class="card pad" style="background:var(--surface-2)"><strong>${esc(n.title)}</strong><div class="small muted">${esc(n.body)}</div><div class="xs muted" style="margin-top:.25rem">${new Date(n.created_at).toLocaleString('de-DE')}</div></div>`).join('') || '<div class="muted small">Keine Nachrichten.</div>'}</div>`);
});

document.body.addEventListener('input', (e) => {
  if (e.target.id === 'search-input') {
    state.q = e.target.value;
    renderEventsResultsOnly();
    return;
  }
  if (e.target.id === 'att-search') {
    state.attendeeQ = e.target.value;
    renderAttendeesTable();
    return;
  }
  const evForm = e.target.closest('#event-form');
  if (evForm) updateEventPreview(evForm);
});

document.body.addEventListener('change', async (e) => {
  if (e.target.id === 'sort-select') {
    state.sort = e.target.value;
    renderEventsResultsOnly();
    return;
  }
  if (e.target.id === 'att-status') {
    state.attendeeStatus = e.target.value;
    renderAttendeesTable();
    return;
  }
  const evForm = e.target.closest('#event-form');
  if (evForm) updateEventPreview(evForm);

  if (e.target.dataset.roleUser) {
    const targetId = e.target.dataset.roleUser;
    const newRole = e.target.value;
    const prevRole = e.target.dataset.prevRole;
    if (targetId === state.user?.id && newRole !== 'admin') {
      if (!confirm('Achtung: Du entziehst dir selbst die Admin-Rechte! Wirklich fortfahren?')) {
        e.target.value = prevRole;
        return;
      }
    }
    const { error } = await supabase.from('profiles').update({ role: newRole }).eq('id', targetId);
    if (error) {
      e.target.value = prevRole;
      toast(formatErr(error), 'err');
    } else {
      toast('Rolle aktualisiert', 'ok');
      await loadData();
    }
  }
});

document.body.addEventListener('click', async (e) => {
  if (e.target.dataset.close) return closeModal();

  if (e.target.dataset.presetUrl !== undefined) {
    const f = document.getElementById('event-form');
    if (f) {
      f.elements.image_url.value = e.target.dataset.presetUrl;
      f.querySelectorAll('.preset-dot').forEach((b) => b.classList.remove('active'));
      e.target.classList.add('active');
      updateEventPreview(f);
    }
    return;
  }

  const el = e.target.closest('[data-action]');
  if (!el) return;
  const a = el.dataset.action;
  const id = el.dataset.id;
  if (a === 'fav' || a === 'share') e.stopPropagation();

  try {
    if (a === 'reload') await loadData();
    else if (a === 'save-event') await saveEventForm();
    else if (a === 'print') window.print();
    else if (a === 'cat') {
      state.cat = el.dataset.val;
      document.querySelectorAll('[data-action="cat"]').forEach((b) => b.classList.toggle('active', b.dataset.val === state.cat));
      renderEventsResultsOnly();
    } else if (a === 'filter') {
      state.filter = el.dataset.val;
      document.querySelectorAll('[data-action="filter"]').forEach((b) => b.classList.toggle('active', b.dataset.val === state.filter));
      renderEventsResultsOnly();
    } else if (a === 'clear-q') {
      state.q = '';
      const inp = document.getElementById('search-input');
      if (inp) { inp.value = ''; inp.focus(); }
      renderEventsResultsOnly();
    } else if (a === 'clear-org') {
      state.organizerFilter = null;
      renderEvents();
    } else if (a === 'filter-org') {
      state.organizerFilter = id;
      closeModal();
      state.view = 'events';
      render();
    } else if (a === 'reset-filters') {
      state.q = '';
      state.cat = 'Alle';
      state.filter = 'all';
      state.organizerFilter = null;
      renderEvents();
    } else if (a === 'ttab') {
      state.ticketTab = el.dataset.val;
      renderBookings();
    } else if (a === 'open-login') openAuthModal('login');
    else if (a === 'auth-tab') openAuthModal(el.dataset.val);
    else if (a === 'google-login') await signInWithGoogle();
    else if (a === 'detail') await openDetailModal(id);
    else if (a === 'share') {
      const ev = state.events.find((x) => x.id === id);
      if (ev) await shareEvent(ev);
    } else if (a === 'fav') {
      if (!state.user) return openAuthModal('login');
      if (state.myFavs.has(id)) {
        const { error } = await supabase.from('favorites').delete().eq('user_id', state.user.id).eq('event_id', id);
        if (error) throw error;
        state.myFavs.delete(id);
        toast('Von Merkliste entfernt');
      } else {
        const { error } = await supabase.from('favorites').insert({ user_id: state.user.id, event_id: id });
        if (error) throw error;
        state.myFavs.add(id);
        toast('Auf Merkliste gesetzt', 'ok');
      }
      render();
    } else if (a === 'qr') {
      const b = state.myBookings.find((x) => x.id === id);
      const ev = state.events.find((x) => x.id === b?.event_id);
      if (b) {
        openModal(`<div class="stack" style="align-items:center;text-align:center">
          <div class="row between" style="width:100%"><h3 style="margin:0">Digitales Ticket</h3><button class="btn btn-ghost btn-sm" type="button" data-close="1">✕</button></div>
          <strong>${esc(ev?.title)}</strong>
          <div class="small muted">${ev ? fmtDate(ev.starts_at) : ''}</div>
          <div class="qr-box">${drawQR(b.ticket_code)}</div>
          <code style="font-size:1.15rem;font-weight:900;letter-spacing:.08em">${esc(b.ticket_code)}</code>
          <div class="small">${b.seats}× Platz · ${b.checked_in_at ? '✅ Eingecheckt' : 'Bereit für Einlass'}</div>
          <button class="btn btn-primary btn-sm" type="button" data-action="dl-qr" data-code="${esc(b.ticket_code)}">⬇ QR als PNG speichern</button>
        </div>`);
      }
    } else if (a === 'dl-qr') downloadQRPng(el.dataset.code);
    else if (a === 'ics') {
      const ev = state.events.find((x) => x.id === id);
      if (ev) exportICS(ev);
    } else if (a === 'cancel-booking') {
      if (!confirm('Buchung wirklich stornieren?')) return;
      const { error } = await supabase.rpc('cancel_booking', { p_booking_id: id });
      if (error) throw error;
      toast('Buchung storniert', 'ok');
      await loadData();
    } else if (a === 'new-event') {
      if (!state.user) return openAuthModal('login');
      openEventFormModal(null);
    } else if (a === 'edit-event') {
      const ev = state.events.find((x) => x.id === id);
      if (ev) openEventFormModal(ev);
    } else if (a === 'dup-event') {
      if (!state.user) return openAuthModal('login');
      const ev = state.events.find((x) => x.id === id);
      if (!ev) return;
      const { error } = await supabase.from('events').insert({
        title: `${ev.title} (Kopie)`.slice(0, 120),
        description: ev.description,
        category: ev.category,
        location: ev.location,
        starts_at: ev.starts_at,
        capacity: ev.capacity,
        price_cents: ev.price_cents,
        status: 'draft',
        image_url: ev.image_url,
        created_by: state.user.id,
      });
      if (error) throw error;
      toast('Als Entwurf dupliziert', 'ok');
      await loadData();
    } else if (a === 'del-event') {
      if (!confirm('Event inkl. aller Buchungen löschen?')) return;
      const { error } = await supabase.from('events').delete().eq('id', id);
      if (error) throw error;
      toast('Event gelöscht', 'ok');
      await loadData();
    } else if (a === 'attendees') await openAttendeesModal(id);
    else if (a === 'quick-checkin') {
      const { error } = await supabase.rpc('checkin_ticket', { p_event_id: el.dataset.ev, p_ticket_code: el.dataset.code });
      if (error) throw error;
      toast('Check-in erfolgreich!', 'ok');
      await openAttendeesModal(el.dataset.ev);
    } else if (a === 'csv') {
      const ev = state.events.find((x) => x.id === id);
      if (ev) await exportCSV(ev);
    } else if (a === 'del-comment') {
      const { error } = await supabase.from('comments').delete().eq('id', id);
      if (error) throw error;
      toast('Kommentar gelöscht');
      await openDetailModal(el.dataset.ev);
    } else if (a === 'approve-req' || a === 'reject-req') {
      const { error } = await supabase.rpc('review_organizer_request', { p_request_id: id, p_approve: a === 'approve-req' });
      if (error) throw error;
      toast(a === 'approve-req' ? 'Veranstalter freigeschaltet!' : 'Antrag abgelehnt', 'ok');
      await loadData();
    } else if (a === 'toggle-dark') {
      document.body.classList.toggle('dark');
      localStorage.setItem('ea_dark', document.body.classList.contains('dark') ? '1' : '0');
      render();
    } else if (a === 'accent') {
      document.body.dataset.accent = el.dataset.val;
      localStorage.setItem('ea_accent', el.dataset.val);
      render();
    } else if (a === 'logout') {
      await supabase.auth.signOut();
      state.view = 'events';
      toast('Ausgeloggt');
      await loadData();
    } else if (a === 'delete-account') {
      if (!confirm('Account wirklich endgültig löschen?')) return;
      try {
        await callServerApi('/delete-account', { method: 'POST' });
      } catch (apiErr) {
        throw new Error(`Account-Löschung braucht die Edge Function "server-api" in Supabase (${apiErr.message}).`);
      }
      await supabase.auth.signOut();
      state.view = 'events';
      toast('Account gelöscht', 'ok');
      await loadData();
    }
  } catch (err) {
    console.error('Action error:', a, err);
    toast(formatErr(err), 'err');
  }
});

document.body.addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target;
  if (f.id === 'event-form') {
    await saveEventForm();
    return;
  }

  const d = Object.fromEntries(new FormData(f).entries());
  const btn = f.querySelector('button[type="submit"]');
  const origLabel = btn ? btn.textContent : '';

  try {
    if (f.id === 'login-form') {
      hideModalErr('auth-form-err');
      if (!d.email?.includes('@') || !d.password) {
        showModalErr('auth-form-err', 'Bitte E-Mail und Passwort eingeben.');
        return;
      }
      if (btn) { btn.disabled = true; btn.textContent = '⏳ Logge ein…'; }
      const { error } = await supabase.auth.signInWithPassword({ email: d.email.trim(), password: d.password });
      if (error) { showModalErr('auth-form-err', formatErr(error)); return; }
      closeModal();
      toast('Eingeloggt!', 'ok');
      await loadData();
    } else if (f.id === 'register-form') {
      hideModalErr('auth-form-err');
      if (!d.name?.trim()) { showModalErr('auth-form-err', 'Bitte deinen Namen angeben.'); return; }
      if (!d.email?.includes('@')) { showModalErr('auth-form-err', 'Bitte gültige E-Mail eingeben.'); return; }
      if (!d.password || d.password.length < 8) { showModalErr('auth-form-err', 'Passwort muss mindestens 8 Zeichen haben.'); return; }
      if (btn) { btn.disabled = true; btn.textContent = '⏳ Erstelle…'; }
      const { error } = await supabase.auth.signUp({
        email: d.email.trim(),
        password: d.password,
        options: { data: { display_name: d.name.trim() } },
      });
      if (error) { showModalErr('auth-form-err', formatErr(error)); return; }
      closeModal();
      toast('Account erstellt! Prüfe ggf. deine E-Mails.', 'ok');
      await loadData();
    } else if (f.id === 'book-form') {
      if (!state.user) return openAuthModal('login');
      const seats = Math.floor(Number(d.seats));
      if (!Number.isFinite(seats) || seats < 1 || seats > 20) throw new Error('Bitte 1 bis 20 Plätze wählen.');
      if (btn) { btn.disabled = true; btn.textContent = '⏳ Buche…'; }
      const { data, error } = await supabase.rpc('book_event', {
        p_event_id: f.dataset.id, p_seats: seats, p_allow_waitlist: true,
      });
      if (error) throw error;
      toast(data.status === 'confirmed' ? `Gebucht! Code: ${data.ticket_code}` : 'Auf Warteliste gesetzt!', 'ok');
      closeModal();
      await loadData();
    } else if (f.id === 'comment-form') {
      if (!state.user) return openAuthModal('login');
      if (!d.body?.trim()) throw new Error('Bitte einen Kommentar schreiben.');
      if (btn) { btn.disabled = true; btn.textContent = '⏳'; }
      const { error } = await supabase.from('comments').insert({
        event_id: f.dataset.id, user_id: state.user.id, rating: Number(d.rating) || 5, body: d.body.trim(),
      });
      if (error) throw error;
      toast('Bewertung gepostet!', 'ok');
      await openDetailModal(f.dataset.id);
    } else if (f.id === 'checkin-form') {
      const code = (d.code || '').trim();
      if (!code) throw new Error('Bitte einen Ticket-Code eingeben.');
      if (btn) { btn.disabled = true; btn.textContent = '⏳'; }
      const { error } = await supabase.rpc('checkin_ticket', { p_event_id: f.dataset.id, p_ticket_code: code });
      if (error) throw error;
      toast('Eingecheckt!', 'ok');
      await openAttendeesModal(f.dataset.id);
    } else if (f.id === 'req-org-form') {
      hideModalErr('req-form-err');
      if (!d.reason?.trim()) { showModalErr('req-form-err', 'Bitte eine kurze Begründung angeben.'); return; }
      if (btn) { btn.disabled = true; btn.textContent = '⏳ Sende…'; }
      const { error } = await supabase.from('organizer_requests').insert({
        user_id: state.user.id, reason: d.reason.trim(), status: 'pending',
      });
      if (error) { showModalErr('req-form-err', formatErr(error)); return; }
      toast('Antrag an Admin gesendet!', 'ok');
      await loadData();
    } else if (f.id === 'profile-form') {
      hideModalErr('prof-form-err');
      const name = (d.name || '').trim();
      const avatar = (d.avatar || '').trim();
      if (!name) { showModalErr('prof-form-err', 'Name darf nicht leer sein.'); return; }
      if (avatar && !/^https?:\/\//i.test(avatar)) { showModalErr('prof-form-err', 'Avatar-URL muss mit https:// oder http:// beginnen.'); return; }
      if (btn) { btn.disabled = true; btn.textContent = '⏳ Speichere…'; }
      const { error } = await supabase.from('profiles').update({
        display_name: name, bio: (d.bio || '').trim(), avatar_url: avatar || null,
      }).eq('id', state.user.id);
      if (error) { showModalErr('prof-form-err', formatErr(error)); return; }
      toast('Profil gespeichert!', 'ok');
      await loadData();
    }
  } catch (err) {
    console.error('Submit error:', f.id, err);
    toast(formatErr(err), 'err');
  } finally {
    if (btn && document.body.contains(btn)) {
      btn.disabled = false;
      btn.textContent = origLabel;
    }
  }
});

supabase.auth.onAuthStateChange((event) => {
  if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') loadData();
});

loadData();
