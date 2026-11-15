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
          labelledBy="cta-heading"
          title="Have a project in mind?"
          body="Tell us what you need and we will reply within two working days. If it is urgent, call or WhatsApp us."
          primary={{ href: "/request-a-quote", label: "Get a quote" }}
          secondary={{ href: "/book-a-consultation", label: "Book a free consultation" }}
          />
        </Reveal>
      </div>
    </Section>
  );
}
