import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { EstimatorForm, type EstimatorOptions } from "@/components/estimate/estimator-form";
import { getEstimatorRules } from "@/lib/estimator";
import { pageMeta } from "@/lib/seo";

const META = pageMeta({
  title: "Website & App Development Cost Estimator (AED)",
  description:
    "Estimate the cost of a website, mobile app or custom software project in the UAE in AED, then request an exact quote.",
  path: "/estimate",
  keywords: ["website cost UAE", "website price Dubai", "app development cost UAE", "website development cost Abu Dhabi"],
});

/** Kept out of search results until pricing rules are configured in the CMS. */
export async function generateMetadata(): Promise<Metadata> {
  const rules = await getEstimatorRules();
  const ready = (rules.projectTypes ?? []).some((t) => t.enabled !== false);
  return ready ? META : { ...META, robots: { index: false, follow: true } };
}

// CMS-driven: render per request. A build-time copy (CI has no database) would show empty "coming soon"
// content to the first visitor after each deploy.
export const dynamic = "force-dynamic";

export default async function EstimatePage() {
  const rules = await getEstimatorRules();
  const options: EstimatorOptions = {
    projectTypes: (rules.projectTypes ?? []).filter((t) => t.enabled !== false).map((t) => ({ key: t.key, label: t.label })),
    addOns: (rules.addOns ?? []).map((a) => ({ key: a.key, label: a.label, unitLabel: a.unitLabel ?? "unit", maxUnits: a.maxUnits ?? 20 })),
  };

  return (
    <>
      <section className="pt-36 pb-16 bg-teal-950 text-white">
        <div className="container max-w-3xl">
          <Badge className="mb-4 bg-teal-600/20 text-teal-300 border-teal-600/30">Estimator</Badge>
          <h1 className="text-heading-1 font-bold text-white mb-5">Project cost estimator</h1>
          <p className="text-white/70 text-xl leading-relaxed">
            Choose a project type and scope to see an indicative AED range. The exact price comes from a proposal.
          </p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container max-w-3xl">
          <EstimatorForm options={options} />
        </div>
      </section>
    </>
  );
}
