// Temporary instrumentation for debugging RSC errors in admin panel
// Remove after diagnosing the error

export function register() {
  // No-op — just here so onRequestError is loaded
}

export async function onRequestError(
  err: { message?: string; stack?: string; digest?: string } | unknown,
  request: { path: string; method: string },
  context: { routerKind: string; routePath: string }
) {
  const message =
    err instanceof Error ? err.message : String((err as { message?: string })?.message ?? err);
  const stack =
    err instanceof Error ? err.stack : (err as { stack?: string })?.stack;
  const digest =
    typeof err === "object" &&
    err !== null &&
    "digest" in err &&
    typeof (err as { digest: unknown }).digest === "string"
      ? (err as { digest: string }).digest
      : undefined;

  if (request.path?.startsWith("/admin")) {
    console.error(
      "[ADMIN-ERROR-INSTRUMENTATION]",
      JSON.stringify({
        message,
        digest,
        path: request.path,
        method: request.method,
        routePath: context.routePath,
        stack: stack?.split("\n").slice(0, 15).join("\n"),
      })
    );
  }
}
