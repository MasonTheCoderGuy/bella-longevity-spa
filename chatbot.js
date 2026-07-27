/* ============================================================
   Bella Longevity Spa — on-page assistant "Bella"
   Self-contained. No server, no API, no monthly cost.
   Answers FAQs + routes to Momence booking links.
   ============================================================ */
(function () {
  "use strict";

  /* ---- shared links ---- */
  var BOOK = "https://momence.com/u/bella-longevity-spa-1roLYO";
  var TOUR = "https://api.leadconnectorhq.com/widget/bookings/bella-tour";
  var TEL  = "tel:+17604214757";
  var MAIL = "mailto:info@bellalongevityspa.com";
  var MAP  = "https://maps.google.com/?q=1763+Oceanside+Blvd+Suite+B+Oceanside+CA+92054";

  function btn(href, label) {
    return '<a class="bb-link" href="' + href + '" target="_blank" rel="noopener">' + label + '</a>';
  }

  /* ---- knowledge base: each intent scored by keyword hits ---- */
  var KB = [
    {
      id: "book",
      kw: ["book", "booking", "appointment", "appt", "schedule", "reserve", "sign up", "signup", "come in", "session today", "availability", "available", "slot"],
      answer:
        "Happy to help you book! You can reserve any service through our booking page — pick your service, day, and time there:<br>" +
        btn(BOOK, "Book a Session") +
        "<br>Prefer to see the space first? You can " + btn(TOUR, "Schedule a Free Tour") + " Or just call us at <a href='" + TEL + "'>760.421.4757</a>.",
      chips: ["Session prices", "Memberships", "Hours & location"]
    },
    {
      id: "hours",
      kw: ["hour", "hours", "open", "close", "closing", "opening", "today", "time", "when are you", "what time", "sunday", "saturday", "weekend"],
      answer:
        "Here are our hours:<br>" +
        "&bull; <b>Mon – Fri:</b> 7am – 7pm<br>" +
        "&bull; <b>Saturday:</b> 9am – 3pm<br>" +
        "&bull; <b>Sunday:</b> Closed",
      chips: ["Where are you located?", "Book a session"]
    },
    {
      id: "location",
      kw: ["where", "location", "located", "address", "directions", "find you", "parking", "map", "city", "oceanside", "get there"],
      answer:
        "We're in Oceanside, North County San Diego:<br>" +
        "<b>1763 Oceanside Blvd, Suite B<br>Oceanside, CA 92054</b><br>" +
        btn(MAP, "Get Directions"),
      chips: ["Hours", "Book a session"]
    },
    {
      id: "contact",
      kw: ["phone", "call", "number", "contact", "email", "reach", "talk to", "speak", "human", "someone"],
      answer:
        "You can reach the Bella team directly:<br>" +
        "&bull; <b>Phone:</b> <a href='" + TEL + "'>760.421.4757</a><br>" +
        "&bull; <b>Email:</b> <a href='" + MAIL + "'>info@bellalongevityspa.com</a><br>" +
        "We're glad to answer anything I can't!",
      chips: ["Hours", "Book a session"]
    },
    {
      id: "memberships",
      kw: ["member", "membership", "memberships", "monthly", "unlimited", "plan", "plans", "subscribe", "subscription", "classic", "stella", "beso", "gold", "tier"],
      answer:
        "We offer three monthly memberships — all with unlimited access to our core recovery services:<br><br>" +
        "&bull; <b>Bella Classic — $129/mo</b> ($1,290/yr)<br>Unlimited cold plunge, infrared sauna, compression &amp; red light. " + btn("https://momence.com/m/392628", "Start Classic") + "<br><br>" +
        "&bull; <b>Stella Bella — $189/mo</b> ($1,890/yr) &middot; <i>most popular</i><br>All Classic + 4 monthly credits + 45-min Float &amp; HBOT sessions. " + btn("https://momence.com/m/392645", "Start Stella") + "<br><br>" +
        "&bull; <b>Bella Beso Gold — $249/mo</b> ($2,490/yr)<br>All Stella + 8 monthly credits + priority scheduling + full modality access. " + btn("https://momence.com/m/618427", "Start Gold"),
      chips: ["Single session prices", "What services do you have?"]
    },
    {
      id: "packs",
      kw: ["price", "prices", "pricing", "cost", "how much", "rate", "rates", "fee", "single", "drop in", "drop-in", "pack", "packs", "package", "session", "per session", "expensive", "cheap", "afford"],
      answer:
        "You don't need a membership — you can drop in with a single session or a pack:<br><br>" +
        "&bull; <b>1-Session Recovery Circuit — $40</b> " + btn("https://momence.com/m/565732", "Book") + "<br>" +
        "&bull; <b>1-Session HBOT / Float (45 min) — $80</b> " + btn("https://momence.com/m/565854", "Book") + "<br>" +
        "&bull; <b>5-Session Pack (all services) — $170</b> <i>save $50</i> " + btn("https://momence.com/m/547360", "Book") + "<br>" +
        "&bull; <b>10-Session Pack (all services) — $300</b> <i>save $120</i> " + btn("https://momence.com/m/565733", "Book") + "<br>" +
        "&bull; <b>5-Session HBOT / Float — $350</b> " + btn("https://momence.com/m/565856", "Book") + "<br>" +
        "&bull; <b>10-Session HBOT / Float — $600</b> " + btn("https://momence.com/m/565858", "Book"),
      chips: ["Memberships", "What services do you have?"]
    },
    {
      id: "services",
      kw: ["service", "services", "offer", "modalities", "modality", "therapies", "therapy", "treatment", "treatments", "what do you", "options", "menu"],
      answer:
        "We bring together the full recovery toolkit under one roof:<br><br>" +
        "&bull; <b>Cold Plunge</b> — metabolism &amp; inflammation<br>" +
        "&bull; <b>Infrared Sauna</b> — deep detox &amp; relaxation<br>" +
        "&bull; <b>Float Spa</b> — 45-min sensory reset<br>" +
        "&bull; <b>Hyperbaric Oxygen (HBOT)</b> — accelerated healing<br>" +
        "&bull; <b>Compression Therapy</b> — circulation &amp; recovery<br>" +
        "&bull; <b>Red Light Therapy</b> — cellular renewal<br>" +
        "&bull; <b>PEMF</b> — cellular recharge<br>" +
        "&bull; <b>BioMat &amp; BrainTap</b> — grounding &amp; mental reset<br><br>" +
        "Want details on any one of these? Just ask!",
      chips: ["Cold plunge", "Infrared sauna", "HBOT", "Prices"]
    },
    {
      id: "coldplunge",
      kw: ["cold plunge", "plunge", "cold water", "ice bath", "cold therapy", "cryo"],
      answer:
        "<b>Cold Plunge Therapy</b> — controlled cold-water immersion to boost metabolism, reduce inflammation, and sharpen mental clarity. A quick, invigorating reset that pairs beautifully with the sauna. It's part of our core services (included in every membership).",
      chips: ["Book a session", "Infrared sauna", "Memberships"]
    },
    {
      id: "sauna",
      kw: ["sauna", "infrared", "heat", "sweat", "detox"],
      answer:
        "<b>Infrared Sauna</b> — far-infrared heat for deep-tissue warming, detoxification, and restorative relaxation. Gentler than a traditional sauna and deeply calming. Included in every membership.",
      chips: ["Book a session", "Cold plunge", "Memberships"]
    },
    {
      id: "float",
      kw: ["float", "floating", "sensory", "deprivation", "tank", "pod", "epsom"],
      answer:
        "<b>Float Spa</b> — 45 minutes weightless in warm, mineral-rich water for a full nervous-system reset, stress relief, and profound relaxation. It's one of our premium services (a single session is $80, or included as a credit in the Stella &amp; Gold memberships).",
      chips: ["Book a session", "Memberships", "Prices"]
    },
    {
      id: "hbot",
      kw: ["hbot", "hyperbaric", "oxygen", "chamber", "o2"],
      answer:
        "<b>Hyperbaric Oxygen (HBOT)</b> — pressurized oxygen therapy to accelerate healing, reduce inflammation, and support performance and recovery. A premium service ($80 per 45-min session, or included as credits in the Stella &amp; Gold memberships).",
      chips: ["Book a session", "Memberships", "Prices"]
    },
    {
      id: "compression",
      kw: ["compression", "normatec", "boots", "legs", "circulation", "lymph"],
      answer:
        "<b>Compression Therapy</b> — pneumatic compression to enhance circulation, flush fatigue, and speed up muscle recovery. Great after training. Included in every membership.",
      chips: ["Book a session", "What services do you have?"]
    },
    {
      id: "redlight",
      kw: ["red light", "redlight", "near infrared", "led", "photobiomodulation", "skin"],
      answer:
        "<b>Red Light Therapy</b> — red and near-infrared wavelengths that support skin health, recovery, and mitochondrial function. Included in every membership.",
      chips: ["Book a session", "What services do you have?"]
    },
    {
      id: "pemf",
      kw: ["pemf", "electromagnetic", "recharge"],
      answer:
        "<b>PEMF Therapy</b> — pulsed electromagnetic fields that stimulate cellular function and support whole-body recovery. A gentle, restorative modality.",
      chips: ["Book a session", "What services do you have?"]
    },
    {
      id: "biomat",
      kw: ["biomat", "bio mat", "amethyst", "crystal", "grounding", "braintap", "brain tap"],
      answer:
        "<b>BioMat &amp; BrainTap</b> — the BioMat uses amethyst &amp; tourmaline infrared for deep warmth and grounding; BrainTap guides your mind into a calm, focused reset. Both are perfect for winding down.",
      chips: ["Book a session", "What services do you have?"]
    },
    {
      id: "firsttime",
      kw: ["first time", "first-time", "new", "never been", "what to expect", "what to bring", "wear", "swimsuit", "bring", "prepare", "prep", "beginner", "nervous", "how does it work"],
      answer:
        "Welcome — first visits are easy! A few tips:<br>" +
        "&bull; Arrive about 10 minutes early so we can get you settled.<br>" +
        "&bull; Bring swimwear for cold plunge, sauna, and float.<br>" +
        "&bull; Hydrate before and after your session.<br>" +
        "Not sure where to start? A tour is a great first step: " + btn(TOUR, "Schedule a Free Tour") + " — or call us and we'll build a routine around your goals.",
      chips: ["Book a session", "What services do you have?", "Hours & location"]
    },
    {
      id: "tour",
      kw: ["tour", "visit", "see the space", "look around", "walk through", "walkthrough", "check it out", "in person"],
      answer:
        "We'd love to show you around! Tours are free and only take a few minutes:<br>" +
        btn(TOUR, "Schedule a Free Tour") +
        "<br>Or drop by during hours — we're at 1763 Oceanside Blvd, Suite B.",
      chips: ["Hours", "Book a session"]
    },
    {
      id: "gift",
      kw: ["gift", "gift card", "giftcard", "present", "voucher", "certificate"],
      answer:
        "Gift cards make a wonderful gift! The easiest way to sort one out is a quick call to the team at <a href='" + TEL + "'>760.421.4757</a> or <a href='" + MAIL + "'>info@bellalongevityspa.com</a> — they'll take care of you.",
      chips: ["What services do you have?", "Memberships"]
    },
    {
      id: "cancel",
      kw: ["cancel", "cancellation", "reschedule", "refund", "policy", "policies", "late", "miss", "no show", "no-show"],
      answer:
        "For anything about rescheduling, cancellations, or account changes, the team can help you fastest — give us a call at <a href='" + TEL + "'>760.421.4757</a> or email <a href='" + MAIL + "'>info@bellalongevityspa.com</a>.",
      chips: ["Hours", "Book a session"]
    },
    {
      id: "safety",
      kw: ["safe", "safety", "pregnant", "pregnancy", "heart", "condition", "medical", "doctor", "blood pressure", "contraindication", "injury", "surgery", "medication"],
      answer:
        "Great question — some therapies (like HBOT, cold plunge, and sauna) aren't right for everyone. If you're pregnant, have a heart condition, or any medical concerns, please check with your doctor first and let our team know so we can guide you safely. Call us anytime at <a href='" + TEL + "'>760.421.4757</a>.",
      chips: ["What services do you have?", "Book a session"]
    }
  ];

  /* ---- quick-reply shortcuts → route to an intent id ---- */
  var CHIP_ROUTE = {
    "book a session": "book",
    "session prices": "packs",
    "single session prices": "packs",
    "prices": "packs",
    "memberships": "memberships",
    "hours": "hours",
    "hours & location": "hours",
    "where are you located?": "location",
    "hours & location ": "hours",
    "what services do you have?": "services",
    "cold plunge": "coldplunge",
    "infrared sauna": "sauna",
    "hbot": "hbot"
  };

  function normalize(s) { return (s || "").toLowerCase().replace(/[^a-z0-9\s\-]/g, " ").replace(/\s+/g, " ").trim(); }

  function match(text) {
    var q = normalize(text);
    var routed = CHIP_ROUTE[q];
    if (routed) { for (var i = 0; i < KB.length; i++) if (KB[i].id === routed) return KB[i]; }
    var best = null, bestScore = 0;
    for (var k = 0; k < KB.length; k++) {
      var score = 0, item = KB[k];
      for (var j = 0; j < item.kw.length; j++) {
        var term = item.kw[j];
        if (q.indexOf(term) !== -1) score += term.indexOf(" ") !== -1 ? 3 : 2; // phrases weigh more
      }
      if (score > bestScore) { bestScore = score; best = item; }
    }
    return bestScore > 0 ? best : null;
  }

  var GREETING =
    "Hi, I'm Bella 👋 your recovery concierge. I can help with services, pricing, memberships, hours, or booking your first session. What can I help you find?";
  var GREET_CHIPS = ["Book a session", "What services do you have?", "Memberships", "Hours & location"];
  var FALLBACK =
    "I'm not totally sure on that one — but the Bella team is! Give us a call at <a href='" + TEL + "'>760.421.4757</a> or " +
    btn(BOOK, "Book a Session") + " Meanwhile, I can help with any of these:";

  /* ---- styles ---- */
  var css =
    "#bb-fab{position:fixed;right:22px;bottom:22px;z-index:9998;width:62px;height:62px;border:none;border-radius:50%;cursor:pointer;background:linear-gradient(135deg,#D9B463,#C69739);box-shadow:0 10px 30px rgba(198,151,57,.4);display:flex;align-items:center;justify-content:center;transition:transform .25s ease,box-shadow .25s ease}" +
    "#bb-fab:hover{transform:translateY(-2px) scale(1.04);box-shadow:0 14px 36px rgba(198,151,57,.5)}" +
    "#bb-fab svg{width:28px;height:28px;stroke:#fff}" +
    "#bb-fab .bb-dot{position:absolute;top:-3px;right:-3px;width:18px;height:18px;border-radius:50%;background:#221F1C;color:#fff;font:600 11px/18px 'DM Sans',sans-serif;text-align:center}" +
    "#bb-panel{position:fixed;right:22px;bottom:96px;z-index:9999;width:380px;max-width:calc(100vw - 32px);height:560px;max-height:calc(100vh - 130px);background:#FAF8F5;border-radius:20px;box-shadow:0 24px 70px rgba(34,31,28,.28);display:flex;flex-direction:column;overflow:hidden;opacity:0;transform:translateY(14px) scale(.98);pointer-events:none;transition:opacity .28s ease,transform .28s ease;font-family:'DM Sans',-apple-system,system-ui,sans-serif}" +
    "#bb-panel.bb-open{opacity:1;transform:none;pointer-events:auto}" +
    ".bb-head{background:linear-gradient(135deg,#2b2723,#221F1C);color:#FAF8F5;padding:18px 20px;display:flex;align-items:center;gap:12px}" +
    ".bb-head .bb-av{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#D9B463,#C69739);display:flex;align-items:center;justify-content:center;font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:600;color:#fff;flex:0 0 auto}" +
    ".bb-head h4{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:1.25rem;line-height:1.1;letter-spacing:.01em}" +
    ".bb-head p{font-size:.72rem;letter-spacing:.04em;color:rgba(250,248,245,.6);margin-top:2px}" +
    ".bb-head .bb-status{display:inline-block;width:7px;height:7px;border-radius:50%;background:#7bbf7b;margin-right:5px;vertical-align:middle}" +
    ".bb-x{margin-left:auto;background:none;border:none;color:rgba(250,248,245,.7);cursor:pointer;font-size:22px;line-height:1;padding:4px}" +
    ".bb-x:hover{color:#fff}" +
    ".bb-body{flex:1;overflow-y:auto;padding:18px 16px 8px;display:flex;flex-direction:column;gap:12px;scroll-behavior:smooth}" +
    ".bb-msg{max-width:85%;font-size:.9rem;line-height:1.5;padding:11px 14px;border-radius:16px;word-wrap:break-word}" +
    ".bb-msg a{color:#221F1C;text-decoration:underline}" +
    ".bb-bot{align-self:flex-start;background:#fff;color:#221F1C;border:1px solid rgba(34,31,28,.08);border-bottom-left-radius:5px;box-shadow:0 2px 8px rgba(34,31,28,.04)}" +
    ".bb-user{align-self:flex-end;background:linear-gradient(135deg,#D9B463,#C69739);color:#fff;border-bottom-right-radius:5px}" +
    ".bb-user a{color:#fff}" +
    ".bb-link{display:inline-block;margin:6px 6px 2px 0;padding:7px 13px;background:#221F1C;color:#FAF8F5 !important;border-radius:999px;font-size:.78rem;font-weight:500;letter-spacing:.02em;text-decoration:none !important}" +
    ".bb-link:hover{background:#3a352f}" +
    ".bb-chips{display:flex;flex-wrap:wrap;gap:7px;padding:2px 16px 14px}" +
    ".bb-chip{background:#fff;border:1px solid rgba(198,151,57,.5);color:#7a5e1f;border-radius:999px;padding:8px 13px;font:500 .8rem/1 'DM Sans',sans-serif;cursor:pointer;transition:.2s}" +
    ".bb-chip:hover{background:#C69739;color:#fff;border-color:#C69739}" +
    ".bb-typing{align-self:flex-start;background:#fff;border:1px solid rgba(34,31,28,.08);border-radius:16px;border-bottom-left-radius:5px;padding:13px 16px;display:flex;gap:4px}" +
    ".bb-typing span{width:7px;height:7px;border-radius:50%;background:#C69739;opacity:.4;animation:bbblink 1.2s infinite}" +
    ".bb-typing span:nth-child(2){animation-delay:.2s}.bb-typing span:nth-child(3){animation-delay:.4s}" +
    "@keyframes bbblink{0%,60%,100%{opacity:.3;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}" +
    ".bb-foot{border-top:1px solid rgba(34,31,28,.1);padding:10px 12px;display:flex;gap:8px;align-items:center;background:#FAF8F5}" +
    ".bb-foot input{flex:1;border:1px solid rgba(34,31,28,.15);background:#fff;border-radius:999px;padding:11px 15px;font:400 .88rem 'DM Sans',sans-serif;color:#221F1C;outline:none}" +
    ".bb-foot input:focus{border-color:#C69739}" +
    ".bb-send{flex:0 0 auto;width:40px;height:40px;border:none;border-radius:50%;background:linear-gradient(135deg,#D9B463,#C69739);cursor:pointer;display:flex;align-items:center;justify-content:center}" +
    ".bb-send svg{width:18px;height:18px;stroke:#fff}" +
    ".bb-cred{text-align:center;font-size:.62rem;letter-spacing:.06em;color:rgba(34,31,28,.35);padding:0 0 8px}" +
    "@media(max-width:480px){#bb-panel{right:8px;left:8px;width:auto;bottom:88px;height:calc(100vh - 120px)}#bb-fab{right:16px;bottom:16px}}";

  /* ---- build DOM ---- */
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var fab = el(
    '<button id="bb-fab" aria-label="Chat with Bella">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>' +
    '<span class="bb-dot">1</span></button>'
  );

  var panel = el(
    '<div id="bb-panel" role="dialog" aria-label="Bella assistant">' +
      '<div class="bb-head">' +
        '<span class="bb-av">B</span>' +
        '<div><h4>Bella</h4><p><span class="bb-status"></span>Recovery Concierge</p></div>' +
        '<button class="bb-x" aria-label="Close">&times;</button>' +
      '</div>' +
      '<div class="bb-body" id="bb-body"></div>' +
      '<div class="bb-chips" id="bb-chips"></div>' +
      '<div class="bb-foot">' +
        '<input id="bb-input" type="text" placeholder="Ask about services, pricing, hours…" autocomplete="off" />' +
        '<button class="bb-send" id="bb-send" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></button>' +
      '</div>' +
      '<div class="bb-cred">Bella Longevity Spa</div>' +
    '</div>'
  );

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  var body = panel.querySelector("#bb-body");
  var chipsWrap = panel.querySelector("#bb-chips");
  var input = panel.querySelector("#bb-input");
  var started = false;

  function scroll() { body.scrollTop = body.scrollHeight; }

  function addMsg(html, who) {
    var m = document.createElement("div");
    m.className = "bb-msg " + (who === "user" ? "bb-user" : "bb-bot");
    m.innerHTML = html;
    body.appendChild(m);
    scroll();
  }

  function showChips(list) {
    chipsWrap.innerHTML = "";
    (list || []).forEach(function (label) {
      var c = document.createElement("button");
      c.className = "bb-chip";
      c.textContent = label;
      c.addEventListener("click", function () { send(label); });
      chipsWrap.appendChild(c);
    });
  }

  function typing(cb) {
    var t = el('<div class="bb-typing"><span></span><span></span><span></span></div>');
    body.appendChild(t);
    scroll();
    var delay = 480 + Math.min(900, 12 * (body.textContent.length % 40));
    setTimeout(function () { t.remove(); cb(); }, delay);
  }

  function botRespond(text) {
    var hit = match(text);
    typing(function () {
      if (hit) {
        addMsg(hit.answer, "bot");
        showChips(hit.chips && hit.chips.length ? hit.chips : GREET_CHIPS);
      } else {
        addMsg(FALLBACK, "bot");
        showChips(GREET_CHIPS);
      }
    });
  }

  function send(text) {
    text = (text || input.value || "").trim();
    if (!text) return;
    addMsg(text.replace(/</g, "&lt;"), "user");
    input.value = "";
    chipsWrap.innerHTML = "";
    botRespond(text);
  }

  function start() {
    if (started) return;
    started = true;
    typing(function () {
      addMsg(GREETING, "bot");
      showChips(GREET_CHIPS);
    });
  }

  function open() {
    panel.classList.add("bb-open");
    var dot = fab.querySelector(".bb-dot"); if (dot) dot.style.display = "none";
    start();
    setTimeout(function () { input.focus(); }, 300);
  }
  function close() { panel.classList.remove("bb-open"); }

  fab.addEventListener("click", function () {
    panel.classList.contains("bb-open") ? close() : open();
  });
  panel.querySelector(".bb-x").addEventListener("click", close);
  panel.querySelector("#bb-send").addEventListener("click", function () { send(); });
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") send(); });
})();
