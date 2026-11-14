import { defineConfig } from "@playwright/test";

// Run against an already-running server (e.g. `npm run start`). Set BASE_URL to override.
export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3001",
  },
  reporter: [["list"]],
});
