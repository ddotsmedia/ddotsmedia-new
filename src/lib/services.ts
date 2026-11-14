import { getPayload } from "payload";
import configPromise from "@payload-config";
import { cmsFallback } from "@/lib/cms-error";

/** Services shown publicly. Drafts and hidden entries never get a page. */
export const LIVE_STATUSES = ["active", "coming-soon"] as const;

export type ServiceGroup = "build" | "run" | "grow";

export interface ServiceDoc {
  id: number | string;
  title: string;
  slug: string;
  status: string;
  group?: ServiceGroup | null;
  shortDescription: string;
  problems?: { title: string; description?: string | null }[] | null;
  features?: { feature: string }[] | null;
  deliverables?: { title: string; description?: string | null }[] | null;
  techStack?: { name: string }[] | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  seo?: { title?: string | null; description?: string | null } | null;
}

export interface ServiceFaq {
  id: number | string;
  question: string;
  answer: string;
}

export interface CaseStudy {
  id: number | string;
  title: string;
  summary?: string | null;
  category?: string | null;
}

/** Returns all publicly live services, or [] if the CMS is unavailable. */
export async function getLiveServices(): Promise<ServiceDoc[]> {
  try {
    const payload = await getPayload({ config: configPromise });
    const result = await payload.find({
      collection: "services",
      where: { status: { in: [...LIVE_STATUSES] } },
      sort: "order",
      limit: 100,
      depth: 0,
    });
    return result.docs as unknown as ServiceDoc[];
  } catch (err) {
    return cmsFallback("CMS fetch failed", err, []);
  }
}

export async function getLiveServiceBySlug(slug: string): Promise<ServiceDoc | null> {
  try {
    const payload = await getPayload({ config: configPromise });
    const result = await payload.find({
      collection: "services",
      where: { and: [{ slug: { equals: slug } }, { status: { in: [...LIVE_STATUSES] } }] },
      limit: 1,
      depth: 0,
    });
    return (result.docs[0] as unknown as ServiceDoc) ?? null;
  } catch (err) {
    return cmsFallback("lookup failed", err, null);
  }
}

export async function getServiceFaqs(serviceId: number | string): Promise<ServiceFaq[]> {
  try {
    const payload = await getPayload({ config: configPromise });
    const result = await payload.find({
      collection: "faq-items",
      where: { service: { equals: serviceId } },
      sort: "order",
      limit: 50,
      depth: 0,
    });
    return result.docs as unknown as ServiceFaq[];
  } catch (err) {
    return cmsFallback("FAQ fetch failed", err, []);
  }
}

export async function getServiceCaseStudies(serviceId: number | string): Promise<CaseStudy[]> {
  try {
    const payload = await getPayload({ config: configPromise });
    const result = await payload.find({
      collection: "projects",
      where: {
        and: [
          { relatedServices: { contains: serviceId } },
          { status: { not_equals: "archived" } },
        ],
      },
      limit: 6,
      depth: 0,
    });
    return result.docs as unknown as CaseStudy[];
  } catch (err) {
    return cmsFallback("case study fetch failed", err, []);
  }
}
