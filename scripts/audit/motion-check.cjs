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
      const logs = []; p.on("console", (m) => { if (m.type() === "error") logs.push(m.text().slice(0, 160)); }); p.on("pageerror", (e) => logs.push("PAGEERROR " + String(e).slice(0, 200)));
      let h1 = null, canvas = null;
      for (let i = 0; i < 300 && canvas === null; i++) {
        if (h1 === null && (await p.locator("#hero-heading").count())) h1 = Date.now() - t0;
        const drawn = await p.evaluate(() => { const c = document.getElementById("hero-net") || document.querySelector('section[aria-labelledby="hero-heading"] canvas'); if (!c || !c.width) return false; try { const x = c.getContext("2d"); if (!x) return true; const d = x.getImageData(0, 0, c.width, c.height).data; for (let k = 3; k < d.length; k += 16) if (d[k]) return true; } catch (e) { return true; } return false; }).catch(() => false);
        if (drawn) canvas = Date.now() - t0; else await p.waitForTimeout(50);
      }
      await p.waitForTimeout(3000);
      const key = `${engine} ${name}${throttle ? " fast-4G + 4x CPU" : ""}`;
      (res[key] = res[key] || []).push({ headingMs: h1, firstFrameMs: canvas, errors: logs.slice(0, 3) });
      await b.close();
    }
  }
  console.log(JSON.stringify(res));
})();
