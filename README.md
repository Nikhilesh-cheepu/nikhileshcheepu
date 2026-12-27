# Cheepu Nikhilesh — portfolio

A one-page portfolio for Cheepu Nikhilesh: hook, videos, websites, about and contact. It has no dependencies; it runs on Node's built-in `http`, `sqlite` and test runner.

## Edit the page

Everything visible lives in [`content/site.mjs`](content/site.mjs):

- `hook`: headline and intro.
- `featured`: the videos in the shelf, in order. Use any id from `content/videos.mjs`.
- `sites`: each website. Put the live address in `url` to show a "Visit site" button; leave it `null` for "Link coming soon".
- `about`, `skills`, `tools`: the about section.
- `contact`: phone, WhatsApp and email. Empty ones show as placeholders.

Website screenshots: save them as `public/media/sites/previews/<id>.webp` (16:10) and they replace the logo preview automatically.

Videos: a card plays only when its file exists in `public/media/work/`. Otherwise it shows the poster with "Video coming soon". To rebuild the files from the original exports, run `node scripts/import-media.mjs --featured` (needs ffmpeg; the originals are only read).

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

- Add website links, screenshots and contact details in `content/site.mjs`; check the hook and about copy.
- Remove `<meta name="robots" content="noindex">` from `src/render/layout.mjs`.
- Choose a host and a contact delivery service. The server binds to `127.0.0.1` by default.
