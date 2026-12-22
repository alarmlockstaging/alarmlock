# AlarmLock NZ — Website v23

Minimalist, responsive static site package for **AlarmLock Security Services Limited** (East Tamaki, Auckland), replacing the v21 dark-cyan design with the new **Red (`#D91E2A`), White, and Navy (`#0B1426`)** Tailwind SPA design while carrying forward **all content and the 4-file structure** from `alarmlock-nz-v21.zip`.

## Files
- `index.html` — 4-page SPA (**Home**, **Product**, **About Us**, **Contact**) with inline SVG **Alarmlock Total Security** logo, light/dark mode toggle, mobile drawer, all 4 v21 services (Intruder Alarms, Smart Locks & Access, Automatic Gates, CCTV & Security), 24/7 Support & Dispatch, all 6 v21 supported systems, service areas, and booking form
- `styles.css` — Custom styles (active nav underline, SPA view fade transitions, font smoothing, dark-mode input scheme) paired with Tailwind CSS CDN
- `app.js` — Theme persistence (`alarmlock_site_theme`), SPA navigation, product category filters, `Book Install` preselection, CRM auto-sync (`alarmlock_crm_state_v3`, status `new_job`), recent website bookings list, and pre-filled `mailto:info@alarmlock.co.nz` confirmation
- `README.md` — Package overview and deployment notes

## What Was Carried Over from `alarmlock-nz-v21.zip`
- **4-file modular structure**: `index.html`, `styles.css`, `app.js`, `README.md`
- **All 4 core services**: Intruder Alarms (incl. Stay/Away & pet-immune PIR), Smart Locks & Access (incl. app-controlled locks), Automatic Gates (incl. control boards, magnetic limit switches, safety beams & solar setups), and CCTV & Security
- **24/7 Support & Dispatch** checklist card
- **All 6 supported systems**: DSC PowerSeries Classic, DSC PowerSeries Neo (HS2016), Paradox Spectra / Magellan, Paradox Digiplex EVO, Arrowhead Elite, Hikvision AX Hybrid Pro
- **About & Service Area details**: reliability copy, East Tamaki • Manukau • Mount Wellington • Papakura • Takanini • Central Auckland, and `www.alarmlock.co.nz`
- **Service dropdown options**: includes Smart Lock Installation, Automatic Gate Repair, and CCTV / Access Control alongside the new product options

## Notes
- Light mode is the default; users can switch between Light and Dark mode using the header toggle button (persisted in `localStorage`).
- Bookings are saved locally in `localStorage` under `alarmlock_crm_state_v3` and prepared via `mailto:info@alarmlock.co.nz`. Because this is a static site, `localStorage` only persists in the visitor's own browser — connect to a backend (e.g., Supabase or Formspree) when deploying for cross-device CRM syncing and automatic email delivery.
