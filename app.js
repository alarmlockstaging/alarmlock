const CRM_STORAGE_KEY = 'alarmlock_crm_state_v3';
const THEME_STORAGE_KEY = 'alarmlock_site_theme';

const PRODUCTS = [
  {
    id: 'dsc-neo-hs2016',
    name: 'DSC PowerSeries Neo HS2016 Kit',
    category: 'alarms',
    categoryLabel: 'Alarms',
    desc: 'Reliable hybrid intruder alarm panel with keypad, pet-immune PIR support, and expandable PowerG wireless zones.'
  },
  {
    id: 'paradox-panel',
    name: 'Paradox Spectra/Magellan Panel',
    category: 'alarms',
    categoryLabel: 'Alarms',
    desc: 'Trusted NZ home and commercial alarm system with clear Stay/Away arming and Digiplex EVO upgrade support.'
  },
  {
    id: 'hikvision-ax-hybrid',
    name: 'Hikvision AX Hybrid Pro',
    category: 'alarms',
    categoryLabel: 'Alarms',
    desc: 'Modern wired/wireless alarm panel with smartphone app control, hybrid zones, and camera integration.'
  },
  {
    id: 'smart-keypad-lock',
    name: 'Smart Keypad/NFC Door Lock',
    category: 'locks',
    categoryLabel: 'Smart Locks',
    desc: 'Keyless PIN code, proximity tag, and app-controlled entry lock for residential or commercial doors.'
  },
  {
    id: 'sliding-gate-motor',
    name: 'Automatic Sliding Gate Motor',
    category: 'gates-cctv',
    categoryLabel: 'Gates & CCTV',
    desc: 'Smooth 24V sliding gate operator with safety beams, magnetic limits, rolling-code remotes, solar option, and key override.'
  },
  {
    id: 'hd-cctv-kit',
    name: 'HD CCTV Camera Kit',
    category: 'gates-cctv',
    categoryLabel: 'Gates & CCTV',
    desc: 'Weatherproof night-vision cameras with NVR local recording, intercom options, and remote mobile live viewing.'
  }
];

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch (err) {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (err) {
    return false;
  }
}

// Theme Handling (Light mode default)
function applyTheme(mode) {
  if (mode === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  safeStorageSet(THEME_STORAGE_KEY, mode);
}

function toggleTheme() {
  const isDark = document.documentElement.classList.contains('dark');
  applyTheme(isDark ? 'light' : 'dark');
}

// SPA Navigation
function navigate(page) {
  document.querySelectorAll('.page-view').forEach(el => el.classList.remove('active'));
  const target = document.getElementById(`page-${page}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('[data-nav]').forEach(btn => {
    const isActive = btn.getAttribute('data-nav') === page;
    btn.classList.toggle('active', isActive);

    if (btn.classList.contains('nav-link')) {
      btn.classList.toggle('text-alarm-navy', isActive);
      btn.classList.toggle('dark:text-white', isActive);
      btn.classList.toggle('text-slate-600', !isActive);
      btn.classList.toggle('dark:text-slate-300', !isActive);
    }

    if (btn.classList.contains('mobile-nav-link')) {
      btn.classList.toggle('font-semibold', isActive);
      btn.classList.toggle('font-medium', !isActive);
      btn.classList.toggle('bg-slate-100', isActive);
      btn.classList.toggle('dark:bg-slate-800', isActive);
      btn.classList.toggle('text-alarm-navy', isActive);
      btn.classList.toggle('dark:text-white', isActive);
      btn.classList.toggle('text-slate-700', !isActive);
      btn.classList.toggle('dark:text-slate-300', !isActive);
    }
  });

  const mobileMenu = document.getElementById('mobileMenu');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  if (mobileMenu) mobileMenu.classList.add('hidden');
  if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');

  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (page === 'contact') renderRecentBookings();
}

function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  if (!mobileMenu) return;
  const isHidden = mobileMenu.classList.toggle('hidden');
  if (mobileBtn) mobileBtn.setAttribute('aria-expanded', String(!isHidden));
}

function openBooking(preselectService) {
  navigate('contact');
  if (preselectService) {
    const sel = document.getElementById('bService');
    if (sel) sel.value = preselectService;
  }
  setTimeout(() => {
    const nameInput = document.getElementById('bName');
    if (nameInput) nameInput.focus();
  }, 220);
}

function dismissConfirmation() {
  const card = document.getElementById('confirmationCard');
  if (card) card.classList.add('hidden');
}

// Product Rendering & Filtering
function filterProducts(cat) {
  document.querySelectorAll('.filter-pill').forEach(pill => {
    const active = pill.getAttribute('data-filter') === cat;
    pill.className = active
      ? 'filter-pill px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-alarm-navy text-white dark:bg-alarm-red transition-colors'
      : 'filter-pill px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors';
  });
  renderProducts(cat);
}

function renderProducts(cat = 'all') {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  const items = cat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === cat);
  grid.innerHTML = items.map(p => `
    <article class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
      <div>
        <span class="inline-block text-[11px] font-semibold uppercase tracking-wider text-alarm-red bg-red-50 dark:bg-red-950/50 px-2.5 py-1 rounded-full mb-3">${escapeHtml(p.categoryLabel)}</span>
        <h2 class="text-lg font-bold text-alarm-navy dark:text-white leading-snug">${escapeHtml(p.name)}</h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(p.desc)}</p>
      </div>
      <button type="button" data-book-service="${escapeHtml(p.name)}" class="book-product-btn mt-5 w-full py-2.5 rounded-xl bg-slate-100 hover:bg-alarm-red text-alarm-navy hover:text-white dark:bg-slate-800 dark:text-white dark:hover:bg-alarm-red text-sm font-semibold transition-colors">
        Book Install
      </button>
    </article>
  `).join('');

  grid.querySelectorAll('.book-product-btn').forEach(btn => {
    btn.addEventListener('click', () => openBooking(btn.dataset.bookService));
  });
}

// CRM localStorage helpers (alarmlock_crm_state_v3)
function readCrmState() {
  try {
    const raw = safeStorageGet(CRM_STORAGE_KEY);
    if (!raw) return { customers: [], jobs: [] };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return { customers: [], jobs: [] };
    if (!Array.isArray(parsed.customers)) parsed.customers = [];
    if (!Array.isArray(parsed.jobs)) parsed.jobs = [];
    return parsed;
  } catch (err) {
    return { customers: [], jobs: [] };
  }
}

function writeCrmState(state) {
  safeStorageSet(CRM_STORAGE_KEY, JSON.stringify(state));
}

function generateRef(existingJobs = []) {
  const existingIds = new Set(existingJobs.map(j => j.ref || j.id));
  let ref = '';
  do {
    const rand = Math.floor(1000 + Math.random() * 9000);
    ref = `AL-WEB-${rand}`;
  } while (existingIds.has(ref));
  return ref;
}

function formatDisplayDate(dt) {
  if (!dt) return 'Not specified';
  try {
    const d = new Date(dt);
    if (isNaN(d.getTime())) return dt;
    return d.toLocaleString('en-NZ', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (e) {
    return dt;
  }
}

function renderRecentBookings() {
  const state = readCrmState();
  const allWebJobs = state.jobs.filter(j => j.source === 'Website Booking');
  const webJobs = allWebJobs.slice().reverse().slice(0, 5);
  const wrap = document.getElementById('recentBookingsWrap');
  const list = document.getElementById('recentBookingsList');
  const count = document.getElementById('recentCount');

  if (!wrap || !list || !count) return;

  if (!webJobs.length) {
    wrap.classList.add('hidden');
    return;
  }

  wrap.classList.remove('hidden');
  count.textContent = allWebJobs.length;
  list.innerHTML = webJobs.map(j => `
    <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
      <div>
        <p class="font-semibold text-alarm-navy dark:text-white">${escapeHtml(j.customerName || 'Customer')} &mdash; <span class="font-normal text-slate-600 dark:text-slate-300">${escapeHtml(j.service || 'Appointment')}</span></p>
        <p class="text-xs text-slate-500 dark:text-slate-400">${escapeHtml(j.address || '')} &bull; ${escapeHtml(formatDisplayDate(j.preferredDate))}</p>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <span class="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${escapeHtml(j.ref || j.id)}</span>
        <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">New Job</span>
      </div>
    </div>
  `).join('');
}

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = safeStorageGet(THEME_STORAGE_KEY);
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
  renderProducts('all');
  renderRecentBookings();

  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.target;
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const address = form.address.value.trim();
      const service = form.service.value;
      const preferredDate = form.preferredDate.value;
      const notes = form.notes.value.trim();

      const crm = readCrmState();
      const ref = generateRef(crm.jobs);
      const nowIso = new Date().toISOString();

      // 1. Auto-save to CRM Knowledge Base (alarmlock_crm_state_v3)
      let customer = crm.customers.find(c =>
        (c.email && c.email.toLowerCase() === email.toLowerCase()) ||
        (c.phone && c.phone.replace(/\s+/g, '') === phone.replace(/\s+/g, ''))
      );

      if (!customer) {
        customer = {
          id: `cust-${Date.now()}`,
          name,
          email,
          phone,
          address,
          createdAt: nowIso
        };
        crm.customers.push(customer);
      } else {
        customer.name = name || customer.name;
        customer.email = email || customer.email;
        customer.phone = phone || customer.phone;
        customer.address = address || customer.address;
      }

      const newJob = {
        id: ref,
        ref,
        customerId: customer.id,
        customerName: name,
        email,
        phone,
        address,
        service,
        issue: notes || `Website booking request for ${service}`,
        description: notes || `Website booking request for ${service}`,
        preferredDate,
        status: 'new_job',
        source: 'Website Booking',
        createdAt: nowIso
      };

      crm.jobs.push(newJob);
      writeCrmState(crm);

      // 2. Prepare mailto link to info@alarmlock.co.nz
      const subject = `New Appointment Booking [${ref}] — ${service}`;
      const bodyLines = [
        `AlarmLock Website Booking (${ref})`,
        `----------------------------------------`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Address / Suburb: ${address}`,
        `Service / Product: ${service}`,
        `Preferred Date & Time: ${formatDisplayDate(preferredDate)}`,
        `Notes / Issue: ${notes || 'None provided'}`,
        ``,
        `Status: New Job (Synced to AlarmLock CRM)`
      ];
      const mailtoHref = `mailto:info@alarmlock.co.nz?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

      // 3. Display Confirmation Card
      const confirmRef = document.getElementById('confirmRef');
      const confirmSummary = document.getElementById('confirmSummary');
      const mailtoBtn = document.getElementById('mailtoBtn');
      const confirmCard = document.getElementById('confirmationCard');

      if (confirmRef) confirmRef.textContent = ref;
      if (confirmSummary) {
        confirmSummary.textContent =
          `Thank you, ${name}. Your request for ${service} (${formatDisplayDate(preferredDate)}) has been saved locally to the CRM as a New Job. Click below to open your email app and send this summary directly to info@alarmlock.co.nz.`;
      }
      if (mailtoBtn) mailtoBtn.setAttribute('href', mailtoHref);
      if (confirmCard) {
        confirmCard.classList.remove('hidden');
        confirmCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      form.reset();
      renderRecentBookings();
    });
  }
});
