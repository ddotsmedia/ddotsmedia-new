import { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ddotsmedia.com";

const AI_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    // Search and AI answer crawlers are named so that allowing them is explicit; they get the same rules as everyone.
    rules: [{ userAgent: ["*", ...AI_CRAWLERS], allow: "/", disallow: ["/admin/", "/api/"] }],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
