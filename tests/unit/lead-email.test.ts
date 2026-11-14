import { describe, it, expect, vi, beforeEach } from "vitest";

// Resend mock: every send goes through this single spy.
const sendMock = vi.fn(async (_opts: { to: string; subject?: string }) => ({ id: "test" }));
vi.mock("resend", () => ({
  Resend: class {
    emails = { send: sendMock };
  },
}));

vi.mock("payload", () => ({
  getPayload: async () => ({ create: vi.fn(async () => ({ id: 1 })) }),
}));
vi.mock("@/lib/rate-limit", () => ({ consumeRateLimit: async () => true, clientIp: () => "203.0.113.7" }));
vi.mock("@/lib/turnstile", () => ({ verifyTurnstile: async () => true }));
vi.mock("@/lib/site-settings", () => ({
  getSiteSettings: async () => ({ contact: { whatsapp: "+971501234567" } }),
}));

const validBody = {
  serviceType: "Web Development",
  goals: ["Improve our website"],
  budget: "Under AED 25,000",
  timeline: "1–3 months",
  name: "Test Visitor",
  email: "visitor@example.com",
  consent: true,
  turnstileToken: "XXXX.DUMMY.TOKEN.XXXX",
};

describe("quote lead: notification + visitor auto-reply", () => {
  beforeEach(() => {
    sendMock.mockClear();
    vi.stubEnv("RESEND_API_KEY", "re_test_key");
    vi.stubEnv("EMAIL_NOTIFY_TO", "team@example.com");
    vi.stubEnv("EMAIL_FROM", "Ddotsmedia <noreply@example.com>");
  });

  it("sends exactly two emails: team notification and visitor auto-reply", async () => {
    const { POST } = await import("@/app/api/leads/quote/route");
    const { NextRequest } = await import("next/server");
    const req = new NextRequest("https://example.com/api/leads/quote", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.7" },
      body: JSON.stringify(validBody),
    });

    const res = await POST(req);
    expect(res.status).toBe(201);

    // Emails are fire-and-forget in the route; let pending promises settle.
    await new Promise((r) => setTimeout(r, 20));
    expect(sendMock).toHaveBeenCalledTimes(2);

    const recipients = sendMock.mock.calls.map((c) => (c[0] as { to: string }).to);
    expect(recipients).toContain("team@example.com");
    expect(recipients).toContain("visitor@example.com");
  });

  it("honeypot filled: succeeds silently and sends nothing", async () => {
    sendMock.mockClear();
    const { POST } = await import("@/app/api/leads/quote/route");
    const { NextRequest } = await import("next/server");
    const req = new NextRequest("https://example.com/api/leads/quote", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...validBody, website: "spam" }),
    });
    const res = await POST(req);
    expect(res.status).toBe(201);
    await new Promise((r) => setTimeout(r, 20));
    expect(sendMock).not.toHaveBeenCalled();
  });
});
