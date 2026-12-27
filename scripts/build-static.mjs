// Writes a static copy of the site to dist/. The contact form needs the Node server,
// so in the static copy it reports that delivery isn't available.
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { renderHome } from "../src/render/home.mjs";
import { renderNotFound } from "../src/render/pages.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "dist");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const write = (path, markup) => {
  const file = join(out, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, markup);
};

write("index.html", renderHome());
write("404.html", renderNotFound());
cpSync(join(root, "public"), join(out, "assets"), { recursive: true });

console.log(`Static site written to ${out} (2 pages).`);
