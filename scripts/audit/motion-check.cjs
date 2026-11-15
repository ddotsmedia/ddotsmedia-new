/* eslint-disable */
// Read-only: time until the hero 3D canvas appears on phones (fast-4G throttled Chromium + unthrottled WebKit).
const { chromium, webkit, devices } = require("playwright");
const fs = require("fs");
(async () => {
  const res = {};
  for (const [engine, name, throttle] of [["chromium", "Pixel 7", true], ["chromium", "Pixel 7", false], ["webkit", "iPhone 13", false]]) {
    for (let run = 0; run < 3; run++) {
      const b = engine === "webkit" ? await webkit.launch() : await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
      const c = await b.newContext({ ...devices[name] }); const p = await c.newPage();
      if (throttle) { const s = await c.newCDPSession(p); await s.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (9 * 1024 * 1024) / 8, uploadThroughput: (1.5 * 1024 * 1024) / 8 }); await s.send("Emulation.setCPUThrottlingRate", { rate: 4 }); }
      const t0 = Date.now();
      await p.goto("https://ddotsmedia.com/", { waitUntil: "commit" });
      let h1 = null, canvas = null;
      for (let i = 0; i < 200 && canvas === null; i++) {
        if (h1 === null && (await p.locator("#hero-heading").count())) h1 = Date.now() - t0;
        if (await p.locator('section[aria-labelledby="hero-heading"] canvas').count()) canvas = Date.now() - t0;
        else await p.waitForTimeout(100);
      }
      const key = `${engine} ${name}${throttle ? " fast-4G + 4x CPU" : ""}`;
      (res[key] = res[key] || []).push({ headingMs: h1, canvasMs: canvas });
      await b.close();
    }
  }
  console.log(JSON.stringify(res));
})();
