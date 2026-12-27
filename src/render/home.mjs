import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { html } from "./html.mjs";
import { layout } from "./layout.mjs";
import { me, hook, featured, videoCount, sites, about, skills, tools, contact } from "../../content/site.mjs";
import { heroReel } from "../../content/videos.mjs";
import { contactTopics } from "../../content/portfolio.mjs";

const publicDir = join(dirname(fileURLToPath(import.meta.url)), "../../public");
const asset = (path) => existsSync(join(publicDir, path.replace("/assets/", ""))) ? path : null;

const duration = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

const ICONS = {
  film: html`<path d="M4 5h16v14H4z M4 9h16 M4 15h16 M8 5v4 M12 5v4 M16 5v4 M8 15v4 M12 15v4 M16 15v4"/>`,
  cube: html`<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z M12 12l8-4.5 M12 12v9 M12 12L4 7.5"/>`,
  code: html`<path d="M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16"/>`,
  spark: html`<path d="M12 3v5 M12 16v5 M3 12h5 M16 12h5 M6 6l3 3 M15 15l3 3 M18 6l-3 3 M9 15l-3 3"/>`,
};
const icon = (name) => html`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

const hero = () => {
  const showcase = sites.find((s) => asset(`/assets/media/sites/${s.id}.webp`)) ?? sites[0];
  return html`
  <section class="hero" id="top" aria-labelledby="hero-title">
    <div class="blobs" aria-hidden="true"><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span><span class="blob b4"></span></div>
    <div class="shell hero-inner">
      <div class="hero-copy">
        <p class="hero-kicker" data-intro>${hook.kicker}</p>
        <h1 id="hero-title" class="hero-title" data-intro>
          ${hook.lines.map((l) => html`<span>${l}</span>`)}
          <span class="grad">${hook.accent}</span>
        </h1>
        <p class="hero-intro" data-intro>${hook.intro}</p>
        <div class="hero-actions" data-intro>
          <a class="btn btn-primary" href="#videos">Watch my videos</a>
          <a class="btn btn-ghost" href="#websites">See my websites</a>
        </div>
        <ul class="hero-roles" role="list" data-intro>
          ${me.roles.map((r) => html`<li>${r}</li>`)}
          <li>${me.location}</li>
        </ul>
      </div>
      <div class="scene" data-scene aria-hidden="true">
        <div class="scene-inner">
          <div class="shape cube"><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <span class="shape sphere s1"></span>
          <span class="shape sphere s2"></span>
          <span class="shape ring"></span>
          <span class="shape pill"></span>
          <div class="browser browser-hero site-theme-${showcase.id}">
            <div class="browser-bar"><i></i><i></i><i></i><span>${showcase.name.toLowerCase().replace(/[^a-z0-9]+/g, "")}.in</span></div>
            <div class="browser-view"><img src="/assets/media/sites/${showcase.id}.${showcase.id === "firefly" ? "svg" : "webp"}" alt="" width="320" height="180"></div>
          </div>
          <div class="phone">
            ${asset(heroReel.src)
              ? html`<video class="phone-video" muted playsinline loop preload="none" poster="${heroReel.poster}" data-hero-reel>
              <source src="${heroReel.src}" type="video/mp4">
            </video>`
              : html`<img class="phone-video" src="${heroReel.poster}" alt="" width="432" height="768">`}
          </div>
          <span class="tag tag-video">🎬 ${videoCount} videos</span>
          <span class="tag tag-web">💻 ${sites.length} websites</span>
        </div>
      </div>
    </div>
  </section>`;
};

const videoCard = (v, i) => {
  const media = html`
      <span class="vcard-media">
        <img src="${v.poster}" alt="" width="540" height="960" ${i > 3 ? html`loading="lazy"` : ""} decoding="async">
        ${asset(v.src) ? html`<span class="vcard-play" aria-hidden="true"></span>` : html`<span class="vcard-soon">Video coming soon</span>`}
        <span class="vcard-dur">${duration(v.duration)}</span>
      </span>
      <span class="vcard-kind">${v.kind}</span>`;
  return asset(v.src)
    ? html`
  <li class="vcard" data-tilt>
    <a class="vcard-link" href="${v.src}" data-clip data-title="${v.title}" data-description="${v.summary}" data-poster="${v.poster}">
      ${media}
      <span class="vcard-title">${v.title}<span class="visually-hidden">. Play video.</span></span>
    </a>
  </li>`
    : html`
  <li class="vcard is-soon" data-tilt>
    <div class="vcard-link">
      ${media}
      <span class="vcard-title">${v.title}</span>
    </div>
  </li>`;
};

const videosSection = () => html`
  <section class="videos" id="videos" aria-labelledby="videos-title">
    <div class="shell">
      <div class="section-head" data-reveal>
        <p class="section-kicker">Video editing &amp; motion</p>
        <h2 id="videos-title">Videos I’ve made</h2>
        <p class="section-sub">Tap any video to play it with sound. Swipe or use the arrows for more.</p>
      </div>
    </div>
    <div class="shelf" data-shelf>
      <button class="shelf-btn shelf-prev" type="button" data-shelf-prev aria-label="Previous videos" hidden>‹</button>
      <ul class="shelf-track" role="list" data-shelf-track>${featured.map(videoCard)}</ul>
      <button class="shelf-btn shelf-next" type="button" data-shelf-next aria-label="More videos" hidden>›</button>
    </div>
  </section>`;

const siteCard = (s) => {
  const preview = asset(`/assets/media/sites/previews/${s.id}.webp`);
  const logo = asset(`/assets/media/sites/${s.id}.webp`) ?? asset(`/assets/media/sites/${s.id}.svg`);
  const domain = s.url ? s.url.replace(/^https?:\/\//, "").replace(/\/$/, "") : null;
  return html`
  <li class="site" data-reveal>
    <div class="browser site-theme-${s.id}" data-tilt ${preview ? "" : html`aria-hidden="true"`}>
      <div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>${domain ?? "link coming soon"}</span></div>
      <div class="browser-view${preview ? " has-shot" : ""}">
        ${preview
          ? html`<img src="${preview}" alt="Screenshot of the ${s.name} website" width="1280" height="800" loading="lazy" decoding="async">`
          : logo
            ? html`<img src="${logo}" alt="" width="320" height="180" loading="lazy" decoding="async">`
            : html`<span class="browser-word">${s.name}</span>`}
      </div>
    </div>
    <div class="site-body">
      <h3>${s.name}</h3>
      <p>${s.what}</p>
      <ul class="chips" role="list">${s.stack.map((t) => html`<li>${t}</li>`)}</ul>
      ${s.url
        ? html`<a class="site-link" href="${s.url}" target="_blank" rel="noopener noreferrer">Visit site <span aria-hidden="true">↗</span><span class="visually-hidden"> (opens in a new tab)</span></a>`
        : html`<span class="site-link is-pending">Link coming soon</span>`}
    </div>
  </li>`;
};

const websitesSection = () => html`
  <section class="websites" id="websites" aria-labelledby="websites-title">
    <div class="shell">
      <div class="section-head" data-reveal>
        <p class="section-kicker">Web design &amp; development</p>
        <h2 id="websites-title">Websites I’ve built</h2>
        <p class="section-sub">Clinics, cafés, clubs and event companies, from launch pages to booking and payments.</p>
      </div>
      <ul class="site-grid" role="list">${sites.map(siteCard)}</ul>
    </div>
  </section>`;

const aboutSection = () => html`
  <section class="about" id="about" aria-labelledby="about-title">
    <div class="shell about-inner">
      <div class="about-badge" aria-hidden="true" data-reveal>
        <div class="badge-3d"><span>CN</span></div>
      </div>
      <div class="about-copy" data-reveal>
        <p class="section-kicker">About me</p>
        <h2 id="about-title">${about.title}</h2>
        ${about.body.map((p) => html`<p>${p}</p>`)}
        <p class="passion"><span>My passion</span>${about.passion}</p>
      </div>
    </div>
    <div class="shell">
      <h3 class="sub-title" data-reveal>What I do</h3>
      <ul class="skills" role="list">
        ${skills.map((s, i) => html`<li class="skill skill-${i + 1}" data-reveal data-tilt>${icon(s.icon)}<h4>${s.title}</h4><p>${s.body}</p></li>`)}
      </ul>
      <h3 class="sub-title" data-reveal>Tools I use</h3>
      <ul class="tools" role="list" data-reveal>${tools.map((t, i) => html`<li class="tool-${(i % 6) + 1}">${t}</li>`)}</ul>
    </div>
  </section>`;

const directLink = (label, emoji, href, value) =>
  value
    ? html`<a class="direct" href="${href}" ${href.startsWith("http") ? html`target="_blank" rel="noopener noreferrer"` : ""}><span aria-hidden="true">${emoji}</span><span>${label}<b>${value}</b></span></a>`
    : html`<span class="direct is-pending"><span aria-hidden="true">${emoji}</span><span>${label}<b>Add in content/site.mjs</b></span></span>`;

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
    <div class="shell contact-inner">
      <div class="contact-copy" data-reveal>
        <p class="section-kicker">Let’s work together</p>
        <h2 id="contact-title">Need a video or a website?</h2>
        <p>Tell me what you have in mind. I’ll reply with ideas, timing and a price.</p>
        <div class="directs">
          ${directLink("Call", "📞", `tel:${(contact.phone ?? "").replace(/\s+/g, "")}`, contact.phone)}
          ${directLink("WhatsApp", "💬", `https://wa.me/${contact.whatsapp ?? ""}`, contact.whatsapp ? "Message me" : null)}
          ${directLink("Email", "✉️", `mailto:${contact.email ?? ""}`, contact.email)}
        </div>
      </div>
      <div data-reveal>${contactForm()}</div>
    </div>
  </section>`;

export function renderHome() {
  return layout({
    path: "/",
    description: `${me.name}, video editor, motion designer and web developer in ${me.location}. Watch the videos and see the websites.`,
    body: html`${hero()}${videosSection()}${websitesSection()}${aboutSection()}${contactSection()}`,
  });
}
