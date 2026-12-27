# Decisions

## Stack
- **No dependencies.** Node's built-in `http`, `node:sqlite` and `node:test` do everything needed, so nothing had to be installed and there's no supply chain to audit.
- **Server-rendered HTML** from one content file. Pages work without JavaScript; scripts only add motion, the video dialog and an in-page form submit.
- **Static export** (`npm run build`) for hosts that serve files only. The contact form needs the Node server.

## Honesty rules
- Every claim lives in `content/portfolio.mjs`. Anything without evidence is wrapped in `pending()` and shown on the page as **To confirm**, so a draft can't be mistaken for a fact.
- Numbers on the site are counts from production logs and repositories, never audience or business results.
- Client media is withheld until permission is confirmed. Case studies use a designed tile in each project's palette.
- The contact form says plainly that delivery isn't connected, and the API returns `delivered: false`.
- Tests fail if an email address, phone number, `mailto:` link or common growth claim appears in rendered pages.

## Design
- The studio's "Luxury Editorial" language: obsidian `#07090e`, alabaster and paper backgrounds, and gold that is `#e8c27a` on dark and `#74561a` on paper. The vertical camera ruler and the "Make Move Build" watermark are carried over.
- System font stacks only (Avenir Next, Iowan Old Style, ui-monospace, Kohinoor Telugu), so no fonts are downloaded. Self-hosted fonts could be added later.
- Covers are 9:16, matching the work. On phones, cover rows become swipeable strips.

## Motion
- The motion preference is set before first paint (`public/motion-pref.js`). It comes from a saved choice or `prefers-reduced-motion`.
- Hero entrance, scroll reveals and pointer parallax run only when motion is on. Content is never hidden unless the motion flag is set, so it can't get stuck invisible.
- A header toggle lets visitors turn motion off, and the choice is remembered. In reduced mode every animation and transition is removed, and videos don't autoplay.

## Accessibility
- Skip link, landmarks, one `h1` per page, ordered headings, labelled controls, 44px targets and visible focus.
- The video plays in a native `dialog`. Focus moves to the close button and returns to the trigger.
- Form errors use `aria-invalid` and `aria-describedby`, the first invalid field gets focus, and status messages are announced.
- Colour tokens are tested for WCAG AA contrast. Forced-colours and print styles are included.

## Security
- A strict Content-Security-Policy (`'self'` only, no inline scripts or styles), plus `nosniff`, `X-Frame-Options: DENY`, `Permissions-Policy` and `Cross-Origin-Opener-Policy` headers.
- Contact posts must be same-origin and are capped at 16 KB. They are rate-limited to 5 per 10 minutes per connection and filtered with a honeypot.
- Static files are served from a whitelist of types. Dotfiles and path traversal are refused.
- The server binds to `127.0.0.1` by default. Messages are stored in `.data/`, which is gitignored.
