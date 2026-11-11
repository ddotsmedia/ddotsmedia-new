import type { CollectionConfig } from "payload";

export const NewsletterSubscribers: CollectionConfig = {
  slug: "newsletter-subscribers",
  admin: {
    useAsTitle: "email",
    group: "CRM & Leads",
    defaultColumns: ["email", "name", "status", "createdAt"],
  },
  access: {
    read: ({ req }) => !!req.user,
    create: () => true,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    { name: "email", type: "email", required: true, unique: true },
    { name: "name", type: "text" },
    {
      name: "status",
      type: "select",
      options: [
        { label: "Active", value: "active" },
        { label: "Unsubscribed", value: "unsubscribed" },
      ],
      defaultValue: "active",
    },
    { name: "source", type: "text", admin: { description: "Where they subscribed (homepage, blog, etc.)" } },
    { name: "tags", type: "text", admin: { description: "Comma-separated tags for segmentation" } },
  ],
  timestamps: true,
};
