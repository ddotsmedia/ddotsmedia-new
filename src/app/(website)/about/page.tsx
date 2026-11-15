import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Us — UAE Web & Software Development Company",
  description:
    "Ddotsmedia Technologies LLC is a UAE technology company building websites, apps and business software, and supporting IT for companies across the Emirates.",
  path: "/about",
  keywords: ["about Ddotsmedia", "Ddotsmedia Technologies LLC", "UAE technology company"],
});

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-16 bg-teal-950 text-white">
        <div className="container">
          <Badge className="mb-4 bg-teal-600/20 text-teal-300 border-teal-600/30">About Us</Badge>
          <h1 className="text-heading-1 font-bold text-white mb-5 max-w-3xl">
            Ddotsmedia Technologies LLC
          </h1>
          <p className="text-white/70 text-xl leading-relaxed max-w-2xl">
            A UAE-based technology company providing software development, digital transformation and IT solutions to businesses across the Emirates and beyond.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-heading-2 font-bold text-slate-900 mb-5">What we do</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-5">
                Ddotsmedia Technologies LLC is a UAE company that builds websites, mobile apps and business software, sets up and supports office IT, and runs digital marketing.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                We also build and run our own platforms, such as DdotsMediaJobs, so the hosting, updates and support we offer clients are things we do every day for ourselves.
              </p>
              <p className="text-slate-600 leading-relaxed">
                You can see our live projects on the <Link href="/work" className="font-semibold text-teal-700 underline underline-offset-2">Work</Link> page.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-8">
              <h3 className="font-semibold text-slate-900 mb-6">Our services</h3>
              <div className="space-y-5">
                {[
                  { title: "Software & Digital Product Development", desc: "Websites, web and mobile apps, SaaS platforms, ERP systems, custom software and UI/UX design." },
                  { title: "IT Infrastructure & Managed Services", desc: "IT support, hardware and networking, CCTV, cloud and DevOps, automation and professional business email." },
                  { title: "Digital Growth & Business Services", desc: "E-commerce, CRM, SEO, social media marketing, HR consultancy and recruitment." },
                ].map((div) => (
                  <div key={div.title} className="border-l-2 border-teal-600 pl-4">
                    <h4 className="font-medium text-slate-900 mb-1">{div.title}</h4>
                    <p className="text-sm text-slate-500">{div.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white border-t border-slate-100">
        <div className="container text-center max-w-xl mx-auto">
          <h2 className="text-heading-3 font-bold text-slate-900 mb-4">Want to work with us?</h2>
          <p className="text-slate-500 mb-6">Tell us what you need, or call or WhatsApp us.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button asChild>
              <Link href="/contact">Contact Us <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/work">View Our Work</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
