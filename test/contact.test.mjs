import { test } from "node:test";
import assert from "node:assert/strict";
import { createRateLimiter, validateContact } from "../src/contact.mjs";
import { openStore } from "../src/store.mjs";
import { contactTopics } from "../content/portfolio.mjs";

const valid = { name: "  Asha   Rao ", email: "Asha@Example.com ", topic: contactTopics[1], message: "We need a launch reel in Telugu.\r\nThanks!" };

test("valid input is normalised", () => {
  const result = validateContact(valid);
  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.values.name, "Asha Rao");
  assert.equal(result.values.email, "asha@example.com");
  assert.equal(result.values.message, "We need a launch reel in Telugu.\nThanks!");
  assert.equal(result.spam, false);
});

test("missing and malformed fields return visitor-facing errors", () => {
  const result = validateContact({ name: "", email: "not-an-email", topic: "Crypto", message: "short" });
  assert.equal(result.ok, false);
  assert.deepEqual(Object.keys(result.errors).sort(), ["email", "message", "name", "topic"]);
});

test("length limits are enforced", () => {
  const result = validateContact({ ...valid, name: "x".repeat(101), message: "y".repeat(4001) });
  assert.ok(result.errors.name);
  assert.ok(result.errors.message);
});

test("non-string values are treated as empty", () => {
  const result = validateContact({ name: ["a"], email: { a: 1 }, message: 42 });
  assert.equal(result.ok, false);
  assert.ok(result.errors.name && result.errors.email && result.errors.message);
});

test("honeypot marks the submission as spam without failing validation", () => {
  const result = validateContact({ ...valid, website: "http://spam.example" });
  assert.equal(result.ok, true);
  assert.equal(result.spam, true);
});

test("topic defaults to the first option when omitted", () => {
  const { topic, ...rest } = valid;
  assert.equal(validateContact(rest).values.topic, contactTopics[0]);
});

test("rate limiter blocks after the limit and resets after the window", () => {
  let now = 0;
  const limiter = createRateLimiter({ limit: 2, windowMs: 1000, now: () => now });
  assert.equal(limiter.check("a").allowed, true);
  assert.equal(limiter.check("a").allowed, true);
  const blocked = limiter.check("a");
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.retryAfter, 1);
  assert.equal(limiter.check("b").allowed, true);
  now = 1000;
  assert.equal(limiter.check("a").allowed, true);
});

test("store saves and lists messages newest first", () => {
  const store = openStore(":memory:");
  store.save({ name: "One", email: "one@example.com", topic: "Something else", message: "First message here" });
  store.save({ name: "Two", email: "two@example.com", topic: "Something else", message: "Second message here" });
  assert.equal(store.count(), 2);
  assert.deepEqual(store.list().map((m) => m.name), ["Two", "One"]);
  store.close();
});
