// Guards the honesty rules (no invented links, contacts or numbers), real media, and accessible markup.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { renderHome } from "../src/render/home.mjs";
import { renderNotFound, renderContactResult } from "../src/render/pages.mjs";
import { featured, sites, contact, skills, tools } from "../content/site.mjs";
import { videos } from "../content/videos.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const file = (ref) => join(root, "public", ref.replace("/assets/", ""));
const pages = () => [
  ["/", renderHome()],
  ["/404", renderNotFound()],
  ["/contact", renderContactResult({ ok: false, values: {}, errors: { name: "Please add your name." }, message: "Some details need another look." })],
];

test("the page is one simple story: hook, videos, websites, about, contact", () => {
  const home = renderHome();
  const order = ["hero-title", "videos-title", "websites-title", "about-title", "contact-title"].map((id) => home.indexOf(`id="${id}"`));
  assert.ok(order.every((i) => i > 0), "all sections present");
  assert.deepEqual([...order].sort((a, b) => a - b), order, "sections in order");
  assert.doesNotMatch(home, /href="\/work\//, "no client case-study pages");
});

test("featured videos play only when the file exists, otherwise say so", () => {
  assert.ok(featured.length >= 8);
  const home = renderHome();
  for (const v of featured) {
    assert.ok(existsSync(file(v.poster)), `${v.id} poster`);
    if (existsSync(file(v.src))) assert.match(home, new RegExp(`href="${v.src}" data-clip`), v.id);
    else assert.doesNotMatch(home, new RegExp(`href="${v.src}"`), `${v.id} is not linked while its file is missing`);
  }
  const missing = featured.filter((v) => !existsSync(file(v.src))).length;
  assert.equal((home.match(/Video coming soon/g) || []).length, missing);
  assert.ok(!featured.some((v) => v.id === "event-jamspot"), "the promo with a phone number burned in stays out");
});

test("websites only link where a real address is known", () => {
  const home = renderHome();
  for (const s of sites) {
    assert.match(home, new RegExp(`<h3>${s.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</h3>`), s.name);
    if (s.url) assert.match(s.url, /^https:\/\//, s.name);
  }
  const external = [...home.matchAll(/<a\b[^>]*href="(https?:[^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(external.sort(), sites.filter((s) => s.url).map((s) => s.url).sort(), "no invented links");
  assert.equal((home.match(/Link coming soon/g) || []).length, sites.filter((s) => !s.url).length);
});

test("contact details are never invented", () => {
  const home = renderHome();
  for (const [key, value] of Object.entries(contact)) {
    if (value) assert.ok(home.includes(value), `${key} shown when supplied`);
  }
  if (!contact.phone) assert.doesNotMatch(home, /href="tel:/);
  if (!contact.email) assert.doesNotMatch(home, /href="mailto:/);
  const text = home.replace(/<[^>]+>/g, " ");
  assert.doesNotMatch(text, /\b[6-9]\d{9}\b/, "no phone numbers from source material");
  assert.doesNotMatch(text, /[\w.+-]+@[\w-]+\.[a-z]{2,}/i, "no email addresses");
});

test("counts shown on the page come from the data", () => {
  const home = renderHome();
  assert.match(home, new RegExp(`${videos.length} videos`));
  assert.match(home, new RegExp(`${sites.length} websites`));
  assert.ok(skills.length === 4 && tools.length >= 8);
});

test("no growth or performance claims slip into copy", () => {
  const all = pages().map(([, html]) => html.replace(/<[^>]+>/g, " ")).join(" ");
  assert.doesNotMatch(all, /\b\d+(\.\d+)?\s?(%|x)\s+(more|growth|increase|uplift|engagement|leads|reach)/i);
  assert.doesNotMatch(all, /\b(million|lakh|crore)\s+(views|followers|subscribers)/i);
  assert.doesNotMatch(all, /award-winning|world-class/i);
});

test("referenced media files exist", () => {
  const all = pages().map(([, html]) => html).join("\n");
  const refs = [...new Set([...all.matchAll(/(?:src|href|data-poster|poster)="(\/assets\/[^"]+)"/g)].map((m) => m[1]))];
  assert.ok(refs.length > 20);
  for (const ref of refs) assert.ok(existsSync(file(ref)), ref);
});

test("each page has one h1, ordered headings, lang and a skip link", () => {
  for (const [path, html] of pages()) {
    assert.match(html, /<html lang="en">/, path);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${path} h1 count`);
    assert.match(html, /class="skip" href="#main"/, path);
    let last = 0;
    for (const [, level] of html.matchAll(/<h([1-6])[\s>]/g)) {
      const n = Number(level);
      assert.ok(n <= last + 1 || last === 0, `${path}: h${n} after h${last}`);
      last = n;
    }
  }
});

test("images have alt text and dimensions", () => {
  for (const [path, html] of pages()) {
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
      assert.match(tag, /\balt="/, `${path}: ${tag}`);
      assert.match(tag, /\bwidth="\d+"/, `${path}: ${tag} width`);
      assert.match(tag, /\bheight="\d+"/, `${path}: ${tag} height`);
    }
  }
});

test("form controls are labelled and external links are safe", () => {
  for (const [path, html] of pages()) {
    for (const [, id] of html.matchAll(/<(?:input|textarea)[^>]*\bid="([^"]+)"/g)) {
      assert.match(html, new RegExp(`<label[^>]*for="${id}"`), `${path}: label for ${id}`);
    }
    for (const [tag] of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) assert.match(tag, /rel="noopener noreferrer"/, tag);
  }
});

test("no inline scripts or styles, so the strict CSP holds", () => {
  for (const [path, html] of pages()) {
    assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)[^>]*>/, `${path}: inline script`);
    assert.doesNotMatch(html, /\sstyle="/, `${path}: inline style`);
    assert.doesNotMatch(html, /\son[a-z]+="/, `${path}: inline handler`);
  }
});

const luminance = (hex) => {
  const [r, g, b] = hex.match(/\w\w/g).map((h) => parseInt(h, 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

test("colour tokens meet WCAG AA contrast", () => {
  const css = readFileSync(join(root, "public/styles.css"), "utf8");
  const token = (name) => css.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, "i"))[1];
  const pairs = [
    ["ink", "cream"], ["ink-soft", "cream"], ["ink-soft", "paper"], ["violet-deep", "paper"], ["violet", "paper"],
    ["pink", "paper"], ["paper", "violet-deep"], ["paper", "pink"], ["paper", "orange"], ["teal", "paper"], ["ink", "sun"],
  ];
  for (const [fg, bg] of pairs) {
    const ratio = contrast(token(fg), token(bg));
    assert.ok(ratio >= 4.5, `${fg} on ${bg}: ${ratio.toFixed(2)}`);
  }
});

test("motion is optional: reduced-motion handling and no autoplay without script", () => {
  const css = readFileSync(join(root, "public/styles.css"), "utf8");
  const pref = readFileSync(join(root, "public/motion-pref.js"), "utf8");
  assert.match(css, /:root\[data-motion="reduce"\][^{]*\*[^{]*\{[^}]*animation: none !important/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(pref, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(css, /^\s*\[data-intro\]\s*\{[^}]*opacity:\s*0/m, "content is never hidden without the motion flag");
  const home = renderHome();
  assert.doesNotMatch(home, /\sautoplay/);
  if (existsSync(file("/assets/media/work/hero-reel.mp4"))) assert.match(home, /<video class="phone-video" muted playsinline loop preload="none"/);
});
