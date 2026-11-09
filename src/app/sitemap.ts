import { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ddotsmedia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { url: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { url: "/portfolio", priority: 0.8, changeFrequency: "monthly" as const },
    { url: "/contact", priority: 0.9, changeFrequency: "yearly" as const },
    { url: "/request-a-quote", priority: 0.8, changeFrequency: "yearly" as const },
    { url: "/book-a-consultation", priority: 0.8, changeFrequency: "yearly" as const },
    // Service pages
    { url: "/services/web-app-development", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/services/mobile-app-development", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/services/erp-crm", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/services/saas-development", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/services/ui-ux-design", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/services/cloud-devops", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/services/it-support", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/services/networking", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/services/cctv", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/services/seo", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/services/digital-marketing", priority: 0.7, changeFrequency: "monthly" as const },
    { url: "/services/hr-recruitment", priority: 0.7, changeFrequency: "monthly" as const },
  ];

  return staticPages.map(({ url, priority, changeFrequency }) => ({
    url: `${BASE_URL}${url}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
