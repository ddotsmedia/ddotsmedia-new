/**
 * Captures showcase assets for approved projects and attaches them via the Payload REST API.
 *
 * Per project (captureStatus pending, or one --id; liveUrl required):
 *   - desktop full-page 1440x900 (capped to 4000px) → WebP
 *   - mobile full-page 390x844 (capped to 4000px) → WebP
 *   - 8s smooth-scroll recording at 1280x800 → WebM (VP9, crf 38) + MP4 (H.264, crf 28), each ≤ 1.5 MB
 *   - poster: first video frame → AVIF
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
  const res = await fetch(`${SITE_URL}/api/projects?where[captureStatus][equals]=pending&limit=100&depth=0`, { headers: authHeader });
  if (!res.ok) throw new Error(`list pending failed: ${res.status}`);
  return ((await res.json()) as { docs: Entry[] }).docs;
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
  const form = new FormData();
  const bytes = await readFile(file);
  form.append("file", new Blob([bytes], { type: mime }), path.basename(file));
  form.append("_payload", JSON.stringify({ alt }));
  const res = await fetch(`${SITE_URL}/api/media`, { method: "POST", headers: authHeader, body: form });
  if (!res.ok) throw new Error(`media upload ${res.status}: ${await res.text()}`);
  const json = (await res.json()) as { doc: { id: string | number } };
  return String(json.doc.id);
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

async function captureProject(browser: Browser, entry: Entry, base: string): Promise<Files> {
  const url = entry.liveUrl as string;
  const files: Files = {};

  // Full-page desktop and mobile shots.
  for (const vp of [
    { name: "desktop", width: 1440, height: 900 },
    { name: "mobile", width: 390, height: 844 },
  ] as const) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    try {
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: "networkidle", timeout: 45_000 });
      const file = `${base}-${vp.name}.webp`;
      await fullPageWebp(page, file);
      if (vp.name === "desktop") files.desktopShot = file;
      else files.mobileShot = file;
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
    await vpage.evaluate(async (ms: number) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const start = performance.now();
      await new Promise<void>((resolve) => {
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / ms);
          window.scrollTo(0, max * (t * t * (3 - 2 * t))); // smoothstep ease
          if (t < 1) requestAnimationFrame(tick);
          else resolve();
        };
        requestAnimationFrame(tick);
      });
    }, VIDEO_SECONDS * 1000);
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

/** Modes: --id <id> (one project) or --pending (every project with captureStatus = pending). */
async function main() {
  if (!SITE_URL || !API_KEY) throw new Error("SITE_URL and PAYLOAD_API_KEY must be set");
  await mkdir(OUT, { recursive: true });

  const args = process.argv.slice(2);
  const idArg = args.indexOf("--id");
  let entries: Entry[];
  if (idArg >= 0 && args[idArg + 1]) entries = [await getProject(args[idArg + 1] as string)];
  else if (args.includes("--pending")) entries = await listPending();
  else throw new Error("Use --id <id> or --pending");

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
        const files = await captureProject(browser, entry, path.join(OUT, entry.slug));

        const data: Record<string, unknown> = {};
        for (const [field, file] of Object.entries(files) as [keyof Files, string][]) {
          const mime = MIME[path.extname(file)] ?? "application/octet-stream";
          data[field] = await uploadMedia(file, mime, `${entry.title} — ${field}`);
        }
        data.captureStatus = "done";
        data.captureError = null;
        data.lastCapturedAt = new Date().toISOString();
        await patchProject(String(entry.id), data);
        console.log(`  ok ${entry.slug}`);
      } catch (err) {
        const message = (err as Error).message;
        console.error(`  fail ${entry.slug}: ${message}`);
        await markFailed(entry.id, message);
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
