#!/bin/sh
# Payload uses push:true — schema is auto-synced on startup via Next.js server
exec node --max-old-space-size=768 server.js
