import { getPayload } from "payload";
import config from "@payload-config";

export const RATE_LIMIT = 5;
export const RATE_WINDOW_MS = 15 * 60 * 1000;

/**
 * Counts one request for `key` in a fixed 15-minute window, backed by the `rate-limits` collection.
 * Returns false when the limit (5 per window) is exceeded. Fails open only if the DB is unreachable,
 * and logs it.
 */
export async function consumeRateLimit(key: string): Promise<boolean> {
  try {
    const payload = await getPayload({ config });
    const now = Date.now();
    const found = await payload.find({ collection: "rate-limits", where: { key: { equals: key } }, limit: 1, depth: 0 });
    const doc = found.docs[0] as { id: number | string; count: number; resetAt: string } | undefined;

    if (!doc || new Date(doc.resetAt).getTime() <= now) {
      const data = { key, count: 1, resetAt: new Date(now + RATE_WINDOW_MS).toISOString() };
      if (doc) await payload.update({ collection: "rate-limits", id: doc.id, data });
      else await payload.create({ collection: "rate-limits", data });
      return true;
    }
    if (doc.count >= RATE_LIMIT) return false;
    await payload.update({ collection: "rate-limits", id: doc.id, data: { count: doc.count + 1 } });
    return true;
  } catch (err) {
    console.error("[rate-limit] store unavailable:", err instanceof Error ? err.message : err);
    return true;
  }
}

/** Best-effort client IP from proxy headers. */
export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
}
