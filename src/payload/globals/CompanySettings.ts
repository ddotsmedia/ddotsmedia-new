import type { GlobalConfig } from "payload";

export const CompanySettings: GlobalConfig = {
  slug: "company-settings",
  label: "Company Settings",
  admin: {
    group: "Settings",
    description: "Core company info used across the site.",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "General",
          fields: [
            { name: "companyName", type: "text", defaultValue: "Ddotsmedia" },
            { name: "tagline", type: "text" },
            { name: "logo", type: "upload", relationTo: "media" },
            { name: "favicon", type: "upload", relationTo: "media" },
            { name: "email", type: "email" },
            { name: "phone", type: "text" },
            { name: "whatsapp", type: "text" },
            { name: "address", type: "textarea" },
            {
              name: "workingHours",
              type: "text",
              defaultValue: "Sun – Thu: 9 AM – 6 PM GST",
            },
          ],
        },
        {
          label: "Social Media",
          fields: [
            { name: "facebook", type: "text" },
            { name: "instagram", type: "text" },
            { name: "twitter", type: "text" },
            { name: "linkedin", type: "text" },
            { name: "youtube", type: "text" },
            { name: "tiktok", type: "text" },
            { name: "behance", type: "text" },
          ],
        },
        {
          label: "SEO Defaults",
          fields: [
            { name: "defaultMetaTitle", type: "text" },
            { name: "defaultMetaDescription", type: "textarea" },
            { name: "defaultOgImage", type: "upload", relationTo: "media" },
            { name: "googleAnalyticsId", type: "text" },
            { name: "googleTagManagerId", type: "text" },
            { name: "facebookPixelId", type: "text" },
          ],
        },
        {
          label: "Footer",
          fields: [
            { name: "footerCopyright", type: "text" },
            { name: "footerTagline", type: "text" },
          ],
        },
      ],
    },
  ],
};
