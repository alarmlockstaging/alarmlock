# AlarmLock New Zealand — v24 (Redesigned Tailwind SPA + Full v19 Assets & Print Suite)

Static website package for **AlarmLock Security Services Limited** (NZBN: `9429041774168`), combining the **v24 clean Tailwind Light/Dark SPA design** (`#D91E2A` red, `#B31520` red-dark, `#0B1426` navy, `Inter` font, inline SVG `AlarmLock Total Security` wordmark, and CRM auto-sync) with **every asset, product, compliance panel, chatbot, and print tool from `alarmlock-nz-v19.zip`**.

White-label trade catalogue — zero third-party wholesale supplier branding anywhere in the package.

## Included Files (33 files)

### Core Website (SPA + Standalone Mirrors)
- `index.html` — Primary 4-view SPA (**Home**, **Product**, **About Us**, **Contact**) with sticky top navigation (exactly 4 links), Light/Dark theme toggle (`alarmlock_site_theme`), inline SVG logo, hero + `hero-locksmith.svg` showcase, 6 service cards, Yale 3109 spotlight (`featured-yale-3109.svg`), NZ burglary statistics band, JB Electronics notice, filterable 14-item catalogue with search & quick-view specs modal, persistent Order/Quote Cart drawer (`alarmlock_nz_cart_v1`), `about-workshop.svg`, Supported Brands (`DSC`, `Paradox`, `Arrowhead`, `Hikvision`, `Yale`, `Lockwood`, `Provision-ISR`, `Uniview`), Service Areas, **PSPLA Compliance** panel, interactive 6-point Property Security Checklist, client testimonials, East Tamaki OpenStreetMap embed, and **Book an Appointment** form with CRM auto-sync.
- `products.html`, `about.html`, `contact.html` — Standalone multi-page mirrors styled identically with the v24 Tailwind Light/Dark design so direct links/bookmarks always work seamlessly.

### CRM Auto-Sync & Order Cart
- Every booking submitted via `#bookingForm` (and every Cart Quote submission) automatically writes a `new_job` entry into `localStorage` under **`alarmlock_crm_state_v3`** with reference **`AL-WEB-XXXX`**, displays a confirmation card, updates **Recent Website Bookings (Synced to CRM)**, and prepares a `mailto:info@alarmlock.co.nz` summary (plus a secondary `mailto:jbelectronics@outlook.co.nz` button when an alarm or CCTV service is selected).
- Cart items persist under **`alarmlock_nz_cart_v1`** supporting **Supply Only**, **Supply + Auckland Install**, and **POA Quote**.

### Print Suite & Digital Calling Card (Updated to v24 Wordmark & Inter Font)
- `card.html` — Hidden (`noindex, nofollow`) NFC/QR calling card for **Mel Garcia — Director & Locksmith** with `.vcf` download, QR drawer, and copyable NFC URL.
- `flyer.html` — Print-ready A4 promotional flyer.
- `battery-stickers.html` — Editable A4 alarm battery service sticker sheet (12, 18, or 24 labels/page with cut guides).
- `print-a4-max.html` — A4 Max Print Station (10× `86mm × 54mm` calling cards front/back/all-front/all-back, 2× A5 mini flyers, and links to the full flyer, stickers & digital card).

### Scripts, Styles & Data
- `style.css` — Companion stylesheet for nav underline animation, page fadeIn, Light/Dark Locky chat styling, toast alerts, and print rules.
- `products-data.js` — All 14 white-label trade-grade products from v19 mapped to `assets/images/*.svg`.
- `script.js` — Unified SPA + standalone navigation, theme toggle, live search & filter pills, specs quick-view modal, cart drawer, checklist counter, and CRM booking handler.
- `security-bot.js` — Interactive **Locky** security assistant widget (Light/Dark aware & SPA-navigation aware).

### Assets (`assets/`, 20 SVGs)
- `assets/alarmlock-wordmark.svg` — New v24 AlarmLock Total Security wordmark logo
- `assets/alarmlock-logo.svg` — Original v19 shield logo SVG
- `assets/locky-mascot.svg` — Locky mascot SVG
- `assets/images/*.svg` — All 17 original v19 hero, workshop, featured spotlight, and product illustrations

## Setup Checklist Before Going Live
1. **PSPLA Licence Number:** Update `#psplaLicenceDisplay` in `index.html` and `about.html` with AlarmLock's verified PSPLA licence number.
2. **Calling Card Profile:** Confirm name/role and mobile (`021 946 115`) in `card.html` and `print-a4-max.html`.
3. **GitHub Pages Deployment:** Upload the contents of `alarmlock-nz-v24/` to your repository root and enable **Settings → Pages → Deploy from branch (`main` / `/root`)**.
4. **NFC Card Programming:** Write `https://alarmlock.co.nz/card.html` (or your hosted URL) to your NTAG215 NFC card.
