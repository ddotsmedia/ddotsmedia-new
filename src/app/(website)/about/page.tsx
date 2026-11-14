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
              <h2 className="text-heading-2 font-bold text-slate-900 mb-5">Our Mission</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-5">
                We help UAE businesses and organisations adopt, build and operate technology that makes them more competitive, more efficient and better connected to their customers.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                Our team builds software products, digital platforms and IT infrastructure with the goal of delivering real, measurable business value—not technology for its own sake.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We believe in honest communication, maintainable solutions and long-term partnerships with the businesses we serve.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-8">
              <h3 className="font-semibold text-slate-900 mb-6">Business Divisions</h3>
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

      {/* Values */}
      <section className="section bg-slate-50">
        <div className="container">
          <h2 className="text-heading-2 font-bold text-slate-900 mb-10 text-center">How We Work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Transparency", desc: "Clear communication about scope, timelines and trade-offs throughout every engagement." },
              { title: "Quality First", desc: "We build maintainable, tested software—not quick fixes that create long-term problems." },
              { title: "Business Focus", desc: "Technology decisions are always grounded in your business goals, not technical preferences." },
              { title: "Long-term Partnership", desc: "We stay engaged after launch to support, improve and evolve your platform as needed." },
            ].map((val) => (
              <div key={val.title} className="p-6 rounded-xl bg-white border border-slate-200">
                <h3 className="font-semibold text-slate-900 mb-2">{val.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white border-t border-slate-100">
        <div className="container text-center max-w-xl mx-auto">
          <h2 className="text-heading-3 font-bold text-slate-900 mb-4">Want to work with us?</h2>
          <p className="text-slate-500 mb-6">Get in touch to discuss your project or learn more about our services.</p>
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
