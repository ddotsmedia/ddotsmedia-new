#!/bin/sh
set -e

echo "[ENTRYPOINT] Running Payload DB migrations..."
# node_modules is now available in the runner stage.
# `payload migrate` with push:true uses drizzle-kit pushSchema to
# create/sync all tables from the Payload collections schema.
node node_modules/.bin/payload migrate \
  && echo "[ENTRYPOINT] Migrations complete." \
  || echo "[ENTRYPOINT] Migration command exited non-zero (may already be up to date)."

echo "[ENTRYPOINT] Starting Next.js server..."
exec node --max-old-space-size=768 server.js
