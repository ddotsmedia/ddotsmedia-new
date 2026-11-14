import { lookup } from "node:dns/promises";
import net from "node:net";

/**
 * Server-side page preview for a project's live URL. Used only by the Projects beforeChange hook.
 * Hardened: https only, 8s timeout, 1.5 MB cap, DNS check refuses private/loopback/link-local hosts,
 * redirects re-checked. Never throws: failures are returned as `error`.
 */

const UA = "DdotsmediaPreview/1.0";
const TIMEOUT_MS = 8000;
const MAX_HTML_BYTES = 1.5 * 1024 * 1024;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export interface PagePreview {
  title?: string;
  description?: string;
  ogImage?: string;
  favicon?: string;
  error?: string;
}

function isPrivateAddress(addr: string): boolean {
  const v = net.isIP(addr);
  if (v === 4) {
    const [a, b] = addr.split(".").map(Number) as [number, number];
    return a === 0 || a === 10 || a === 127 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a >= 224;
  }
  if (v === 6) {
    const lower = addr.toLowerCase();
    return lower === "::1" || lower === "::" || lower.startsWith("fc") || lower.startsWith("fd") || lower.startsWith("fe80") || lower.startsWith("::ffff:127.") || lower.startsWith("::ffff:10.") || lower.startsWith("::ffff:192.168.");
  }
  return true; // not an IP after lookup: refuse
}

/** Resolves the host and rejects it if any address is private, loopback or link-local. */
export async function assertPublicHost(hostname: string): Promise<void> {
  if (net.isIP(hostname)) {
    if (isPrivateAddress(hostname)) throw new Error("private address");
    return;
  }
  const addrs = await lookup(hostname, { all: true, verbatim: true });
  if (addrs.length === 0 || addrs.some((a) => isPrivateAddress(a.address))) throw new Error("host resolves to a private address");
}

async function safeFetch(url: string, maxBytes: number, accept: string): Promise<{ res: Response; body: Uint8Array; finalUrl: string }> {
  let current = url;
  for (let hop = 0; hop < 4; hop++) {
    const u = new URL(current);
    if (u.protocol !== "https:") throw new Error("only https is allowed");
    await assertPublicHost(u.hostname);
    const res = await fetch(current, {
      headers: { "User-Agent": UA, Accept: accept },
      redirect: "manual",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      current = new URL(res.headers.get("location") as string, current).toString();
      continue;
    }
    if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
    const reader = res.body.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw new Error("response too large");
      }
      chunks.push(value);
    }
    const body = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      body.set(c, offset);
      offset += c.byteLength;
    }
    return { res, body, finalUrl: current };
  }
  throw new Error("too many redirects");
}

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)));
}

function metaContent(html: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    const key = /(?:property|name)\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1]?.toLowerCase();
    const content = /content\s*=\s*["']([^"']*)["']/i.exec(tag)?.[1];
    if (key && content !== undefined && !map.has(key)) map.set(key, decodeEntities(content).trim());
  }
  return map;
}

/** Fetches the page and extracts title, description, og:image and favicon. */
export async function fetchPreview(url: string): Promise<PagePreview> {
  try {
    const { res, body, finalUrl } = await safeFetch(url, MAX_HTML_BYTES, "text/html");
    const type = res.headers.get("content-type") ?? "";
    if (!type.includes("text/html")) return { error: "not an HTML page" };
    const html = new TextDecoder("utf-8").decode(body);
    const meta = metaContent(html);
    const titleTag = decodeEntities(/<title[^>]*>([^<]*)<\/title>/i.exec(html)?.[1] ?? "").trim();
    const iconHref = /<link\b[^>]*rel\s*=\s*["'][^"']*icon[^"']*["'][^>]*>/i.exec(html)?.[0];
    const iconRaw = iconHref ? /href\s*=\s*["']([^"']+)["']/i.exec(iconHref)?.[1] : undefined;
    const ogImageRaw = meta.get("og:image") || meta.get("twitter:image");
    const absolute = (raw?: string) => {
      if (!raw) return undefined;
      try {
        return new URL(decodeEntities(raw), finalUrl).toString();
      } catch {
        return undefined;
      }
    };
    const origin = new URL(finalUrl).origin;

    return {
      title: (meta.get("og:site_name") || meta.get("og:title") || titleTag || undefined)?.slice(0, 80),
      description: (meta.get("og:description") || meta.get("description") || undefined)?.slice(0, 200),
      ogImage: absolute(ogImageRaw),
      favicon: absolute(iconRaw) ?? `${origin}/favicon.ico`,
    };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "preview failed" };
  }
}

export interface DownloadedImage {
  data: Buffer;
  mimetype: string;
  size: number;
  name: string;
}

/** Downloads a public image (≤ 5 MB, image/* only). Returns null on any failure. */
export async function downloadImage(url: string): Promise<DownloadedImage | null> {
  try {
    const { res, body } = await safeFetch(url, MAX_IMAGE_BYTES, "image/*");
    const mimetype = (res.headers.get("content-type") ?? "").split(";")[0]?.trim() ?? "";
    if (!mimetype.startsWith("image/")) return null;
    const ext = mimetype.split("/")[1]?.replace("jpeg", "jpg") ?? "img";
    return { data: Buffer.from(body), mimetype, size: body.byteLength, name: `preview-${Date.now()}.${ext}` };
  } catch {
    return null;
  }
}
