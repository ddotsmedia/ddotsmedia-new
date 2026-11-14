/**
 * Client-side attribution: remembers utm_* parameters and the first landing page for the session
 * so forms submitted later still carry them. Storage errors are ignored.
 */
const KEY = "ddots_attribution";

export interface Attribution {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  landingPage?: string;
}

export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  let stored: Attribution = {};
  try {
    stored = JSON.parse(sessionStorage.getItem(KEY) ?? "{}") as Attribution;
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  const fromUrl: Attribution = {
    utmSource: params.get("utm_source") ?? undefined,
    utmMedium: params.get("utm_medium") ?? undefined,
    utmCampaign: params.get("utm_campaign") ?? undefined,
  };
  const merged: Attribution = {
    utmSource: fromUrl.utmSource ?? stored.utmSource,
    utmMedium: fromUrl.utmMedium ?? stored.utmMedium,
    utmCampaign: fromUrl.utmCampaign ?? stored.utmCampaign,
    landingPage: stored.landingPage ?? window.location.pathname,
  };

  try {
    sessionStorage.setItem(KEY, JSON.stringify(merged));
  } catch {
    // ignore
  }
  return merged;
}
