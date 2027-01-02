# ============================================================
# Multi-stage Dockerfile — Ddotsmedia Corporate Website
# Target: Hostinger VPS (Node 22, Linux amd64)
# Node 22 required by Payload CMS 3.93.0
# ============================================================

# --- Stage 1: deps ---
FROM node:26-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --legacy-peer-deps

# --- Stage 2: builder ---
FROM node:26-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build-time env vars (non-secret; real values injected at runtime)
ARG NEXT_PUBLIC_SITE_URL=https://ddotsmedia.com
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_TURNSTILE_SITE_KEY=
ENV NEXT_PUBLIC_TURNSTILE_SITE_KEY=$NEXT_PUBLIC_TURNSTILE_SITE_KEY
ENV NODE_ENV=production
# Payload & DB env vars must be available at build time for schema generation
ARG PAYLOAD_SECRET
ENV PAYLOAD_SECRET=$PAYLOAD_SECRET
ARG DATABASE_URL
ENV DATABASE_URL=$DATABASE_URL

RUN npm run build

# --- Stage 3: runner ---
FROM node:26-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy the standalone Next.js build output
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Copy node_modules so `payload migrate` can run at startup.
# push:true requires drizzle-kit (devDep) which is absent from the
# standalone trace — copying node_modules from the deps stage makes
# it available to the entrypoint migration step.
COPY --from=deps --chown=nextjs:nodejs /app/node_modules ./node_modules

# Copy Payload source files needed by the CLI at startup
COPY --from=builder --chown=nextjs:nodejs /app/src ./src
COPY --from=builder --chown=nextjs:nodejs /app/package.json ./package.json
COPY --from=builder --chown=nextjs:nodejs /app/tsconfig.json ./tsconfig.json

COPY --from=builder --chown=nextjs:nodejs /app/docker-entrypoint.sh ./docker-entrypoint.sh

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=10s --start-period=90s --retries=3 \
  CMD wget -q -O /dev/null http://localhost:3000/ || exit 1

CMD ["sh", "docker-entrypoint.sh"]
