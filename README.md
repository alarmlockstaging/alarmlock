# AlarmLock New Zealand — v26 (Tailwind Light/Dark SPA + Admin Studio + Print Suite)

Static website package for **AlarmLock Security Services Limited** (NZBN: `9429041774168`), built on the clean Tailwind Light/Dark SPA design (`#D91E2A` red, `#B31520` red-dark, `#0B1426` navy, `Inter` font, `AlarmLock Total Security` wordmark, and CRM auto-sync) with all 20 SVG assets, 14 white-label trade products, PSPLA compliance panel, Locky assistant, print suite, and the new hidden **`admin.html`** Catalogue & CRM Studio.

White-label trade catalogue — zero third-party wholesale supplier branding anywhere in the package.

## What's New in v26
- **Hidden `admin.html` Studio (`noindex, nofollow`):** Unlinked from every public page, header, and footer. Edit product details, prices, install fees, POA status, badges, categories, and specs; add or delete products; upload and auto-compress photos (JPEG Data URLs); preview changes live in-browser via `localStorage` (`alarmlock_nz_products_override_v1`); export a fresh **`products-data.js`** or JSON backup; and inspect local CRM bookings (`alarmlock_crm_state_v3`) and cart state (`alarmlock_nz_cart_v1`).
- **Live-Preview Hook in `script.js`:** `getCatalogue()` automatically loads `alarmlock_nz_products_override_v1` if present, falling back seamlessly to `ALARMLOCK_PRODUCTS` in `products-data.js`.
- **Clean v26 Version Branding:** Removed stale version comments across scripts, stylesheets, and HTML pages.

## Included Files (34 files)

### Core Website (SPA + Standalone Mirrors)
- `index.html` — Primary 4-view SPA (**Home**, **Product**, **About Us**, **Contact**) with sticky top navigation (4 links), Light/Dark theme toggle (`alarmlock_site_theme`), inline SVG logo, hero + `hero-locksmith.svg`, 6 service cards, Yale 3109 spotlight, NZ burglary statistics band, JB Electronics notice, filterable 14-item catalogue with search & quick-view modal, persistent Order/Quote Cart drawer (`alarmlock_nz_cart_v1`), `about-workshop.svg`, Supported Brands (`DSC`, `Paradox`, `Arrowhead`, `Hikvision`, `Yale`, `Lockwood`, `Provision-ISR`, `Uniview`), Service Areas, **PSPLA Compliance** panel, interactive 6-point Property Security Checklist, client testimonials, East Tamaki OpenStreetMap embed, and **Book an Appointment** form with CRM auto-sync.
- `products.html`, `about.html`, `contact.html` — Standalone multi-page mirrors styled identically with the v26 Tailwind Light/Dark design.

### Hidden Admin Studio
- `admin.html` — Unlinked local utility (`noindex, nofollow`) for catalogue editing, compressed image uploads, `products-data.js` / JSON export, CRM booking inspection, and quick links to the print suite. Default passcode: `ALARMLOCK2026` (client-side convenience gate only; use real authentication such as Cloudflare Access or Supabase Auth for strict security on static hosting).

### CRM Auto-Sync & Order Cart
- Every booking submitted via `#bookingForm` (and every Cart Quote submission) writes a `new_job` entry into `localStorage` under **`alarmlock_crm_state_v3`** with reference **`AL-WEB-XXXX`**, displays a confirmation card, updates **Recent Website Bookings (Synced to CRM)**, and prepares a `mailto:info@alarmlock.co.nz` summary (plus a secondary `mailto:jbelectronics@outlook.co.nz` button for alarm or CCTV services).
- Cart items persist under **`alarmlock_nz_cart_v1`** supporting **Supply Only**, **Supply + Auckland Install**, and **POA Quote**.

### Print Suite & Digital Calling Card
- `card.html` — Hidden (`noindex, nofollow`) NFC/QR calling card for **Mel Garcia — Director & Locksmith** with `.vcf` download, QR drawer, and copyable NFC URL.
- `flyer.html` — Print-ready A4 promotional flyer.
- `battery-stickers.html` — Editable A4 alarm battery service sticker sheet (12, 18, or 24 labels/page with cut guides).
- `print-a4-max.html` — A4 Max Print Station (10× `86mm × 54mm` calling cards front/back/all-front/all-back, 2× A5 mini flyers, and links to the full flyer, stickers & digital card).

### Scripts, Styles & Data
- `style.css` — Companion stylesheet for nav underline animation, page fadeIn, Light/Dark Locky chat styling, toast alerts, and print rules.
- `products-data.js` — 14 white-label trade-grade products mapped to `assets/images/*.svg`.
- `script.js` — Unified SPA + standalone navigation, theme toggle, live preview override hook, search & filter pills, specs quick-view modal, cart drawer, checklist counter, and CRM booking handler.
- `security-bot.js` — Interactive **Locky** security assistant widget (Light/Dark & SPA-navigation aware).

### Assets (`assets/`, 20 SVGs)
- `assets/alarmlock-wordmark.svg` — AlarmLock Total Security wordmark logo
- `assets/alarmlock-logo.svg` — Shield logo SVG
- `assets/locky-mascot.svg` — Locky mascot SVG
- `assets/images/*.svg` — 17 hero, workshop, featured spotlight, and product illustrations

## Setup Checklist Before Going Live
1. **Admin Passcode:** Change `ADMIN_PASSCODE` inside `admin.html` (or place `admin.html` behind Cloudflare Access / real auth).
2. **PSPLA Licence Number:** Update `#psplaLicenceDisplay` in `index.html` and `about.html` with AlarmLock's verified PSPLA licence number.
3. **Calling Card Profile:** Confirm name/role and mobile (`021 946 115`) in `card.html` and `print-a4-max.html`.
4. **GitHub Pages Deployment:** Upload the contents of `alarmlock-nz-v26/` to your repository root and enable **Settings → Pages → Deploy from branch (`main` / `/root`)**.
5. **NFC Card Programming:** Write `https://alarmlock.co.nz/card.html` (or your hosted URL) to your NTAG215 NFC card.
