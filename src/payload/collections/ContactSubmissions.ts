import type { CollectionConfig } from "payload";

export const ContactSubmissions: CollectionConfig = {
  slug: "contact-submissions",
  admin: {
    useAsTitle: "name",
    group: "CRM & Leads",
    defaultColumns: ["name", "email", "subject", "status", "createdAt"],
    description: "Contact form submissions from the website.",
  },
  access: {
    read: ({ req }) => !!req.user,
    // Written only by the website's own form routes (server-side, after the spam check, rate limit and validation)
    // and by staff in the admin. Anonymous writes through the CMS API would skip all of those checks.
    create: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "email", type: "email", required: true },
    { name: "phone", type: "text" },
    { name: "subject", type: "text" },
    { name: "message", type: "textarea", required: true },
    { name: "service", type: "text", admin: { description: "Which service they enquired about" } },
    {
      name: "status",
      type: "select",
      options: [
        { label: "New", value: "new" },
        { label: "Read", value: "read" },
        { label: "Replied", value: "replied" },
        { label: "Closed", value: "closed" },
      ],
      defaultValue: "new",
    },
    { name: "notes", type: "textarea", admin: { description: "Internal notes" } },
    { name: "source", type: "text", admin: { description: "Page or campaign where the form was submitted" } },
  ],
  timestamps: true,
};
