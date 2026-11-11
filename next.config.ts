import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";
import path from "path";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.ddotsmedia.com" },
    ],
  },
  turbopack: {
    rules: {
      "./src/**/*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
};

export default withPayload(nextConfig, {
  configPath: path.resolve("./src/payload/payload.config.ts"),
});
