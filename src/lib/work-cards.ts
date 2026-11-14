import { mediaUrl, optimizedUrl } from "@/components/work/media";
import type { Industry, Project } from "@/lib/work";
import type { ProjectCardData } from "@/components/work/project-card";

const PLACEHOLDER = "[OWNER TO REVIEW]";

/** Summary safe for public display: placeholder copy is never shown. */
export function publicSummary(s?: string | null): string | null {
  if (!s || s.startsWith(PLACEHOLDER)) return null;
  return s;
}

/** Maps a populated Project to the plain props the client card components need. */
export function toCardData(p: Project): ProjectCardData {
  const industry = (p.industries ?? []).find((i): i is Industry => typeof i === "object" && i !== null && "name" in i);
  return {
    slug: p.slug,
    title: p.title,
    summary: publicSummary(p.summary),
    kind: p.kind ?? null,
    completedYear: p.completedYear ?? null,
    industry: industry?.name ?? null,
    technologies: (p.technologies ?? []).map((t) => t.name),
    poster: mediaUrl(p.poster as never),
    previewImage: mediaUrl(p.previewImage as never),
    desktopShot: optimizedUrl(mediaUrl((p as { desktopShot?: unknown }).desktopShot as never), 828),
    mobileShot: optimizedUrl(mediaUrl((p as { mobileShot?: unknown }).mobileShot as never), 384),
    liveUrl: p.liveUrl ?? null,
    videoWebm: mediaUrl(p.previewVideo as never),
    videoMp4: mediaUrl(p.previewVideoMp4 as never),
    favicon: p.siteFavicon ?? null,
  };
}
