import type { GlobalConfig } from "payload";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site Settings",
  admin: {
    description: "Global site configuration — contact details, social links, SEO defaults.",
  },
  access: {
    read: () => true,
    update: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    {
      name: "company",
      type: "group",
      label: "Company Details",
      fields: [
        { name: "name", type: "text", defaultValue: "Ddotsmedia Technologies LLC" },
        { name: "tagline", type: "text" },
        { name: "registrationNumber", type: "text", label: "Trade Licence / Registration No." },
        { name: "tradeLicenceNo", type: "text", label: "Trade licence number" },
        { name: "foundedYear", type: "number" },
      ],
    },
    {
      name: "contact",
      type: "group",
      label: "Contact Information",
      fields: [
        { name: "email", type: "email", label: "Primary Email" },
        { name: "phone", type: "text", label: "Primary Phone (with country code)" },
        { name: "whatsapp", type: "text", label: "WhatsApp Number (E.164, e.g. +971501234567)", validate: (v: string | null | undefined) => !v || /^\+[1-9]\d{6,14}$/.test(v) || "Use E.164 format, e.g. +971501234567" },
        { name: "officeEmirate", type: "text", label: "Office emirate (e.g. Dubai)" },
        { name: "bookingUrl", type: "text", label: "Booking URL (Cal.com embed link)", admin: { description: "Shown as an embed on /book-a-consultation. Leave empty to show the form." } },
        { name: "addressLine1", type: "text" },
        { name: "addressLine2", type: "text" },
        { name: "city", type: "text", defaultValue: "Dubai" },
        { name: "country", type: "text", defaultValue: "UAE" },
        { name: "mapUrl", type: "text", label: "Google Maps embed URL (approved iframe src)" },
      ],
    },
    {
      name: "social",
      type: "group",
      label: "Social Media Links",
      fields: [
        { name: "linkedin", type: "text" },
        { name: "twitter", type: "text", label: "X / Twitter" },
        { name: "instagram", type: "text" },
        { name: "facebook", type: "text" },
        { name: "youtube", type: "text" },
      ],
    },
    {
      name: "seo",
      type: "group",
      label: "Default SEO",
      fields: [
        { name: "defaultTitle", type: "text" },
        { name: "defaultDescription", type: "textarea" },
        { name: "defaultOgImage", type: "upload", relationTo: "media" },
        { name: "googleVerification", type: "text", label: "Google Search Console verification code" },
      ],
    },
    {
      name: "analytics",
      type: "group",
      label: "Analytics",
      fields: [
        { name: "gtagId", type: "text", label: "Google Analytics 4 Measurement ID (G-XXXXXXXX)" },
        { name: "clarityId", type: "text", label: "Microsoft Clarity Project ID" },
      ],
    },
  ],
};
