import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import { normalizeUrl } from "@/lib/url";
import { SITE_URL } from "@/lib/seo";

/**
 * Adds projects from a pasted list of website addresses (admin only).
 *
 * Each address is added only when it is a valid https address, answers with an HTML page right now,
 * and no project in the admin already has the same website host. Creating a project runs the normal
 * project hooks, which fetch the site's title, description and favicon and queue the screenshot capture.
 *
 * Body: { "urls": string | string[], "show": boolean }. "show" sets "Show on website" on the new projects.
 */

/** Each new project fetches a preview, so one request stays well inside the request timeout. */
const MAX_PER_REQUEST = 12;

const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "").toLowerCase();

async function isLive(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      headers: { "User-Agent": "Mozilla/5.0 (compatible; DdotsmediaProjectImport/1.0)" },
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    return res.ok && (res.headers.get("content-type") ?? "").includes("text/html");
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const payload = await getPayload({ config: configPromise });
  const { user } = await payload.auth({ headers: req.headers });
  if (user?.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await req.json().catch(() => null)) as { urls?: unknown; show?: unknown } | null;
  const raw = Array.isArray(body?.urls) ? body.urls.join("\n") : typeof body?.urls === "string" ? body.urls : "";
  const entries = [...new Set(raw.split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean))];
  if (entries.length === 0) return NextResponse.json({ error: "Paste at least one website address." }, { status: 400 });
  const show = body?.show === true;

  const existing = await payload.find({ collection: "projects", limit: 1000, depth: 0, pagination: false });
  const knownHosts = new Set<string>();
  for (const doc of existing.docs as { liveUrl?: string | null }[]) {
    try {
      if (doc.liveUrl) knownHosts.add(hostOf(normalizeUrl(doc.liveUrl)));
    } catch {
      // an old row with a malformed URL cannot match anything
    }
  }
  try {
    knownHosts.add(hostOf(SITE_URL)); // this website is not one of its own projects
  } catch {
    // SITE_URL is always a valid URL in practice
  }

  const created: { title: string; website: string; edit: string }[] = [];
  const alreadyInAdmin: string[] = [];
  const notLive: string[] = [];
  const invalid: string[] = [];
  const waitingForNextRun: string[] = [];
  const errors: string[] = [];

  for (const entry of entries) {
    let url: string;
    let host: string;
    try {
      url = normalizeUrl(entry);
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" || !parsed.hostname.includes(".")) throw new Error("not https");
      host = hostOf(url);
    } catch {
      invalid.push(entry);
      continue;
    }
    if (knownHosts.has(host)) {
      alreadyInAdmin.push(host);
      continue;
    }
    if (created.length >= MAX_PER_REQUEST) {
      waitingForNextRun.push(host);
      continue;
    }
    if (!(await isLive(url))) {
      notLive.push(host);
      continue;
    }
    try {
      const doc = await payload.create({
        collection: "projects",
        data: { liveUrl: url, status: "live", clientApproved: show } as never,
        user,
        overrideAccess: false,
      });
      knownHosts.add(host);
      created.push({ title: String((doc as { title?: unknown }).title ?? host), website: url, edit: `/admin/collections/projects/${doc.id}` });
    } catch (err) {
      errors.push(`${host}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  return NextResponse.json({
    message:
      created.length > 0
        ? `Added ${created.length} project(s)${show ? ", shown on the website" : ", hidden until you tick Show on website"}. Previews are captured automatically in a few minutes.`
        : "Nothing was added.",
    created,
    ...(waitingForNextRun.length ? { waitingForNextRun } : {}),
    ...(errors.length ? { errors } : {}),
    skipped: { alreadyInAdmin, notLive, invalid },
  });
}
