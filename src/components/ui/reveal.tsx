"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.2, 0.8, 0.2, 1] as const;

/** Fades in and rises 16px once, when scrolled into view. Static for reduced-motion users. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={cn(className)}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerSegment {
  text: string;
  accent?: boolean;
}

/** Headline whose words rise in sequence, 40ms apart. Accent segments get the gradient. */
export function StaggerWords({ segments, className }: { segments: StaggerSegment[]; className?: string }) {
  const reduce = useReducedMotion();
  const words = segments.flatMap((seg) =>
    seg.text.split(" ").map((word) => ({ word, accent: Boolean(seg.accent) }))
  );
  return (
    <span className={className}>
      {words.map(({ word, accent }, i) => (
        <React.Fragment key={`${word}-${i}`}>
          <motion.span
            className={cn("inline-block", accent && "text-gradient")}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.04, ease: EASE }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && " "}
        </React.Fragment>
      ))}
    </span>
  );
}
