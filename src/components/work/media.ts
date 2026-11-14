import type { MediaDoc } from "@/lib/work";

/** Public URL of a populated Payload media relation, or null when not populated / no file. */
export function mediaUrl(m: MediaDoc | number | string | null | undefined): string | null {
  return m && typeof m === "object" && m.url ? m.url : null;
}
