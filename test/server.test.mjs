import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { createApp } from "../src/app.mjs";
import { createRateLimiter } from "../src/contact.mjs";
import { openStore } from "../src/store.mjs";
import { sites } from "../content/site.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let server;
let base;
let store;

before(async () => {
  store = openStore(":memory:");
  const app = createApp({ store, publicDir: join(root, "public"), limiter: createRateLimiter({ limit: 6, windowMs: 60_000 }) });
  server = createServer(app);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  store.close();
});

const post = (body, headers = {}) =>
  fetch(`${base}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });

const goodMessage = { name: "Test Visitor", email: "visitor@example.com", topic: "Something else", message: "Hello from the automated test suite." };

test("home page renders with security headers", async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /text\/html/);
  assert.match(res.headers.get("content-security-policy"), /default-src 'self'/);
  assert.match(res.headers.get("content-security-policy"), /frame-ancestors 'none'/);
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  const html = await res.text();
  assert.match(html, /<title>Cheepu Nikhilesh/);
  assert.match(html, /<h1 id="hero-title"/);
  for (const id of ["videos", "websites", "about", "contact"]) assert.match(html, new RegExp(`<section class="[^"]*" id="${id}"`), id);
});

test("the portfolio API lists videos and websites", async () => {
  const res = await fetch(`${base}/api/portfolio`);
  const body = await res.json();
  assert.equal(body.name, "Cheepu Nikhilesh");
  assert.ok(body.videos.length >= 8);
  assert.deepEqual(body.websites.map((w) => w.id), sites.map((s) => s.id));
});

test("unknown routes return the 404 page", async () => {
  for (const path of ["/nope", "/work/unknown-project", "/assets/missing.css"]) {
    const res = await fetch(base + path);
    assert.equal(res.status, 404, path);
    assert.match(await res.text(), /Nothing on/);
  }
});

test("static assets are served with correct types", async () => {
  const css = await fetch(`${base}/assets/styles.css`);
  assert.equal(css.status, 200);
  assert.match(css.headers.get("content-type"), /text\/css/);
  const img = await fetch(`${base}/assets/media/channels/margin-lab-1.webp`);
  assert.equal(img.headers.get("content-type"), "image/webp");
  assert.match(img.headers.get("cache-control"), /max-age/);
});

test("video supports byte ranges", async () => {
  const res = await fetch(`${base}/assets/media/work/hero-reel.webp`, { headers: { Range: "bytes=0-99" } });
  assert.equal(res.status, 206);
  assert.match(res.headers.get("content-range"), /^bytes 0-99\/\d+$/);
  assert.equal((await res.arrayBuffer()).byteLength, 100);
  const bad = await fetch(`${base}/assets/media/work/hero-reel.webp`, { headers: { Range: "bytes=999999999-" } });
  assert.equal(bad.status, 416);
});

test("path traversal and dotfiles are refused", async () => {
  for (const path of ["/assets/..%2Fpackage.json", "/assets/%2e%2e/server.mjs", "/assets/..%5Cserver.mjs", "/assets/.hidden", "/assets/%E0%A4%A"]) {
    const res = await fetch(base + path);
    assert.equal(res.status, 404, path);
  }
});

test("HEAD works and other methods are rejected", async () => {
  const head = await fetch(`${base}/`, { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
  const del = await fetch(`${base}/`, { method: "DELETE" });
  assert.equal(del.status, 405);
  const getContact = await fetch(`${base}/api/contact`);
  assert.equal(getContact.status, 405);
  assert.equal(getContact.headers.get("allow"), "POST");
});

test("valid contact message is stored and reported as not delivered", async () => {
  const before = store.count();
  const res = await post(goodMessage);
  assert.equal(res.status, 201);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(body.delivered, false);
  assert.match(body.message, /isn’t connected/);
  assert.equal(store.count(), before + 1);
});

test("invalid contact message returns field errors and stores nothing", async () => {
  const before = store.count();
  const res = await post({ name: "", email: "x", message: "hi" });
  assert.equal(res.status, 422);
  const body = await res.json();
  assert.ok(body.errors.name && body.errors.email && body.errors.message);
  assert.equal(store.count(), before);
});

test("honeypot submissions look successful but are not stored", async () => {
  const before = store.count();
  const res = await post({ ...goodMessage, website: "spam" });
  assert.equal(res.status, 201);
  assert.equal(store.count(), before);
});

test("cross-origin, wrong type, malformed and oversized bodies are rejected", async () => {
  assert.equal((await post(goodMessage, { Origin: "https://evil.example" })).status, 403);
  assert.equal((await post(goodMessage, { Origin: "null" })).status, 403);
  assert.equal((await post("name=x", { "Content-Type": "text/plain" })).status, 415);
  assert.equal((await post("{not json")).status, 400);
  assert.equal((await post("[1,2]")).status, 400);
  const big = await post({ ...goodMessage, message: "x".repeat(20_000) });
  assert.equal(big.status, 413);
  assert.match((await big.json()).error, /too large/);
});

test("oversized bodies without a Content-Length still get a 413", async () => {
  const chunk = new TextEncoder().encode("x".repeat(8_000));
  let sent = 0;
  const body = new ReadableStream({
    pull(controller) {
      if (sent++ < 4) controller.enqueue(chunk);
      else controller.close();
    },
  });
  const res = await fetch(`${base}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body, duplex: "half" });
  assert.equal(res.status, 413);
});

test("no-JavaScript form posts get an HTML result page", async () => {
  const form = new URLSearchParams({ ...goodMessage, message: "Form post without JavaScript works." });
  const ok = await fetch(`${base}/api/contact`, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "text/html" }, body: form });
  assert.equal(ok.status, 201);
  assert.match(await ok.text(), /Message saved\./);

  const bad = await fetch(`${base}/api/contact`, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "text/html" }, body: new URLSearchParams({ name: "<script>x</script>", email: "", message: "" }) });
  assert.equal(bad.status, 422);
  const html = await bad.text();
  assert.match(html, /aria-invalid="true"/);
  assert.doesNotMatch(html, /<script>x<\/script>/);
  assert.match(html, /&lt;script&gt;x&lt;\/script&gt;/);
});

test("rate limiting kicks in", async () => {
  let last;
  for (let i = 0; i < 8; i++) last = await post(goodMessage);
  assert.equal(last.status, 429);
  assert.ok(Number(last.headers.get("retry-after")) > 0);
});
