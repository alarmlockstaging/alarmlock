// AlarmLock NZ v26 — White-Label Trade-Grade Security Product Catalogue
// Note: Intrusion alarm and CCTV packages are supplied as tailored quotes (POA).

const ALARMLOCK_PRODUCTS = [
  {
    id: "yale-3109",
    name: "Yale 3109 Digital Mortice Door Lock",
    category: "digital",
    categoryLabel: "Digital Locks",
    image: "assets/images/yale-3109.svg",
    price: 549.00,
    installPrice: 220.00,
    badge: "Best Seller",
    shortDesc: "Keyless PIN code & RFID proximity tag entry with voice guide, auto-lock, and mechanical key override.",
    specs: [
      "Stores up to 30 user PIN codes & 40 RFID key tags",
      "Heavy-duty mortice lock body with automatic locking",
      "Emergency mechanical override keys & 9V external battery terminal",
      "Suitable for residential & commercial timber doors"
    ]
  },
  {
    id: "smart-deadbolt",
    name: "Smart Touchpad Digital Deadbolt",
    category: "digital",
    categoryLabel: "Digital Locks",
    image: "assets/images/smart-deadbolt.svg",
    price: 389.00,
    installPrice: 165.00,
    badge: "Keyless Entry",
    shortDesc: "Sleek backlit touchscreen deadbolt with temporary guest PINs and anti-peep code protection.",
    specs: [
      "Backlit weather-resistant touch keypad",
      "One-time PIN codes ideal for family, cleaners, or guests",
      "Fits standard 54mm deadbolt door preparation",
      "Low-battery alert with mechanical key backup"
    ]
  },
  {
    id: "commercial-keypad",
    name: "Heavy-Duty Commercial Push-Button Code Lock",
    category: "digital",
    categoryLabel: "Digital Locks",
    image: "assets/images/keypad-lock.svg",
    price: 325.00,
    installPrice: 180.00,
    badge: "Commercial Grade",
    shortDesc: "Mechanical non-battery digital code lock built for high-traffic office doors, storerooms, and staff entrances.",
    specs: [
      "100% mechanical operation — zero batteries required",
      "Satin chrome heavy-duty commercial lever handle",
      "Easy code-change procedure for staff turnover",
      "Passage mode function available"
    ]
  },
  {
    id: "lockwood-001",
    name: "Lockwood 001 Double Cylinder Deadlatch",
    category: "locks",
    categoryLabel: "Mechanical Locks",
    image: "assets/images/lockwood-001.svg",
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "Lockwood Classic",
    shortDesc: "Iconic high-security rim deadlatch offering double-cylinder locking protection for residential entrance doors.",
    specs: [
      "Cut-resistant stainless steel latch bolt",
      "Safety Release™ helps prevent accidental lockouts",
      "Compatible with standard timber & hinged entry doors",
      "Keyed alike option available — contact for pricing"
    ]
  },
  {
    id: "deadbolt-set",
    name: "High-Security Double Cylinder Deadbolt",
    category: "locks",
    categoryLabel: "Mechanical Locks",
    image: "assets/images/deadbolt-set.svg",
    price: 115.00,
    installPrice: 120.00,
    badge: "Insurance Spec",
    shortDesc: "Hardened steel deadbolt with anti-drill cylinder protection and heavy-duty strike plate for exterior doors.",
    specs: [
      "Solid 25mm throw hardened steel bolt",
      "Anti-saw & anti-drill hardened pins",
      "Can be keyed alike to your existing house keys",
      "Available in Satin Chrome, Brushed Nickel, or Matte Black"
    ]
  },
  {
    id: "master-cylinder",
    name: "Restricted Master Key Euro Cylinder",
    category: "locks",
    categoryLabel: "Mechanical Locks",
    image: "assets/images/master-cylinder.svg",
    price: 145.00,
    installPrice: 85.00,
    badge: "Restricted Key",
    shortDesc: "High-security restricted profile cylinder preventing unauthorized key duplication for commercial & rental properties.",
    specs: [
      "Legally protected key profile — copies require authorized signature",
      "Custom master key hierarchy design available",
      "Anti-pick and anti-bump precision pin tumblers",
      "Supplied with 2 restricted keys per cylinder"
    ]
  },
  {
    id: "transponder-key",
    name: "Automotive Transponder & Remote Car Key",
    category: "automotive",
    categoryLabel: "Automotive Keys",
    image: "assets/images/transponder-key.svg",
    price: 185.00,
    installPrice: 0,
    badge: "Cut & Coded",
    shortDesc: "Replacement or spare transponder chip car key cut to code and programmed to your vehicle immobiliser.",
    specs: [
      "Precision laser or edge-cut blade using latest key machines",
      "Includes immobiliser transponder chip programming",
      "Covers most Japanese, European, and Australasian vehicles",
      "Please include vehicle Make, Model & Year at checkout"
    ]
  },
  {
    id: "gate-remote",
    name: "Garage Door & Automatic Gate Remote",
    category: "remotes",
    categoryLabel: "Remotes & Batteries",
    image: "assets/images/gate-remote.svg",
    price: 68.00,
    installPrice: 0,
    badge: "Ready to Code",
    shortDesc: "Genuine and compatible rolling-code replacement transmitters for major NZ garage door and gate openers.",
    specs: [
      "Compatible with Merlin, Dominator, B&D, ATA, Nice & FAAC",
      "Includes fresh lithium battery pre-installed",
      "Simple pairing instructions or in-store coding",
      "Compact keyring design with protective slide cover"
    ]
  },
  {
    id: "remote-battery",
    name: "Lithium Remote & Car Key Battery Pack (2-Pack)",
    category: "remotes",
    categoryLabel: "Remotes & Batteries",
    image: "assets/images/remote-battery.svg",
    price: 14.50,
    installPrice: 0,
    badge: "In Stock",
    shortDesc: "High-capacity 3V CR2032 / CR2025 / CR2016 or 12V 27A / 23A lithium cells for car keys and gate remotes.",
    specs: [
      "Long-life industrial-grade lithium cells",
      "Specify battery code (e.g. CR2032, CR2025, 27A) in order notes",
      "Free battery fitment & RF signal test at East Tamaki workshop",
      "Auckland-wide courier or workshop pickup"
    ]
  },
  {
    id: "gate-motor",
    name: "Automated Sliding Gate Motor Kit (600kg)",
    category: "gates",
    categoryLabel: "Gate Automation",
    image: "assets/images/gate-motor.svg",
    price: 890.00,
    installPrice: 450.00,
    badge: "Complete Kit",
    shortDesc: "Reliable residential & light-commercial sliding gate motor kit with 2 remotes, safety photocells, and manual release key.",
    specs: [
      "Rated for sliding gates up to 600kg",
      "Soft-start & soft-stop motor control with auto-close timer",
      "Includes 2 wireless remotes & infrared safety beam sensors",
      "Keyed manual override clutch for power outages"
    ]
  },
  {
    id: "dsc-neo-hs2016",
    name: "DSC PowerSeries Neo HS2016 Alarm Kit",
    category: "alarms",
    categoryLabel: "Burglar Alarms",
    image: "assets/images/dsc-neo-hs2016.svg",
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "Trade Grade",
    shortDesc: "Hybrid wired & wireless PowerG intrusion alarm panel expandable for homes and commercial premises.",
    specs: [
      "6 on-board hardwired zones, expandable up to 16 zones",
      "Supports long-range encrypted PowerG wireless sensors",
      "Custom Stay/Away arming profiles (ideal for pets & garages)",
      "Supply, installation & servicing via JB Electronics (027 4977 208)"
    ]
  },
  {
    id: "paradox-spectra-magellan",
    name: "Paradox Spectra / Magellan Alarm Package",
    category: "alarms",
    categoryLabel: "Burglar Alarms",
    image: "assets/images/paradox-spectra.svg",
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "Trade Grade",
    shortDesc: "Proven hardwired Spectra or wireless Magellan alarm systems tailored for NZ homes, offices, and warehouses.",
    specs: [
      "Expandable zone options with StayD instant protection",
      "Smartphone app control options available with IP module",
      "Pet-immune motion detectors & reed switches supported",
      "Tailored quote & installation via JB Electronics (027 4977 208)"
    ]
  },
  {
    id: "provision-isr-4k",
    name: "Provision-ISR 4K UHD CCTV System",
    category: "cctv",
    categoryLabel: "CCTV Cameras",
    image: "assets/images/provision-isr-4k.svg",
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "4K Surveillance",
    shortDesc: "Commercial-grade 4K PoE turret/bullet camera and NVR recording kit with mobile remote viewing.",
    specs: [
      "Crystal-clear 4K UHD recording with smart AI event detection",
      "Weatherproof IP67 housings with crisp night vision",
      "Dedicated NVR storage — zero mandatory monthly cloud fees",
      "Site assessment & quote via JB Electronics (027 4977 208)"
    ]
  },
  {
    id: "uniview-4mp-ip",
    name: "Uniview 4MP IP PoE Camera Package",
    category: "cctv",
    categoryLabel: "CCTV Cameras",
    image: "assets/images/uniview-4mp-ip.svg",
    price: 0,
    installPrice: 0,
    isPOA: true,
    badge: "IP Security",
    shortDesc: "Reliable 4MP IP surveillance package featuring Ultra 265 compression, wide dynamic range, and mobile alerts.",
    specs: [
      "Sharp 4MP resolution with low-light IR night vision",
      "Ultra 265 video compression saves hard drive space",
      "Instant push notifications & playback via smartphone app",
      "Custom 4, 6, or 8+ camera quotes via JB Electronics (027 4977 208)"
    ]
  }
];
