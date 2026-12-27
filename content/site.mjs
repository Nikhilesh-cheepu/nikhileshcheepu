// Everything on the one-page portfolio lives here. Edit this file to change the page.
import { videos } from "./videos.mjs";

export const me = {
  name: "Cheepu Nikhilesh",
  short: "Nikhilesh",
  location: "Hyderabad, India",
  roles: ["Video editor", "Motion designer", "Web developer"],
};

export const hook = {
  kicker: "Hi, I’m Nikhilesh 👋",
  lines: ["Videos that stop", "the scroll."],
  accent: "Websites that get the call.",
  intro:
    "I edit and animate short videos (reels, ads, 3D explainers and brand films) and I design and build websites. Need one, or both? You’re in the right place.",
};

/*
 * Videos shown in the shelf, in order. Pick your favourites by editing this list.
 * Any id from content/videos.mjs with a playable file works.
 */
export const featured = [
  ["shantilal-outside-that-door", "Brand film"],
  ["shantilal-effort-trailer", "Hype trailer"],
  ["lab-1000-bc", "3D explainer"],
  ["pro-dental-veneers", "Explainer reel"],
  ["event-andrew-19th", "Event promo"],
  ["shantilal-knee-14", "3D motion graphics"],
  ["lab-mars", "3D explainer"],
  ["shantilal-9pm-te", "Telugu reel"],
  ["shantilal-trust-editorial", "Editorial reel"],
  ["lab-airbag", "Motion test"],
  ["shantilal-rare-spine", "Story edit"],
  ["pro-dental-smile-care", "Explainer reel"],
  ["lab-tiffin", "Hindi short"],
  ["shantilal-knee-15", "3D motion graphics"],
].map(([id, kind]) => {
  const v = videos.find((x) => x.id === id);
  if (!v || v.media.type !== "video") throw new Error(`Featured video "${id}" has no playable file`);
  return { id, kind, title: v.title.replace(/\s*×\s*Shantilal/, ""), duration: v.duration, summary: v.summary, src: v.media.src, poster: v.media.poster };
});

export const videoCount = videos.length;

/*
 * Websites. Add the live link in `url` (for example "https://bassik.in") and it becomes a "Visit site" button.
 * Drop a screenshot at public/media/sites/previews/<id>.webp (16:10 works best) and it replaces the logo preview.
 */
export const sites = [
  { id: "shantilal", name: "Shantilal Hospital", what: "Hospital website with doctors, departments, a staff area and an ads-insights panel.", stack: ["Next.js", "Prisma", "Clerk", "GSAP"], url: null },
  { id: "bassik", name: "Bassik", what: "Growth-agency site plus one reservations hub for a dozen venues, with WhatsApp confirmations.", stack: ["Next.js", "Prisma", "NextAuth"], url: "https://bassik.in" },
  { id: "tribeca", name: "Tribeca Cafe", what: "Café site with event tickets, loyalty points, payments and an admin area.", stack: ["Next.js", "Prisma", "Clerk"], url: null },
  { id: "clubrogue", name: "Club Rogue", what: "Table booking for three outlets, with online confirmation fees.", stack: ["Next.js", "Prisma", "Razorpay"], url: null },
  { id: "prodental", name: "Pro Dental", what: "Dental implant clinic website with an admin area.", stack: ["Next.js", "Prisma"], url: null },
  { id: "firefly", name: "Firefly", what: "Telugu club site for food, DJs and party nights.", stack: ["Next.js", "Framer Motion"], url: null },
  { id: "kiik69", name: "KIIK 69 Sports Bar", what: "Sports bar website with a structured, easy-to-update menu.", stack: ["Next.js", "Prisma"], url: null },
  { id: "jsliveevents", name: "JS Live Events", what: "Website for an LED, live-streaming and drone event company.", stack: ["Next.js", "Framer Motion"], url: null },
  { id: "mirchixpress", name: "Mirchi Xpress", what: "Catering website with a checked enquiry form.", stack: ["Next.js", "Zod"], url: null },
  { id: "hopcity", name: "Hopcity Brew Co.", what: "Coming-soon page with a waitlist.", stack: ["Next.js", "PostgreSQL"], url: null },
  { id: "skyhy", name: "SkyHy Live", what: "Animated launch page for a rooftop venue.", stack: ["Next.js", "Framer Motion"], url: null },
  { id: "alehouse", name: "Alehouse", what: "Themed holding site with a carousel and motion.", stack: ["Next.js", "Framer Motion"], url: null },
  { id: "avocart", name: "Avocart", what: "Launch page with an editable admin and subscriber export.", stack: ["Next.js", "PostgreSQL"], url: null },
];

export const about = {
  title: "Story first, then the craft.",
  body: [
    "I’m a creative technologist from Hyderabad. I love the moment a rough idea becomes something people actually stop for, whether that’s a 30-second reel or a site that takes bookings.",
    "I write, edit and animate videos in English, Telugu and Hindi, and I build the websites those videos point to. My motion work is made in code, so every frame stays editable and quick to change.",
  ],
  passion: "Making a stranger care in the first three seconds.",
};

export const skills = [
  { icon: "film", title: "Video editing", body: "Reels, ads and brand films with tight pacing, captions, sound design and colour." },
  { icon: "cube", title: "Motion & 3D", body: "Animated explainers, 3D scenes and kinetic type that make ideas easy to follow." },
  { icon: "code", title: "Websites", body: "Fast, good-looking sites with bookings, payments, ticketing and admin panels." },
  { icon: "spark", title: "Content strategy", body: "Series ideas, hooks and ad cuts planned around what your customers ask." },
];

export const tools = [
  "Remotion", "HyperFrames", "Three.js", "GSAP", "FFmpeg", "ElevenLabs",
  "Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Razorpay", "Clerk", "Framer Motion",
];

/* Add your real details here; empty ones show as placeholders on the page. */
export const contact = {
  phone: null, // "+91 ..."
  whatsapp: null, // "91XXXXXXXXXX" (digits only)
  email: null,
  instagram: null,
};
