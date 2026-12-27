// Every video found in the studio's export folders and production logs (December 2026).
// Sources per entry are listed in docs/SOURCES.md. Media is built by scripts/import-media.mjs.
//   media.type "video":  a playable file exists
//   media.type "frames": the file is gone, real frames survive on QA contact sheets or covers
//   media.type "none":   logged as made, but neither file nor frames are in the archive
import { pending } from "./pending.mjs";

export const videoGroups = [
  { id: "health", label: "Healthcare" },
  { id: "property", label: "Property" },
  { id: "education", label: "Education" },
  { id: "hospitality", label: "Hospitality & events" },
  { id: "channels", label: "Own channels" },
  { id: "lab", label: "Experiments" },
];

const play = (id) => ({ type: "video", src: `/assets/media/work/${id}.mp4`, poster: `/assets/media/work/${id}.webp` });
const frames = (id, count = 3, aspect = "9 / 16") => ({
  type: "frames",
  aspect,
  frames: Array.from({ length: count }, (_, i) => `/assets/media/frames/${id}-${i + 1}.webp`),
});
const cover = (src) => ({ type: "frames", aspect: "9 / 16", frames: [src] });
const none = { type: "none" };

const SURGERY = "Contains real operating-theatre footage.";

export const videos = [
  // Shantilal Hospital
  { id: "shantilal-effort-trailer", project: "shantilal-hospital", group: "health", title: "Effort Trailer", duration: 39, status: "Delivered",
    summary: "A 39-second hype film cut from real theatre clips and seven hyperlapses, with type synced to the voice.", note: SURGERY, media: play("shantilal-effort-trailer") },
  { id: "shantilal-outside-that-door", project: "shantilal-hospital", group: "health", title: "Outside That Door", duration: 29, status: "Delivered",
    summary: "The flagship brand film: five close-ups of a family waiting, an ECG door climax and a 3D finale.", media: play("shantilal-outside-that-door") },
  { id: "shantilal-knee-13", project: "shantilal-hospital", group: "health", title: "Knee Series, Ep. 13: The right age", duration: 48, status: "Delivered",
    summary: "A surgeon on camera with 3D cards explaining why age alone doesn’t decide a knee replacement.", media: play("shantilal-knee-13") },
  { id: "shantilal-knee-14", project: "shantilal-hospital", group: "health", title: "Knee Series, Ep. 14: How long does it last?", duration: 45, status: "Delivered",
    summary: "Implant lifespan explained with an animated 15–20 year dial and the factors that matter.", media: play("shantilal-knee-14") },
  { id: "shantilal-knee-15", project: "shantilal-hospital", group: "health", title: "Knee Series, Ep. 15: One knee or two?", duration: 55, status: "Delivered",
    summary: "Single versus both-knee surgery, walked through with diagnosis and pain-score graphics.", media: play("shantilal-knee-15") },
  { id: "shantilal-rare-spine", project: "shantilal-hospital", group: "health", title: "Rare Spine Surgery", duration: 48, status: "Delivered",
    summary: "An emotional case story, from pain that stopped a man in his tracks to walking again.", note: SURGERY, media: play("shantilal-rare-spine") },
  { id: "shantilal-trust-editorial", project: "shantilal-hospital", group: "health", title: "Trust Editorial", duration: 26, status: "Delivered",
    summary: "Editorial portraits and full-page Google reviews, voiced in English, Hindi and Telugu versions.", generated: "Voiceover generated with ElevenLabs.", media: play("shantilal-trust-editorial") },
  { id: "shantilal-9pm-en", project: "shantilal-hospital", group: "health", title: "9 PM to 9 AM (English)", duration: 18, status: "Delivered", languages: ["English"],
    summary: "Three overnight surgeries told through an animated twelve-hour theatre clock.", note: "Includes Instagram-safe injury and X-ray case cards.", media: play("shantilal-9pm-en") },
  { id: "shantilal-9pm-te", project: "shantilal-hospital", group: "health", title: "9 PM to 9 AM (Telugu)", duration: 22, status: "Delivered", languages: ["Telugu"],
    summary: "The Telugu cut of the overnight-surgeries reel.", note: "Includes Instagram-safe injury and X-ray case cards.", media: play("shantilal-9pm-te") },
  { id: "shantilal-sheru-bhai", project: "shantilal-hospital", group: "health", title: "Sheru Bhai × Shantilal", duration: 58, status: "In the upload folder",
    summary: "A comic AI character, Sheru Bhai, carries the hospital’s message in a mock news story.", generated: "Characters and scenes were generated with AI image and video models.", media: play("shantilal-sheru-bhai") },
  { id: "shantilal-knee-ep2", project: "shantilal-hospital", group: "health", title: "Knee Series, Episode 2", duration: 51, status: "In the upload folder",
    summary: "A doctor-led knee explainer with 2D animated inserts.", statusNote: pending("This may be the delivered “Dr. Anish: Knee Recovery” reel. Confirm the title and status."), media: play("shantilal-knee-ep2") },
  { id: "shantilal-cases-reviews", project: "shantilal-hospital", group: "health", title: "Real Surgeries, Happy Patients", duration: 48, status: "Preview cut",
    summary: "Theatre moments and patient reviews in one reel; the fourth preview version in the archive.", note: SURGERY, media: play("shantilal-cases-reviews") },
  { id: "shantilal-knee-recovery", project: "shantilal-hospital", group: "health", title: "Dr. Anish: Knee Recovery", status: "Delivered",
    summary: "Talking-head reel with 3D motion graphics; logged as delivered in a revised “cinema” version.", media: none },
  { id: "shantilal-reviews-burst", project: "shantilal-hospital", group: "health", title: "Real Patients. Real Trust.", status: "Delivered",
    summary: "A burst of cropped five-star Google reviews with voiceover.", media: none },

  // Pro Dental
  { id: "pro-dental-veneers", project: "pro-dental", group: "health", title: "Veneers, Episode 4", duration: 29, status: "Delivered & approved",
    summary: "What veneers fix and how they’re layered, with before-and-after smile cards and the dentist on camera.", media: play("pro-dental-veneers") },
  { id: "pro-dental-smile-care", project: "pro-dental", group: "health", title: "Smile Care, Episode 2", duration: 32, status: "Preview render",
    summary: "Why brushing isn’t enough: a checkup and cleaning explainer led by Dr. Niharitha.", statusNote: pending("Matched to the “Smile Care Series, Episode 2” caption by topic. Confirm it was delivered."), media: play("pro-dental-smile-care") },
  { id: "pro-dental-implants", project: "pro-dental", group: "health", title: "Lost a Tooth? Implants & Painless Care", duration: 38, status: "Approved", languages: ["Telugu", "English"],
    summary: "An 11-scene implant explainer with a three-stage 3D implant assembly.", media: none },
  { id: "pro-dental-healthy-teeth", project: "pro-dental", group: "health", title: "Healthy Teeth & Confident Smile", duration: 36, status: "Approved", languages: ["Telugu", "English"],
    summary: "A split-screen comparison reel with Dr. Niharitha.", media: none },

  // Real-estate developer (name withheld)
  { id: "re-01", project: "real-estate-explainers", group: "property", title: "What is DTCP approval?", duration: 29, status: "Approved", languages: ["Telugu"],
    summary: "The series opener: what the approval covers and why it matters to a buyer.", media: none },
  { id: "re-02", project: "real-estate-explainers", group: "property", title: "Plot size cheat sheet", duration: 57, status: "Delivered", languages: ["Telugu"],
    summary: "100 vs 150 vs 200 square yards, built as a save-worthy reference.", media: frames("re-02") },
  { id: "re-03", project: "real-estate-explainers", group: "property", title: "The land-cut problem", duration: 25, status: "Delivered", languages: ["Telugu"],
    summary: "Raju and Karthik buy plots; road widening takes a slice of only one.", media: frames("re-03") },
  { id: "re-04", project: "real-estate-explainers", group: "property", title: "Permission: unauthorised vs DTCP", duration: 28, status: "Delivered", languages: ["Telugu"],
    summary: "Why building permission depends on the layout approval.", media: frames("re-04") },
  { id: "re-05", project: "real-estate-explainers", group: "property", title: "Bank loan: easy 80% vs rejected", duration: 32, status: "Delivered", languages: ["Telugu"],
    summary: "The same loan application, approved for one buyer and refused for the other.", media: frames("re-05") },
  { id: "re-06", project: "real-estate-explainers", group: "property", title: "Double-registration risk", duration: 36, status: "Delivered", languages: ["Telugu"],
    summary: "How unapproved developments expose buyers to double registration.", media: frames("re-06") },
  { id: "re-07", project: "real-estate-explainers", group: "property", title: "Paid ad: the problem hook", duration: 24, status: "Delivered", languages: ["Telugu"],
    summary: "A problem-first ad introducing the developer’s next project on the NH-365 corridor.", note: "Frames with the developer’s phone number are left out.", media: frames("re-07") },
  { id: "re-08", project: "real-estate-explainers", group: "property", title: "Paid ad: Arjun & Karthik", duration: 33, status: "Delivered", languages: ["Telugu"],
    summary: "A two-character dialogue ad for the same launch, with dual generated voices.", note: "Frames with the developer’s phone number are left out.", media: frames("re-08") },

  // IHM Hyderabad
  { id: "ihm-01", project: "ihm-hyderabad", group: "education", title: "6-month F&B Service course", duration: 26, status: "Rendered & QA checked", languages: ["Telugu", "English"],
    summary: "The admissions reel: photo bubbles, 2D characters and a call-to-action finale.", media: none },
  ...[
    [6, "Food service methods", 28, ["Telugu", "English"], "Students demonstrate service styles in front of the institute."],
    [7, "₹30 coffee vs ₹300 five-star coffee", 27, ["Telugu", "English"], "Why the same coffee costs ten times more: service, standards and costing."],
    [8, "Practical hospitality vs books", 23, ["Hindi"], "Hands-on training against classroom theory."],
    [9, "Five-star grooming & placement", 21, ["Hindi"], "Grooming standards that hotels expect from day one."],
    [10, "Cocktails, mocktails & beverage service", 23, ["English"], "The beverage-service module, presented by students."],
    [11, "Placement support in India & abroad", 16, ["English"], "Where graduates go next, in sixteen seconds."],
    [12, "More than just serving food", 21, ["English"], "What a hospitality career really involves."],
  ].map(([n, title, duration, languages, summary]) => ({
    id: `ihm-${n}`, project: "ihm-hyderabad", group: "education", title, duration, status: "Rendered & QA checked", languages, summary, media: frames(`ihm-${n}`),
  })),

  // Tribeca Cafe
  { id: "tribeca-sundowner", project: "tribeca-cafe", group: "hospitality", title: "Sundowner & Saturday Folk Night", status: "Revised after review", languages: ["Telugu"],
    summary: "An actor-led Telugu promo with stacked editorial captions and word-synced effects.", media: frames("tribeca-sundowner") },

  // Events & venues
  { id: "event-andrew-19th", project: "event-promos", group: "hospitality", title: "Andrew, the Percussionist: Live", duration: 21, status: "Latest cut in the archive",
    summary: "A fire-lit promo for a live percussion night on 19 December.", media: play("event-andrew-19th") },
  { id: "event-jamspot", project: "event-promos", group: "hospitality", title: "Jamspot: Telugu Jamming", duration: 28, status: "Preview cut", languages: ["Telugu"],
    summary: "Crowd and performer moments for the 17th edition of a Telugu jamming night in Vanasthalipuram.", media: play("event-jamspot") },
  { id: "event-sai-jamming", project: "event-promos", group: "hospitality", title: "Sai Jamming Night", status: "QA checked",
    summary: "Night-time crowd and stage footage cut into a live-music promo.", media: frames("event-sai-jamming") },
  { id: "event-vizag-cosmic", project: "event-promos", group: "hospitality", title: "Vizag: Cosmic House", status: "QA checked",
    summary: "An artist’s selfie invite to a Team Vision Entertainment night, with word-by-word captions.", media: frames("event-vizag-cosmic") },
  { id: "event-kinda-chic", project: "event-promos", group: "hospitality", title: "“Kinda Chic” 4-pack", status: "QA checked",
    summary: "Four 4:5 posts for Team Vision Entertainment: events, concerts, artists live and parties.", media: frames("event-kinda-chic", 3, "4 / 5") },
  { id: "event-rohith-birthday", project: "event-promos", group: "hospitality", title: "Rohith Birthday Hype", status: "QA checked",
    summary: "A birthday-night hype reel cut from party footage.", media: frames("event-rohith-birthday") },
  { id: "event-new-year", project: "event-promos", group: "hospitality", title: "New Year 2027 teaser", status: "QA checked",
    summary: "“Something massive is coming”: an editorial countdown teaser for a Hyderabad party.", note: "The final frame with booking numbers is left out.",
    media: { type: "frames", aspect: "9 / 16", frames: ["/assets/media/frames/event-new-year-cover.webp", "/assets/media/frames/event-new-year-2.webp", "/assets/media/frames/event-new-year-3.webp"] } },
  { id: "event-new-year-promo", project: "event-promos", group: "hospitality", title: "New Year 2027 party promo", status: "Logged",
    summary: "The full party film that followed the teaser.", media: none },
  { id: "event-skyhy-menu", project: "event-promos", group: "hospitality", title: "SkyHy happy-hours menu", duration: 23, status: "Revised",
    summary: "A motion menu with a booking prompt on screen throughout.", media: none },

  // Own channels
  ...[
    ["margin-lab", ["50 customers vs 10", "The burger chain that’s a property business", "Subscriptions vs one-time sales"]],
    ["money-craft", ["Two friends deposit $10,000", "The same car, $11,000 apart", "The investing race to 60"]],
    ["laabham-3d", ["₹10 chai stall vs ₹150 AC café", "Biryani shop vs delivery-app deductions", "Two roommates, 36 months later"]],
  ].flatMap(([slug, titles]) => titles.map((title, i) => ({
    id: `${slug}-ep${i + 1}`, project: slug, group: "channels", title: `Ep. ${i + 1}: ${title}`, status: "Post pack ready",
    summary: "Episode cover from the post pack; the full render isn’t kept in the archive.", media: cover(`/assets/media/channels/${slug}-${i + 1}.webp`),
  }))),

  // Studio experiments
  { id: "lab-1000-bc", project: null, group: "lab", title: "What if you woke up in 1000 BC?", duration: 58, status: "Final export",
    summary: "A 3D story testing a new Shorts format: one impossible premise and a reveal every few seconds, with every scene built in code with Three.js.", generated: "Voiceover generated.", media: play("lab-1000-bc") },
  { id: "lab-mars", project: null, group: "lab", title: "How to keep a human on Mars", duration: 83, status: "Style test, third look",
    summary: "A low-poly 3D explainer staged as a living terrarium, built in code with Three.js.", generated: "Voiceover generated.", media: play("lab-mars") },
  { id: "lab-tiffin", project: null, group: "lab", title: "Tiffin kyun chhupaya?", duration: 54, status: "Preview cut", languages: ["Hindi"],
    summary: "A painted 2D Hindi story about a boy who hides his lunch, and why.", statusNote: pending("Confirm how the illustrations and voice were made, so the generated-media note is accurate."), media: play("lab-tiffin") },
  { id: "lab-airbag", project: null, group: "lab", title: "How an airbag saves you in 0.04 s", duration: 38, status: "Style test",
    summary: "One science script rendered in a cartoon classroom style, one of three looks tried.", media: play("lab-airbag") },
];

export const clientMediaStatus = pending(
  "Client videos are shown from the studio’s export folders. Confirm each client is happy for them to appear in a public portfolio before this site goes live.",
);

// Hero chapters. Order and count match the hero reel built by scripts/import-media.mjs (3 seconds each).
export const heroReel = {
  src: "/assets/media/work/hero-reel.mp4",
  poster: "/assets/media/work/hero-reel.webp",
  segmentSeconds: 3,
};

export const heroStory = [
  { label: "Hospital", brief: "Show families the effort behind every surgery.", video: "shantilal-effort-trailer" },
  { label: "Hospital · 3D", brief: "Answer the knee question patients ask first.", video: "shantilal-knee-14" },
  { label: "Property · Telugu", brief: "Teach plot buyers the rules before selling them a plot.", project: "real-estate-explainers" },
  { label: "Dental clinic", brief: "Explain veneers in under thirty seconds.", video: "pro-dental-veneers" },
  { label: "Live events", brief: "Fill a Saturday percussion night.", video: "event-andrew-19th" },
  { label: "My own channel", brief: "Turn business maths into a race you can’t look away from.", project: "margin-lab" },
];
