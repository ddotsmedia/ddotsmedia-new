import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  question: string;
  answer: string;
}

/** Accessible accordion built on native <details> (no client JS needed). */
export function Faq({ items, className }: { items: readonly FaqItem[]; className?: string }) {
  return (
    <div className={cn("divide-y divide-white/10 rounded-panel border border-white/10", className)}>
      {items.map((item) => (
        <details key={item.question} className="group px-6 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-white marker:hidden">
            {item.question}
            <ChevronDown className="size-4 shrink-0 text-white/50 transition-transform duration-base ease-soft group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="pt-3 leading-relaxed text-white/60">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
