import { getPayload } from "payload";
import config from "@payload-config";

export const RATE_LIMIT = 5;
export const RATE_WINDOW_MS = 15 * 60 * 1000;

/**
 * Counts one request for `key` in a fixed 15-minute window, backed by the `rate-limits` collection.
 * Returns false when the limit (5 per window unless `limit` is given) is exceeded. Fails open only if the DB is unreachable,
 * and logs it.
 */
export async function consumeRateLimit(key: string, limit: number = RATE_LIMIT): Promise<boolean> {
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
    if (doc.count >= limit) return false;
    await payload.update({ collection: "rate-limits", id: doc.id, data: { count: doc.count + 1 } });
    return true;
  } catch (err) {
    console.error("[rate-limit] store unavailable:", err instanceof Error ? err.message : err);
    return true;
  }
}

/**
 * Client IP as recorded by our own proxy. The proxy appends the address it saw to X-Forwarded-For, so the LAST
 * entry is the trustworthy one; earlier entries are whatever the visitor chose to send and must not be used as a key.
 */
export function clientIp(headers: Headers): string {
  const forwarded = (headers.get("x-forwarded-for") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  return forwarded[forwarded.length - 1] || headers.get("x-real-ip")?.trim() || "unknown";
}
