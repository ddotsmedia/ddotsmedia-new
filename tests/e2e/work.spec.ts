import { test, expect } from "@playwright/test";

// Carousel tests need at least one approved featured project in the database; they skip otherwise.

test("/work responds 200", async ({ request }) => {
  const res = await request.get("/work");
  expect(res.status()).toBe(200);
});

test("draft project slug returns 404", async ({ request }) => {
  // malayalidoctor is seeded as a draft and never approved; it must not be publicly reachable.
  const res = await request.get("/work/malayalidoctor");
  expect(res.status()).toBe(404);
});

test("public project card always has a visual (poster, video, or favicon tile)", async ({ page }) => {
  await page.goto("/work");
  const card = page.locator('a[href^="/work/"]').filter({ has: page.locator("h3") }).first();
  if ((await card.count()) === 0) test.skip(true, "no approved projects");
  // Either a poster/video element, or the fallback tile that shows the project title.
  await expect(card.locator("img, video, span.font-bold").first()).toBeVisible();
});

test("carousel: ArrowRight changes the slide", async ({ page }) => {
  await page.goto("/");
  const carousel = page.getByRole("region", { name: "Featured work" });
  if ((await carousel.count()) === 0) test.skip(true, "no approved featured projects");

  const slide = carousel.locator('[aria-roledescription="slide"]');
  const before = await slide.getAttribute("aria-label");
  await carousel.focus();
  await page.keyboard.press("ArrowRight");
  await expect(slide).not.toHaveAttribute("aria-label", before ?? "");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("carousel does not autoplay", async ({ page }) => {
    await page.goto("/");
    const carousel = page.getByRole("region", { name: "Featured work" });
    if ((await carousel.count()) === 0) test.skip(true, "no approved featured projects");

    const slide = carousel.locator('[aria-roledescription="slide"]');
    const before = await slide.getAttribute("aria-label");
    await page.waitForTimeout(7000); // longer than the 6s autoplay interval
    await expect(slide).toHaveAttribute("aria-label", before ?? "");
  });
});
