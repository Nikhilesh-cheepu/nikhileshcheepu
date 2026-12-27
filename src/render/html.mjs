const RAW = Symbol("raw");

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

export const raw = (value) => ({ [RAW]: true, value: String(value) });

const serialize = (value) => {
  if (value == null || value === false) return "";
  if (Array.isArray(value)) return value.map(serialize).join("");
  if (typeof value === "object" && value[RAW]) return value.value;
  return escape(value);
};

/** Tagged template that escapes every interpolation unless it is wrapped in raw() or produced by html``. */
export const html = (strings, ...values) =>
  raw(strings.reduce((out, string, i) => out + string + (i < values.length ? serialize(values[i]) : ""), ""));

export const toString = (fragment) => serialize(fragment);
