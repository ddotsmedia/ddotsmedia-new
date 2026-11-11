import type { CollectionConfig } from "payload";

export const Posts: CollectionConfig = {
  slug: "posts",
  admin: {
    useAsTitle: "title",
    group: "Content",
    defaultColumns: ["title", "category", "status", "publishedAt"],
  },
  access: {
    read: ({ req }) => {
      if (!req.user) return { status: { equals: "published" } };
      return true;
    },
    create: ({ req }) => ["admin", "content-editor"].includes(req.user?.role ?? ""),
    update: ({ req }) => ["admin", "content-editor"].includes(req.user?.role ?? ""),
    delete: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    {
      name: "category",
      type: "select",
      options: [
        { label: "Technology", value: "technology" },
        { label: "Business", value: "business" },
        { label: "UAE Market", value: "uae-market" },
        { label: "Case Study", value: "case-study" },
        { label: "Company News", value: "company-news" },
        { label: "How-To Guide", value: "how-to" },
      ],
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Review", value: "review" },
        { label: "Published", value: "published" },
        { label: "Archived", value: "archived" },
      ],
    },
    { name: "publishedAt", type: "date", admin: { date: { pickerAppearance: "dayAndTime" } } },
    { name: "featuredImage", type: "upload", relationTo: "media" },
    { name: "excerpt", type: "textarea", maxLength: 200 },
    { name: "content", type: "richText" },
    { name: "author", type: "relationship", relationTo: "users" },
    { name: "tags", type: "array", fields: [{ name: "tag", type: "text" }] },
    {
      name: "seo",
      type: "group",
      fields: [
        { name: "title", type: "text" },
        { name: "description", type: "textarea" },
        { name: "ogImage", type: "upload", relationTo: "media" },
      ],
    },
  ],
  timestamps: true,
};
