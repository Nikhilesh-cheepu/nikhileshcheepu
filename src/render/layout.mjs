import { html, toString } from "./html.mjs";
import { me } from "../../content/site.mjs";

export const nav = [
  { href: "/#videos", label: "Videos" },
  { href: "/#websites", label: "Websites" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
];

export function layout({ title, description, path = "/", body, bodyClass = "" }) {
  const fullTitle = title ? `${title} — ${me.name}` : `${me.name} — I build with AI`;
  return `<!doctype html>${toString(html`
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${fullTitle}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#fff6ee">
  <meta name="robots" content="noindex">
  <meta property="og:title" content="${fullTitle}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/styles.css">
  <script src="/assets/motion-pref.js"></script>
  <script src="/assets/app.js" defer></script>
</head>
<body class="${bodyClass}">
  <a class="skip" href="#main">Skip to content</a>
  <header class="masthead">
    <div class="shell masthead-inner">
      <a class="brand" href="/" aria-label="${me.name}, home"><span class="brand-mark">CN</span><span class="brand-name">${me.name}</span></a>
      <nav class="site-nav" aria-label="Main">
        <ul>${nav.map((item) => html`<li><a href="${item.href}">${item.label}</a></li>`)}</ul>
      </nav>
      <div class="masthead-tools">
        <button class="motion-toggle" type="button" aria-pressed="false" data-motion-toggle hidden title="Reduce motion">
          <span class="motion-dot" aria-hidden="true"></span><span class="visually-hidden" data-motion-label>Reduce motion</span>
        </button>
        <a class="btn btn-small" href="/#contact">Let’s talk</a>
      </div>
    </div>
  </header>
  <main id="main" tabindex="-1">
    ${body}
  </main>
  <footer class="site-footer">
    <div class="shell footer-inner">
      <span>© 2026 ${me.name} · ${me.location}</span>
      <a href="${path === "/" ? "#top" : "/"}">${path === "/" ? "Back to top ↑" : "Home"}</a>
    </div>
  </footer>
  <dialog class="clip-dialog" aria-labelledby="clip-title" aria-describedby="clip-description">
    <div class="clip-panel">
      <button class="clip-close" type="button" aria-label="Close video">×</button>
      <video class="clip-player" controls playsinline preload="none"></video>
      <div class="clip-copy"><h2 id="clip-title"></h2><p id="clip-description"></p></div>
    </div>
  </dialog>
</body>
</html>`)}`;
}
