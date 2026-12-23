import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { Faq } from "@/components/ui/faq";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { HOME_FAQS, faqJsonLd } from "@/lib/faqs";

/** The most common buyer questions, with a link to the full FAQ page. */
export function FaqSection() {
  return (
    <Section tone="ink" labelledBy="faq-heading">
      <JsonLd data={faqJsonLd(HOME_FAQS)} />
      <div className="container grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <Eyebrow className="mb-4">FAQ</Eyebrow>
          <Heading id="faq-heading" className="mb-4">
            Common questions
          </Heading>
          <p className="mb-6 text-base leading-relaxed text-white/60 md:text-lg">
            Quotes, timelines and what happens after launch.
          </p>
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-300 transition-colors duration-fast ease-soft hover:text-white"
          >
            All questions <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <Reveal>
          <Faq items={HOME_FAQS} />
        </Reveal>
      </div>
    </Section>
  );
}
