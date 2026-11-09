import type { CollectionConfig } from "payload";

export const Projects: CollectionConfig = {
  slug: "projects",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "status", "featured", "updatedAt"],
  },
  access: {
    read: () => true,
    create: ({ req }) => ["admin", "content-editor"].includes(req.user?.role ?? ""),
    update: ({ req }) => ["admin", "content-editor"].includes(req.user?.role ?? ""),
    delete: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true, admin: { description: "URL slug — lowercase, hyphens only" } },
    {
      name: "category",
      type: "select",
      options: [
        { label: "Web Application", value: "web-application" },
        { label: "Mobile App", value: "mobile-app" },
        { label: "E-commerce", value: "ecommerce" },
        { label: "Job Portal", value: "job-portal" },
        { label: "Healthcare", value: "healthcare" },
        { label: "Education", value: "education" },
        { label: "Community Platform", value: "community" },
        { label: "Corporate Website", value: "corporate-website" },
        { label: "Internal Product", value: "internal-product" },
        { label: "SaaS Platform", value: "saas" },
      ],
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "completed",
      options: [
        { label: "Live", value: "live" },
        { label: "Completed", value: "completed" },
        { label: "In Progress", value: "in-progress" },
        { label: "Internal Product", value: "internal" },
        { label: "Prototype", value: "prototype" },
      ],
    },
    { name: "featured", type: "checkbox", defaultValue: false },
    { name: "summary", type: "textarea", required: true, maxLength: 300 },
    { name: "description", type: "richText" },
    {
      name: "technologies",
      type: "array",
      fields: [{ name: "name", type: "text" }],
    },
    { name: "liveUrl", type: "text", label: "Live URL (if approved)" },
    {
      name: "gallery",
      type: "array",
      fields: [
        { name: "image", type: "upload", relationTo: "media" },
        { name: "alt", type: "text" },
        { name: "caption", type: "text" },
      ],
    },
    // SEO
    {
      name: "seo",
      type: "group",
      fields: [
        { name: "title", type: "text" },
        { name: "description", type: "textarea" },
      ],
    },
  ],
  timestamps: true,
};
