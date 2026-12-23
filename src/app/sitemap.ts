import { MetadataRoute } from "next";
import { getLiveServices } from "@/lib/services";
import { getApprovedProjects, getIndustries } from "@/lib/work";
import { getEstimatorRules } from "@/lib/estimator";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ddotsmedia.com";

// Only routes that exist under src/app/(website). Payload docs are not listed
// because no dynamic project/service detail pages exist yet.
// CI builds without a database, so a prerendered sitemap would miss every CMS page. Render per request (cheap).
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // A sitemap with fewer URLs beats a 500, so CMS errors fall back to empty lists here.
  const [services, rules] = await Promise.all([getLiveServices().catch(() => []), getEstimatorRules()]);
  const estimatorReady = (rules.projectTypes ?? []).some((t) => t.enabled !== false);
  const staticPages = [
    { url: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { url: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/work", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/how-we-work", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/contact", priority: 0.9, changeFrequency: "yearly" as const },
    { url: "/request-a-quote", priority: 0.8, changeFrequency: "yearly" as const },
    { url: "/book-a-consultation", priority: 0.8, changeFrequency: "yearly" as const },
    ...(estimatorReady ? [{ url: "/estimate", priority: 0.6, changeFrequency: "monthly" as const }] : []),
    // Legal pages are noindex, so they are not listed here.
  ];

  const servicePages = services.map((s) => ({
    url: `/services/${s.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  const [projects, industries] = await Promise.all([getApprovedProjects().catch(() => []), getIndustries().catch(() => [])]);
  const workPages = [
    ...projects.map((p) => ({ url: `/work/${p.slug}`, priority: 0.7, changeFrequency: "yearly" as const })),
    ...industries.map((i) => ({ url: `/work/industry/${i.slug}`, priority: 0.6, changeFrequency: "monthly" as const })),
  ];

  return [...staticPages, ...servicePages, ...workPages].map(({ url, priority, changeFrequency }) => ({
    url: `${BASE_URL}${url}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
