import * as React from "react";
import { cn } from "@/lib/utils";

export interface LogoWallProps extends React.HTMLAttributes<HTMLUListElement> {
  items: readonly string[];
}

/** Grid of neutral name tiles (technologies, partners). Text-only: no third-party logos. */
export function LogoWall({ items, className, ...props }: LogoWallProps) {
  return (
    <ul role="list" className={cn("grid grid-cols-2 gap-2.5", className)} {...props}>
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-2 rounded-tile border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-medium text-white/70"
        >
          <span className="size-1.5 shrink-0 rounded-full bg-teal-400/80" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
