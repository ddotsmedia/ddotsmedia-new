import type { CollectionConfig } from "payload";
import { publicContentAccess } from "../access";

export const FaqItems: CollectionConfig = {
  slug: "faq-items",
  admin: {
    useAsTitle: "question",
    group: "Content",
    defaultColumns: ["question", "category", "order", "updatedAt"],
  },
  access: publicContentAccess,
  fields: [
    { name: "question", type: "text", required: true },
    { name: "answer", type: "richText", required: true },
    {
      name: "category",
      type: "select",
      options: [
        { label: "General", value: "general" },
        { label: "Services", value: "services" },
        { label: "Pricing", value: "pricing" },
        { label: "Process", value: "process" },
        { label: "Technical", value: "technical" },
      ],
      defaultValue: "general",
    },
    { name: "order", type: "number", defaultValue: 0, admin: { description: "Display order (lower = first)" } },
    {
      name: "service",
      type: "relationship",
      relationTo: "services",
      label: "Service page",
      admin: { description: "Shows this FAQ on the matching /services/[slug] page" },
    },
  ],
};
