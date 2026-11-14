"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Send, X } from "lucide-react";
import { cn } from "@/lib/utils";

const TOPICS = [
  "Website development",
  "Mobile app development",
  "E-commerce store",
  "IT support, CCTV or networking",
  "Professional business email",
  "SEO or social media marketing",
  "I'd like a quote",
];

const TEASER_KEY = "dm-wa-teaser-seen";

/**
 * WhatsApp chat widget: a chat-style panel with quick topics and a free-text box.
 * Every choice opens WhatsApp with the message prefilled, so the conversation continues with a real person.
 */
export function WhatsAppChat({ number }: { number: string }) {
  const pathname = usePathname();
  const digits = number.replace(/\D/g, "");
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Gentle teaser bubble once per session, after the visitor has had time to look around.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(TEASER_KEY) === "1";
    } catch {
      /* storage unavailable */
    }
    if (seen) return;
    const t = window.setTimeout(() => setTeaser(true), 9000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!digits) return null;

  const dismissTeaser = () => {
    setTeaser(false);
    try {
      sessionStorage.setItem(TEASER_KEY, "1");
    } catch {
      /* storage unavailable */
    }
  };

  const send = (message: string) => {
    const page = pathname === "/" ? "" : ` (from ${pathname})`;
    const body = `Hello Ddotsmedia, ${message.trim()}${page}`;
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", "whatsapp_click", { page_path: pathname, topic: message.slice(0, 60) });
    window.open(`https://wa.me/${digits}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
    setOpen(false);
    setText("");
  };

  return (
    <div className="fixed right-4 bottom-[calc(var(--consent-h,0px)+1rem)] z-40 flex flex-col items-end gap-3 transition-[bottom] duration-base md:right-6 md:bottom-[calc(var(--consent-h,0px)+1.5rem)]">
      {open && (
        <div
          role="dialog"
          aria-label="Chat with Ddotsmedia on WhatsApp"
          className="w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/10 bg-elevated text-white shadow-2xl"
        >
          <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mark.svg" alt="" width={36} height={36} className="size-9 rounded-full bg-white/10" />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold">Ddotsmedia</div>
              <div className="text-xs text-white/75">Chat with our team on WhatsApp</div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-1 text-white/80 hover:bg-white/10 hover:text-white">
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="max-h-[50vh] space-y-3 overflow-y-auto bg-[#0b141a] px-4 py-4">
            <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-[#202c33] px-3 py-2 text-sm leading-relaxed">
              Hi there! How can we help you today? Pick a topic or type your question.
            </div>
            <div className="flex flex-wrap gap-2" role="list">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="listitem"
                  onClick={() => send(`I'm interested in: ${t}.`)}
                  className="rounded-full border border-teal-400/40 bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-200 transition-colors hover:bg-teal-500/25"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (text.trim()) send(text);
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-[#202c33] px-3 py-2.5"
          >
            <label htmlFor="wa-chat-input" className="sr-only">Your message</label>
            <input
              id="wa-chat-input"
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={500}
              placeholder="Type a message…"
              className="min-w-0 flex-1 rounded-full bg-[#2a3942] px-4 py-2 text-base text-white md:text-sm placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-teal-400/60"
            />
            <button type="submit" aria-label="Send on WhatsApp" disabled={!text.trim()} className="inline-flex size-9 items-center justify-center rounded-full bg-whatsapp text-white disabled:opacity-40">
              <Send className="size-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {teaser && !open && (
        <div className="relative hidden max-w-[16rem] rounded-xl bg-white px-4 py-3 md:block text-sm text-slate-800 shadow-xl">
          <button type="button" onClick={dismissTeaser} aria-label="Dismiss" className="absolute -top-2 -left-2 rounded-full bg-slate-700 p-0.5 text-white">
            <X className="size-3.5" aria-hidden="true" />
          </button>
          Need a website, app or IT help? <button type="button" onClick={() => { dismissTeaser(); setOpen(true); }} className="font-bold text-[#128c7e] underline-offset-2 hover:underline">Chat with us</button>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          dismissTeaser();
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        aria-label={open ? "Close WhatsApp chat" : "Chat with us on WhatsApp"}
        className={cn("relative inline-flex size-12 items-center md:size-14 justify-center rounded-full bg-whatsapp text-white shadow-xl transition-transform hover:scale-105")}
      >
        {open ? <X className="size-6 md:size-7" aria-hidden="true" /> : <MessageCircle className="size-6 md:size-7" aria-hidden="true" />}
        {!open && <span className="absolute right-0.5 top-0.5 size-3 rounded-full border-2 border-ink bg-accent-yellow" aria-hidden="true" />}
      </button>
    </div>
  );
}
