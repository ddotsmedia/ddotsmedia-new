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
import { SiteSettings } from "./globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: "— Ddotsmedia CMS",
    },
  },

  collections: [Users, Leads, Projects, Posts, Media],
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
  }),

  upload: {
    limits: {
      fileSize: 10_000_000, // 10 MB
    },
  },

  cors: [
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ].filter(Boolean),

  csrf: [
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ].filter(Boolean),
});
