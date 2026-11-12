// Payload CMS initialisation — called once per Node.js worker on startup.
// DB migrations are handled by docker-entrypoint.sh BEFORE the server
// starts, so we only need to initialise Payload here (no migrate call).
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      const { getPayload } = await import("payload");
      const { default: config } = await import("./payload/payload.config");
      await getPayload({ config });
      console.log("[INSTRUMENTATION] Payload initialised.");
    } catch (err) {
      console.error("[INSTRUMENTATION] Payload init failed:", err);
    }
  }
}
