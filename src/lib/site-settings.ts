import { getPayload } from "payload";
import config from "@payload-config";

/** Public-safe subset of the SiteSettings global. All fields optional. */
export type PublicSiteSettings = {
  contact?: {
    email?: string | null;
    phone?: string | null;
    whatsapp?: string | null;
    officeEmirate?: string | null;
    bookingUrl?: string | null;
    addressLine1?: string | null;
    addressLine2?: string | null;
    city?: string | null;
    country?: string | null;
  } | null;
  company?: {
    tradeLicenceNo?: string | null;
  } | null;
  analytics?: {
    gtagId?: string | null;
    clarityId?: string | null;
  } | null;
  social?: {
    linkedin?: string | null;
    twitter?: string | null;
    instagram?: string | null;
    facebook?: string | null;
    youtube?: string | null;
  } | null;
};

/**
 * Reads the SiteSettings global. Returns null if the CMS/DB is unavailable
 * so that pages still render (without CMS-managed details) instead of failing.
 */
export async function getSiteSettings(): Promise<PublicSiteSettings | null> {
  try {
    const payload = await getPayload({ config });
    const settings = await payload.findGlobal({ slug: "site-settings" });
    return settings as unknown as PublicSiteSettings;
  } catch {
    return null;
  }
}
