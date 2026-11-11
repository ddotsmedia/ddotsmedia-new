#!/bin/sh
set -e

echo "Running Payload migrations..."
node /app/node_modules/payload/dist/bin.js migrate

echo "Starting Next.js server..."
exec node server.js
