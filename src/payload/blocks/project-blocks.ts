import type { Block } from "payload";

/** Case-study layout blocks for the `projects` collection. Every factual claim has a required source. */

export const ChallengeBlock: Block = {
  slug: "challenge",
  labels: { singular: "Challenge", plural: "Challenges" },
  fields: [
    { name: "title", type: "text", label: "Heading" },
    { name: "body", type: "textarea", required: true, label: "Challenge description" },
  ],
};

export const FeatureGalleryBlock: Block = {
  slug: "feature-gallery",
  labels: { singular: "Feature Gallery", plural: "Feature Galleries" },
  fields: [
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "image", type: "upload", relationTo: "media", required: true },
        { name: "caption", type: "text", required: true },
      ],
    },
  ],
};

export const ArchitectureBlock: Block = {
  slug: "architecture",
  labels: { singular: "Architecture", plural: "Architectures" },
  fields: [
    { name: "intro", type: "textarea", label: "Overview" },
    {
      name: "stack",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "name", type: "text", required: true },
        { name: "role", type: "text", label: "Role in the system" },
      ],
    },
  ],
};

export const ResultBlock: Block = {
  slug: "result",
  labels: { singular: "Result", plural: "Results" },
  fields: [
    { name: "metric", type: "text", required: true, label: "Metric (e.g. '40%')" },
    { name: "label", type: "text", required: true, label: "What the metric measures" },
    {
      name: "source",
      type: "text",
      required: true,
      label: "Source (how it was measured)",
      admin: { description: "Required. Name the data source or measurement method." },
    },
    {
      name: "date",
      type: "date",
      required: true,
      label: "Date measured",
      admin: { date: { pickerAppearance: "dayOnly" } },
    },
  ],
};

export const QuoteBlock: Block = {
  slug: "quote",
  labels: { singular: "Quote", plural: "Quotes" },
  fields: [
    {
      name: "testimonial",
      type: "relationship",
      relationTo: "testimonials",
      required: true,
      label: "Testimonial",
    },
    {
      name: "permissionGranted",
      type: "checkbox",
      required: true,
      label: "Client has given written permission to publish this quote",
      defaultValue: false,
    },
  ],
};

export const BeforeAfterBlock: Block = {
  slug: "before-after",
  labels: { singular: "Before / After", plural: "Before / After" },
  fields: [
    { name: "beforeImage", type: "upload", relationTo: "media", required: true, label: "Before" },
    { name: "afterImage", type: "upload", relationTo: "media", required: true, label: "After" },
    { name: "beforeLabel", type: "text", defaultValue: "Before" },
    { name: "afterLabel", type: "text", defaultValue: "After" },
  ],
};

export const projectLayoutBlocks = [
  ChallengeBlock,
  FeatureGalleryBlock,
  ArchitectureBlock,
  ResultBlock,
  QuoteBlock,
  BeforeAfterBlock,
];
