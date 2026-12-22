// AlarmLock NZ v26 — Unified SPA, Storefront Cart, Quick-View, Checklist, Admin Live-Preview & CRM Booking Sync
const CRM_STORAGE_KEY = 'alarmlock_crm_state_v3';
const CART_STORAGE_KEY = 'alarmlock_nz_cart_v1';
const THEME_STORAGE_KEY = 'alarmlock_site_theme';
const PRODUCTS_OVERRIDE_KEY = 'alarmlock_nz_products_override_v1';

let activeCategory = 'all';
let lastBookingSummary = '';

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function escapeAttr(str) {
  return String(str ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function formatNZD(n) {
  return '$' + Number(n || 0).toFixed(2) + ' NZD';
}

function showToast(msg) {
  let el = document.getElementById('alToast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'alToast';
    el.className = 'al-toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('show'), 2400);
}

// Theme Handling (Light mode default)
function applyTheme(mode) {
  if (mode === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  try { localStorage.setItem(THEME_STORAGE_KEY, mode); } catch (e) {}
}

function toggleTheme() {
  const isDark = document.documentElement.classList.contains('dark');
  applyTheme(isDark ? 'light' : 'dark');
}

// Navigation (supports both SPA index.html and standalone multi-page HTML)
function isSpaMode() {
  return document.body.getAttribute('data-mode') === 'spa';
}

function navigate(page, anchorId) {
  if (!isSpaMode()) {
    const map = { home: 'index.html', product: 'products.html', about: 'about.html', contact: 'contact.html' };
    const url = (map[page] || 'index.html') + (anchorId ? '#' + anchorId : '');
    window.location.href = url;
    return;
  }

  document.querySelectorAll('.page-view').forEach((el) => el.classList.remove('active'));
  const target = document.getElementById(`page-${page}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('[data-nav]').forEach((btn) => {
    const isActive = btn.getAttribute('data-nav') === page;
    btn.classList.toggle('active', isActive);
    if (btn.classList.contains('nav-link')) {
      btn.classList.toggle('text-alarm-navy', isActive);
      btn.classList.toggle('dark:text-white', isActive);
      btn.classList.toggle('text-slate-600', !isActive);
      btn.classList.toggle('dark:text-slate-300', !isActive);
    }
  });

  const mob = document.getElementById('mobileMenu');
  if (mob) mob.classList.add('hidden');

  if (window.location.hash !== '#' + page && !anchorId) {
    history.replaceState(null, '', '#' + page);
  }

  if (page === 'contact') renderRecentBookings();
  if (page === 'product') renderProducts(activeCategory);

  if (anchorId) {
    setTimeout(() => {
      const anchor = document.getElementById(anchorId);
      if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function navigateToCategory(cat) {
  if (!isSpaMode()) {
    window.location.href = `products.html?category=${encodeURIComponent(cat)}`;
    return;
  }
  activeCategory = cat;
  navigate('product');
  filterProducts(cat);
}

function toggleMobileMenu() {
  const mob = document.getElementById('mobileMenu');
  if (mob) mob.classList.toggle('hidden');
}

function openBooking(preselectService) {
  if (!isSpaMode()) {
    const q = preselectService ? `?service=${encodeURIComponent(preselectService)}` : '';
    window.location.href = `contact.html${q}`;
    return;
  }
  navigate('contact');
  if (preselectService) {
    const sel = document.getElementById('bService');
    if (sel) {
      const match = Array.from(sel.options).find((o) => o.value === preselectService || o.text.includes(preselectService));
      if (match) sel.value = match.value;
    }
  }
  setTimeout(() => {
    const nameInput = document.getElementById('bName');
    if (nameInput) nameInput.focus();
  }, 220);
}

// Products Catalogue (reads all 14 items from products-data.js)
function getCatalogue() {
  try {
    const raw = localStorage.getItem(PRODUCTS_OVERRIDE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}
  return (typeof ALARMLOCK_PRODUCTS !== 'undefined' && Array.isArray(ALARMLOCK_PRODUCTS)) ? ALARMLOCK_PRODUCTS : [];
}

function matchesCategory(product, filter) {
  if (!filter || filter === 'all') return true;
  if (filter === 'keys-remotes') return product.category === 'automotive' || product.category === 'remotes';
  return product.category === filter;
}

function filterProducts(cat) {
  activeCategory = cat;
  document.querySelectorAll('.filter-pill').forEach((pill) => {
    const active = pill.getAttribute('data-filter') === cat;
    pill.className = active
      ? 'filter-pill px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-alarm-navy text-white dark:bg-alarm-red transition-colors'
      : 'filter-pill px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors';
  });
  renderProducts(cat);
}

function renderProducts(cat = activeCategory) {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  const searchEl = document.getElementById('productSearch');
  const q = searchEl ? searchEl.value.trim().toLowerCase() : '';
  const all = getCatalogue();

  const items = all.filter((p) => {
    const okCat = matchesCategory(p, cat);
    const hay = [p.name, p.categoryLabel, p.badge, p.shortDesc, ...(p.specs || [])].join(' ').toLowerCase();
    const okQ = !q || hay.includes(q);
    return okCat && okQ;
  });

  const empty = document.getElementById('noProductsFound');
  if (empty) empty.classList.toggle('hidden', items.length > 0);

  grid.innerHTML = items.map((p) => {
    const isPOA = Boolean(p.isPOA || Number(p.price) === 0);
    const priceHtml = isPOA
      ? `<span class="text-sm font-extrabold text-amber-700 dark:text-amber-300">POA &mdash; Tailored Quote</span>`
      : `<div><span class="text-base font-extrabold text-alarm-navy dark:text-white">${formatNZD(p.price)}</span>${Number(p.installPrice) > 0 ? `<span class="block text-[11px] text-slate-500 dark:text-slate-400">+$${Number(p.installPrice).toFixed(0)} Auckland install option</span>` : `<span class="block text-[11px] text-slate-500 dark:text-slate-400">Workshop / mobile coding ready</span>`}</div>`;

    const addAction = isPOA
      ? `addToCart('${escapeAttr(p.id)}', 'Tailored Quote (POA)', 0, true)`
      : `addToCart('${escapeAttr(p.id)}', 'Supply Only', ${Number(p.price)}, false)`;

    return `
      <article class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
        <div>
          <button type="button" onclick="openProductModal('${escapeAttr(p.id)}')" class="w-full aspect-[4/3] bg-alarm-navy relative overflow-hidden block text-left group focus:outline-none">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200" />
            ${p.badge ? `<span class="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-alarm-red text-white shadow">${escapeHtml(p.badge)}</span>` : ''}
          </button>
          <div class="p-5 pb-3">
            <span class="inline-block text-[11px] font-semibold uppercase tracking-wider text-alarm-red bg-red-50 dark:bg-red-950/50 px-2.5 py-0.5 rounded-full mb-2.5">${escapeHtml(p.categoryLabel)}</span>
            <h2 class="text-base sm:text-lg font-bold text-alarm-navy dark:text-white leading-snug">${escapeHtml(p.name)}</h2>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(p.shortDesc)}</p>
          </div>
        </div>
        <div class="px-5 pb-5 pt-2 space-y-3 border-t border-slate-100 dark:border-slate-800/80 mt-2">
          <div class="flex items-center justify-between gap-2 pt-2">
            ${priceHtml}
            <button type="button" onclick="openProductModal('${escapeAttr(p.id)}')" class="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-alarm-red dark:hover:text-alarm-red underline shrink-0">Specs</button>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="${addAction}" class="py-2.5 px-3 rounded-xl bg-alarm-red hover:bg-alarm-redDark text-white text-xs sm:text-sm font-semibold transition-colors">
              ${isPOA ? 'Add to Quote' : '+ Add to Cart'}
            </button>
            <button type="button" onclick="openBooking('${escapeAttr(p.name)}')" class="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-alarm-navy text-alarm-navy hover:text-white dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 text-xs sm:text-sm font-semibold transition-colors">
              Book Install
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Product Quick-View Modal
function openProductModal(productId) {
  const p = getCatalogue().find((item) => item.id === productId);
  if (!p) return;
  const overlay = document.getElementById('productModalOverlay');
  const card = document.getElementById('productModalCard');
  if (!overlay || !card) return;

  const isPOA = Boolean(p.isPOA || Number(p.price) === 0);
  const hasInstall = !isPOA && Number(p.installPrice) > 0;
  const specsHtml = (p.specs || []).map((s) => `<li class="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"><span class="text-alarm-red font-bold mt-0.5">&#10003;</span><span>${escapeHtml(s)}</span></li>`).join('');

  card.innerHTML = `
    <div class="relative aspect-[16/9] sm:aspect-[21/9] bg-alarm-navy shrink-0">
      <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" class="w-full h-full object-cover" />
      <button type="button" onclick="closeProductModal()" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-alarm-navy font-bold text-xl flex items-center justify-center shadow hover:bg-alarm-red hover:text-white transition-colors" aria-label="Close specs">&times;</button>
      ${p.badge ? `<span class="absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-alarm-red text-white shadow">${escapeHtml(p.badge)}</span>` : ''}
    </div>
    <div class="p-6 overflow-y-auto space-y-4">
      <div>
        <span class="text-[11px] font-semibold uppercase tracking-wider text-alarm-red">${escapeHtml(p.categoryLabel)}</span>
        <h2 class="text-xl sm:text-2xl font-extrabold text-alarm-navy dark:text-white mt-0.5">${escapeHtml(p.name)}</h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(p.shortDesc)}</p>
      </div>
      <div class="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-2">
        <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Key Specifications</h3>
        <ul class="space-y-1.5">${specsHtml}</ul>
      </div>
      <div class="pt-1 flex flex-col sm:flex-row gap-2.5">
        ${isPOA
          ? `<button type="button" onclick="addToCart('${escapeAttr(p.id)}', 'Tailored Quote (POA)', 0, true); closeProductModal();" class="flex-1 py-3 rounded-xl bg-alarm-red hover:bg-alarm-redDark text-white font-semibold text-sm transition-colors">Add to Quote Cart (POA)</button>`
          : `<button type="button" onclick="addToCart('${escapeAttr(p.id)}', 'Supply Only', ${Number(p.price)}, false); closeProductModal();" class="flex-1 py-3 rounded-xl bg-alarm-red hover:bg-alarm-redDark text-white font-semibold text-sm transition-colors">Supply Only &mdash; ${formatNZD(p.price)}</button>`
        }
        ${hasInstall
          ? `<button type="button" onclick="addToCart('${escapeAttr(p.id)}', 'Supply + Install', ${Number(p.price) + Number(p.installPrice)}, false); closeProductModal();" class="flex-1 py-3 rounded-xl bg-alarm-navy hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-semibold text-sm transition-colors">Supply + Install &mdash; ${formatNZD(Number(p.price) + Number(p.installPrice))}</button>`
          : ''
        }
        <button type="button" onclick="closeProductModal(); openBooking('${escapeAttr(p.name)}');" class="px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-alarm-navy dark:text-white hover:border-alarm-red transition-colors">Book</button>
      </div>
    </div>
  `;

  overlay.classList.remove('hidden');
  overlay.classList.add('flex');
}

function closeProductModal() {
  const overlay = document.getElementById('productModalOverlay');
  if (!overlay) return;
  overlay.classList.add('hidden');
  overlay.classList.remove('flex');
}

// Persistent Order & Quote Cart (alarmlock_nz_cart_v1)
function readCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function writeCart(cart) {
  try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart)); } catch (e) {}
  updateCartBadges();
}

function updateCartBadges() {
  const cart = readCart();
  const totalQty = cart.reduce((sum, item) => sum + Number(item.qty || 1), 0);
  document.querySelectorAll('.cart-badge').forEach((badge) => {
    badge.textContent = totalQty;
    badge.classList.toggle('hidden', totalQty === 0);
  });
}

function addToCart(productId, optionLabel, unitPrice, isPOA = false) {
  const p = getCatalogue().find((item) => item.id === productId);
  if (!p) return;
  const cart = readCart();
  const key = `${productId}__${optionLabel}`;
  const existing = cart.find((i) => i.key === key);
  if (existing) {
    existing.qty = Number(existing.qty || 1) + 1;
  } else {
    cart.push({
      key,
      id: p.id,
      name: p.name,
      image: p.image,
      option: optionLabel,
      price: Number(unitPrice || 0),
      isPOA: Boolean(isPOA),
      qty: 1
    });
  }
  writeCart(cart);
  renderCartUI();
  showToast(`Added "${p.name}" (${optionLabel})`);
}

function updateCartQty(key, delta) {
  let cart = readCart();
  const idx = cart.findIndex((i) => i.key === key);
  if (idx < 0) return;
  cart[idx].qty = Number(cart[idx].qty || 1) + delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  writeCart(cart);
  renderCartUI();
}

function removeCartItem(key) {
  const cart = readCart().filter((i) => i.key !== key);
  writeCart(cart);
  renderCartUI();
}

function clearCart() {
  writeCart([]);
  const fb = document.getElementById('cartCheckoutFeedback');
  if (fb) fb.classList.add('hidden');
  renderCartUI();
}

function openCartDrawer() {
  renderCartUI();
  const overlay = document.getElementById('cartOverlay');
  const drawer = document.getElementById('cartDrawer');
  if (overlay) overlay.classList.remove('hidden');
  if (drawer) drawer.classList.remove('translate-x-full');
}

function closeCartDrawer() {
  const overlay = document.getElementById('cartOverlay');
  const drawer = document.getElementById('cartDrawer');
  if (overlay) overlay.classList.add('hidden');
  if (drawer) drawer.classList.add('translate-x-full');
}

function buildCartSummaryText(cart, ref) {
  const lines = [`AlarmLock NZ Order / Quote Request${ref ? ` [${ref}]` : ''}`, '----------------------------------------'];
  let total = 0;
  let hasPoa = false;
  cart.forEach((item) => {
    const qty = Number(item.qty || 1);
    if (item.isPOA) {
      hasPoa = true;
      lines.push(`• ${item.name} (${item.option}) x${qty} — POA`);
    } else {
      const sub = Number(item.price || 0) * qty;
      total += sub;
      lines.push(`• ${item.name} (${item.option}) x${qty} — ${formatNZD(sub)}`);
    }
  });
  lines.push('----------------------------------------');
  lines.push(`Estimated Total (excl. POA): ${formatNZD(total)}${hasPoa ? ' + POA items' : ''}`);
  lines.push('Contact: info@alarmlock.co.nz | 0800 420 420');
  return lines.join('\n');
}

function renderCartUI() {
  const mount = document.getElementById('cartItemsMount');
  const totalEl = document.getElementById('cartTotalDisplay');
  const poaEl = document.getElementById('cartPoaNote');
  if (!mount) return;
  const cart = readCart();

  if (!cart.length) {
    mount.innerHTML = `<div class="text-center py-12 text-sm text-slate-500 dark:text-slate-400">Your cart is empty.<br><button type="button" onclick="closeCartDrawer(); navigate('product');" class="mt-3 text-alarm-red font-semibold hover:underline">Browse products &rarr;</button></div>`;
    if (totalEl) totalEl.textContent = '$0.00 NZD';
    if (poaEl) poaEl.classList.add('hidden');
    return;
  }

  let total = 0;
  let hasPoa = false;
  mount.innerHTML = cart.map((item) => {
    const qty = Number(item.qty || 1);
    if (item.isPOA) hasPoa = true;
    else total += Number(item.price || 0) * qty;
    return `
      <div class="flex gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <img src="${escapeHtml(item.image)}" alt="" class="w-16 h-12 rounded-lg object-cover bg-alarm-navy shrink-0" />
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <p class="text-xs font-bold text-alarm-navy dark:text-white leading-snug truncate">${escapeHtml(item.name)}</p>
            <button type="button" onclick="removeCartItem('${escapeAttr(item.key)}')" class="text-slate-400 hover:text-alarm-red text-sm leading-none shrink-0" aria-label="Remove">&times;</button>
          </div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(item.option)}</p>
          <div class="mt-2 flex items-center justify-between gap-2">
            <span class="text-xs font-extrabold ${item.isPOA ? 'text-amber-700 dark:text-amber-300' : 'text-alarm-navy dark:text-white'}">${item.isPOA ? 'POA Quote' : formatNZD(Number(item.price || 0) * qty)}</span>
            <div class="inline-flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden text-xs font-bold">
              <button type="button" onclick="updateCartQty('${escapeAttr(item.key)}', -1)" class="px-2 py-0.5 hover:bg-slate-100 dark:hover:bg-slate-800">&minus;</button>
              <span class="px-2 py-0.5 border-x border-slate-200 dark:border-slate-700">${qty}</span>
              <button type="button" onclick="updateCartQty('${escapeAttr(item.key)}', 1)" class="px-2 py-0.5 hover:bg-slate-100 dark:hover:bg-slate-800">+</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (totalEl) totalEl.textContent = formatNZD(total);
  if (poaEl) poaEl.classList.toggle('hidden', !hasPoa);
}

function copyCartSummary() {
  const cart = readCart();
  if (!cart.length) return;
  const text = buildCartSummaryText(cart);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('Cart summary copied to clipboard')).catch(() => showToast('Unable to copy automatically'));
  }
}

function submitCartToCrm() {
  const cart = readCart();
  if (!cart.length) {
    showToast('Add a product to your cart first');
    return;
  }
  const ref = generateRef();
  const summary = buildCartSummaryText(cart, ref);
  const nowIso = new Date().toISOString();

  const crm = readCrmState();
  crm.jobs.push({
    id: ref,
    ref,
    customerId: `cart-${Date.now()}`,
    customerName: 'Online Quote Cart',
    email: '',
    phone: '',
    address: 'Auckland (see cart email)',
    service: `Cart Quote (${cart.reduce((s, i) => s + Number(i.qty || 1), 0)} items)`,
    issue: summary,
    description: summary,
    preferredDate: nowIso,
    status: 'new_job',
    source: 'Website Booking',
    createdAt: nowIso
  });
  writeCrmState(crm);
  renderRecentBookings();

  const mailto = `mailto:info@alarmlock.co.nz?subject=${encodeURIComponent(`Order / Quote Request [${ref}] — AlarmLock NZ`)}&body=${encodeURIComponent(summary)}`;
  const fb = document.getElementById('cartCheckoutFeedback');
  if (fb) {
    fb.classList.remove('hidden');
    fb.innerHTML = `<div><strong>Saved to CRM as New Job (${escapeHtml(ref)})!</strong></div><a href="${mailto}" class="inline-flex items-center gap-1 font-bold text-alarm-red underline">Open Email to info@alarmlock.co.nz &rarr;</a>`;
  }
  showToast(`Quote ${ref} saved to CRM`);
}

// CRM localStorage helpers (alarmlock_crm_state_v3)
function readCrmState() {
  try {
    const raw = localStorage.getItem(CRM_STORAGE_KEY);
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
  try { localStorage.setItem(CRM_STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

function generateRef() {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AL-WEB-${rand}`;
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
  const wrap = document.getElementById('recentBookingsWrap');
  const list = document.getElementById('recentBookingsList');
  const count = document.getElementById('recentCount');
  if (!wrap || !list || !count) return;

  const state = readCrmState();
  const allWebJobs = state.jobs.filter((j) => j.source === 'Website Booking');
  const webJobs = allWebJobs.slice().reverse().slice(0, 5);

  if (!webJobs.length) {
    wrap.classList.add('hidden');
    return;
  }

  wrap.classList.remove('hidden');
  count.textContent = allWebJobs.length;
  list.innerHTML = webJobs.map((j) => `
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

function copyLastBooking() {
  if (!lastBookingSummary) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(lastBookingSummary).then(() => showToast('Booking summary copied'));
  }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
  } catch (e) {
    applyTheme('light');
  }

  updateCartBadges();

  // Query param or hash handling
  const params = new URLSearchParams(window.location.search);
  const paramCat = params.get('category');
  const paramSvc = params.get('service');
  const hash = window.location.hash.replace('#', '');

  if (paramCat) activeCategory = paramCat;

  const searchInput = document.getElementById('productSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => renderProducts(activeCategory));
  }

  renderProducts(activeCategory);
  if (activeCategory !== 'all') filterProducts(activeCategory);

  // Interactive 6-point Property Security Checklist
  const checks = document.querySelectorAll('.sec-check');
  const scoreEl = document.getElementById('securityScore');
  if (checks.length && scoreEl) {
    const updateScore = () => {
      const done = Array.from(checks).filter((c) => c.checked).length;
      scoreEl.textContent = `${done} of ${checks.length} Completed`;
    };
    checks.forEach((c) => c.addEventListener('change', updateScore));
    updateScore();
  }

  // Booking Form Submit Handler
  const form = document.getElementById('bookingForm');
  if (form) {
    if (paramSvc) {
      const sel = document.getElementById('bService');
      if (sel) {
        const match = Array.from(sel.options).find((o) => o.value === paramSvc || o.text.includes(paramSvc));
        if (match) sel.value = match.value;
      }
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const address = form.address.value.trim();
      const service = form.service.value;
      const preferredDate = form.preferredDate.value;
      const notes = form.notes.value.trim();

      const ref = generateRef();
      const nowIso = new Date().toISOString();

      // 1. Auto-save to CRM Knowledge Base (alarmlock_crm_state_v3)
      const crm = readCrmState();
      let customer = crm.customers.find((c) =>
        (c.email && c.email.toLowerCase() === email.toLowerCase()) ||
        (c.phone && c.phone.replace(/\s+/g, '') === phone.replace(/\s+/g, ''))
      );

      if (!customer) {
        customer = { id: `cust-${Date.now()}`, name, email, phone, address, createdAt: nowIso };
        crm.customers.push(customer);
      } else {
        customer.name = name || customer.name;
        customer.email = email || customer.email;
        customer.phone = phone || customer.phone;
        customer.address = address || customer.address;
      }

      crm.jobs.push({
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
      });
      writeCrmState(crm);

      // 2. Prepare mailto link to info@alarmlock.co.nz (and JB Electronics if alarm/CCTV)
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
      lastBookingSummary = bodyLines.join('\n');
      const mailtoHref = `mailto:info@alarmlock.co.nz?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastBookingSummary)}`;

      const isAlarmOrCctv = /alarm|dsc|paradox|hikvision|cctv|provision|uniview/i.test(service);
      const jbBtn = document.getElementById('jbMailtoBtn');
      if (jbBtn) {
        if (isAlarmOrCctv) {
          jbBtn.href = `mailto:jbelectronics@outlook.co.nz?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastBookingSummary)}`;
          jbBtn.classList.remove('hidden');
        } else {
          jbBtn.classList.add('hidden');
        }
      }

      document.getElementById('confirmRef').textContent = ref;
      document.getElementById('confirmSummary').textContent =
        `Thank you, ${name}. Your request for ${service} (${formatDisplayDate(preferredDate)}) has been saved locally to the CRM as a New Job. Click below to open your email app and send this summary directly to info@alarmlock.co.nz${isAlarmOrCctv ? ' or Jesse at JB Electronics (jbelectronics@outlook.co.nz)' : ''}.`;
      document.getElementById('mailtoBtn').setAttribute('href', mailtoHref);
      document.getElementById('confirmationCard').classList.remove('hidden');

      form.reset();
      renderRecentBookings();
      document.getElementById('confirmationCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  renderRecentBookings();

  // Route initial SPA hash if present
  if (isSpaMode() && hash) {
    if (['home', 'product', 'about', 'contact'].includes(hash)) {
      navigate(hash);
    } else if (hash === 'checklist' || hash === 'pspla') {
      navigate('about', hash);
    }
  }

  // Close modal/drawer on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeCartDrawer();
    }
  });
});
