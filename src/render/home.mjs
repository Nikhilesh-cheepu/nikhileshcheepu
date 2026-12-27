import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { html } from "./html.mjs";
import { layout } from "./layout.mjs";
import { me, hook, featured, sites, services, about, contact } from "../../content/site.mjs";
import { heroReel } from "../../content/videos.mjs";
import { contactTopics } from "../../content/portfolio.mjs";

const publicDir = join(dirname(fileURLToPath(import.meta.url)), "../../public");
const asset = (path) => existsSync(join(publicDir, path.replace("/assets/", ""))) ? path : null;

const duration = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
const domain = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const preview = (id) => asset(`/assets/media/sites/previews/${id}.webp`);
const logo = (id) => asset(`/assets/media/sites/${id}.webp`) ?? asset(`/assets/media/sites/${id}.svg`);

const ICONS = {
  bot: html`<path d="M12 3v3 M7 8h10a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3z M9 13h.01 M15 13h.01 M9.5 16.5h5"/>`,
  code: html`<path d="M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16"/>`,
  film: html`<path d="M4 5h16v14H4z M4 9h16 M4 15h16 M8 5v4 M12 5v4 M16 5v4 M8 15v4 M12 15v4 M16 15v4"/>`,
  ads: html`<path d="M4 10v4h3l6 4V6L7 10z M17 9a4 4 0 0 1 0 6 M19.5 6.5a8 8 0 0 1 0 11"/>`,
  search: html`<path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M16 16l4.5 4.5"/>`,
  share: html`<path d="M18 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M6 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M18 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M8.7 10.7l6.6-3.4 M8.7 13.3l6.6 3.4"/>`,
  briefcase: html`<path d="M4 8h16v11H4z M9 8V5h6v3 M4 13h16"/>`,
  plate: html`<path d="M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z M3 4v6a2 2 0 0 0 2 2v8 M3 4v4 M7 4v6a2 2 0 0 1-2 2 M21 4c-2 1-2 5-2 8h2v8"/>`,
  rocket: html`<path d="M14 4c3 0 6 3 6 6l-7 7-6-6z M7 11l-3 1 2 2 M13 17l-1 3-2-2 M8 16l-3 3 M15 9h.01"/>`,
  sound: html`<path d="M4 10v4h3l5 4V6l-5 4z M16 9.5a3.5 3.5 0 0 1 0 5 M18.5 7a7 7 0 0 1 0 10"/>`,
  whatsapp: html`<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z M9 9c0 3 3 6 6 6l1.2-1.4-2-1-.9.8c-1-.4-2.3-1.7-2.7-2.7l.8-.9-1-2z"/>`,
  phone: html`<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>`,
  mail: html`<path d="M3 6h18v12H3z M3 7l9 6 9-6"/>`,
  arrow: html`<path d="M7 17L17 7 M9 7h8v8"/>`,
};
const icon = (name, cls = "icon") => html`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

const whatsappHref = () => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`;

const browser = (s, cls) => html`<div class="browser ${cls}">
            <div class="browser-bar"><i></i><i></i><i></i><span>${domain(s.url ?? s.name)}</span></div>
            <div class="browser-view"><img src="${preview(s.id)}" alt="" width="960" height="600"></div>
          </div>`;

const hero = () => {
  const shots = sites.filter((s) => preview(s.id));
  const [front, back] = [shots[0], shots[2] ?? shots[1]];
  const posters = [featured[2], featured[4]].filter(Boolean);
  return html`
  <section class="hero" id="top" aria-labelledby="hero-title">
    <div class="blobs" aria-hidden="true"><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span></div>
    <div class="shell hero-inner">
      <div class="hero-copy">
        <p class="hero-kicker" data-intro>${hook.kicker}</p>
        <h1 id="hero-title" class="hero-title" data-intro>${hook.title} <span class="grad">${hook.accent}</span></h1>
        <p class="hero-intro" data-intro>${hook.intro}</p>
        <ul class="hero-chips" role="list" data-intro>${hook.chips.map((c) => html`<li>${c}</li>`)}</ul>
        <div class="hero-actions" data-intro>
          <a class="btn btn-primary" href="${whatsappHref()}" target="_blank" rel="noopener noreferrer">${icon("whatsapp", "btn-icon")}WhatsApp me<span class="visually-hidden"> (opens WhatsApp)</span></a>
          <a class="btn btn-ghost" href="#videos">See my work</a>
        </div>
      </div>
      <div class="scene" data-scene aria-hidden="true">
        <div class="scene-inner">
          <div class="shape cube"><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <span class="shape sphere s2"></span>
          <span class="shape ring"></span>
          <div class="stage stage-ai is-active" data-stage>
            <span class="orb"><b>AI</b></span>
            <div class="chat">
              <p class="bubble bubble-in">Table for 4 tonight?</p>
              <p class="bubble bubble-out">Booked for 8 PM ✓</p>
              <p class="bubble bubble-in">Can I see the menu?</p>
              <p class="bubble bubble-out">Sent on WhatsApp 📄</p>
            </div>
            <span class="tag">🤖 AI agents &amp; automations</span>
          </div>
          ${front
            ? html`<div class="stage stage-web" data-stage>
            ${back ? browser(back, "browser-back") : ""}
            ${browser(front, "browser-front")}
            <span class="tag">💻 Websites &amp; apps</span>
          </div>`
            : ""}
          <div class="stage stage-video" data-stage>
            ${posters.map((v, i) => html`<img class="poster poster-${i + 1}" src="${v.poster}" alt="" width="540" height="960">`)}
            <div class="phone">
              ${asset(heroReel.src)
                ? html`<video class="phone-video" muted playsinline loop preload="none" poster="${heroReel.poster}" data-hero-reel>
                <source src="${heroReel.src}" type="video/mp4">
              </video>`
                : html`<img class="phone-video" src="${heroReel.poster}" alt="" width="432" height="768">`}
            </div>
            <span class="tag">🎬 Videos &amp; motion</span>
          </div>
          <div class="scene-dots" data-scene-dots>${[...Array(front ? 3 : 2)].map((_, i) => html`<i${i === 0 ? html` class="is-active"` : ""}></i>`)}</div>
        </div>
      </div>
    </div>
  </section>`;
};

const rowHead = (id, title, label) => html`
    <div class="shell row-head">
      <h2 id="${id}-title" class="row-title">${title}</h2>
      <div class="row-arrows" data-shelf-arrows hidden>
        <button class="shelf-btn" type="button" data-shelf-prev aria-label="Previous ${label}">${"‹"}</button>
        <button class="shelf-btn" type="button" data-shelf-next aria-label="More ${label}">${"›"}</button>
      </div>
    </div>`;

const videoCard = (v, i) => {
  const lazy = i > 3 ? html`loading="lazy"` : "";
  if (!asset(v.src)) {
    return html`
  <li class="vcard is-still">
    <span class="vcard-media"><img src="${v.poster}" alt="${v.title} (${v.kind})" width="540" height="960" ${lazy} decoding="async"></span>
  </li>`;
  }
  return html`
  <li class="vcard">
    <a class="vcard-media" href="${v.src}" data-clip data-title="${v.title}" data-description="${v.summary}" data-poster="${v.poster}">
      <video class="vcard-video" muted playsinline loop preload="none" poster="${v.poster}" data-inline><source src="${v.src}" type="video/mp4"></video>
      <span class="vcard-dur" aria-hidden="true">${duration(v.duration)}</span>
      <span class="vcard-sound" aria-hidden="true">${icon("sound", "sound-icon")}</span>
      <span class="visually-hidden">Play ${v.title} with sound</span>
    </a>
  </li>`;
};

const videosSection = () => html`
  <section class="videos" id="videos" aria-labelledby="videos-title">
    ${rowHead("videos", "Videos I’ve made", "videos")}
    <div class="shelf" data-shelf>
      <ul class="shelf-track" role="list" data-shelf-track>${featured.map(videoCard)}</ul>
    </div>
  </section>`;

const siteCard = (s) => {
  const shot = preview(s.id);
  const mark = logo(s.id);
  const screen = html`
      <span class="laptop" aria-hidden="true">
        <span class="laptop-screen site-theme-${s.id}">
          <span class="laptop-view${shot ? " has-shot" : ""}">
            ${shot
              ? html`<img src="${shot}" alt="" width="960" height="600" loading="lazy" decoding="async">`
              : mark
                ? html`<img src="${mark}" alt="" width="320" height="180" loading="lazy" decoding="async">`
                : html`<span class="laptop-word">${s.name}</span>`}
          </span>
        </span>
        <span class="laptop-base"></span>
      </span>`;
  const meta = html`
      <div class="site-meta">
        <h3 class="site-name">${s.name}</h3>
        <p class="site-what">${s.what}</p>
        ${s.url
          ? html`<span class="site-url">${domain(s.url)} ${icon("arrow", "arrow-icon")}</span>`
          : html`<span class="site-url is-pending">Link coming soon</span>`}
      </div>`;
  return s.url
    ? html`<li class="site"><a class="site-card" href="${s.url}" target="_blank" rel="noopener noreferrer" data-tilt>${screen}${meta}<span class="visually-hidden"> (opens in a new tab)</span></a></li>`
    : html`<li class="site"><div class="site-card" data-tilt>${screen}${meta}</div></li>`;
};

const websitesSection = () => html`
  <section class="websites" id="websites" aria-labelledby="websites-title">
    ${rowHead("websites", "Websites I’ve built", "websites")}
    <div class="shelf" data-shelf>
      <ul class="shelf-track site-track" role="list" data-shelf-track>${sites.map(siteCard)}</ul>
    </div>
  </section>`;

const servicesSection = () => html`
  <section class="services" id="services" aria-labelledby="services-title">
    <div class="shell">
      <h2 id="services-title" class="row-title" data-reveal>What I do</h2>
      <ul class="service-grid" role="list">
        ${services.map((s, i) => html`<li class="service service-${i + 1}" data-reveal data-tilt>${icon(s.icon)}<h3>${s.title}</h3><p>${s.body}</p></li>`)}
      </ul>
    </div>
  </section>`;

const aboutSection = () => html`
  <section class="about" id="about" aria-labelledby="about-title">
    <div class="shell about-inner">
      <div class="about-badge" aria-hidden="true" data-reveal><div class="badge-3d"><span>CN</span></div></div>
      <div class="about-copy" data-reveal>
        <h2 id="about-title">${about.title}</h2>
        <p>${about.body}</p>
        <ul class="facts" role="list">${about.facts.map((f) => html`<li>${icon(f.icon)}<span>${f.text}</span></li>`)}</ul>
      </div>
    </div>
  </section>`;

export const contactForm = ({ values = {}, errors = {} } = {}) => html`
  <form class="contact-form" action="/api/contact" method="post" novalidate data-contact-form>
    <div class="field${errors.name ? " has-error" : ""}">
      <label for="cf-name">Your name</label>
      <input id="cf-name" name="name" type="text" autocomplete="name" required maxlength="100" value="${values.name ?? ""}"
        aria-describedby="cf-name-error" ${errors.name ? html`aria-invalid="true"` : ""}>
      <p class="field-error" id="cf-name-error">${errors.name ?? ""}</p>
    </div>
    <div class="field${errors.email ? " has-error" : ""}">
      <label for="cf-email">Email</label>
      <input id="cf-email" name="email" type="email" autocomplete="email" required maxlength="200" value="${values.email ?? ""}"
        aria-describedby="cf-email-error" ${errors.email ? html`aria-invalid="true"` : ""}>
      <p class="field-error" id="cf-email-error">${errors.email ?? ""}</p>
    </div>
    <fieldset class="field topic-field${errors.topic ? " has-error" : ""}" aria-describedby="cf-topic-error">
      <legend>I need</legend>
      <div class="topic-options">
        ${contactTopics.map((t, i) => html`
          <label class="topic"><input type="radio" name="topic" value="${t}" ${(values.topic ?? contactTopics[0]) === t ? "checked" : ""} ${i === 0 ? "required" : ""}><span>${t}</span></label>`)}
      </div>
      <p class="field-error" id="cf-topic-error">${errors.topic ?? ""}</p>
    </fieldset>
    <div class="field${errors.message ? " has-error" : ""}">
      <label for="cf-message">Tell me about it</label>
      <textarea id="cf-message" name="message" rows="4" required minlength="10" maxlength="4000"
        aria-describedby="cf-message-error" ${errors.message ? html`aria-invalid="true"` : ""}>${values.message ?? ""}</textarea>
      <p class="field-error" id="cf-message-error">${errors.message ?? ""}</p>
    </div>
    <div class="field-trap" aria-hidden="true">
      <label for="cf-website">Leave this empty</label>
      <input id="cf-website" name="website" type="text" tabindex="-1" autocomplete="off">
    </div>
    <div class="form-actions">
      <button class="btn btn-primary" type="submit">Send message</button>
      <p class="form-status" role="status" aria-live="polite" data-form-status></p>
    </div>
    <p class="form-note">Messages are saved on this site’s server for now; email delivery isn’t connected yet.</p>
  </form>`;

const contactSection = () => html`
  <section class="contact" id="contact" aria-labelledby="contact-title">
    <div class="shell contact-inner" data-reveal>
      <h2 id="contact-title">Let’s build something.</h2>
      <p>Website, app, AI agent, automation, video or ads. Message me and tell me what you need.</p>
      <div class="directs">
        <a class="direct direct-wa" href="${whatsappHref()}" target="_blank" rel="noopener noreferrer">${icon("whatsapp")}<span>WhatsApp<b>${contact.phone}</b></span><span class="visually-hidden"> (opens WhatsApp with a message ready)</span></a>
        <a class="direct" href="tel:${contact.phone.replace(/\s+/g, "")}">${icon("phone")}<span>Call<b>${contact.phone}</b></span></a>
        <a class="direct" href="mailto:${contact.email}?subject=${encodeURIComponent("Project enquiry")}">${icon("mail")}<span>Email<b>${contact.email}</b></span></a>
      </div>
    </div>
  </section>`;

export function renderHome() {
  return layout({
    path: "/",
    description: `${me.name} builds with AI: agents, automations, websites, apps and videos, plus Google Ads, SEO and SMO. Based in ${me.location}.`,
    body: html`${hero()}${videosSection()}${websitesSection()}${servicesSection()}${aboutSection()}${contactSection()}`,
  });
}
