import type { CollectionConfig } from "payload";
import { publicContentAccess } from "../access";

export const PricingTiers: CollectionConfig = {
  slug: "pricing-tiers",
  admin: {
    useAsTitle: "name",
    group: "Business",
    defaultColumns: ["name", "price", "currency", "popular", "updatedAt"],
  },
  access: publicContentAccess,
  fields: [
    { name: "name", type: "text", required: true, admin: { description: "e.g. Starter, Growth, Enterprise" } },
    { name: "tagline", type: "text", admin: { description: "Short subtitle shown below the tier name" } },
    { name: "price", type: "number", admin: { description: "Monthly price (0 = custom/contact us)" } },
    { name: "currency", type: "text", defaultValue: "AED", admin: { description: "Currency code (AED, USD, etc.)" } },
    { name: "billingPeriod", type: "select", options: ["monthly", "yearly", "one-time", "custom"], defaultValue: "monthly" },
    {
      name: "features",
      type: "array",
      fields: [
        { name: "text", type: "text", required: true },
        { name: "included", type: "checkbox", defaultValue: true },
      ],
    },
    { name: "popular", type: "checkbox", defaultValue: false, admin: { description: "Highlight this tier as most popular" } },
    { name: "ctaLabel", type: "text", defaultValue: "Get Started" },
    { name: "ctaUrl", type: "text", defaultValue: "/contact" },
    { name: "order", type: "number", defaultValue: 0 },
  ],
};
