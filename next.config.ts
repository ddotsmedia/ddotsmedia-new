import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

// Report-only CSP: violations are reported in the browser console, not enforced.
// Allows self, Cloudflare Turnstile, Google Analytics 4 and Microsoft Clarity.
const cspReportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://www.googletagmanager.com https://www.clarity.ms https://scripts.clarity.ms",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https:",
  "connect-src 'self' https://challenges.cloudflare.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.clarity.ms",
  "frame-src 'self' https://challenges.cloudflare.com https://www.google.com https://maps.google.com https://cal.com https://app.cal.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy-Report-Only", value: cspReportOnly },
];

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: false,
  poweredByHeader: false,
  serverExternalPackages: ["sharp"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.ddotsmedia.com" },
    ],
  },
  // 301s for retired URLs (dead nav/footer links and old seeded slugs) → nearest live page.
  async redirects() {
    const toServices = [
      "/services/hr-recruitment",
      "/solutions",
      "/products",
    ];
    return [
      ...toServices.map((source) => ({ source, destination: "/services", permanent: true })),
      { source: "/portfolio", destination: "/work", permanent: true },
      // Old site URLs that may still be indexed.
      { source: "/portfolio/:path*", destination: "/work", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:path*", destination: "/", permanent: true },
      { source: "/insights/:path*", destination: "/", permanent: true },
      { source: "/team", destination: "/about", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/services/it-infrastructure", destination: "/services/computer-hardware-networking", permanent: true },
      { source: "/services/networking", destination: "/services/computer-hardware-networking", permanent: true },
      { source: "/services/cctv", destination: "/services/cctv-installation", permanent: true },
      { source: "/services/business-email", destination: "/services/professional-business-email", permanent: true },
      { source: "/services/it-support", destination: "/services/it-support-maintenance", permanent: true },
      { source: "/it-support", destination: "/services/it-support-maintenance", permanent: true },
      { source: "/services/seo", destination: "/services/seo-services", permanent: true },
      { source: "/services/digital-marketing", destination: "/services/social-media-marketing", permanent: true },
      { source: "/services/software-development", destination: "/services/custom-software", permanent: true },
      { source: "/services/web-app-development", destination: "/services/web-development", permanent: true },
      { source: "/services/erp-crm", destination: "/services/erp-development", permanent: true },
      { source: "/services/cloud-infrastructure", destination: "/services/cloud-devops", permanent: true },
      { source: "/solutions/erp-crm", destination: "/services/erp-development", permanent: true },
      { source: "/solutions/automation", destination: "/services/ai-automation", permanent: true },
      { source: "/solutions/cloud-devops", destination: "/services/cloud-devops", permanent: true },
      { source: "/solutions/ecommerce", destination: "/services/ecommerce-development", permanent: true },
      { source: "/insights", destination: "/about", permanent: false },
      { source: "/careers", destination: "/contact", permanent: true },
      { source: "/get-a-quote", destination: "/request-a-quote", permanent: true },
      { source: "/careers/:path*", destination: "/contact", permanent: true },
      { source: "/approach", destination: "/about", permanent: true },
      { source: "/why-ddotsmedia", destination: "/about", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Everything except /admin: deny framing entirely.
        source: "/((?!admin(?:/|$)).*)",
        headers: [{ key: "X-Frame-Options", value: "DENY" }, ...securityHeaders],
      },
      {
        // Payload admin may frame itself (same origin only).
        source: "/admin/:path*",
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }, ...securityHeaders],
      },
    ];
  },
};

export default withPayload(nextConfig);
