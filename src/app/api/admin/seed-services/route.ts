/* eslint-disable */
import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import configPromise from "@payload-config";

const SEED_SERVICES = [
  // ── Software Development ───────────────────────────────────────────────────
  { title: "Web Application Development", slug: "web-app-development", category: "software-development", order: 1, status: "active", featured: true, shortDescription: "Custom web apps, portals and platforms built with modern technology stacks." },
  { title: "Mobile App Development",      slug: "mobile-app-development", category: "software-development", order: 2, status: "active", featured: true, shortDescription: "iOS and Android apps using React Native and native development approaches." },
  { title: "ERP & CRM Development",       slug: "erp-crm",               category: "software-development", order: 3, status: "active", shortDescription: "Custom enterprise resource planning and customer relationship management systems." },
  { title: "SaaS Product Development",    slug: "saas-development",       category: "software-development", order: 4, status: "active", shortDescription: "Multi-tenant software-as-a-service products from concept to production." },
  { title: "UI/UX Design",                slug: "ui-ux-design",           category: "software-development", order: 5, status: "active", shortDescription: "User research, interface design, prototyping and design systems." },
  { title: "Cloud & DevOps",              slug: "cloud-devops",           category: "software-development", order: 6, status: "active", shortDescription: "Cloud infrastructure, CI/CD pipelines, containerisation and DevOps practices." },
  // ── IT Support ────────────────────────────────────────────────────────────
  { title: "Business IT Support",         slug: "it-support",             category: "it-support",           order: 1, status: "active", featured: true, shortDescription: "Responsive IT maintenance, troubleshooting and support for UAE businesses." },
  { title: "Networking & Security",       slug: "networking",             category: "it-support",           order: 2, status: "active", shortDescription: "Network installation, configuration, monitoring and security hardening." },
  { title: "CCTV & Surveillance",         slug: "cctv",                   category: "it-support",           order: 3, status: "active", shortDescription: "CCTV system design, installation and management for offices and commercial premises." },
  { title: "Cloud Infrastructure",        slug: "cloud-infrastructure",   category: "it-support",           order: 4, status: "active", shortDescription: "VPS, cloud server setup, management and cost optimisation." },
  { title: "Professional Business Email", slug: "business-email",         category: "it-support",           order: 5, status: "active", shortDescription: "Business email configuration, hosting and migration for UAE companies." },
  // ── Digital Growth ────────────────────────────────────────────────────────
  { title: "Search Engine Optimisation",  slug: "seo",                    category: "digital-marketing",    order: 1, status: "active", featured: true, shortDescription: "Technical and content SEO to improve your visibility in UAE and international search results." },
  { title: "Digital Marketing",           slug: "digital-marketing",      category: "digital-marketing",    order: 2, status: "active", shortDescription: "Paid and organic digital marketing strategies to reach your target audience." },
  { title: "HR Consultancy",              slug: "hr-recruitment",         category: "hr-recruitment",       order: 1, status: "active", shortDescription: "HR advisory and recruitment services helping UAE businesses find and retain talent." },
];

// Service pages. Created as DRAFT with reviewNote "[OWNER TO REVIEW]" — copy is factual
// placeholder text; the owner must review and set status to Active before publishing.
const REVIEW = "[OWNER TO REVIEW]";
const SEED_SERVICE_PAGES = [
  {
    title: "Web Development", slug: "web-development", group: "build", order: 10,
    shortDescription: "Business websites and web applications built with Next.js and TypeScript, with a content management system your team can edit.",
    problems: [
      { title: "Slow or outdated website", description: "A site that loads slowly or looks dated weakens trust with customers." },
      { title: "Content changes depend on developers", description: "Teams need a CMS so they can update pages without a developer." },
      { title: "Unclear search visibility", description: "Pages without basic SEO structure are harder for search engines to index." },
    ],
    deliverables: [
      { title: "Website design and build", description: "Responsive pages designed and built for desktop and mobile." },
      { title: "Content management setup", description: "A CMS configured for the pages and content your team manages." },
      { title: "Hosting and deployment", description: "Containerised deployment with an automated release pipeline." },
    ],
    features: [{ feature: "Responsive layouts" }, { feature: "Content management" }, { feature: "Basic on-page SEO structure" }, { feature: "Forms and lead capture" }, { feature: "Analytics integration" }],
    techStack: [{ name: "Next.js" }, { name: "TypeScript" }, { name: "Payload CMS" }, { name: "PostgreSQL" }, { name: "Docker" }],
  },
  {
    title: "E-commerce Development", slug: "ecommerce-development", group: "grow", order: 11,
    shortDescription: "Online stores with product catalogues, checkout and order management, built to fit how your business sells.",
    problems: [
      { title: "Manual order handling", description: "Orders tracked by hand are slow to process and easy to lose." },
      { title: "Limited product management", description: "Catalogues that are hard to update slow down selling." },
      { title: "Checkout friction", description: "A complicated checkout leads to abandoned carts." },
    ],
    deliverables: [
      { title: "Storefront build", description: "Product listing, product pages and cart designed for your catalogue." },
      { title: "Payments and checkout", description: "Checkout flow integrated with the payment provider you choose." },
      { title: "Order management", description: "Admin tools to manage products, stock and orders." },
    ],
    features: [{ feature: "Product catalogue" }, { feature: "Cart and checkout" }, { feature: "Order management" }, { feature: "Responsive storefront" }, { feature: "Analytics events" }],
    techStack: [{ name: "Next.js" }, { name: "TypeScript" }, { name: "Payload CMS" }, { name: "PostgreSQL" }, { name: "Stripe" }],
  },
  {
    title: "Mobile App Development", slug: "mobile-app-development", group: "build", order: 12,
    shortDescription: "iOS and Android apps using React Native, with one codebase for both platforms where it suits the product.",
    problems: [
      { title: "Customers need a mobile channel", description: "Many customers prefer to interact through a mobile app." },
      { title: "Separate platforms cost more", description: "Building two native apps separately doubles effort for many products." },
      { title: "Releases are hard to manage", description: "App updates need a repeatable release process." },
    ],
    deliverables: [
      { title: "Cross-platform app build", description: "iOS and Android apps from a shared codebase." },
      { title: "Backend and API integration", description: "Connections to your existing systems and data." },
      { title: "Release support", description: "Store submission and update process." },
    ],
    features: [{ feature: "iOS and Android" }, { feature: "Push notifications" }, { feature: "API integration" }, { feature: "Analytics" }],
    techStack: [{ name: "React Native" }, { name: "TypeScript" }, { name: "Node.js" }, { name: "PostgreSQL" }],
  },
  {
    title: "Custom Software Development", slug: "custom-software", group: "build", order: 13,
    shortDescription: "Tailored software for workflows that off-the-shelf products do not cover, designed around how your team works.",
    problems: [
      { title: "Off-the-shelf tools do not fit", description: "Generic software forces teams into workarounds." },
      { title: "Data spread across spreadsheets", description: "Information held in separate files is hard to keep accurate." },
      { title: "Manual processes slow teams down", description: "Repetitive steps take time that could go to customers." },
    ],
    deliverables: [
      { title: "Requirements and scope", description: "Documented requirements and a clear delivery plan." },
      { title: "Custom application build", description: "Software built to your workflows and roles." },
      { title: "Handover and documentation", description: "Documentation so your team can maintain the system." },
    ],
    features: [{ feature: "Role-based access" }, { feature: "Custom workflows" }, { feature: "Reporting" }, { feature: "Data import and export" }, { feature: "Documentation" }],
    techStack: [{ name: "TypeScript" }, { name: "Node.js" }, { name: "PostgreSQL" }, { name: "Docker" }],
  },
  {
    title: "SaaS Product Development", slug: "saas-development", group: "build", order: 14,
    shortDescription: "Multi-tenant software-as-a-service products, from first version to a production platform with a release process.",
    problems: [
      { title: "Idea without a working product", description: "Early products need a focused first release." },
      { title: "Multiple customers, one codebase", description: "Multi-tenant design keeps accounts separated and maintenance manageable." },
      { title: "Billing and access control", description: "Subscription and permission handling must be built in from the start." },
    ],
    deliverables: [
      { title: "Product architecture", description: "A multi-tenant architecture planned for growth." },
      { title: "MVP build", description: "A first release focused on the core workflow." },
      { title: "Deployment pipeline", description: "Automated testing and deployment." },
    ],
    features: [{ feature: "Multi-tenant accounts" }, { feature: "Role-based access" }, { feature: "Subscription-ready" }, { feature: "Admin dashboard" }, { feature: "Automated deployments" }],
    techStack: [{ name: "Next.js" }, { name: "TypeScript" }, { name: "PostgreSQL" }, { name: "Docker" }, { name: "GitHub Actions" }],
  },
  {
    title: "ERP Development", slug: "erp-development", group: "build", order: 15,
    shortDescription: "Custom enterprise resource planning systems that connect finance, inventory, operations and reporting in one place.",
    problems: [
      { title: "Disconnected departments", description: "Separate systems make it hard to see one accurate picture." },
      { title: "Slow month-end reporting", description: "Reconciling data by hand delays decisions." },
      { title: "Inventory and operations gaps", description: "Stock and process data that is not connected leads to errors." },
    ],
    deliverables: [
      { title: "Process mapping", description: "Review of your current processes before design." },
      { title: "Module build", description: "Modules for the functions you choose, such as finance, inventory or operations." },
      { title: "Reporting", description: "Reports built from one shared data set." },
    ],
    features: [{ feature: "Role-based access" }, { feature: "Inventory tracking" }, { feature: "Financial reporting" }, { feature: "Workflow approvals" }, { feature: "Data import from existing systems" }],
    techStack: [{ name: "TypeScript" }, { name: "Node.js" }, { name: "PostgreSQL" }, { name: "Docker" }],
  },
  {
    title: "CRM Development", slug: "crm-development", group: "grow", order: 16,
    shortDescription: "Customer relationship management tools that track leads, follow-ups and customer history around your sales process.",
    problems: [
      { title: "Leads lost in inboxes", description: "Enquiries spread across email and chat are easy to miss." },
      { title: "No shared customer history", description: "Teams need one record for each customer." },
      { title: "Follow-ups depend on memory", description: "Reminders and pipeline stages keep deals moving." },
    ],
    deliverables: [
      { title: "Pipeline setup", description: "Stages and fields that match your sales process." },
      { title: "Lead capture", description: "Forms and integrations that add leads automatically." },
      { title: "Reports", description: "Pipeline and activity reports for managers." },
    ],
    features: [{ feature: "Lead and contact records" }, { feature: "Pipeline stages" }, { feature: "Follow-up reminders" }, { feature: "Activity history" }, { feature: "Team roles" }],
    techStack: [{ name: "Next.js" }, { name: "TypeScript" }, { name: "PostgreSQL" }, { name: "Payload CMS" }],
  },
  {
    title: "AI & Workflow Automation", slug: "ai-automation", group: "run", order: 17,
    shortDescription: "Automation of repetitive business workflows, with AI features added where they help the process, and human review kept in place.",
    problems: [
      { title: "Repetitive manual work", description: "Copying data between systems takes time and introduces errors." },
      { title: "Slow response to enquiries", description: "Customers wait when requests are routed by hand." },
      { title: "Information hard to find", description: "Internal knowledge spread across documents slows teams down." },
    ],
    deliverables: [
      { title: "Process review", description: "Identify the workflows that are worth automating." },
      { title: "Workflow automation", description: "Automated steps between your existing tools." },
      { title: "AI assistant integration", description: "AI features added where they fit the process, with human review." },
    ],
    features: [{ feature: "Workflow automation" }, { feature: "Integration with existing tools" }, { feature: "Notifications" }, { feature: "AI-assisted drafting and classification" }, { feature: "Monitoring and logs" }],
    techStack: [{ name: "Node.js" }, { name: "TypeScript" }, { name: "PostgreSQL" }, { name: "WhatsApp API" }],
  },
  {
    title: "Cloud & DevOps", slug: "cloud-devops", group: "run", order: 18,
    shortDescription: "Cloud infrastructure, CI/CD pipelines, containerisation and monitoring for reliable releases.",
    problems: [
      { title: "Manual deployments", description: "Hand-run releases are slow and risky." },
      { title: "Environments that differ", description: "Containers help keep development and production consistent." },
      { title: "Limited visibility", description: "Monitoring and logs help teams spot problems early." },
    ],
    deliverables: [
      { title: "CI/CD pipeline", description: "Automated build, test and deploy steps." },
      { title: "Containerisation", description: "Docker images for consistent environments." },
      { title: "Server setup and monitoring", description: "Secure server configuration with logs and health checks." },
    ],
    features: [{ feature: "Automated deployments" }, { feature: "Container builds" }, { feature: "Reverse proxy and TLS" }, { feature: "Logs and health checks" }, { feature: "Backup planning" }],
    techStack: [{ name: "Docker" }, { name: "GitHub Actions" }, { name: "Nginx" }, { name: "Linux" }, { name: "Cloudflare" }],
  },
  {
    title: "UI/UX Design", slug: "ui-ux-design", group: "build", order: 19,
    shortDescription: "User research, interface design, prototyping and design systems that make your product easier to use.",
    problems: [
      { title: "Confusing user journeys", description: "Users abandon products when the next step is unclear." },
      { title: "Inconsistent interface", description: "A design system keeps screens consistent as the product grows." },
      { title: "Untested assumptions", description: "Prototypes let you test ideas before development." },
    ],
    deliverables: [
      { title: "User flows", description: "Mapped journeys for the key tasks." },
      { title: "Interface design", description: "Screens designed for desktop and mobile." },
      { title: "Prototype and design system", description: "Clickable prototype and reusable components." },
    ],
    features: [{ feature: "User flows" }, { feature: "Responsive screens" }, { feature: "Clickable prototypes" }, { feature: "Design system" }, { feature: "Accessibility review" }],
    techStack: [{ name: "Figma" }, { name: "Tailwind CSS" }, { name: "React" }],
  },
];

export async function POST(req: NextRequest) {
  // Seed is disabled unless SEED_SECRET is set; secret travels in a header, never the URL
  const secret = process.env.SEED_SECRET;
  if (!secret) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (req.headers.get("x-seed-secret") !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await getPayload({ config: configPromise });
  const results: any[] = [];

  for (const svc of SEED_SERVICES) {
    try {
      const existing = await payload.find({ collection: "services", where: { slug: { equals: svc.slug } }, limit: 1 });
      if (existing.totalDocs > 0) { results.push({ title: svc.title, action: "skipped" }); continue; }
      const created = await payload.create({ collection: "services", data: svc as any });
      results.push({ title: svc.title, action: "created", id: created.id });
    } catch (err: any) {
      results.push({ title: svc.title, action: "error", error: err?.message });
    }
  }

  for (const svc of SEED_SERVICE_PAGES) {
    try {
      const existing = await payload.find({ collection: "services", where: { slug: { equals: svc.slug } }, limit: 1 });
      if (existing.totalDocs > 0) {
        // Never overwrite CMS-edited copy; only assign the hub group if it is missing.
        const doc: any = existing.docs[0];
        if (!doc.group) {
          await payload.update({ collection: "services", id: doc.id, data: { group: svc.group } as any });
          results.push({ title: svc.title, action: "group-set" });
        } else {
          results.push({ title: svc.title, action: "skipped" });
        }
        continue;
      }
      const created = await payload.create({
        collection: "services",
        data: { ...svc, status: "draft", reviewNote: REVIEW, featured: false } as any,
      });
      results.push({ title: svc.title, action: "created", id: created.id });
    } catch (err: any) {
      results.push({ title: svc.title, action: "error", error: err?.message });
    }
  }

  const c = results.filter(r => r.action === "created").length;
  const s = results.filter(r => r.action === "skipped").length;
  return NextResponse.json({ message: `Services seed: ${c} created, ${s} skipped`, results });
}
