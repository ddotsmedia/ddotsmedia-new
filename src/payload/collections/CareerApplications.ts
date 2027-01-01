import type { CollectionConfig } from "payload";

export const CareerApplications: CollectionConfig = {
  slug: "career-applications",
  admin: {
    useAsTitle: "fullName",
    defaultColumns: ["fullName", "position", "status", "createdAt"],
    description: "Job applications submitted via the careers page.",
    group: "CRM & Leads",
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
    { name: "fullName", type: "text", required: true },
    { name: "email", type: "email", required: true },
    { name: "phone", type: "text" },
    { name: "position", type: "text", required: true, label: "Position applied for" },
    {
      name: "department",
      type: "select",
      options: [
        { label: "Engineering", value: "engineering" },
        { label: "Design", value: "design" },
        { label: "Marketing", value: "marketing" },
        { label: "Sales", value: "sales" },
        { label: "HR & Operations", value: "hr-operations" },
        { label: "Finance", value: "finance" },
        { label: "IT Support", value: "it-support" },
        { label: "General / Open application", value: "general" },
      ],
    },
    { name: "coverLetter", type: "textarea", label: "Cover letter / message" },
    { name: "cv", type: "upload", relationTo: "media", label: "CV / Resume (PDF)" },
    { name: "linkedinUrl", type: "text", label: "LinkedIn profile URL" },
    { name: "portfolioUrl", type: "text", label: "Portfolio / GitHub URL" },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "new",
      options: [
        { label: "New", value: "new" },
        { label: "Under review", value: "reviewing" },
        { label: "Interview scheduled", value: "interview" },
        { label: "Offer extended", value: "offer" },
        { label: "Hired", value: "hired" },
        { label: "Not progressing", value: "rejected" },
        { label: "On hold", value: "on-hold" },
      ],
    },
    { name: "assignedTo", type: "relationship", relationTo: "users", label: "Assigned to (recruiter)" },
    {
      name: "internalNotes",
      type: "textarea",
      label: "Internal notes (not shared with applicant)",
      admin: { description: "Keep professional. These notes may be subject to subject-access requests under UAE data law." },
    },
    {
      name: "source",
      type: "select",
      label: "How did they apply",
      defaultValue: "website",
      options: [
        { label: "Website", value: "website" },
        { label: "LinkedIn", value: "linkedin" },
        { label: "Referral", value: "referral" },
        { label: "Job board", value: "job-board" },
        { label: "Direct email", value: "direct-email" },
      ],
    },
    { name: "consentGiven", type: "checkbox", defaultValue: false, label: "Applicant consented to data processing" },
    { name: "ipAddress", type: "text", label: "IP address (auto-filled)", admin: { readOnly: true } },
  ],
  timestamps: true,
};
