export async function register() {
  // Force Payload to initialize on app startup (Node.js runtime only).
  // This triggers the push:true schema migration BEFORE any requests are
  // served, preventing "relation does not exist" errors on the first request.
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      const { getPayload } = await import("payload");
      const { default: config } = await import("./payload/payload.config");
      await getPayload({ config });
      console.log("[INSTRUMENTATION] Payload initialized successfully");
    } catch (err) {
      console.error("[INSTRUMENTATION] Payload initialization failed:", err);
    }
  }
}
