/**
 * Captures full-page desktop (1440x900) and mobile (390x844) screenshots of each project's
 * live URL, converts them to AVIF and WebP, and writes them to ./screenshots.
 *
 * NOTHING IS UPLOADED OR PUBLISHED. Review the files and upload them manually to Payload Media.
 *
 * Usage:  npm run screenshots
 * Input:  scripts/projects.json (slug, liveUrl). Only list projects the client has approved.
 */
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const OUT_DIR = path.resolve(process.cwd(), "screenshots");

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
] as const;

interface ProjectRow {
  slug: string;
  liveUrl?: string | null;
}

/** Reads scripts/projects.json: [{ "slug": "...", "liveUrl": "https://..." }]. */
async function fetchProjects(): Promise<ProjectRow[]> {
  const file = path.resolve(process.cwd(), "scripts/projects.json");
  return JSON.parse(await readFile(file, "utf8")) as ProjectRow[];
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const projects = (await fetchProjects()).filter((p) => p.liveUrl);
  console.log(`${projects.length} project(s) with a live URL`);

  const browser = await chromium.launch();
  try {
    for (const project of projects) {
      for (const vp of VIEWPORTS) {
        const base = path.join(OUT_DIR, `${project.slug}-${vp.name}`);
        try {
          const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
          await page.goto(project.liveUrl as string, { waitUntil: "networkidle", timeout: 45_000 });
          const png = await page.screenshot({ fullPage: true, type: "png" });
          await page.close();

          await sharp(png).avif({ quality: 60 }).toFile(`${base}.avif`);
          await sharp(png).webp({ quality: 80 }).toFile(`${base}.webp`);
          console.log(`ok   ${project.slug} (${vp.name})`);
        } catch (err) {
          console.error(`fail ${project.slug} (${vp.name}): ${(err as Error).message}`);
        }
      }
    }
  } finally {
    await browser.close();
  }
  console.log(`Done. Review ${OUT_DIR} and upload manually to Payload Media. Nothing was published.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
