// Everything on the one-page portfolio lives here. Edit this file to change the page.
import { videos } from "./videos.mjs";

export const me = {
  name: "Cheepu Nikhilesh",
  short: "Nikhilesh",
  location: "Hyderabad, India",
  roles: ["AI builder", "Websites & apps", "Videos & motion", "Digital marketing"],
};

export const hook = {
  kicker: "Hi, I’m Nikhilesh 👋",
  title: "I build things",
  accent: "with AI.",
  intro: "AI agents, automations, websites, apps and videos, made with whatever AI tool is newest and best for the job.",
  chips: ["AI agents", "Automations", "Websites", "Apps", "Videos", "Google Ads", "SEO & SMO"],
};

/*
 * Videos in the side-scrolling row, in order. Any id from content/videos.mjs works.
 * A card plays inline (muted) while on screen once its .mp4 is in public/media/work/.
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
 * Websites, shown in this order. `url` turns the card into a link.
 * A screenshot at public/media/sites/previews/<id>.webp (16:10) fills the laptop screen; otherwise the logo shows.
 */
export const sites = [
  { id: "shantilal", name: "Shantilal Hospital", what: "24/7 hospital site with doctors, departments and bookings.", url: "https://shantilalhospital.in" },
  { id: "prodental", name: "Pro Dental", what: "Dental implant clinic site with an admin area.", url: "https://prodentalclinics.com" },
  { id: "tribeca", name: "Tribeca Cafe", what: "Café site with event tickets, loyalty and payments.", url: "https://cafetribeca.in" },
  { id: "bassik", name: "Bassik", what: "Growth agency site and a reservations hub for venues.", url: "https://bassik.in" },
  { id: "clubrogue", name: "Club Rogue", what: "Table booking for three outlets.", url: "https://clubrogue.in" },
  { id: "hopcity", name: "Hopcity Brew Co.", what: "Rooftop microbrewery launch page with a guest list.", url: "https://hopcitybrew.co" },
  { id: "skyhy", name: "SkyHy Live", what: "Rooftop venue site with packages and reservations.", url: "https://www.skyhy.live" },
  { id: "alehouse", name: "Alehouse", what: "Pub site with menu, offers, tickets and table booking.", url: "https://www.alehouse.club" },
  { id: "kiik69", name: "KIIK 69 Sports Bar", what: "Sports bar site with an easy-to-update menu.", url: null },
  { id: "firefly", name: "Firefly", what: "Telugu club site for food, DJs and party nights.", url: null },
  { id: "jsliveevents", name: "JS Live Events", what: "LED, live-streaming and drone event company.", url: null },
  { id: "mirchixpress", name: "Mirchi Xpress", what: "Catering site with an enquiry form.", url: null },
  { id: "avocart", name: "Avocart", what: "Launch page with an editable admin.", url: null },
];

export const services = [
  { icon: "bot", title: "AI agents & automations", body: "Agents and workflows that answer, book, follow up and report for you." },
  { icon: "code", title: "Websites & apps", body: "Fast sites and web apps with bookings, payments and admin panels." },
  { icon: "film", title: "Videos & motion", body: "Reels, ads, 3D explainers and brand films, edited and animated." },
  { icon: "ads", title: "Google Ads", body: "Search and local campaigns set up, tracked and tuned." },
  { icon: "search", title: "SEO", body: "Pages people and search engines can find and understand." },
  { icon: "share", title: "SMO", body: "Social media pages, content and posting that stay consistent." },
];

export const about = {
  title: "Builder, agency owner, restaurant owner.",
  body: "I’m from Hyderabad and I build with AI every day. If a new AI tool drops, I’m trying it that week.",
  facts: [
    { icon: "briefcase", text: "I run an agency with multiple clients, including hospitality brands." },
    { icon: "plate", text: "I own a few restaurants, so I build for businesses like my own." },
    { icon: "rocket", text: "A new project of my own is on the way." },
  ],
};

export const contact = {
  phone: "+91 70138 84485",
  whatsapp: "917013884485",
  whatsappMessage: "Hi Nikhilesh, I saw your portfolio and I’d like to talk about a project.",
  email: "chnikhilesh5@gmail.com",
};
