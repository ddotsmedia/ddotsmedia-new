#!/bin/sh
# Note: `payload migrate` CLI fails on this Payload version due to an
# undici/Node.js web-globals conflict at CLI startup. Schema migration
# is handled instead by instrumentation.ts at Next.js server startup,
# which runs in a context where the globals conflict is resolved.
exec node --max-old-space-size=768 server.js
