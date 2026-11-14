import { Section } from "@/components/ui/section";
import { CtaBand } from "@/components/ui/cta-band";
import { Reveal } from "@/components/ui/reveal";

/** The single closing CTA on the homepage. */
export function CtaSection() {
  return (
    <Section tone="ink" labelledBy="cta-heading">
      <div className="container">
        <Reveal>
          <CtaBand
            eyebrow="Start Today"
            labelledBy="cta-heading"
            title={
              <>
                Ready to Build <span className="text-gradient">Something Great?</span>
              </>
            }
            body="Tell us about your project and we'll discuss the right approach. No jargon, no sales pressure—just an honest conversation about what technology can do for your business."
            primary={{ href: "/request-a-quote", label: "Request a Quote" }}
            secondary={{ href: "/book-a-consultation", label: "Book a Free Consultation" }}
          />
        </Reveal>
      </div>
    </Section>
  );
}
