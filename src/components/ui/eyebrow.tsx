import * as React from "react";
import { cn } from "@/lib/utils";

/** Small uppercase label placed above section headings (plain text, no pill). */
export function Eyebrow({ className, children, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-teal-300",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
