/**
 * Captures showcase assets for approved projects and attaches them via the Payload REST API.
 *
 * Per project (captureStatus pending or failed, or one --id; liveUrl required):hh
 *   - desktop: viewport screenshot (1440×1800) wrapped in a branded browser mockup (1440×1310) → WebP
 *   - mobile: full-page 390x844 (capped to 4000px) → WebP
 *   - 8s smooth-scroll recording at 1280x800 → WebM (VP9, crf 38) + MP4 (H.264, crf 28), each ≤ 1.5 MB
 *   - poster: first video frame → AVIF
 * --refresh re-captures finished projects so previews follow redesigns; replaced files are removed afterwards.
 * Uploads each file to /api/media and PATCHes the project (captureStatus done, or failed + captureError).
 *
 * Env: SITE_URL (e.g. https://ddotsmedia.com), PAYLOAD_API_KEY (Users API key, admin or content-editor).
 * Requires ffmpeg on PATH. Run via workflow_dispatch (.github/workflows/capture-showcase.yml).
 */
import { mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { chromium, type Browser, type Page } from "playwright";
import sharp from "sharp";

const execFileAsync = promisify(execFile);
const SITE_URL = (process.env.SITE_URL ?? "").replace(/\/$/, "");
const API_KEY = process.env.PAYLOAD_API_KEY ?? "";
const OUT = path.resolve(process.cwd(), "showcase-out");
const MAX_BYTES = 1.5 * 1024 * 1024;
const MAX_HEIGHT = 4000;
const VIDEO_SECONDS = 8;

type Entry = { id: string | number; slug: string; title: string; liveUrl?: string | null };
type Files = { desktopShot?: string; mobileShot?: string; previewVideo?: string; previewVideoMp4?: string; poster?: string };

const authHeader = { Authorization: `users API-Key ${API_KEY}` };

/** Authenticated read (API key), so pending and not-yet-public projects are visible to the job. */
async function listPending(): Promise<Entry[]> {
  const res = await fetch(`${SITE_URL}/api/projects?where[captureStatus][in][]=pending&where[captureStatus][in][]=failed&limit=100&depth=0`, { headers: authHeader });
  if (!res.ok) throw new Error(`list pending failed: ${res.status}`);
  return ((await res.json()) as { docs: Entry[] }).docs;
}

type Shots = Partial<Record<keyof Files, number | string | null>>;
const FIELDS: (keyof Files)[] = ["desktopShot", "mobileShot", "previewVideo", "previewVideoMp4", "poster"];

/** Finished projects with a live URL, with the ids of the files they use now. */
async function listDone(): Promise<(Entry & Shots)[]> {
  const res = await fetch(`${SITE_URL}/api/projects?where[captureStatus][equals]=done&limit=100&depth=0`, { headers: authHeader });
  if (!res.ok) throw new Error(`list done failed: ${res.status}`);
  return ((await res.json()) as { docs: (Entry & Shots)[] }).docs.filter((p) => p.liveUrl);
}

/** Deletes a replaced file, but only one this job uploaded (recognised by its alt text). Never fails the run. */
async function removeReplaced(id: number | string, alt: string): Promise<void> {
  try {
    const res = await fetch(`${SITE_URL}/api/media/${id}?depth=0`, { headers: authHeader });
    if (!res.ok || ((await res.json()) as { alt?: string }).alt !== alt) return;
    const del = await fetch(`${SITE_URL}/api/media/${id}`, { method: "DELETE", headers: authHeader });
    if (!del.ok) console.warn(`  kept old file ${id}: delete returned ${del.status}`);
  } catch (err) {
    console.warn(`  kept old file ${id}: ${(err as Error).message}`);
  }
}

async function getProject(id: string): Promise<Entry> {
  const res = await fetch(`${SITE_URL}/api/projects/${encodeURIComponent(id)}?depth=0`, { headers: authHeader });
  if (!res.ok) throw new Error(`project ${id} not found: ${res.status}`);
  return (await res.json()) as Entry;
}

async function markFailed(id: string | number, message: string): Promise<void> {
  try {
    await patchProject(String(id), { captureStatus: "failed", captureError: message.slice(0, 500) });
  } catch (err) {
    console.error(`  could not mark failed: ${(err as Error).message}`);
  }
}

async function uploadMedia(file: string, mime: string, alt: string): Promise<string> {
  const bytes = await readFile(file);
  let lastErr = "";
  for (let attempt = 1; attempt <= 3; attempt++) {
    const form = new FormData();
    form.append("file", new Blob([bytes], { type: mime }), path.basename(file));
    form.append("_payload", JSON.stringify({ alt }));
    const res = await fetch(`${SITE_URL}/api/media`, { method: "POST", headers: authHeader, body: form });
    if (res.ok) {
      const json = (await res.json()) as { doc: { id: string | number } };
      return String(json.doc.id);
    }
    lastErr = `media upload ${res.status} [${path.basename(file)} ${mime} ${bytes.length}B, try ${attempt}]: ${await res.text()}`;
    console.error("  " + lastErr);
    await new Promise((r) => setTimeout(r, 3000 * attempt));
  }
  throw new Error(lastErr);
}


async function patchProject(id: string, data: Record<string, unknown>): Promise<void> {
  const res = await fetch(`${SITE_URL}/api/projects/${id}`, {
    method: "PATCH",
    headers: { ...authHeader, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`project patch ${res.status}: ${await res.text()}`);
}

async function sizeOf(file: string): Promise<number> {
  return (await stat(file)).size;
}

async function waitForFile(file: string): Promise<void> {
  for (let i = 0; i < 50; i++) {
    try {
      if ((await stat(file)).size > 0) return;
    } catch {
      // not written yet
    }
    await new Promise((r) => setTimeout(r, 200));
  }
}

async function fullPageWebp(page: Page, out: string): Promise<void> {
  const png = await page.screenshot({ fullPage: true, type: "png" });
  const img = sharp(png);
  const meta = await img.metadata();
  const height = Math.min(meta.height ?? MAX_HEIGHT, MAX_HEIGHT);
  await img.extract({ left: 0, top: 0, width: meta.width ?? 1, height }).webp({ quality: 82 }).toFile(out);
}

/**
 * Wraps a viewport screenshot in a branded browser mockup frame.
 *
 * Layout (1440x1310 WebP — taller canvas shows ~1268px of page, past 100vh hero sections):
 *   - Background: Ddotsmedia dark ink (#0d1f1e)
 *   - Browser window: 1320x790 centered with 60px horizontal / 55px vertical padding
 *   - Chrome bar (38px): traffic-light dots + URL display
 *   - Content area: screenshot resized to 1320x1162, cropped from top
 *
 * This ensures every project looks professional regardless of the underlying
 * site's design quality or loading state.
 */
async function wrapInBrowserMockup(viewportPng: Buffer, liveUrl: string, outFile: string): Promise<void> {
  const W = 1440, H = 1310;           // was: H = 900
  const PX = 60, PY = 55;               // horizontal / vertical padding
  const CHROME_H = 38;                   // chrome bar height

  const frameW = W - PX * 2;            // 1320 — browser window width
  const shotH = H - PY * 2 - CHROME_H;  // 1162 (was: 752)

  // Resize screenshot to content area, anchored at the top
  const resizedShot = await sharp(viewportPng)
    .resize(frameW, shotH, { fit: "cover", position: "top" })
    .png()
    .toBuffer();

  // Browser chrome SVG bar (1320x38)
  const urlDisplay = liveUrl
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "")
    .slice(0, 48);

  const chromeSvg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${frameW}" height="${CHROME_H}">` +
    `<rect width="${frameW}" height="${CHROME_H}" fill="#182a28"/>` +
    `<circle cx="18" cy="19" r="6" fill="#ff5f57"/>` +
    `<circle cx="36" cy="19" r="6" fill="#febc2e"/>` +
    `<circle cx="54" cy="19" r="6" fill="#28c840"/>` +
    `<rect x="84" y="9" width="260" height="20" rx="4" fill="#0d1f1e"/>` +
    `<text x="102" y="23" font-family="ui-sans-serif,system-ui,sans-serif" ` +
    `font-size="11" fill="#5a8e8a">${urlDisplay}</text>` +
    `<line x1="0" y1="${CHROME_H - 1}" x2="${frameW}" y2="${CHROME_H - 1}" ` +
    `stroke="#0a1716" stroke-width="1"/>` +
    `</svg>`
  );

  // Compose layers: dark background -> screenshot content -> chrome bar on top
  await sharp({ create: { width: W, height: H, channels: 3, background: { r: 13, g: 31, b: 30 } } })
    .composite([
      { input: resizedShot, left: PX, top: PY + CHROME_H },
      { input: chromeSvg,   left: PX, top: PY },
    ])
    .webp({ quality: 87 })
    .toFile(outFile);
}

async function captureProject(browser: Browser, entry: Entry, base: string): Promise<Files> {
  const url = entry.liveUrl as string;
  const files: Files = {};

  // Desktop: 1440x1800 viewport captures ~1268px of page content in the mockup,
  // pushing past 100vh hero splash sections to show actual site UI below the fold.
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 1800 } }); // was: height: 900
    try {
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: "networkidle", timeout: 45_000 });
      await page.waitForTimeout(2000); // extra time for JS hydration and lazy-loaded images
      const viewportPng = await page.screenshot({ fullPage: false, type: "png" });
      const desktopFile = `${base}-desktop.webp`;
      await wrapInBrowserMockup(viewportPng, url, desktopFile);
      files.desktopShot = desktopFile;
    } finally {
      await ctx.close();
    }
  }

  // Mobile: full-page screenshot (unchanged — used in phone device mockup on work pages).
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    try {
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: "networkidle", timeout: 45_000 });
      const mobileFile = `${base}-mobile.webp`;
      await fullPageWebp(page, mobileFile);
      files.mobileShot = mobileFile;
    } finally {
      await ctx.close();
    }
  }

  // Smooth-scroll recording.
  const videoDir = path.join(OUT, "video-tmp", entry.slug);
  await mkdir(videoDir, { recursive: true });
  const vctx = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    recordVideo: { dir: videoDir, size: { width: 1280, height: 800 } },
  });
  let rawVideo = "";
  try {
    const vpage = await vctx.newPage();
    await vpage.goto(url, { waitUntil: "networkidle", timeout: 45_000 });
    // NOTE: use a string to avoid tsx/esbuild injecting __name (defined in Node scope, not browser).
    await vpage.evaluate(`
      (async () => {
        const ms = ${VIDEO_SECONDS * 1000};
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const start = performance.now();
        await new Promise(function(resolve) {
          function tick(now) {
            const t = Math.min(1, (now - start) / ms);
            window.scrollTo(0, max * (t * t * (3 - 2 * t)));
            if (t < 1) requestAnimationFrame(tick);
            else resolve();
          }
          requestAnimationFrame(tick);
        });
      })()
    `);
    rawVideo = await vpage.video()!.path();
  } finally {
    await vctx.close();
  }
  await waitForFile(rawVideo);

  const webm = `${base}-preview.webm`;
  const mp4 = `${base}-preview.mp4`;
  const frame = `${base}-frame.png`;
  const poster = `${base}-poster.avif`;
  await execFileAsync("ffmpeg", ["-y", "-i", rawVideo, "-t", String(VIDEO_SECONDS), "-an", "-vf", "scale=1280:-2", "-c:v", "libvpx-vp9", "-crf", "38", "-b:v", "0", webm]);
  await execFileAsync("ffmpeg", ["-y", "-i", rawVideo, "-t", String(VIDEO_SECONDS), "-an", "-vf", "scale=1280:-2", "-c:v", "libx264", "-preset", "slow", "-crf", "28", "-pix_fmt", "yuv420p", "-movflags", "+faststart", mp4]);
  await execFileAsync("ffmpeg", ["-y", "-i", rawVideo, "-frames:v", "1", frame]);
  await sharp(frame).avif({ quality: 55 }).toFile(poster);

  if ((await sizeOf(webm)) <= MAX_BYTES) files.previewVideo = webm;
  else console.warn(`  skip ${entry.slug}: webm over 1.5 MB`);
  if ((await sizeOf(mp4)) <= MAX_BYTES) files.previewVideoMp4 = mp4;
  else console.warn(`  skip ${entry.slug}: mp4 over 1.5 MB`);
  files.poster = poster;
  return files;
}

const MIME: Record<string, string> = { ".webp": "image/webp", ".avif": "image/avif", ".webm": "video/webm", ".mp4": "video/mp4" };

/** Modes: --id <id>, --pending (waiting or failed projects) or --refresh (finished projects again). */
async function main() {
  if (!SITE_URL || !API_KEY) throw new Error("SITE_URL and PAYLOAD_API_KEY must be set");
  await mkdir(OUT, { recursive: true });

  const args = process.argv.slice(2);
  const idArg = args.indexOf("--id");
  let entries: Entry[];
  if (idArg >= 0 && args[idArg + 1]) entries = [await getProject(args[idArg + 1] as string)];
  else if (args.includes("--pending")) entries = await listPending();
  else if (args.includes("--refresh")) entries = await listDone();
  else throw new Error("Use --id <id>, --pending or --refresh");
  const refresh = args.includes("--refresh");

  // Projects without a live URL cannot be captured.
  const queue = entries.filter((p) => {
    if (p.liveUrl) return true;
    void markFailed(p.id, "no liveUrl");
    return false;
  });
  console.log(`${queue.length} project(s) to capture`);

  const browser = await chromium.launch();
  try {
    for (const entry of queue) {
      console.log(`→ ${entry.slug}`);
      try {
        // A new file name each time, so browsers and the image cache never serve the previous design.
        const files = await captureProject(browser, entry, path.join(OUT, `${entry.slug}-${Date.now()}`));

        const data: Record<string, unknown> = {};
        for (const [field, file] of Object.entries(files) as [keyof Files, string][]) {
          const mime = MIME[path.extname(file)] ?? "application/octet-stream";
          const mid = await uploadMedia(file, mime, `${entry.title} — ${field}`);
          data[field] = /^\d+$/.test(mid) ? Number(mid) : mid; // Postgres numeric ids must be numbers for relationship validation
        }
        data.captureStatus = "done";
        data.captureError = null;
        data.lastCapturedAt = new Date().toISOString();
        await patchProject(String(entry.id), data);
        if (refresh) {
          for (const field of FIELDS) {
            const old = (entry as Entry & Shots)[field];
            if (old && data[field] && old !== data[field]) await removeReplaced(old, `${entry.title} — ${field}`);
          }
        }
        console.log(`  ok ${entry.slug}`);
      } catch (err) {
        const message = (err as Error).message;
        console.error(`  fail ${entry.slug}: ${message}`);
        // A failed refresh keeps the current preview; the next run tries again.
        if (!refresh) await markFailed(entry.id, message);
      }
    }
  } finally {
    await browser.close();
  }
  console.log(`Done. Output in ${OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
