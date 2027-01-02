import type { FaqItem } from "@/components/ui/faq";

/**
 * Buyer questions per service, phrased the way people search and ask assistants. Shown on the page and in FAQ structured data.
 * Answers only restate what the site already says: no prices, timelines, rankings or client numbers.
 */
const QUOTE = "Tell us what you need and, once we have talked it through, you get a written quote with scope, timeline and price.";

const q = (question: string, answer: string): FaqItem => ({ question, answer });

export const SERVICE_FAQS: Record<string, FaqItem[]> = {
  "web-development": [
    q("How much does a website cost in the UAE?", `It depends on the pages, features and content, so we do not publish fixed prices. ${QUOTE}`),
    q("Do you design websites for businesses in Abu Dhabi and Dubai?", "Yes. Ddotsmedia is based in Abu Dhabi and works with businesses in Abu Dhabi, Dubai and across the UAE."),
    q("Can we edit the website ourselves?", "Yes. We build with a content management system your team can edit."),
  ],
  "ecommerce-development": [
    q("Can you build an online store for a UAE business?", "Yes. We build online stores with product catalogues, checkout and order management, fitted to how your business sells."),
    q("How much does an e-commerce website cost?", `It depends on the catalogue, payment and delivery needs. ${QUOTE}`),
  ],
  "mobile-app-development": [
    q("Do you build both iOS and Android apps?", "Yes. We use React Native, with one codebase for both platforms where it suits the product."),
    q("How much does a mobile app cost in the UAE?", `It depends on the features and the systems the app connects to. ${QUOTE}`),
  ],
  "custom-software": [
    q("When do we need custom software instead of an off-the-shelf product?", "When your workflow is not covered by existing products, or your team has to work around them. We design the software around how your team works."),
    q("Do you support the software after launch?", "Yes. We show your team how to use it and stay available for hosting, updates and support."),
  ],
  "saas-development": [
    q("Can you take a SaaS idea to a production product?", "Yes. We build multi-tenant software-as-a-service products, from a first version to a production platform with a release process."),
  ],
  "erp-development": [
    q("What does a custom ERP system cover?", "It connects the parts you need, such as finance, inventory, operations and reporting, in one place."),
    q("How much does ERP software cost in the UAE?", `It depends on the modules, users and existing data. ${QUOTE}`),
  ],
  "crm-development": [
    q("What does a custom CRM do?", "It tracks leads, follow-ups and customer history around your own sales process."),
  ],
  "ai-automation": [
    q("What business tasks can be automated?", "Repetitive workflows with clear steps are the usual starting point. We add AI features where they help, and keep human review in place."),
  ],
  "cloud-devops": [
    q("What do your cloud and DevOps services include?", "Cloud infrastructure, CI/CD pipelines, containerisation and monitoring for reliable releases."),
  ],
  "ui-ux-design": [
    q("Do you offer design without development?", "Talk to us about what you need. Our design work covers user research, interface design, prototyping and design systems."),
  ],
  "computer-hardware-networking": [
    q("Do you set up office networks in Abu Dhabi and Dubai?", "Yes. We supply and set up computers and servers, and install office networks, structured cabling, Wi-Fi and firewalls."),
  ],
  "cctv-installation": [
    q("Can we view the CCTV cameras on our phone?", "Yes. We install and configure camera systems with remote viewing on your phone."),
    q("Where do you install CCTV?", "Offices, shops, warehouses and villas in Abu Dhabi, Dubai and across the UAE."),
  ],
  "professional-business-email": [
    q("Can you move our existing email to Google Workspace or Microsoft 365?", "Yes. We handle setup, migration, security and support for email on your own domain."),
  ],
  "it-support-maintenance": [
    q("Do you offer an IT annual maintenance contract (AMC)?", "Yes. Annual maintenance contracts are optional. We provide IT support on-site and remotely."),
  ],
  "social-media-marketing": [
    q("Which social media platforms do you manage?", "Instagram, Facebook, LinkedIn, TikTok and X, covering content, posting, paid ads and monthly reporting."),
  ],
  "seo-services": [
    q("What do your SEO services include?", "Technical SEO, keyword research, on-page optimisation, local SEO and Google Business Profile, with monthly reporting."),
    q("What are AEO and GEO?", "Answer engine optimisation (AEO) and generative engine optimisation (GEO) make your pages clear enough for answer boxes and AI assistants to quote: direct answers to real questions, structured data and consistent business details."),
    q("Can you guarantee a first-page Google ranking?", "No. Nobody controls search rankings. We report each month on what was done and how your pages perform."),
  ],
};

/** CMS questions first, then any default the CMS does not already answer. */
export function withDefaultFaqs(slug: string, cms: readonly FaqItem[]): FaqItem[] {
  const seen = new Set(cms.map((f) => f.question.trim().toLowerCase()));
  return [...cms, ...(SERVICE_FAQS[slug] ?? []).filter((f) => !seen.has(f.question.toLowerCase()))];
}
