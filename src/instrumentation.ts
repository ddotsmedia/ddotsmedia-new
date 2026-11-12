export async function register() {
  // Run Payload DB schema migration on app startup (Node.js runtime only).
  // getPayload() alone does NOT push the schema — payload.db.migrate() is
  // required to trigger the push:true drizzle schema push that creates tables.
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      const { getPayload } = await import("payload");
      const { default: config } = await import("./payload/payload.config");
      const payload = await getPayload({ config });
      await payload.db.migrate();
      console.log("[INSTRUMENTATION] Payload DB schema migrated successfully");
    } catch (err) {
      console.error("[INSTRUMENTATION] Payload DB migration failed:", err);
    }
  }
}
