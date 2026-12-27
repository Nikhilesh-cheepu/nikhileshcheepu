import { contactTopics } from "../content/portfolio.mjs";

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

export const LIMITS = { name: 100, email: 200, messageMin: 10, messageMax: 4000 };

const clean = (value) => (typeof value === "string" ? value.replace(/\r\n?/g, "\n").trim() : "");

/** Returns { ok, values, errors, spam }. Error messages are written for the visitor. */
export function validateContact(input = {}) {
  const values = {
    name: clean(input.name).replace(/\s+/g, " "),
    email: clean(input.email).toLowerCase(),
    topic: clean(input.topic) || contactTopics[0],
    message: clean(input.message),
  };
  const errors = {};

  if (!values.name) errors.name = "Please add your name.";
  else if (values.name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`;

  if (!values.email) errors.email = "Please add an email address so you can be reached.";
  else if (values.email.length > LIMITS.email || !EMAIL.test(values.email)) errors.email = "That email address doesn’t look complete.";

  if (!contactTopics.includes(values.topic)) errors.topic = "Please choose one of the listed topics.";

  if (values.message.length < LIMITS.messageMin) errors.message = `Please write at least ${LIMITS.messageMin} characters.`;
  else if (values.message.length > LIMITS.messageMax) errors.message = `Please keep the message under ${LIMITS.messageMax} characters.`;

  const spam = clean(input.website).length > 0;
  return { ok: Object.keys(errors).length === 0, values, errors, spam };
}

/** Fixed-window limiter keyed by client address. Memory only; resets on restart. */
export function createRateLimiter({ limit = 5, windowMs = 10 * 60 * 1000, now = Date.now } = {}) {
  const hits = new Map();
  return {
    check(key) {
      const t = now();
      const entry = hits.get(key);
      if (!entry || t - entry.start >= windowMs) {
        hits.set(key, { start: t, count: 1 });
        return { allowed: true, retryAfter: 0 };
      }
      entry.count += 1;
      if (entry.count > limit) return { allowed: false, retryAfter: Math.ceil((entry.start + windowMs - t) / 1000) };
      return { allowed: true, retryAfter: 0 };
    },
  };
}
