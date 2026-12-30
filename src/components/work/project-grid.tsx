import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FeatureCard } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import type { MediaDoc, Project } from "@/lib/work";
import { publicSummary } from "@/lib/work-cards";

function previewUrl(p: Project): string | null {
  const m = p.previewImage as MediaDoc | null | undefined;
  return m && typeof m === "object" && m.url ? m.url : null;
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => {
        const img = previewUrl(p);
        return (
          <Reveal key={p.id} delay={(i % 3) * 0.06}>
            <Link href={`/work/${p.slug}`} className="group block h-full">
              <FeatureCard className="flex h-full flex-col overflow-hidden p-0">
                {img ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={img} alt="" aria-hidden="true" loading="lazy" className="aspect-[16/10] w-full border-b border-white/10 object-cover object-top" />
                ) : (
                  <div className="aspect-[16/10] border-b border-white/10 bg-deep" aria-hidden="true" />
                )}
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="text-xs font-bold uppercase tracking-[0.08em] text-teal-300">
                    {p.kind === "own-product" ? "Own product" : "Client project"}
                    {p.completedYear ? ` · ${p.completedYear}` : ""}
                  </div>
                  <h3 className="text-lg font-bold text-white">{p.title}</h3>
                  {publicSummary(p.summary) && <p className="text-sm leading-relaxed text-white/55">{publicSummary(p.summary)}</p>}
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-bold text-teal-300 transition-colors duration-fast ease-soft group-hover:text-white">
                    View case study <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </FeatureCard>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
