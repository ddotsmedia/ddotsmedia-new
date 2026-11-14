/* eslint-disable */
// Read-only responsive UI audit of a deployed site. Never submits forms (API POSTs are aborted).
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const BASE = (process.env.BASE_URL || "https://ddotsmedia.com").replace(/\/$/, "");
const OUT = process.env.OUT_DIR || "audit-out";
const FIX_CSS = process.env.FIX_CSS ? fs.readFileSync(process.env.FIX_CSS, "utf8") : "";
const MODE = process.env.MODE || "audit"; // audit | after
const AXE = require.resolve("axe-core/axe.min.js");
fs.mkdirSync(`${OUT}/shots`, { recursive: true });

const VIEWPORTS = [
  { id: "d1366", w: 1366, h: 768, kind: "desktop" },
  { id: "d1440", w: 1440, h: 900, kind: "desktop" },
  { id: "d1920", w: 1920, h: 1080, kind: "desktop" },
  { id: "m360", w: 360, h: 800, kind: "mobile" },
  { id: "m390", w: 390, h: 844, kind: "mobile" },
  { id: "m430", w: 430, h: 932, kind: "mobile" },
  { id: "t768", w: 768, h: 1024, kind: "tablet" },
  { id: "t1024", w: 1024, h: 768, kind: "tablet" },
];
const KEY = ["/", "/services", "/work", "/about", "/contact", "/request-a-quote", "/book-a-consultation", "/estimate"];
const slug = (p) => (p === "/" ? "home" : p.replace(/^\//, "").replace(/\//g, "_"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function ctxOpts(v) {
  const mobile = v.kind !== "desktop";
  return {
    viewport: { width: v.w, height: v.h },
    deviceScaleFactor: v.kind === "mobile" ? 2 : 1,
    isMobile: v.kind === "mobile",
    hasTouch: mobile,
    userAgent: v.kind === "mobile"
      ? "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"
      : v.kind === "tablet"
      ? "Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"
      : undefined,
  };
}

// In-page checks. Runs at top of page after lazy content is loaded.
function inspect(kind) {
  const vw = document.documentElement.clientWidth;
  const out = { vw, docW: document.documentElement.scrollWidth, overflow: [], clipped: [], distorted: [], broken: [], smallText: [], tapSmall: [], covered: [], unnamed: [] };
  const sel = (el) => {
    const parts = [];
    for (let e = el; e && e !== document.body && parts.length < 4; e = e.parentElement) {
      let s = e.tagName.toLowerCase();
      if (e.id) { s += "#" + e.id; parts.unshift(s); break; }
      const c = (e.getAttribute("class") || "").split(/\s+/).filter((x) => x && !x.includes(":") && !x.includes("[")).slice(0, 2);
      if (c.length) s += "." + c.join(".");
      parts.unshift(s);
    }
    return parts.join(" > ");
  };
  const txt = (el) => (el.innerText || el.getAttribute("aria-label") || el.getAttribute("alt") || "").trim().replace(/\s+/g, " ").slice(0, 60);
  const visible = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && +cs.opacity > 0.05; };
  const scrollerAncestor = (el) => { for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) { const ox = getComputedStyle(e).overflowX; if (ox === "auto" || ox === "scroll" || ox === "hidden" || ox === "clip") return e; } return null; };
  const sy = window.scrollY;
  const all = [...document.body.querySelectorAll("*")];
  for (const el of all) {
    if (!visible(el) || el.closest("[aria-hidden='true']")) continue;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    // Horizontal overflow (not inside a scroller/clipper)
    if ((r.right > vw + 1 || r.left < -1) && !scrollerAncestor(el) && cs.position !== "fixed") {
      out.overflow.push({ sel: sel(el), text: txt(el), left: Math.round(r.left), right: Math.round(r.right) });
    }
    // Text clipping: element with own text whose content exceeds its box while clipped, without ellipsis/line-clamp
    const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (ownText && (cs.overflow === "hidden" || cs.overflowX === "hidden" || cs.overflow === "clip") && cs.textOverflow !== "ellipsis" && cs.webkitLineClamp === "none") {
      if (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 4) out.clipped.push({ sel: sel(el), text: txt(el), sw: el.scrollWidth, cw: el.clientWidth, sh: el.scrollHeight, ch: el.clientHeight });
    }
    if (ownText && el.scrollWidth > el.clientWidth + 2 && cs.textOverflow === "ellipsis") out.clipped.push({ sel: sel(el), text: txt(el), ellipsis: true });
    // Small text
    if (ownText) { const fs = parseFloat(cs.fontSize); if (fs < 12) out.smallText.push({ sel: sel(el), text: txt(el), px: fs }); }
  }
  for (const img of document.images) {
    if (!visible(img)) continue;
    const r = img.getBoundingClientRect();
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) out.broken.push({ src: img.currentSrc || img.src });
    const fit = getComputedStyle(img).objectFit;
    if (img.naturalWidth && r.width > 24 && r.height > 24 && (fit === "fill" || fit === "")) {
      const nr = img.naturalWidth / img.naturalHeight, rr = r.width / r.height;
      if (Math.abs(nr - rr) / nr > 0.04) out.distorted.push({ src: (img.currentSrc || img.src).slice(-80), natural: `${img.naturalWidth}x${img.naturalHeight}`, rendered: `${Math.round(r.width)}x${Math.round(r.height)}` });
    }
  }
  const inter = [...document.querySelectorAll("a[href], button, input, select, textarea, [role=button], summary")].filter(visible);
  for (const el of inter) {
    const r = el.getBoundingClientRect();
    const name = (el.getAttribute("aria-label") || el.innerText || el.getAttribute("title") || el.getAttribute("alt") || el.querySelector("img[alt]")?.getAttribute("alt") || el.getAttribute("placeholder") || (el.labels && el.labels[0]?.innerText) || "").trim();
    if (!name && !["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName)) out.unnamed.push({ sel: sel(el), html: el.outerHTML.slice(0, 120) });
    if (kind !== "desktop") {
      const inline = el.tagName === "A" && getComputedStyle(el).display === "inline" && el.closest("p, li") && (el.closest("p, li").innerText || "").length > (el.innerText || "").length + 10;
      if (!inline && (r.width < 24 || r.height < 24)) out.tapSmall.push({ sel: sel(el), text: txt(el), w: Math.round(r.width), h: Math.round(r.height), lt44: true });
      else if (!inline && (r.width < 44 || r.height < 44) && ["BUTTON"].includes(el.tagName)) out.tapSmall.push({ sel: sel(el), text: txt(el), w: Math.round(r.width), h: Math.round(r.height), lt44: true, ge24: true });
    }
    // Covered at its centre (only those within the current viewport)
    if (r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= vw) {
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const top = document.elementFromPoint(cx, cy);
      if (top && top !== el && !el.contains(top) && !top.contains(el)) out.covered.push({ sel: sel(el), text: txt(el), by: sel(top) });
    }
  }
  window.scrollTo(0, sy);
  for (const k of ["overflow", "clipped", "smallText", "tapSmall", "covered", "unnamed"]) {
    const seen = new Set(); out[k] = out[k].filter((x) => { const key = x.sel + "|" + x.text; if (seen.has(key)) return false; seen.add(key); return true; });
    out[k + "Count"] = out[k].length; out[k] = out[k].slice(0, 25);
  }
  return out;
}

async function loadLazy(page) {
  await page.evaluate(async () => {
    const h = () => document.documentElement.scrollHeight;
    for (let y = 0; y < h() && y < 30000; y += Math.round(innerHeight * 0.8)) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    window.scrollTo(0, 0);
  });
  await sleep(800);
}

async function main() {
  const browser = await chromium.launch();
  const results = { base: BASE, mode: MODE, startedAt: new Date().toISOString(), pages: [], viewports: VIEWPORTS, nav: [], whatsapp: [], forms: [], links: [], meta: [], routes: [], booking: [] };

  // Discover URLs from the live sitemap.
  const ctx0 = await browser.newContext();
  let sm = ""; for (let t = 0; t < 3 && !sm; t++) sm = await ctx0.request.get(`${BASE}/sitemap.xml`, { timeout: 60000 }).then((r) => r.text()).catch(() => "");
  results.sitemapFetchOk = Boolean(sm);
  const smUrls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, "") || "/");
  results.sitemap = smUrls;
  const extra = ["/estimate", "/book-a-consultation", "/request-a-quote", "/privacy-policy", "/terms-and-conditions", "/cookie-policy", "/careers", "/this-page-does-not-exist"];
  // Also discover pages linked from hub pages (the sitemap can lag behind the CMS).
  const crawled = new Set();
  for (const hub of ["/", "/services", "/work", "/about"]) {
    const html = await (await ctx0.request.get(BASE + hub)).text().catch(() => "");
    for (const m of html.matchAll(/href="(\/(?:services|work)\/[a-z0-9-/]+)"/g)) crawled.add(m[1].replace(/\/$/, ""));
  }
  results.crawled = [...crawled];
  let pages = [...new Set([...smUrls, ...extra, ...crawled])];
  if (process.env.PAGES) pages = process.env.PAGES.split(/\s+/).filter(Boolean);
  for (const p of pages) {
    const r = await ctx0.request.get(BASE + p, { maxRedirects: 0 }).catch((e) => null);
    results.routes.push({ path: p, status: r ? r.status() : "ERR", location: r ? r.headers()["location"] || null : null, inSitemap: smUrls.includes(p) });
  }
  await ctx0.close();
  const okPages = results.routes.filter((r) => r.status === 200).map((r) => r.path);
  const viewports = process.env.VIEWPORTS ? VIEWPORTS.filter((v) => process.env.VIEWPORTS.split(",").includes(v.id)) : VIEWPORTS;
  const internalLinks = new Map();

  async function auditPage(v, p) {
    const ctx = await browser.newContext(ctxOpts(v));
    await ctx.route("**/*", (route) => {
      const req = route.request();
      if (req.method() !== "GET" && req.method() !== "HEAD" && new URL(req.url()).host === new URL(BASE).host) return route.abort();
      return route.continue();
    });
    if (FIX_CSS) await ctx.addInitScript((css) => { document.addEventListener("DOMContentLoaded", () => { const s = document.createElement("style"); s.textContent = css; document.head.appendChild(s); }); }, FIX_CSS);
    const page = await ctx.newPage();
    const rec = { path: p, vp: v.id, console: [], pageErrors: [], failed: [] };
    page.on("console", (m) => { if (m.type() === "error") rec.console.push(m.text().slice(0, 300)); });
    page.on("pageerror", (e) => rec.pageErrors.push(String(e).slice(0, 300)));
    page.on("requestfailed", (r) => { const f = r.failure()?.errorText || ""; if (!/ERR_ABORTED/.test(f) || r.resourceType() === "document") rec.failed.push(`${r.method()} ${r.url().slice(0, 140)} ${f}`); });
    page.on("response", (r) => { if (r.status() >= 400) rec.failed.push(`${r.status()} ${r.request().method()} ${r.url().slice(0, 140)}`); });
    const t0 = Date.now();
    try {
      const resp = await page.goto(BASE + p, { waitUntil: "networkidle", timeout: 45000 }).catch(async () => page.goto(BASE + p, { waitUntil: "load", timeout: 45000 }));
      rec.status = resp?.status();
    } catch (e) { rec.error = String(e).slice(0, 200); await ctx.close(); return rec; }
    rec.loadMs = Date.now() - t0;
    await sleep(1200);
    // Above-the-fold screenshot (before lazy scroll).
    const isKey = KEY.includes(p) || /^\/services\/[^/]+$/.test(p) && p === (okPages.find((x) => /^\/services\/[^/]+$/.test(x))) || /^\/work\/[^/]+$/.test(p) && !p.startsWith("/work/industry") && !p.startsWith("/work/service") && p === okPages.find((x) => /^\/work\/[^/]+$/.test(x) && !/industry|service/.test(x));
    const fold = `${OUT}/shots/${slug(p)}__${v.id}__fold.jpg`;
    if (isKey || ["d1440", "m390"].includes(v.id)) await page.screenshot({ path: fold, type: "jpeg", quality: 60 });
    await loadLazy(page);
    rec.checks = await page.evaluate(inspect, v.kind);
    if (p === "/" && v.kind !== "desktop") {
      const art = page.locator('article[aria-roledescription="slide"]').first();
      if (await art.count()) { await art.scrollIntoViewIfNeeded().catch(() => {}); await sleep(900); await art.screenshot({ path: `${OUT}/shots/home__${v.id}__featured-slide.jpg`, type: "jpeg", quality: 65 }).catch(() => {}); await page.evaluate(() => window.scrollTo(0, 0)); await sleep(300); }
    }
    if (isKey) {
      const h = Math.min(await page.evaluate(() => document.documentElement.scrollHeight), 12000);
      await page.screenshot({ path: `${OUT}/shots/${slug(p)}__${v.id}__full.jpg`, type: "jpeg", quality: 55, fullPage: true, clip: { x: 0, y: 0, width: v.w, height: h } });
    }
    // Metadata + links once per page at 1440
    if (v.id === "d1440") {
      rec.meta = await page.evaluate(() => ({
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.content || null,
        canonical: document.querySelector('link[rel="canonical"]')?.href || null,
        ogTitle: document.querySelector('meta[property="og:title"]')?.content || null,
        ogImage: document.querySelector('meta[property="og:image"]')?.content || null,
        robots: document.querySelector('meta[name="robots"]')?.content || null,
        lang: document.documentElement.lang,
        h1: [...document.querySelectorAll("h1")].map((h) => h.innerText.trim().slice(0, 80)),
        jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { const j = JSON.parse(s.textContent); return (j["@graph"] || [j]).map((x) => x["@type"]).flat().join(","); } catch { return "invalid"; } }),
        headings: [...document.querySelectorAll("h1,h2,h3")].map((h) => h.tagName).join(""),
        nav: [...document.querySelectorAll("header nav a")].map((a) => `${a.innerText.trim()}=>${a.getAttribute("href")}`),
        footer: [...document.querySelectorAll("footer a")].map((a) => `${a.innerText.trim()}=>${a.getAttribute("href")}`),
      }));
      const hrefs = await page.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.href));
      for (const h of hrefs) { if (!/^https?:/.test(h)) continue; const k = h.split("#")[0]; if (!internalLinks.has(k)) internalLinks.set(k, new Set()); internalLinks.get(k).add(p); }
    }
    // axe at one desktop + one mobile viewport
    if (["d1440", "m390"].includes(v.id) && MODE === "audit") {
      await page.addScriptTag({ path: AXE });
      rec.axe = await page.evaluate(async () => {
        const r = await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, resultTypes: ["violations"] });
        return r.violations.map((x) => ({ id: x.id, impact: x.impact, help: x.help, count: x.nodes.length, nodes: x.nodes.slice(0, 4).map((n) => ({ target: n.target.join(" "), summary: (n.failureSummary || "").slice(0, 200) })) }));
      });
    }
    // Forms: iOS zoom (inputs < 16px), labels, required
    if (["/contact", "/request-a-quote", "/book-a-consultation", "/estimate"].includes(p)) {
      const f = await page.evaluate(() => [...document.querySelectorAll("form")].map((form) => ({
        fields: [...form.querySelectorAll("input:not([type=hidden]), select, textarea")].map((el) => ({ name: el.name || el.id, type: el.type, label: (el.labels && el.labels[0]?.innerText.trim()) || el.getAttribute("aria-label") || null, required: el.required, fontPx: parseFloat(getComputedStyle(el).fontSize), h: Math.round(el.getBoundingClientRect().height) })),
        submit: form.querySelector("[type=submit]")?.innerText?.trim() || null,
      })));
      let validation = null;
      if (["m390", "d1440"].includes(v.id) && f.length) {
        // Click submit on an empty form: POSTs to the site are aborted, so nothing reaches production.
        const btn = page.locator("form [type=submit]").first();
        if (await btn.count()) {
          await btn.scrollIntoViewIfNeeded().catch(() => {});
          await btn.click({ timeout: 4000 }).catch(() => {});
          await sleep(700);
          validation = await page.evaluate(() => ({
            invalid: [...document.querySelectorAll("form :invalid")].length,
            ariaInvalid: [...document.querySelectorAll('form [aria-invalid="true"]')].length,
            messages: [...document.querySelectorAll('form [role="alert"], form .text-error, form [id$="-error"]')].map((e) => e.innerText.trim()).filter(Boolean).slice(0, 6),
          }));
          await page.screenshot({ path: `${OUT}/shots/${slug(p)}__${v.id}__submit-empty.jpg`, type: "jpeg", quality: 60 });
        }
      }
      results.forms.push({ path: p, vp: v.id, forms: f, validation });
    }
    if (p === "/book-a-consultation") {
      results.booking.push({ vp: v.id, iframes: await page.evaluate(() => [...document.querySelectorAll("iframe")].map((f) => ({ src: f.src, w: Math.round(f.getBoundingClientRect().width), h: Math.round(f.getBoundingClientRect().height) }))) });
    }
    // Header/nav + hamburger + WhatsApp on the homepage
    if (p === "/") {
      const navRec = { vp: v.id };
      const toggle = page.getByRole("button", { name: /toggle menu/i });
      navRec.hamburgerVisible = await toggle.isVisible().catch(() => false);
      navRec.desktopLinksVisible = await page.locator("header nav a").evaluateAll((as) => as.filter((a) => a.getBoundingClientRect().width > 0 && getComputedStyle(a).visibility !== "hidden").map((a) => a.innerText.trim()).filter(Boolean));
      navRec.headerH = await page.evaluate(() => Math.round(document.querySelector("header")?.getBoundingClientRect().height || 0));
      if (navRec.hamburgerVisible) {
        await toggle.click();
        await sleep(500);
        navRec.menuExpanded = await toggle.getAttribute("aria-expanded");
        navRec.menu = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          const links = [...document.querySelectorAll("header a, [role=dialog] a")].filter((a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(a).visibility !== "hidden"; });
          return links.map((a) => { const r = a.getBoundingClientRect(); return { text: a.innerText.trim().replace(/\s+/g, " ").slice(0, 40), href: a.getAttribute("href"), h: Math.round(r.height), inView: r.right <= vw + 1 && r.bottom <= innerHeight + 1 }; });
        });
        navRec.bodyScrollLocked = await page.evaluate(() => getComputedStyle(document.body).overflow === "hidden" || getComputedStyle(document.documentElement).overflow === "hidden");
        await page.screenshot({ path: `${OUT}/shots/home__${v.id}__menu-open.jpg`, type: "jpeg", quality: 60 });
        await page.keyboard.press("Escape");
        await sleep(300);
        navRec.escapeCloses = (await toggle.getAttribute("aria-expanded")) === "false";
        if (!navRec.escapeCloses) { await toggle.click().catch(() => {}); await sleep(300); }
        // Navigate via menu
        await toggle.click(); await sleep(400);
        const target = page.locator("header a[href='/work']").filter({ visible: true }).first();
        if (await target.count()) { await Promise.all([page.waitForURL(/\/work$/, { timeout: 10000 }).catch(() => {}), target.click().catch(() => {})]); await sleep(800); navRec.menuNavigatesTo = new URL(page.url()).pathname; navRec.menuClosedAfterNav = (await page.getByRole("button", { name: /toggle menu/i }).getAttribute("aria-expanded").catch(() => null)) !== "true"; }
        await page.goto(BASE + "/", { waitUntil: "networkidle" }).catch(() => {});
        await sleep(800);
      }
      results.nav.push(navRec);
      // WhatsApp
      const wa = { vp: v.id };
      const waBtn = page.getByRole("button", { name: /whatsapp/i }).last();
      wa.visible = await waBtn.isVisible().catch(() => false);
      if (wa.visible) {
        wa.box = await waBtn.boundingBox();
        wa.coveredBy = await page.evaluate(() => {
          const b = [...document.querySelectorAll("button")].filter((x) => /whatsapp/i.test(x.getAttribute("aria-label") || "")).pop();
          if (!b) return null; const r = b.getBoundingClientRect(); const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return t && t !== b && !b.contains(t) ? (t.closest("[aria-label]")?.getAttribute("aria-label") || t.tagName) : null;
        });
        if (wa.coveredBy) {
          await page.screenshot({ path: `${OUT}/shots/home__${v.id}__whatsapp-covered.jpg`, type: "jpeg", quality: 60 });
          await page.getByRole("button", { name: /^decline$/i }).click({ timeout: 4000 }).catch(() => {});
          await sleep(400);
        }
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        await sleep(700);
        wa.overlapsAtBottom = await page.evaluate(() => {
          const b = [...document.querySelectorAll("button")].filter((x) => /whatsapp/i.test(x.getAttribute("aria-label") || "")).pop();
          if (!b) return [];
          const r = b.getBoundingClientRect();
          return [...document.querySelectorAll("footer a, footer button, footer p, main a, main button")].filter((el) => { const q = el.getBoundingClientRect(); return q.width > 0 && q.left < r.right && q.right > r.left && q.top < r.bottom && q.bottom > r.top; }).map((el) => (el.innerText || el.getAttribute("aria-label") || "").trim().slice(0, 40));
        });
        await page.screenshot({ path: `${OUT}/shots/home__${v.id}__bottom-whatsapp.jpg`, type: "jpeg", quality: 60 });
        await waBtn.click({ timeout: 8000 });
        await sleep(500);
        wa.panel = await page.evaluate(() => { const d = document.querySelector('[role="dialog"][aria-label*="WhatsApp"]'); if (!d) return null; const r = d.getBoundingClientRect(); return { top: Math.round(r.top), left: Math.round(r.left), right: Math.round(r.right), bottom: Math.round(r.bottom), w: Math.round(r.width), inView: r.top >= 0 && r.left >= 0 && r.right <= document.documentElement.clientWidth && r.bottom <= innerHeight }; });
        await page.screenshot({ path: `${OUT}/shots/home__${v.id}__whatsapp-open.jpg`, type: "jpeg", quality: 60 });
        await page.keyboard.press("Escape"); await sleep(300);
        wa.escapeCloses = !(await page.locator('[role="dialog"][aria-label*="WhatsApp"]').isVisible().catch(() => false));
        // Teaser timing (shows after 9s)
        await page.goto(BASE + "/", { waitUntil: "domcontentloaded" }).catch(() => {});
        await page.evaluate(() => sessionStorage.clear());
        await page.reload({ waitUntil: "domcontentloaded" }).catch(() => {});
        await sleep(10500);
        wa.teaserVisible = await page.getByText(/Need a website, app or IT help/i).isVisible().catch(() => false);
        if (wa.teaserVisible) await page.screenshot({ path: `${OUT}/shots/home__${v.id}__whatsapp-teaser.jpg`, type: "jpeg", quality: 60 });
      }
      results.whatsapp.push(wa);
    }
    await ctx.close();
    return rec;
  }

  // Run with limited concurrency.
  const jobs = [];
  for (const v of viewports) for (const p of okPages) jobs.push([v, p]);
  let i = 0;
  const workers = Array.from({ length: Number(process.env.CONCURRENCY || 6) }, async () => {
    while (i < jobs.length) {
      const [v, p] = jobs[i++];
      const rec = await auditPage(v, p).catch((e) => ({ path: p, vp: v.id, error: String(e).slice(0, 300) }));
      results.pages.push(rec);
      process.stdout.write(`${v.id} ${p} ${rec.status || rec.error || ""}\n`);
    }
  });
  await Promise.all(workers);

  // Link check (all unique hrefs found on pages at 1440)
  if (MODE === "audit") {
    const ctx = await browser.newContext();
    for (const [url, from] of internalLinks) {
      if (/^(mailto|tel):/.test(url)) continue;
      const internal = new URL(url).host === new URL(BASE).host;
      let st = null, loc = null;
      try { const r = await ctx.request.get(url, { maxRedirects: internal ? 0 : 5, timeout: 15000 }); st = r.status(); loc = r.headers()["location"] || null; } catch (e) { st = "ERR " + String(e).slice(0, 80); }
      results.links.push({ url, internal, status: st, location: loc, from: [...from].slice(0, 5) });
    }
    await ctx.close();
  }
  await browser.close();
  results.finishedAt = new Date().toISOString();
  fs.writeFileSync(`${OUT}/results.json`, JSON.stringify(results, null, 1));
  console.log("done", results.pages.length, "page-viewports");
}
main().catch((e) => { console.error(e); process.exit(1); });
