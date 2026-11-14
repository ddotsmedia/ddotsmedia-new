# Mobile UI audit — ddotsmedia.com

**Scope:** live site https://ddotsmedia.com, production build `ea6aeb5`, 14 Nov 2026.
**Viewports:** 360 × 800, 390 × 844, 430 × 932 (phones, iPhone UA, touch, 2× pixel ratio); tablet results are in [DESKTOP_UI_AUDIT.md](DESKTOP_UI_AUDIT.md).
**Method:** as in the desktop audit; full data in [RESPONSIVE_TEST_RESULTS.md](RESPONSIVE_TEST_RESULTS.md).
**Nothing was changed or deployed.** "After" images are CSS simulations in the test browser only.

## Summary

Phones show no horizontal overflow on any of the 47 URLs, and the hamburger menu works. The messy feel on phones comes from:

1. The cookie banner covering about a quarter of the screen and hiding the WhatsApp button.
2. The "Selected work" slider's phone mockup overlapping the project description.
3. Five pages whose main title is smaller than their body text.
4. Form fields at 14 px, which make iPhones zoom in when tapped.
5. Many links and buttons below the minimum tap size.

## Findings (prioritised)

### P1-1 — Cookie banner hides the WhatsApp button and a quarter of the screen
- **Where:** every page at 360/390/430 until the visitor chooses.
- **What happens:**
  - The banner is about 200 px tall, full width, at the bottom, with 14–15 px text.
  - It sits on top of the WhatsApp button (the test could not tap WhatsApp until it pressed Decline).
  - It covers footer links ("Privacy Policy", "Book Consultation"…) and the first project frame in the hero.
- **Fix:**
  - A compact banner on phones: 13 px text, tighter padding, buttons side by side, about 120–140 px tall.
  - While the banner is visible, lift the WhatsApp button above it, or hide the button until a choice is made.
- Before/after: [`F3_cookie-whatsapp_390.jpg`](screenshots/before-after/F3_cookie-whatsapp_390.jpg)

### P1-2 — "Selected work" slider: phone mockup covers the project text (360–390 px)
- **Where:** homepage, "Platforms we have built and run". The phone frame rises over the summary text ("Kerala's free Ayurveda platfor…") and over the browser frame. At 430 px it only just clears.
- **Cause:** the phone screen inside `DeviceMockup` is a fixed `h-[520px]` at any width, so a 110 px-wide phone is 520 px tall.
- **Fix:** below `lg`, use a smaller phone (about 92 px wide × 180 px screen). The same change cures the project-page header overlap on tablets/desktop.
- Before/after: [`F4_featured-slide_360.jpg`](screenshots/before-after/F4_featured-slide_360.jpg), [`F4_featured-slide_390.jpg`](screenshots/before-after/F4_featured-slide_390.jpg)

### P1-3 — Page titles smaller than body text (About, Contact, Quote, Booking, Estimate)
- The `<h1>` uses an undefined class (`text-heading-1`), so "Ddotsmedia Technologies LLC", "Let's Start a Conversation", "Request a Proposal", "Book a Free Consultation" and "Project cost estimator" render at 16 px under an 18 px intro paragraph.
- On phones this reads as a broken page.
- **Fix:** define the sizes or use `<Heading size="display">`.
- Before/after: [`F1-F2_about_390.jpg`](screenshots/before-after/F1-F2_about_390.jpg)

### P1-4 — "Get a Quote" on service pages is a 404
- The main button on all 16 service pages goes to `/get-a-quote`, which doesn't exist.
- On mobile data the page also keeps retrying that link in the background (about 14 failed requests per visit).
- **Fix:** redirect to `/request-a-quote` and correct the CMS default (see DESKTOP P1-1).

### P2-1 — Form fields make iPhones zoom in
- **Where:** Contact, Book a Consultation, Request a Quote and Estimate all use 14 px inputs, selects and textareas. iOS Safari zooms the page on focus for anything under 16 px, which pushes the form sideways.
- **Fix:** `text-base` (16 px) on fields below `md`.
- Before/after: [`F6-F7_booking-form_390.jpg`](screenshots/before-after/F6-F7_booking-form_390.jpg)

### P2-2 — Tap targets below WCAG 2.2 minimum (24 × 24 px)
About 18–22 per page on phones, 43 on the homepage:

| Element | Size |
|---|---|
| Contact bar: phone link | 16 px tall |
| Contact bar: WhatsApp link | 20 px tall |
| Footer links (13) | 19 px tall |
| Footer email / phone / WhatsApp | 20 px |
| Breadcrumb links | 20 px |
| Hamburger button | 36 × 36 |
| Mobile menu links | 36 px tall |
| Cookie banner buttons | 32 px tall |

- **Fix:** give these links `py-2`/`min-h-11`, a 44 px hamburger and 44 px menu rows. Spacing stays similar because most of it is padding.

### P2-3 — Mobile menu behaviour
- **Problems:**
  - Escape doesn't close the menu.
  - The page behind still scrolls (no scroll lock).
  - There is no backdrop, so the hero shows through underneath the menu panel.
- **Works:** links navigate and the menu closes after a link is chosen.
- **Fix:**
  - Close on Escape.
  - Lock body scroll while the menu is open.
  - Add a dim backdrop that closes the menu when tapped.
- Screenshot: `screenshots/states/home__m390__menu-open.jpg`

### P2-4 — Primary buttons: low contrast
- White on teal `#17A094` is 3.23 : 1 (AA needs 4.5 : 1 at this size); outdoor phone use makes this worse.
- **Fix:** `#117a72` background (5.18 : 1).

### P2-5 — Page heroes start under the header
- **Where:** About/Contact/Quote/Booking/Estimate use `pt-24` (96 px) under a 101 px header (contact bar + nav). The eyebrow badge touches the header.
- **Fix:** `pt-36`.

### P2-6 — Booking form: no visible error messages after an empty submit
- Only a focus ring appears; there is no text explaining what's missing (the contact form does this well).

### P3-1 — Hero buttons at 360 px
- "Start a Project" wraps onto two lines in the two-column button row.
- **Fix:** stack the buttons full width below 380 px.
- Before/after: [`F5_hero-buttons_360.jpg`](screenshots/before-after/F5_hero-buttons_360.jpg)

### P3-2 — Long homepage
- About 10,700 px at 390 px wide (about 12.7 screens).
- **Suggestion:** shorten the "Why Ddotsmedia" six-card list and the "Three Divisions" bullet lists on phones (e.g. 3 cards + "See more"). This is a judgement call, not a defect.

### P3-3 — Empty case-study pages and the cost estimator
- `/work/service/*` pages say "No published case studies…".
- `/estimate` says "Pricing is being prepared".
- Both are reachable from mobile navigation paths. Hide them until they have content.

## Checked and fine on phones

| Area | Result |
|---|---|
| Overflow | 0 of 141 phone checks; nothing extends past the right edge |
| Hero | Headline wraps inside the screen at 360/390/430; project slideshow, swipe and dots render; network background dimmed |
| Header | Logo, hamburger and the contact bar (phone + WhatsApp) fit at 360 px |
| Menu | Opens, shows all links in view, navigates, closes after navigation |
| WhatsApp | 48 × 48 button; chat panel fits the screen at all three widths; Esc closes; no teaser bubble on phones |
| Services / service pages | Cards stack in one column; FAQ, breadcrumbs and CTAs readable |
| Portfolio | Filter chips wrap; cards stack; project pages show the browser + phone frames |
| Contact form | Clear inline errors; labels on every field; honeypot hidden |
| Footer | Two-column link grid, no overlap except the cookie banner (P1-1) |
| Images | None broken or distorted |
| JavaScript | No exceptions |

## Proposed correction list (mobile-first order)

| # | Fix | Files | Effort |
|---|---|---|---|
| 1 | Redirect `/get-a-quote` → `/request-a-quote`; change CMS default; update 16 services | `next.config.ts`, `src/payload/collections/Services.ts`, CMS data | S |
| 2 | Cookie banner compact on phones; WhatsApp button lifts above it while shown | `src/components/analytics/analytics-consent.tsx`, `whatsapp-chat.tsx` | S |
| 3 | Phone mockup sized by width (no fixed 520 px screen) | `src/components/ui/device-mockup.tsx`, `src/components/work/device-stage.tsx` | S |
| 4 | Define `text-heading-1/2/3` or switch to `<Heading>`; hero `pt-36` on the 5 pages | `globals.css` or the 5 `page.tsx` files | S |
| 5 | Sitemap rendered at request time; legal pages' canonical/sitemap conflict | `src/app/sitemap.ts`, legal `page.tsx` files | S |
| 6 | 16 px form fields on phones | form components | S |
| 7 | Button/footer contrast | `globals.css` tokens / `bg-teal-600` usages | M |
| 8 | Tap targets ≥ 24 px (44 px for menu/hamburger) | `header.tsx`, footer, breadcrumbs, consent | M |
| 9 | Menu: Esc, scroll lock, backdrop | `header.tsx` | S |
| 10 | Booking form error messages | booking form component | S |
| 11 | Hide `/estimate` and empty `/work/service/*` until they have content | footer config, work filters, `robots` | S |
| 12 | Hero buttons stack < 380 px; 12 px minimum text; 1920 hero width | `hero.tsx`, work components | S |

S = under an hour each; M = a few hours. Nothing has been changed; this list is for your approval.

---

## Re-audit after fixes (14 Nov 2026, production `46a3d6d`, + `7030658` hero dots)

All 12 corrections were deployed (`a0af6f1`, `4e1ccd6`, `46a3d6d`, `7030658`) and the full audit was re-run on the live site at all 8 viewports.

| Check | Before | After |
|---|---|---|
| Horizontal overflow | 0 | 0 |
| Broken links | 1 (`/get-a-quote`, 16 pages) | 0 |
| Failed requests / console errors | 225 | 0 |
| JavaScript exceptions | 0 | 0 |
| axe contrast violations | 430 nodes | 0 |
| axe target-size violations | — | 3 → fixed in `7030658` (hero dots) |
| Text under 12 px | ~45 per viewport set | 0 |
| Small tap targets per page (phones, median) | ~20 | 0 |
| WhatsApp covered by cookie banner | 8 / 8 viewports | 0 / 8 |
| Mobile menu: Esc closes / scroll lock | no / no | yes / yes |
| Form field font on phones | 14 px | 16 px |
| Booking form error messages | none | 5 inline messages |
| Live sitemap URLs | 11 | 27 (all services and projects; legal pages and unconfigured estimator excluded) |
| Service page load (median, to network idle) | 45 s (capped) | 3.4 s |
| Mobile CLS / LCP (CI) | 0 / ~1.06 s | 0 / ~1.0–1.1 s |

Found and fixed during re-audit: the privacy, terms and cookie pages had white header text on a white page and no text formatting (the typography plugin they relied on isn't installed). The header is now solid on those pages and they have their own prose styles.

Remaining by design: checkbox inputs (13 × 16 px, enlarged by their labels), inline links inside sentences and 40 px form buttons all meet WCAG 2.2's 24 px minimum or its exceptions.
