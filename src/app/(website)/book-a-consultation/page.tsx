import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { ConsultationForm } from "@/components/forms/consultation-form";
import { getSiteSettings } from "@/lib/site-settings";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Book a Free IT & Software Consultation",
  description:
    "Book a free, no-obligation consultation about your website, app, ERP/CRM or IT project with Ddotsmedia in the UAE.",
  path: "/book-a-consultation",
  keywords: ["free IT consultation UAE", "software consultation Abu Dhabi", "digital transformation consultation Dubai"],
});

// CMS-driven: render per request. A build-time copy (CI has no database) would show empty "coming soon"
// content to the first visitor after each deploy.
export const dynamic = "force-dynamic";

export default async function BookConsultationPage() {
  const settings = await getSiteSettings();
  // Only https booking links are embedded; anything else falls back to the form.
  const bookingUrl = settings?.contact?.bookingUrl;
  const embed = bookingUrl && /^https:\/\//.test(bookingUrl) ? bookingUrl : null;

  return (
    <>
      <section className="pt-36 pb-16 bg-teal-950 text-white">
        <div className="container max-w-3xl">
          <Badge className="mb-4 bg-cyan-500/20 text-cyan-300 border-cyan-500/30">Free Consultation</Badge>
          <h1 className="text-heading-1 font-bold text-white mb-5">Book a Free Consultation</h1>
          <p className="text-white/70 text-xl leading-relaxed">
            No sales pitch — just a focused conversation about your situation. We&apos;ll ask the right questions and give you honest advice.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container max-w-3xl space-y-10">
          {embed ? (
            <>
              <iframe
                src={embed}
                title="Choose a time for a free consultation"
                className="h-[700px] w-full rounded-xl border border-slate-200"
                loading="lazy"
              />
              <details className="rounded-xl border border-slate-200 p-6">
                <summary className="cursor-pointer font-semibold text-slate-900">Prefer to send a message instead?</summary>
                <div className="mt-6">
                  <ConsultationForm />
                </div>
              </details>
            </>
          ) : (
            <ConsultationForm />
          )}
        </div>
      </section>
    </>
  );
}
