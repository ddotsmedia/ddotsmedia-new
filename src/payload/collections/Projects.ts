import type { CollectionConfig, Where } from "payload";
import { projectLayoutBlocks } from "../blocks/project-blocks";
import { validateHttpsUrl } from "../../lib/url";
import { beforeChangeProject, afterChangeProject, afterDeleteProject } from "../hooks/project-preview";

const projectHooks = {
  beforeChange: [beforeChangeProject],
  afterChange: [afterChangeProject],
  afterDelete: [afterDeleteProject],
};

/** Public visibility: client-approved and published (not draft or archived). */
const PUBLIC_PROJECT_WHERE: Where = {
  and: [{ clientApproved: { equals: true } }, { status: { not_in: ["draft", "internal", "prototype", "archived"] } }],
};

export const Projects: CollectionConfig = {
  slug: "projects",
  hooks: projectHooks,
  admin: {
    useAsTitle: "title",
    group: "Portfolio",
    defaultColumns: ["title", "liveUrl", "captureStatus", "clientApproved", "status"],
    description: "Manage your portfolio projects — add screenshots, tech stack, live URLs and case studies.",
    listSearchableFields: ["title", "summary", "liveUrl"],
    pagination: { defaultLimit: 20 },
  },
  access: {
    // Public visitors only ever see projects the client has approved.
    read: ({ req }) => (req.user ? true : PUBLIC_PROJECT_WHERE),
    create: ({ req }) => ["admin", "content-editor"].includes(req.user?.role ?? ""),
    update: ({ req }) => ["admin", "content-editor"].includes(req.user?.role ?? ""),
    delete: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    // ── SIDEBAR ──────────────────────────────────────────────────────────────
    {
      name: "previewImage",
      type: "upload",
      relationTo: "media",
      label: "Cover Screenshot",
      admin: {
        description: "Main image shown on portfolio cards. Recommended: 1200×750 px (16:10 ratio).",
        position: "sidebar",
      },
    },
    {
      name: "relatedServices",
      type: "relationship",
      relationTo: "services",
      hasMany: true,
      label: "Related services",
      admin: { position: "sidebar", description: "Shown as case studies on matching service pages." },
    },
    {
      name: "status",
      type: "select",
      defaultValue: "live",
      admin: { position: "sidebar" },
      options: [
        { label: "📝 Draft",        value: "draft" },
        { label: "🟢 Live",         value: "live" },
        { label: "✅ Completed",     value: "completed" },
        { label: "🔧 In Progress",   value: "in-progress" },
        { label: "🔒 Internal",      value: "internal" },
        { label: "🧪 Prototype",     value: "prototype" },
        { label: "📦 Archived",      value: "archived" },
      ],
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      label: "⭐ Feature on portfolio page",
      admin: {
        position: "sidebar",
        description: "Pinned at the top of your public portfolio.",
      },
    },
    {
      name: "projectEmoji",
      type: "text",
      label: "Project Emoji",
      admin: {
        position: "sidebar",
        description: "Single emoji shown next to the project title on the portfolio card (e.g. 💼, 🌿, ⌨️).",
        placeholder: "💼",
      },
    },
    {
      name: "accentColor",
      type: "text",
      label: "Accent Color (hex)",
      admin: {
        position: "sidebar",
        description: "Card accent color — used for highlights and category badge. e.g. #17A094",
        placeholder: "#17A094",
      },
    },
    {
      name: "screenshotPath",
      type: "text",
      label: "Screenshot Path (fallback)",
      admin: {
        position: "sidebar",
        description: "Static image path if no upload — e.g. /images/preview-jobs.jpg. Ignored when Cover Screenshot is uploaded.",
        placeholder: "/images/preview-jobs.jpg",
      },
    },
    {
      name: "category",
      type: "select",
      admin: { position: "sidebar", description: "Used for filtering on the portfolio page." },
      options: [
        { label: "🌐 Web Application",    value: "web-application" },
        { label: "📱 Mobile App",         value: "mobile-app" },
        { label: "🛒 E-commerce",         value: "ecommerce" },
        { label: "💼 Job Portal",         value: "job-portal" },
        { label: "🏥 Healthcare",         value: "healthcare" },
        { label: "🎓 Education / EdTech", value: "education" },
        { label: "👥 Community Platform", value: "community" },
        { label: "🏢 Corporate Website",  value: "corporate-website" },
        { label: "⚙️ Internal Product",   value: "internal-product" },
        { label: "☁️ SaaS Platform",      value: "saas" },
        { label: "💬 WhatsApp CRM",       value: "whatsapp-crm" },
        { label: "📊 Dashboard / Analytics", value: "dashboard" },
        { label: "🔗 API / Backend",      value: "api-backend" },
      ],
    },

    // ── TABS ─────────────────────────────────────────────────────────────────
    {
      name: "kind",
      type: "select",
      required: false,
      defaultValue: "client",
      options: [
        { label: "Client project", value: "client" },
        { label: "Own product", value: "own-product" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "captureStatus",
      type: "select",
      label: "Preview capture",
      options: [
        { label: "Pending", value: "pending" },
        { label: "Done", value: "done" },
        { label: "Failed", value: "failed" },
      ],
      admin: { position: "sidebar", readOnly: true },
    },
    { name: "captureError", type: "textarea", label: "Capture error", admin: { position: "sidebar", readOnly: true } },
    { name: "siteFavicon", type: "text", label: "Site favicon URL", admin: { position: "sidebar", readOnly: true } },
    { name: "lastCapturedAt", type: "date", label: "Last captured", admin: { position: "sidebar", readOnly: true, date: { pickerAppearance: "dayAndTime" } } },
    {
      name: "publicStatus",
      type: "ui",
      admin: { position: "sidebar", components: { Field: "@/payload/components/PublicStatus" } },
    },
    {
      name: "recapture",
      type: "ui",
      admin: { position: "sidebar", components: { Field: "@/payload/components/RecapturePreview" } },
    },
    {
      name: "clientApproved",
      type: "checkbox",
      defaultValue: true,
      label: "Show on website",
      admin: {
        position: "sidebar",
        description: "On by default: new projects appear publicly. Untick to hide. Draft/internal/prototype/archived projects never appear.",
      },
    },
    {
      name: "desktopShot",
      type: "upload",
      relationTo: "media",
      label: "Desktop full-page screenshot (max 4000px tall)",
      admin: { position: "sidebar", description: "Tall capture shown in the browser frame. Auto-generated by scripts/capture-showcase.ts or uploaded manually." },
    },
    { name: "mobileShot", type: "upload", relationTo: "media", label: "Mobile full-page screenshot", admin: { position: "sidebar" } },
    { name: "previewVideo", type: "upload", relationTo: "media", label: "Preview video (WebM, ≤ 1.5 MB)", admin: { position: "sidebar" } },
    { name: "previewVideoMp4", type: "upload", relationTo: "media", label: "Preview video (MP4, ≤ 1.5 MB)", admin: { position: "sidebar" } },
    { name: "poster", type: "upload", relationTo: "media", label: "Video poster (AVIF)", admin: { position: "sidebar" } },
    {
      name: "industries",
      type: "relationship",
      relationTo: "industries",
      hasMany: true,
      label: "Industries",
      admin: { position: "sidebar" },
    },
    {
      name: "layout",
      type: "blocks",
      label: "Case study layout",
      blocks: projectLayoutBlocks,
      admin: { description: "Optional structured sections shown on the /work/[slug] page." },
    },
    {
      type: "tabs",
      tabs: [

        // ── TAB 1: Basics ────────────────────────────────────────────────────
        {
          label: "📋 Basics",
          description: "Project title, URL slug, one-line summary and live link.",
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "title",
                  type: "text",
                  required: false,
                  label: "Project Title",
                  admin: {
                    description: "The name shown on cards and in the page title.",
                    width: "60%",
                    placeholder: "e.g. Ddotsmedia Jobs Portal",
                  },
                },
                {
                  name: "slug",
                  type: "text",
                  required: false,
                  unique: true,
                  label: "URL Slug",
                  admin: {
                    description: "Lowercase, hyphens only. Auto-use from title if unsure.",
                    width: "40%",
                    placeholder: "e.g. ddotsmedia-jobs",
                  },
                },
              ],
            },
            {
              name: "summary",
              type: "textarea",
              required: false,
              maxLength: 300,
              label: "Short Description",
              admin: {
                description: "1–3 sentences shown on the portfolio card. Max 300 characters.",
                rows: 3,
                placeholder: "What does this project do? Who is it for? What problem does it solve?",
              },
            },
            {
              type: "row",
              fields: [
                {
                  name: "liveUrl",
                  type: "text",
                  label: "🌐 Live URL",
                  required: true,
                  validate: validateHttpsUrl,
                  admin: {
                    description: "Full URL including https://",
                    width: "60%",
                    placeholder: "https://ddotsmediajobs.com",
                  },
                },
                {
                  name: "githubUrl",
                  type: "text",
                  label: "GitHub Repository",
                  // Internal reference: never returned to anonymous readers of the public API.
                  access: { read: ({ req }) => !!req.user },
                  admin: {
                    description: "Public or private repo link (optional).",
                    width: "40%",
                    placeholder: "https://github.com/ddotsmedia/...",
                  },
                },
              ],
            },
            {
              type: "row",
              fields: [
                {
                  name: "clientName",
                  type: "text",
                  label: "Client / Owner",
                  admin: {
                    description: "Who this was built for (or 'Ddotsmedia' for internal).",
                    width: "50%",
                    placeholder: "e.g. Ddotsmedia Technologies LLC",
                  },
                },
                {
                  name: "completedYear",
                  type: "number",
                  label: "Year Completed",
                  min: 2015,
                  max: 2030,
                  admin: {
                    description: "Year the project launched or was completed.",
                    width: "25%",
                    placeholder: "2024",
                  },
                },
                {
                  name: "durationMonths",
                  type: "number",
                  label: "Duration (months)",
                  min: 1,
                  admin: {
                    description: "How long it took to build.",
                    width: "25%",
                    placeholder: "3",
                  },
                },
              ],
            },
          ],
        },

        // ── TAB 2: Tech & Highlights ─────────────────────────────────────────
        {
          label: "⚙️ Tech & Highlights",
          description: "Tech stack used and key selling points shown on the portfolio card.",
          fields: [
            {
              name: "highlights",
              type: "array",
              label: "Key Highlights",
              maxRows: 6,
              admin: {
                description: "Up to 6 bullet points shown on the portfolio card. Lead with impact (e.g. '10,000 active users', 'Reduced cost by 40%').",
                components: {},
              },
              fields: [
                {
                  name: "text",
                  type: "text",
                  required: false,
                  label: "Highlight",
                  admin: { placeholder: "e.g. 10,000+ registered job seekers" },
                },
              ],
            },
            {
              name: "technologies",
              type: "array",
              label: "Tech Stack",
              admin: {
                description: "List every major technology, framework, or platform used.",
              },
              fields: [
                {
                  type: "row",
                  fields: [
                    {
                      name: "name",
                      type: "text",
                      required: false,
                      label: "Technology",
                      admin: { width: "60%", placeholder: "e.g. Next.js, PostgreSQL, Docker" },
                    },
                    {
                      name: "role",
                      type: "select",
                      label: "Role",
                      admin: { width: "40%" },
                      options: [
                        { label: "Frontend",    value: "frontend" },
                        { label: "Backend",     value: "backend" },
                        { label: "Database",    value: "database" },
                        { label: "DevOps / CI", value: "devops" },
                        { label: "Mobile",      value: "mobile" },
                        { label: "AI / ML",     value: "ai" },
                        { label: "CMS",         value: "cms" },
                        { label: "Other",       value: "other" },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              name: "teamSize",
              type: "number",
              label: "Team Size",
              min: 1,
              admin: {
                description: "How many people worked on this project.",
                placeholder: "1",
              },
            },
          ],
        },

        // ── TAB 3: Case Study ────────────────────────────────────────────────
        {
          label: "📝 Case Study",
          description: "Full write-up — problem, solution, results. Shown on the project detail page.",
          fields: [
            {
              name: "problemStatement",
              type: "textarea",
              label: "🔍 Problem",
              admin: {
                description: "What challenge or pain point did this project solve?",
                rows: 3,
                placeholder: "Describe the problem you were hired / motivated to solve...",
              },
            },
            {
              name: "solution",
              type: "textarea",
              label: "💡 Solution",
              admin: {
                description: "How did you approach and solve it?",
                rows: 3,
                placeholder: "Describe the approach, architecture decisions, key features...",
              },
            },
            {
              name: "results",
              type: "textarea",
              label: "📈 Results & Impact",
              admin: {
                description: "Measurable outcomes — users, revenue, time saved, performance gains.",
                rows: 3,
                placeholder: "e.g. Grew to 50,000 users in 3 months, reduced load time by 60%...",
              },
            },
            {
              name: "description",
              type: "richText",
              label: "Full Case Study (Rich Text)",
              admin: {
                description: "Optional detailed write-up with headings, images and formatting.",
              },
            },
          ],
        },

        // ── TAB 4: Gallery ───────────────────────────────────────────────────
        {
          label: "🖼️ Gallery",
          description: "Additional screenshots shown in the project detail slideshow.",
          fields: [
            {
              name: "gallery",
              type: "array",
              label: "Screenshots",
              admin: {
                description: "Add up to 10 extra screenshots. Best size: 1200×750 px.",
              },
              maxRows: 10,
              fields: [
                { name: "image",   type: "upload", relationTo: "media", required: false, label: "Screenshot" },
                { name: "caption", type: "text",   label: "Caption", admin: { placeholder: "Brief description of what this screenshot shows" } },
              ],
            },
          ],
        },

        // ── TAB 5: SEO ───────────────────────────────────────────────────────
        {
          label: "🔍 SEO",
          description: "Search engine and social sharing metadata. Leave blank to auto-generate.",
          fields: [
            {
              name: "seo",
              type: "group",
              label: "SEO Meta",
              admin: { description: "Leave blank — these are auto-generated from title + summary if empty." },
              fields: [
                {
                  name: "title",
                  type: "text",
                  label: "Meta Title",
                  admin: {
                    description: "Ideal length: 50–60 characters.",
                    placeholder: "Leave blank to use project title",
                  },
                },
                {
                  name: "description",
                  type: "textarea",
                  label: "Meta Description",
                  admin: {
                    description: "Ideal length: 150–160 characters.",
                    rows: 2,
                    placeholder: "Leave blank to use short description",
                  },
                },
                {
                  name: "ogImage",
                  type: "upload",
                  relationTo: "media",
                  label: "Social Share Image",
                  admin: {
                    description: "Shown when shared on LinkedIn, Twitter etc. Recommended: 1200×630 px. Defaults to cover screenshot.",
                  },
                },
              ],
            },
          ],
        },

      ],
    },
  ],
  timestamps: true,
};
