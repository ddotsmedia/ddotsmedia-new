/**
 * Site configuration — non-sensitive, build-time values.
 * Company contact details & legal info are managed in Payload CMS Site Settings.
 * This file contains only structural/routing config safe for the client bundle.
 * Every href here must map to a page under src/app/(website).
 */

export const siteConfig = {
  name: "Ddotsmedia",
  fullName: "Ddotsmedia Technologies LLC",
  tagline: "We Build Technology That Moves Businesses Forward.",
  description:
    "Software development, digital transformation and IT solutions for ambitious businesses in the UAE.",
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
      {
        label: "Company",
        href: "/about",
        dropdown: [
          { label: "About Us", href: "/about" },
          { label: "Careers", href: "/careers" },
        ],
      },
    ],
    cta: { label: "Start a Project", href: "/request-a-quote" },
  },

  // Footer links
  footer: {
    services: [{ label: "All Services", href: "/services" }, { label: "Cost estimator", href: "/estimate" }],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Careers", href: "/careers" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
    contact: [
      { label: "Contact Us", href: "/contact" },
      { label: "Request a Quote", href: "/request-a-quote" },
      { label: "Book Consultation", href: "/book-a-consultation" },
    ],
  },
};

export type SiteConfig = typeof siteConfig;
