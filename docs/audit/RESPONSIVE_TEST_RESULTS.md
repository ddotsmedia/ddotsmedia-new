# Responsive test results

Live site: https://ddotsmedia.com — production build `ea6aeb5` (= `main` HEAD at test time).  
Run: 2026-11-14 15:23 UTC (full crawl) and 2026-11-14 15:56 UTC (homepage re-run). Chromium (Playwright), device emulation: phones with mobile UA, touch and 2× pixel ratio; tablets with iPad UA and touch.

Coverage: **376 page × viewport checks** across 47 URLs and 8 viewports. Read-only: every non-GET request to the site was blocked in the test browser, so empty-form submits never reached production.

## Viewports

| ID | Size | Type |
|---|---|---|
| d1366 | 1366 × 768 | desktop |
| d1440 | 1440 × 900 | desktop |
| d1920 | 1920 × 1080 | desktop |
| m360 | 360 × 800 | mobile |
| m390 | 390 × 844 | mobile |
| m430 | 430 × 932 | mobile |
| t768 | 768 × 1024 | tablet |
| t1024 | 1024 × 768 | tablet |

## Routes

| Path | Live status | In live sitemap |
|---|---|---|
| `/` | 200 | yes |
| `/services` | 200 | yes |
| `/work` | 200 | yes |
| `/about` | 200 | yes |
| `/contact` | 200 | yes |
| `/request-a-quote` | 200 | yes |
| `/book-a-consultation` | 200 | yes |
| `/estimate` | 200 | yes |
| `/privacy-policy` | 200 | yes |
| `/terms-and-conditions` | 200 | yes |
| `/cookie-policy` | 200 | yes |
| `/careers` | 308 → /contact | no |
| `/this-page-does-not-exist` | 404 | no |
| `/work/ddotsmediajobs-com` | 200 | no |
| `/services/web-development` | 200 | no |
| `/services/mobile-app-development` | 200 | no |
| `/services/ecommerce-development` | 200 | no |
| `/services/erp-development` | 200 | no |
| `/services/saas-development` | 200 | no |
| `/services/ui-ux-design` | 200 | no |
| `/services/computer-hardware-networking` | 200 | no |
| `/services/cctv-installation` | 200 | no |
| `/services/professional-business-email` | 200 | no |
| `/services/it-support-maintenance` | 200 | no |
| `/services/cloud-devops` | 200 | no |
| `/services/ai-automation` | 200 | no |
| `/services/seo-services` | 200 | no |
| `/services/social-media-marketing` | 200 | no |
| `/services/crm-development` | 200 | no |
| `/services/custom-software` | 200 | no |
| `/work/service/web-development` | 200 | no |
| `/work/service/ecommerce-development` | 200 | no |
| `/work/service/mobile-app-development` | 200 | no |
| `/work/service/custom-software` | 200 | no |
| `/work/service/saas-development` | 200 | no |
| `/work/service/erp-development` | 200 | no |
| `/work/service/crm-development` | 200 | no |
| `/work/service/ai-automation` | 200 | no |
| `/work/service/cloud-devops` | 200 | no |
| `/work/service/ui-ux-design` | 200 | no |
| `/work/service/computer-hardware-networking` | 200 | no |
| `/work/service/cctv-installation` | 200 | no |
| `/work/service/professional-business-email` | 200 | no |
| `/work/service/it-support-maintenance` | 200 | no |
| `/work/service/social-media-marketing` | 200 | no |
| `/work/service/seo-services` | 200 | no |
| `/work/ayurconnect-com` | 200 | no |
| `/work/askvyo` | 200 | no |
| `/work/kayakalpamvaidyasala-com` | 200 | no |

## Horizontal overflow (document wider than viewport)

**0 failures** out of 376 checks. No element extends past the right edge outside a deliberate horizontal scroller on any page or viewport.


## Small tap targets (phones & tablets)

Interactive elements under 24 × 24 px (WCAG 2.2 AA minimum), plus buttons under 44 px. Max per page in each group.

| Page | d1366 | d1440 | d1920 | m360 | m390 | m430 | t768 | t1024 |
|---|---|---|---|---|---|---|---|---|
| `/` | 0 | 0 | 0 | 43 | 43 | 44 | 30 | 39 |
| `/services` | 0 | 0 | 0 | 18 | 18 | 18 | 19 | 18 |
| `/services/[slug] (16)` | 0 | 0 | 0 | 20 | 20 | 20 | 21 | 20 |
| `/work` | 0 | 0 | 0 | 18 | 18 | 18 | 19 | 18 |
| `/work/[slug] (4)` | 0 | 0 | 0 | 21 | 21 | 21 | 22 | 21 |
| `/work/service/[slug] (16)` | 0 | 0 | 0 | 20 | 20 | 20 | 21 | 20 |
| `/about` | 0 | 0 | 0 | 18 | 18 | 18 | 19 | 18 |
| `/contact` | 0 | 0 | 0 | 22 | 22 | 21 | 22 | 22 |
| `/request-a-quote` | 0 | 0 | 0 | 20 | 20 | 20 | 21 | 20 |
| `/book-a-consultation` | 0 | 0 | 0 | 20 | 20 | 20 | 21 | 20 |
| `/estimate` | 0 | 0 | 0 | 18 | 18 | 18 | 19 | 18 |
| `/privacy-policy` | 0 | 0 | 0 | 18 | 18 | 18 | 19 | 18 |
| `/terms-and-conditions` | 0 | 0 | 0 | 18 | 18 | 18 | 19 | 18 |
| `/cookie-policy` | 0 | 0 | 0 | 18 | 18 | 18 | 19 | 18 |

## Elements covered at their centre

Interactive elements inside the first screen whose centre is under another element. Real hits: the cookie banner covering the WhatsApp button and footer links (all pages, all viewports, until a choice is made). Noise: the top contact bar was still folding back in after the scroll pass, so its three links register as covered by the header; this was re-checked in a real browser and is not a defect.

| Page | d1366 | d1440 | d1920 | m360 | m390 | m430 | t768 | t1024 |
|---|---|---|---|---|---|---|---|---|
| `/` | 9 | 1 | 4 | 3 | 3 | 7 | 1 | 4 |
| `/services` | 1 | 4 | 2 | 6 | 3 | 4 | 4 | 1 |
| `/services/[slug] (16)` | 6 | 10 | 4 | 5 | 10 | 3 | 6 | 6 |
| `/work` | 1 | 1 | 1 | 9 | 5 | 4 | 1 | 1 |
| `/work/[slug] (4)` | 1 | 5 | 2 | 3 | 4 | 3 | 4 | 4 |
| `/work/service/[slug] (16)` | 4 | 4 | 6 | 9 | 6 | 3 | 7 | 4 |
| `/about` | 1 | 1 | 4 | 3 | 1 | 3 | 1 | 4 |
| `/contact` | 3 | 5 | 3 | 2 | 3 | 3 | 4 | 11 |
| `/request-a-quote` | 1 | 1 | 5 | 3 | 13 | 1 | 1 | 1 |
| `/book-a-consultation` | 1 | 1 | 1 | 5 | 3 | 4 | 3 | 5 |
| `/estimate` | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 4 |
| `/privacy-policy` | 1 | 1 | 1 | 7 | 7 | 7 | 3 | 1 |
| `/terms-and-conditions` | 1 | 1 | 4 | 5 | 1 | 1 | 4 | 4 |
| `/cookie-policy` | 1 | 1 | 4 | 1 | 1 | 9 | 1 | 1 |

## Text smaller than 12 px



| Page | d1366 | d1440 | d1920 | m360 | m390 | m430 | t768 | t1024 |
|---|---|---|---|---|---|---|---|---|
| `/` | 11 | 11 | 11 | 11 | 11 | 11 | 11 | 11 |
| `/services` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/services/[slug] (16)` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/work` | 10 | 10 | 10 | 10 | 10 | 10 | 10 | 10 |
| `/work/[slug] (4)` | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| `/work/service/[slug] (16)` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/about` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/contact` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/request-a-quote` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/book-a-consultation` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/estimate` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/privacy-policy` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/terms-and-conditions` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/cookie-policy` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## Clipped text

Includes two visually-hidden headings (false positives) and ellipsis-truncated domain chips.

| Page | d1366 | d1440 | d1920 | m360 | m390 | m430 | t768 | t1024 |
|---|---|---|---|---|---|---|---|---|
| `/` | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| `/services` | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| `/services/[slug] (16)` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/work` | 1 | 1 | 1 | 1 | 1 | 1 | 4 | 2 |
| `/work/[slug] (4)` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/work/service/[slug] (16)` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/about` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/contact` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/request-a-quote` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/book-a-consultation` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/estimate` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/privacy-policy` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/terms-and-conditions` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `/cookie-policy` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## Console errors and failed requests

| Count | Request / error | Pages |
|---|---|---|
| 225 | `404 GET https://ddotsmedia.com/get-a-quote?_rsc=…` | /services/[slug] (16) |

JavaScript exceptions (`pageerror`): **0**. Console errors: only the 404s above.

## Links

54 unique link targets found on all pages at 1440 px were requested individually.

| Status | URL | Linked from |
|---|---|---|
| 404 | https://ddotsmedia.com/get-a-quote | /services/mobile-app-development, /services/web-development, /services/ecommerce-development … |

All other 53 links returned 2xx.

## Accessibility (axe-core, WCAG 2.0/2.1/2.2 A + AA, at 1440 and 390)

| Rule | Impact | Nodes | Page groups |
|---|---|---|---|
| color-contrast — Elements must meet minimum color contrast ratio thresholds | serious | 442 | 14 |
| link-in-text-block — Links must be distinguishable without relying on color | serious | 2 | 1 |
| target-size — All touch targets must be 24px large, or leave sufficient space | serious | 2 | 1 |

## Header, navigation and mobile menu (homepage)

| Viewport | Hamburger | Header height | Menu opens | Esc closes | Body scroll locked | Menu link → navigates | Closes after navigation |
|---|---|---|---|---|---|---|---|
| d1366 | no (desktop links) | 109 px | – | – | – | – | – |
| d1440 | no (desktop links) | 109 px | – | – | – | – | – |
| d1920 | no (desktop links) | 109 px | – | – | – | – | – |
| m360 | yes | 101 px | true | False | False | /work | True |
| m390 | yes | 101 px | true | False | False | /work | True |
| m430 | yes | 101 px | true | False | False | /work | True |
| t768 | yes | 109 px | true | False | False | /work | True |
| t1024 | no (desktop links) | 109 px | – | – | – | – | – |

## WhatsApp floating button (homepage)

| Viewport | Size | Covered by (before consent) | Panel fits screen | Esc closes | Teaser bubble after 9 s |
|---|---|---|---|---|---|
| d1366 | 56 × 56 | Cookie preferences | True | True | True |
| d1440 | 56 × 56 | Cookie preferences | True | True | True |
| d1920 | 56 × 56 | Cookie preferences | True | True | True |
| m360 | 48 × 48 | Cookie preferences | True | True | False |
| m390 | 48 × 48 | Cookie preferences | True | True | False |
| m430 | 48 × 48 | Cookie preferences | True | True | False |
| t768 | 56 × 56 | Cookie preferences | True | True | True |
| t1024 | 56 × 56 | Cookie preferences | True | True | True |

## Forms (empty submit, POST blocked)

| Page | Fields | Field font size | Visible error messages after empty submit |
|---|---|---|---|
| `/request-a-quote` | 1 | 14 px | multi-step: step 1 only |
| `/contact` | 5 | 14 px | Name must be at least 2 characters; Please enter a valid email address; Please provide more detail (at least 10 characters); You must accept to continue |
| `/book-a-consultation` | 8 | 14 px | none shown (fields marked invalid only) |

## Load timing (navigation until network idle, 45 s cap)

| Page | Median | Max |
|---|---|---|
| `/` | 5.1 s | 6.2 s |
| `/services` | 4.1 s | 5.0 s |
| `/services/[slug] (16)` | 46.5 s | 46.8 s |
| `/work` | 4.4 s | 5.0 s |
| `/work/[slug] (4)` | 4.3 s | 5.0 s |
| `/work/service/[slug] (16)` | 3.9 s | 5.1 s |
| `/about` | 3.6 s | 4.7 s |
| `/contact` | 4.0 s | 5.0 s |
| `/request-a-quote` | 4.1 s | 5.9 s |
| `/book-a-consultation` | 3.3 s | 4.4 s |
| `/estimate` | 3.6 s | 4.9 s |
| `/privacy-policy` | 3.5 s | 4.2 s |
| `/terms-and-conditions` | 3.7 s | 5.2 s |
| `/cookie-policy` | 3.5 s | 5.2 s |

Service pages hit the 45 s cap because the broken `/get-a-quote` link is prefetched and retried repeatedly, so the network never goes idle (see MOBILE/DESKTOP audits, issue P1-1). Times are from GitHub runners in the US and include the site's full asset load; they are relative, not real-user figures.

## Screenshots

- `screenshots/desktop|mobile|tablet/<page>__<viewport>__fold.jpg` — first screen of every key page at every viewport.
- `screenshots/states/` — menu open, WhatsApp covered/open/teaser, bottom of page, featured slide, empty-form submits, empty `/work/service/*` pages.
- `screenshots/before-after/` — proposed corrections, simulated by injecting CSS into the live page in the test browser only (`scripts/audit/fixes.css`).
- Full-page captures for every page × viewport are on the `ui-audit-results` branch.
