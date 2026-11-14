import * as React from "react";
import { cn } from "@/lib/utils";

const sizes = {
  display: "text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.05] tracking-[-0.02em]",
  section: "text-[clamp(1.875rem,3.5vw,2.75rem)] leading-[1.12] tracking-[-0.01em]",
  card: "text-lg leading-snug",
} as const;

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3";
  size?: keyof typeof sizes;
}

/** Heading with the design-system type scale. Wrap accents in `<span className="text-gradient">`. */
export function Heading({ as: Tag = "h2", size = "section", className, children, ...props }: HeadingProps) {
  return (
    <Tag className={cn("font-bold text-current", sizes[size], className)} {...props}>
      {children}
    </Tag>
  );
}
