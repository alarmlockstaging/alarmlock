// Locky — Interactive AlarmLock NZ Security Assistant Chatbot (v24)
(function () {
  if (document.getElementById("lockyFab")) return;

  const fab = document.createElement("button");
  fab.id = "lockyFab";
  fab.type = "button";
  fab.className = "locky-fab";
  fab.setAttribute("aria-label", "Chat with Locky Security Assistant");
  fab.innerHTML = `<img src="assets/locky-mascot.svg" alt="Locky" /><span>Ask Locky</span>`;

  const panel = document.createElement("aside");
  panel.id = "lockyPanel";
  panel.className = "locky-panel";
  panel.setAttribute("aria-label", "Locky Security Chatbot");
  panel.innerHTML = `
    <div class="locky-head">
      <div class="locky-head-left">
        <img src="assets/locky-mascot.svg" alt="Locky Mascot" />
        <div>
          <strong>Locky &bull; AlarmLock Assistant</strong>
          <small>&#9679; Online &bull; Auckland Security Help</small>
        </div>
      </div>
      <button type="button" id="lockyClose" class="locky-close-btn" aria-label="Close chat">&times;</button>
    </div>
    <div class="locky-msgs" id="lockyMsgs"></div>
    <div class="lk-chips" id="lockyChips">
      <button type="button" class="lk-chip" data-q="Yale 3109 price">Yale 3109</button>
      <button type="button" class="lk-chip" data-q="Alarms and CCTV">Alarms &amp; CCTV</button>
      <button type="button" class="lk-chip" data-q="Car keys and remotes">Car Keys</button>
      <button type="button" class="lk-chip" data-q="PSPLA compliance">PSPLA</button>
      <button type="button" class="lk-chip" data-q="Book a technician">Book Tech</button>
    </div>
    <form class="locky-form" id="lockyForm">
      <input type="text" id="lockyInput" placeholder="Ask about locks, alarms, CCTV..." autocomplete="off" />
      <button type="submit">Send</button>
    </form>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  const msgs = document.getElementById("lockyMsgs");
  const form = document.getElementById("lockyForm");
  const input = document.getElementById("lockyInput");
  let greeted = false;

  function linkTo(label, catOrPage, anchor) {
    if (catOrPage === "product") {
      return `<a href="#" onclick="event.preventDefault(); ${anchor ? `navigateToCategory('${anchor}')` : `navigate('product')`};">${label}</a>`;
    }
    return `<a href="#" onclick="event.preventDefault(); navigate('${catOrPage}'${anchor ? `, '${anchor}'` : ''});">${label}</a>`;
  }

  function addMsg(html, who) {
    const div = document.createElement("div");
    div.className = "lk-msg " + (who === "user" ? "lk-user" : "lk-bot");
    div.innerHTML = html;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function escapeText(t) {
    return String(t).replace(/[&<>"']/g, (m) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }

  function getReply(raw) {
    const q = raw.toLowerCase();

    if (/yale|3109|digital|smart lock|pin|rfid/.test(q)) {
      return `The <strong>Yale 3109 Digital Mortice Door Lock</strong> is our best-seller at <strong>$549.00 NZD</strong> supply only (or <strong>+$220.00</strong> Auckland installation). Stores up to 30 PIN codes and 40 RFID tags, with mechanical key override &amp; 9V backup.<br>${linkTo("View Digital Locks &rarr;", "product", "digital")}`;
    }
    if (/lockwood|deadbolt|001|rekey|master key|cylinder|mechanical/.test(q)) {
      return `We supply and install <strong>Lockwood 001</strong> deadlatches (POA), High-Security Double Cylinder Deadbolts ($115 + $120 install), and Restricted Master Key Euro Cylinders ($145 + $85 install).<br>${linkTo("Browse Mechanical Locks &rarr;", "product", "locks")}`;
    }
    if (/dsc|hs2016|neo|paradox|spectra|magellan|arrowhead|hikvision|alarm|sensor|jesse|jb electronics/.test(q)) {
      return `For <strong>DSC PowerSeries Neo (HS2016)</strong>, <strong>Paradox Spectra / Magellan</strong>, Arrowhead, or Hikvision alarms, our Alarms &amp; CCTV division is handled by <strong>Jesse Brillo at JB Electronics</strong>.<br>Call <a href="tel:0274977208">027 4977 208</a> or email <a href="mailto:jbelectronics@outlook.co.nz">jbelectronics@outlook.co.nz</a>.<br>${linkTo("See Alarm Kits (POA) &rarr;", "product", "alarms")}`;
    }
    if (/cctv|camera|provision|uniview|nvr|4k|4mp/.test(q)) {
      return `We offer trade-grade <strong>Provision-ISR 4K UHD</strong> and <strong>Uniview 4MP IP</strong> camera packages (POA) with local NVR storage and mobile viewing. Contact <strong>Jesse at JB Electronics</strong> on <a href="tel:0274977208">027 4977 208</a>.<br>${linkTo("See CCTV Packages &rarr;", "product", "cctv")}`;
    }
    if (/car|auto|transponder|key|remote|garage|battery|cr2032|27a/.test(q)) {
      return `We cut &amp; code <strong>Automotive Transponder Car Keys ($185)</strong>, supply replacement <strong>Garage &amp; Gate Remotes ($68)</strong>, and stock lithium batteries (<strong>$14.50</strong> 2-pack) with free RF signal testing at East Tamaki.<br>${linkTo("View Keys &amp; Remotes &rarr;", "product", "keys-remotes")}`;
    }
    if (/gate|sliding|motor|600kg|automat/.test(q)) {
      return `Our <strong>Automated Sliding Gate Motor Kit (600kg)</strong> is <strong>$890.00 NZD</strong> supply only (or <strong>+$450.00</strong> install) &mdash; complete with 2 remotes, safety photocells, and manual override key.<br>${linkTo("See Gate Automation &rarr;", "product", "gates")}`;
    }
    if (/pspla|licen|nzbn|legal|qualif|certif|about/.test(q)) {
      return `<strong>AlarmLock Security Services Limited</strong> (NZBN: <code>9429041774168</code>) has served Auckland for 25+ years. Check our ${linkTo("PSPLA &amp; Compliance section &rarr;", "about", "pspla")} on the About Us page.`;
    }
    if (/stat|burglar|break|fact|tip|safe|checklist/.test(q)) {
      return `<strong>NZ Security Fact:</strong> A burglary occurs roughly every <strong>9 minutes</strong> in New Zealand (~61,000+ per year), and around <strong>75%</strong> happen during daylight hours. Try our ${linkTo("6-point Security Checklist &rarr;", "about", "checklist")}.`;
    }
    if (/book|appoint|quote|call|phone|contact|address|hour|where|tamaki|ormiston|crm/.test(q)) {
      return `Reach us directly:<br>&bull; Freephone: <a href="tel:0800420420">0800 420 420</a><br>&bull; Mobile: <a href="tel:021946115">021 946 115</a><br>&bull; Landline: <a href="tel:092996007">09 299 6007</a><br>&bull; Email: <a href="mailto:info@alarmlock.co.nz">info@alarmlock.co.nz</a><br>Bookings save automatically to the CRM as a <strong>New Job</strong>.<br>${linkTo("Book an Appointment &rarr;", "contact")}`;
    }
    if (/sticker|print|flyer|card/.test(q)) {
      return `Print Suite tools:<br>&bull; <a href="print-a4-max.html">A4 Max Print Station</a><br>&bull; <a href="flyer.html">Promotional Flyer (A4)</a><br>&bull; <a href="battery-stickers.html">Battery Service Stickers</a><br>&bull; <a href="card.html">Digital NFC Calling Card</a>`;
    }
    return `I can help with <strong>Yale 3109 digital locks</strong>, <strong>Lockwood deadbolts</strong>, <strong>DSC/Paradox alarms</strong>, <strong>Provision-ISR/Uniview CCTV</strong>, <strong>car keys &amp; remotes</strong>, <strong>PSPLA info</strong>, or <strong>bookings</strong>! Call us free on <a href="tel:0800420420">0800 420 420</a>.`;
  }

  function openBot() {
    panel.classList.add("open");
    if (!greeted) {
      greeted = true;
      addMsg(`Hi! I&rsquo;m <strong>Locky</strong>, AlarmLock&rsquo;s security assistant. Ask me about lock pricing, alarm/CCTV packages, PSPLA compliance, or booking an Auckland technician.`, "bot");
    }
    input.focus();
  }

  fab.addEventListener("click", () => {
    if (panel.classList.contains("open")) panel.classList.remove("open");
    else openBot();
  });
  document.getElementById("lockyClose").addEventListener("click", () => panel.classList.remove("open"));

  document.getElementById("lockyChips").addEventListener("click", (e) => {
    const btn = e.target.closest(".lk-chip");
    if (!btn) return;
    const text = btn.getAttribute("data-q");
    addMsg(escapeText(text), "user");
    setTimeout(() => addMsg(getReply(text), "bot"), 180);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    addMsg(escapeText(val), "user");
    input.value = "";
    setTimeout(() => addMsg(getReply(val), "bot"), 200);
  });
})();
