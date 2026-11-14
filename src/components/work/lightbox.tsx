"use client";

import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

/** Image grid with a Radix Dialog lightbox. Keys: ←/→ to step, Esc to close (Radix). */
export function Lightbox({ images }: { images: LightboxImage[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const n = images.length;
  const step = (d: number) => setOpen((i) => (i === null ? null : (i + d + n) % n));
  const current = open !== null ? images[open] : undefined;

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {images.map((img, i) => (
          <figure key={`${img.src}-${i}`} className="overflow-hidden rounded-card border border-white/10 bg-elevated/50">
            <button type="button" onClick={() => setOpen(i)} className="block w-full cursor-zoom-in focus-visible:outline-accent-yellow" aria-label={`Open image: ${img.caption || img.alt}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover transition-transform duration-slow ease-soft hover:scale-[1.02]" />
            </button>
            {img.caption && <figcaption className="px-5 py-4 text-sm text-white/60">{img.caption}</figcaption>}
          </figure>
        ))}
      </div>

      <Dialog.Root open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-sm" />
          <Dialog.Content
            className="fixed inset-4 z-50 flex flex-col items-center justify-center outline-none md:inset-10"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
              if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
            }}
          >
            <Dialog.Title className="sr-only">{current?.caption || current?.alt || "Image"}</Dialog.Title>
            <Dialog.Description className="sr-only">Use the arrow keys to move between images.</Dialog.Description>
            {current && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={current.src} alt={current.alt} className="max-h-[80vh] w-auto max-w-full rounded-tile object-contain" />
            )}
            {current?.caption && <p className="mt-4 text-sm text-white/70">{current.caption}</p>}
            <div className="mt-6 flex items-center gap-3">
              <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 text-white">
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next image" className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 text-white">
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
            <Dialog.Close aria-label="Close" className="absolute right-0 top-0 inline-flex size-10 items-center justify-center rounded-full border border-white/20 text-white">
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
