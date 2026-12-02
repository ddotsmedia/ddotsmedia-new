import type { MediaDoc } from "@/lib/work";

/** Public URL of a populated Payload media relation, or null when not populated / no file. */
export function mediaUrl(m: MediaDoc | number | string | null | undefined): string | null {
  return m && typeof m === "object" && m.url ? m.url : null;
}

/** URL of a generated Payload image size (e.g. "thumbnail", "card"), falling back to the original. */
export function mediaSizeUrl(m: unknown, size: "thumbnail" | "card" | "hero"): string | null {
  if (!m || typeof m !== "object") return null;
  const doc = m as { url?: string | null; sizes?: Record<string, { url?: string | null } | undefined> };
  return doc.sizes?.[size]?.url ?? doc.url ?? null;
}

/**
 * Resized WebP of a local image via Next's image optimizer (cached on the server after the first hit).
 * Full-page screenshots are 300–700 KB originals but render in small frames; this cuts them to a fraction.
 * Widths must be in Next's default size list (384, 640, 828, 1080…).
 */
export function optimizedUrl(url: string | null | undefined, width: 384 | 640 | 828 | 1080): string | null {
  if (!url) return null;
  if (/\.(svg|gif)(\?|$)/i.test(url)) return url;
  if (url.startsWith("/_next/")) return url;
  // Pass through non-local URLs unless they are from our own CMS (ddotsmedia.com) which is in remotePatterns
  if (!url.startsWith("/") && !url.includes("ddotsmedia.com")) return url;
  return `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=75`;
}

/** srcset for an optimizedUrl() result, so phones pick a narrower file (e.g. 640 instead of 828). */
export function optimizedSrcSet(url: string | null | undefined, widths: (384 | 640 | 828 | 1080)[] = [640, 828]): string | undefined {
  if (!url || !url.startsWith("/_next/image")) return undefined;
  return widths.map((w) => `${url.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(", ");
}
