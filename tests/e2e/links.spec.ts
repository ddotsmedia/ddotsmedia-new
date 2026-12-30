import { test, expect } from "@playwright/test";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3001";

/** Internal link targets on the homepage (path + query, no hash). */
async function collectHomepageLinks(page: import("@playwright/test").Page): Promise<string[]> {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const hrefs = await page.$$eval("a[href]", (anchors) =>
    anchors.map((a) => a.getAttribute("href") ?? "")
  );
  const origin = new URL(BASE_URL).origin;
  const paths = new Set<string>();
  for (const href of hrefs) {
    if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) continue;
    try {
      const url = new URL(href, BASE_URL);
      if (url.origin !== origin) continue;
      url.hash = "";
      paths.add(url.pathname + url.search);
    } catch {
      // ignore malformed hrefs
    }
  }
  return [...paths];
}

/** Paths listed in /sitemap.xml, rebased onto BASE_URL (sitemap uses the production domain). */
async function collectSitemapPaths(request: import("@playwright/test").APIRequestContext): Promise<string[]> {
  const res = await request.get("/sitemap.xml");
  expect(res.status(), "sitemap.xml must return 200").toBe(200);
  const xml = await res.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  return [...new Set(locs.map((loc) => new URL(loc).pathname))];
}

/** Unfinished-content markers that must never reach a public page. */
const PLACEHOLDER = /\[OWNER TO REVIEW\]|Summary pending|Preview coming soon|lorem ipsum/i;

test("every internal link on / and every sitemap URL returns 200, with no placeholder text", async ({ page, request }) => {
  const homeLinks = await collectHomepageLinks(page);
  const sitemapPaths = await collectSitemapPaths(request);
  const targets = [...new Set(["/", ...homeLinks, ...sitemapPaths])];

  expect(targets.length, "should discover at least one internal URL").toBeGreaterThan(1);

  const failures: string[] = [];
  for (const target of targets) {
    const res = await request.get(target, { maxRedirects: 0 });
    if (res.status() !== 200) {
      failures.push(`${res.status()} ${target}`);
    } else if (PLACEHOLDER.test(await res.text())) {
      failures.push(`placeholder text on ${target}`);
    }
  }

  expect(failures, `Broken or unfinished internal URLs:\n${failures.join("\n")}`).toEqual([]);
});
