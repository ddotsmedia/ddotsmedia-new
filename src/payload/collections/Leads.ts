import type { CollectionConfig } from "payload";

export const Leads: CollectionConfig = {
  slug: "leads",
  admin: {
    useAsTitle: "name",
    group: "CRM & Leads",
    defaultColumns: ["name", "source", "serviceInterest", "budget", "status", "createdAt"],
    description: "Enquiries submitted through website forms. Keep this data confidential.",
  },
  access: {
    read: ({ req }) => ["admin", "lead-manager"].includes(req.user?.role ?? ""),
    // Written only by the website's own form routes (server-side, after the spam check, rate limit and validation)
    // and by staff in the admin. Anonymous writes through the CMS API would skip all of those checks.
    create: ({ req }) => ["admin", "lead-manager"].includes(req.user?.role ?? ""),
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
        { label: "Proposal", value: "proposal" },
        { label: "Won", value: "won" },
        { label: "Lost", value: "lost" },
        // Legacy values kept so existing rows stay valid and the enum is never dropped
        { label: "Qualified (legacy)", value: "qualified" },
        { label: "Proposal sent (legacy)", value: "proposal-sent" },
      ],
    },
    { name: "assignedTo", type: "relationship", relationTo: "users" },
    { name: "source", type: "text", label: "Source / UTM" },
    { name: "utmSource", type: "text", label: "utm_source" },
    { name: "utmMedium", type: "text", label: "utm_medium" },
    { name: "utmCampaign", type: "text", label: "utm_campaign" },
    { name: "landingPage", type: "text", label: "Landing page" },
    { name: "consent", type: "checkbox", required: true, label: "User gave consent" },
    { name: "ipAddress", type: "text", admin: { description: "Stored for abuse prevention; not for profiling." } },
  ],
  timestamps: true,
};
