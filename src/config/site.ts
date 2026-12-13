/**
 * Site configuration — non-sensitive, build-time values.
 * Company contact details & legal info are managed in Payload CMS Site Settings.
 * This file contains only structural/routing config safe for the client bundle.
 * Every href here must map to a page under src/app/(website).
 */

export type NavItem = { label: string; href: string; dropdown?: { label: string; href: string }[] };

export const siteConfig = {
  name: "Ddotsmedia",
  fullName: "Ddotsmedia Technologies LLC",
  tagline: "We Build Technology That Moves Businesses Forward.",
  description:
    "Websites, mobile apps, business software, IT support and digital marketing for businesses in the UAE.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ddotsmedia.com",
  // Fallbacks when Site Settings is empty or unavailable (owner-provided).
  phone: "+971509379212",
  whatsapp: "+971509379212",
  email: "info@ddotsmedia.com",
  locale: "en-AE",
  twitterHandle: "@ddotsmedia",

  // Navigation structure
  nav: {
    main: [
      { label: "Services", href: "/services" },
      { label: "Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "Estimate", href: "/estimate" },
    ] as NavItem[],
  },

  // Footer links
  footer: {
    services: [{ label: "All services", href: "/services" }],
    company: [
      { label: "About us", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Team", href: "/team" },
    ],
    legal: [
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms and conditions", href: "/terms-and-conditions" },
      { label: "Cookie policy", href: "/cookie-policy" },
    ],
    contact: [
      { label: "Contact us", href: "/contact" },
      { label: "Get a quote", href: "/request-a-quote" },
      { label: "Get an estimate", href: "/estimate" },
      { label: "Book a consultation", href: "/book-a-consultation" },
    ],
  },
};

export type SiteConfig = typeof siteConfig;
