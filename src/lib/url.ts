/** Normalises a user-entered website URL: adds https:// when missing, lowercases the host, drops hash and trailing slash. */
export function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const url = new URL(withScheme);
  url.hash = "";
  url.hostname = url.hostname.toLowerCase();
  let out = url.toString();
  if (url.pathname === "/" && !url.search) out = out.replace(/\/$/, "");
  return out;
}

/** Payload field validator: must be a well-formed https URL. */
export function validateHttpsUrl(value: unknown): true | string {
  if (typeof value !== "string" || !value.trim()) return "Live URL is required";
  try {
    const url = new URL(normalizeUrl(value));
    if (url.protocol !== "https:") return "Use an https:// address";
    if (!url.hostname.includes(".")) return "Enter a full domain, e.g. https://example.com";
    return true;
  } catch {
    return "Enter a valid URL, e.g. https://example.com";
  }
}

/** Base slug from the hostname: strip "www.", dots become dashes. */
export function slugFromHost(url: string): string {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return host
    .toLowerCase()
    .replace(/\./g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}
