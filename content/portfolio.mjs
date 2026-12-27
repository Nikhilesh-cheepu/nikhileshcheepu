// Single source for every public claim on the site.
// Evidence for each entry is listed in docs/SOURCES.md. Anything not backed by a source
// file is wrapped in pending() and renders as a visible "To confirm" marker.

import { pending } from "./pending.mjs";

export { pending };
export { videos, videoGroups, clientMediaStatus, heroReel, heroStory } from "./videos.mjs";

const ROLE_NOTE = "Drafted from the project files. Confirm which parts were Nikhilesh’s and who else contributed.";

export const person = {
  name: "Cheepu Nikhilesh",
  givenName: "Nikhilesh",
  role: "Creative technologist & digital strategist",
  location: "Hyderabad, India",
  summary:
    "I direct short-form films and motion systems, and build the websites and tools behind them, mostly for healthcare, education, hospitality and property brands in Hyderabad.",
  bio: [
    "I take an idea from the brief through visual direction, production and delivery, then think about how it reaches the right people. My studio runs on code: compositions are written in Remotion and HyperFrames, so a reel can be revised frame by frame, versioned and re-rendered in Telugu, Hindi or English.",
    "Alongside client reels I run three independent explainer channels and build websites for Hyderabad venues and clinics, from booking flows to admin tools.",
  ],
  bioStatus: pending("Bio is a working draft carried over from the previous portfolio. Confirm wording, preferred name styling and title."),
  email: pending("Preferred contact email not found in the source material."),
  socials: pending("Personal social or professional profiles not confirmed."),
  availability: pending("Current availability and the kinds of projects to invite."),
};

export const heroCopy = {
  eyebrow: "Creative technologist · Hyderabad",
  titleLines: ["Thirty seconds", "to make a stranger"],
  titleEm: "care.",
  lede: "I write, animate and edit short films for hospitals, clinics, colleges, cafés and property developers, then build the websites they point to. Here are six of those briefs, three seconds each.",
  countsNote: "Counted from the studio’s export folders, production logs and repositories, December 2026.",
  status: pending("Hero headline and introduction are new draft copy. Confirm they sound like you."),
};

export const disciplines = [
  { title: "Creative direction", body: "Concepts, visual systems and art direction for reels, campaigns and brand films." },
  { title: "Motion & production", body: "Programmatic motion graphics, editing, captions, sound design and loudness-matched delivery." },
  { title: "Digital strategy", body: "Content series built around a buyer’s questions, paid-ad cuts and search and ads housekeeping." },
  { title: "Creative technology", body: "Next.js websites, booking and admin flows, and the tools that keep the studio organised." },
];

export const toolkit = [
  { group: "Motion", items: ["Remotion", "HyperFrames", "GSAP", "Three.js", "Motion Canvas"] },
  { group: "Finishing", items: ["FFmpeg", "Whisper transcripts", "-14 LUFS mastering", "QA contact sheets"] },
  { group: "Generative", items: ["ElevenLabs voice", "Gemini image & video models"] },
  { group: "Web", items: ["Next.js", "TypeScript", "Prisma & PostgreSQL", "Clerk", "Razorpay"] },
];

export const process = [
  { step: "Brief", body: "One small idea per reel, a character in motion and a visual reveal, agreed before production." },
  { step: "Script & board", body: "Simple comparisons, the twist held back until late, and beat timings written to the frame." },
  { step: "Build in code", body: "Scenes are React or HTML compositions, so type, timing and language variants stay editable." },
  { step: "Sound & finish", body: "Voiceover, synced effects and a ducked music bed, mastered for Reels and Shorts." },
  { step: "Review", body: "Contact sheets and safe-zone checks before every export, then a post pack with cover and caption." },
];

export const aiNote = {
  title: "How AI fits in",
  body: "The studio uses AI coding agents to help write compositions, and generative tools for some voiceovers, images and footage. I set the direction, review every cut and own what ships. Case studies note where generated media was used.",
  status: pending("Confirm this description of human and AI contributions before publishing."),
};

const media = (slug) => ({
  covers: [1, 2, 3].map((n) => `/assets/media/channels/${slug}-${n}.webp`),
  clip: `/assets/media/clips/${slug}.mp4`,
  poster: `/assets/media/clips/${slug}-poster.webp`,
});

export const projects = [
  {
    slug: "shantilal-hospital",
    kind: "client",
    title: "Shantilal Hospital",
    sector: "Healthcare communication",
    place: "Bagh Amberpet, Hyderabad",
    period: "2026",
    formats: ["9:16 reels", "Brand film", "Website"],
    languages: ["English", "Telugu", "Hindi"],
    palette: "clinical",
    summary:
      "A run of patient-education reels, a brand film and trust-building edits for a 24/7 multispeciality hospital, plus its website.",
    brief:
      "Explain orthopaedic decisions in plain language and show the effort behind round-the-clock care, without sensationalising the theatre.",
    deliverables: [
      "Knee-recovery reel pairing an on-camera clinician with 3D motion graphics",
      "“Outside That Door”, a brand film built on five close-ups and an ECG door climax",
      "Knee Series episodes 13–15: right age, implant lifespan, one knee or two",
      "Patient-review reels built from real Google reviews, in English, Hindi and Telugu",
      "“9 PM to 9 AM”, three overnight surgeries told through an animated theatre clock",
      "A 39-second effort trailer cut from real theatre footage",
      "Hospital website in Next.js with a staff area and an internal ads and search action list",
    ],
    craft: [
      "Surgical case cards were designed to stay within Instagram’s content rules.",
      "The website’s growth panel turns Google Ads, Analytics and Search findings into prioritised next steps, such as counting website bookings as results and adding Telugu and Hindi targeting.",
    ],
    tools: ["Remotion", "ElevenLabs voice", "FFmpeg", "Next.js", "Prisma", "Clerk", "GSAP"],
    generated: "Some voiceovers used ElevenLabs.",
    role: pending(ROLE_NOTE, "Creative direction, production and web development"),
    outcomes: pending("No reach, booking or enquiry figures were found. Add measured results with their source."),
    permission: pending("Confirm the hospital is happy for these reels, including theatre footage, to appear in a public portfolio."),
  },
  {
    slug: "pro-dental",
    kind: "client",
    title: "Pro Dental, Kompally",
    sector: "Dental education",
    place: "Kompally, Hyderabad",
    period: "2026",
    formats: ["9:16 reels", "Website"],
    languages: ["Telugu", "English"],
    palette: "porcelain",
    summary:
      "Doctor-led Telugu and English reels that explain implants and smile care, in a porcelain-and-obsidian clinical style.",
    brief:
      "Answer the two questions patients ask first, “Can it be fixed?” and “Will it hurt?”, with the clinic’s own dentists on camera.",
    deliverables: [
      "“Lost a Tooth?”, an 11-scene implant explainer with a three-stage 3D implant assembly and a shade-match graphic",
      "“Healthy Teeth & Confident Smile”, a split-screen comparison reel",
      "A veneers episode in the same series",
      "A clinic website in Next.js, in progress",
    ],
    craft: [
      "Seven 4K talking-head takes were re-framed so the eye-line stays locked from clip to clip, and crew cues were removed.",
      "After the doctor’s review, implant parts were relabelled in generic clinical terms so the graphics never imply materials he didn’t mention.",
      "Word-by-word bilingual captions move between full-video and graphic layouts while staying inside the Reels safe zone.",
    ],
    tools: ["Remotion", "FFmpeg", "Next.js", "Prisma"],
    generated: "",
    role: pending(ROLE_NOTE, "Creative direction, edit, motion and web development"),
    outcomes: pending("The first reel was approved after one round of label fixes. No performance data was found."),
    permission: pending("Confirm the clinic and its dentists are happy to appear in a public portfolio."),
  },
  {
    slug: "ihm-hyderabad",
    kind: "client",
    title: "IHM Hyderabad",
    sector: "Hospitality education",
    place: "Hyderabad",
    period: "2026",
    formats: ["9:16 reels"],
    languages: ["Telugu", "Hindi", "English"],
    palette: "violet",
    summary:
      "An admissions reel for a six-month food and beverage service course, followed by a series on the realities of hospitality work.",
    brief: "Make a vocational course feel like the first step of a career, for students and aspiring food-business owners.",
    deliverables: [
      "Admissions reel for the 6-month F&B Service course, with a call-to-action finale",
      "Series topics: food service methods, ₹30 coffee vs ₹300 five-star coffee, practical training vs books, grooming and placement, cocktails and mocktails, placement support in India and abroad",
    ],
    craft: [
      "A violet-and-ivory editorial system combines photo bubbles, five frame-animated 2D characters and speech bubbles.",
      "Each video in the series was checked on a QA contact sheet and mastered to −14 LUFS.",
    ],
    tools: ["Remotion", "FFmpeg"],
    generated: "The editorial photographs of hospitality people in the admissions reel were generated.",
    role: pending(ROLE_NOTE, "Creative direction and motion production"),
    outcomes: pending("Delivery status beyond the first reel and any admissions results are unconfirmed."),
    permission: pending("Confirm the institute and the students on camera are happy to appear in a public portfolio."),
  },
  {
    slug: "real-estate-explainers",
    kind: "client",
    title: "Telugu real-estate explainers",
    mark: "R",
    sector: "Property education & paid ads",
    place: "Telangana",
    period: "2026",
    formats: ["9:16 reels", "Paid ads"],
    languages: ["Telugu"],
    palette: "blueprint",
    summary:
      "A character-led series that teaches plot buyers about DTCP approval, building trust in a developer ahead of its own launches.",
    brief:
      "Help first-time plot buyers ask the right questions, then introduce the developer’s next project once that trust is earned.",
    deliverables: [
      "Six explainers: what DTCP approval is, plot sizes, road-widening land cuts, building permission, bank loans and double registration",
      "A problem-hook paid ad and a two-character dialogue ad for an upcoming project on the NH-365 corridor",
    ],
    craft: [
      "Two recurring buyers, Raju and Karthik, make opposite choices so every rule lands as a story rather than a lecture.",
      "The style matches the studio’s editorial 3D look: sunlit cream stages, isometric architecture and mixed Telugu and serif typography, with no caption bars.",
    ],
    tools: ["Remotion", "ElevenLabs voice", "FFmpeg"],
    generated: "Some hero aerial images and the voiceovers were generated.",
    clientName: pending("The developer’s name and permission to credit them."),
    role: pending(ROLE_NOTE, "Content strategy, scripting direction and motion production"),
    outcomes: pending("No lead or call figures for the paid ads were found."),
    permission: pending("Frames with the developer’s phone number are left out. Confirm the rest can be shown."),
  },
  {
    slug: "tribeca-cafe",
    kind: "client",
    title: "Tribeca Cafe, Kompally",
    sector: "Hospitality",
    place: "Kompally, Hyderabad",
    period: "2026",
    formats: ["9:16 reels", "Website"],
    languages: ["Telugu", "English"],
    palette: "sundowner",
    summary:
      "An actor-led promo for the café’s first Sundowner and Saturday Folk Night, and a website with loyalty, ticketing and checkout.",
    brief: "Announce a new weekend format with local energy, in the café’s own voice.",
    deliverables: [
      "A 24-second Telugu dialogue promo with stacked editorial captions and word-synced effects",
      "Café website in Next.js with visit info, event tickets, loyalty, payments and an admin area",
    ],
    craft: [
      "The edit was approved in three stages: rough cut and grade, then captions, then effects on specific words.",
      "Slow-motion sundowner beats and gaps for B-roll were planned into the dialogue timing.",
    ],
    tools: ["Remotion", "FFmpeg", "Next.js", "Prisma", "Clerk", "GSAP"],
    generated: "",
    stills: [
      { src: "/assets/media/frames/tribeca-flyer-sat.webp", alt: "Flyer for Saturday 12 December at Tribeca Cafe" },
      { src: "/assets/media/frames/tribeca-flyer-sun.webp", alt: "Flyer for Sunday 13 December at Tribeca Cafe" },
      { src: "/assets/media/frames/tribeca-flyer-rakesh.webp", alt: "Flyer for a live set by Rakesh at Tribeca Cafe" },
    ],
    role: pending(ROLE_NOTE, "Edit, motion and web development"),
    outcomes: pending("No attendance or sales figures were found."),
    permission: pending("The promo features an actor. Confirm release permissions, and that the flyers were designed in the studio."),
  },
  {
    slug: "event-promos",
    kind: "client",
    title: "Event & venue promos",
    sector: "Live entertainment",
    place: "Hyderabad",
    period: "2026",
    formats: ["9:16 reels", "Teasers", "4:5 posts", "Motion menus"],
    languages: ["English", "Telugu"],
    palette: "nightlife",
    summary:
      "Fast-turnaround promos for Hyderabad live-music nights, parties and venues, from a percussion night to a New Year 2027 teaser.",
    brief: "Make a date, an offer and a booking prompt impossible to miss in under 30 seconds.",
    deliverables: [
      "Live-music promos: Andrew the Percussionist, a Telugu jamming night and Sai Jamming Night",
      "Party and venue cuts: Vizag Cosmic House, a birthday hype reel and a “Kinda Chic” 4-pack for Team Vision Entertainment",
      "New Year 2027 grand party promo and teaser in the studio’s editorial style",
      "SkyHy happy-hours motion menu, revised to 22.5 seconds with a booking prompt on screen throughout",
    ],
    craft: [
      "The SkyHy menu went through several palettes, from copper scoreboard to ivory and champagne, before the final cut.",
      "Music, recorded glass and food foley, and source licensing were checked before export.",
    ],
    tools: ["Remotion", "FFmpeg"],
    generated: "",
    role: pending(ROLE_NOTE, "Motion design and edit"),
    outcomes: pending("No event results were found."),
    permission: pending("Confirm which promos can be shown, who the client was for each, and that performers are happy to appear."),
  },
  {
    slug: "margin-lab",
    kind: "independent",
    title: "Margin Lab",
    sector: "Business storytelling",
    place: "English channel",
    period: "2026",
    formats: ["Shorts", "Reels"],
    languages: ["English"],
    palette: "alabaster",
    summary:
      "Short business stories built on one simple comparison and a late twist, from 50 vs 10 customers to subscriptions vs one-time sales.",
    brief: "Make profit maths feel effortless to watch: one question, a visual race and a payoff held until the end.",
    deliverables: [
      "Episode 1: 50 customers vs 10, an illustrated split-screen race",
      "Episode 2: the real-estate business behind a burger chain",
      "Episode 3: a silent split-screen simulation of subscriptions vs one-time sales",
    ],
    craft: [
      "Mixed sans, serif and script typography sits in the scene itself, centred in the true optical middle of the 9:16 frame.",
      "Custom multi-act music drops to silence for the reveal.",
    ],
    tools: ["Remotion", "ElevenLabs voice", "FFmpeg"],
    generated: "Voiceovers were generated with ElevenLabs.",
    links: [
      { label: "YouTube", href: "https://youtube.com/@marginlabtv-t8r" },
      { label: "Instagram", href: "https://www.instagram.com/marginlabtv" },
    ],
    linksStatus: pending("Confirm the channel links are live and public."),
    role: { pending: false, draft: "Creator: direction, scripts and production" },
    outcomes: pending("Add audience figures from YouTube Studio or Instagram Insights if you want to show them."),
    media: media("margin-lab"),
    alts: [
      "Split screen comparing 50 customers in red with 10 customers in green, captioned “You’d pick 50, right?”",
      "Two cartoon businessmen at night; one explains it’s “the real estate business”, not burgers",
      "Dark split-screen race between a $50 one-time sale and a $10 monthly subscription at month 9 of 12",
    ],
  },
  {
    slug: "money-craft",
    kind: "independent",
    title: "Money Craft",
    sector: "Personal finance",
    place: "English channel",
    period: "2026",
    formats: ["Shorts", "Reels"],
    languages: ["English"],
    palette: "sapphire",
    summary:
      "Personal-finance stories told with glossy toy-like 3D characters, banks and coin jars, each built around a mistake viewers might make too.",
    brief: "Turn money habits into short character stories with a clear, visual turning point.",
    deliverables: [
      "Episode 1: two friends deposit $10,000 on the same day",
      "Episode 2: the same car, $11,000 apart",
      "Episode 3: a live investing race to age 60",
    ],
    craft: [
      "A clay-3D and glass visual kit distinct from the other channels, with pearl and sapphire stages.",
      "Recurring characters carry each lesson, so viewers follow people rather than charts.",
    ],
    tools: ["Remotion", "ElevenLabs voice", "FFmpeg"],
    generated: "Voiceovers were generated with ElevenLabs.",
    links: [
      { label: "YouTube", href: "https://youtube.com/@moneycrafttv-e3l" },
      { label: "Instagram", href: "https://www.instagram.com/moneycrafttv" },
    ],
    linksStatus: pending("Confirm the channel links are live and public."),
    role: { pending: false, draft: "Creator: direction, scripts and production" },
    outcomes: pending("Add audience figures if you want to show them."),
    media: media("money-craft"),
    alts: [
      "Two toy-like 3D friends, Leo and Sam, holding $10K briefcases beside a bank, under “Two friends deposit $10,000 on the same day.”",
      "Two cartoon neighbours with identical red cars; one shocked, the other paid $11,000 less",
      "Neon chart racing Alex, who stopped investing at 32, against Ben, who is still paying, at age 46",
    ],
  },
  {
    slug: "laabham-3d",
    kind: "independent",
    title: "Laabham 3D",
    sector: "Telugu business stories",
    place: "Telugu channel",
    period: "2026",
    formats: ["Shorts", "Reels"],
    languages: ["Telugu", "English"],
    palette: "chai",
    summary:
      "Everyday Indian business comparisons in Telugu, like a ₹10 chai stall against a ₹150 AC café on the same street.",
    brief: "Show Telugu-speaking viewers where the profit really is, using streets and shops they recognise.",
    deliverables: [
      "Episode 1: ₹10 chai stall vs ₹150 AC café",
      "Episode 2: a biryani shop and delivery-app deductions",
      "Episode 3: two roommates on the same salary, 36 months later",
    ],
    craft: [
      "Glossy 3D characters with readable facial states (smug, shocked, proud) across warm, mint and espresso stages.",
      "Bilingual Telugu and English typography, with a silence drop on the twist.",
    ],
    tools: ["Remotion", "ElevenLabs voice", "FFmpeg"],
    generated: "Voiceovers were generated with ElevenLabs.",
    links: [
      { label: "YouTube", href: "https://youtube.com/@laabham3d" },
      { label: "Instagram", href: "https://www.instagram.com/laabham3d" },
    ],
    linksStatus: pending("Confirm the channel links are live and public."),
    role: { pending: false, draft: "Creator: direction, scripts and production" },
    outcomes: pending("Add audience figures if you want to show them."),
    media: media("laabham-3d"),
    alts: [
      "Illustrated chai cart priced ₹10 beside an AC café priced ₹150, with Telugu headline asking who profits more",
      "A worried 3D character at night beside a bank balance card showing ₹4,000, with Telugu text",
      "Notebook-style comparison of two roommates’ finances at month 26 of 36, with Telugu labels",
    ],
  },
];

export const websites = [
  { name: "Shantilal Hospital", logo: "/assets/media/sites/shantilal.webp", sector: "Healthcare", what: "Hospital site with a staff area and an internal ads and search action list", stack: ["Next.js", "Prisma", "Clerk", "GSAP"], period: "Dec 2026", status: "In progress" },
  { name: "Pro Dental Kompally", logo: "/assets/media/sites/prodental.webp", sector: "Healthcare", what: "Dental implant clinic site with an admin area", stack: ["Next.js", "Prisma"], period: "Dec 2026", status: "In progress" },
  { name: "Tribeca Cafe Kompally", logo: "/assets/media/sites/tribeca.webp", sector: "Hospitality", what: "Café site with event tickets, loyalty, payments and admin", stack: ["Next.js", "Prisma", "Clerk", "Remotion Player"], period: "Nov–Dec 2026", status: "" },
  { name: "Bassik", logo: "/assets/media/sites/bassik.webp", sector: "Hospitality group", what: "Growth-agency site and one reservations hub for a dozen venue listings, with WhatsApp confirmations", stack: ["Next.js", "Prisma", "NextAuth"], period: "Dec 2025 – Sep 2026", status: "" },
  { name: "Club Rogue", logo: "/assets/media/sites/clubrogue.webp", sector: "Nightlife", what: "Table booking for three outlets with online confirmation fees", stack: ["Next.js", "Prisma", "Razorpay"], period: "Jan–Aug 2026", status: "" },
  { name: "KIIK 69 Sports Bar", logo: "/assets/media/sites/kiik69.webp", sector: "Nightlife", what: "Venue site with structured menu data", stack: ["Next.js", "Prisma"], period: "Jun 2025 – Jul 2026", status: "" },
  { name: "Firefly", logo: "/assets/media/sites/firefly.svg", sector: "Nightlife", what: "Telugu club site for food, DJs and party nights", stack: ["Next.js", "Prisma", "Framer Motion"], period: "Apr–Jun 2026", status: "" },
  { name: "Hopcity Brew Co.", logo: "/assets/media/sites/hopcity.webp", sector: "Hospitality", what: "Coming-soon page with a waitlist", stack: ["Next.js", "Prisma", "PostgreSQL"], period: "Jun–Dec 2026", status: "Coming soon" },
  { name: "Mirchi Xpress", logo: "/assets/media/sites/mirchixpress.webp", sector: "Catering", what: "Catering site with a validated enquiry form", stack: ["Next.js", "Zod"], period: "Oct 2026", status: "" },
  { name: "Avocart", sector: "Retail", what: "Launch page with an editable admin and subscriber export", stack: ["Next.js", "PostgreSQL"], period: "Feb–Apr 2026", status: "Coming soon" },
  { name: "SkyHy Live", logo: "/assets/media/sites/skyhy.webp", sector: "Nightlife", what: "Animated under-construction page for a rooftop venue", stack: ["Next.js", "Framer Motion"], period: "Sep 2025 – Mar 2026", status: "Holding page" },
  { name: "Alehouse", logo: "/assets/media/sites/alehouse.webp", sector: "Nightlife", what: "Themed holding site with carousel and motion", stack: ["Next.js", "Framer Motion"], period: "Aug 2025 – Mar 2026", status: "Holding page" },
  { name: "JS Live Events", logo: "/assets/media/sites/jsliveevents.webp", sector: "Events", what: "Site for an LED, streaming and drone event-production company", stack: ["Next.js", "Framer Motion"], period: "Oct–Nov 2025", status: "" },
];

export const websitesStatus = pending(
  "Commit history credits these builds to Nikhilesh. No screenshots exist in the project folders, so each card shows the brand’s own logo from the build. Confirm design roles, live URLs and screenshots before linking.",
);

export const lookbook = {
  src: "/assets/media/studio/caption-lookbook.webp",
  width: 1200,
  height: 1690,
  title: "Caption lookbook",
  body: "Sixteen hero-word lockups for Telugu and Hindi talking-head reels, each paired with a colour combination, used to brief captions quickly.",
  alt: "A grid of sixteen dark caption cards with large glowing Telugu and Hindi words in crimson, cyan, lime, gold, coral, lilac and emerald styles.",
};

export const reel = {
  src: "/assets/media/clips/studio-reel.mp4",
  poster: "/assets/media/clips/margin-lab-poster.webp",
  title: "Studio reel",
  description: "A silent 12-second montage of Margin Lab, Money Craft and Laabham 3D.",
};

export const contactTopics = ["A video", "A website", "Both", "Something else"];
