// ─── Prices ────────────────────────────────────────────────────────────────
// "From" prices in AUD. Every price on the page, in the meta tags, the share
// image and the JSON-LD comes from here.
export const PRICES = {
  regas: 180,
  systemCheck: 140,
} as const;

// ─── Opening hours ─────────────────────────────────────────────────────────
// To switch hours, change this one line to another preset name below.
const ACTIVE_HOURS: HoursPresetName = "sevenDays";

type HoursPresetName = "sevenDays" | "weekdays";

type Weekday =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

type HoursPreset = {
  /** Short form: hero "Open" stat, photo badge, and the end of the "Mobile · Brisbane…" lines. */
  short: string;
  /** Rows in the Hours card. */
  rows: { days: string; time: string }[];
  /** Box under the Hours card. */
  outsideHours: { heading: string; body: string };
  /** Hours sentence in the meta description (Google / social previews). */
  metaSentence: string;
  /** Hours label on the generated share image. */
  shareImage: string;
  /** "Flexible Scheduling" benefit text. */
  scheduling: string;
  /** Opening hours for Google (JSON-LD), 24-hour times. Closed all day = 00:00 to 00:00. */
  schema: { days: Weekday[]; opens: string; closes: string }[];
};

const HOURS_PRESETS: Record<HoursPresetName, HoursPreset> = {
  // Preset 1: open 7 days, 8:00 AM – 5:00 PM
  sevenDays: {
    short: "7 Days",
    rows: [{ days: "Open 7 Days", time: "8:00 AM – 5:00 PM" }],
    outsideHours: {
      heading: "Need it outside hours?",
      body: "Early starts and late finishes available by booking — just call ahead.",
    },
    metaSentence: "Open 7 days, 8AM–5PM by booking.",
    shareImage: "Open 7 days",
    scheduling:
      "Open 7 days. 8:00 AM – 5:00 PM by booking — early starts, late finishes, weekends.",
    schema: [
      {
        days: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "17:00",
      },
    ],
  },
  // Preset 2: Monday–Friday 8:00 AM – 6:00 PM, weekend closed
  weekdays: {
    short: "Mon–Fri",
    rows: [
      { days: "Monday–Friday", time: "8:00 AM – 6:00 PM" },
      { days: "Saturday & Sunday", time: "Closed" },
    ],
    outsideHours: {
      heading: "Need it outside hours?",
      body: "Early starts and late finishes available Monday to Friday by booking — just call ahead.",
    },
    metaSentence: "Open Monday–Friday, 8AM–6PM by booking.",
    shareImage: "Open Mon–Fri",
    scheduling:
      "Open Monday to Friday. 8:00 AM – 6:00 PM by booking — early starts and late finishes.",
    schema: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      { days: ["Saturday", "Sunday"], opens: "00:00", closes: "00:00" },
    ],
  },
};

const activeHours = HOURS_PRESETS[ACTIVE_HOURS];

export const site = {
  name: "Andy Auto Regas",
  longName: "Andy Auto Regas Mobile Service",
  tagline: "Professional Mobile AC Regas Service in Brisbane South, Logan & Northern Gold Coast",
  phone: "0478 701 289",
  phoneDigits: "0478701289",
  // Trust signals the owner wants reinforced above the fold.
  arcNumber: "AU63933",
  yearsInBusiness: 10,
  ownerFirstName: "Andy",
  // Google Reviews — set count > 0 to show the numeric rating card.
  // If count is 0 the UI falls back to a "Read our reviews" link without numbers.
  googleReviews: {
    rating: 5.0,
    count: 8,
  },
  // Full-text quotes pulled from the live Google Business Profile 2026-11-17.
  testimonials: [
    {
      author: "Christian Rasmussen",
      meta: "a month ago · Google",
      stars: 5,
      quote:
        "I can't recommend Andy highly enough! Andy came out to regas the air conditioning in my Ford Ranger PX2 and diagnosed a leak that required a new pipe. While waiting for the part to arrive, I got him to regas the AC in my Subaru Forester, and honestly, he did a phenomenal job! The AC in my 26-year-old Subaru is now absolutely icy cold! 🥶\n\nA week later, once the new pipe arrived, Andy installed it and regassed the AC in my Ranger, and now that's blowing ice-cold air too!\n\nAndy's communication is excellent, his response time is quick, and you can tell he takes real pride in his work. It's great to find someone who genuinely cares about doing the job properly.\n\nIf you're looking for someone reliable who knows his stuff, I highly recommend Andy. I'll definitely be using him again. Thanks, Andy, for the awesome work! 👏",
    },
    {
      author: "Vince",
      meta: "a month ago · Google",
      stars: 5,
      quote:
        "Look no further to get your AC system sorted!\nI had Andy drop by today, fix the leaks, and regas the system on my car. He was very professional, explained the whole process well, and you can really see the pride he takes in his work.\nEnd result is ice cold AC—better than it has ever been.\nThanks again Andy",
    },
    {
      author: "Fiona Schipke",
      meta: "a month ago · Google",
      stars: 5,
      quote:
        "Andy communicated clearly through the whole process. He explained and showed me what was wrong in a way I understood. I felt Andy to be very genuine and he went above and beyond by also fixing a couple of small but annoying issues with my car.\n\nI will be highly recommending Andy to family and friends.",
    },
    {
      author: "Ivy Lin",
      meta: "Local Guide · a month ago · Google",
      stars: 5,
      quote:
        "Andy was very professional and knowledgeable. With over 10 years of experience in car diagnostics, he doesn't just fix your air conditioning he also gives helpful advice about general car maintenance.\n\nReally happy with the service and I'll definitely use Andy again. Highly recommend!",
    },
    {
      author: "Nicole Henry",
      meta: "a month ago · Google",
      stars: 5,
      quote:
        "Andy was great, super efficient in response times and booking in a time to get our aircon done. Realised we had to replace some parts and he was straight into it and was fixed within 4 days. Highly recommend if you ever need aircon maintenance done ☺️",
    },
    {
      author: "badgi barra",
      meta: "a month ago · Google",
      stars: 5,
      quote:
        "Andy was very professional and thorough. Even though I was at work he communicated very well with me about what needed to be done. Very happy with my cold aircon once again.",
    },
  ],
  smsQuoteTemplate:
    "Hi Andy, I'd like a quote for my [car make/model/year] in [suburb]. What's your earliest available slot?",
  // Owner background — "About Andy" section.
  ownerBio: {
    headline: "Hi, I'm Andy.",
    subhead: "Audi-certified diagnostic technician. 10+ years under the bonnet.",
    paragraphs: [
      "I spent most of my career at Audi dealerships as a certified diagnostic technician — the gold standard for precision diagnostics and electrical work.",
      "Two years ago I went out on my own. Now I bring dealership-level tools and experience to your driveway — same expertise, mobile schedule.",
      "I'm the owner and I'm the operator. No rent, no front desk, no sales commission — the same person who answers the phone is the one fixing your car. That keeps overhead low, and the savings go to you.",
      "My goal is simple: fix your car properly and tell you exactly what it needs. Nothing more.",
    ],
    pillars: [
      { title: "Audi Certified Technician", body: "Years of dealership-level experience" },
      { title: "10+ Years", body: "Full-time automotive technician" },
      { title: "Owner = Operator", body: "Andy answers, Andy fixes" },
      { title: "Transparent Pricing", body: "Quote first, fix after" },
    ],
  },
  // Set by ACTIVE_HOURS at the top of this file.
  hours: activeHours,
  services: [
    {
      slug: "regas",
      name: "AC Regas Service",
      price: `From $${PRICES.regas}`,
      blurb:
        "Full regas with high-grade refrigerant. Most jobs done on-site in 30–45 minutes.",
    },
    {
      slug: "check",
      name: "AC System Check",
      price: `From $${PRICES.systemCheck}`,
      blurb:
        "Diagnose weak cooling, leaks, bad smells or noisy compressors before you spend on a regas.",
    },
    {
      slug: "repair",
      name: "AC Repair",
      price: "Quote on Site",
      blurb:
        "Compressor, condenser, hoses, electrical. Same-day drop-off and pick-up available — most AC fixes finished the same day when you book ahead.",
    },
  ],
  benefits: [
    {
      title: "Mobile Service",
      body: "We come to your location — home, work, or anywhere convenient for you.",
    },
    {
      title: "Experienced Technician",
      body: "Qualified and experienced in automotive AC systems.",
    },
    {
      title: "Competitive Prices",
      body: "Fair and transparent pricing. No hidden fees — you know the cost upfront.",
    },
    {
      title: "Fast Service",
      body: "Most AC regas services completed within 30–45 minutes.",
    },
    {
      title: "Quality Guarantee",
      body: "We use quality refrigerant and genuine parts.",
    },
    {
      title: "Flexible Scheduling",
      body: activeHours.scheduling,
    },
  ],
  areas: [
    {
      region: "Brisbane South",
      suburbs: ["Sunnybank", "Eight Mile Plains", "Calamvale", "Stretton"],
    },
    {
      region: "Logan Area",
      suburbs: ["Logan Central", "Springwood", "Daisy Hill", "Shailer Park"],
    },
    {
      region: "Greenbank",
      suburbs: ["Greenbank", "Park Ridge", "Boronia Heights"],
    },
    {
      region: "Redland Bay",
      suburbs: ["Redland Bay", "Mount Cotton", "Sheldon"],
    },
    {
      region: "Gold Coast (North)",
      suburbs: ["Yatala", "Ormeau", "Pimpama", "Coomera", "Upper Coomera"],
    },
  ],
  // Licensed and certified — displayed in a dedicated panel
  credentials: [
    {
      title: "ARC RTA Authorised",
      detail: "No. AU63933",
      body: "Refrigerant Trading Authorisation issued by the Australian Refrigeration Council.",
    },
    {
      title: "Refrigerant Handling Licence",
      detail: "RHL",
      body: "Qualified to install, service, repair and decommission automotive AC systems.",
    },
    {
      title: "Refrigerant Trading Authorisation",
      detail: "RTA",
      body: "Authorised to acquire, store, supply and dispose of fluorocarbon refrigerants.",
    },
  ],
  // Social / discovery links. Leave as '' to hide the icon.
  social: {
    facebook: "https://www.facebook.com/andy.auto.ac.regas/",
    instagram: "https://www.instagram.com/andy.auto.ac.regas/",
    googleMap: "https://maps.app.goo.gl/dYg1VcqxV72SwBXT6",
    messenger: "https://m.me/andy.auto.ac.regas",
  },
  // Button-tap counting (GoatCounter). This is the part before ".goatcounter.com"
  // in the address of your numbers page. Leave as "" to switch counting off.
  goatcounterCode: "andyautoacregas",
} as const;

export const telHref = `tel:+61${site.phoneDigits.slice(1)}`;
export const smsQuoteHref = `sms:+61${site.phoneDigits.slice(1)}?&body=${encodeURIComponent(site.smsQuoteTemplate)}`;
export const COPYRIGHT_YEAR = 2026;
