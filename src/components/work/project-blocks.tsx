import * as React from "react";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FeatureCard } from "@/components/ui/card";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import type { LayoutBlock, MediaDoc } from "@/lib/work";

function mediaUrl(m: MediaDoc | number | string | null | undefined): string | null {
  return m && typeof m === "object" && m.url ? m.url : null;
}

function mediaAlt(m: MediaDoc | number | string | null | undefined, fallback: string): string {
  return (m && typeof m === "object" && m.alt) || fallback;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

/** Renders the CMS `layout` blocks of a case study, in order. Unknown or incomplete blocks are skipped. */
export function ProjectBlocks({ blocks }: { blocks: LayoutBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.blockType) {
          case "challenge":
            return (
              <Section key={i} tone="ink">
                <div className="container grid gap-10 lg:grid-cols-5">
                  <div className="lg:col-span-2">
                    <Eyebrow className="mb-5">{block.title || "The challenge"}</Eyebrow>
                  </div>
                  <p className="whitespace-pre-line text-lg leading-relaxed text-white/70 lg:col-span-3">{block.body}</p>
                </div>
              </Section>
            );

          case "feature-gallery":
            return (
              <Section key={i} tone="deep">
                <div className="container">
                  <div className="grid gap-6 md:grid-cols-2">
                    {block.items.map((item, j) => {
                      const src = mediaUrl(item.image);
                      if (!src) return null;
                      return (
                        <figure key={j} className="overflow-hidden rounded-card border border-white/10 bg-elevated/50">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={src} alt={mediaAlt(item.image, item.caption)} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                          <figcaption className="px-5 py-4 text-sm text-white/60">{item.caption}</figcaption>
                        </figure>
                      );
                    })}
                  </div>
                </div>
              </Section>
            );

          case "architecture":
            return (
              <Section key={i} tone="ink">
                <div className="container">
                  <Eyebrow className="mb-5">Architecture</Eyebrow>
                  {block.intro && <p className="mb-10 max-w-3xl text-lg leading-relaxed text-white/65">{block.intro}</p>}
                  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {block.stack.map((s) => (
                      <li key={s.name}>
                        <FeatureCard className="h-full p-5" spotlight={false}>
                          <div className="font-mono text-sm font-semibold text-teal-300">{s.name}</div>
                          {s.role && <div className="mt-1 text-sm text-white/55">{s.role}</div>}
                        </FeatureCard>
                      </li>
                    ))}
                  </ul>
                </div>
              </Section>
            );

          case "result":
            return (
              <Section key={i} tone="deep">
                <div className="container">
                  <FeatureCard spotlight={false} className="max-w-2xl p-8">
                    <div className="font-mono text-5xl font-semibold text-accent-yellow">{block.metric}</div>
                    <div className="mt-3 text-lg text-white">{block.label}</div>
                    <div className="mt-5 text-sm text-white/50">
                      Source: {block.source} · Measured {formatDate(block.date)}
                    </div>
                  </FeatureCard>
                </div>
              </Section>
            );

          case "quote": {
            const t = block.testimonial;
            if (!block.permissionGranted || typeof t !== "object" || !t) return null;
            return (
              <Section key={i} tone="ink">
                <figure className="container max-w-3xl">
                  <blockquote className="text-xl leading-relaxed text-white/85 md:text-2xl">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 text-sm text-white/55">
                    <span className="font-semibold text-white">{t.clientName}</span>
                    {t.clientRole && <>, {t.clientRole}</>}
                    {t.company && <>, {t.company}</>}
                  </figcaption>
                </figure>
              </Section>
            );
          }

          case "before-after": {
            const before = mediaUrl(block.beforeImage);
            const after = mediaUrl(block.afterImage);
            if (!before || !after) return null;
            return (
              <Section key={i} tone="deep">
                <div className="container">
                  <BeforeAfterSlider
                    before={{ src: before, alt: mediaAlt(block.beforeImage, block.beforeLabel || "Before") }}
                    after={{ src: after, alt: mediaAlt(block.afterImage, block.afterLabel || "After") }}
                    beforeLabel={block.beforeLabel || "Before"}
                    afterLabel={block.afterLabel || "After"}
                  />
                </div>
              </Section>
            );
          }

          default:
            return null;
        }
      })}
    </>
  );
}
