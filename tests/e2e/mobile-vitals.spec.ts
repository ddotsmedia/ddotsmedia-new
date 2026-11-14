/* eslint-disable @typescript-eslint/no-explicit-any */
import { test, expect, devices } from "@playwright/test";

// Phone + throttled CPU/network (close to Lighthouse mobile). Logs LCP and every layout shift with its source.
test.use({ ...devices["Pixel 5"] });

test("homepage mobile: CLS < 0.1, LCP and shift sources reported", async ({ page, context }) => {
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: (1.6 * 1024 * 1024) / 8,
    uploadThroughput: (750 * 1024) / 8,
  });
  await page.addInitScript(() => {
    const w = window as any;
    w.__cls = 0;
    w.__shifts = [];
    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as any[]) {
        if (e.hadRecentInput) continue;
        w.__cls += e.value;
        w.__shifts.push({
          v: Number(e.value.toFixed(3)),
          t: Math.round(e.startTime),
          src: (e.sources || []).map((s: any) =>
            s.node ? `${s.node.tagName}.${String(s.node.className).slice(0, 60)}` : "?"
          ),
        });
      }
    }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((list) => {
      const e = list.getEntries().at(-1) as any;
      w.__lcp = Math.round(e.startTime);
      w.__lcpEl = e.element ? `${e.element.tagName}.${String(e.element.className).slice(0, 50)}` : "?";
    }).observe({ type: "largest-contentful-paint", buffered: true });
  });

  await page.goto("/", { waitUntil: "load" });
  await page.waitForTimeout(4000);
  const r = await page.evaluate(() => {
    const w = window as any;
    return { cls: Number(w.__cls.toFixed(3)), lcp: w.__lcp, lcpEl: w.__lcpEl, shifts: w.__shifts };
  });
  console.log("[vitals] mobile", JSON.stringify(r));
  test.info().annotations.push({ type: "vitals", description: JSON.stringify(r) });
  expect(r.cls, `layout shifts: ${JSON.stringify(r.shifts)}`).toBeLessThan(0.1);

  // Nothing may be wider than the phone screen (no sideways scrolling, no cut-off text).
  const overflow = await page.evaluate(() => ({
    viewport: window.innerWidth,
    page: document.documentElement.scrollWidth,
    // Readable content only (decorative glows may extend past the edge); scroll strips are allowed to.
    widest: [...document.querySelectorAll("main h1, main h2, main h3, main p, main a, main button, main li")]
      .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1 && !el.closest("[class*='overflow-x-auto']"))
      .slice(0, 3)
      .map((el) => `${el.tagName}.${String(el.className).slice(0, 50)}`),
  }));
  expect(overflow.page, `page wider than screen: ${JSON.stringify(overflow)}`).toBeLessThanOrEqual(overflow.viewport);
  expect(overflow.widest, `elements past the right edge: ${JSON.stringify(overflow)}`).toEqual([]);
});
