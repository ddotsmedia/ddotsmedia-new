/* eslint-disable */
// Read-only: is the hero animating on phones? Two screenshots 1.5 s apart must differ.
const { chromium, webkit, devices } = require("playwright");
const fs = require("fs");
(async () => {
  const out = process.env.OUT_DIR || "motion-out"; fs.mkdirSync(out, { recursive: true });
  const res = {};
  for (const [engine, name] of [["webkit", "iPhone 13"], ["webkit", "iPhone 15 Pro"], ["chromium", "Pixel 7"]]) {
    const b = engine === "webkit" ? await webkit.launch() : await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
    const c = await b.newContext({ ...devices[name] }); const p = await c.newPage();
    const logs = []; p.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") logs.push(m.text().slice(0, 700)); }); p.on("pageerror", (e) => logs.push("PAGEERROR " + String(e).slice(0, 300)));
    await p.goto("https://ddotsmedia.com/", { waitUntil: "networkidle" });
    await p.waitForTimeout(4000);
    const hero = p.locator('section[aria-labelledby="hero-heading"]');
    const a = await hero.screenshot({ path: `${out}/${name.replace(/ /g, "")}-a.png` });
    await p.waitForTimeout(1500);
    const z = await hero.screenshot({ path: `${out}/${name.replace(/ /g, "")}-b.png` });
    let diff = 0; for (let i = 0; i < Math.min(a.length, z.length); i++) if (a[i] !== z[i]) diff++;
    res[engine + " " + name] = { logs: logs.slice(0, 8), drift: await p.evaluate(() => { const i = document.querySelector("img.hero-drift"); return i ? getComputedStyle(i).animationName + " " + getComputedStyle(i).transform : null; }), words: await p.evaluate(() => [...document.querySelectorAll("#hero-heading .hero-word")].map((w) => getComputedStyle(w).animationName).join(",")), canvas: await p.locator('section[aria-labelledby="hero-heading"] canvas').count(), webgl2: await p.evaluate(() => !!document.createElement("canvas").getContext("webgl2")), bytesDiffer: diff, reduced: await p.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches) };
    await c.close(); await b.close();
  }
  fs.writeFileSync(`${out}/motion.json`, JSON.stringify(res, null, 1)); console.log(JSON.stringify(res));
})();
