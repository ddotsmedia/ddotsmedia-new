"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

/** Previous / next case study. Uses the View Transitions API when available. */
export function ProjectNav({ prev, next }: { prev: { slug: string; title: string } | null; next: { slug: string; title: string } | null }) {
  const router = useRouter();

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (!doc.startViewTransition || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    doc.startViewTransition(() => router.push(href));
  };

  return (
    <nav aria-label="More case studies" className="container flex flex-wrap items-center justify-between gap-6 py-12">
      {prev ? (
        <Link href={`/work/${prev.slug}`} onClick={(e) => go(e, `/work/${prev.slug}`)} className="group inline-flex items-center gap-3 text-white/70 hover:text-white">
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span><span className="block text-xs uppercase tracking-[0.08em] text-white/60">Previous</span>{prev.title}</span>
        </Link>
      ) : <span />}
      {next && (
        <Link href={`/work/${next.slug}`} onClick={(e) => go(e, `/work/${next.slug}`)} className="group inline-flex items-center gap-3 text-right text-white/70 hover:text-white">
          <span><span className="block text-xs uppercase tracking-[0.08em] text-white/60">Next</span>{next.title}</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
