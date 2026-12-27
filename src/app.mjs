import { createReadStream, statSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
import { renderHome } from "./render/home.mjs";
import { renderContactResult, renderNotFound } from "./render/pages.mjs";
import { createRateLimiter, validateContact } from "./contact.mjs";
import { me, featured, sites } from "../content/site.mjs";

const MIME = {
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".mp4": "video/mp4",
  ".txt": "text/plain; charset=utf-8",
};

export const SECURITY_HEADERS = {
  "Content-Security-Policy":
    "default-src 'self'; img-src 'self' data:; media-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; " +
    "font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "X-Frame-Options": "DENY",
};

const BODY_LIMIT = 16 * 1024;

export const DELIVERY_MESSAGE =
  "Your message is saved on this server. Email delivery isn’t connected yet, so it won’t be forwarded automatically.";

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function send(req, res, status, body, headers = {}) {
  res.writeHead(status, { ...SECURITY_HEADERS, ...headers });
  res.end(req.method === "HEAD" ? undefined : body);
}

const sendHtml = (req, res, status, markup) =>
  send(req, res, status, markup, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });

const sendJson = (req, res, status, value, headers = {}) =>
  send(req, res, status, JSON.stringify(value), { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers });

function readBody(req) {
  return new Promise((resolveBody, reject) => {
    const tooLarge = () => {
      req.removeAllListeners("data");
      req.resume();
      reject(new HttpError(413, "Message is too large."));
    };
    if (Number(req.headers["content-length"]) > BODY_LIMIT) return tooLarge();
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > BODY_LIMIT) return tooLarge();
      chunks.push(chunk);
    });
    req.on("end", () => resolveBody(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function sendStatic(req, res, publicDir, urlPath) {
  let relative;
  try {
    relative = decodeURIComponent(urlPath.slice("/assets/".length));
  } catch {
    return false;
  }
  const filePath = resolve(publicDir, relative);
  if (!filePath.startsWith(publicDir + sep) || relative.split(/[\\/]/).some((part) => part.startsWith("."))) return false;

  let stat;
  try {
    stat = statSync(filePath);
  } catch {
    return false;
  }
  if (!stat.isFile()) return false;

  const type = MIME[extname(filePath).toLowerCase()];
  if (!type) return false;
  const isMedia = /^(image|video)\//.test(type);
  const headers = {
    ...SECURITY_HEADERS,
    "Content-Type": type,
    "Cache-Control": isMedia ? "public, max-age=86400" : "no-cache",
    "Last-Modified": stat.mtime.toUTCString(),
    "Accept-Ranges": "bytes",
  };

  const range = req.headers.range && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
  if (range) {
    let start = range[1] === "" ? stat.size - Number(range[2]) : Number(range[1]);
    let end = range[1] !== "" && range[2] !== "" ? Number(range[2]) : stat.size - 1;
    if (range[1] === "" && range[2] === "") start = stat.size;
    end = Math.min(end, stat.size - 1);
    if (!(start >= 0 && start <= end)) {
      res.writeHead(416, { ...headers, "Content-Range": `bytes */${stat.size}` });
      res.end();
      return true;
    }
    res.writeHead(206, { ...headers, "Content-Range": `bytes ${start}-${end}/${stat.size}`, "Content-Length": end - start + 1 });
    if (req.method === "HEAD") res.end();
    else createReadStream(filePath, { start, end }).pipe(res);
    return true;
  }

  res.writeHead(200, { ...headers, "Content-Length": stat.size });
  if (req.method === "HEAD") res.end();
  else createReadStream(filePath).pipe(res);
  return true;
}

function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

async function handleContact(req, res, { store, limiter }) {
  if (!sameOrigin(req)) throw new HttpError(403, "Cross-origin submissions aren’t accepted.");

  const type = (req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
  const isForm = type === "application/x-www-form-urlencoded";
  if (type !== "application/json" && !isForm) throw new HttpError(415, "Send the form as JSON or a standard form post.");
  const wantsHtml = isForm && !(req.headers.accept || "").includes("application/json");

  const raw = await readBody(req);
  let input;
  try {
    input = isForm ? Object.fromEntries(new URLSearchParams(raw)) : JSON.parse(raw || "{}");
  } catch {
    throw new HttpError(400, "The form data couldn’t be read.");
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new HttpError(400, "The form data couldn’t be read.");

  const verdict = limiter.check(req.socket.remoteAddress || "unknown");
  if (!verdict.allowed) {
    const message = "Too many messages from this connection. Please try again later.";
    if (wantsHtml) return sendHtml(req, res, 429, renderContactResult({ ok: false, values: input, errors: {}, message }));
    return sendJson(req, res, 429, { ok: false, error: message }, { "Retry-After": String(verdict.retryAfter) });
  }

  const { ok, values, errors, spam } = validateContact(input);
  if (!ok) {
    const message = "Some details need another look.";
    if (wantsHtml) return sendHtml(req, res, 422, renderContactResult({ ok: false, values, errors, message }));
    return sendJson(req, res, 422, { ok: false, error: message, errors });
  }

  if (!spam) store.save(values);
  if (wantsHtml) return sendHtml(req, res, 201, renderContactResult({ ok: true, values, errors: {}, message: DELIVERY_MESSAGE }));
  return sendJson(req, res, 201, { ok: true, delivered: false, message: DELIVERY_MESSAGE });
}

export function createApp({ store, publicDir, limiter = createRateLimiter(), log = () => {} }) {
  const root = resolve(publicDir);

  return async function handle(req, res) {
    const started = Date.now();
    const url = new URL(req.url, "http://localhost");
    const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : "/";
    const method = req.method;
    res.on("finish", () => log(`${method} ${url.pathname} ${res.statusCode} ${Date.now() - started}ms`));

    try {
      if (path === "/api/contact") {
        if (method !== "POST") return send(req, res, 405, "", { Allow: "POST" });
        return await handleContact(req, res, { store, limiter });
      }

      if (method !== "GET" && method !== "HEAD") return send(req, res, 405, "", { Allow: "GET, HEAD" });

      if (path === "/") return sendHtml(req, res, 200, renderHome());

      if (path === "/api/health") return sendJson(req, res, 200, { ok: true });

      if (path === "/api/portfolio") {
        return sendJson(req, res, 200, {
          name: me.name,
          roles: me.roles,
          location: me.location,
          videos: featured.map(({ id, title, kind, duration, src }) => ({ id, title, kind, duration, src })),
          websites: sites.map(({ id, name, what, url }) => ({ id, name, what, url })),
        });
      }

      if (url.pathname.startsWith("/assets/") && sendStatic(req, res, root, url.pathname)) return;

      return sendHtml(req, res, 404, renderNotFound());
    } catch (error) {
      const status = error instanceof HttpError ? error.status : 500;
      if (status === 500) console.error(error);
      if (status === 413) res.shouldKeepAlive = false;
      if (!res.headersSent) sendJson(req, res, status, { ok: false, error: status === 500 ? "Something went wrong on the server." : error.message });
      if (status === 413) res.on("finish", () => req.destroy());
    }
  };
}

export const siteRoutes = () => ["/"];
