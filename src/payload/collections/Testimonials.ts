import type { CollectionConfig } from "payload";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  admin: {
    useAsTitle: "clientName",
    defaultColumns: ["clientName", "company", "service", "rating", "status"],
    description: "Client testimonials — only add verified, real client feedback.",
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
      name: "clientName",
      type: "text",
      required: true,
      label: "Client name",
    },
    {
      name: "clientRole",
      type: "text",
      label: "Client job title / role",
    },
    {
      name: "company",
      type: "text",
      label: "Client company name",
    },
    {
      name: "clientPhoto",
      type: "upload",
      relationTo: "media",
      label: "Client photo (with permission)",
    },
    {
      name: "quote",
      type: "textarea",
      required: true,
      minLength: 20,
      maxLength: 600,
      label: "Testimonial quote (verbatim — do not paraphrase)",
    },
    {
      name: "service",
      type: "select",
      label: "Service this relates to",
      options: [
        { label: "Software Development", value: "software-development" },
        { label: "Digital Marketing", value: "digital-marketing" },
        { label: "IT Support", value: "it-support" },
        { label: "HR & Recruitment", value: "hr-recruitment" },
        { label: "Design & Branding", value: "design-branding" },
        { label: "General", value: "general" },
      ],
    },
    {
      name: "rating",
      type: "select",
      label: "Star rating",
      options: [
        { label: "⭐⭐⭐⭐⭐  5 stars", value: "5" },
        { label: "⭐⭐⭐⭐  4 stars", value: "4" },
        { label: "⭐⭐⭐  3 stars", value: "3" },
      ],
      defaultValue: "5",
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "pending",
      options: [
        { label: "Pending approval", value: "pending" },
        { label: "Approved (show on site)", value: "approved" },
        { label: "Hidden", value: "hidden" },
      ],
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      label: "Feature on homepage",
    },
    {
      name: "source",
      type: "select",
      label: "Where this testimonial came from",
      options: [
        { label: "Direct submission", value: "direct" },
        { label: "Google review", value: "google" },
        { label: "LinkedIn recommendation", value: "linkedin" },
        { label: "Email", value: "email" },
        { label: "Other", value: "other" },
      ],
    },
    {
      name: "sourceUrl",
      type: "text",
      label: "Link to original review (if public)",
    },
    {
      name: "consentGiven",
      type: "checkbox",
      required: true,
      defaultValue: false,
      label: "Client has given written consent to publish this testimonial",
      admin: {
        description: "⚠️ You must have written consent before marking approved.",
      },
    },
  ],
  timestamps: true,
};
