"use client";

import React, { useReducer, useSyncExternalStore } from "react";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Button } from "@/components/ui/button";

const KEY = "ddots_consent";
type Choice = "granted" | "denied";

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function subscribeStorage(cb: () => void) {
  window.addEventListener("storage", cb);
  return () => window.removeEventListener("storage", cb);
}

/**
 * Cookie/analytics consent. GA4 and Clarity are only rendered after the visitor accepts.
 * The choice is stored in localStorage; if storage is unavailable the banner simply shows each visit.
 */
export function AnalyticsConsent({ gaId, clarityId }: { gaId?: string | null; clarityId?: string | null }) {
  // Read storage through useSyncExternalStore (no effect-driven state). `bump` forces a re-read after a choice.
  const [, bump] = useReducer((n: number) => n + 1, 0);
  const choice = useSyncExternalStore(subscribeStorage, readChoice, () => null);

  const save = (c: Choice) => {
    try {
      localStorage.setItem(KEY, c);
    } catch {
      // ignore
    }
    bump();
  };

  return (
    <>
      {choice === null && (
        <div role="dialog" aria-label="Cookie preferences" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700 shadow-xl md:inset-x-auto md:right-6 md:bottom-6">
          <p className="mb-4 leading-relaxed">
            We use analytics cookies (Google Analytics and Microsoft Clarity) to understand how the site is used. They load only if you accept. See our cookie policy.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="sm" onClick={() => save("granted")}>Accept analytics</Button>
            <Button size="sm" variant="outline" onClick={() => save("denied")}>Decline</Button>
          </div>
        </div>
      )}

      {choice === "granted" && gaId && <GoogleAnalytics gaId={gaId} />}
      {choice === "granted" && clarityId && (
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityId.replace(/[^a-z0-9]/gi, "")}");`}
        </Script>
      )}
    </>
  );
}
