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
