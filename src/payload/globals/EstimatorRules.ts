import type { GlobalConfig } from "payload";

/**
 * Pricing rules for the public /estimate calculator. Every number is entered by the owner in admin.
 * Nothing here is a default price: with no project types configured, the estimator shows
 * "pricing not configured" and sends visitors to the quote form.
 */
export const EstimatorRules: GlobalConfig = {
  slug: "estimator-rules",
  label: "Estimator Rules",
  admin: {
    group: "Content",
    description: "Base prices, add-ons and multipliers for /estimate. Ranges are indicative only.",
  },
  access: {
    read: () => true,
    update: ({ req }) => ["admin", "content-editor"].includes(req.user?.role ?? ""),
  },
  fields: [
    {
      name: "projectTypes",
      type: "array",
      label: "Project types",
      fields: [
        { name: "key", type: "text", required: true, unique: false, admin: { description: "Stable id, e.g. web-app" } },
        { name: "label", type: "text", required: true },
        { name: "basePriceAED", type: "number", required: true, min: 0, label: "Base price (AED)" },
        { name: "enabled", type: "checkbox", defaultValue: true },
      ],
    },
    {
      name: "addOns",
      type: "array",
      label: "Add-ons (per unit)",
      fields: [
        { name: "key", type: "text", required: true },
        { name: "label", type: "text", required: true },
        { name: "unitLabel", type: "text", label: "Unit (e.g. page, integration)" },
        { name: "unitPriceAED", type: "number", required: true, min: 0, label: "Price per unit (AED)" },
        { name: "maxUnits", type: "number", defaultValue: 20, min: 0, label: "Maximum units offered" },
      ],
    },
    {
      name: "multipliers",
      type: "group",
      label: "Multipliers",
      fields: [
        { name: "complexityLow", type: "number", defaultValue: 1, min: 0, label: "Complexity: low" },
        { name: "complexityMedium", type: "number", defaultValue: 1, min: 0, label: "Complexity: medium" },
        { name: "complexityHigh", type: "number", defaultValue: 1, min: 0, label: "Complexity: high" },
        { name: "rush", type: "number", defaultValue: 1, min: 0, label: "Rush timeline" },
      ],
    },
    {
      name: "range",
      type: "group",
      label: "Range around the estimate",
      fields: [
        { name: "lowFactor", type: "number", defaultValue: 1, min: 0, label: "Low end (× estimate)" },
        { name: "highFactor", type: "number", defaultValue: 1, min: 0, label: "High end (× estimate)" },
      ],
    },
    {
      name: "assumptions",
      type: "array",
      label: "Assumptions shown to visitors",
      fields: [{ name: "text", type: "text", required: true }],
    },
  ],
};
