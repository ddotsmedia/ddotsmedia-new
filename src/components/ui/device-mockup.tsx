import * as React from "react";
import { cn } from "@/lib/utils";

export interface DeviceMockupProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
}

/** Window frame (traffic-light dots + title bar) for terminal or product UI. */
export function DeviceMockup({ title, className, children, ...props }: DeviceMockupProps) {
  return (
    <div
      className={cn("overflow-hidden rounded-panel border border-white/10 bg-elevated/70 shadow-2xl backdrop-blur-xl", className)}
      {...props}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-red-400/80" />
          <span className="size-2.5 rounded-full bg-accent-yellow/90" />
          <span className="size-2.5 rounded-full bg-success/90" />
        </div>
        {title && <span className="font-mono text-[11px] text-white/40">{title}</span>}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}
