"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/** Div that exposes pointer position as --mx / --my so CSS can draw a hover spotlight. */
export function SpotlightCard({ className, onPointerMove, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("spotlight", className)}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
        onPointerMove?.(e);
      }}
      {...props}
    />
  );
}
