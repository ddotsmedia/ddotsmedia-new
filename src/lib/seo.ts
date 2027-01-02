import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ddotsmedia.com";
export const SITE_NAME = "Ddotsmedia";
export const LEGAL_NAME = "Ddotsmedia Technologies LLC";
export const OG_IMAGE = { url: "/og-default.png", width: 1200, height: 630, alt: "Ddotsmedia — web, app and software development in the UAE" };

/** Core search terms UAE buyers use. Pages add their own on top. */
export const CORE_KEYWORDS = [
  "web development company UAE",
  "website development Abu Dhabi",
  "website development Dubai",
  "software development company UAE",
  "mobile app development UAE",
  "app development Abu Dhabi",
  "e-commerce website development UAE",
  "ERP software UAE",
  "CRM development UAE",
  "custom software development Abu Dhabi",
  "IT company Abu Dhabi",
  "digital agency UAE",
  "website design Abu Dhabi",
  "web design company in Dubai",
  "IT companies in Abu Dhabi",
  "software company in Abu Dhabi",
  "SEO services Abu Dhabi",
  "digital marketing agency Abu Dhabi",
];

/**
 * Company location facts. Single source for the footer, the contact page and structured data, so they cannot disagree.
 * The registered office is as printed on the trade licence (Sharjah Media City, Shams). The licence number is not published.
 */
export const OFFICE_EMIRATE = "Abu Dhabi";
export const OFFICE_LOCATION = "Abu Dhabi, United Arab Emirates";
export const REGISTERED_OFFICE = "Sharjah Media City (Shams), Sharjah, UAE";

/** Areas we serve — used for structured data and copy. */
export const AREAS_SERVED = ["Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain", "United Arab Emirates", "GCC"];

export const SERVICES_OFFERED = [
  "Website development",
  "E-commerce development",
  "Mobile app development",
  "Custom software development",
  "SaaS development",
  "ERP development",
  "CRM development",
  "AI automation",
  "Cloud and DevOps",
  "UI/UX design",
];

/**
 * Full page metadata: title, description, keywords, canonical, hreflang, Open Graph and Twitter.
 * `absoluteTitle` skips the "| Ddotsmedia" template for titles that already carry the brand.
 */
export function pageMeta({
  title,
  description,
  path,
  keywords = [],
  absoluteTitle = false,
  image,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  absoluteTitle?: boolean;
  image?: { url: string; width?: number; height?: number; alt?: string } | null;
}): Metadata {
  const img = image ?? OG_IMAGE;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...keywords, ...CORE_KEYWORDS],
    alternates: { canonical: path, languages: { "en-AE": path, "x-default": path } },
    openGraph: { type: "website", locale: "en_AE", siteName: SITE_NAME, url: path, title, description, images: [img] },
    twitter: { card: "summary_large_image", title, description, images: [img.url] },
  };
}
