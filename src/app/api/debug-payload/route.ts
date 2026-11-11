import { NextRequest, NextResponse } from "next/server";

// Temporary debug route — REMOVE after diagnosing the admin panel error
// Protected by a secret key so it can't be abused in production

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const key = req.nextUrl.searchParams.get("key");
  // Hardcoded debug key — route is temporary, remove after diagnosis
  if (key !== "DdotsAdminDebug2026") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result: Record<string, unknown> = {
    env: {
      NODE_ENV: process.env.NODE_ENV,
      PAYLOAD_SECRET_SET: !!process.env.PAYLOAD_SECRET,
      PAYLOAD_SECRET_LENGTH: process.env.PAYLOAD_SECRET?.length ?? 0,
      DATABASE_URL_SET: !!process.env.DATABASE_URL,
      DATABASE_URL_PREFIX: process.env.DATABASE_URL?.slice(0, 30) ?? "(not set)",
      NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    },
  };

  // Try importing Payload config
  try {
    const { default: configPromise } = await import("@payload-config");
    result.configImport = "OK";

    try {
      const config = await configPromise;
      result.configResolved = "OK";
      result.collectionsCount = config.collections.length;
      result.adminUser = config.admin.user;
    } catch (e: unknown) {
      const err = e instanceof Error ? e : new Error(String(e));
      result.configResolved = "ERROR";
      result.configError = err.message;
      result.configStack = err.stack?.split("\n").slice(0, 8).join("\n");
    }
  } catch (e: unknown) {
    const err = e instanceof Error ? e : new Error(String(e));
    result.configImport = "ERROR";
    result.configError = err.message;
    result.configStack = err.stack?.split("\n").slice(0, 8).join("\n");
  }

  // Try initializing Payload
  try {
    const { getPayload } = await import("payload");
    result.payloadImport = "OK";

    try {
      const { default: configPromise } = await import("@payload-config");
      const payload = await getPayload({ config: configPromise });
      result.payloadInit = "OK";
      result.collectionsInitialized = Object.keys(payload.collections).length;
    } catch (e: unknown) {
      const err = e instanceof Error ? e : new Error(String(e));
      result.payloadInit = "ERROR";
      result.payloadError = err.message;
      result.payloadStack = err.stack?.split("\n").slice(0, 10).join("\n");
    }
  } catch (e: unknown) {
    const err = e instanceof Error ? e : new Error(String(e));
    result.payloadImport = "ERROR";
    result.payloadImportError = err.message;
  }

  return NextResponse.json(result, { status: 200 });
}
