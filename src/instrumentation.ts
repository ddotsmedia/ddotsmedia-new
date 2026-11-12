// Payload CMS initialisation + DB schema push — runs once per Node.js
// worker at startup. Full node_modules (including drizzle-kit) are now
// present in the runner stage, so payload.db.migrate() with push:true
// can call drizzle-kit's pushSchema to create/sync all tables.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      // Verify drizzle-kit is accessible before attempting migration
      let dkAvailable = false;
      try {
        await import("drizzle-kit/api");
        dkAvailable = true;
      } catch {}
      console.log("[INSTRUMENTATION] drizzle-kit available:", dkAvailable);

      const { getPayload } = await import("payload");
      const { default: config } = await import("./payload/payload.config");
      const payload = await getPayload({ config });

      const schemaTableCount = Object.keys(
        (payload.db as unknown as Record<string, unknown>).schema ?? {}
      ).length;
      console.log("[INSTRUMENTATION] Schema tables:", schemaTableCount);

      await payload.db.migrate();
      console.log("[INSTRUMENTATION] DB migration complete.");
    } catch (err) {
      console.error("[INSTRUMENTATION] Error:", err);
    }
  }
}
