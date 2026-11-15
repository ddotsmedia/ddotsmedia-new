/* eslint-disable */
// Read-only: is the hero animating on phones? Two screenshots 1.5 s apart must differ.
const { chromium, devices } = require("playwright");
const fs = require("fs");
(async () => {
  const out = process.env.OUT_DIR || "motion-out"; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const res = {};
  for (const name of ["iPhone 13", "Pixel 7"]) {
    const c = await b.newContext({ ...devices[name] }); const p = await c.newPage();
    await p.goto("https://ddotsmedia.com/", { waitUntil: "networkidle" });
    await p.waitForTimeout(4000);
    const hero = p.locator('section[aria-labelledby="hero-heading"]');
    const a = await hero.screenshot({ path: `${out}/${name.replace(/ /g, "")}-a.png` });
    await p.waitForTimeout(1500);
    const z = await hero.screenshot({ path: `${out}/${name.replace(/ /g, "")}-b.png` });
    let diff = 0; for (let i = 0; i < Math.min(a.length, z.length); i++) if (a[i] !== z[i]) diff++;
    res[name] = { canvas: await p.locator('section[aria-labelledby="hero-heading"] canvas').count(), webgl2: await p.evaluate(() => !!document.createElement("canvas").getContext("webgl2")), bytesDiffer: diff, reduced: await p.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches) };
    await c.close();
  }
  fs.writeFileSync(`${out}/motion.json`, JSON.stringify(res, null, 1)); console.log(JSON.stringify(res));
  await b.close();
})();
