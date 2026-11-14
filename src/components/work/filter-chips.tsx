"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGroup, motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface FilterItem {
  href: string;
  label: string;
}

/** Crawlable filter links. The active pill glides between chips (shared layout animation). */
export function FilterChips({ items, label }: { items: FilterItem[]; label: string }) {
  const pathname = usePathname();
  return (
    <LayoutGroup id={`filters-${label}`}>
      <ul className="flex flex-wrap gap-2" aria-label={label}>
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href} className="relative">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative isolate inline-flex rounded-tile border px-3.5 py-1.5 text-sm font-medium transition-colors duration-fast ease-soft",
                  active ? "border-transparent text-white" : "border-white/15 text-white/70 hover:border-teal-400/50 hover:text-white"
                )}
              >
                {active && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-tile bg-teal-600" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
                )}
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </LayoutGroup>
  );
}
