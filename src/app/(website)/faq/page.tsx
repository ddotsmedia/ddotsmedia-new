import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Faq } from "@/components/ui/faq";
import { CtaBand } from "@/components/ui/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { ALL_FAQS, FAQ_GROUPS, faqJsonLd } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Frequently asked questions",
  description:
    "Answers to common questions about working with Ddotsmedia: quotes and pricing, timelines, progress updates, hosting and support after launch.",
  path: "/faq",
  keywords: ["website development cost UAE", "how long to build a website", "software company Abu Dhabi FAQ"],
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(ALL_FAQS)} />
      <section aria-labelledby="faq-page-heading" className="hero-glow relative overflow-hidden pt-32 pb-20 text-white md:pb-28">
        <div className="container">
          <div className="mb-8">
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
          </div>
          <Eyebrow className="mb-6">FAQ</Eyebrow>
          <Heading as="h1" id="faq-page-heading" size="display" className="mb-6 max-w-3xl">
            Frequently asked questions
          </Heading>
          <p className="max-w-2xl text-lg leading-relaxed text-white/65">
            Quotes, timelines, how we work and what happens after launch.
          </p>
        </div>
      </section>

      <Section tone="ink">
        <div className="container grid gap-14">
          {FAQ_GROUPS.map((group) => (
            <div key={group.title} className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
              <Heading as="h2" size="card" className="text-xl text-teal-300">
                {group.title}
              </Heading>
              <Faq items={group.items} />
            </div>
          ))}
        </div>
      </Section>

      <Section tone="ink">
        <div className="container">
          <CtaBand
            eyebrow="Still have a question?"
            labelledBy="faq-cta-heading"
            title="Ask us directly"
            body="Tell us what you need, or call or WhatsApp us."
            primary={{ href: "/request-a-quote", label: "Get a quote" }}
            secondary={{ href: "https://wa.me/971558984588", label: "Chat on WhatsApp" }}
          />
        </div>
      </Section>
    </>
  );
}
