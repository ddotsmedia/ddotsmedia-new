// Payload CMS initialisation + DB schema push — runs once per Node.js
// worker on startup.
//
// payload.db.migrate() with push:true is misleading — it still looks for
// SQL migration files in src/migrations/ and does nothing when none exist.
// The actual schema-push mechanism is drizzle-kit's pushSchema(), which is
// what `payload migrate:push` / the CLI uses internally. We call it directly.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      const { getPayload } = await import("payload");
      const { default: config } = await import("./payload/payload.config");
      const payload = await getPayload({ config });

      const db = payload.db as unknown as {
        drizzle: Parameters<typeof pushSchema>[1];
        schema: Parameters<typeof pushSchema>[0];
      };

      console.log(
        "[INSTRUMENTATION] Pushing schema (",
        Object.keys(db.schema ?? {}).length,
        "tables) …"
      );

      const { pushSchema } = await import("drizzle-kit/api");
      const { apply, hasDataLoss, warnings, statementsToExecute } =
        await pushSchema(db.schema, db.drizzle);

      if (warnings.length) {
        console.warn("[INSTRUMENTATION] pushSchema warnings:", warnings);
      }
      console.log(
        "[INSTRUMENTATION] Statements to execute:",
        statementsToExecute.length
      );
      await apply();
      console.log("[INSTRUMENTATION] DB schema push complete.");
    } catch (err) {
      console.error("[INSTRUMENTATION] Error:", err);
    }
  }
}
