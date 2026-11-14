import * as React from "react";
import { cn } from "@/lib/utils";

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  value: React.ReactNode;
  label: React.ReactNode;
}

/** Figure with a caption. Only pass figures that can be verified. */
export function Stat({ value, label, className, ...props }: StatProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)} {...props}>
      <div className="font-mono text-2xl font-semibold text-white">{value}</div>
      <div className="text-xs font-semibold uppercase tracking-[0.08em] text-white/50">{label}</div>
    </div>
  );
}
