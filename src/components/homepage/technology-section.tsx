import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";

const techGroups = [
  { category: "Websites & apps", technologies: "Next.js, React, TypeScript, React Native, Tailwind CSS" },
  { category: "Back end & data", technologies: "Node.js, Python, PostgreSQL, MongoDB, Redis" },
  { category: "CMS & e-commerce", technologies: "Payload CMS, WordPress, WooCommerce, PrestaShop, Shopify" },
  { category: "Hosting & deployment", technologies: "Docker, GitHub Actions, Nginx, Linux servers, Cloudflare" },
  { category: "Integrations", technologies: "WhatsApp, email (SMTP / Resend), Google Analytics, Sentry, Stripe" },
];

/** Tools we work with: a plain list, no logo wall. */
export function TechnologySection() {
  return (
    <Section tone="ink" labelledBy="tech-heading">
      <div className="container">
        <Heading id="tech-heading" className="mb-10 max-w-2xl">
          Tools we work with
        </Heading>
        <dl className="divide-y divide-white/10 border-y border-white/10">
          {techGroups.map(({ category, technologies }, i) => (
            <Reveal key={category} delay={i * 0.06} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <dt className="text-sm font-semibold text-white">{category}</dt>
              <dd className="text-sm leading-relaxed text-white/60">{technologies}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
