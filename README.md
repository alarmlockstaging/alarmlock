# AlarmLock New Zealand — v19 Website, Storefront & Print Suite

Responsive **Red (`#D91E2A`), White (`#FFFFFF`), and Deep Navy-Slate (`#0B1426`)** static website package for **AlarmLock Security Services Limited** (NZBN: `9429041774168`).

White-label trade catalogue — no third-party wholesale supplier branding is included anywhere in this package.

## Included Files
- `index.html` — Home page (hero, 6 security service cards, Yale 3109 spotlight, NZ burglary statistics, JB Electronics notice, Locky chatbot)
- `products.html` — Filterable storefront & quote catalogue (Digital Locks, Mechanical Locks incl. Lockwood, Car Keys, Remotes & Batteries, Gate Automation, DSC & Paradox Alarms [POA], Provision-ISR & Uniview CCTV [POA])
- `about.html` — Company story, **PSPLA Compliance & Licensing** panel, interactive 6-point Property Security Checklist, client testimonials
- `contact.html` — Direct lines (`0800 420 420`, `021 946 115`, `09 299 6007`, `info@alarmlock.co.nz`), JB Electronics Alarms & CCTV contact (`027 4977 208` / `jbelectronics@outlook.co.nz`), East Tamaki OpenStreetMap embed, appointment/quote form
- `card.html` — Hidden digital NFC/QR calling card (`noindex, nofollow`) with one-tap `.vcf` download & QR code
- `flyer.html` — Print-ready A4 promotional flyer
- `battery-stickers.html` — Editable A4 printable alarm battery service sticker sheet (12, 18, or 24 stickers/sheet)
- `print-a4-max.html` — A4 Max Print Station (multi-copy `86mm x 54mm` calling cards front/back + 2× A5 mini flyers + links to full flyer & stickers)
- `style.css` — Shared v19 Red, White & Deep Navy-Slate stylesheet + print rules + Locky UI
- `script.js` — Cart/quote drawer (`localStorage`), category filters, live search, quick-view modal, checklist counter, booking form
- `security-bot.js` — Site-wide interactive **Locky** security assistant chatbot
- `products-data.js` — White-label trade-grade product catalogue
- `assets/alarmlock-logo.svg` — Vector logo
- `assets/locky-mascot.svg` — Locky chatbot mascot SVG
- `assets/images/*.svg` — Product, hero, spotlight, and workshop vector illustrations

## Setup Checklist Before Going Live
1. **PSPLA Licence Number:** Open `about.html` and update `#psplaLicenceDisplay` with AlarmLock's verified PSPLA licence number.
2. **Calling Card Profile:** Open `card.html` (and `print-a4-max.html`) to confirm name/role (`Mel Garcia — Director & Locksmith` or `Molino Garcia — Locksmith`) and direct mobile (`021 946 115`).
3. **GitHub Pages Deployment:** Upload the contents of `alarmlock-nz-v19/` to your repository root and enable **Settings → Pages → Deploy from branch (`main` / `/root`)**.
4. **NFC Card Programming:** Write `https://alarmlock.co.nz/card.html` (or your GitHub Pages URL) to your NTAG215 NFC card.
