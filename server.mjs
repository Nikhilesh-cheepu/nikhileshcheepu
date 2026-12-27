import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { createApp } from "./src/app.mjs";
import { openStore } from "./src/store.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 4321);
const dataPath = process.env.DATA_PATH || join(root, ".data", "messages.db");

const store = openStore(dataPath);
const app = createApp({
  store,
  publicDir: join(root, "public"),
  log: process.env.QUIET ? () => {} : (line) => console.log(line),
});

const server = createServer(app);
server.listen(port, host, () => {
  console.log(`Portfolio running at http://${host}:${port}/`);
  console.log(`Contact messages are stored locally in ${dataPath} and are not forwarded anywhere.`);
});

const shutdown = () => {
  server.close(() => {
    store.close();
    process.exit(0);
  });
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
