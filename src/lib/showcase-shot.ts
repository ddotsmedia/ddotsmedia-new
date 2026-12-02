import fs from "node:fs";
import path from "node:path";
import { mediaUrl } from "@/components/work/media";

// CMS screenshot first; otherwise a captured file shipped in public/showcase/<slug>/<kind>.jpg (keyless capture).
export function shotUrl(p: { slug?: string | null; desktopShot?: unknown; mobileShot?: unknown }, kind: "desktop" | "mobile"): string | null {
  const cms = mediaUrl((kind === "desktop" ? p.desktopShot : p.mobileShot) as never);
  if (cms || !p.slug) return cms;
  const rel = `/showcase/${p.slug}/${kind}.jpg`;
  return fs.existsSync(path.join(process.cwd(), "public", rel)) ? rel : null;
}
