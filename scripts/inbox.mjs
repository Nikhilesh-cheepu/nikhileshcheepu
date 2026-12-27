// Prints contact messages saved by the local server. Read-only.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { openStore } from "../src/store.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = process.env.DATA_PATH || join(root, ".data", "messages.db");

if (!existsSync(dataPath)) {
  console.log("No messages yet. The inbox is created when the first message is saved.");
  process.exit(0);
}

const store = openStore(dataPath);
const messages = store.list(Number(process.argv[2]) || 50);
console.log(`${store.count()} message(s) in ${dataPath}\n`);
for (const m of messages) {
  console.log(`#${m.id}  ${m.created_at}  ${m.topic}`);
  console.log(`From: ${m.name} <${m.email}>`);
  console.log(m.message.replace(/^/gm, "  "));
  console.log("");
}
store.close();
