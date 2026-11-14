/**
 * Captures full-page desktop (1440x900) and mobile (390x844) screenshots of each project's
 * live URL, converts them to AVIF and WebP, and writes them to ./screenshots.
 *
 * NOTHING IS UPLOADED OR PUBLISHED. Review the files and upload them manually to Payload Media.
 *
 * Usage:  npm run screenshots
 * Env:    SITE_URL (default http://localhost:3001) — Payload REST is read from here.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const SITE_URL = process.env.SITE_URL ?? "http://localhost:3001";
const OUT_DIR = path.resolve(process.cwd(), "screenshots");

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
] as const;

interface ProjectRow {
  slug: string;
  liveUrl?: string | null;
}

async function fetchProjects(): Promise<ProjectRow[]> {
  // Public REST read only returns clientApproved projects.
  const res = await fetch(`${SITE_URL}/api/projects?limit=200&depth=0`);
  if (!res.ok) throw new Error(`Projects request failed: ${res.status}`);
  const json = (await res.json()) as { docs: ProjectRow[] };
  return json.docs;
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
