import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";
const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: false,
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

export default withPayload(nextConfig);
