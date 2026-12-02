import fs from "node:fs";
import path from "node:path";
import { mediaUrl } from "@/components/work/media";

/** Common TLD suffixes appended by slugFromHost() (e.g. "askvyo-com" -> "askvyo"). */
const TLD_RE = /-(?:com|org|net|io|ae|co|app|dev|me|info)$/;

/**
 * Resolves the best available screenshot URL for a project card.
 *
 * Priority:
 *  1. CMS upload (desktopShot / mobileShot) -- set by the capture workflow
 *  2. Static file at public/showcase/<slug>/<kind>.jpg
 *  3. Static file at public/showcase/<slug-without-tld>/<kind>.jpg (handles slug mismatch
 *     when old screenshots were captured before the slugFromHost() suffix was added)
 *  4. screenshotPath field -- manually set fallback (desktop only)
 */
export function shotUrl(
  p: {
    slug?: string | null;
    desktopShot?: unknown;
    mobileShot?: unknown;
    screenshotPath?: string | null;
  },
  kind: "desktop" | "mobile",
): string | null {
  // 1. CMS upload (highest priority)
  const cms = mediaUrl((kind === "desktop" ? p.desktopShot : p.mobileShot) as never);
  if (cms) return cms;

  if (!p.slug) return null;

  const publicDir = path.join(process.cwd(), "public");

  // 2. Static file matching the CMS slug exactly
  const rel = "/showcase/" + p.slug + "/" + kind + ".jpg";
  if (fs.existsSync(path.join(publicDir, rel))) return rel;

  // 3. Static file with TLD suffix stripped (e.g. slug "askvyo-com" -> try "askvyo/")
  const altSlug = TLD_RE.test(p.slug) ? p.slug.replace(TLD_RE, "") : null;
  if (altSlug) {
    const altRel = "/showcase/" + altSlug + "/" + kind + ".jpg";
    if (fs.existsSync(path.join(publicDir, altRel))) return altRel;
  }

  // 4. Manual screenshotPath fallback (desktop only -- typically a preview image)
  if (kind === "desktop" && p.screenshotPath) return p.screenshotPath;

  return null;
}
