# Cheepu Nikhilesh — portfolio

A one-page portfolio for Cheepu Nikhilesh: an AI-builder hook, side-scrolling videos and websites, services, about and contact. It has no dependencies; it runs on Node's built-in `http`, `sqlite` and test runner.

## Edit the page

Everything visible lives in [`content/site.mjs`](content/site.mjs):

- `hook`: headline, intro and the chips under it.
- `featured`: the videos in the side-scrolling row, in order. Use any id from `content/videos.mjs`.
- `sites`: each website, in order. Put the live address in `url` to make the card a link; leave it `null` for "Link coming soon".
- `services`, `about`: the "What I do" cards and the short about block.
- `contact`: phone, WhatsApp number (digits only), the ready-made WhatsApp message and email.

Website screenshots: `public/media/sites/previews/<id>.webp` (1280×800 captures scaled to 960×600) fill the laptop screen; without one, the logo shows on the brand colour.

Videos: a card plays silently while it's on screen, and tapping it opens the video with sound, but only when its file exists in `public/media/work/`. Until then the card shows its poster. To rebuild the files from the original exports, run `node scripts/import-media.mjs --featured` (needs ffmpeg; the originals are only read).

## Run it

Requires Node 22.13 or newer (built with Node 26).

```sh
npm start          # http://127.0.0.1:4321/
npm run dev        # same, restarting when server files change
npm test           # unit, rendering, accessibility-markup and HTTP tests
npm run build      # static copy in dist/ (contact form needs the server)
npm run inbox      # print messages saved by the contact form
```

Environment variables: `PORT` (default `4321`), `HOST` (default `127.0.0.1`), `DATA_PATH` (default `.data/messages.db`), `QUIET=1` to silence request logs.

## Contact form

The form validates input, rejects cross-origin posts, rate-limits by connection and has a honeypot field. Valid messages are saved to a local SQLite file in `.data/`.

**Delivery is not connected.** Nothing is emailed or forwarded, and the site tells visitors so. The API responds with `delivered: false`. To deliver messages, choose a provider and add it in `src/app.mjs` where the message is saved.

## Layout

| Path | Purpose |
| --- | --- |
| `content/site.mjs` | Everything shown on the page |
| `content/videos.mjs` | Full video inventory the shelf picks from |
| `src/render/` | Escaping template helper, layout, home, 404 and contact-result pages |
| `src/app.mjs` | Routes, security headers, static files, contact API |
| `src/contact.mjs`, `src/store.mjs` | Validation, rate limiting, SQLite storage |
| `public/` | CSS, scripts and optimised media |
| `test/` | `node:test` suites |
| `docs/` | Sources, design decisions and items to confirm |

## Before publishing

- Restore the video files (see above). The email address is confirmed as chnikhilesh5@gmail.com.
- Remove `<meta name="robots" content="noindex">` from `src/render/layout.mjs`.
- Choose a host and a contact delivery service. The server binds to `127.0.0.1` by default.
