import * as React from "react";
import { cn } from "@/lib/utils";

const tones = {
  ink: "bg-ink text-white",
  deep: "bg-deep text-white",
  paper: "bg-paper text-ink",
} as const;

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  tone?: keyof typeof tones;
  labelledBy?: string;
}

/** Page section with a surface tone and the shared vertical rhythm (.section). */
export function Section({ tone = "ink", labelledBy, className, children, ...props }: SectionProps) {
  return (
    <section aria-labelledby={labelledBy} className={cn("section relative overflow-hidden", tones[tone], className)} {...props}>
      {children}
    </section>
  );
}
