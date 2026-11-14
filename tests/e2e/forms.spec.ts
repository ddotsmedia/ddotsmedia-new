import { test, expect, type Page } from "@playwright/test";

// Run with Cloudflare Turnstile TEST keys (always pass):
//   NEXT_PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA   (build/start time)
//   TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA   (server runtime)
// Email is verified by tests/unit/lead-email.test.ts (Resend mock: notify + auto-reply).

// Requires a running database + Turnstile test keys; CI (no DB) skips it.
test.skip(!process.env.E2E_FORMS, "set E2E_FORMS=1 with a database to run form submissions");

async function waitForTurnstile(page: Page) {
  await expect
    .poll(async () => page.locator('input[name="cf-turnstile-response"]').inputValue().catch(() => ""), { timeout: 20_000 })
    .not.toBe("");
}

test("project brief (4 steps) submits with Turnstile test keys", async ({ page }) => {
  await page.goto("/request-a-quote");
  await page.locator("select#serviceType").selectOption("Not sure yet");
  await page.getByRole("button", { name: "Continue" }).click();

  await page.getByRole("button", { name: "Improve our website" }).click();
  await page.getByRole("button", { name: "Continue" }).click();

  await page.getByLabel("Under AED 25,000").check();
  await page.getByLabel("1–3 months").check();
  await page.getByRole("button", { name: "Continue" }).click();

  await page.getByLabel(/Full name/).fill("Test Visitor");
  await page.getByLabel(/Work email/).fill("visitor@example.com");
  await page.locator("#consent").check();
  await waitForTurnstile(page);

  await page.getByRole("button", { name: "Send my brief" }).click();
  await expect(page.getByText("Thank you — your brief is in.")).toBeVisible({ timeout: 20_000 });
});

test("contact form submits with Turnstile test keys", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel(/Full Name/).fill("Test Visitor");
  await page.getByLabel(/Email Address/).fill("visitor@example.com");
  await page.getByLabel(/Message/).fill("This is an automated end-to-end test message.");
  await page.locator("#consent").check();
  await waitForTurnstile(page);
  await page.getByRole("button", { name: /send/i }).last().click();
  await expect(page.getByText(/thank you|received|sent/i).first()).toBeVisible({ timeout: 20_000 });
});

test("consultation form submits with Turnstile test keys", async ({ page }) => {
  await page.goto("/book-a-consultation");
  // If a Cal.com embed is configured, the form sits inside a <details> fallback.
  const details = page.locator("details summary");
  if (await details.count()) await details.click();

  await page.getByLabel(/Full Name/).fill("Test Visitor");
  await page.getByLabel(/Email Address/).fill("visitor@example.com");
  await page.getByLabel(/What would you like to discuss/).selectOption({ index: 1 });
  await page.getByLabel(/Brief overview/).fill("This is an automated end-to-end test overview.");
  await page.locator("#consent").check();
  await waitForTurnstile(page);
  await page.getByRole("button", { name: /book|request|send/i }).last().click();
  await expect(page.getByText(/thank you|received|booked|sent/i).first()).toBeVisible({ timeout: 20_000 });
});
