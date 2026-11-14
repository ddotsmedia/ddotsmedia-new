/* eslint-disable */
import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import configPromise from "@payload-config";

// Legacy thin list removed: every service now has a full page in SEED_SERVICE_PAGES.

// Service pages. Created as DRAFT with reviewNote "[OWNER TO REVIEW]" — copy is factual
// placeholder text; the owner must review and set status to Active before publishing.
const REVIEW = "Seeded copy, factual and editable. Review and adjust to your exact offer.";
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
  // ── IT infrastructure ─────────────────────────────────────────────────────
  {
    title: "Computer Hardware & Networking", slug: "computer-hardware-networking", group: "run", order: 20, category: "it-support",
    shortDescription: "Computer, laptop and server supply and setup, office network installation, structured cabling, Wi-Fi and firewalls for businesses in Abu Dhabi, Dubai and across the UAE.",
    seo: { title: "Computer Hardware & Networking Services in Abu Dhabi & Dubai", description: "Office network installation, structured cabling, Wi-Fi, firewalls, servers and computer setup for UAE businesses. Planned, installed and supported by Ddotsmedia." },
    problems: [
      { title: "Slow or unreliable office network", description: "Dropped Wi-Fi and slow file access cost staff time every day." },
      { title: "Untidy cabling and no documentation", description: "Unlabelled cables and unknown settings make every fault harder to fix." },
      { title: "New office or expansion", description: "Moving or adding desks needs cabling, network equipment and computers ready on day one." },
    ],
    deliverables: [
      { title: "Network design and installation", description: "Structured cabling, switches, routers, Wi-Fi access points and firewall configured for your office." },
      { title: "Computer and server setup", description: "Supply and configuration of desktops, laptops, servers, printers and NAS storage." },
      { title: "Network security", description: "Firewall rules, separate guest Wi-Fi and secure remote access for staff." },
      { title: "Documentation and handover", description: "Labelled cabling and a record of devices, settings and passwords handed over to you." },
    ],
    features: [{ feature: "Structured cabling (Cat6)" }, { feature: "Business Wi-Fi coverage" }, { feature: "Firewall and VPN setup" }, { feature: "Server and NAS installation" }, { feature: "Computer and laptop configuration" }, { feature: "Printer and peripheral setup" }],
    techStack: [{ name: "Cat6 cabling" }, { name: "Managed switches" }, { name: "Wi-Fi access points" }, { name: "Firewalls & VPN" }, { name: "Windows & macOS" }, { name: "NAS storage" }],
    faqs: [
      { q: "Do you install networks for new offices?", a: "Yes. We plan the cabling and network for the layout, install and configure the equipment, and hand over documentation." },
      { q: "Can you improve the Wi-Fi in our existing office?", a: "Yes. We review where coverage is weak and recommend and install access points and settings to fix it." },
      { q: "Do you supply computers and laptops as well as installing them?", a: "We can supply and configure computers, laptops, servers and printers, or set up equipment you already have." },
    ],
  },
  {
    title: "CCTV Installation", slug: "cctv-installation", group: "run", order: 21, category: "it-support",
    shortDescription: "CCTV camera systems designed, installed and configured for offices, shops, warehouses and villas in Abu Dhabi, Dubai and across the UAE, with remote viewing on your phone.",
    seo: { title: "CCTV Installation in Abu Dhabi & Dubai | Security Cameras UAE", description: "CCTV camera installation for offices, shops, warehouses and villas in the UAE. IP cameras, NVR recording, remote mobile viewing and maintenance by Ddotsmedia." },
    problems: [
      { title: "Blind spots", description: "Cameras placed without a plan miss entrances, tills and stock areas." },
      { title: "No remote access", description: "Owners cannot check the premises when they are away." },
      { title: "Unreliable recording", description: "Old or full recorders lose footage when it is needed most." },
    ],
    deliverables: [
      { title: "Site survey and camera plan", description: "Camera positions, coverage and storage planned for your premises." },
      { title: "Installation and cabling", description: "IP cameras, recorders and network cabling installed and tested." },
      { title: "Remote viewing setup", description: "Secure live and recorded viewing on phones and computers." },
      { title: "Maintenance", description: "Health checks, storage checks and repairs when something stops working." },
    ],
    features: [{ feature: "IP and HD cameras" }, { feature: "Indoor and outdoor cameras" }, { feature: "Night vision" }, { feature: "NVR recording" }, { feature: "Mobile app viewing" }, { feature: "Motion alerts" }],
    techStack: [{ name: "IP cameras" }, { name: "NVR recorders" }, { name: "PoE switches" }, { name: "Mobile viewing apps" }],
    faqs: [
      { q: "Do you install CCTV for homes and villas as well as businesses?", a: "Yes. We install CCTV for offices, shops, warehouses and villas." },
      { q: "Can I watch the cameras on my phone?", a: "Yes. We set up secure remote viewing so you can see live and recorded footage on your phone." },
      { q: "Do you maintain systems installed by someone else?", a: "We can inspect an existing system, fix faults and recommend upgrades where needed." },
    ],
  },
  {
    title: "Professional Business Email", slug: "professional-business-email", group: "run", order: 22, category: "it-support",
    shortDescription: "Professional email on your own domain (you@yourcompany.ae) with Google Workspace or Microsoft 365: setup, migration, security and support for UAE businesses.",
    seo: { title: "Business Email Setup UAE | Google Workspace & Microsoft 365", description: "Professional email on your company domain for UAE businesses. Google Workspace and Microsoft 365 setup, email migration, SPF/DKIM/DMARC and support." },
    problems: [
      { title: "Using free email addresses", description: "Gmail or Hotmail addresses look less professional to customers." },
      { title: "Emails landing in spam", description: "Missing SPF, DKIM and DMARC records hurt delivery." },
      { title: "Moving providers feels risky", description: "Teams worry about losing old emails during a migration." },
    ],
    deliverables: [
      { title: "Domain email setup", description: "Mailboxes on your domain with Google Workspace or Microsoft 365." },
      { title: "Email migration", description: "Existing emails, contacts and calendars moved to the new mailboxes." },
      { title: "Deliverability and security", description: "SPF, DKIM and DMARC records, plus two-step verification for users." },
      { title: "User setup and support", description: "Phones and computers configured, and help when users have problems." },
    ],
    features: [{ feature: "Email on your own domain" }, { feature: "Google Workspace or Microsoft 365" }, { feature: "Email migration" }, { feature: "SPF, DKIM and DMARC" }, { feature: "Shared mailboxes and aliases" }, { feature: "Mobile and desktop setup" }],
    techStack: [{ name: "Google Workspace" }, { name: "Microsoft 365" }, { name: "SPF / DKIM / DMARC" }],
    faqs: [
      { q: "Can we keep our existing emails when we switch?", a: "Yes. We migrate existing emails, contacts and calendars to the new mailboxes." },
      { q: "Should we choose Google Workspace or Microsoft 365?", a: "Both work well. We recommend one based on the tools your team already uses and your budget." },
      { q: "Why do our emails go to spam?", a: "Often because SPF, DKIM or DMARC records are missing or wrong. We check and fix them." },
    ],
  },
  {
    title: "IT Support & Maintenance", slug: "it-support-maintenance", group: "run", order: 23, category: "it-support",
    shortDescription: "Ongoing IT support, computer maintenance and troubleshooting for UAE businesses, on-site and remote, with optional annual maintenance contracts (AMC).",
    seo: { title: "IT Support & Maintenance in Abu Dhabi & Dubai | IT AMC UAE", description: "Business IT support, computer maintenance, troubleshooting and annual maintenance contracts (AMC) for companies in Abu Dhabi, Dubai and across the UAE." },
    problems: [
      { title: "No one to call when IT breaks", description: "Small teams lose hours when computers, printers or the network stop working." },
      { title: "Problems keep coming back", description: "Quick fixes without maintenance mean the same issues return." },
      { title: "Unclear IT costs", description: "Ad-hoc call-outs make IT spending hard to plan." },
    ],
    deliverables: [
      { title: "Help when you need it", description: "Remote and on-site support for computers, printers, email and the network." },
      { title: "Preventive maintenance", description: "Updates, health checks and clean-ups on a regular schedule." },
      { title: "Annual maintenance contract", description: "An AMC covering agreed devices and visits for predictable costs." },
      { title: "Asset records", description: "A list of your devices, licences and settings kept up to date." },
    ],
    features: [{ feature: "Remote and on-site support" }, { feature: "Computer and laptop repair" }, { feature: "Printer and network troubleshooting" }, { feature: "Software updates and backups" }, { feature: "Annual maintenance contracts (AMC)" }, { feature: "User onboarding and offboarding" }],
    techStack: [{ name: "Windows & macOS" }, { name: "Microsoft 365" }, { name: "Google Workspace" }, { name: "Backup tools" }, { name: "Remote support" }],
    faqs: [
      { q: "Do you offer annual maintenance contracts (AMC)?", a: "Yes. An AMC covers the devices and visits we agree with you, so IT costs are predictable." },
      { q: "Can you support us remotely?", a: "Yes. Many issues are fixed remotely; we visit on-site when a problem needs it." },
      { q: "Do you support small offices?", a: "Yes. We support small and growing teams as well as larger offices." },
    ],
  },
  // ── Digital growth ────────────────────────────────────────────────────────
  {
    title: "Social Media Marketing", slug: "social-media-marketing", group: "grow", order: 24, category: "digital-marketing",
    shortDescription: "Social media management and advertising on Instagram, Facebook, LinkedIn, TikTok and X for UAE businesses: content, posting, paid ads and monthly reporting.",
    seo: { title: "Social Media Marketing Agency in Abu Dhabi & Dubai", description: "Social media management, content creation and paid ads on Instagram, Facebook, LinkedIn and TikTok for UAE businesses, with monthly reporting by Ddotsmedia." },
    problems: [
      { title: "Irregular posting", description: "Accounts that go quiet lose followers and reach." },
      { title: "Ads that do not convert", description: "Boosted posts without targeting spend budget without leads." },
      { title: "No clear results", description: "Without reporting it is hard to know what is working." },
    ],
    deliverables: [
      { title: "Strategy and content calendar", description: "Platforms, themes and a monthly calendar planned around your goals." },
      { title: "Content creation and posting", description: "Posts, captions, graphics and short videos published on schedule." },
      { title: "Paid social campaigns", description: "Targeted ads on Meta, LinkedIn and TikTok with tracking set up." },
      { title: "Monthly reporting", description: "Reach, engagement, leads and spend reviewed each month." },
    ],
    features: [{ feature: "Instagram and Facebook" }, { feature: "LinkedIn for B2B" }, { feature: "TikTok and short video" }, { feature: "Paid ads management" }, { feature: "English and Arabic content" }, { feature: "Monthly reports" }],
    techStack: [{ name: "Meta Business Suite" }, { name: "LinkedIn Ads" }, { name: "TikTok Ads" }, { name: "Canva" }, { name: "Google Analytics 4" }],
    faqs: [
      { q: "Which platforms do you manage?", a: "Instagram, Facebook, LinkedIn, TikTok and X, depending on where your customers are." },
      { q: "Do you create the content as well?", a: "Yes. We plan, design and write posts and short videos, and publish them on schedule." },
      { q: "Can you run paid ads?", a: "Yes. We set up, run and report on paid campaigns on Meta, LinkedIn and TikTok." },
    ],
  },
  {
    title: "SEO Services", slug: "seo-services", group: "grow", order: 25, category: "digital-marketing",
    shortDescription: "Search engine optimisation for UAE businesses: technical SEO, keyword research, on-page optimisation, local SEO and Google Business Profile, with monthly reporting.",
    seo: { title: "SEO Services in Abu Dhabi & Dubai | SEO Company UAE", description: "Technical SEO, keyword research, on-page optimisation, local SEO and Google Business Profile management to help UAE businesses rank on Google." },
    problems: [
      { title: "Not found on Google", description: "Customers searching for your services find competitors instead." },
      { title: "Technical issues", description: "Slow pages, broken links and missing tags hold rankings back." },
      { title: "Weak local presence", description: "An incomplete Google Business Profile misses local searches." },
    ],
    deliverables: [
      { title: "SEO audit", description: "Technical, content and competitor review with a prioritised fix list." },
      { title: "Keyword research and on-page SEO", description: "Target keywords mapped to pages, with titles, headings and content optimised." },
      { title: "Local SEO", description: "Google Business Profile set up and optimised, with consistent business listings." },
      { title: "Monthly reporting", description: "Rankings, traffic and enquiries tracked in Search Console and Analytics." },
    ],
    features: [{ feature: "Technical SEO" }, { feature: "Keyword research" }, { feature: "On-page optimisation" }, { feature: "Local SEO and Google Business Profile" }, { feature: "Content planning" }, { feature: "Search Console and GA4 reporting" }],
    techStack: [{ name: "Google Search Console" }, { name: "Google Analytics 4" }, { name: "Google Business Profile" }, { name: "Schema.org" }],
    faqs: [
      { q: "How long does SEO take to show results?", a: "SEO builds over months rather than days. We report progress monthly so you can see what is changing." },
      { q: "Do you do local SEO for Abu Dhabi and Dubai?", a: "Yes. We optimise your Google Business Profile and local pages for the areas you serve." },
      { q: "Can you fix technical SEO on an existing website?", a: "Yes. We audit the site and fix speed, indexing, structure and metadata issues." },
    ],
  },
];

export async function POST(req: NextRequest) {
  // Admin-only: authenticated Payload session (cookie or bearer) with role "admin".
  const authPayload = await getPayload({ config: configPromise });
  const { user } = await authPayload.auth({ headers: req.headers });
  if (user?.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await getPayload({ config: configPromise });
  const results: any[] = [];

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
      const { faqs = [], ...data } = svc as any;
      const created = await payload.create({
        collection: "services",
        data: { category: "software-development", ...data, status: "active", reviewNote: REVIEW, featured: false } as any,
      });
      for (const [i, f] of (faqs as { q: string; a: string }[]).entries()) {
        await payload.create({ collection: "faq-items", data: { question: f.q, answer: f.a, category: "services", order: i, service: created.id } as any });
      }
      results.push({ title: svc.title, action: "created", id: created.id, faqs: faqs.length });
    } catch (err: any) {
      results.push({ title: svc.title, action: "error", error: err?.message });
    }
  }

  const c = results.filter(r => r.action === "created").length;
  const s = results.filter(r => r.action === "skipped").length;
  return NextResponse.json({ message: `Services seed: ${c} created, ${s} skipped`, results });
}
