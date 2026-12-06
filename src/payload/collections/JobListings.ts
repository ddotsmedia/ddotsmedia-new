import type { CollectionConfig, CollectionBeforeChangeHook } from "payload";

const autoSlug: CollectionBeforeChangeHook = ({ data }) => {
  if (data?.title && !data?.slug) {
    data.slug = (data.title as string)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }
  return data;
};
import { publicContentAccess } from "../access";

export const JobListings: CollectionConfig = {
  slug: "job-listings",
  admin: {
    useAsTitle: "title",
    group: "Business",
    defaultColumns: ["title", "department", "type", "status", "updatedAt"],
  },
  access: publicContentAccess,
  fields: [
    { name: "title", type: "text", required: true, admin: { description: "Job title (e.g. Senior React Developer)" } },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "department", type: "text", admin: { description: "e.g. Engineering, Design, Marketing" } },
    { name: "location", type: "text", defaultValue: "Dubai, UAE" },
    {
      name: "type",
      type: "select",
      options: [
        { label: "Full-time", value: "full-time" },
        { label: "Part-time", value: "part-time" },
        { label: "Contract", value: "contract" },
        { label: "Internship", value: "internship" },
        { label: "Remote", value: "remote" },
      ],
      defaultValue: "full-time",
    },
    {
      name: "status",
      type: "select",
      options: [
        { label: "Open", value: "open" },
        { label: "Closed", value: "closed" },
        { label: "On Hold", value: "on-hold" },
      ],
      defaultValue: "open",
    },
    { name: "description", type: "richText" },
    { name: "requirements", type: "richText" },
    { name: "salary", type: "text", admin: { description: "Salary range (optional, e.g. AED 8,000 – 12,000/month)" } },
    { name: "featured", type: "checkbox", defaultValue: false },
    { name: "deadline", type: "date" },
    {
      name: "applicationUrl",
      type: "text",
      admin: { description: "Direct link or mailto: for applications (e.g. mailto:careers@ddotsmedia.com)" },
    },
  ],
  hooks: {
    beforeChange: [autoSlug],
  },
  timestamps: true,
};
