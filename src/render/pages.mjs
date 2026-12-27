import { html } from "./html.mjs";
import { layout } from "./layout.mjs";
import { contactForm } from "./home.mjs";

export function renderNotFound() {
  return layout({
    title: "Page not found",
    description: "This page doesn’t exist.",
    path: "/404",
    bodyClass: "page-simple",
    body: html`
      <section class="simple-page" aria-labelledby="nf-title">
        <div class="shell">
          <p class="section-kicker">404</p>
          <h1 id="nf-title">Nothing on this frame.</h1>
          <p>The page you asked for isn’t here. Go back <a href="/">home</a> to see the videos and websites.</p>
        </div>
      </section>`,
  });
}

/** Result page for the no-JavaScript form submission path. */
export function renderContactResult({ ok, values, errors, message }) {
  return layout({
    title: ok ? "Message saved" : "Check your message",
    description: "Contact form result.",
    path: "/contact",
    bodyClass: "page-simple",
    body: html`
      <section class="simple-page contact" aria-labelledby="cr-title">
        <div class="shell contact-inner">
          <div class="contact-copy">
            <p class="section-kicker">Contact</p>
            <h1 id="cr-title">${ok ? "Message saved." : "Almost there."}</h1>
            <p role="status">${message}</p>
            <p><a href="/">Back to the portfolio</a></p>
          </div>
          ${ok ? "" : contactForm({ values, errors })}
        </div>
      </section>`,
  });
}
