import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { FeatureCard } from "@/components/ui/card";
import { LogoWall } from "@/components/ui/logo-wall";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const techGroups = [
  { category: "Frontend", tone: "text-teal-300", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Native"] },
  { category: "Backend", tone: "text-white/80", technologies: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Redis"] },
  { category: "CMS & Commerce", tone: "text-accent-yellow", technologies: ["Payload CMS", "WordPress", "WooCommerce", "PrestaShop", "Shopify"] },
  { category: "Cloud & DevOps", tone: "text-success", technologies: ["Docker", "GitHub Actions", "Nginx", "Linux VPS", "Cloudflare"] },
  { category: "Integrations", tone: "text-teal-300", technologies: ["WhatsApp API", "Resend / SMTP", "GA4", "Sentry", "Stripe"] },
];

export function TechnologySection() {
  return (
    <Section tone="ink" labelledBy="tech-heading">
      <div className="container">
        <div className="mb-16 grid items-end gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow className="mb-5">Technology</Eyebrow>
            <Heading id="tech-heading">
              Built with the Right Tools <span className="text-gradient">for Your Scale</span>
            </Heading>
          </div>
          <p className="text-base leading-relaxed text-white/50 md:text-lg">
            We select stable, proven technologies appropriate for your project&apos;s scale and longevity—not the newest framework for its own sake.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {techGroups.map(({ category, tone, technologies }, i) => (
            <Reveal key={category} delay={i * 0.06} className="h-full">
              <FeatureCard spotlight={false} className="h-full p-5">
                <div className={cn("mb-4 text-[11px] font-bold uppercase tracking-[0.08em]", tone)}>{category}</div>
                <LogoWall items={technologies} className="grid-cols-1 gap-2" />
              </FeatureCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
