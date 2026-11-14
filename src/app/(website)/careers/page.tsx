import type { Metadata } from "next";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Mail, Briefcase, Heart, TrendingUp, Users } from "lucide-react";
import { CareerApplyForm } from "@/components/forms/career-apply-form";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Careers — Software & IT Jobs in UAE",
  description:
    "Join Ddotsmedia Technologies, a UAE software and IT company. See open roles or send a speculative application.",
  path: "/careers",
  keywords: ["software developer jobs UAE", "IT jobs Abu Dhabi", "web developer jobs Dubai"],
});

const TYPE_LABELS: Record<string, string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  "contract": "Contract",
  "internship": "Internship",
  "remote": "Remote",
};

const values = [
  { icon: TrendingUp, title: "Grow Fast", description: "We are a small team growing quickly — there is real scope to take on responsibility and move up." },
  { icon: Users, title: "Collaborative Culture", description: "No unnecessary hierarchy. Good ideas are welcome from anyone." },
  { icon: Heart, title: "Meaningful Work", description: "Every project we ship makes a real difference to a UAE business or its customers." },
  { icon: Briefcase, title: "Stability", description: "We work with long-term clients and have a healthy pipeline — this is not a venture-funded startup burning cash." },
];

export default async function CareersPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let openings: any[] = [];

  try {
    const payload = await getPayload({ config: configPromise });
    const result = await payload.find({
      collection: "job-listings",
      where: { status: { equals: "open" } },
      sort: "-featured,createdAt",
      limit: 50,
      depth: 0,
    });
    openings = result.docs;
  } catch (err) {
    console.error("[careers] CMS fetch failed:", err);
  }

  return (
    <>
      <section className="pt-24 pb-16 bg-teal-950 text-white">
        <div className="container">
          <Badge className="mb-4 bg-teal-600/20 text-teal-300 border-teal-600/30">Careers</Badge>
          <h1 className="text-heading-1 font-bold text-white mb-5 max-w-3xl">Work With Us</h1>
          <p className="text-white/70 text-xl max-w-xl leading-relaxed">
            We build technology that helps UAE businesses grow. If you are passionate about crafting software that actually works, we&apos;d like to hear from you.
          </p>
        </div>
      </section>

      {/* Why work here */}
      <section className="section bg-white">
        <div className="container">
          <h2 className="text-heading-2 font-bold text-slate-900 mb-3 text-center">Why Ddotsmedia?</h2>
          <p className="text-slate-500 text-center mb-10 max-w-xl mx-auto">
            We are a growing UAE technology company — practical, honest and good to work with.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="p-6 rounded-xl border border-slate-100 bg-slate-50">
                <div className="p-2.5 w-fit rounded-lg bg-teal-50 text-teal-700 mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>

          {/* Open positions */}
          <h2 className="text-heading-3 font-bold text-slate-900 mb-6">Open Positions</h2>

          {openings.length === 0 ? (
            <div className="text-center py-10 border border-dashed border-slate-200 rounded-xl text-slate-400">
              No open positions right now — check back soon or send a speculative application below.
            </div>
          ) : (
            <div className="space-y-3 mb-10">
              {openings.map((job) => (
                <div
                  key={job.slug}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 p-5 rounded-xl border border-slate-200 bg-white hover:border-teal-300 hover:shadow-card transition-all"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-slate-900">{job.title}</h3>
                      {job.featured && (
                        <span className="text-[10px] font-semibold bg-teal-50 text-teal-700 border border-teal-200 rounded px-1.5 py-0.5">Featured</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-3 mt-1">
                      {job.department && <span className="text-xs text-slate-500">{job.department}</span>}
                      {job.department && <span className="text-slate-200">·</span>}
                      <span className="text-xs text-slate-500">{TYPE_LABELS[job.type] ?? job.type}</span>
                      {job.location && (
                        <>
                          <span className="text-slate-200">·</span>
                          <span className="text-xs text-slate-500">
                            <MapPin className="h-3 w-3 inline mr-0.5" />{job.location}
                          </span>
                        </>
                      )}
                      {job.salary && (
                        <>
                          <span className="text-slate-200">·</span>
                          <span className="text-xs text-slate-500">{job.salary}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <a href={`#apply-${job.slug}`}>Apply Now</a>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Application forms for open positions */}
      {openings.map((job) => (
        <section
          key={job.slug}
          id={`apply-${job.slug}`}
          className="section bg-slate-50 border-t border-slate-100"
        >
          <div className="container max-w-2xl mx-auto">
            {job.department && (
              <Badge className="mb-3 bg-teal-50 text-teal-700 border-teal-200">{job.department}</Badge>
            )}
            <h2 className="text-heading-3 font-bold text-slate-900 mb-2">Apply — {job.title}</h2>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">
              Send your application below. No cover letter is required but it helps us understand why this role interests you. CV can be shared as a link or emailed to{" "}
              <a href="mailto:careers@ddotsmedia.com" className="text-teal-700 hover:underline">
                careers@ddotsmedia.com
              </a>.
            </p>
            <CareerApplyForm position={job.title} department={job.department ?? "general"} />
          </div>
        </section>
      ))}

      {/* Speculative application */}
      <section id="apply-speculative" className="section bg-white border-t border-slate-200">
        <div className="container max-w-2xl mx-auto">
          <h2 className="text-heading-3 font-bold text-slate-900 mb-2">Speculative Application</h2>
          <p className="text-slate-500 text-sm mb-8 leading-relaxed">
            Don&apos;t see a role that fits? Send a speculative application and tell us what you are good at. If a suitable opening comes up we will reach out.
          </p>
          <CareerApplyForm position="Speculative Application" department="general" />
        </div>
      </section>

      <section className="section bg-teal-950 text-white">
        <div className="container max-w-xl mx-auto text-center">
          <div className="flex gap-3 justify-center mb-4">
            <Mail className="h-6 w-6 text-teal-400" />
          </div>
          <h2 className="text-heading-3 font-bold text-white mb-4">Prefer Email?</h2>
          <p className="text-white/70 mb-6 leading-relaxed">
            Send your CV and a short note to{" "}
            <a href="mailto:careers@ddotsmedia.com" className="text-teal-300 hover:underline">
              careers@ddotsmedia.com
            </a>. We read every application.
          </p>
          <Button asChild variant="outline-white">
            <Link href="/about">Learn About Our Team <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}
