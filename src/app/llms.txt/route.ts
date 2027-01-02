import { getLiveServices } from "@/lib/services";
import { getApprovedProjects } from "@/lib/work";
import { publicSummary } from "@/lib/work-cards";
import { ALL_FAQS } from "@/lib/faqs";
import { AREAS_SERVED, LEGAL_NAME, OFFICE_LOCATION, REGISTERED_OFFICE, SITE_NAME, SITE_URL } from "@/lib/seo";
import { siteConfig } from "@/config/site";

// Plain-text summary of the site for AI assistants (llmstxt.org). Built from the same CMS data as the pages.
export const dynamic = "force-dynamic";

const line = (s: string) => s.replace(/\s+/g, " ").trim();

export async function GET() {
  // A shorter file beats an error, so CMS failures leave a section out.
  const [services, projects] = await Promise.all([getLiveServices().catch(() => []), getApprovedProjects().catch(() => [])]);
  const out = [
    `# ${SITE_NAME}`,
    "",
    `> ${LEGAL_NAME} builds websites, mobile apps, e-commerce stores, ERP and CRM systems and custom software, and supports office IT, for businesses in the UAE.`,
    "",
    `- Operations: ${OFFICE_LOCATION}`,
    `- Registered office: ${REGISTERED_OFFICE}`,
    `- Areas served: ${AREAS_SERVED.join(", ")}`,
    `- Email: ${siteConfig.email}`,
    `- Get a quote: ${SITE_URL}/request-a-quote`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${SITE_URL}/services/${s.slug}): ${line(s.shortDescription)}`),
    "",
    "## Work",
    ...projects.map((p) => {
      const summary = publicSummary(p.summary);
      return `- [${p.title}](${SITE_URL}/work/${p.slug})${summary ? `: ${line(summary)}` : ""}`;
    }),
    "",
    "## Common questions",
    ...ALL_FAQS.flatMap((f) => [`### ${f.question}`, f.answer, ""]),
  ];
  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
