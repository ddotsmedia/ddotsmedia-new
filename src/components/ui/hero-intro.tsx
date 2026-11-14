import { cn } from "@/lib/utils";

export interface HeroSegment {
  text: string;
  accent?: boolean;
}

/**
 * Hero headline with a CSS-only staggered rise. Words are visible in the first paint
 * (transform only, no opacity), so the H1 counts as LCP immediately, without waiting for JS.
 */
export function HeroWords({ segments, className }: { segments: HeroSegment[]; className?: string }) {
  const words = segments.flatMap((seg) => seg.text.split(" ").map((word) => ({ word, accent: Boolean(seg.accent) })));
  return (
    <span className={cn("hero-words", className)}>
      {words.map(({ word, accent }, i) => (
        <span key={`${word}-${i}`}>
          <span className={cn("hero-word", accent && "text-gradient")}>{word}</span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}
