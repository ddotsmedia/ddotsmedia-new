"use client";

import Script from "next/script";

/** Cloudflare Turnstile widget. Renders nothing when NEXT_PUBLIC_TURNSTILE_SITE_KEY is unset. */
export function TurnstileWidget() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  if (!siteKey) return null;
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
      <div className="cf-turnstile" data-sitekey={siteKey} />
    </>
  );
}

/** Honeypot input. Bots fill it; people never see it. Read by antiBotFields(). */
export function Honeypot() {
  return (
    <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
      <label>
        Leave this field empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

/** Reads the Turnstile token and honeypot value from the DOM at submit time. */
export function antiBotFields(): { turnstileToken?: string; website?: string } {
  if (typeof document === "undefined") return {};
  const token = document.querySelector<HTMLInputElement>('input[name="cf-turnstile-response"]')?.value;
  const website = document.querySelector<HTMLInputElement>('input[name="website"]')?.value;
  return { turnstileToken: token || undefined, website: website || undefined };
}
