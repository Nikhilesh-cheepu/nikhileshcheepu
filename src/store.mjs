import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";

/** Local message store. Messages stay on this machine; nothing is forwarded. */
export function openStore(path) {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      topic TEXT NOT NULL,
      message TEXT NOT NULL
    )`);
  const insert = db.prepare("INSERT INTO messages (created_at, name, email, topic, message) VALUES (?, ?, ?, ?, ?)");
  const list = db.prepare("SELECT id, created_at, name, email, topic, message FROM messages ORDER BY id DESC LIMIT ?");
  const count = db.prepare("SELECT COUNT(*) AS n FROM messages");

  return {
    save({ name, email, topic, message }) {
      const result = insert.run(new Date().toISOString(), name, email, topic, message);
      return Number(result.lastInsertRowid);
    },
    list(limit = 50) {
      return list.all(limit);
    },
    count() {
      return Number(count.get().n);
    },
    close() {
      db.close();
    },
  };
}
