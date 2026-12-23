const capabilities = [
  "Websites",
  "Mobile apps",
  "Online stores",
  "Custom software",
  "ERP systems",
  "CRM systems",
  "SaaS platforms",
  "UI/UX design",
  "AI automation",
  "Cloud & DevOps",
  "IT support",
  "Networking",
  "CCTV",
  "Business email",
  "SEO",
];

/** Items are spans, not list items: the ticker is a decorative strip that deliberately runs past the screen edge. */
function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {capabilities.map((name) => (
        <span key={name} className="flex items-center whitespace-nowrap text-sm font-semibold uppercase tracking-[0.12em] text-white/55">
          <span className="px-6">{name}</span>
          <span className="size-1.5 rounded-full bg-teal-400/70" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

/** Slow ticker of what we build, under the hero. The list is doubled so the loop is seamless. */
export function CapabilityMarquee() {
  return (
    <section aria-label="What we build" className="marquee overflow-hidden border-t border-white/10 bg-ink py-5">
      <div className="marquee-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
