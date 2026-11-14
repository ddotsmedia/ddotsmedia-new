import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, CollectionBeforeChangeHook, Payload } from "payload";
import { revalidatePath } from "next/cache";
import { normalizeUrl, slugFromHost } from "@/lib/url";
import { fetchPreview, downloadImage } from "@/lib/link-preview";

const DISPATCH_URL = "https://api.github.com/repos/ddotsmedia/ddotsmedia-new/dispatches";

/** First free slug: base, base-2, base-3 … (max 20 tries). */
async function uniqueSlug(payload: Payload, base: string, selfId?: string | number): Promise<string> {
  let candidate = base || "project";
  for (let i = 2; i < 22; i++) {
    const found = await payload.find({ collection: "projects", where: { slug: { equals: candidate } }, limit: 1, depth: 0 });
    const taken = found.docs.some((d) => String(d.id) !== String(selfId ?? ""));
    if (!taken) return candidate;
    candidate = `${base}-${i}`;
  }
  return `${base}-${Date.now()}`;
}

/** Create or liveUrl change: normalise URL, derive slug, fetch preview, fill EMPTY fields only. Never throws. */
export const beforeChangeProject: CollectionBeforeChangeHook = async ({ data, originalDoc, operation, req }) => {
  try {
    if (typeof data.liveUrl !== "string" || !data.liveUrl.trim()) return data;
    const url = normalizeUrl(data.liveUrl);
    const urlChanged = operation === "create" || originalDoc?.liveUrl !== url;
    data.liveUrl = url;
    if (!urlChanged) return data;

    if (!data.slug) data.slug = await uniqueSlug(req.payload, slugFromHost(url), originalDoc?.id);

    const preview = await fetchPreview(url);
    if (!data.title && preview.title) data.title = preview.title;
    if (!data.summary && preview.description) data.summary = preview.description;
    if (!data.siteFavicon && preview.favicon) data.siteFavicon = preview.favicon;

    if (!data.poster && !originalDoc?.poster && preview.ogImage) {
      const img = await downloadImage(preview.ogImage);
      if (img) {
        const media = await req.payload.create({
          collection: "media",
          data: { alt: `${data.title ?? url} preview` },
          file: { data: img.data, mimetype: img.mimetype, name: img.name, size: img.size },
        });
        data.poster = media.id;
      }
    }

    data.captureStatus = "pending";
    data.captureError = preview.error ?? null;
    data.lastCapturedAt = originalDoc?.lastCapturedAt ?? null;
  } catch (err) {
    // Never block saving because a preview could not be fetched.
    console.error("[projects] preview step failed:", err instanceof Error ? err.message : err);
    data.captureError = "preview step failed";
  }
  return data;
};

function revalidateProject(slug?: string | null) {
  try {
    revalidatePath("/work");
    if (slug) revalidatePath(`/work/${slug}`);
    revalidatePath("/");
    revalidatePath("/sitemap.xml");
  } catch (err) {
    console.error("[projects] revalidate failed:", err instanceof Error ? err.message : err);
  }
}

/** Queues the GitHub capture job when a project becomes pending. Never throws. */
async function dispatchCapture(id: string | number) {
  const token = process.env.DISPATCH_TOKEN;
  if (!token) {
    console.warn("[projects] DISPATCH_TOKEN not set; capture not queued");
    return;
  }
  try {
    const res = await fetch(DISPATCH_URL, {
      method: "POST",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ event_type: "capture-project", client_payload: { id: String(id) } }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error(`[projects] capture dispatch failed: HTTP ${res.status}`);
  } catch (err) {
    console.error("[projects] capture dispatch error:", err instanceof Error ? err.message : err);
  }
}

export const afterChangeProject: CollectionAfterChangeHook = async ({ doc, previousDoc, operation }) => {
  revalidateProject(doc.slug);
  const becamePending = doc.captureStatus === "pending" && (operation === "create" || previousDoc?.captureStatus !== "pending");
  if (becamePending) await dispatchCapture(doc.id);
  return doc;
};

export const afterDeleteProject: CollectionAfterDeleteHook = async ({ doc }) => {
  revalidateProject((doc as { slug?: string }).slug);
};
