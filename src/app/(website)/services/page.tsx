import type { Metadata } from "next";
import Link from "next/link";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Services — Software Development, IT & Digital Marketing UAE",
  description: "Ddotsmedia Technologies offers software development, IT infrastructure, digital marketing and HR consultancy services for UAE businesses.",
};

const CATEGORY_LABELS: Record<string, string> = {
  "software-development": "Software & Digital Product Development",
  "it-support": "IT Infrastructure & Managed Services",
  "digital-marketing": "Digital Growth & Business Services",
  "hr-recruitment": "HR & Recruitment",
  "design-branding": "Design & Branding",
  "cloud": "Cloud Solutions",
  "data-analytics": "Data & Analytics",
  "cybersecurity": "Cybersecurity",
};

const CATEGORY_ORDER = [
  "software-development",
  "it-support",
  "digital-marketing",
  "hr-recruitment",
  "design-branding",
  "cloud",
  "data-analytics",
  "cybersecurity",
];

export default async function ServicesPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const servicesByCategory: Record<string, any[]> = {};

  try {
    const payload = await getPayload({ config: configPromise });
    const result = await payload.find({
      collection: "services",
      where: { status: { not_equals: "hidden" } },
      sort: "order",
      limit: 100,
      depth: 0,
    });

    for (const svc of result.docs) {
      const cat = (svc.category as string) ?? "software-development";
      if (!servicesByCategory[cat]) servicesByCategory[cat] = [];
      servicesByCategory[cat].push(svc);
    }
  } catch (err) {
    console.error("[services] CMS fetch failed:", err);
  }

  const categories = CATEGORY_ORDER.filter((c) => servicesByCategory[c]?.length);

  return (
    <>
      <section className="pt-24 pb-16 bg-teal-950 text-white">
        <div className="container">
          <Badge className="mb-4 bg-teal-600/20 text-teal-300 border-teal-600/30">Services</Badge>
          <h1 className="text-heading-1 font-bold text-white mb-5 max-w-3xl">
            What We Deliver
          </h1>
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            Technology services across software development, IT infrastructure and digital growth — tailored for UAE businesses.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container space-y-16">
          {categories.length === 0 && (
            <p className="text-slate-500 text-center py-12">
              Services coming soon. Check back shortly.
            </p>
          )}

          {categories.map((cat) => (
            <div key={cat}>
              <h2 className="text-heading-3 font-bold text-slate-900 mb-8 pb-4 border-b border-slate-100">
                {CATEGORY_LABELS[cat] ?? cat}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {servicesByCategory[cat].map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="group p-6 rounded-xl border border-slate-200 hover:border-teal-200 hover:shadow-card bg-white transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">
                        {svc.title}
                      </h3>
                      {svc.status === "coming-soon" && (
                        <span className="text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 rounded px-1.5 py-0.5 ml-2 shrink-0">
                          Soon
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed mb-3">{svc.shortDescription}</p>
                    <span className="text-xs font-semibold text-teal-700 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn more <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-slate-50 border-t border-slate-200">
        <div className="container text-center max-w-xl mx-auto">
          <h2 className="text-heading-3 font-bold text-slate-900 mb-4">Not Sure What You Need?</h2>
          <p className="text-slate-500 mb-6">We&apos;re happy to discuss your situation and recommend the right approach — with no obligation.</p>
          <Button asChild><Link href="/book-a-consultation">Book a Free Consultation <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
      </section>
    </>
  );
}
