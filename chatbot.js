/* ============================================================
   Bella Longevity Spa — on-page assistant "Bella"
   Self-contained. No server, no API, no monthly cost.
   Answers FAQs, explains every modality, and RECOMMENDS
   modalities based on the visitor's situation (knee pain,
   poor sleep, stress, concussion, sore legs, etc.).
   Knowledge distilled from KNOWLEDGE_BASE.md — keep the two
   in sync. Wellness info only, never medical advice.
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

  /* reusable snippets */
  var BOOKBTN = btn(BOOK, "Book a Session");
  var TEAM = "the Bella team can help — call <a href='" + TEL + "'>760.421.4757</a> or " + BOOKBTN;
  // Standard "check with your doctor" line for anything health-related.
  var DOC =
    "<br><br><i>Bella isn't a medical facility, so this is general wellness info, not medical advice — " +
    "for any injury, health condition, medication, or if you're pregnant, please check with your doctor first. " +
    "Want the Bella team to help you pick a gentle starting session?</i>";

  /* ---- knowledge base ----
     Each intent is scored by keyword/phrase overlap against the
     visitor's message. Multi-word phrases weigh most; single
     words are stem-matched so plurals & variants still land.
     `boost` nudges recommendation/safety intents ahead of generic
     info when scores are close. ------------------------------- */
  var KB = [

    /* ============ OPERATIONS / FAQ ============ */
    {
      id: "book",
      kw: ["book", "booking", "appointment", "appt", "schedule", "reserve", "sign up", "signup", "come in", "session today", "availability", "available", "slot", "get started", "start today"],
      answer:
        "Happy to help you book! Pick your service, day, and time on our booking page:<br>" + BOOKBTN +
        "<br>Prefer to see the space first? You can " + btn(TOUR, "Schedule a Free Tour") +
        " Or call us at <a href='" + TEL + "'>760.421.4757</a>.",
      chips: ["Session prices", "Memberships", "Help me pick a service"]
    },
    {
      id: "hours",
      kw: ["hour", "hours", "open", "close", "closing", "opening", "today", "time", "when are you", "what time", "sunday", "saturday", "weekend"],
      answer:
        "Here are our hours:<br>&bull; <b>Mon – Fri:</b> 7am – 7pm<br>&bull; <b>Saturday:</b> 9am – 3pm<br>&bull; <b>Sunday:</b> Closed",
      chips: ["Where are you located?", "Book a session"]
    },
    {
      id: "location",
      kw: ["where", "location", "located", "address", "directions", "find you", "parking", "map", "city", "oceanside", "get there", "near me"],
      answer:
        "We're in Oceanside, North County San Diego:<br><b>1763 Oceanside Blvd, Suite B<br>Oceanside, CA 92054</b><br>" + btn(MAP, "Get Directions"),
      chips: ["Hours", "Book a session"]
    },
    {
      id: "contact",
      kw: ["phone", "call", "number", "contact", "email", "reach", "talk to", "talk to the team", "speak", "human", "someone", "team", "staff"],
      answer:
        "You can reach the Bella team directly:<br>&bull; <b>Phone:</b> <a href='" + TEL + "'>760.421.4757</a><br>" +
        "&bull; <b>Email:</b> <a href='" + MAIL + "'>info@bellalongevityspa.com</a><br>We're glad to answer anything I can't!",
      chips: ["Hours", "Book a session"]
    },
    {
      id: "memberships",
      kw: ["member", "membership", "memberships", "monthly", "unlimited", "plan", "plans", "subscribe", "subscription", "classic", "stella", "beso", "gold", "tier", "join"],
      answer:
        "We offer three monthly memberships — all with unlimited access to our core recovery services:<br><br>" +
        "&bull; <b>Bella Classic — $129/mo</b> ($1,290/yr)<br>Unlimited cold plunge, infrared sauna, compression &amp; red light. " + btn("https://momence.com/m/392628", "Start Classic") + "<br><br>" +
        "&bull; <b>Stella Bella — $189/mo</b> ($1,890/yr) &middot; <i>most popular</i><br>All Classic + 4 monthly credits + 45-min Float &amp; HBOT sessions. " + btn("https://momence.com/m/392645", "Start Stella") + "<br><br>" +
        "&bull; <b>Bella Beso Gold — $249/mo</b> ($2,490/yr)<br>All Stella + 8 monthly credits + priority scheduling + full modality access. " + btn("https://momence.com/m/618427", "Start Gold"),
      chips: ["Single session prices", "What services do you have?"]
    },
    {
      id: "packs",
      kw: ["price", "prices", "pricing", "cost", "how much", "rate", "rates", "fee", "single", "drop in", "drop-in", "pack", "packs", "package", "per session", "expensive", "cheap", "afford"],
      answer:
        "You don't need a membership — drop in with a single session or a pack:<br><br>" +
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
      kw: ["service", "services", "offer", "modalities", "modality", "therapies", "therapy", "treatment", "treatments", "what do you", "options", "menu", "everything"],
      answer:
        "We bring the full recovery toolkit under one roof:<br><br>" +
        "&bull; <b>Cold Plunge</b> — metabolism &amp; inflammation<br>" +
        "&bull; <b>Infrared Sauna</b> — deep detox &amp; relaxation<br>" +
        "&bull; <b>Contrast Therapy</b> — sauna + plunge recovery combo<br>" +
        "&bull; <b>Float Spa</b> — 45-min sensory reset<br>" +
        "&bull; <b>Hyperbaric Oxygen (HBOT)</b> — recovery &amp; clarity<br>" +
        "&bull; <b>Compression Therapy</b> — circulation &amp; tired legs<br>" +
        "&bull; <b>Red Light Therapy</b> — skin &amp; cellular renewal<br>" +
        "&bull; <b>PEMF</b> — cellular recharge<br>" +
        "&bull; <b>BioMat &amp; BrainTap</b> — grounding &amp; mental reset<br><br>" +
        "Tell me what's going on with you and I'll suggest where to start — or ask about any one of these!",
      chips: ["Help me pick a service", "Cold plunge", "Infrared sauna", "Prices"]
    },
    {
      id: "firsttime",
      kw: ["first time", "first-time", "new", "never been", "what to expect", "what to bring", "wear", "swimsuit", "bring", "prepare", "prep", "beginner", "nervous", "how does it work"],
      answer:
        "Welcome — first visits are easy! A few tips:<br>&bull; Arrive about 10 minutes early so we can get you settled.<br>" +
        "&bull; Bring swimwear for cold plunge, sauna, and float.<br>&bull; Hydrate before and after.<br>" +
        "Not sure where to start? A tour is a great first step: " + btn(TOUR, "Schedule a Free Tour") + " — or tell me your goals and I'll suggest a routine.",
      chips: ["Help me pick a service", "Book a session", "Hours & location"]
    },
    {
      id: "tour",
      kw: ["tour", "visit", "see the space", "look around", "walk through", "walkthrough", "check it out", "in person"],
      answer:
        "We'd love to show you around! Tours are free and quick:<br>" + btn(TOUR, "Schedule a Free Tour") +
        "<br>Or drop by during hours — 1763 Oceanside Blvd, Suite B.",
      chips: ["Hours", "Book a session"]
    },
    {
      id: "gift",
      kw: ["gift", "gift card", "giftcard", "present", "voucher", "certificate"],
      answer:
        "Gift cards make a wonderful gift! Easiest way is a quick call to the team at <a href='" + TEL + "'>760.421.4757</a> or <a href='" + MAIL + "'>info@bellalongevityspa.com</a> — they'll take care of you.",
      chips: ["What services do you have?", "Memberships"]
    },
    {
      id: "cancel",
      kw: ["cancel", "cancellation", "reschedule", "refund", "policy", "policies", "late", "miss", "no show", "no-show"],
      answer:
        "For rescheduling, cancellations, or account changes, the team can help fastest — call <a href='" + TEL + "'>760.421.4757</a> or email <a href='" + MAIL + "'>info@bellalongevityspa.com</a>.",
      chips: ["Hours", "Book a session"]
    },

    /* ============ MODALITY DEEP DIVES ============ */
    {
      id: "coldplunge",
      kw: ["cold plunge", "plunge", "cold water", "ice bath", "cold therapy", "cold immersion"],
      answer:
        "<b>Cold Plunge</b> — a 2–5 min dip in ~50–59°F water. Many people use it to ease post-workout soreness, boost circulation, and get a big lift in alertness, energy, and mood (that cold-water rush). Regular dips also help build stress resilience.<br><br>" +
        "<i>Good to know:</i> it's stimulating, so it's great earlier in the day. If your goal is building muscle, leave a few hours between heavy lifting and the plunge. Not right for everyone — see our safety note if you have heart concerns, Raynaud's, or are pregnant. Included in every membership.",
      chips: ["Contrast therapy", "Infrared sauna", "Is it safe for me?", "Book a session"]
    },
    {
      id: "sauna",
      kw: ["sauna", "infrared", "heat", "sweat", "detox", "infrared sauna", "hot"],
      answer:
        "<b>Infrared Sauna</b> — gentle radiant heat that warms you from the inside at a more comfortable temperature than a traditional sauna. People use it for deep relaxation, easing chronic pain and stiff joints, supporting circulation and cardiovascular wellness, and better sleep (an evening session helps you wind down).<br><br>" +
        "<i>Honest note:</i> it feels wonderfully cleansing, but sweating doesn't meaningfully \"flush toxins\" — your liver and kidneys do that. Hydrate before and after. Included in every membership.",
      chips: ["Cold plunge", "Contrast therapy", "Book a session"]
    },
    {
      id: "contrast",
      kw: ["contrast", "contrast therapy", "hot and cold", "hot cold", "sauna and plunge", "sauna plunge"],
      answer:
        "<b>Contrast Therapy</b> — alternating infrared sauna and cold plunge (a few rounds). The heat-then-cold cycle acts like a pump for your circulation and is a favorite for post-workout recovery and a full-body reset.<br><br>" +
        "<i>Tip:</i> end on <b>cold</b> for an energized finish, or end on <b>warm</b> to wind down for sleep. It asks a bit more of your heart than either alone, so check the safety note if you have cardiovascular concerns.",
      chips: ["Cold plunge", "Infrared sauna", "Recovery after workouts", "Book a session"]
    },
    {
      id: "float",
      kw: ["float", "floating", "sensory", "deprivation", "tank", "pod", "epsom", "float spa", "float tank"],
      answer:
        "<b>Float Spa</b> — 45 minutes weightless in warm, Epsom-salt water in a quiet, dark pod. With almost nothing to process, your nervous system deeply downshifts. It's our strongest reset for stress, anxiety, a racing mind, overstimulation, and winding down for sleep — and it's lovely for tense, sore muscles too.<br><br>" +
        "A premium service ($80 per session, or included as a credit in the Stella &amp; Gold memberships). The pod stays unlocked and you're always in control.",
      chips: ["Stress & anxiety", "Trouble sleeping", "Memberships", "Book a session"]
    },
    {
      id: "hbot",
      kw: ["hbot", "hyperbaric", "oxygen", "chamber", "o2", "hyperbaric oxygen"],
      answer:
        "<b>Hyperbaric Oxygen (HBOT)</b> — you relax in a pressurized chamber that helps your body take in more oxygen. People use it to support recovery, reduce that \"foggy\" feeling, and aid healing after hard training or illness.<br><br>" +
        "<i>Honest note:</i> ours is a gentle <b>mild chamber (~1.3 ATA)</b> for wellness and recovery — it's not the higher-pressure medical setup used in hospitals, so we frame it as recovery support and an area of active research, not a treatment for medical conditions. A premium service ($80 / 45 min, or credits in Stella &amp; Gold).",
      chips: ["Brain fog", "Recovery after workouts", "Is it safe for me?", "Book a session"]
    },
    {
      id: "compression",
      kw: ["compression", "normatec", "boots", "legs", "leg", "circulation", "lymph", "lymphatic", "compression therapy"],
      answer:
        "<b>Compression Therapy</b> — you relax in inflatable boots that squeeze in a wave up the legs, \"milking\" blood and fluid back toward the heart. Great for sore, heavy, or tired legs after training, a long run, or a long day on your feet — and for supporting circulation and lymphatic flow. Included in every membership.<br><br>" +
        "<i>Note:</i> if you have a blood-clot history or new one-sided leg swelling, please check the safety note first.",
      chips: ["Sore legs", "Swollen or heavy legs", "Book a session"]
    },
    {
      id: "redlight",
      kw: ["red light", "redlight", "near infrared", "led", "photobiomodulation", "skin", "light therapy", "collagen"],
      answer:
        "<b>Red Light Therapy</b> — red and near-infrared light that fuels your cells' energy centers. It's the best-evidenced modality for skin (collagen, tone, fine lines) and is also used for muscle recovery, achy joints and tendons, and general cellular renewal. Gentle and one of the most broadly useful things on our menu. Included in every membership.",
      chips: ["Skin & anti-aging", "Joint or muscle pain", "Book a session"]
    },
    {
      id: "pemf",
      kw: ["pemf", "electromagnetic", "recharge", "magnetic"],
      answer:
        "<b>PEMF Therapy</b> — pulsed electromagnetic fields that gently stimulate your cells. People use it for nagging joint pain, recovery support, and relaxation. Its most established use is around bone/joint recovery.<br><br>" +
        "<i>Important:</i> if you have a <b>pacemaker or any implanted electronic device</b>, PEMF isn't for you — check the safety note.",
      chips: ["Joint or muscle pain", "Is it safe for me?", "Book a session"]
    },
    {
      id: "biomat",
      kw: ["biomat", "bio mat", "amethyst", "crystal", "grounding", "mat"],
      answer:
        "<b>BioMat</b> — a warm far-infrared mat you lie on for deep, soothing warmth. Perfect for unwinding and easing tight, achy muscles — like a gentler, lie-down version of the sauna. A great warm-up before compression, float, or a meditation.",
      chips: ["BrainTap", "Relax & unwind", "Book a session"]
    },
    {
      id: "braintap",
      kw: ["braintap", "brain tap", "meditation", "binaural", "light and sound", "guided"],
      answer:
        "<b>BrainTap</b> — a headset of gentle light pulses and guided audio that helps you drop into a calm, meditative state. Many people find it great for stress, switching off a busy mind, winding down for sleep, or a quick mid-day reset — especially if you find silent meditation hard.<br><br>" +
        "<i>Note:</i> because it uses light pulses, it's not suitable if you have a seizure/epilepsy history — check with your doctor first.",
      chips: ["Stress & anxiety", "Trouble sleeping", "Book a session"]
    },

    /* ============ RECOMMENDATIONS BY SITUATION ============ */
    /* --- injuries / pain --- */
    {
      id: "rec_knee", boost: 2,
      kw: ["knee", "knees", "knee pain", "knee hurts", "runner knee", "kneecap"],
      answer:
        "For achy knees, many members start with:<br>&bull; <b>Red Light</b> on the joint (supports the tissue &amp; eases inflammation)<br>&bull; <b>Infrared Sauna or BioMat</b> to loosen stiffness<br>&bull; <b>Compression</b> to boost circulation around the joint<br><br>" +
        "If the knee is <b>freshly injured, hot, or swollen</b>, skip the heat — favor cold + compression and get it looked at." + DOC,
      chips: ["Book a session", "Red light", "Talk to the team"]
    },
    {
      id: "rec_back", boost: 2,
      kw: ["back pain", "back hurts", "lower back", "low back", "back ache", "backache", "sore back", "my back"],
      answer:
        "For back pain, a good starting routine:<br>&bull; <b>Infrared Sauna or BioMat</b> to relax the muscles<br>&bull; <b>Red Light</b> on the area<br>&bull; <b>PEMF</b> for nagging aches<br><br>" +
        "<i>Please see a doctor promptly</i> if there's leg numbness, weakness, or any bladder changes — that's beyond what the spa should handle." + DOC,
      chips: ["Book a session", "Infrared sauna", "Talk to the team"]
    },
    {
      id: "rec_neck", boost: 2,
      kw: ["neck", "shoulder", "shoulders", "neck pain", "shoulder pain", "stiff neck", "tension"],
      answer:
        "For neck &amp; shoulder tension, people reach for:<br>&bull; <b>Infrared Sauna or BioMat</b> (warmth relaxes the muscles)<br>&bull; <b>Red Light</b> on the area<br>&bull; <b>PEMF</b><br>Tension-driven tightness also melts nicely in the <b>Float Spa</b>." + DOC,
      chips: ["Book a session", "Float spa", "Talk to the team"]
    },
    {
      id: "rec_arthritis", boost: 2,
      kw: ["arthritis", "joint stiffness", "stiff joints", "joint pain", "joints", "osteoarthritis", "achy joints", "rheumatoid"],
      answer:
        "For arthritis &amp; stiff joints, a warm-first approach works well:<br>&bull; <b>Infrared Sauna or BioMat</b> (heat is classic for stiffness)<br>&bull; <b>Red Light</b> on the joints<br>&bull; <b>PEMF</b><br><br>" +
        "If a joint is <b>actively hot, swollen, or flaring</b>, ease off the heat and favor gentle red light." + DOC,
      chips: ["Book a session", "Red light", "Infrared sauna"]
    },
    {
      id: "rec_tendinitis", boost: 2,
      kw: ["tendinitis", "tendonitis", "tendon", "tennis elbow", "golfers elbow", "achilles"],
      answer:
        "For tendon aches, members use:<br>&bull; <b>Red Light</b> on the tendon<br>&bull; <b>Compression</b><br>&bull; <b>PEMF</b><br>" +
        "If it's <b>acutely inflamed/hot</b>, start with cold + compression, then add heat and light once it settles." + DOC,
      chips: ["Book a session", "Red light", "Talk to the team"]
    },
    {
      id: "rec_plantar", boost: 2,
      kw: ["plantar", "plantar fasciitis", "heel pain", "foot pain", "feet hurt", "arch pain"],
      answer:
        "For plantar fasciitis / heel &amp; foot pain:<br>&bull; <b>Red Light</b> on the heel<br>&bull; <b>Compression</b> (the boots reach the foot &amp; calf)<br>&bull; <b>Contrast Therapy</b> for the foot<br>" + DOC,
      chips: ["Book a session", "Compression", "Talk to the team"]
    },
    {
      id: "rec_sciatica", boost: 2,
      kw: ["sciatica", "sciatic", "nerve pain", "shooting pain leg", "pinched nerve"],
      answer:
        "For sciatica, people use:<br>&bull; <b>Infrared Sauna or BioMat</b> (relax the muscles around the nerve)<br>&bull; <b>Red Light</b><br>&bull; <b>PEMF</b><br><br>" +
        "<i>See a doctor urgently</i> if there's progressive leg weakness/numbness or any bowel/bladder changes." + DOC,
      chips: ["Book a session", "Infrared sauna", "Talk to the team"]
    },
    {
      id: "rec_acute", boost: 3,
      kw: ["sprain", "sprained", "twisted", "just hurt", "swollen", "swelling", "fresh injury", "acute", "just injured", "rolled my ankle", "pulled muscle", "strain"],
      answer:
        "For a fresh injury or new swelling, the rule is <b>cold + compression, not heat</b> for the first couple of days:<br>&bull; <b>Cold Plunge</b> (or cold generally)<br>&bull; <b>Compression</b><br><br>" +
        "Hold off on sauna, BioMat, and hot contrast until the swelling settles — and please get it evaluated if it's painful or not improving." + DOC,
      chips: ["Book a session", "Cold plunge", "Talk to the team"]
    },
    {
      id: "rec_chronicpain", boost: 1,
      kw: ["chronic pain", "always in pain", "constant pain", "ongoing pain", "pain all the time", "fibromyalgia", "fibro"],
      answer:
        "For persistent, ongoing pain, a gentle stack many people like:<br>&bull; <b>Infrared Sauna or BioMat</b><br>&bull; <b>Red Light</b><br>&bull; <b>PEMF</b><br>&bull; wind down with a <b>Float</b> (great for pain perception &amp; tension)<br>" +
        "With fibromyalgia, start low and easy — some folks are sensitive to heat or cold." + DOC,
      chips: ["Book a session", "Float spa", "Talk to the team"]
    },
    {
      id: "rec_postsurgery", boost: 3,
      kw: ["surgery", "post surgery", "post-op", "after surgery", "operation", "surgical", "recovering from surgery"],
      answer:
        "First and most important: <b>please get your surgeon's clearance</b> before any recovery sessions. Once you're cleared, gentle options include:<br>&bull; <b>Compression</b> (circulation)<br>&bull; <b>Red Light</b> (tissue support)<br>&bull; <b>mild HBOT</b><br>&bull; <b>BioMat</b> (gentle warmth)<br><br>" +
        "We'd avoid cold plunge, hot sauna, and float (open incisions + salt water) until you're fully healed. Bring your surgeon's OK and the team will build a gentle plan.",
      chips: ["Talk to the team", "Book a session"]
    },
    {
      id: "rec_soreness", boost: 2,
      kw: ["sore", "soreness", "doms", "sore muscles", "muscle soreness", "aching after workout", "sore after gym", "sore legs", "leg day", "recover", "recovery after workout", "post workout", "after workout", "after training", "muscle recovery"],
      answer:
        "For post-workout soreness, our go-to recovery combo:<br>&bull; <b>Contrast Therapy</b> (sauna ↔ cold plunge — beats rest alone for soreness)<br>&bull; <b>Compression</b> to flush the legs<br>&bull; <b>Red Light</b> for the muscles<br>That's basically our <b>Recovery Circuit</b>.<br><br>" +
        "<i>One tip:</i> if you're chasing muscle <i>growth</i>, leave a few hours between heavy lifting and cold — cold right after can blunt gains. Included in every membership.",
      chips: ["Book a session", "Contrast therapy", "Compression"]
    },
    {
      id: "rec_sports", boost: 1,
      kw: ["athlete", "athletic", "performance", "training", "marathon", "race", "competition", "game day", "pre event", "pre-event", "event"],
      answer:
        "For athletic recovery &amp; performance, the flagship is our <b>Recovery Circuit</b>: <b>Compression → Red Light → Cold-plunge ↔ Sauna contrast</b>. Add <b>mild HBOT</b> or a <b>Float</b> for a deeper reset.<br><br>" +
        "<i>Before</i> an event: light sauna to loosen, or a brief cold plunge for alertness — save the long cold and heavy contrast for after.",
      chips: ["Book a session", "Contrast therapy", "Compression"]
    },

    /* --- head / neuro --- */
    {
      id: "rec_concussion", boost: 4,
      kw: ["concussion", "head injury", "hit my head", "brain injury", "tbi", "post concussion", "traumatic brain"],
      answer:
        "A concussion really needs to be <b>doctor-managed</b> — so the most important thing is to have a clinician guiding your recovery.<br><br>" +
        "Once your doctor is on board, some people explore <b>mild HBOT</b> or <b>Red Light</b> sessions to support recovery (these are promising but still emerging areas of research). Early on we'd <b>skip the cold plunge and hot sauna</b>, and BrainTap isn't appropriate while you're healing.<br><br>" +
        "Bring your doctor's clearance and the Bella team will keep it gentle and appropriate. " + TEAM,
      chips: ["Talk to the team", "HBOT", "Red light"]
    },
    {
      id: "rec_migraine", boost: 2,
      kw: ["migraine", "migraines", "headache", "headaches", "head hurts"],
      answer:
        "For migraines &amp; headaches, gentler, calming options tend to suit best:<br>&bull; <b>Float Spa</b> (dark, quiet, weightless)<br>&bull; <b>BrainTap</b> (unless light bothers your head — then stick with Float)<br>&bull; gentle <b>BioMat</b> warmth<br>" +
        "Intense heat and cold-shock plunges can be triggers for some, so ease in." + DOC,
      chips: ["Book a session", "Float spa", "Talk to the team"]
    },
    {
      id: "rec_brainfog", boost: 2,
      kw: ["brain fog", "brainfog", "foggy", "fog", "mental clarity", "cant think", "cloudy head", "clarity"],
      answer:
        "For brain fog, people reach for:<br>&bull; <b>mild HBOT</b> (oxygen &amp; that clear-headed feeling)<br>&bull; <b>Red Light</b><br>&bull; a short <b>Cold Plunge</b> for an alertness &amp; focus bump<br>" +
        "If the fog is persistent or new, it's worth a checkup — it can have medical causes." + DOC,
      chips: ["Book a session", "HBOT", "Cold plunge"]
    },
    {
      id: "rec_focus", boost: 1,
      kw: ["focus", "concentration", "attention", "adhd", "distracted", "productivity", "sharp"],
      answer:
        "For focus &amp; a mental sharpen, many members use:<br>&bull; <b>BrainTap</b> (guided focus/relaxation)<br>&bull; a brief <b>Cold Plunge</b> (dopamine &amp; alertness lift)<br>&bull; <b>Red Light</b><br>" +
        "These are focus &amp; relaxation support, not a treatment for ADHD — see your doctor for that.",
      chips: ["Book a session", "BrainTap", "Cold plunge"]
    },

    /* --- stress / mood / sleep --- */
    {
      id: "rec_stress", boost: 2,
      kw: ["stress", "stressed", "burnout", "burned out", "burnt out", "overwhelmed", "wound up", "tense", "relax", "unwind", "calm", "decompress"],
      answer:
        "For stress &amp; burnout, our best down-shifters:<br>&bull; <b>Float Spa</b> (the deepest nervous-system reset)<br>&bull; <b>Infrared Sauna or BioMat</b> to unwind<br>&bull; <b>BrainTap</b> if you're short on time<br>" +
        "A lovely sequence: sauna to warm up → float to fully let go.",
      chips: ["Book a session", "Float spa", "BrainTap"]
    },
    {
      id: "rec_anxiety", boost: 2,
      kw: ["anxiety", "anxious", "panic", "worry", "worried", "racing mind", "racing thoughts", "on edge", "nervous system"],
      answer:
        "For anxiety, the <b>Float Spa</b> has the strongest support — a single float meaningfully lowers stress and muscle tension. Also calming: <b>BrainTap</b> and the warm <b>BioMat</b>.<br><br>" +
        "The cold plunge's shock can feel like more stimulation for some, so it's optional here rather than first-line." + DOC,
      chips: ["Book a session", "Float spa", "BrainTap"]
    },
    {
      id: "rec_mood", boost: 1,
      kw: ["depression", "depressed", "low mood", "sad", "down", "mood", "feeling low"],
      answer:
        "Some people find these help lift their mood as a <b>complement</b> to the care they're already getting:<br>&bull; <b>Red Light</b><br>&bull; <b>Infrared Sauna</b> (warmth + mood)<br>&bull; a short <b>Cold Plunge</b> (that energizing rush)<br>&bull; <b>Float</b> to quiet a heavy mind<br><br>" +
        "<i>Please keep your doctor or therapist in the loop</i> — these support wellbeing, they aren't a treatment for depression.",
      chips: ["Book a session", "Float spa", "Talk to the team"]
    },
    {
      id: "rec_sleep", boost: 2,
      kw: ["sleep", "insomnia", "cant sleep", "cannot sleep", "trouble sleeping", "sleepless", "wind down", "restless", "tired but wired", "sleep better"],
      answer:
        "For sleep, these help you downshift:<br>&bull; <b>Float Spa</b> (deep relaxation)<br>&bull; <b>BrainTap</b> (has sleep-focused sessions)<br>&bull; <b>Infrared Sauna or BioMat</b> earlier in the evening — the post-heat cool-down nudges you toward sleep<br><br>" +
        "<i>Keep the cold plunge for mornings</i> — it's alerting, so it can backfire at night.",
      chips: ["Book a session", "Float spa", "BrainTap"]
    },
    {
      id: "rec_overstim", boost: 1,
      kw: ["overstimulated", "overstimulation", "sensory overload", "too much", "wired", "cant switch off", "cant turn off", "overload"],
      answer:
        "When you're overstimulated and can't switch off, the <b>Float Spa</b> is purpose-built for exactly that — it strips away the input so your system can settle. <b>BrainTap</b> or a dim <b>BioMat</b> session also help.<br>" +
        "I'd skip cold plunge and hard contrast here — they add stimulation rather than calm.",
      chips: ["Book a session", "Float spa", "BrainTap"]
    },
    {
      id: "rec_energy", boost: 1,
      kw: ["energy", "fatigue", "fatigued", "tired", "exhausted", "no energy", "low energy", "sluggish", "worn out", "chronic fatigue"],
      answer:
        "For low energy, people mix a lift with restoration:<br>&bull; a short <b>Cold Plunge</b> (immediate alertness &amp; energy)<br>&bull; <b>Infrared Sauna</b> (circulation)<br>&bull; <b>mild HBOT or Red Light</b> (cellular energy)<br>&bull; <b>Float</b> or <b>BioMat</b> to restore if you're depleted<br><br>" +
        "If fatigue is persistent, it's worth a checkup (thyroid, iron, etc.). With chronic fatigue, start very gentle and short." + DOC,
      chips: ["Book a session", "Cold plunge", "HBOT"]
    },

    /* --- wellness / longevity --- */
    {
      id: "rec_inflammation", boost: 1,
      kw: ["inflammation", "inflamed", "anti inflammatory", "anti-inflammatory", "systemic inflammation"],
      answer:
        "For calming inflammation, popular choices:<br>&bull; <b>Cold Plunge</b> &amp; <b>Contrast Therapy</b><br>&bull; <b>Infrared Sauna</b> (circulation &amp; heat-shock response)<br>&bull; <b>Red Light</b><br>&bull; <b>PEMF</b>" + DOC,
      chips: ["Book a session", "Contrast therapy", "Cold plunge"]
    },
    {
      id: "rec_immune", boost: 1,
      kw: ["immune", "immunity", "immune system", "get sick", "sick often", "stay healthy"],
      answer:
        "To support your immune system, many members keep a regular rhythm of <b>Infrared Sauna</b>, <b>Contrast Therapy</b>, and <b>Cold Plunge</b>. These <i>support</i> your body — they're not a way to prevent illness — but they feel great and build resilience.",
      chips: ["Book a session", "Contrast therapy", "Infrared sauna"]
    },
    {
      id: "rec_circulation", boost: 1,
      kw: ["circulation", "cold hands", "cold feet", "poor circulation", "blood flow", "cold extremities"],
      answer:
        "For circulation, warmth-and-flow options:<br>&bull; <b>Infrared Sauna or BioMat</b> (vasodilation)<br>&bull; <b>Compression</b><br>&bull; <b>Contrast Therapy</b><br>" +
        "If cold hands/feet are from <b>Raynaud's</b>, skip the cold plunge and favor gentle warmth." + DOC,
      chips: ["Book a session", "Compression", "Infrared sauna"]
    },
    {
      id: "rec_legs", boost: 2,
      kw: ["heavy legs", "swollen legs", "tired legs", "leg swelling", "puffy legs", "on my feet", "legs hurt", "edema", "water retention", "legs", "leg", "heavy", "swollen", "puffy"],
      answer:
        "For heavy, swollen, or tired legs, <b>Compression</b> is the first-line pick — the boots pump fluid back up and out. <b>Infrared Sauna</b> and leg-focused <b>Contrast</b> help too.<br><br>" +
        "<i>Important:</i> new <b>one-sided</b> leg swelling with pain or warmth can signal a clot — don't compress it, please see a doctor right away." + DOC,
      chips: ["Book a session", "Compression", "Talk to the team"]
    },
    {
      id: "rec_lymph", boost: 1,
      kw: ["lymphatic", "lymph", "lymphedema", "drainage", "fluid retention"],
      answer:
        "For lymphatic support, <b>Compression</b> does the mechanical work of moving fluid, with <b>Infrared Sauna</b> and <b>Contrast</b> as helpers.<br>" +
        "If you have diagnosed <b>lymphedema</b>, we'll want your clinician's recommended pressure settings first." + DOC,
      chips: ["Book a session", "Compression", "Talk to the team"]
    },
    {
      id: "rec_weight", boost: 1,
      kw: ["weight", "weight loss", "lose weight", "metabolism", "burn fat", "fat loss", "slim"],
      answer:
        "Honest answer: these <i>support</i> an active lifestyle but don't cause meaningful weight loss on their own. Many use <b>Infrared Sauna</b>, <b>Cold Plunge</b>, and <b>Contrast</b> as part of the picture — but nutrition and movement do the heavy lifting. Any quick change on the scale after a sauna is water you'll rehydrate.",
      chips: ["Book a session", "What services do you have?"]
    },
    {
      id: "rec_skin", boost: 2,
      kw: ["skin", "anti aging", "anti-aging", "wrinkles", "wrinkle", "collagen", "aging", "complexion", "glow", "fine lines"],
      answer:
        "For skin &amp; anti-aging, <b>Red Light Therapy</b> is the star — it's the best-evidenced use, supporting collagen, tone, and fine lines (visible change usually comes with ~4–6 weeks of consistency). <b>Infrared Sauna</b> adds circulation and glow. Both are included in every membership.",
      chips: ["Book a session", "Red light", "Memberships"]
    },
    {
      id: "rec_longevity", boost: 1,
      kw: ["longevity", "healthspan", "aging well", "live longer", "biohacking", "biohack", "optimize", "wellness routine"],
      answer:
        "For longevity &amp; healthspan, a great weekly rhythm:<br>&bull; <b>Infrared Sauna</b> (best population data for heart/longevity)<br>&bull; <b>Cold Plunge / Contrast</b> (resilience)<br>&bull; <b>Red Light</b><br>&bull; <b>mild HBOT</b><br>" +
        "A membership makes an unlimited routine easy — want me to show you the plans?",
      chips: ["Memberships", "Book a session", "What services do you have?"]
    },
    {
      id: "rec_detox", boost: 1,
      kw: ["detox", "toxins", "cleanse", "flush", "detoxify"],
      answer:
        "Straight talk: your liver and kidneys do the real detoxing — no spa modality \"removes toxins\" in a proven way. What's real is that <b>Infrared Sauna</b> gets you sweating and circulating, and <b>Compression / Contrast</b> move fluid, so you feel genuinely refreshed. We'd frame it as supporting your body's natural processes (and feeling great), not flushing toxins.",
      chips: ["Book a session", "Infrared sauna", "Contrast therapy"]
    },

    /* --- helper: general pain / "help me pick" --- */
    {
      id: "rec_pick",
      kw: ["help me pick", "help me choose", "what should i", "recommend", "recommendation", "suggest", "where do i start", "which service", "what do you recommend", "not sure", "best for me", "good for me"],
      answer:
        "Love to help you find the right starting point! Tell me a bit about what's going on — for example:<br>" +
        "&bull; <i>\"sore after workouts\"</i> or <i>\"knee pain\"</i><br>&bull; <i>\"stressed\" / \"can't sleep\"</i><br>&bull; <i>\"low energy\" / \"brain fog\"</i><br>&bull; <i>\"skin &amp; anti-aging\"</i><br>" +
        "…and I'll suggest where to begin. Or pick a goal below.",
      chips: ["Recovery after workouts", "Stress & anxiety", "Trouble sleeping", "Skin & anti-aging"]
    },
    {
      id: "rec_pain_generic",
      kw: ["pain", "hurts", "hurting", "ache", "aches", "aching", "achy", "in pain", "injury", "injured", "it hurts"],
      answer:
        "I can point you in the right direction — where's the pain? For example <b>knee</b>, <b>back</b>, <b>neck/shoulder</b>, <b>foot/heel</b>, a <b>joint</b>, or overall <b>muscle soreness</b> after training?<br><br>" +
        "A quick rule: a <b>fresh, swollen</b> injury wants cold + compression, while <b>older, stiff</b> aches like heat, red light, and circulation." + DOC,
      chips: ["Knee pain", "Back pain", "Sore muscles", "Talk to the team"]
    },

    /* ============ LOGISTICS / EXPECTATIONS / MENU ============ */
    {
      id: "classpass", boost: 2,
      kw: ["classpass", "class pass", "mindbody", "app"],
      answer:
        "Yes — you can find Bella on <b>ClassPass</b>, which is a lovely way to try us out! To join as a member or book directly (usually the best value), use our booking page: " + BOOKBTN +
        " Any questions on credits or classes, the team's happy to help at <a href='" + TEL + "'>760.421.4757</a>.",
      chips: ["Memberships", "Session prices", "Book a session"]
    },
    {
      id: "member_policy", boost: 2,
      kw: ["contract", "commitment", "cancel membership", "cancel my membership", "cancel anytime", "freeze", "pause membership", "guest pass", "guest passes", "bring a guest", "lock in", "long term", "obligation", "member perks", "member benefits"],
      answer:
        "Our memberships are refreshingly flexible:<br>&bull; <b>No contracts</b> — cancel anytime<br>&bull; <b>Priority booking</b><br>&bull; <b>Guest passes</b> to bring a friend<br>&bull; <b>Member-only events</b><br>" +
        "Want to see the three tiers?",
      chips: ["Memberships", "Talk to the team"]
    },
    {
      id: "appointment", boost: 1,
      kw: ["need an appointment", "do i need to book", "walk in", "walk ins", "walk-ins", "walkin", "without appointment", "just show up", "same day", "drop by", "reservation required"],
      answer:
        "We'd recommend booking ahead so your spot's reserved — " + BOOKBTN +
        " For same-day availability, give us a quick call at <a href='" + TEL + "'>760.421.4757</a> and we'll let you know what's open.",
      chips: ["Book a session", "Hours", "Session prices"]
    },
    {
      id: "prep_food", boost: 1,
      kw: ["eat before", "should i eat", "food", "hungry", "empty stomach", "eat first", "meal", "eating", "alcohol", "drink before", "coffee before", "caffeine"],
      answer:
        "A light approach works best: don't arrive on a totally full stomach (especially before sauna, cold plunge, or float), but don't be starving either. <b>Hydrate</b> well before and after, and it's best to <b>skip alcohol</b> beforehand. Otherwise, just come comfortable and relaxed!",
      chips: ["First time tips", "Book a session"]
    },
    {
      id: "not_offered", boost: 2,
      kw: ["massage", "facial", "facials", "iv", "iv drip", "iv therapy", "injectable", "injectables", "botox", "filler", "acupuncture", "chiropractor", "chiropractic", "microneedling", "waxing", "nails"],
      answer:
        "Our menu is focused on recovery &amp; longevity modalities: cold plunge, infrared sauna, contrast, float, HBOT, compression, red light, PEMF, BioMat &amp; BrainTap. We don't currently offer massage, facials, IV drips, injectables, or similar — though our <b>red light</b> is wonderful for skin and our <b>cold plunge</b> covers cold therapy beautifully. Want the full service list?",
      chips: ["What services do you have?", "Book a session"]
    },
    {
      id: "signature", boost: 1,
      kw: ["recovery circuit", "signature", "circuit", "combo", "bundle experience", "package experience", "signature experience"],
      answer:
        "Our signature experiences layer modalities together:<br>" +
        "&bull; <b>Contrast Therapy</b> — infrared sauna ↔ cold plunge, alternating (great for recovery &amp; a reset)<br>" +
        "&bull; <b>Recovery Circuit</b> — compression + red light + cold plunge + sauna, our all-in-one recovery flow<br>" +
        "The 1-session Recovery Circuit is $40. Want to book one?",
      chips: ["Book a session", "Contrast therapy", "Session prices"]
    },
    {
      id: "frequency", boost: 1,
      kw: ["how often", "how many times", "times a week", "times per week", "frequency", "how frequently", "every day", "daily", "once a week", "how regularly"],
      answer:
        "It depends on your goal, but a common rhythm:<br>&bull; <b>General recovery/relaxation:</b> 2–4×/week<br>&bull; <b>Sauna &amp; red light:</b> build with consistency, 3–5×/week<br>&bull; Even <b>1–2×/week</b> feels great to start<br>" +
        "A membership makes a regular routine easy and unlimited. Tell me your goal and I'll suggest a cadence!",
      chips: ["Memberships", "Help me pick a service", "Book a session"]
    },
    {
      id: "results", boost: 1,
      kw: ["results", "see results", "how long until", "when will i feel", "how many sessions", "start working", "notice a difference", "how long to work", "does it take time"],
      answer:
        "Some effects are <b>immediate</b> — the energy rush after a cold plunge, the calm after a float. Others <b>build with consistency</b>: red light for skin usually shows over ~4–6 weeks, and sauna's benefits accrue over regular weeks. Consistency matters more than any single session — which is exactly why members see the best results." + DOC,
      chips: ["Memberships", "How often should I come?", "Book a session"]
    },
    {
      id: "stacking", boost: 1,
      kw: ["combine", "multiple services", "one visit", "in a row", "stack", "back to back", "order of services", "what order", "more than one", "several services", "how many can i do"],
      answer:
        "Absolutely — combining is where the magic happens! A popular flow: <b>warm up</b> (sauna or BioMat) → your <b>main modality</b> → <b>finish</b> with a cold plunge or compression. Our <b>Recovery Circuit</b> bundles several together. Tell me your goal and I'll suggest an order.",
      chips: ["Help me pick a service", "Signature experiences", "Book a session"]
    },
    {
      id: "credibility", boost: 1,
      kw: ["does it work", "actually work", "is it legit", "legit", "worth it", "real science", "is this real", "snake oil", "bogus", "scam", "proven", "does this actually", "any evidence", "backed by science"],
      answer:
        "Fair question! We're big believers in being honest about the science. The strongest evidence is behind <b>cold plunge</b> (soreness, mood, alertness), <b>infrared sauna</b> (cardiovascular &amp; relaxation), <b>compression</b> (circulation), <b>red light</b> (skin &amp; recovery), and <b>float</b> (stress &amp; anxiety). Others like PEMF, BioMat &amp; BrainTap are gentler, relaxation-focused therapies people simply enjoy. We'll always tell you what to realistically expect — and you can feel a lot of it after one visit.",
      chips: ["What services do you have?", "Book a session"]
    },
    {
      id: "diff_cryo", boost: 2,
      kw: ["cryotherapy", "cryo", "cryo chamber", "whole body cryo", "cold plunge vs", "cryo vs"],
      answer:
        "Good question! We have a <b>cold plunge</b> — immersion in ~50–59°F water — not a whole-body cryotherapy chamber (which blasts cold air for ~3 minutes). Both aim at similar benefits (less soreness, more alertness, a mood lift), but cold-<i>water</i> immersion actually has the stronger research behind it. Curious to try it?",
      chips: ["Cold plunge", "Book a session"]
    },
    {
      id: "diff_sauna", boost: 2,
      kw: ["traditional sauna", "regular sauna", "dry sauna", "finnish sauna", "normal sauna", "difference sauna", "infrared vs", "vs infrared", "steam room", "steam sauna"],
      answer:
        "Our <b>infrared sauna</b> warms your body directly with infrared light at a gentler air temperature (~120–150°F), versus a traditional/Finnish sauna that heats the <i>air</i> much hotter (180–200°F+). Most people find infrared more comfortable and easier to relax in longer, while still getting a deep sweat. Want to give it a try?",
      chips: ["Infrared sauna", "Book a session"]
    },
    {
      id: "seniors", boost: 2,
      kw: ["senior", "seniors", "elderly", "older adult", "older adults", "safe for seniors", "for seniors", "for older", "old age", "too old", "70 years", "80 years", "grandmother", "grandfather", "aging parent", "my mom", "my dad", "retiree"],
      answer:
        "Many older adults love these services! Gentler options — <b>red light</b>, <b>compression</b>, <b>infrared sauna</b>, <b>BioMat</b>, and <b>float</b> — are popular and well-tolerated. The main ones to clear with a doctor first are <b>cold plunge</b> and <b>HBOT</b> if there are heart, blood-pressure, or balance concerns." + DOC,
      chips: ["Help me pick a service", "Talk to the team", "Book a session"]
    },
    {
      id: "float_period", boost: 2,
      kw: ["period", "menstruation", "menstruating", "on my period", "time of the month", "tampon", "menstrual"],
      answer:
        "You can absolutely float during your period — just use a tampon or menstrual cup, the same as you would for swimming. If you'd rather reschedule, that's completely fine too — just let the team know.",
      chips: ["Float spa", "Book a session"]
    },
    {
      id: "float_tattoo", boost: 2,
      kw: ["tattoo", "new tattoo", "fresh tattoo", "tattoos", "just got inked"],
      answer:
        "Best to wait until a <b>new tattoo is fully healed</b> (usually ~2 weeks) before floating — the Epsom salt can sting fresh ink and affect healing. Fully healed tattoos are no problem at all.",
      chips: ["Float spa", "Book a session"]
    },
    {
      id: "float_contacts", boost: 2,
      kw: ["contacts", "contact lenses", "lenses", "glasses in float", "wear glasses"],
      answer:
        "We'd suggest removing <b>contact lenses</b> before a float — salt water and lenses don't mix well. If any water gets near your eyes, there's fresh water and a towel right in the pod to dab them. Glasses can stay in your locker.",
      chips: ["Float spa", "Book a session"]
    },

    /* ============ SAFETY / CONTRAINDICATIONS ============ */
    {
      id: "safe_general", boost: 1,
      kw: ["safe", "safety", "is it safe", "contraindication", "medical", "condition", "medication", "risk", "side effects"],
      answer:
        "Great question — most of our services are gentle, but a few (HBOT, cold plunge, sauna, PEMF) aren't right for everyone. Quick flags:<br>" +
        "&bull; <b>Pregnant?</b> Skip heat, cold plunge &amp; PEMF; gentle options only, doctor-first.<br>" +
        "&bull; <b>Heart condition / high BP?</b> Cold plunge &amp; intense heat need clearance.<br>" +
        "&bull; <b>Pacemaker/implant?</b> No PEMF.<br>" +
        "&bull; <b>Seizure history?</b> No BrainTap; check on others.<br>" +
        "Tell me your situation and I'll guide you, or " + TEAM + ". When in doubt, please check with your doctor first.",
      chips: ["Pregnant", "Heart / blood pressure", "Talk to the team"]
    },
    {
      id: "safe_pregnancy", boost: 3,
      kw: ["pregnant", "pregnancy", "expecting", "trimester", "having a baby"],
      answer:
        "Congratulations! To keep it safe, during pregnancy we'd <b>skip</b> the heat services (infrared sauna, BioMat, HBOT), the cold plunge, and PEMF — the main concern is raising your core temperature. Gentle <b>compression</b> and relaxation may be options once your doctor okays them.<br><br>" +
        "Please check with your OB first, and the team will tailor anything that's cleared. " + TEAM,
      chips: ["Talk to the team", "What services do you have?"]
    },
    {
      id: "safe_heart", boost: 3,
      kw: ["heart", "heart condition", "high blood pressure", "hypertension", "blood pressure", "cardiac", "arrhythmia", "afib", "angina", "heart attack"],
      answer:
        "Thanks for flagging that. With a heart condition or high blood pressure, the <b>cold plunge</b> is the biggest caution (the cold shock spikes heart rate &amp; BP), and <b>intense heat/contrast</b> needs clearance too.<br><br>" +
        "Gentler, well-tolerated options many people enjoy: <b>Float</b>, <b>Red Light</b>, gentle <b>Compression</b>, and <b>BrainTap</b>. Please get your doctor's OK first and let the team know. " + TEAM,
      chips: ["Float spa", "Red light", "Talk to the team"]
    },
    {
      id: "safe_pacemaker", boost: 3,
      kw: ["pacemaker", "defibrillator", "icd", "implant", "implanted device", "cochlear", "insulin pump", "deep brain"],
      answer:
        "Important flag — with a <b>pacemaker or any implanted electronic device, PEMF is not for you</b> (magnetic fields can interfere with it). Most of our other services are generally fine, but please clear them with your cardiologist first. The team will make sure your plan skips PEMF. " + TEAM,
      chips: ["Talk to the team", "What services do you have?"]
    },
    {
      id: "safe_epilepsy", boost: 3,
      kw: ["epilepsy", "seizure", "seizures", "epileptic", "photosensitive"],
      answer:
        "Thanks for letting me know. With a seizure/epilepsy history we'd <b>avoid BrainTap</b> (it uses light pulses) and check with your doctor about the others — and we'd steer clear of overheating and cold shock, which can lower the seizure threshold. Gentler picks: <b>Float</b>, <b>Compression</b>, and <b>Red Light</b>. " + TEAM,
      chips: ["Float spa", "Talk to the team"]
    },
    {
      id: "safe_raynauds", boost: 3,
      kw: ["raynaud", "raynauds", "raynaud's", "cold sensitivity"],
      answer:
        "Good to flag — with Raynaud's, please <b>avoid the cold plunge and cold contrast</b> (cold can trigger a vasospasm). Warmth is your friend here: <b>Infrared Sauna</b>, <b>BioMat</b>, and <b>Compression</b> are great choices. " + TEAM,
      chips: ["Infrared sauna", "Compression", "Talk to the team"]
    },
    {
      id: "safe_clot", boost: 3,
      kw: ["blood clot", "dvt", "clot", "deep vein", "thrombosis", "blood thinner"],
      answer:
        "Thanks for sharing that. With a blood-clot history, please talk to your doctor <b>before compression</b> — it needs to be their call. And a <b>new</b> clot (or new one-sided leg swelling with pain/warmth) is a medical emergency, not a spa visit. Once you're cleared, the team will set you up safely. " + TEAM,
      chips: ["Talk to the team", "What services do you have?"]
    },
    {
      id: "safe_cancer", boost: 3,
      kw: ["cancer", "chemo", "chemotherapy", "oncology", "tumor", "radiation treatment"],
      answer:
        "Thank you for trusting me with that. During cancer treatment, please let your <b>oncology team</b> guide what's appropriate — heat, HBOT, PEMF, and vigorous circulation modalities all need their explicit OK. Many people use gentle relaxation (like BrainTap) for comfort <i>with</i> their doctor's blessing. The Bella team will keep everything gentle and cleared. " + TEAM,
      chips: ["Talk to the team", "What services do you have?"]
    },
    {
      id: "safe_claustro", boost: 2,
      kw: ["claustrophobia", "claustrophobic", "small spaces", "enclosed", "closed in", "tight space"],
      answer:
        "Totally understandable. The <b>HBOT chamber</b> and <b>Float pod</b> are the enclosed ones — and with the float, the lid and lights can stay open and you're always in control of exiting. If you'd rather skip enclosed spaces entirely, you'll love the <b>Infrared Sauna</b>, <b>Red Light</b>, <b>Compression</b>, and <b>BrainTap</b>. " + TEAM,
      chips: ["Book a session", "What services do you have?"]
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
    "what services do you have?": "services",
    "help me pick a service": "rec_pick",
    "talk to the team": "contact",
    "other services": "services",
    "cold plunge": "coldplunge",
    "infrared sauna": "sauna",
    "contrast therapy": "contrast",
    "float spa": "float",
    "hbot": "hbot",
    "compression": "compression",
    "red light": "redlight",
    "braintap": "braintap",
    "recovery after workouts": "rec_soreness",
    "sore muscles": "rec_soreness",
    "sore legs": "rec_legs",
    "swollen or heavy legs": "rec_legs",
    "joint or muscle pain": "rec_pain_generic",
    "stress & anxiety": "rec_stress",
    "trouble sleeping": "rec_sleep",
    "brain fog": "rec_brainfog",
    "skin & anti-aging": "rec_skin",
    "relax & unwind": "rec_stress",
    "knee pain": "rec_knee",
    "back pain": "rec_back",
    "how often should i come?": "frequency",
    "do you take classpass?": "classpass",
    "does it actually work?": "credibility",
    "signature experiences": "signature",
    "first time tips": "firsttime",
    "is it safe for me?": "safe_general",
    "pregnant": "safe_pregnancy",
    "heart / blood pressure": "safe_heart"
  };

  function normalize(s) {
    return (s || "").toLowerCase().replace(/[^a-z0-9\s\-]/g, " ").replace(/\s+/g, " ").trim();
  }
  // light de-pluralization so "knees" matches "knee", "aches" matches "ache"
  function stem(w) {
    if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + "y";
    if (w.length > 3 && /(ses|xes|zes|ches|shes)$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
    return w;
  }

  function match(text) {
    var q = normalize(text);
    if (!q) return null;

    var routed = CHIP_ROUTE[q];
    if (routed) { for (var i = 0; i < KB.length; i++) if (KB[i].id === routed) return KB[i]; }

    // build a set of query words + their stems
    var raw = q.split(" ");
    var wset = {};
    for (var r = 0; r < raw.length; r++) { wset[raw[r]] = 1; wset[stem(raw[r])] = 1; }

    var best = null, bestScore = 0;
    for (var k = 0; k < KB.length; k++) {
      var item = KB[k], score = 0;
      for (var j = 0; j < item.kw.length; j++) {
        var term = item.kw[j];
        if (term.indexOf(" ") !== -1) {
          // multi-word phrase — substring match, weighted by length
          if (q.indexOf(term) !== -1) score += term.split(" ").length >= 3 ? 7 : 5;
        } else {
          // single word — whole-word (stemmed) match, no false substrings
          if (wset[term] || wset[stem(term)]) score += 2;
        }
      }
      if (score > 0) score += item.boost || 0;
      if (score > bestScore) { bestScore = score; best = item; }
    }
    return bestScore > 0 ? best : null;
  }

  var GREETING =
    "Hi, I'm Bella 👋 your recovery concierge. Ask me about services, pricing, memberships, or hours — or just tell me what's going on (sore knees, stressed, can't sleep, low energy…) and I'll suggest where to start.";
  var GREET_CHIPS = ["Help me pick a service", "What services do you have?", "Memberships", "Hours & location"];
  var FALLBACK =
    "I'm not totally sure on that one — but the Bella team is! Call <a href='" + TEL + "'>760.421.4757</a> or " +
    BOOKBTN + " You can also tell me what's going on (like \"knee pain\" or \"stressed\") and I'll suggest a service. Meanwhile:";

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
        '<input id="bb-input" type="text" placeholder="Ask anything, or tell me what\'s going on…" autocomplete="off" />' +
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
