/* eslint-disable @typescript-eslint/no-require-imports, @typescript-eslint/no-unused-expressions -- standalone Node CJS script run outside the app */
// Captures cover, desktop and mobile screenshots plus a short scroll video per site. No CMS credentials needed.
// Usage: node scripts/capture-to-repo.cjs out "slug=https://site ..."
const { chromium, devices } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const [outDir, list] = process.argv.slice(2);
const sites = list.trim().split(/\s+/).map((p) => { const i = p.indexOf("="); return { slug: p.slice(0, i), url: p.slice(i + 1) }; });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Wait for the page, close cookie notices, and hide floating widgets (chat bubbles, consent bars) for a clean shot.
const settle = async (page) => {
  await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {});
  await sleep(2000);
  for (const name of [/^accept all$/i, /^accept$/i, /^essential only$/i, /^got it$/i, /^allow all$/i, /^i agree$/i, /^ok$/i]) {
    const btn = page.getByRole("button", { name }).first();
    if (await btn.isVisible().catch(() => false)) { await btn.click({ timeout: 2000 }).catch(() => {}); break; }
  }
  await page.evaluate(() => {
    for (const el of document.querySelectorAll("body *")) {
      const cs = getComputedStyle(el);
      if (cs.position !== "fixed" && cs.position !== "sticky") continue;
      const r = el.getBoundingClientRect();
      const text = (el.textContent || "").toLowerCase();
      const floating = r.top > innerHeight * 0.45 && r.width < innerWidth * 0.9;
      if (floating || /cookie|consent/.test(text) || /whatsapp|chat/.test(el.className + " " + (el.getAttribute("aria-label") || ""))) el.style.setProperty("display", "none", "important");
    }
  });
  await sleep(600);
};

(async () => {
  const browser = await chromium.launch();
  for (const { slug, url } of sites) {
    const dir = path.join(outDir, slug);
    fs.mkdirSync(dir, { recursive: true });
    try {
      const desk = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const p = await desk.newPage();
      await p.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
      await settle(p);
      await p.screenshot({ path: `${dir}/cover.jpg`, type: "jpeg", quality: 82 });
      const h = Math.min(await p.evaluate(() => document.documentElement.scrollHeight), 4000);
      await p.screenshot({ path: `${dir}/desktop.jpg`, type: "jpeg", quality: 78, fullPage: true, clip: { x: 0, y: 0, width: 1440, height: h } });
      await desk.close();

      const mob = await browser.newContext({ ...devices["iPhone 13"] });
      const m = await mob.newPage();
      await m.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
      await settle(m);
      const mh = Math.min(await m.evaluate(() => document.documentElement.scrollHeight), 3000);
      await m.screenshot({ path: `${dir}/mobile.jpg`, type: "jpeg", quality: 78, fullPage: true, clip: { x: 0, y: 0, width: 390, height: mh } });
      await mob.close();

      const vid = await browser.newContext({ viewport: { width: 1280, height: 800 }, recordVideo: { dir: `${dir}/raw`, size: { width: 1280, height: 800 } } });
      const v = await vid.newPage();
      await v.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
      await settle(v);
      await v.evaluate(async () => {
        const max = Math.min(document.documentElement.scrollHeight - innerHeight, 3200);
        const t0 = performance.now();
        await new Promise((res) => { const step = (t) => { const k = Math.min((t - t0) / 7000, 1); scrollTo(0, max * (0.5 - Math.cos(Math.PI * k) / 2)); k < 1 ? requestAnimationFrame(step) : res(); }; requestAnimationFrame(step); });
      });
      await sleep(800);
      const raw = await v.video().path();
      await vid.close();
      const ff = (args) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", "2.4", "-i", raw, "-t", "8.5", "-an", "-vf", "scale=960:-2,fps=24", ...args]);
      ff(["-c:v", "libvpx-vp9", "-crf", "42", "-b:v", "0", `${dir}/preview.webm`]);
      ff(["-c:v", "libx264", "-crf", "30", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${dir}/preview.mp4`]);
      fs.rmSync(`${dir}/raw`, { recursive: true, force: true });
      console.log(`OK ${slug}`, fs.readdirSync(dir).map((f) => `${f}:${Math.round(fs.statSync(`${dir}/${f}`).size / 1024)}KB`).join(" "));
    } catch (e) {
      console.log(`FAIL ${slug}: ${e.message.split("\n")[0]}`);
    }
  }
  await browser.close();
})();
