import { getPayload } from "payload";
import configPromise from "@payload-config";
import { cmsFallback } from "@/lib/cms-error";

export interface MediaDoc {
  id: number | string;
  url?: string | null;
  alt?: string | null;
  width?: number | null;
  height?: number | null;
}

export interface Industry {
  id: number | string;
  name: string;
  slug: string;
  description?: string | null;
}

export interface Project {
  id: number | string;
  title: string;
  slug: string;
  summary?: string | null;
  kind?: "client" | "own-product" | null;
  category?: string | null;
  status?: string | null;
  clientApproved?: boolean | null;
  completedYear?: number | null;
  liveUrl?: string | null;
  previewImage?: MediaDoc | number | string | null;
  desktopShot?: MediaDoc | number | string | null;
  mobileShot?: MediaDoc | number | string | null;
  previewVideo?: MediaDoc | number | string | null;
  previewVideoMp4?: MediaDoc | number | string | null;
  poster?: MediaDoc | number | string | null;
  featured?: boolean | null;
  siteFavicon?: string | null;
  screenshotPath?: string | null;
  industries?: (Industry | number | string)[] | null;
  relatedServices?: ({ id: number | string; slug: string; title: string } | number | string)[] | null;
  technologies?: { name: string; role?: string | null }[] | null;
  layout?: LayoutBlock[] | null;
}

export type LayoutBlock =
  | { blockType: "challenge"; title?: string | null; body: string }
  | { blockType: "feature-gallery"; items: { image: MediaDoc | number | string; caption: string }[] }
  | { blockType: "architecture"; intro?: string | null; stack: { name: string; role?: string | null }[] }
  | { blockType: "result"; metric: string; label: string; source: string; date: string }
  | {
      blockType: "quote";
      testimonial: { quote: string; clientName: string; clientRole?: string | null; company?: string | null } | number | string;
      permissionGranted: boolean;
    }
  | {
      blockType: "before-after";
      beforeImage: MediaDoc | number | string;
      afterImage: MediaDoc | number | string;
      beforeLabel?: string | null;
      afterLabel?: string | null;
    };

const PUBLISHED = { status: { not_in: ["draft", "internal", "prototype", "archived"] } };
// Include projects where clientApproved is true OR null (not explicitly hidden).
// Projects created before defaultValue:true was added have null, not false — equals:true misses them.
const CLIENT_SHOWN = { or: [{ clientApproved: { equals: true } }, { clientApproved: { exists: false } }] };

/** Approved, non-archived projects. Optional filters by industry id or service id. */
export async function getApprovedProjects(filter?: { industryId?: number | string; serviceId?: number | string; featuredOnly?: boolean }): Promise<Project[]> {
  try {
    const payload = await getPayload({ config: configPromise });
    const and: Record<string, unknown>[] = [CLIENT_SHOWN, PUBLISHED];
    if (filter?.industryId !== undefined) and.push({ industries: { contains: filter.industryId } });
    if (filter?.serviceId !== undefined) and.push({ relatedServices: { contains: filter.serviceId } });
    if (filter?.featuredOnly) and.push({ featured: { equals: true } });
    const result = await payload.find({
      collection: "projects",
      where: { and: and as never },
      sort: "-completedYear",
      limit: 100,
      depth: 1,
    });
    return result.docs as unknown as Project[];
  } catch (err) {
    return cmsFallback("project list failed", err, []);
  }
}

/** One approved project with relations populated (depth 2 for quote testimonials and media). */
export async function getApprovedProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const payload = await getPayload({ config: configPromise });
    const result = await payload.find({
      collection: "projects",
      where: { and: [{ slug: { equals: slug } }, CLIENT_SHOWN, PUBLISHED] as never },
      limit: 1,
      depth: 2,
    });
    return (result.docs[0] as unknown as Project) ?? null;
  } catch (err) {
    return cmsFallback("project lookup failed", err, null);
  }
}

export async function getIndustries(): Promise<Industry[]> {
  try {
    const payload = await getPayload({ config: configPromise });
    const result = await payload.find({ collection: "industries", sort: "order", limit: 100, depth: 0 });
    return result.docs as unknown as Industry[];
  } catch (err) {
    return cmsFallback("industries failed", err, []);
  }
}

export async function getIndustryBySlug(slug: string): Promise<Industry | null> {
  try {
    const payload = await getPayload({ config: configPromise });
    const result = await payload.find({ collection: "industries", where: { slug: { equals: slug } }, limit: 1, depth: 0 });
    return (result.docs[0] as unknown as Industry) ?? null;
  } catch (err) {
    return cmsFallback("industry lookup failed", err, null);
  }
}
