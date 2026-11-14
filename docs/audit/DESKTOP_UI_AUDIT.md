# Desktop & tablet UI audit — ddotsmedia.com

**Scope:** live site https://ddotsmedia.com, production build `ea6aeb5` (identical to `main` at test time), 14 Nov 2026.
**Viewports:** 1366 × 768, 1440 × 900, 1920 × 1080 (desktop); 768 × 1024, 1024 × 768 (tablet).
**Method:** Playwright Chromium on GitHub runners, 47 URLs × 8 viewports, read-only (site POSTs blocked), axe-core for accessibility, plus a manual review of every first-screen screenshot. Raw numbers are in [RESPONSIVE_TEST_RESULTS.md](RESPONSIVE_TEST_RESULTS.md); phone findings are in [MOBILE_UI_AUDIT.md](MOBILE_UI_AUDIT.md).
**Nothing was changed or deployed.** "After" images are simulations: the proposed CSS (`scripts/audit/fixes.css`) was injected into the live page inside the test browser only.

## Summary

The desktop layout is sound: no horizontal overflow, no broken or distorted images and no JavaScript exceptions on any page at any width. The problems are a broken call-to-action on all 16 service pages, the cookie banner blocking the WhatsApp button, five pages whose main heading is smaller than their body text, a phone mockup that runs into the header on project pages, and colour contrast on the primary buttons.

| Area | Result |
|---|---|
| Horizontal overflow | Pass at every width |
| Images (broken / distorted) | Pass (0 / 0) |
| JavaScript exceptions | Pass (0) |
| Links | 53 of 54 OK; **`/get-a-quote` is 404** |
| Header & navigation | Pass; links visible ≥ 1024 px, hamburger below |
| Headings | **Fail on 5 pages** (undefined class) |
| Contrast (WCAG AA) | **Fail**: 430 nodes, mainly the teal buttons |
| WhatsApp button | **Blocked by cookie banner** until consent |
| Forms | Contact OK; booking shows no error text |

## Findings

### P1-1 — "Get a Quote" on every service page leads to a 404
- **Where:** the primary hero button on all 16 `/services/<slug>` pages, every viewport.
- **Cause:** the Payload `Services` collection's `ctaHref` defaults to `/get-a-quote` (`src/payload/collections/Services.ts:121`), a route that doesn't exist (the real page is `/request-a-quote`). Every live service document inherited it.
- **Side effect:** Next.js prefetches the link and retries the 404 repeatedly. Each service page logged around 14 failed requests and never went network-idle within 45 s (all other pages: 3–5 s).
- **Fix:** add a permanent redirect `/get-a-quote → /request-a-quote` in `next.config.ts`, change the default to `/request-a-quote`, and update the 16 service records.

### P1-2 — Cookie banner covers the WhatsApp button (all pages, all widths)
- Until a visitor accepts or declines, the banner (`z-50`, bottom-right on desktop) sits on top of the WhatsApp button (`z-40`). The audit could not click WhatsApp at any viewport until it dismissed the banner.
- **Fix:** while the banner is shown, raise the button above it (or hide it), and make the banner more compact.
- Before/after: [`F3_cookie-whatsapp_1440.jpg`](screenshots/before-after/F3_cookie-whatsapp_1440.jpg)

### P1-3 — Page titles render at body-text size on 5 pages
- **Pages:** About, Contact, Request a Quote, Book a Consultation, Estimate; also section headings such as "Our Mission".
- **Cause:** these pages use `text-heading-1`, `text-heading-2` and `text-heading-3`, which are not defined anywhere in the Tailwind theme (`globals.css`), so the `<h1>` falls back to 16 px. The intro paragraph underneath is larger than the title.
- **Fix:** use the existing `<Heading size="display">` component, or define the three sizes in the theme.
- Before/after: [`F1-F2_contact_1440.jpg`](screenshots/before-after/F1-F2_contact_1440.jpg)

### P1-4 — Live sitemap is missing 36 pages
- `https://ddotsmedia.com/sitemap.xml` lists only the 11 static pages. The 16 service pages, 4 project pages and 16 `/work/service/*` pages are absent, although the repo's `sitemap.ts` is written to include them.
- **Cause:** CI builds without a database, so the sitemap is prerendered empty. `revalidate = 3600` only refreshes it once the copy is an hour old, and each deploy resets that clock.
- **Fix:** render the sitemap at request time (`export const dynamic = "force-dynamic"`), since it is cheap.
- Related: the three legal pages are `noindex` but are listed in the sitemap, and their canonical points to `/` (inherited from the layout). Either index them with their own canonical, or keep `noindex` and drop them from the sitemap.

### P2-1 — Project page phone mockup runs into the header (1024–1440 px)
- **Where:** on `/work/<slug>` heroes, the phone frame overlaps the fixed header around "Start a Project" at 1024 × 768, and touches it at 1440.
- **Cause:** in `DeviceMockup`, the phone screen has a fixed height (`h-[520px]`) whatever the frame width. This is the same cause as the homepage overlap on phones (MOBILE P1-2).
- **Fix:** size the screen from its width (aspect ratio), or cap the height at smaller widths.

### P2-2 — Primary button contrast fails WCAG AA
- **Issue:** white text on teal `#17A094` gives 3.23 : 1, against 4.5 : 1 required for 14–16 px text. This covers "Start a Project", "Get a Quote", "Send Message", form steps and similar buttons: 430 nodes across 46 page groups.
- **Other failures:**
  - Footer and small print at `text-white/40`: 3.76 : 1.
  - Project `dt` labels: 3.69 : 1.
  - The privacy-policy link in the form consent text: 2.34 : 1 against the surrounding text, with no underline.
- **Fix:**
  - Button background `#117a72` (5.18 : 1); `#128279` (4.67 : 1) also passes and stays closer to the brand teal.
  - Faint text to `white/55` (5.9 : 1).
  - Underline links that sit inside sentences.
- Before/after: [`F7_service-cta_390.jpg`](screenshots/before-after/F7_service-cta_390.jpg)

### P2-3 — Page heroes start under the fixed header
- **Where:** the same five pages as P1-3 use `pt-24` (96 px), while the header plus contact bar is about 104 px. The eyebrow badge sits right against the header edge.
- **Fix:** `pt-36`, as the service and project pages already use (`pt-32`).

### P2-4 — Booking form shows no error messages
- Submitting the empty `/book-a-consultation` form marks three fields invalid but shows no text, only a focus ring on "Full Name". The contact form, by comparison, shows clear messages ("Name must be at least 2 characters"…).
- **Fix:** reuse the contact form's error rendering.

### P2-5 — 16 empty "case studies" pages are indexable
- `/work/service/<slug>` pages mostly say "No published case studies for this service yet." They return 200, are indexable, and are linked from the work filters.
- **Fix:** `noindex` and hide the filter when a service has no projects, or redirect to the service page.

### P3-1 — Cost estimator is a dead end
- `/estimate` says "Pricing is being prepared". It is linked from the footer and listed in the sitemap.
- **Fix:** hide it until Estimator Rules are filled in Payload.

### P3-2 — Hero at 1920 × 1080
- **Layout:** the headline wraps to five lines in the left column with a lot of empty space around it.
- **Blank frame:** when the slideshow advances, the next screenshot sometimes isn't loaded yet; the 1920 capture shows an empty browser frame.
- **Fix:**
  - Let the hero container grow at ≥ 1536 px, or cap the headline at four lines.
  - Show the small thumbnail as a background on every slide, not only on the two nearest.

### P3-3 — Small text
- Domain chips (10 px), "LIVE SITE" and "OUR PRODUCT" badges (11 px) on `/work` and project pages.
- **Fix:** minimum 12 px.

### P3-4 — Domain chips truncate on tablets
- `/work` cards at 768 and 1024 px cut long domains ("kayakalpamvaidyasala.com" becomes "kayakalpamvaidyas…").
- **Fix:** acceptable as-is, or drop `www`/protocol and allow two lines.

## Checked and fine

| Area | Result |
|---|---|
| Overflow | No horizontal overflow on any page at 1366/1440/1920/768/1024 |
| Header | Logo, Services/Work/About and Start a Project visible at ≥ 1024 px; hamburger at 768 px; contact bar folds on scroll and returns at the top (re-checked in a real browser) |
| Footer | All 13 links resolve; layout holds at every width |
| WhatsApp panel | Opens inside the viewport at every width; Esc closes it; teaser bubble appears after 9 s on desktop/tablet |
| Portfolio | `/work` grid and project cards render; the fade-in on scroll works in a real browser (verified in Chrome; the full-page captures show them blank only because of the capture tool) |
| Metadata | One `<h1>` per page; titles, descriptions and canonicals present on all indexable pages; Organization/WebSite JSON-LD sitewide; Service + FAQ + Breadcrumb JSON-LD on service pages |
| Careers | `/careers` permanently redirects to `/contact` |
| 404 | Missing pages return HTTP 404 |

## Production vs repository

| Item | Repository (`main` @ `ea6aeb5`) | Production | Match |
|---|---|---|---|
| Deployed commit | `ea6aeb5` | CI deploy of `ea6aeb5` succeeded | ✅ |
| Static routes (11 + careers redirect) | 11 `page.tsx`, `/careers` 308 | all 200, `/careers` 308 → `/contact` | ✅ |
| Dynamic routes | `services/[slug]`, `work/[slug]`, `work/service/[slug]`, `work/industry/[slug]` | 16 + 4 + 16 live; **0 industry pages** (no industries in the CMS) | ✅ (data-driven) |
| Main nav | `site.ts`: Services, Work, About, CTA "Start a Project" | same | ✅ |
| Footer links | `site.ts` (13) | same 13 | ✅ |
| Page titles & descriptions | `pageMeta()` per page | same strings live | ✅ |
| Sitemap | includes services, projects, industries | **11 static URLs only** | ❌ P1-4 |
| Service CTA link | no `/get-a-quote` route exists | CMS data links to `/get-a-quote` → 404 | ❌ P1-1 |
| Heading sizes | `text-heading-1/2/3` used but not defined | renders as 16 px | ❌ P1-3 (code bug, faithfully deployed) |
| Legal pages | `noindex`, canonical inherited `/` | same | ⚠️ P1-4 note |

Production runs exactly what is in the repository. The mismatches come from CMS data (service CTA links), build-time rendering without a database (sitemap), or bugs in the code itself.

## Screenshots

- First screen of every key page: `screenshots/desktop/` and `screenshots/tablet/` (`<page>__<viewport>__fold.jpg`).
- States: `screenshots/states/` (WhatsApp covered/open/teaser, empty-form submits, tablet menu).
- Before/after: `screenshots/before-after/`.
- Full-page captures for every URL and viewport: branch `ui-audit-results`.
