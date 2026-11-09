/**
 * Site configuration — non-sensitive, build-time values.
 * Company contact details & legal info are managed in Payload CMS Site Settings.
 * This file contains only structural/routing config safe for the client bundle.
 */

export const siteConfig = {
  name: "Ddotsmedia",
  fullName: "Ddotsmedia Technologies LLC",
  tagline: "We Build Technology That Moves Businesses Forward.",
  description:
    "Software development, digital transformation and IT solutions for ambitious businesses in the UAE.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ddotsmedia.com",
  locale: "en-AE",
  twitterHandle: "@ddotsmedia",

  // Navigation structure
  nav: {
    main: [
      {
        label: "Services",
        href: "/services",
        dropdown: [
          { label: "Software Development", href: "/services/software-development" },
          { label: "Web & App Development", href: "/services/web-app-development" },
          { label: "IT Infrastructure", href: "/services/it-infrastructure" },
          { label: "Digital Marketing", href: "/services/digital-marketing" },
          { label: "HR & Recruitment", href: "/services/hr-recruitment" },
        ],
      },
      {
        label: "Solutions",
        href: "/solutions",
        dropdown: [
          { label: "ERP & CRM Systems", href: "/solutions/erp-crm" },
          { label: "Business Automation", href: "/solutions/automation" },
          { label: "Cloud & DevOps", href: "/solutions/cloud-devops" },
          { label: "E-commerce", href: "/solutions/ecommerce" },
        ],
      },
      { label: "Products", href: "/products" },
      { label: "Portfolio", href: "/portfolio" },
      {
        label: "Company",
        href: "/about",
        dropdown: [
          { label: "About Us", href: "/about" },
          { label: "Our Approach", href: "/approach" },
          { label: "Why Ddotsmedia", href: "/why-ddotsmedia" },
          { label: "Careers", href: "/careers" },
        ],
      },
      { label: "Insights", href: "/insights" },
    ],
    cta: { label: "Start a Project", href: "/request-a-quote" },
  },

  // Footer links
  footer: {
    services: [
      { label: "Software Development", href: "/services/software-development" },
      { label: "Web Development", href: "/services/web-app-development" },
      { label: "IT Support", href: "/it-support" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "HR Consultancy", href: "/services/hr-recruitment" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Products", href: "/products" },
      { label: "Insights", href: "/insights" },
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
      { label: "IT Support", href: "/it-support" },
    ],
  },
};

export type SiteConfig = typeof siteConfig;
