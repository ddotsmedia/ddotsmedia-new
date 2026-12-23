import { CountUp } from "@/components/ui/count-up";
import { getApprovedProjects } from "@/lib/work";
import { getLiveServices } from "@/lib/services";

/**
 * Three figures counted live from the CMS, so each one can be checked on this site:
 * projects on the Work page, own platforms among them, and services on the Services page.
 * A figure of zero is hidden; with fewer than two figures the band is not rendered.
 */
export async function StatsSection() {
  const [projects, services] = await Promise.all([getApprovedProjects().catch(() => []), getLiveServices().catch(() => [])]);
  const stats = [
    { value: projects.length, label: "Live projects on our Work page" },
    { value: projects.filter((p) => p.kind === "own-product").length, label: "Platforms we built and run ourselves" },
    { value: services.length, label: "Services, from websites to IT support" },
  ].filter((stat) => stat.value > 0);
  if (stats.length < 2) return null;

  return (
    <section aria-label="Ddotsmedia in numbers" className="border-y border-white/10 bg-deep text-white">
      <dl className="container grid divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse gap-2 px-2 py-8 sm:px-8 sm:py-10 sm:first:pl-0">
            <dt className="max-w-[24ch] text-sm font-medium leading-snug text-white/60">{label}</dt>
            <dd className="font-mono text-5xl font-semibold tracking-tight text-teal-300 md:text-6xl">
              <CountUp value={value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
