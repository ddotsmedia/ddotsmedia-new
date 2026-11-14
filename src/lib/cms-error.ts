/**
 * CMS read failure policy.
 * - During `next build` (CI has no database) return the fallback so pages can prerender.
 * - At runtime rethrow, so an ISR regeneration fails and Next keeps serving the last good page
 *   instead of caching an empty "coming soon" copy after a transient database error.
 */
export function cmsFallback<T>(label: string, err: unknown, fallback: T): T {
  if (process.env.NEXT_PHASE === "phase-production-build") return fallback;
  console.error(`[cms] ${label} failed:`, err);
  throw err instanceof Error ? err : new Error(`${label} failed`);
}
