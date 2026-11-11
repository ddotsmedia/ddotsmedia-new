import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <section className="section bg-gradient-cta" aria-labelledby="cta-heading">
      <div className="container text-center">
        <div className="max-w-2xl mx-auto">
          <h2 id="cta-heading" className="text-heading-2 font-bold text-white mb-5">
            Ready to Build Something Great?
          </h2>
          <p className="text-white/80 text-lg leading-relaxed mb-8">
            Tell us about your project and we&apos;ll discuss the right approach. No jargon, no sales pressure—just an honest conversation about what technology can do for your business.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="xl" variant="default" className="bg-white text-teal-700 hover:bg-slate-100">
              <Link href="/request-a-quote">
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline-white">
              <Link href="/book-a-consultation">Book a Consultation</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
