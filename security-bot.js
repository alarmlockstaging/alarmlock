// Locky — Interactive AlarmLock NZ Security Assistant Chatbot (v19)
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
      <button type="button" id="lockyClose" class="close-btn" aria-label="Close chat">&times;</button>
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
      return `The <strong>Yale 3109 Digital Mortice Door Lock</strong> is our best-seller at <strong>$549.00 NZD</strong> supply only (or <strong>+$220.00</strong> Auckland installation). It stores up to 30 PIN codes and 40 RFID tags, with mechanical key override &amp; 9V backup.<br><a href="products.html?category=digital">View Digital Locks &rarr;</a>`;
    }
    if (/lockwood|deadbolt|001|rekey|master key|cylinder|mechanical/.test(q)) {
      return `We supply and install <strong>Lockwood 001</strong> deadlatches (POA), High-Security Double Cylinder Deadbolts ($115 + $120 install), and Restricted Master Key Euro Cylinders ($145 + $85 install). Rekeying &amp; master key systems are done across Auckland.<br><a href="products.html?category=locks">Browse Mechanical Locks &rarr;</a>`;
    }
    if (/dsc|hs2016|neo|paradox|spectra|magellan|alarm|sensor|jesse|jb electronics/.test(q)) {
      return `For <strong>DSC PowerSeries Neo (HS2016)</strong> and <strong>Paradox Spectra / Magellan</strong> burglar alarms, our Alarms &amp; CCTV division is handled by <strong>Jesse Brillo at JB Electronics</strong>.<br>Call <a href="tel:0274977208">027 4977 208</a> or email <a href="mailto:jbelectronics@outlook.co.nz">jbelectronics@outlook.co.nz</a>.<br><a href="products.html?category=alarms">See Alarm Kits (POA) &rarr;</a>`;
    }
    if (/cctv|camera|provision|uniview|nvr|4k|4mp/.test(q)) {
      return `We offer trade-grade <strong>Provision-ISR 4K UHD</strong> and <strong>Uniview 4MP IP</strong> camera packages (POA) with local NVR storage and smartphone viewing. Contact <strong>Jesse at JB Electronics</strong> on <a href="tel:0274977208">027 4977 208</a> for a tailored site quote.<br><a href="products.html?category=cctv">See CCTV Packages &rarr;</a>`;
    }
    if (/car|auto|transponder|key|remote|garage|battery|cr2032|27a/.test(q)) {
      return `We cut &amp; code <strong>Automotive Transponder Car Keys ($185)</strong>, supply replacement <strong>Garage &amp; Gate Remotes ($68)</strong>, and stock lithium batteries (<strong>$14.50</strong> 2-pack) with free signal testing at our East Tamaki workshop.<br><a href="products.html?category=remotes">View Remotes &amp; Batteries &rarr;</a>`;
    }
    if (/gate|sliding|motor|600kg|automat/.test(q)) {
      return `Our <strong>Automated Sliding Gate Motor Kit (600kg)</strong> is <strong>$890.00 NZD</strong> supply only (or <strong>+$450.00</strong> install) — complete with 2 remotes, safety photocells, and manual override key.<br><a href="products.html?category=gates">See Gate Automation &rarr;</a>`;
    }
    if (/pspla|licen|nzbn|legal|qualif|certif|about/.test(q)) {
      return `<strong>AlarmLock Security Services Limited</strong> (NZBN: <code>9429041774168</code>) has served Auckland for 25+ years. Check our <a href="about.html#pspla">PSPLA &amp; Compliance section</a> on the About page for company credentials and our interactive property security checklist.`;
    }
    if (/stat|burglar|break|fact|tip|safe|checklist/.test(q)) {
      return `<strong>NZ Security Fact:</strong> A burglary occurs roughly every <strong>9 minutes</strong> in New Zealand (~61,000+ per year), and around <strong>75%</strong> happen during daylight hours. Run through our <a href="about.html#checklist">6-point Security Checklist</a> to check weak spots.`;
    }
    if (/book|appoint|quote|call|phone|contact|address|hour|where|tamaki|ormiston/.test(q)) {
      return `You can reach us directly:<br>&bull; Freephone: <a href="tel:0800420420">0800 420 420</a><br>&bull; Mobile: <a href="tel:021946115">021 946 115</a><br>&bull; Landline: <a href="tel:092996007">09 299 6007</a><br>&bull; Email: <a href="mailto:info@alarmlock.co.nz">info@alarmlock.co.nz</a><br>Workshop: <strong>Unit 3, 19 Ormiston Rd, East Tamaki</strong> (Mon&ndash;Fri by appointment).<br><a href="contact.html">Book Online &rarr;</a>`;
    }
    if (/sticker|print|flyer|card/.test(q)) {
      return `Looking for our print station? Open <a href="print-a4-max.html">A4 Max Print Station</a>, <a href="flyer.html">Promotional Flyer</a>, or <a href="battery-stickers.html">Battery Service Stickers</a>.`;
    }
    return `I can help with <strong>Yale 3109 digital locks</strong>, <strong>Lockwood deadbolts</strong>, <strong>DSC/Paradox alarms</strong>, <strong>Provision-ISR/Uniview CCTV</strong>, <strong>car keys &amp; remotes</strong>, <strong>PSPLA info</strong>, or <strong>bookings</strong>! Or call us free on <a href="tel:0800420420">0800 420 420</a>.`;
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
