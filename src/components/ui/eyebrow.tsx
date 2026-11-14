import * as React from "react";
import { cn } from "@/lib/utils";

/** Small uppercase pill label placed above section headings. */
export function Eyebrow({ className, children, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.06em] text-teal-300",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
