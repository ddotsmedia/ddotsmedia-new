/**
 * CMS read failure policy.
 * - Production (CMS_STRICT=1, set by the deploy workflow): rethrow, so an ISR regeneration fails and
 *   Next keeps serving the last good page instead of caching an empty "coming soon" copy after a
 *   transient database error.
 * - Build and CI (no database): return the fallback so pages still render.
 */
export function cmsFallback<T>(label: string, err: unknown, fallback: T): T {
  console.error(`[cms] ${label} failed:`, err);
  if (process.env.CMS_STRICT === "1" && process.env.NEXT_PHASE !== "phase-production-build") {
    throw err instanceof Error ? err : new Error(`${label} failed`);
  }
  return fallback;
}
