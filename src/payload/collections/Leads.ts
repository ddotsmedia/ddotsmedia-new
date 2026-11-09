import type { CollectionConfig } from "payload";

export const Leads: CollectionConfig = {
  slug: "leads",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "formType", "status", "createdAt"],
    description: "Enquiries submitted through website forms. Keep this data confidential.",
  },
  access: {
    read: ({ req }) => ["admin", "lead-manager"].includes(req.user?.role ?? ""),
    create: () => true, // Public API creates leads
    update: ({ req }) => ["admin", "lead-manager"].includes(req.user?.role ?? ""),
    delete: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "email", type: "email", required: true },
    { name: "phone", type: "text" },
    { name: "company", type: "text" },
    {
      name: "formType",
      type: "select",
      required: true,
      options: [
        { label: "General Contact", value: "contact" },
        { label: "Project Enquiry", value: "project-enquiry" },
        { label: "Consultation Request", value: "consultation" },
        { label: "IT Support", value: "it-support" },
        { label: "Quote Request", value: "quote" },
      ],
    },
    { name: "serviceInterest", type: "text", label: "Service / Topic" },
    { name: "message", type: "textarea" },
    { name: "budget", type: "text", label: "Budget Range (optional)" },
    { name: "timeline", type: "text", label: "Timeline (optional)" },
    { name: "urgency", type: "select", options: ["low", "normal", "high", "urgent"].map((v) => ({ label: v, value: v })) },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "new",
      options: [
        { label: "New", value: "new" },
        { label: "Contacted", value: "contacted" },
        { label: "Qualified", value: "qualified" },
        { label: "Proposal Sent", value: "proposal-sent" },
        { label: "Won", value: "won" },
        { label: "Lost", value: "lost" },
      ],
    },
    { name: "assignedTo", type: "relationship", relationTo: "users" },
    { name: "source", type: "text", label: "Source / UTM" },
    { name: "consent", type: "checkbox", required: true, label: "User gave consent" },
    { name: "ipAddress", type: "text", admin: { description: "Stored for abuse prevention; not for profiling." } },
  ],
  timestamps: true,
};
