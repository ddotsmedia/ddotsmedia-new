import { Cloud, Database, MonitorSmartphone, Plug, ShoppingCart, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { FeatureCard } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";

const techGroups: { category: string; icon: LucideIcon; technologies: string[] }[] = [
  { category: "Websites & apps", icon: MonitorSmartphone, technologies: ["Next.js", "React", "TypeScript", "React Native", "Tailwind CSS"] },
  { category: "Back end & data", icon: Database, technologies: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Redis"] },
  { category: "CMS & e-commerce", icon: ShoppingCart, technologies: ["Payload CMS", "WordPress", "WooCommerce", "PrestaShop", "Shopify"] },
  { category: "Hosting & deployment", icon: Cloud, technologies: ["Docker", "GitHub Actions", "Nginx", "Linux servers", "Cloudflare"] },
  { category: "Integrations", icon: Plug, technologies: ["WhatsApp", "Email (SMTP / Resend)", "Google Analytics", "Sentry", "Stripe"] },
];

/** Tools we work with, grouped by what they are used for. Names only: no third-party logos. */
export function TechnologySection() {
  return (
    <Section tone="deep" labelledBy="tech-heading">
      <div className="container">
        <div className="mb-12 max-w-2xl">
          <Eyebrow className="mb-4">Technology</Eyebrow>
          <Heading id="tech-heading" className="mb-4">
            Tools we work with
          </Heading>
          <p className="text-base leading-relaxed text-white/60 md:text-lg">
            The same tools we use to build and run our own platforms.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {techGroups.map(({ category, icon: Icon, technologies }, i) => (
            <Reveal key={category} delay={i * 0.06} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
              <FeatureCard className="h-full p-7">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-tile bg-teal-500/15 text-teal-300">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-white">{category}</h3>
                </div>
                <ul role="list" className="flex flex-wrap gap-2">
                  {technologies.map((name) => (
                    <li
                      key={name}
                      className="rounded-tile border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm font-medium text-white/75"
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              </FeatureCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
