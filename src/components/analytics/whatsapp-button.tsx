"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

/** Floating WhatsApp button. The prefilled message names the page the visitor is on. */
export function WhatsAppButton({ number }: { number: string }) {
  const pathname = usePathname();
  const digits = number.replace(/\D/g, "");
  if (!digits) return null;

  const last = pathname.split("/").filter(Boolean).pop();
  const pageName = last ? last.replace(/-/g, " ") : "your homepage";
  const text = `Hello Ddotsmedia, I'm looking at ${pageName}. Could you help me with a project?`;
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      onClick={() => {
        const w = window as unknown as { gtag?: (...args: unknown[]) => void };
        w.gtag?.("event", "whatsapp_click", { page_path: pathname });
      }}
      className="fixed bottom-4 right-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-xl transition-transform hover:scale-105 md:bottom-6 md:right-6"
    >
      <MessageCircle className="size-7" aria-hidden="true" />
    </a>
  );
}
