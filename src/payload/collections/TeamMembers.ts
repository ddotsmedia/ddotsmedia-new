import type { CollectionConfig } from "payload";

export const TeamMembers: CollectionConfig = {
  slug: "team-members",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "role", "department", "status", "order"],
    description: "Team member profiles — only add real team members.",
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
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "role",
      type: "text",
      required: true,
      label: "Job title / role",
    },
    {
      name: "department",
      type: "select",
      options: [
        { label: "Leadership", value: "leadership" },
        { label: "Engineering", value: "engineering" },
        { label: "Design", value: "design" },
        { label: "Marketing", value: "marketing" },
        { label: "Sales", value: "sales" },
        { label: "HR & Operations", value: "hr-operations" },
        { label: "Finance", value: "finance" },
        { label: "IT Support", value: "it-support" },
      ],
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "active",
      options: [
        { label: "Active (show on site)", value: "active" },
        { label: "Hidden", value: "hidden" },
      ],
    },
    {
      name: "order",
      type: "number",
      defaultValue: 99,
      label: "Display order (lower = first)",
    },
    {
      name: "photo",
      type: "upload",
      relationTo: "media",
      label: "Profile photo",
    },
    {
      name: "bio",
      type: "textarea",
      maxLength: 500,
      label: "Short bio",
    },
    {
      name: "linkedin",
      type: "text",
      label: "LinkedIn profile URL",
    },
    {
      name: "email",
      type: "email",
      label: "Work email (optional — only show if approved)",
    },
    {
      name: "showEmail",
      type: "checkbox",
      defaultValue: false,
      label: "Display email publicly",
    },
  ],
  timestamps: true,
};
