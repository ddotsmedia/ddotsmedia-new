import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";

export interface CtaBandProps {
  eyebrow?: string;
  title: React.ReactNode;
  body: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  className?: string;
  labelledBy?: string;
}

/** Closing call-to-action band. Use once per page. */
export function CtaBand({ eyebrow, title, body, primary, secondary, className, labelledBy }: CtaBandProps) {
  return (
    <div className={cn("relative mx-auto max-w-3xl overflow-hidden rounded-panel border border-white/10 bg-elevated/60 px-6 py-14 text-center md:px-12", className)}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(23_160_148/0.25),transparent_70%)]" aria-hidden="true" />
      <div className="relative flex flex-col items-center gap-6">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Heading id={labelledBy} size="section" className="text-balance">{title}</Heading>
        <p className="max-w-[50ch] text-balance text-base leading-relaxed text-white/60 md:text-lg">{body}</p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href={primary.href}
            className="inline-flex items-center gap-2 rounded-tile bg-teal-600 px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_32px_rgb(23_160_148/0.45)] transition-colors duration-base ease-soft hover:bg-teal-500"
          >
            {primary.label} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className="inline-flex items-center gap-2 rounded-tile border border-white/20 px-7 py-3.5 text-sm font-semibold text-white/80 transition-colors duration-base ease-soft hover:border-white/40 hover:text-white"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
