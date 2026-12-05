import type { CollectionConfig } from "payload";

export const Services: CollectionConfig = {
  slug: "services",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "status", "featured", "order"],
    description: "Website service listings — edit these to update the Services pages.",
    group: "Content",
  },
  access: {
    read: () => true,
    create: ({ req }) => ["admin", "content-editor"].includes(req.user?.role ?? ""),
    update: ({ req }) => ["admin", "content-editor"].includes(req.user?.role ?? ""),
    delete: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "Service Title",
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: { description: "URL-safe slug, e.g. software-development" },
    },
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        { label: "Software Development", value: "software-development" },
        { label: "Digital Marketing", value: "digital-marketing" },
        { label: "IT Support & Infrastructure", value: "it-support" },
        { label: "HR & Recruitment", value: "hr-recruitment" },
        { label: "Design & Branding", value: "design-branding" },
        { label: "Cloud Solutions", value: "cloud" },
        { label: "Data & Analytics", value: "data-analytics" },
        { label: "Cybersecurity", value: "cybersecurity" },
      ],
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Active", value: "active" },
        { label: "Coming Soon", value: "coming-soon" },
        { label: "Hidden", value: "hidden" },
      ],
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      label: "Show on homepage",
    },
    {
      name: "order",
      type: "number",
      defaultValue: 99,
      label: "Display order (lower = first)",
      admin: { description: "Controls sort order within category" },
    },
    {
      name: "shortDescription",
      type: "textarea",
      required: true,
      maxLength: 200,
      label: "Short description (card / hover text)",
    },
    {
      name: "fullDescription",
      type: "richText",
      label: "Full description (service page)",
    },
    {
      name: "icon",
      type: "text",
      label: "Lucide icon name (e.g. Code2, Cloud, Shield)",
      admin: { description: "Must match a Lucide icon name exactly" },
    },
    {
      name: "heroImage",
      type: "upload",
      relationTo: "media",
      label: "Hero / banner image",
    },
    {
      name: "features",
      type: "array",
      label: "Key features / capabilities",
      fields: [
        { name: "feature", type: "text", required: true },
      ],
    },
    {
      name: "deliverables",
      type: "array",
      label: "What we deliver",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea" },
      ],
    },
    {
      name: "ctaLabel",
      type: "text",
      defaultValue: "Get a quote",
      label: "Call-to-action button label",
    },
    {
      name: "ctaHref",
      type: "text",
      defaultValue: "/request-a-quote",
      label: "Call-to-action URL",
    },
    {
      name: "group",
      type: "select",
      label: "Hub group",
      options: [
        { label: "Build", value: "build" },
        { label: "Run", value: "run" },
        { label: "Grow", value: "grow" },
      ],
      admin: { description: "Which column this service appears under on /services" },
    },
    {
      name: "problems",
      type: "array",
      label: "Problems we solve",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea" },
      ],
    },
    {
      name: "techStack",
      type: "array",
      label: "Tech stack",
      fields: [{ name: "name", type: "text", required: true }],
    },
    {
      name: "reviewNote",
      type: "text",
      label: "Review note",
      admin: { description: "Internal. Placeholder copy must keep [OWNER TO REVIEW] until approved. Not shown on the site." },
    },
    {
      name: "seo",
      type: "group",
      fields: [
        { name: "title", type: "text", label: "Meta title" },
        { name: "description", type: "textarea", label: "Meta description" },
      ],
    },
  ],
  timestamps: true,
};
