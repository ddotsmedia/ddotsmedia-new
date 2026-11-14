/**
 * Server-side Cloudflare Turnstile verification. Enforced only when BOTH the site key (widget shown)
 * and the secret are configured; otherwise skipped so forms keep working (honeypot + rate limit still apply).
 * When enforced, a missing/invalid token is rejected.
 */
export async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
    console.warn("[turnstile] keys not fully configured; verification skipped");
    return true;
  }
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token, remoteip: ip });
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const json = (await res.json()) as { success?: boolean };
    return json.success === true;
  } catch (err) {
    console.error("[turnstile] verify failed:", err instanceof Error ? err.message : err);
    return false;
  }
}
