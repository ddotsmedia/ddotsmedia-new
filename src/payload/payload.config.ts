import sharp from "sharp";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { fileURLToPath } from "url";

// ── Existing collections ───────────────────────────────────────────────────
import { Users } from "./collections/Users";
import { Leads } from "./collections/Leads";
import { RateLimits } from "./collections/RateLimits";
import { Projects } from "./collections/Projects";
import { Posts } from "./collections/Posts";
import { Media } from "./collections/Media";
import { Services } from "./collections/Services";
import { TeamMembers } from "./collections/TeamMembers";
import { Testimonials } from "./collections/Testimonials";
import { CareerApplications } from "./collections/CareerApplications";

// ── New collections ────────────────────────────────────────────────────────
import { BlogCategories } from "./collections/BlogCategories";
import { Clients } from "./collections/Clients";
import { FaqItems } from "./collections/FaqItems";
import { Industries } from "./collections/Industries";
import { PricingTiers } from "./collections/PricingTiers";
import { ContactSubmissions } from "./collections/ContactSubmissions";
import { NewsletterSubscribers } from "./collections/NewsletterSubscribers";
import { Awards } from "./collections/Awards";
import { Partners } from "./collections/Partners";
import { JobListings } from "./collections/JobListings";

// ── Globals ────────────────────────────────────────────────────────────────
import { SiteSettings } from "./globals/SiteSettings";
import { CompanySettings } from "./globals/CompanySettings";
import { StatsNumbers } from "./globals/StatsNumbers";
import { EstimatorRules } from "./globals/EstimatorRules";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

/** An empty secret would let anyone forge admin sessions: refuse to run without one (build phase excepted). */
function requireSecret(): string {
  const secret = process.env.PAYLOAD_SECRET ?? "";
  if (!secret && process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error("PAYLOAD_SECRET is not set");
  }
  return secret;
}

export default buildConfig({
  sharp,
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: "— Ddotsmedia CMS",
    },
    components: {
      Nav: "@/payload/components/AdminNav",
      beforeDashboard: ["@/payload/views/AdminDashboard"],
    },
  },

  collections: [
    // Admin
    Users,
    Media,
    // Portfolio
    Projects,
    // Content
    Posts,
    Services,
    TeamMembers,
    Testimonials,
    BlogCategories,
    FaqItems,
    // CRM & Leads
    Leads,
    RateLimits,
    CareerApplications,
    ContactSubmissions,
    NewsletterSubscribers,
    // People
    Clients,
    // Business
    Industries,
    PricingTiers,
    JobListings,
    // Marketing
    Awards,
    Partners,
  ],

  globals: [SiteSettings, CompanySettings, StatsNumbers, EstimatorRules],

  editor: lexicalEditor({}),

  secret: requireSecret(),

  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL ?? "",
    },
    push: true,
  }),

  upload: {
    limits: {
      fileSize: 10_000_000, // 10 MB
    },
  },

  cors: [
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001",
  ].filter(Boolean),

  csrf: [
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001",
  ].filter(Boolean),
});
