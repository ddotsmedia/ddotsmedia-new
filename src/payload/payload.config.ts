import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { fileURLToPath } from "url";

import { Users } from "./collections/Users";
import { Leads } from "./collections/Leads";
import { Projects } from "./collections/Projects";
import { Posts } from "./collections/Posts";
import { Media } from "./collections/Media";
import { Services } from "./collections/Services";
import { TeamMembers } from "./collections/TeamMembers";
import { Testimonials } from "./collections/Testimonials";
import { CareerApplications } from "./collections/CareerApplications";
import { SiteSettings } from "./globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: "— Ddotsmedia CMS",
    },
    components: {
      // Inject CRM stats above the default dashboard widgets
      beforeDashboard: ["@/payload/views/AdminDashboard"],
    },
  },

  collections: [Users, Leads, Projects, Posts, Media, Services, TeamMembers, Testimonials, CareerApplications],
  globals: [SiteSettings],

  editor: lexicalEditor({}),

  secret: process.env.PAYLOAD_SECRET ?? "",

  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL ?? "",
    },
    push: process.env.NODE_ENV === "development",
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
