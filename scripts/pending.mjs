// Lists every item in the content file still marked as needing confirmation.
import * as content from "../content/portfolio.mjs";

export function collectPending(value, path = [], found = []) {
  if (!value || typeof value !== "object") return found;
  if (value.pending === true) {
    found.push({ path: path.join("."), note: value.note });
    return found;
  }
  for (const [key, child] of Object.entries(value)) {
    const label = Array.isArray(value) && child?.slug ? child.slug : key;
    collectPending(child, [...path, label], found);
  }
  return found;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const items = collectPending(Object.fromEntries(Object.entries(content).filter(([k]) => k !== "pending")));
  console.log(`${items.length} item(s) to confirm:\n`);
  for (const item of items) console.log(`- ${item.path}\n  ${item.note}`);
}
